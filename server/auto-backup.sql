-- Automatic backup store for the RVU Tracker (Supabase / PostgreSQL 15+).
--
-- The phone encrypts a backup with its recovery code before sending it. This
-- database holds only that locked text, when it arrived, a random phone label
-- and how many items it holds. The recovery code never leaves the phone.
--
-- p_key is made from the recovery code, one way. It is the only way in: no
-- function lists vaults, and the tables grant nothing to the browser roles.
-- A new vault also needs an invite, so a stranger cannot start one. Invites
-- are long random codes (README, Automatic backup).
--
-- Apply once. After that, change it with a new file, never by editing this one.

create schema if not exists rvu_private;
revoke all on schema rvu_private from public, anon, authenticated;

create table rvu_private.invites (
  code_hash text primary key check (code_hash ~ '^[0-9a-f]{64}$'),
  uses_left integer not null default 1 check (uses_left >= 0),
  created_at timestamptz not null default now()
);

create table rvu_private.vaults (
  id bigint generated always as identity primary key,
  key_hash text not null unique check (key_hash ~ '^[0-9a-f]{64}$'),
  created_at timestamptz not null default now()
);

create table rvu_private.copies (
  id bigint generated always as identity primary key,
  vault_id bigint not null references rvu_private.vaults(id) on delete cascade,
  device text not null check (device ~ '^[0-9a-f]{16}$'),
  items integer not null check (items > 0),
  body text not null check (octet_length(body) between 1 and 4000000),
  saved_at timestamptz not null default now()
);
create index copies_vault on rvu_private.copies (vault_id, device, saved_at desc, id desc);

alter table rvu_private.invites enable row level security;
alter table rvu_private.vaults enable row level security;
alter table rvu_private.copies enable row level security;
revoke all on all tables in schema rvu_private from public, anon, authenticated;
revoke all on all sequences in schema rvu_private from public, anon, authenticated;

create function rvu_private.digest(p text) returns text
language sql immutable strict set search_path = ''
as $$ select pg_catalog.encode(pg_catalog.sha256(pg_catalog.convert_to(p, 'UTF8')), 'hex') $$;

create function rvu_private.vault(p_key text) returns bigint
language sql stable set search_path = ''
as $$
  select v.id from rvu_private.vaults v
  where p_key ~ '^[0-9a-f]{64}$' and v.key_hash = rvu_private.digest(p_key)
$$;

-- Starts a vault with an invite. Asking again for a vault that exists is fine
-- (a lost reply) and does not spend another use.
create function public.rvu_backup_open(p_key text, p_invite text) returns jsonb
language plpgsql security definer set search_path = ''
as $$
begin
  if p_key is null or p_key !~ '^[0-9a-f]{64}$' then
    return jsonb_build_object('error', 'key');
  end if;
  if rvu_private.vault(p_key) is not null then return jsonb_build_object('ok', true); end if;
  update rvu_private.invites set uses_left = uses_left - 1
    where code_hash = rvu_private.digest(upper(regexp_replace(coalesce(p_invite, ''), '[^A-Za-z0-9]', '', 'g')))
      and uses_left > 0;
  if not found then return jsonb_build_object('error', 'invite'); end if;
  insert into rvu_private.vaults (key_hash) values (rvu_private.digest(p_key));
  return jsonb_build_object('ok', true);
end $$;

-- Adds a copy. It never replaces one. An empty app is refused, and so is one
-- holding less than half the items of the copy before it, until the person
-- says so on the phone (p_smaller_ok).
create function public.rvu_backup_save(p_key text, p_device text, p_items integer, p_body text, p_smaller_ok boolean default false)
returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  v bigint := rvu_private.vault(p_key);
  last_items integer;
  new_id bigint;
  new_at timestamptz;
begin
  if v is null then return jsonb_build_object('error', 'unknown'); end if;
  if p_items is null or p_items <= 0 then return jsonb_build_object('error', 'empty'); end if;
  if p_device is null or p_device !~ '^[0-9a-f]{16}$' then return jsonb_build_object('error', 'device'); end if;
  if p_body is null or p_body = '' then return jsonb_build_object('error', 'empty'); end if;
  if octet_length(p_body) > 4000000 then return jsonb_build_object('error', 'large'); end if;
  -- One save at a time per vault, so two phones cannot thin the same list at once.
  perform 1 from rvu_private.vaults where id = v for update;
  if not found then return jsonb_build_object('error', 'unknown'); end if;
  -- This phone's own last copy, or the vault's if this phone has none yet.
  select c.items into last_items from rvu_private.copies c where c.vault_id = v
    order by (c.device = p_device) desc, c.saved_at desc, c.id desc limit 1;
  if last_items is not null and p_items * 2::bigint < last_items and p_smaller_ok is not true then
    return jsonb_build_object('error', 'smaller', 'items', last_items);
  end if;
  insert into rvu_private.copies (vault_id, device, items, body) values (v, p_device, p_items, p_body)
    returning id, saved_at into new_id, new_at;
  -- Kept for each phone: its 3 newest copies, the last one of each of its 14
  -- newest days, and the last one of each of its 12 newest months.
  delete from rvu_private.copies d using (
    select k.id,
      row_number() over (partition by k.device order by k.saved_at desc, k.id desc) as n,
      row_number() over (partition by k.device, k.d order by k.saved_at desc, k.id desc) as in_day,
      dense_rank() over (partition by k.device order by k.d desc) as day_n,
      row_number() over (partition by k.device, k.m order by k.saved_at desc, k.id desc) as in_month,
      dense_rank() over (partition by k.device order by k.m desc) as month_n
    from (select c.id, c.device, c.saved_at,
        (c.saved_at at time zone 'America/Chicago')::date as d,
        date_trunc('month', c.saved_at at time zone 'America/Chicago') as m
      from rvu_private.copies c where c.vault_id = v) k
  ) r
  where d.id = r.id and not (r.n <= 3 or (r.in_day = 1 and r.day_n <= 14) or (r.in_month = 1 and r.month_n <= 12));
  -- Old phones' copies stay until the vault holds more than 90 in all.
  delete from rvu_private.copies where vault_id = v and id in (
    select c.id from rvu_private.copies c where c.vault_id = v order by c.saved_at desc, c.id desc offset 90);
  return jsonb_build_object('ok', true, 'id', new_id, 'at', new_at);
end $$;

-- The copies in a vault, newest first, without their contents. Null = no vault.
create function public.rvu_backup_list(p_key text) returns jsonb
language sql stable security definer set search_path = ''
as $$
  select case when rvu_private.vault(p_key) is null then null else coalesce((
    select jsonb_agg(jsonb_build_object('id', c.id, 'at', c.saved_at, 'items', c.items, 'device', c.device)
      order by c.saved_at desc, c.id desc)
    from rvu_private.copies c where c.vault_id = rvu_private.vault(p_key)), '[]'::jsonb) end
$$;

create function public.rvu_backup_load(p_key text, p_id bigint) returns text
language sql stable security definer set search_path = ''
as $$ select c.body from rvu_private.copies c where c.id = p_id and c.vault_id = rvu_private.vault(p_key) $$;

-- Deletes the vault and every copy in it.
create function public.rvu_backup_delete(p_key text) returns jsonb
language plpgsql security definer set search_path = ''
as $$
begin
  delete from rvu_private.vaults where id = rvu_private.vault(p_key);
  return jsonb_build_object('ok', true);
end $$;

revoke all on all functions in schema rvu_private from public, anon, authenticated;
revoke all on function public.rvu_backup_open(text, text), public.rvu_backup_save(text, text, integer, text, boolean),
  public.rvu_backup_list(text), public.rvu_backup_load(text, bigint), public.rvu_backup_delete(text)
  from public, anon, authenticated;
grant execute on function public.rvu_backup_open(text, text), public.rvu_backup_save(text, text, integer, text, boolean),
  public.rvu_backup_list(text), public.rvu_backup_load(text, bigint), public.rvu_backup_delete(text)
  to anon;
