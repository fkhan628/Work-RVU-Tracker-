// =======================================
// IMPORT
// =======================================
function Import({ data, cptMap, upd, setView, showUndo }) {
  const [mode, setMode] = useState("choose"); const [raw, setRaw] = useState(""); const [parsed, setParsed] = useState(null); const [status, setStatus] = useState(null); const [page, setPage] = useState(0); const fRef = useRef(null);
  const [choices, setChoices] = useState({});
  const importing = useRef(null);
  // Match each stored copy at most once. Rows in this file never consume
  // each other. Keep modifier order in storage and compare a sorted copy.
  const reviewImport = (file, existing) => {
    var used = new Set(), ids = new Set(existing.map(e => String(e.id)));
    var mods = e => JSON.stringify(Array.isArray(e.modifiers) ? e.modifiers.slice().sort() : []);
    var rows = file.entries.map(e => {
      var matches = existing.filter(s => s.date === e.date && s.cptCode === e.cptCode && s.notes === e.notes);
      // Today's database and edits to a saved case can change its details.
      // Only the date, code, notes and sorted modifiers identify a match.
      var incoming = mods(e);
      var same = matches.filter(s => mods(s) === incoming);
      var copy = same.find(s => !used.has(s));
      if (copy) used.add(copy);
      var kept = copy && (copy.baseRVU !== e.baseRVU || isNoCredit(copy) !== isNoCredit(e) ||
        creditedRVU(copy) !== creditedRVU(e) || noCreditRVU(copy) !== noCreditRVU(e)) ? copy : null;
      var id = e.id, suffix = 2;
      while (ids.has(String(id))) { id = e.id + "-" + suffix; suffix++; }
      ids.add(String(id));
      var kind = copy ? "exact" : same.length ? "repeat" : matches.length ? "conflict" : "new";
      return { entry: id === e.id ? e : { ...e, id: id }, kind: kind, kept: kept, matches: kind === "conflict" ? matches : [] };
    });
    return { ...file, source: existing, rows: rows };
  };
  const chooseImport = (file, picks) => {
    var add = [], pending = 0, skipped = 0;
    var rows = file.rows.map((r, i) => {
      var pick = picks[i] || (r.kind === "exact" ? "skip" : r.kind === "conflict" ? "" : "add");
      if (pick === "add") add.push(r.entry);
      else if (pick === "skip") skipped++;
      else pending++;
      return { ...r, pick: pick };
    });
    return { rows: rows, add: add, pending: pending, skipped: skipped, source: file.source };
  };
  const plan = useMemo(() => parsed ? chooseImport(parsed, choices) : null, [parsed, choices]);
  const doParse = t => {
    importing.current = null;
    setChoices({}); setParsed(reviewImport(parseImport(t, cptMap), data.entries));
    setPage(0); setMode("preview");
  };
  const onFile = e => { const f = e.target.files[0]; if (!f) return; const r = new FileReader(); r.onload = ev => { setRaw(ev.target.result); doParse(ev.target.result); }; r.readAsText(f); };
  // Append exactly the reviewed rows. A stale list requires a new review.
  const doImport = () => {
    if (importing.current || status || !plan || !plan.rows.length || plan.pending || plan.source !== data.entries) return;
    if (!plan.add.length) { setView("dashboard"); return; }
    importing.current = plan;
    upd(prev => prev.entries !== plan.source ? prev : { ...prev, entries: prev.entries.concat(plan.add) });
  };
  const finishImport = () => {
    var sent = importing.current;
    if (!sent || !sent.add) return;
    if (!sent.add.every((e, i) => data.entries[sent.source.length + i] === e)) {
      importing.current = null;
      return;
    }
    importing.current = true;
    if (showUndo) showUndo({ type: "log", ids: sent.add.map(e => e.id),
      message: "Imported " + sent.add.length + " procedure" + (sent.add.length === 1 ? "" : "s") });
    setStatus("ok");
    setTimeout(() => { setStatus(null); setView("dashboard"); }, 2000);
  };
  useEffect(finishImport, [data]);
  const PS = 20;

  if (mode === "choose") return (<div className="rvu-readable" style={S.page}><div style={S.header}><h1 style={S.title}>Import Data</h1><p style={S.subtitle}>Import your procedure history</p></div>
    <div style={{ ...S.card, border: "1px solid var(--border-default)", cursor: "pointer" }} onClick={() => fRef.current && fRef.current.click()}><input ref={fRef} type="file" accept=".csv,.tsv,.txt" style={{ display: "none" }} onChange={onFile} /><div style={{ textAlign: "center", padding: "24px 0" }}><div style={{ fontSize: 40, marginBottom: 8 }}></div><div style={{ fontSize: 16, fontWeight: 600, color: "var(--text-primary)" }}>Upload CSV / Spreadsheet</div><div style={{ fontSize: 13, color: "var(--text-dim)", marginTop: 4 }}>Export from RVU Wallet and upload</div></div></div>
    <div style={{ textAlign: "center", color: "var(--text-faint)", fontSize: 13, margin: "14px 0" }}>- or -</div>
    <div style={{ ...S.card, border: "1px solid var(--border-default)", cursor: "pointer" }} onClick={() => setMode("paste")}><div style={{ textAlign: "center", padding: "24px 0" }}><div style={{ fontSize: 40, marginBottom: 8 }}></div><div style={{ fontSize: 16, fontWeight: 600, color: "var(--text-primary)" }}>Paste Data</div><div style={{ fontSize: 13, color: "var(--text-dim)", marginTop: 4 }}>Copy rows from a spreadsheet and paste</div></div></div>
    <div style={{ ...S.card, marginTop: 16, background: "var(--bg-inset)", border: "1px solid var(--border-subtle)" }}><div style={{ ...S.cardLabel, marginBottom: 8 }}>Complete CMS Database</div><div style={{ fontSize: 12, color: "var(--text-muted)", lineHeight: 1.6 }}>{Object.keys(cptMap).length} preloaded codes  {DATA_VERSION}</div></div>
  </div>);

  if (mode === "paste") return (<div className="rvu-readable" style={S.page}><div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}><button onClick={() => setMode("choose")} style={{ ...S.backBtn, minHeight: 44 }}>Back</button><h1 style={{ ...S.title, marginBottom: 0 }}>Paste Data</h1></div>
    <textarea value={raw} onChange={e => setRaw(e.target.value)} placeholder={"Date,CPT,Description,wRVU,Modifier\n01/15/2025,47562,Lap cholecystectomy,10.21,"} style={{ ...S.notesInput, minHeight: 200, fontFamily: "'JetBrains Mono', monospace", lineHeight: 1.6 }} />
    <div style={{ display: "flex", gap: 8, marginTop: 12 }}><button onClick={() => setMode("choose")} style={S.secondaryBtn}>Cancel</button><button onClick={() => doParse(raw)} className="rvu-action" disabled={!raw.trim()} style={{ ...S.saveBtn, flex: 1, opacity: raw.trim() ? 1 : 0.4 }}>Parse Data </button></div>
  </div>);

  if (mode === "preview" && parsed) {
    const matched = parsed.entries.filter(e => cptMap[e.cptCode]); const tRVU = parsed.entries.reduce((s, e) => s + creditedRVU(e), 0);
    const changed = !status && plan.source !== data.entries;
    const total = plan.add.reduce((sum, e) => sum + creditedRVU(e), 0);
    const details = e => {
      const reviewFigure = value => Number.isFinite(value) ? value.toFixed(2) : String(value);
      return [
        (e.modifiers || []).join(", ") || "No modifiers", "base " + reviewFigure(e.baseRVU), "adjusted " + reviewFigure(e.adjustedRVU),
        isNoCredit(e) ? "no credit" : "credited", e.isCall ? ["Call", entrySiteLabel(e, data.paySites || [])].filter(Boolean).join(" ") : "Private",
        e.encounterId ? "linked encounter" : "", e.description, e.category
      ].filter(Boolean).join(" / ");
    };
    const changePick = (index, pick) => setChoices(prev => ({ ...prev, [index]: pick }));
    const tPages = Math.ceil(plan.rows.length / PS);
    return (<div className="rvu-readable" style={S.page}><div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}><button onClick={() => { setMode(raw ? "paste" : "choose"); setParsed(null); }} style={{ ...S.backBtn, minHeight: 44 }}>Back</button><h1 style={{ ...S.title, marginBottom: 0 }}>Import Preview</h1></div>
      {status === "ok" ? <div style={S.successBanner}>Imported {plan.add.length} / Skipped {plan.skipped}</div>
        : changed ? <div role="alert" style={S.card}>History changed. Review this file again before importing.
          <button onClick={() => { setChoices({}); setParsed(reviewImport(parsed, data.entries)); setPage(0); }} style={{ ...S.secondaryBtn, width: "100%", marginTop: 8 }}>Review again</button>
        </div> : <div style={S.card}>
          <div style={S.cardLabel}>Import plan</div>
          <div role="status" style={{ color: "var(--text-primary)", fontSize: 14, lineHeight: 1.6 }}>
            Add {plan.add.length} ({total.toFixed(2)} wRVUs) / Skip {plan.skipped} / Review {plan.pending}
          </div>
          <div style={{ color: "var(--text-muted)", fontSize: 12, lineHeight: 1.5, marginTop: 4 }}>
            Each saved match skips one copy. Extra copies are included. Choose Add separately or Skip when modifiers differ. Saved procedures stay unchanged.
          </div>
          {plan.pending > 0 && <button onClick={() => setPage(Math.floor(plan.rows.findIndex(r => !r.pick) / PS))}
            style={{ ...S.secondaryBtn, width: "100%", marginTop: 8 }}>Show first page needing review</button>}
        </div>}
      <div style={{ ...S.card, background: "linear-gradient(135deg, var(--bg-card), var(--bg-inset))", border: "1px solid var(--border-default)" }}><div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>{[[parsed.entries.length, "File rows", "var(--text-bright)"], [tRVU.toFixed(2), "File wRVUs", "var(--accent-sky)"], [matched.length, "CPT matches", "var(--accent-green)"]].map(([v, l, c]) => (<div key={l} style={{ textAlign: "center", minWidth: 0, overflowWrap: "anywhere" }}><div style={{ fontSize: 19, fontFamily: "JetBrains Mono", fontWeight: 700, color: c }}>{v}</div><div style={{ fontSize: 10, color: "var(--text-dim)", textTransform: "uppercase", letterSpacing: 0.5 }}>{l}</div></div>))}</div></div>
      {parsed.errors.length > 0 && <div style={{ background: "var(--wash-gold-strong)", border: "1px solid rgba(var(--edge-warning-soft-rgb),0.25)", borderRadius: 10, padding: 12, marginBottom: 12 }}><div style={{ fontSize: 12, fontWeight: 600, color: "var(--accent-amber-soft)", marginBottom: 4 }}> Warnings</div>{parsed.errors.slice(0, 6).map((e, i) => <div key={i} style={{ fontSize: 11, color: "var(--accent-amber-pale)", padding: "2px 0" }}>{e}</div>)}</div>}
      <div style={S.card}><div style={S.cardLabel}>Preview ({plan.rows.length} rows)</div>
        <div key={page} style={{ maxHeight: 340, overflowY: "auto", scrollbarWidth: "thin" }}>
        {plan.rows.slice(page * PS, (page + 1) * PS).map((r, i) => {
          var n = page * PS + i, e = r.entry;
          return (<div key={n} style={{ padding: "10px 0", borderBottom: "1px solid var(--border-default)", overflowWrap: "anywhere", lineHeight: 1.5 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: "var(--text-bright)" }}>{n + 1}. {e.date} / {e.cptCode} / {r.pick === "add" ? "Add" : r.pick === "skip" ? "Skip" : "Review"}</div>
            <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{details(e)}</div>
            {r.kind !== "new" && <div style={{ marginTop: 4, fontSize: 12, color: "var(--text-primary)" }}>
              {r.kind === "exact" ? "Same date, code, notes and modifiers" : r.kind === "repeat" ? "Extra copy in this file" : "Same date, code and notes, different modifiers"}
              {r.kept && <div style={{ color: "var(--text-muted)", marginTop: 4 }}>Saved figures kept / {details(r.kept)}</div>}
              {r.matches.map((s, j) => <div key={j} style={{ marginTop: 4 }}>Saved {j + 1} / {details(s)}</div>)}
              {!status && !changed && <div role="group" aria-label={"Import row " + (n + 1)} style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 6 }}>
                {["add", "skip"].map(p => <button key={p} aria-pressed={r.pick === p} onClick={() => changePick(n, p)}
                  style={{ ...S.secondaryBtn, minHeight: 44, minWidth: 64, flex: "1 0 auto", padding: "8px 10px",
                    border: r.pick === p ? "2px solid var(--accent-sky-soft)" : "1px solid var(--border-default)" }}>
                  {r.pick === p ? "Selected / " : ""}{p === "add" ? "Add separately" : "Skip"}
                </button>)}
              </div>}
            </div>}
          </div>);
        })}</div>
        {tPages > 1 && <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: 8 }}><button onClick={() => setPage(p => Math.max(0, p-1))} className="rvu-action" disabled={page === 0} style={{ ...S.pgBtn, opacity: page === 0 ? 0.3 : 1 }}>Prev</button><span style={{ fontSize: 11, color: "var(--text-dim)", fontFamily: "JetBrains Mono" }}>{page+1}/{tPages}</span><button onClick={() => setPage(p => Math.min(tPages-1, p+1))} className="rvu-action" disabled={page === tPages-1} style={{ ...S.pgBtn, opacity: page === tPages-1 ? 0.3 : 1 }}>Next</button></div>}</div>
      <div style={{ display: "flex", gap: 8, marginTop: 8 }}><button onClick={() => { setParsed(null); setMode("choose"); setRaw(""); }} style={S.secondaryBtn}>Cancel</button><button onClick={doImport} className="rvu-action" disabled={!!status || changed || !parsed.entries.length || plan.pending > 0} style={{ ...S.saveBtn, flex: 2, background: "linear-gradient(135deg, var(--fill-success), var(--fill-success-end))" }}>{plan.pending ? "Review " + plan.pending + " first" : plan.add.length ? "Import " + plan.add.length + (plan.add.length === 1 ? " procedure" : " procedures") : "Done"}</button></div>
    </div>);
  }
  return null;
}

// =======================================
// HISTORY
// =======================================
History.acceptsMissingModifiers = true;
function History({ data, db, cptMap, categories, upd, setView, showUndo, historyPreset }) {
  const [filter, setFilter] = useState(""); const [sortBy, setSortBy] = useState("date"); const [groupBy, setGroupBy] = useState("date");
  const [editId, setEditId] = useState(null);
  const [editDate, setEditDate] = useState("");
  const [editCode, setEditCode] = useState("");
  const [editMods, setEditMods] = useState([]);
  const [editNotes, setEditNotes] = useState("");
  const [editSearch, setEditSearch] = useState("");
  const [editPatient, setEditPatient] = useState("");
  const [editIsCall, setEditIsCall] = useState(false);
  // Call site + credit drafts (7b). editSite: "" (Private / not picked yet), a
  // site id, or CALL_SITE_OTHER. editRederive: "Apply site rule" tapped.
  // editApplyEnc: also give the rest of the encounter the new call fields.
  const [editSite, setEditSite] = useState("");
  const [editRederive, setEditRederive] = useState(false);
  const [editApplyEnc, setEditApplyEnc] = useState(true);
  const [fixHidden, setFixHidden] = useState(false); // "Not now" on the call-site fix-up card (this visit)
  // Fix-up cases the user chose to keep without a site: ids remembered on
  // this device (a UI choice outside the data store, like the theme).
  const [fixKept, setFixKept] = useState(function() {
    try { var v = JSON.parse(localStorage.getItem("rvu-callfix-kept") || "[]"); return Array.isArray(v) ? v.filter(function(x) { return typeof x === "string"; }) : []; } catch (e) { return []; }
  });
  // Manual wRVU draft, used ONLY when the user actively changes an entry's
  // code to one the database doesn't know. Prefilled with the entry's prior
  // base value, so leaving it untouched means "keep prior value".
  const [editManualBase, setEditManualBase] = useState("");
  // Add-mode: editId === ADD_SENTINEL means the panel is creating a NEW
  // sibling procedure instead of editing one. addSourceId is the entry the
  // panel was opened from - needed to backfill initials onto a standalone
  // source entry so the pair merges into an encounter card (buildEncounters
  // keys on encounterId). Real ids are Date.now()-based; no collision.
  const [addSourceId, setAddSourceId] = useState(null);
  const addSavingRef = useRef(false);
  // editSnap: the open panel's values, taken by the editId effect below
  // cancelEdit (for the discard check). listScroll: the list's offset,
  // saved by keepListScroll (startEdit / startAdd) and restored by that
  // effect on close.
  const editSnap = useRef(null);
  const listScroll = useRef(null);
  // editNotesLinked: the Notes box is still in Log's form for the Patient ID
  // ("XX - note", bare "XX", or the plain note when the initials are empty -
  // utils.js notesForInitials); set by startEdit / startAdd /
  // addAnother, kept by the Patient ID and Notes onChanges.
  // editNotesLinkable: the panel opened linked, so a Notes edit may restore
  // the link (notesLinkAfterEdit); set with it by the three openers.
  const editNotesLinked = useRef(false);
  const editNotesLinkable = useRef(false);
  var ADD_SENTINEL = "__add__";
  // A "Logged, no credit" line elsewhere opens History on the No credit chip
  // with its date range (App's one-shot historyPreset, cleared after mount).
  var hp = historyPreset && historyPreset.current;
  const [dateRange, setDateRange] = useState(function() { return hp && hp.start ? "custom" : "all"; });
  const [customStart, setCustomStart] = useState(function() { return hp && hp.start ? hp.start : ""; });
  const [customEnd, setCustomEnd] = useState(function() { return hp && hp.end ? hp.end : ""; });
  const [showCallFilter, setShowCallFilter] = useState(function() { return hp ? hp.type : "all"; });
  const { entries, settings } = data;

  var dateRangeBounds = useMemo(function() {
    var now = new Date();
    var todayStr = localYMD(now);
    if (dateRange === "all") return null;
    if (dateRange === "today") return { start: todayStr, end: todayStr };
    if (dateRange === "week") {
      var ws = new Date(now); ws.setDate(now.getDate() - now.getDay()); ws.setHours(0,0,0,0);
      return { start: localYMD(ws), end: todayStr };
    }
    if (dateRange === "month") {
      return { start: now.getFullYear() + "-" + String(now.getMonth() + 1).padStart(2, "0") + "-01", end: todayStr };
    }
    if (dateRange === "lastMonth") {
      var lm = new Date(now.getFullYear(), now.getMonth() - 1, 1);
      var lmEnd = new Date(now.getFullYear(), now.getMonth(), 0);
      return { start: localYMD(lm), end: localYMD(lmEnd) };
    }
    if (dateRange === "quarter") {
      var qStart = new Date(now.getFullYear(), Math.floor(now.getMonth() / 3) * 3, 1);
      return { start: localYMD(qStart), end: todayStr };
    }
    if (dateRange === "ytd") {
      var ys = currentYearStartYMD(settings.yearStart, todayLocal());
      return { start: ys, end: todayStr };
    }
    if (dateRange === "custom") {
      return { start: customStart || "2000-01-01", end: customEnd || todayStr };
    }
    return null;
  }, [dateRange, customStart, customEnd, settings.yearStart]);

  const filtered = useMemo(() => {
    let items = [...entries];
    if (dateRangeBounds) {
      items = items.filter(function(e) { return e.date >= dateRangeBounds.start && e.date <= dateRangeBounds.end; });
    }
    if (showCallFilter === "private") items = items.filter(function(e) { return !e.isCall; });
    if (showCallFilter === "call") items = items.filter(function(e) { return e.isCall; });
    if (showCallFilter === "nc") items = items.filter(isNoCredit);
    if (filter.trim()) {
      const terms = filter.toLowerCase().split(/\s+/).filter(function(t) { return t; });
      var paySites = data.paySites || [];
      items = items.filter(function(e) {
        var f = cptMap[e.cptCode];
        // Also matches a call case's site name and "no credit" (not the word
        // "call", so results stay the same for users without sites).
        var hay = (e.cptCode + " " + e.description + " " + e.category + " " + (e.notes || "") + " " + (f && f.friendly ? f.friendly : "") + " " + entrySiteLabel(e, paySites) + (isNoCredit(e) ? " no credit" : "")).toLowerCase();
        for (var i = 0; i < terms.length; i++) { if (hay.indexOf(terms[i]) === -1) return false; }
        return true;
      });
    }
    // Dates are "YYYY-MM-DD" strings: comparing them directly gives the same
    // order as building two Date objects per comparison, much faster.
    items.sort((a, b) => { if (sortBy === "rvu") return b.adjustedRVU - a.adjustedRVU; if (sortBy === "code") return a.cptCode.localeCompare(b.cptCode); return b.date < a.date ? -1 : b.date > a.date ? 1 : 0; });
    return items;
  }, [entries, filter, sortBy, dateRangeBounds, showCallFilter, cptMap, data.paySites]);
  const grouped = useMemo(() => { if (groupBy === "none") return { "All": filtered }; const g = {}; filtered.forEach(e => { const k = groupBy === "date" ? e.date : e.category; if (!g[k]) g[k] = []; g[k].push(e); }); return g; }, [filtered, groupBy]);
  // Render about ROWS_STEP rows and add more on demand - thousands of rows on
  // a phone are slow to draw. The window follows the ON-SCREEN order (group
  // by group), so only the last group above "Show more" can be partial, and
  // a DAY is never split when grouping by date (encounter cards must see the
  // whole day or their totals would be wrong). Totals, group headers and
  // Export still use the FULL filtered list.
  var ROWS_STEP = 150;
  const [rowLimit, setRowLimit] = useState(ROWS_STEP);
  useEffect(function() { setRowLimit(ROWS_STEP); }, [filter, sortBy, dateRangeBounds, showCallFilter, groupBy]);
  useEffect(function() { if (historyPreset) historyPreset.current = null; }, []);
  const visible = useMemo(function() {
    var ids = {}, n = 0, keys = Object.keys(grouped);
    for (var gi = 0; gi < keys.length && n < rowLimit; gi++) {
      var list = grouped[keys[gi]];
      var take = groupBy === "date" ? list.length : Math.min(list.length, rowLimit - n);
      for (var i = 0; i < take; i++) ids[list[i].id] = true;
      n += take;
    }
    return { ids: ids, count: n };
  }, [grouped, groupBy, rowLimit]);
  var visibleIds = visible.ids;
  const del = function(id) {
    var entry = data.entries.find(function(e) { return e.id === id; });
    upd(prev => ({ ...prev, entries: prev.entries.filter(e => e.id !== id) }));
    if (entry) {
      showUndo({ type: "delete", entries: [entry], message: "Deleted " + (entry.cptCode || "entry") + " (" + entry.adjustedRVU.toFixed(2) + " wRVU)" });
    }
  };
  const tF = filtered.reduce((s, e) => s + creditedRVU(e), 0);
  const filteredCount = filtered.length;
  const ncF = filtered.filter(isNoCredit).length; // no-credit rows: counted as procedures, out of the wRVU/$ totals
  const [swipedId, setSwipedId] = useState(null);
  var touchStart = useRef({ x: 0, id: null });

  var handleTouchStart = function(id, e) {
    touchStart.current = { x: e.touches[0].clientX, id: id };
  };
  var handleTouchEnd = function(id, e) {
    var dx = e.changedTouches[0].clientX - touchStart.current.x;
    if (dx < -60 && touchStart.current.id === id) { setSwipedId(id); }
    else if (dx > 30) { setSwipedId(null); }
  };

  // Build encounter groups within a date group
  var buildEncounters = function(items) {
    var encounters = [];
    var encMap = {};
    var order = [];
    items.forEach(function(e) {
      if (e.encounterId) {
        if (!encMap[e.encounterId]) {
          encMap[e.encounterId] = [];
          order.push({ type: "enc", key: e.encounterId });
        }
        encMap[e.encounterId].push(e);
      } else {
        order.push({ type: "single", entry: e });
      }
    });
    return order.map(function(o) {
      if (o.type === "enc") {
        var ents = encMap[o.key];
        if (ents.length === 1) return { type: "single", entry: ents[0] };
        return { type: "encounter", patient: o.key, entries: ents, totalRVU: ents.reduce(function(s, x) { return s + creditedRVU(x); }, 0), ncCount: ents.filter(isNoCredit).length };
      }
      return o;
    });
  };

  // Single procedure row (reused by both grouped and ungrouped)
  var renderProcRow = function(e, compact) {
    var isSwiped = swipedId === e.id;
    return (<div key={e.id} style={{ position: "relative", overflow: "hidden" }}
      onTouchStart={function(ev) { handleTouchStart(e.id, ev); }}
      onTouchEnd={function(ev) { handleTouchEnd(e.id, ev); }}
    >
      <div style={{ ...S.historyItem, transform: isSwiped ? "translateX(-80px)" : "translateX(0)", transition: "transform 0.2s ease", borderBottom: compact ? "1px solid rgba(var(--edge-divider-rgb),0.3)" : "1px solid rgba(var(--edge-divider-rgb),0.5)" }}>
        <div style={{ flex: 1, cursor: "pointer" }} onClick={function() { startEdit(e); }}>
          <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
            <span style={S.histCode}>{e.cptCode}</span>
            {(e.modifiers || []).map(function(m) { return <span key={m} style={S.histMod}>{m}</span>; })}
            {e.isCall && <span style={{ fontSize: 9, color: "var(--accent-violet)", background: "var(--tag-call-selected)", padding: "1px 5px", borderRadius: 3 }}>{"call" + (entrySiteId(e) ? " \u00B7 " + entrySiteLabel(e, data.paySites || []) : "")}</span>}
            {isNoCredit(e) && <span style={S.ncTag}>no credit</span>}
            {e.imported &&<span style={{ fontSize: 9, color: "var(--text-dim)", background: "var(--tag-bg)", padding: "1px 5px", borderRadius: 3 }}>imported</span>}
            {getGlobalDays(e.cptCode) && <span style={{ fontSize: 9, padding: "1px 5px", borderRadius: 3, background: "var(--wash-neutral-strong)", border: "1px solid rgba(var(--edge-neutral-rgb),0.15)", color: getGlobalColor(e.cptCode), fontFamily: "JetBrains Mono", fontWeight: 600 }}>{getGlobalDays(e.cptCode)}</span>}
            {!compact && e.encounterId && <span style={{ fontSize: 9, color: "var(--text-muted)", background: "var(--wash-muted-strong)", padding: "1px 5px", borderRadius: 3 }}>{e.encounterId}</span>}
          </div>
          <div style={S.histDesc}>{(cptMap[e.cptCode] && cptMap[e.cptCode].friendly) || e.description}</div>
          {cptMap[e.cptCode] && cptMap[e.cptCode].friendly && !compact && <div style={{ fontSize: 10, color: "var(--text-faint)", marginTop: 1 }}>{e.description}</div>}
          {groupBy !== "date" && <div style={{ fontSize: 11, color: "var(--text-dim)", marginTop: 2 }}>{fmtShort(e.date)}</div>}
          {e.notes && !compact && <div style={S.histNotes}>{e.notes}</div>}
        </div>
        <div style={{ textAlign: "right", flexShrink: 0 }}>
          <div style={isNoCredit(e) ? { ...S.histRVU, color: "var(--text-dim)" } : S.histRVU}>{e.adjustedRVU.toFixed(2)}</div>
          <div style={{ fontSize: 11, color: "var(--accent-green)", fontFamily: "JetBrains Mono" }}>${(creditedRVU(e) * settings.ratePerRVU).toFixed(0)}</div>
          {/* 44px tap area in the same 22px of layout: it grows up over the
              $ line (the row clips below its 10px bottom padding). */}
          {!isSwiped && <button onClick={function(ev) { ev.stopPropagation(); del(e.id); }} aria-label={"Delete " + e.cptCode} style={{ ...S.deleteBtn, minWidth: 44, minHeight: 44, padding: "0 4px", marginTop: -12, marginBottom: -10 }}>Delete</button>}
        </div>
      </div>
      {isSwiped && <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: 80, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <button onClick={function() { del(e.id); setSwipedId(null); }} style={{ width: "100%", height: "100%", background: "var(--fill-delete)", border: "none", color: "var(--on-fill)", fontSize: 12, fontWeight: 700, cursor: "pointer" }}>Delete</button>
      </div>}
    </div>);
  };

  var exportFiltered = function() {
    var h = ["Date","CPT","Description","Category","Type","Base wRVU","Modifiers","Adjusted wRVU","Compensation","Patient","Notes","Credit"];
    var rows = filtered.map(function(e) {
      return [e.date, e.cptCode, e.description || "", e.category, e.isCall ? "Call" : "Private", e.baseRVU, (e.modifiers || []).join(";"), e.adjustedRVU.toFixed(2), (creditedRVU(e) * settings.ratePerRVU).toFixed(2), e.encounterId || "", e.notes || "", isNoCredit(e) ? "No credit" : "Credited"];
    });
    var csv = [h.join(",")].concat(rows.map(function(r) { return r.map(csvField).join(","); })).join("\n");
    var suffix = dateRange !== "all" ? "-" + dateRange : "";
    downloadBlob(new Blob([csv], { type: "text/csv" }), "rvu-history" + suffix + "-" + todayLocal() + ".csv");
  };

  // Opening the panel from the list remembers where the list was.
  var keepListScroll = function() { var sc = document.querySelector(".rvu-content"); if (listScroll.current === null) listScroll.current = sc ? sc.scrollTop : null; };
  const startEdit = (e) => {
    keepListScroll();
    setEditId(e.id);
    setEditDate(e.date);
    setEditCode(e.cptCode);
    setEditMods(e.modifiers || []);
    setEditNotes(e.notes || "");
    setEditSearch("");
    setEditPatient(e.encounterId || "");
    editNotesLinked.current = editNotesLinkable.current = notesHasInitials(e.notes, e.encounterId);
    setEditIsCall(!!e.isCall);
    setEditSite(entrySiteKey(e));
    setEditRederive(false);
    setEditApplyEnc(true);
    setEditManualBase(String(e.baseRVU || 0));
  };

  // The panel's values as one string (modifiers order-free), for the
  // discard check - an array, never an object literal with an isCall key
  // (check.js G8).
  var editJSON = function() { return JSON.stringify([editDate, editCode, (editMods || []).slice().sort(), editNotes, editPatient, editIsCall, editSite, editManualBase, editRederive, editApplyEnc]); };
  // An instant jump: .rvu-content's smooth scroll-behavior would animate a
  // plain scrollTop assignment (callpay.js rates focus).
  var jumpTo = function(top) { var sc = document.querySelector(".rvu-content"); if (!sc) return; if (sc.scrollTo) sc.scrollTo({ top: top, behavior: "instant" }); else sc.scrollTop = top; };
  // Back / Cancel ask before discarding a change; the saves and Delete close
  // the panel directly.
  const cancelEdit = () => {
    if (editSnap.current && editJSON() !== editSnap.current && !confirm(editId === ADD_SENTINEL ? "Discard this new procedure?" : "Discard changes to this procedure?")) return;
    setEditId(null); setAddSourceId(null);
  };
  // On every editId change (open, add mode, "+ Save + add another", close):
  // an open panel snapshots what it shows and starts at the top; a closed
  // one returns the list to where it was (approximate if rows moved: the
  // same pixel offset, clamped only if the list got shorter).
  useEffect(function() {
    if (editId) { editSnap.current = editJSON(); jumpTo(0); return; }
    editSnap.current = null;
    if (listScroll.current !== null) { var top = listScroll.current; listScroll.current = null; setTimeout(function() { jumpTo(top); }, 0); }
  }, [editId]);

  // Open the panel in add mode, inheriting the encounter context (date,
  // initials, call status, notes) from a source entry. Notes are copied
  // verbatim: siblings logged together share one identical notes string, and
  // the encounter-count fallback keys on notes.substring(0,2). Patient ID
  // edits keep the notes prefix in step (utils.js notesForInitials).
  var startAdd = function(src) {
    keepListScroll();
    setEditId(ADD_SENTINEL);
    setAddSourceId(src.id);
    setEditDate(src.date);
    setEditCode("");
    setEditMods([]);
    setEditNotes(src.notes || "");
    setEditSearch("");
    setEditPatient(src.encounterId || "");
    editNotesLinked.current = editNotesLinkable.current = notesHasInitials(src.notes, src.encounterId);
    setEditIsCall(!!src.isCall);
    setEditSite(entryAddSiteKey(src, fixKept));
    setEditRederive(false);
    addSavingRef.current = false;
  };

  // From inside the edit panel: commit the current edits first (so the new
  // sibling inherits exactly what was just saved), then reopen in add mode.
  var addAnother = function() {
    var srcId = editId;
    var orig = data.entries.find(function(x) { return x.id === srcId; });
    // Only a save that went through opens add mode: a blocked save (no
    // date, call site needed, unknown code without a wRVU - the button is
    // disabled then anyway) must never drop the edit.
    if (!saveEdit()) return;
    // Add mode starts from the row just saved, as startAdd would.
    editNotesLinked.current = editNotesLinkable.current = notesHasInitials(editNotes, editPatient);
    setAddSourceId(srcId);
    setEditId(ADD_SENTINEL);
    setEditCode("");
    setEditMods([]);
    setEditSearch("");
    setEditRederive(false); // the site pick carries over; the source now holds the saved result
    // ...but not an old siteless case's unknown site: the new case asks for one.
    if (editSite === CALL_SITE_OTHER && orig && entryAddSiteKey(orig, fixKept) === "") setEditSite("");
    addSavingRef.current = false;
  };

  // The open panel's call inputs (7b): the source case (edit: the case; add:
  // the encounter's source), its own deleted site, and whether Save waits for
  // a site pick. Credit itself is decided only by utils.js entryWithCall.
  var editCallInfo = function() {
    var sites = data.paySites || [];
    var srcId = editId === ADD_SENTINEL ? addSourceId : editId;
    var src = data.entries.find(function(x) { return x.id === srcId; }) || null;
    var sid = src && src.isCall ? entrySiteId(src) : "";
    var gone = sid && !paySiteById(sites, sid) ? { id: sid, label: entrySiteLabel(src, sites) } : null;
    return { sites: sites, src: src, gone: gone, need: editIsCall && editSite === "" && (sites.length > 0 || !!gone) };
  };
  var siteChip = function(on) { return { flex: "1 1 120px", minHeight: 44, padding: "6px 10px", borderRadius: 10, border: on ? "2px solid var(--ring-call)" : "1px solid var(--border-default)", background: on ? "var(--wash-call-strong)" : "var(--bg-card)", color: on ? "var(--accent-violet)" : "var(--text-dim)", fontSize: 12, fontWeight: 600, cursor: "pointer", textAlign: "left" }; };

  // Add-mode save: appends a NEW entry in the Log flow's shape. Unlike
  // saveEdit, an unknown code is refused (the Log flow skips unknown codes;
  // a 0-RVU orphan would be silent junk). Append is not idempotent, so the
  // ref lock guards double-taps; it resets on the next startAdd/addAnother.
  var saveAdd = function() {
    var info = cptMap[editCode];
    var ci = editCallInfo();
    if (!info || addSavingRef.current || ci.need || !isYMD(editDate)) return;
    addSavingRef.current = true;
    var adj = calcAdj(info.wRVU, editMods);
    var newEntry = entryWithCall({
      id: Date.now().toString() + "-h-" + Math.random().toString(36).slice(2, 8),
      date: editDate,
      cptCode: editCode,
      description: info.desc,
      category: info.category,
      baseRVU: info.wRVU,
      modifiers: editMods.slice(),
      adjustedRVU: adj,
      notes: editNotes,
      encounterId: editPatient || undefined,
      isCall: editIsCall,
      imported: false
    }, ci.src, editIsCall, editSite, ci.sites, editRederive);
    var srcId = addSourceId;
    var pat = editPatient;
    upd(function(prev) {
      var next = prev.entries.concat([newEntry]);
      // Backfill initials onto a source entry that had none so the pair
      // groups into one encounter card. Undo removes only the new entry;
      // the backfilled initials stay (harmless).
      if (pat && srcId) {
        next = next.map(function(x) { return x.id === srcId && !x.encounterId ? { ...x, encounterId: pat } : x; });
      }
      return { ...prev, entries: next };
    });
    showUndo({ type: "log", ids: [newEntry.id], message: "Added " + editCode + " (" + adj.toFixed(2) + " wRVU" + (isNoCredit(newEntry) ? ", no credit" : "") + ")" });
    setEditId(null);
    setAddSourceId(null);
  };

  // Snapshot-authoritative save. WHAT an edit writes is decided in ONE place,
  // utils.js entryEditFields (check.js contract tests, 5f-18, 5f-19): an edit that
  // does not change the CPT code NEVER re-derives wRVU/description/category
  // from the database (the old path silently wrote 0 for an imported/unknown
  // code - editing just a note destroyed the value); the db is consulted only
  // when the user actively changed to a KNOWN code; a change to an unknown
  // code takes the explicit manual value - never a silent zero. And an edit
  // that changes neither the code nor the SET of modifiers writes neither
  // modifiers nor the adjusted wRVU: the stored snapshot stays exactly as it
  // is, whatever the modifier table says today. Only a changed code or
  // modifier is recalculated - never call calcAdj here. Returns true only
  // when the edit was written (addAnother opens add mode only then).
  const saveEdit = () => {
    var orig = data.entries.find(function(e) { return e.id === editId; });
    if (!orig) { setEditId(null); return false; }
    if (editCallInfo().need || !isYMD(editDate)) return false; // Save is disabled in these states; backstop
    var edited = entryEditFields(orig, { date: editDate, cptCode: editCode, info: cptMap[editCode] || null, manualBase: editManualBase, modifiers: editMods, notes: editNotes, patient: editPatient });
    if (!edited) return false; // a changed, unknown code with no usable wRVU: Save is disabled in this state; backstop
    var call = editIsCall, siteKey = editSite, rederive = editRederive, applyEnc = editApplyEnc, id = editId;
    // Credit and site through utils.js entryWithCall (kept unless Call/
    // Private, site or the side of the start date changed, or the rule was
    // re-applied). The rest of the encounter - read from prev, matched on the
    // case BEFORE this edit - takes the new call fields when the box is
    // checked; only mates whose call fields change are rewritten.
    upd(function(prev) {
      var sites = prev.paySites || [];
      var cur = prev.entries.find(function(x) { return x.id === id; });
      if (!cur) return prev;
      var mates = applyEnc ? entryEncounterCallPlan(prev.entries, cur, call, siteKey, sites, rederive) : {};
      return { ...prev, entries: prev.entries.map(function(e) {
        if (e.id === id) return entryWithCall({ ...e, ...edited, isCall: call }, e, call, siteKey, sites, rederive);
        return mates[e.id] || e;
      }) };
    });
    setEditId(null);
    return true;
  };

  const toggleEditMod = (mc) => { setEditMods(prev => prev.includes(mc) ? prev.filter(m => m !== mc) : [...prev, mc]); };

  // Ranked like Log's search (utils.js rankCPTMatches): exact code, prefix,
  // fewer typed words held only in weak ("~") search words, most-used,
  // favorites, short words (3 characters or fewer, not all digits) as whole
  // words, then at a word start, then CPT order - the top 10 are the likely
  // ones.
  const editUsage = useMemo(() => {
    var counts = {};
    (data.entries || []).forEach(function(e) { counts[e.cptCode] = (counts[e.cptCode] || 0) + 1; });
    return counts;
  }, [data.entries]);
  const editFiltered = useMemo(() => {
    if (!editSearch.trim()) return [];
    var q = editSearch.trim().toLowerCase();
    return rankCPTMatches(db.filter(c => matchesCPTQuery(c, q)), q, editUsage, data.favorites || []).slice(0, 10);
  }, [editSearch, db, editUsage, data.favorites]);

  // Edit / add panel (add mode when editId is the sentinel)
  if (editId) {
    var isAddMode = editId === ADD_SENTINEL;
    var editInfo = cptMap[editCode];
    var editOrig = isAddMode ? null : data.entries.find(function(e) { return e.id === editId; });
    var editCodeChanged = editOrig ? editCode !== editOrig.cptCode : false;
    var editUnknownChanged = editCodeChanged && !editInfo;
    // Display mirrors what save will write: the stored snapshot for an
    // unchanged code (known or not - saveEdit never re-derives it), the db
    // value for a newly picked known code, the manual draft for an
    // actively-changed unknown code. Never a phantom 0.
    var editBase = editOrig && !editCodeChanged ? (editOrig.baseRVU || 0)
      : editInfo ? editInfo.wRVU
      : editUnknownChanged ? (parseFloat(editManualBase) || 0) : 0;
    // The adjusted wRVU follows Save's rule (utils.js entryEditKeeps, the test
    // entryEditFields writes by): while the code and the SET of modifiers are
    // the stored ones, Save writes neither, so the STORED value is shown as it
    // is - never recalculated. A changed code or modifier is recalculated
    // (editCalc), and the "Saved ..., after save ..." line under the tiles
    // shows both figures when they differ - but not while a changed code that
    // is not in the database has no usable typed wRVU (Save is disabled then,
    // so there is no "after save"). editBase above mirrors the base
    // entryEditFields resolves; check.js 5f-18 pins every line here and 5f-19
    // runs this block and saveEdit on made-up cases.
    var editKeeps = !isAddMode && entryEditKeeps(editOrig, editCode, editMods);
    var editCalc = calcAdj(editBase, editMods);
    var editStored = editOrig ? editOrig.adjustedRVU : editCalc;
    var editAdj = editKeeps && typeof editStored === "number" ? editStored : editCalc;
    var editReprice = !isAddMode && !!editOrig && !editKeeps && !(editUnknownChanged && isNaN(parseFloat(editManualBase))) && typeof editStored === "number" && editStored.toFixed(2) !== editCalc.toFixed(2);
    // Call site + credit (7b). The preview runs the SAME entryWithCall as
    // Save, so what it shows is what Save writes. editRuleNC is the current
    // site rule; a kept snapshot that disagrees offers "Apply site rule".
    var ci = editCallInfo();
    var editPv = entryWithCall({ date: editDate, adjustedRVU: editAdj }, ci.src, editIsCall, editSite, ci.sites, editRederive);
    var editNC = isNoCredit(editPv);
    var editRuleNC = isNoCredit(entryWithCall({ date: editDate, adjustedRVU: editAdj }, ci.src, editIsCall, editSite, ci.sites, true));
    var editMismatch = !isAddMode && !editRederive && editRuleNC !== editNC;
    var editSiteLbl = editIsCall ? entrySiteLabel(editPv, ci.sites) : "";
    var editMates = !isAddMode && editOrig ? entryEncounterCallPlan(data.entries, editOrig, editIsCall, editSite, ci.sites, editRederive) : {};
    var editMateOuts = Object.keys(editMates).map(function(k) { return editMates[k]; });
    var editOffer = editIsCall && callNoCreditDate(editDate) ? payCreditOffers(ci.sites).filter(function(o) { return o.site.id === editSite; })[0] || null : null;
    var applyEditOffer = function() {
      if (!editOffer || !confirm(payCreditConfirm([editOffer]))) return;
      var sid = editOffer.site.id;
      upd(function(prev) { return { ...prev, paySites: payApplyNoCredit(prev.paySites || [], [sid]) }; });
    };
    // A cleared or impossible date would save "" and drop the case out of
    // every dated total (Log refuses it the same way).
    var editDateOk = isYMD(editDate);
    var editSaveDisabled = (editUnknownChanged && isNaN(parseFloat(editManualBase))) || ci.need || !editDateOk;
    return (<div className="rvu-readable" style={S.page}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}><button onClick={cancelEdit} style={{ ...S.backBtn, minHeight: 44 }}>Back</button><h1 style={{ ...S.title, marginBottom: 0 }}>{isAddMode ? "Add Procedure" : "Edit Procedure"}</h1></div>
      {isAddMode && <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: -10, marginBottom: 12 }}>Adding to this encounter - date, patient, call status and call site are carried over. Pick the CPT code below.</div>}
      <div style={S.caseFields}>
        <div style={S.caseDate}><div style={S.fieldGroup}><label style={S.fieldLabel}>Date</label><input type="date" value={editDate} onChange={e => setEditDate(e.target.value)} style={{ ...S.dateInput, width: "100%", padding: "10px", WebkitAppearance: "none", appearance: "none" }} />{!editDateOk && <div style={{ fontSize: 11, color: "var(--accent-amber)", marginTop: 4 }}>Pick a valid date</div>}</div></div>
        <div style={S.casePatient}><div style={S.fieldGroup}><label style={S.fieldLabel}>Patient ID</label><input type="text" value={editPatient} onChange={function(e) { var v = e.target.value; var r = notesForInitials(editNotes, editPatient, v, editNotesLinked.current); editNotesLinked.current = r.linked; setEditPatient(v); setEditNotes(r.notes); }} placeholder="Initials" style={S.searchInput} /></div></div>
      </div>
      <div style={{ display: "flex", gap: 6, marginBottom: 10 }}>
        <button onClick={function() { setEditIsCall(false); setEditSite(""); }} style={{ flex: 1, minHeight: 44, padding: "8px 12px", borderRadius: 10, border: !editIsCall ? "2px solid var(--ring-primary)" : "1px solid var(--border-default)", background: !editIsCall ? "var(--wash-primary-strong)" : "var(--bg-card)", color: !editIsCall ? "var(--accent-sky)" : "var(--text-dim)", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>Private</button>
        <button onClick={function() { setEditIsCall(true); }} style={{ flex: 1, minHeight: 44, padding: "8px 12px", borderRadius: 10, border: editIsCall ? "2px solid var(--ring-call)" : "1px solid var(--border-default)", background: editIsCall ? "var(--wash-call-strong)" : "var(--bg-card)", color: editIsCall ? "var(--accent-violet)" : "var(--text-dim)", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>Call</button>
      </div>
      {editIsCall && (ci.sites.length > 0 || ci.gone) && <div style={{ marginBottom: 10 }}>
        <div style={{ fontSize: 11, color: ci.need ? "var(--accent-amber)" : "var(--text-muted)", marginBottom: 6 }}>{ci.need ? "Pick the call site" : "Call site"}</div>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {ci.sites.map(function(s) { var note = paySiteCreditNote(s, editDate); return (<button key={s.id} onClick={function() { setEditSite(s.id); }} style={siteChip(editSite === s.id)}>{s.name}{note ? <span style={{ fontWeight: 400, fontSize: 11 }}>{" - " + note}</span> : null}</button>); })}
          {ci.gone && <button onClick={function() { setEditSite(ci.gone.id); }} style={siteChip(editSite === ci.gone.id)}>{ci.gone.label}</button>}
          <button onClick={function() { setEditSite(CALL_SITE_OTHER); }} style={siteChip(editSite === CALL_SITE_OTHER)}>Other site</button>
        </div>
        {editOffer && <div style={{ marginTop: 8, padding: "10px 12px", borderRadius: 10, background: "var(--wash-warning-soft)", border: "1px solid rgba(var(--edge-warning-rgb),0.3)" }}>
          <div style={{ fontSize: 11, color: "var(--text-primary)", lineHeight: 1.5 }}>{editOffer.site.name + " still credits its call cases. The built-in " + editOffer.def.name + " rule gives call cases from " + fmt(CALL_NO_CREDIT_FROM) + " no wRVU credit."}</div>
          <button onClick={applyEditOffer} style={{ marginTop: 6, minHeight: 44, padding: "0 14px", borderRadius: 8, border: "1px solid rgba(var(--edge-warning-rgb),0.4)", background: "transparent", color: "var(--accent-amber)", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>{"No credit for " + editOffer.site.name}</button>
        </div>}
      </div>}
      <div style={S.fieldGroup}><label style={S.fieldLabel}>CPT Code</label>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <div style={{ flex: 1, padding: "8px 12px", background: "var(--bg-card)", border: "1px solid var(--border-default)", borderRadius: 8, color: editCode ? "var(--accent-sky)" : "var(--text-faint)", fontFamily: "JetBrains Mono", fontWeight: 600 }}>{editCode || "\u2014"}</div>
        </div>
        <input type="text" value={editSearch} onChange={e => setEditSearch(e.target.value)} autoCorrect="off" autoCapitalize="off" spellCheck={false} placeholder={isAddMode ? "Search for the CPT code..." : "Search to change CPT code..."} autoFocus={isAddMode} style={{ ...S.searchInput, marginTop: 8 }} />
        {editFiltered.length > 0 && <div style={{ maxHeight: 200, overflowY: "auto", marginTop: 4 }}>{editFiltered.map(c => (<button key={c.code} onClick={() => { setEditCode(c.code); setEditSearch(""); }} style={{ ...S.resultItem, padding: "6px 10px" }}><div style={{ display: "flex", justifyContent: "space-between" }}><span style={{ fontSize: 12, fontFamily: "JetBrains Mono", color: "var(--accent-sky)" }}>{c.code}</span><span style={{ fontSize: 11, color: "var(--text-muted)" }}>{c.wRVU} wRVU</span></div><div style={{ fontSize: 11, color: "var(--text-muted)" }}>{c.friendly || c.desc}</div>{c.friendly && <div style={{ fontSize: 10, color: "var(--text-faint)" }}>{c.desc}</div>}</button>))}</div>}
        {!isAddMode && /^\d{5}$/.test(editSearch.trim()) && !cptMap[editSearch.trim()] && <button onClick={function() { setEditCode(editSearch.trim()); setEditSearch(""); }} style={{ ...S.resultItem, padding: "6px 10px", marginTop: 4, border: "1px dashed rgba(var(--edge-warning-rgb),0.4)" }}><span style={{ fontSize: 12, fontFamily: "JetBrains Mono", color: "var(--accent-amber)", fontWeight: 600 }}>{editSearch.trim()}</span><span style={{ fontSize: 11, color: "var(--text-muted)", marginLeft: 6 }}>use as entered - not in database, set wRVU below</span></button>}
        {editInfo && <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 4 }}>{editInfo.friendly || editInfo.desc}</div>}
        {editInfo && editInfo.friendly && <div style={{ fontSize: 10, color: "var(--text-faint)", marginTop: 2 }}>{editInfo.desc}</div>}
      </div>
      {editUnknownChanged && <div style={{ padding: "10px 12px", borderRadius: 10, background: "var(--wash-warning-soft)", border: "1px solid rgba(var(--edge-warning-rgb),0.3)", marginBottom: 10 }}>
        <div style={{ fontSize: 11, color: "var(--accent-amber)", fontWeight: 600, marginBottom: 6 }}>CPT {editCode} is not in the database</div>
        <div style={{ fontSize: 10, color: "var(--text-muted)", marginBottom: 6 }}>Set its wRVU yourself - the prior value ({editOrig ? (editOrig.baseRVU || 0) : 0}) is prefilled, so leaving it keeps that value.</div>
        <input type="text" inputMode="decimal" value={editManualBase} onChange={function(e) { setEditManualBase(e.target.value.replace(/[^0-9.]/g, "")); }} placeholder="wRVU" style={{ ...S.numberInput, width: "100%" }} />
      </div>}
      <div style={S.fieldGroup}><label style={S.fieldLabel}>Modifiers</label><div style={S.modGrid}>{MODIFIERS.map(m => <button key={m.code} onClick={() => toggleEditMod(m.code)} style={editMods.includes(m.code) ? S.modBtnActive : S.modBtn}><span style={S.modCode}>{m.code}</span><span style={S.modLabel}>{m.label}</span><span style={S.modFactor}>{m.desc}</span></button>)}</div></div>
      <div style={{ ...S.card, marginBottom: 12 }}><div style={{ display: "flex", justifyContent: "space-around" }}><div style={{ textAlign: "center" }}><div style={{ fontSize: 11, color: "var(--text-dim)" }}>Base wRVU</div><div style={{ fontSize: 18, fontFamily: "JetBrains Mono", color: "var(--text-primary)", fontWeight: 600 }}>{editBase.toFixed(2)}</div></div>{editMods.length > 0 && <div style={{ textAlign: "center" }}><div style={{ fontSize: 11, color: "var(--text-dim)" }}>Adjusted</div><div style={{ fontSize: 18, fontFamily: "JetBrains Mono", color: "var(--accent-sky)", fontWeight: 600 }}>{editAdj.toFixed(2)}</div></div>}<div style={{ textAlign: "center" }}><div style={{ fontSize: 11, color: "var(--text-dim)" }}>Compensation</div><div style={{ fontSize: 18, fontFamily: "JetBrains Mono", color: "var(--accent-green)", fontWeight: 600 }}>${(creditedRVU(editPv) * settings.ratePerRVU).toFixed(0)}</div>{editNC && <div style={{ marginTop: 2 }}><span style={S.ncTag}>no credit</span></div>}</div></div>{editReprice && <div style={{ fontSize: 11, color: "var(--text-muted)", textAlign: "center", marginTop: 8, lineHeight: 1.5 }}>{"Saved " + editStored.toFixed(2) + " wRVU, after save " + editCalc.toFixed(2)}</div>}</div>
      {editMismatch && <div style={{ padding: "10px 12px", borderRadius: 10, background: "var(--wash-warning-soft)", border: "1px solid rgba(var(--edge-warning-rgb),0.3)", marginBottom: 10 }}>
        <div style={{ fontSize: 11, color: "var(--text-primary)", lineHeight: 1.5 }}>{editRuleNC
          ? "Saved with credit. Call cases at " + editSiteLbl + " dated " + fmt(CALL_NO_CREDIT_FROM) + " or later now earn no wRVU credit."
          : "Saved as no credit. " + (editSiteLbl ? "Call cases at " + editSiteLbl + " now earn credit." : "A call case with no site earns credit.")}</div>
        <button onClick={function() { setEditRederive(true); }} style={{ marginTop: 6, minHeight: 44, padding: "0 14px", borderRadius: 8, border: "1px solid rgba(var(--edge-warning-rgb),0.4)", background: "transparent", color: "var(--accent-amber)", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>Apply site rule</button>
      </div>}
      <div style={S.fieldGroup}><label style={S.fieldLabel}>Case Notes</label><textarea value={editNotes} onChange={e => { editNotesLinked.current = notesLinkAfterEdit(editNotesLinkable.current, e.target.value, editPatient); setEditNotes(e.target.value); }} placeholder="Complexity, attending, indication, complications..." style={S.notesInput} rows={2} /></div>
      {editMateOuts.length > 0 && <label style={{ display: "flex", alignItems: "center", gap: 10, minHeight: 44, fontSize: 12, color: "var(--text-primary)", cursor: "pointer", marginBottom: 8 }}>
        <input type="checkbox" checked={editApplyEnc} onChange={function(e) { setEditApplyEnc(e.target.checked); }} style={{ width: 20, height: 20, flexShrink: 0 }} />
        {"Also set the other " + editMateOuts.length + " procedure" + (editMateOuts.length === 1 ? "" : "s") + " for " + editOrig.encounterId + " on " + fmt(editOrig.date) + " to " + (editIsCall ? "Call" + (editSiteLbl ? " - " + editSiteLbl : "") : "Private") + (editMateOuts.some(isNoCredit) ? " (no credit)" : "")}
      </label>}
      {!isAddMode && <button onClick={addAnother} className="rvu-action" disabled={editSaveDisabled} style={{ width: "100%", marginBottom: 10, padding: "9px 12px", borderRadius: 10, border: "1px dashed rgba(var(--edge-primary-rgb),0.4)", background: "var(--wash-primary-low)", color: "var(--accent-sky)", fontSize: 12, fontWeight: 600, cursor: "pointer", opacity: editSaveDisabled ? 0.4 : 1 }}>+ Save + add another procedure to this encounter</button>}
      <div style={{ display: "flex", gap: 8 }}><button onClick={cancelEdit} style={S.secondaryBtn}>Cancel</button>{isAddMode
        ? <button onClick={saveAdd} className="rvu-action" disabled={!editInfo || ci.need || !editDateOk} style={{ ...S.saveBtn, flex: 1, opacity: editInfo && !ci.need && editDateOk ? 1 : 0.4 }}>Add Procedure</button>
        : <button onClick={saveEdit} className="rvu-action" disabled={editSaveDisabled} style={{ ...S.saveBtn, flex: 1, opacity: editSaveDisabled ? 0.4 : 1 }}>Save Changes</button>}</div>
      {/* Delete from the edit panel - same no-confirm + 8s Undo as swipe. */}
      {!isAddMode && <button onClick={function() { var id = editId; setEditId(null); setAddSourceId(null); del(id); }} style={{ ...S.dangerBtn, width: "100%", marginTop: 10, minHeight: 44 }}>Delete this procedure</button>}
    </div>);
  }

  // One-tap fix-up (7b): call cases since the start date saved with no call
  // site (logged before Log had the site picker) earn credit until a site is
  // picked. Pick it once for all of them (utils.js entrySitelessCallPlan,
  // credit by the rule per case; Undo restores them). Shown only while some
  // current site would change their credit; "Not now" hides it this visit.
  var fixSites = (data.paySites || []).filter(function(s) { return !!paySiteById(data.paySites, s && s.id); });
  var fixCases = entrySitelessCalls(entries, fixKept);
  var keepFixCase = function(id) {
    var next = fixKept.concat([id]);
    setFixKept(next);
    try { localStorage.setItem("rvu-callfix-kept", JSON.stringify(next)); } catch (e) {}
  };
  var fixOffers = payCreditOffers(fixSites);
  var showFix = !fixHidden && fixCases.length > 0 && (fixSites.some(function(s) { return s.casesEarnRVU === false; }) || fixOffers.length > 0);
  var applyFixOffer = function(o) {
    if (!confirm(payCreditConfirm([o]))) return;
    var sid = o.site.id;
    upd(function(prev) { return { ...prev, paySites: payApplyNoCredit(prev.paySites || [], [sid]) }; });
  };
  var applyFix = function(s) {
    var kept = fixKept;
    var cases = entrySitelessCalls(data.entries, kept);
    if (!cases.length) return;
    var plan = entrySitelessCallPlan(data.entries, s.id, data.paySites || [], kept);
    var outs = Object.keys(plan).map(function(k) { return plan[k]; });
    var ncOut = outs.filter(isNoCredit), ncSum = ncOut.reduce(function(t, e) { return t + noCreditRVU(e); }, 0);
    var ds = cases.map(function(e) { return e.date; }).sort(), n = cases.length;
    var range = ds[0] === ds[n - 1] ? fmt(ds[0]) : fmt(ds[0]) + " - " + fmt(ds[n - 1]);
    // A site with a pending built-in credit offer still credits: say how to
    // take the offer first (credit is set when a case is written, so taking
    // it afterwards would not change these cases).
    var offer = fixOffers.filter(function(o) { return o.site.id === s.id; })[0];
    if (!confirm("Set the call site of " + n + " call case" + (n === 1 ? "" : "s") + " (" + range + ") to " + s.name + "?\n\n" +
      (ncOut.length ? (ncOut.length === n ? (n === 1 ? "It" : "They") + " will" : ncOut.length + " of them will") + " be logged with no wRVU credit - " + ncSum.toFixed(1) + " wRVU out of your totals."
        : (n === 1 ? "It keeps its" : "They keep their") + " wRVU credit." + (offer ? " " + s.name + " still credits call cases. For the built-in " + offer.def.name + " rule (no credit from " + fmt(CALL_NO_CREDIT_FROM) + "), tap Cancel, then \"No credit for " + s.name + "\" first." : "")) + "\n\nYou can Undo.")) return;
    var sid = s.id;
    // Undo puts back only cases still exactly as written here (`written`).
    var undo = { type: "restore", entries: cases, written: {}, message: "Set " + n + " call case" + (n === 1 ? "" : "s") + " to " + s.name };
    upd(function(prev) { var p = entrySitelessCallPlan(prev.entries, sid, prev.paySites || [], kept); undo.written = p; return { ...prev, entries: prev.entries.map(function(e) { return p[e.id] || e; }) }; });
    if (showUndo) showUndo(undo);
  };

  const filterRow = { display: "flex", flexWrap: "wrap", gap: 6, marginTop: 8 };
  const filterChip = active => ({ ...(active ? S.catBtnActive : S.catBtn), padding: "6px 8px" });

  return (<div className="rvu-readable" style={S.page}>
    <div style={S.header}><div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
      <div style={{ minWidth: 0 }}><h1 style={S.title}>History</h1><p style={S.subtitle}>{filteredCount === entries.length ? entries.length + " procedures" : filteredCount + " of " + entries.length + " procedures"}{ncF > 0 ? " (" + ncF + " no credit)" : ""}  {tF.toFixed(1)} wRVUs{filteredCount < entries.length ? " (filtered)" : ""}</p></div>
      {filtered.length > 0 && <button onClick={exportFiltered} style={{ minWidth: 44, minHeight: 44, flexShrink: 0, padding: "6px 12px", borderRadius: 8, border: "1px solid rgba(var(--edge-success-rgb),0.3)", background: "var(--wash-success-subtle)", color: "var(--accent-green)", fontSize: 12, fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap", marginTop: 4 }}>Export CSV</button>}
    </div></div>
    {showFix && <div style={{ ...S.card, border: "1px solid rgba(var(--edge-warning-rgb),0.4)", background: "var(--wash-warning-soft)" }}>
      <div style={S.cardLabel}>Call cases without a site</div>
      <div style={{ fontSize: 12, color: "var(--text-primary)", marginTop: 6, lineHeight: 1.5 }}>{fixCases.length + " call case" + (fixCases.length === 1 ? " dated " + fmt(CALL_NO_CREDIT_FROM) + " or later has" : "s dated " + fmt(CALL_NO_CREDIT_FROM) + " or later have") + " no call site (logged before Log asked for one), so " + (fixCases.length === 1 ? "it counts for wRVU credit. Pick its site below; tap Keep as is if it was at another hospital." : "they count for wRVU credit. Pick their site below; tap Keep as is for any that was at another hospital.")}</div>
      <div style={{ marginTop: 8 }}>
        {fixCases.slice().sort(function(a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : 0; }).map(function(e) {
          return (<div key={e.id} style={{ display: "flex", alignItems: "center", gap: 8, minHeight: 36, borderTop: "1px solid rgba(var(--edge-divider-rgb),0.3)" }}>
            <span style={{ flex: 1, minWidth: 0, fontSize: 12, color: "var(--text-primary)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{fmtShort(e.date) + " \u00B7 " + e.cptCode + (e.encounterId ? " \u00B7 " + e.encounterId : "")}</span>
            <button onClick={function() { keepFixCase(e.id); }} style={{ minHeight: 36, padding: "0 10px", borderRadius: 8, border: "1px solid var(--border-default)", background: "transparent", color: "var(--text-muted)", fontSize: 11, cursor: "pointer", flexShrink: 0 }}>Keep as is</button>
          </div>);
        })}
      </div>
      {/* The credit offer comes BEFORE the site chips: a case's credit is set
          when it is written, so the offer must be taken before picking. */}
      {fixOffers.map(function(o) {
        return (<div key={o.site.id} style={{ marginTop: 8 }}>
          <div style={{ fontSize: 11, color: "var(--text-primary)", lineHeight: 1.5 }}>{o.site.name + " still credits its call cases. The built-in " + o.def.name + " rule gives call cases from " + fmt(CALL_NO_CREDIT_FROM) + " no wRVU credit - apply it before picking the site below, so " + (fixCases.length === 1 ? "this case follows" : "these cases follow") + " it."}</div>
          <button onClick={function() { applyFixOffer(o); }} style={{ marginTop: 6, minHeight: 44, padding: "0 14px", borderRadius: 8, border: "1px solid rgba(var(--edge-warning-rgb),0.4)", background: "transparent", color: "var(--accent-amber)", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>{"No credit for " + o.site.name}</button>
        </div>);
      })}
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 8 }}>
        {fixSites.map(function(s) { var offered = fixOffers.some(function(o) { return o.site.id === s.id; }); var note = offered ? "still credits" : paySiteCreditNote(s, CALL_NO_CREDIT_FROM); return (<button key={s.id} onClick={function() { applyFix(s); }} style={siteChip(false)}>{s.name}{note ? <span style={{ fontWeight: 400, fontSize: 11 }}>{" - " + note}</span> : null}</button>); })}
      </div>
      <button onClick={function() { setFixHidden(true); }} style={{ ...S.secondaryBtn, marginTop: 10, minHeight: 44 }}>Not now</button>
    </div>}
    <input type="text" value={filter} onChange={e => setFilter(e.target.value)} placeholder="Search procedures, codes, notes..." autoCorrect="off" autoCapitalize="off" spellCheck={false} style={S.searchInput} />

    {/* Date range filter */}
    <div>
      <div role="group" aria-label="Date range" style={filterRow}>{[
        { id: "all", label: "All" },
        { id: "today", label: "Today" },
        { id: "week", label: "Week" },
        { id: "month", label: "Month" },
        { id: "lastMonth", label: "Last Mo" },
        { id: "quarter", label: "Quarter" },
        { id: "ytd", label: "YTD" },
        { id: "custom", label: "Custom" }
      ].map(function(r) { return <button key={r.id} onClick={function() { setDateRange(r.id); }} style={filterChip(dateRange === r.id)}>{r.label}</button>; })}</div>
      {dateRange === "custom" && <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 6 }}>
        <label style={{ ...S.fieldLabel, flex: "1 1 10.75rem", minWidth: 0, marginBottom: 0 }}>From<input type="date" value={customStart} onChange={function(e) { setCustomStart(e.target.value); }} style={{ ...S.dateInput, display: "block", width: "100%", marginTop: 4, padding: "6px 8px", WebkitAppearance: "none", appearance: "none" }} /></label>
        <label style={{ ...S.fieldLabel, flex: "1 1 10.75rem", minWidth: 0, marginBottom: 0 }}>To<input type="date" value={customEnd} onChange={function(e) { setCustomEnd(e.target.value); }} style={{ ...S.dateInput, display: "block", width: "100%", marginTop: 4, padding: "6px 8px", WebkitAppearance: "none", appearance: "none" }} /></label>
      </div>}
    </div>

    {/* Type filter + Sort/Group */}
    <div role="group" aria-label="Procedure type" style={filterRow}>
      {["all","private","call"].concat(entries.some(isNoCredit) || showCallFilter === "nc" ? ["nc"] : []).map(function(t) { return <button key={t} onClick={function() { setShowCallFilter(t); }} style={filterChip(showCallFilter === t)}>{t === "all" ? "All Types" : t === "private" ? "Private" : t === "call" ? "Call" : "No credit"}</button>; })}
    </div>
    <div role="group" aria-label="Sort" style={filterRow}>
      {["date","rvu","code"].map(s => <button key={s} onClick={() => setSortBy(s)} style={filterChip(sortBy === s)}>Sort: {s === "rvu" ? "wRVU" : s}</button>)}
    </div>
    <div role="group" aria-label="Group" style={filterRow}>
      {["date","category","none"].map(g => <button key={g} onClick={() => setGroupBy(g)} style={filterChip(groupBy === g)}>Group: {g}</button>)}
    </div>

    {/* Filtered summary bar */}
    {(dateRange !== "all" || showCallFilter === "nc") && <div style={{ marginTop: 8, padding: "2px 10px", borderRadius: 8, background: "var(--wash-primary-soft)", border: "1px solid rgba(var(--edge-primary-rgb),0.15)", display: "flex", gap: 8, justifyContent: "space-between", alignItems: "center" }}>
      <span style={{ fontSize: 11, minWidth: 0, overflowWrap: "anywhere", color: "var(--accent-sky)" }}>{filteredCount} procedures{ncF > 0 ? " (" + ncF + " no credit)" : ""} | {tF.toFixed(1)} wRVUs | ${(tF * settings.ratePerRVU).toFixed(0)}</span>
      <button onClick={function() { setDateRange("all"); setShowCallFilter("all"); }} style={{ minWidth: 44, minHeight: 44, flexShrink: 0, padding: "0 4px", fontSize: 12, color: "var(--text-dim)", background: "none", border: "none", cursor: "pointer", textDecoration: "underline" }}>Clear filters</button>
    </div>}

    <div style={{ marginTop: 12, overflowWrap: "anywhere" }}>
      {Object.keys(grouped).length === 0 && <div style={{ textAlign: "center", color: "var(--text-dim)", padding: 40 }}>{entries.length === 0 ? "No procedures logged yet" : "No procedures match your filters"}</div>}
      {Object.entries(grouped).map(([group, allItems]) => {
        var items = allItems.filter(function(e) { return visibleIds[e.id]; });
        if (items.length === 0) return null;
        var encounters = groupBy === "date" ? buildEncounters(items) : null;
        var gNC = allItems.filter(isNoCredit).length;
        return (<div key={group} style={{ marginBottom: 16 }}>
          <div style={S.groupHeader}>{groupBy === "date" ? fmt(group) : group}<span style={{ color: "var(--text-dim)", fontWeight: 400 }}>  {allItems.reduce((s, e) => s + creditedRVU(e), 0).toFixed(1)} wRVU  ({allItems.length}{gNC > 0 ? ", " + gNC + " no credit" : ""}){items.length < allItems.length ? " - showing " + items.length : ""}</span></div>
          {encounters ? encounters.map(function(enc, ei) {
            if (enc.type === "single") return renderProcRow(enc.entry, false);
            // The card's call tag names the site only when every procedure shares it.
            var encSite = enc.entries[0].isCall ? entrySiteLabel(enc.entries[0], data.paySites || []) : "";
            if (!enc.entries.every(function(x) { return (x.isCall ? entrySiteLabel(x, data.paySites || []) : "") === encSite; })) encSite = "";
            return (<div key={enc.patient + "-" + ei} style={{ background: "var(--wash-primary-faint)", border: "1px solid rgba(var(--edge-primary-rgb),0.12)", borderRadius: 10, marginBottom: 6, overflow: "hidden" }}>
              <div style={{ padding: "8px 12px", display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid rgba(var(--edge-primary-rgb),0.1)" }}>
                <div style={{ display: "flex", flexWrap: "wrap", minWidth: 0, alignItems: "center", gap: 6 }}>
                  <span style={{ fontSize: 12, fontWeight: 700, color: "var(--accent-sky)" }}>{enc.patient}</span>
                  <span style={{ fontSize: 10, color: "var(--text-dim)" }}>{enc.entries.length} procedures</span>
                  {enc.ncCount > 0 && <span style={S.ncTag}>{enc.ncCount === enc.entries.length ? "no credit" : "mixed"}</span>}
                  {enc.entries[0].isCall && <span style={{ fontSize: 9, color: "var(--accent-violet)", background: "var(--tag-call-selected)", padding: "1px 5px", borderRadius: 3 }}>{"call" + (encSite ? " \u00B7 " + encSite : "")}</span>}
                </div>
                <div style={{ textAlign: "right", display: "flex", marginLeft: "auto", minWidth: 0, alignItems: "center", gap: 8 }}>
                  <div style={{ minWidth: 0 }}>
                    <span style={{ fontSize: 14, fontFamily: "JetBrains Mono", color: "var(--text-primary)", fontWeight: 700 }}>{enc.totalRVU.toFixed(2)}</span>
                    <span style={{ fontSize: 10, color: "var(--accent-green)", fontFamily: "JetBrains Mono", marginLeft: 6 }}>${(enc.totalRVU * settings.ratePerRVU).toFixed(0)}</span>
                  </div>
                  <button onClick={function() { startAdd(enc.entries[0]); }} style={{ minWidth: 44, minHeight: 44, flexShrink: 0, padding: "6px 10px", borderRadius: 6, border: "1px solid rgba(var(--edge-primary-rgb),0.35)", background: "transparent", color: "var(--accent-sky)", fontSize: 12, fontWeight: 700, cursor: "pointer", whiteSpace: "nowrap" }}>+ Add</button>
                </div>
              </div>
              <div style={{ padding: "0 4px" }}>
                {enc.entries.map(function(e) { return renderProcRow(e, true); })}
              </div>
              {enc.entries[0].notes && <div style={{ padding: "4px 12px 8px", fontSize: 11, color: "var(--text-dim)", fontStyle: "italic" }}>{enc.entries[0].notes}</div>}
            </div>);
          }) : items.map(function(e) { return renderProcRow(e, false); })}
        </div>);
      })}
      {filtered.length > visible.count && <button onClick={function() { setRowLimit(visible.count + ROWS_STEP); }} style={{ ...S.secondaryBtn, width: "100%", minHeight: 44, marginBottom: 12 }}>{"Show more (" + (filtered.length - visible.count) + " remaining)"}</button>}
    </div>
  </div>);
}

