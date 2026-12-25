-- Tests for auto-backup.sql. Run on an EMPTY LOCAL database, never on a live one:
--   create role anon; create role authenticated;   (Supabase has them already)
--   \i auto-backup.sql
--   \i auto-backup.test.sql
-- Any failure stops with an error. The last line prints "auto-backup: all passed".
do $$
declare
  k text := repeat('a', 64); k2 text := repeat('b', 64); d1 text := repeat('1', 16); d2 text := repeat('2', 16);
  j jsonb; n integer; v bigint; denied boolean; t text;
begin
  insert into rvu_private.invites (code_hash) values (rvu_private.digest('TESTCODE'));
  set local role anon;

  -- The browser role reaches the five functions and nothing else.
  foreach t in array array['select * from rvu_private.copies', 'select * from rvu_private.vaults', 'insert into rvu_private.invites (code_hash) values (repeat(''0'',64))',
      'select rvu_private.digest(''x'')', 'select rvu_private.vault(''x'')'] loop
    denied := false;
    begin execute t; exception when insufficient_privilege then denied := true; end;
    assert denied, 'anon could run: ' || t;
  end loop;

  assert public.rvu_backup_open(k, 'nope') = '{"error":"invite"}', 'bad invite';
  assert public.rvu_backup_open('short', 'TESTCODE') = '{"error":"key"}', 'bad key';
  assert public.rvu_backup_open(null, null) = '{"error":"key"}', 'null key';
  assert public.rvu_backup_save(k, d1, 5, 'x') = '{"error":"unknown"}', 'no vault yet';
  assert public.rvu_backup_list(k) is null, 'no vault lists as null';
  assert public.rvu_backup_open(k, 'test-code') = '{"ok":true}', 'invite opens';
  assert public.rvu_backup_open(k, '') = '{"ok":true}', 'opening again is fine';
  assert public.rvu_backup_open(k2, 'TESTCODE') = '{"error":"invite"}', 'an invite is spent';
  assert public.rvu_backup_list(k) = '[]', 'new vault is empty';

  -- An empty app, and a far smaller one, never add a copy.
  assert public.rvu_backup_save(k, d1, 0, 'x') = '{"error":"empty"}', 'zero items';
  assert public.rvu_backup_save(k, d1, null, 'x') = '{"error":"empty"}', 'null items';
  assert public.rvu_backup_save(k, d1, 5, '') = '{"error":"empty"}', 'blank body';
  assert public.rvu_backup_save(k, 'phone', 5, 'x') = '{"error":"device"}', 'bad device';
  assert public.rvu_backup_save(k, d1, 5, repeat('x', 4000001)) = '{"error":"large"}', 'too large';
  assert public.rvu_backup_save(k, d1, 100, 'full') ->> 'ok' = 'true', 'first save';
  j := public.rvu_backup_save(k, d1, 49, 'small');
  assert j = '{"error":"smaller","items":100}', 'smaller refused';
  assert public.rvu_backup_save(k, d2, 3, 'new phone') ->> 'error' = 'smaller', 'a new phone is measured against the vault';
  assert public.rvu_backup_save(k, d1, 50, 'half') ->> 'ok' = 'true', 'half is allowed';
  assert public.rvu_backup_save(k, d1, 3, 'agreed', true) ->> 'ok' = 'true', 'smaller after the person agrees';
  assert jsonb_array_length(public.rvu_backup_list(k)) = 3, 'nothing was replaced';
  j := public.rvu_backup_list(k);
  assert public.rvu_backup_load(k, (j -> 2 ->> 'id')::bigint) = 'full', 'oldest copy opens';
  assert public.rvu_backup_load(k2, (j -> 2 ->> 'id')::bigint) is null, 'another key opens nothing';
  reset role;

  -- Thinning: two years of daily copies, three a day.
  select id into v from rvu_private.vaults;
  delete from rvu_private.copies;
  insert into rvu_private.copies (vault_id, device, items, body, saved_at)
    select v, d1, 100, 'day ' || g || ' ' || h, now() - g * interval '1 day' - h * interval '1 minute'
    from generate_series(1, 730) g, generate_series(0, 2) h;
  insert into rvu_private.copies (vault_id, device, items, body, saved_at) values (v, d2, 100, 'other phone', now() - interval '3 years');
  set local role anon;
  assert public.rvu_backup_save(k, d1, 100, 'today') ->> 'ok' = 'true', 'save thins';
  reset role;
  select count(*) into n from rvu_private.copies where device = d1;
  assert n between 24 and 29, 'kept ' || n;
  assert (select count(distinct (saved_at at time zone 'America/Chicago')::date) from rvu_private.copies where device = d1 and saved_at > now() - interval '13 days') = 13, 'a copy for each recent day';
  assert (select min(saved_at) from rvu_private.copies where device = d1) < now() - interval '300 days', 'a copy from most of a year ago';
  assert exists (select 1 from rvu_private.copies where device = d2), 'the other phone keeps its copy';

  set local role anon;
  assert public.rvu_backup_delete(k2) = '{"ok":true}', 'deleting nothing';
  assert public.rvu_backup_list(k) is not null, 'another key deletes nothing';
  assert public.rvu_backup_delete(k) = '{"ok":true}', 'delete';
  assert public.rvu_backup_list(k) is null, 'gone';
  reset role;
  assert not exists (select 1 from rvu_private.copies), 'copies gone too';
end $$;
select 'auto-backup: all passed' as result;
