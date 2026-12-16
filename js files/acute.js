// =======================================
// ACUTE CARE HISTORY (read-only)
// =======================================
// Full-history table of the monthly acute-care pool split. Pure presentation:
// every number comes from computeAcuteSplit + round2 (utils.js) - this file
// does no math of its own beyond summing the totals row. YTD share = sum of
// per-month ROUNDED shares (matches the group's paper table, not round-of-sum).
// Nav-less view: opened from the Dashboard acute line or Settings; onBack
// returns to whichever view opened it.
function AcuteHistory({ data, onBack }) {
  var acuteMonths = data.acuteMonths || {};
  var roster = data.acuteRoster || [];
  var me = data.acuteMe || "";
  var MN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var DASH = "\u2014";

  // Years with at least one entered month, newest first.
  var years = useMemo(function() {
    var ySet = {};
    Object.keys(acuteMonths).forEach(function(mk) { ySet[mk.slice(0, 4)] = true; });
    return Object.keys(ySet).sort().reverse();
  }, [data.acuteMonths]);

  const [year, setYear] = useState(years.length ? years[0] : "");
  var tableBox = useRef(null);
  var [overflow, setOverflow] = useState(false);
  React.useLayoutEffect(function() {
    var box = tableBox.current;
    if (!box) return;
    function measure() { setOverflow(box.scrollWidth > box.clientWidth); }
    measure();
    var observer = typeof ResizeObserver === "function" ? new ResizeObserver(measure) : null;
    if (observer) { observer.observe(box); observer.observe(box.firstElementChild); }
    else window.addEventListener("resize", measure);
    return function() {
      if (observer) observer.disconnect();
      else window.removeEventListener("resize", measure);
    };
  }, [year, data.acuteMonths, data.acuteRoster, me]);

  if (!years.length) return (
    <div className="rvu-readable" style={S.page}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
        <button onClick={onBack} style={S.backBtn}>Back</button>
        <h1 style={{ ...S.title, marginBottom: 0 }}>Acute Care History</h1>
      </div>
      <div style={{ ...S.card, textAlign: "center", padding: "32px 16px" }}>
        <div style={{ fontSize: 13, color: "var(--text-muted)" }}>No acute-care months entered yet.</div>
        <div style={{ fontSize: 11, color: "var(--text-faint)", marginTop: 6 }}>Enter pool + shifts in Settings under Monthly Acute Care.</div>
      </div>
    </div>
  );

  var yr = years.indexOf(year) !== -1 ? year : years[0];

  // Columns: roster order first, then any names that appear only in this
  // year's months (removed partners keep their history honest).
  var names = roster.slice();
  var mks = [];
  for (var mi = 1; mi <= 12; mi++) mks.push(yr + "-" + (mi < 10 ? "0" + mi : String(mi)));
  mks.forEach(function(mk) {
    var m = acuteMonths[mk];
    if (m && m.shifts) Object.keys(m.shifts).forEach(function(nm) { if (names.indexOf(nm) === -1) names.push(nm); });
  });

  // Precompute each entered month's split once; accumulate the totals row.
  var rows = mks.map(function(mk, i) {
    var m = acuteMonths[mk];
    return { mk: mk, label: MN[i], m: m, sp: m ? computeAcuteSplit(m) : null };
  });
  // A partner entered with 0 shifts (real case in the official table) shows
  // 0 / 0.00; a partner absent from the month entirely shows a dash.
  var inMonth = function(m, nm) { return !!(m && m.shifts && Object.prototype.hasOwnProperty.call(m.shifts, nm)); };
  var tot = { pool: 0, units: 0, shifts: {}, shares: {}, present: {}, count: 0 };
  names.forEach(function(nm) { tot.shifts[nm] = 0; tot.shares[nm] = 0; });
  rows.forEach(function(r) {
    if (!r.sp) return;
    tot.count++;
    tot.pool += r.sp.pool;
    tot.units += r.sp.units;
    names.forEach(function(nm) {
      if (!inMonth(r.m, nm)) return;
      tot.present[nm] = true;
      tot.shifts[nm] += r.m.shifts[nm] || 0;
      tot.shares[nm] += round2(r.sp.shares[nm] || 0);
    });
  });

  var fmtUnits = function(u) { return u % 1 === 0 ? String(u) : round2(u).toFixed(2); };
  var thBase = { padding: "6px 5px", fontSize: 11, color: "var(--text-dim)", textTransform: "uppercase", letterSpacing: 0.5, fontWeight: 700, whiteSpace: "nowrap", textAlign: "right", borderBottom: "1px solid var(--border-default)", background: "var(--bg-card)" };
  var tdBase = { padding: "6px 5px", fontSize: 12, fontFamily: "JetBrains Mono", color: "var(--text-primary)", whiteSpace: "nowrap", textAlign: "right", borderBottom: "1px solid var(--border-subtle)" };
  var second = { display: "block", marginTop: 3, color: "var(--text-muted)", fontWeight: 400 };
  var totalCell = { ...tdBase, fontWeight: 700, color: "var(--text-bright)", borderBottom: "none", borderTop: "1px solid var(--border-default)" };
  var stickyCol = { position: "sticky", left: 0, zIndex: 1, background: "var(--bg-card)", textAlign: "left", borderRight: "1px solid var(--border-default)" };

  return (
    <div className="rvu-readable" style={S.page}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
        <button onClick={onBack} style={S.backBtn}>Back</button>
        <h1 style={{ ...S.title, marginBottom: 0 }}>Acute Care History</h1>
      </div>
      <p style={{ ...S.subtitle, marginTop: -8 }}>Read-only. Enter months in Settings under Monthly Acute Care.</p>

      {years.length > 1 && <div style={S.catRow}>
        {years.map(function(y) { return (
          <button key={y} onClick={function() { setYear(y); }} style={y === yr ? S.catBtnActive : S.catBtn}>{y}</button>
        ); })}
      </div>}

      {overflow && <div style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 6 }}>Scroll sideways to see all partners.</div>}
      <div ref={tableBox} role="region" aria-label={"Monthly acute care split for " + yr} tabIndex={overflow ? 0 : -1} style={{ overflowX: "auto", WebkitOverflowScrolling: "touch", background: "var(--bg-card)", border: "1px solid var(--border-default)", borderRadius: 12 }}>
        <table style={{ borderCollapse: "separate", borderSpacing: 0, width: "100%" }}>
          <thead>
            <tr>
              <th scope="col" style={{ ...thBase, ...stickyCol, zIndex: 2 }}>Month</th>
              <th scope="col" style={thBase}>Pool<span style={second}>Units</span></th>
              <th scope="col" style={thBase}>Value<br />/ unit</th>
              {names.map(function(nm) { return (
                <th key={nm} scope="col" style={{ ...thBase, color: nm === me ? "var(--accent-green-soft)" : "var(--text-muted)", borderLeft: "1px solid var(--border-subtle)" }}>
                  <span style={{ display: "block", whiteSpace: "normal", overflowWrap: "anywhere", maxWidth: 120, textTransform: "none" }}>{nm}{nm === me ? " (me)" : ""}</span>
                  <span style={second}>Share<br />Shifts</span>
                </th>
              ); })}
            </tr>
          </thead>
          <tbody>
            {rows.map(function(r) {
              if (!r.sp) return (
                <tr key={r.mk}>
                  <td style={{ ...tdBase, ...stickyCol, color: "var(--text-faint)", fontFamily: "'DM Sans', sans-serif", fontSize: 11 }}>{r.label}</td>
                  <td colSpan={2 + names.length} style={{ ...tdBase, color: "var(--text-faint)", textAlign: "left", paddingLeft: 14 }}>{DASH}</td>
                </tr>
              );
              return (
                <tr key={r.mk}>
                  <td style={{ ...tdBase, ...stickyCol, fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "var(--text-muted)", fontWeight: 600 }}>{r.label}</td>
                  <td style={tdBase}>{round2(r.sp.pool).toFixed(2)}<span style={second}>{fmtUnits(r.sp.units)}</span></td>
                  <td style={tdBase}>{r.sp.empty ? DASH : round2(r.sp.valuePerUnit).toFixed(2)}</td>
                  {names.map(function(nm) {
                    var here = inMonth(r.m, nm);
                    return (
                      <td key={nm} style={{ ...tdBase, borderLeft: "1px solid var(--border-subtle)", color: nm === me ? "var(--accent-green-soft)" : "var(--text-primary)", fontWeight: nm === me ? 700 : 400 }}>
                        {!here || r.sp.empty ? DASH : round2(r.sp.shares[nm] || 0).toFixed(2)}
                        <span style={second}>{here ? fmtUnits(r.m.shifts[nm] || 0) : DASH}</span>
                      </td>
                    );
                  })}
                </tr>
              );
            })}
            <tr>
              <td style={{ ...tdBase, ...stickyCol, fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "var(--text-bright)", fontWeight: 700, borderBottom: "none", borderTop: "1px solid var(--border-default)" }}>Total</td>
              <td style={totalCell}>{round2(tot.pool).toFixed(2)}<span style={second}>{fmtUnits(round2(tot.units))}</span></td>
              <td style={{ ...tdBase, color: "var(--text-faint)", borderBottom: "none", borderTop: "1px solid var(--border-default)" }}>{DASH}</td>
              {names.map(function(nm) { return (
                <td key={nm} style={{ ...totalCell, color: nm === me ? "var(--accent-green-soft)" : "var(--text-bright)", borderLeft: "1px solid var(--border-subtle)" }}>
                  {tot.present[nm] ? round2(tot.shares[nm]).toFixed(2) : DASH}
                  <span style={second}>{tot.present[nm] ? fmtUnits(round2(tot.shifts[nm])) : DASH}</span>
                </td>
              ); })}
            </tr>
          </tbody>
        </table>
      </div>
      <div style={{ fontSize: 10, color: "var(--text-faint)", marginTop: 8, lineHeight: 1.5, padding: "0 4px" }}>{tot.count} month{tot.count === 1 ? "" : "s"} entered in {yr}. Year share = sum of monthly rounded shares (matches the paper table).</div>
    </div>
  );
}
