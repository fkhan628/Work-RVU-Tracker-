// =======================================
// THEME CSS INJECTION (variables, animations, layout)
// =======================================
(function() {
  if (document.getElementById("rvu-theme-css")) return;
  var el = document.createElement("style");
  el.id = "rvu-theme-css";
  el.textContent = [
    /* --- Dark theme (default) --- */
    ":root {",
    "  --bg-base: #081b22;",
    "  --bg-card: #122b34;",
    "  --bg-input: #10262f;",
    "  --bg-inset: #0b2028;",
    "  --border-subtle: #24404a;",
    "  --border-default: #3c5b65;",
    "  --text-bright: #f1fbfc;",
    "  --text-primary: #dceff1;",
    "  --text-secondary: #c1d9dc;",
    "  --text-muted: #aac5ca;",
    "  --text-dim: #a5c1c8;",
    "  --text-faint: #a0bdc5;",
    "  --text-ghost: #334155;",
    "  --selected-from: #12344d;",
    "  --selected-code: #93ceff;",
    "  --global-90: #ffda79;",
    "  --global-10: #77bdff;",
    "  --global-0: #aac5ca;",
    /* Harbour. Text, chart marks and button fills have distinct roles. */
    "  --accent-sky: #77bdff;",
    "  --accent-sky-soft: #93ceff;",
    "  --accent-green: #42bc9e;",
    "  --accent-green-soft: #53c2a5;",
    "  --accent-amber: #ffda79;",
    "  --accent-amber-soft: #ffda79;",
    "  --accent-amber-pale: #ffe6a1;",
    "  --accent-star: #ffda79;",
    "  --accent-violet: #c4abff;",
    "  --accent-violet-deep: #bea5ff;",
    "  --accent-red: #ff8e99;",
    "  --accent-red-soft: #ff8e99;",
    "  --accent-pink: #f78fc4;",
    "  --accent-pink-soft: #fda4d1;",
    "  --accent-cyan: #57d1e2;",
    "  --accent-orange: #ffa16b;",
    "  --bg-track: #1c323a;",
    "  --bg-track-deep: #071a21;",
    "  --mark-goal: #fff1a6;",
    "  --tag-bg: #233c45;",
    "  --bar-rest-from: #587986;",
    "  --bar-rest-to: #618491;",
    "  --nav-bg: rgba(8,27,34,0.97);",
    "  --card-shadow: 0 3px 10px rgba(0,12,18,0.18);",
    "  --card-main-from: #1a3741;",
    "  --card-main-to: #102830;",
    "  --overlay-bg: rgba(0,12,18,0.76);",
    "  --edge-call-rgb: 181,148,250;",
    "  --edge-danger-rgb: 252,112,132;",
    "  --edge-divider-rgb: 60,91,101;",
    "  --edge-neutral-rgb: 97,132,145;",
    "  --edge-primary-rgb: 91,174,255;",
    "  --edge-success-rgb: 56,182,149;",
    "  --edge-success-soft-rgb: 56,182,149;",
    "  --edge-warning-rgb: 255,205,85;",
    "  --edge-warning-soft-rgb: 255,205,85;",
    "  --fill-call: #7140bb;",
    "  --fill-call-end: #562c96;",
    "  --fill-confirm: #ffda79;",
    "  --fill-delete: #b42547;",
    "  --fill-primary: #095fa9;",
    "  --fill-primary-end: #064779;",
    "  --fill-success: #067354;",
    "  --fill-success-end: #00523e;",
    "  --on-confirm: #182529;",
    "  --on-fill: #fff;",
    "  --paper-ink: #000;",
    "  --paper-surface: #fff;",
    "  --review-pad: rgba(170,197,202,0.08);",
    "  --review-stripe: rgba(170,197,202,0.15);",
    "  --ring-call: #b594fa;",
    "  --ring-danger: #fc7084;",
    "  --ring-primary: #5baeff;",
    "  --ring-success: #38b695;",
    "  --ring-warning: #ffcd55;",
    "  --tag-call-selected: rgba(181,148,250,0.06);",
    "  --tag-primary-active: rgba(91,174,255,0.15);",
    "  --tag-primary-selected: rgba(91,174,255,0.15);",
    "  --toast-shadow: rgba(0,12,18,0.5);",
    "  --wash-call-faint: rgba(181,148,250,0.03);",
    "  --wash-call-soft: rgba(181,148,250,0.06);",
    "  --wash-call-strong: rgba(181,148,250,0.06);",
    "  --wash-call-subtle: rgba(181,148,250,0.05);",
    "  --wash-call-trace: rgba(181,148,250,0.02);",
    "  --wash-danger-strong: rgba(252,112,132,0.06);",
    "  --wash-danger-subtle: rgba(252,112,132,0.05);",
    "  --wash-gold-strong: rgba(255,205,85,0.06);",
    "  --wash-muted-strong: rgba(170,197,202,0.06);",
    "  --wash-neutral-strong: rgba(97,132,145,0.06);",
    "  --wash-primary-active: rgba(91,174,255,0.15);",
    "  --wash-primary-faint: rgba(91,174,255,0.03);",
    "  --wash-primary-low: rgba(91,174,255,0.04);",
    "  --wash-primary-selected: rgba(91,174,255,0.15);",
    "  --wash-primary-soft: rgba(91,174,255,0.06);",
    "  --wash-primary-strong: rgba(91,174,255,0.06);",
    "  --wash-primary-subtle: rgba(91,174,255,0.05);",
    "  --wash-scan-disabled: rgba(18,43,52,0.5);",
    "  --wash-success-active: rgba(56,182,149,0.12);",
    "  --wash-success-base: rgba(56,182,149,0.06);",
    "  --wash-success-selected: rgba(56,182,149,0.06);",
    "  --wash-success-soft: rgba(56,182,149,0.06);",
    "  --wash-success-strong: rgba(56,182,149,0.06);",
    "  --wash-success-subtle: rgba(56,182,149,0.05);",
    "  --wash-success-trace: rgba(56,182,149,0.02);",
    "  --wash-warning-base: rgba(255,205,85,0.06);",
    "  --wash-warning-quiet: rgba(255,205,85,0.06);",
    "  --wash-warning-selected: rgba(255,205,85,0.06);",
    "  --wash-warning-soft: rgba(255,205,85,0.06);",
    "  --wash-warning-strong: rgba(255,205,85,0.06);",
    "  --bar-expected: rgba(97,132,145,0.3);",
    "  --bar-institution: #885ecf;",
    "  --bar-institution-end: #956bda;",
    "  --bar-primary: #2883cd;",
    "  --bar-primary-end: #348cd1;",
    "  --bar-recon: #158e70;",
    "  --bar-recon-end: #249576;",
    "  --bar-success: #158e70;",
    "  --bar-success-end: #249576;",
    "  --bar-tracked: #c4eaff;",
    "  --bar-tracked-opacity: 1;",
    "  --bar-warning: #dca234;",
    "  --bar-warning-end: #f7c95d;",
    "  --mix-call: #b594fa;",
    "  --mix-count: #618491;",
    "  --mix-cyan: #32c7dd;",
    "  --mix-danger: #fc7084;",
    "  --mix-orange: #ff9046;",
    "  --mix-pink: #f36eae;",
    "  --mix-primary: #5baeff;",
    "  --mix-success: #38b695;",
    "  --mix-warning: #ffcd55;",
    "  --older-chevron: url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='10' height='10' viewBox='0 0 10 10'><path d='M2 4l3 3 3-3' stroke='%23aac5ca' stroke-width='1.5' fill='none' stroke-linecap='round'/></svg>\");",
    "  --older-chevron-selected: url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='10' height='10' viewBox='0 0 10 10'><path d='M2 4l3 3 3-3' stroke='%23fff' stroke-width='1.5' fill='none' stroke-linecap='round'/></svg>\");",
    "  --plot-axis: #24404a;",
    "  --plot-institution: #b594fa;",
    "  --plot-institution-area: rgba(181,148,250,0.06);",
    "  --plot-tracked: #5baeff;",
    "  color-scheme: dark;",
    "}",
    /* --- Light theme --- */
    "body.light-mode {",
    "  --bg-base: #edf5f6;",
    "  --bg-card: #ffffff;",
    "  --bg-input: #ffffff;",
    "  --bg-inset: #e8f2f3;",
    "  --border-subtle: #d8e6e9;",
    "  --border-default: #b3cbd0;",
    "  --text-bright: #082530;",
    "  --text-primary: #183541;",
    "  --text-secondary: #304f59;",
    "  --text-muted: #3e5662;",
    "  --text-dim: #455c68;",
    "  --text-faint: #495e6a;",
    "  --text-ghost: #cbd5e1;",
    "  --selected-from: #e0f0ff;",
    "  --selected-code: #00538e;",
    "  --global-90: #895300;",
    "  --global-10: #005899;",
    "  --global-0: #435e69;",
    /* Keep warning and blocking text distinct, along with ! and x. */
    "  --accent-sky: #005899;",
    "  --accent-sky-soft: #004e89;",
    "  --accent-green: #004339;",
    "  --accent-green-soft: #004339;",
    "  --accent-amber: #895300;",
    "  --accent-amber-soft: #895300;",
    "  --accent-amber-pale: #895300;",
    "  --accent-star: #845000;",
    "  --accent-violet: #6535ab;",
    "  --accent-violet-deep: #572a98;",
    "  --accent-red: #7b1339;",
    "  --accent-red-soft: #7b1339;",
    "  --accent-pink: #9c245f;",
    "  --accent-pink-soft: #90215b;",
    "  --accent-cyan: #006473;",
    "  --accent-orange: #993b0c;",
    "  --bg-track: #dce9ec;",
    "  --bg-track-deep: #dfedf0;",
    "  --mark-goal: #351c00;",
    "  --tag-bg: #dfecee;",
    "  --bar-rest-from: #718b95;",
    "  --bar-rest-to: #607b87;",
    "  --nav-bg: rgba(248,253,253,0.97);",
    "  --card-shadow: 0 2px 8px rgba(6,54,70,0.08);",
    "  --card-main-from: #ffffff;",
    "  --card-main-to: #f1fafa;",
    "  --overlay-bg: rgba(4,26,34,0.42);",
    "  --edge-call-rgb: 119,68,188;",
    "  --edge-danger-rgb: 198,32,69;",
    "  --edge-divider-rgb: 179,203,208;",
    "  --edge-neutral-rgb: 96,123,135;",
    "  --edge-primary-rgb: 2,108,185;",
    "  --edge-success-rgb: 6,117,91;",
    "  --edge-success-soft-rgb: 6,117,91;",
    "  --edge-warning-rgb: 165,100,0;",
    "  --edge-warning-soft-rgb: 165,100,0;",
    "  --fill-call: #7140bb;",
    "  --fill-call-end: #562c96;",
    "  --fill-confirm: #ffda79;",
    "  --fill-delete: #b42547;",
    "  --fill-primary: #095fa9;",
    "  --fill-primary-end: #064779;",
    "  --fill-success: #067354;",
    "  --fill-success-end: #00523e;",
    "  --on-confirm: #182529;",
    "  --on-fill: #fff;",
    "  --paper-ink: #000;",
    "  --paper-surface: #fff;",
    "  --review-pad: rgba(62,86,98,0.08);",
    "  --review-stripe: rgba(62,86,98,0.15);",
    "  --ring-call: #7744bc;",
    "  --ring-danger: #c62045;",
    "  --ring-primary: #026cb9;",
    "  --ring-success: #06755b;",
    "  --ring-warning: #a56400;",
    "  --tag-call-selected: rgba(119,68,188,0.06);",
    "  --tag-primary-active: rgba(2,108,185,0.15);",
    "  --tag-primary-selected: rgba(2,108,185,0.15);",
    "  --toast-shadow: rgba(4,26,34,0.42);",
    "  --wash-call-faint: rgba(119,68,188,0.03);",
    "  --wash-call-soft: rgba(119,68,188,0.06);",
    "  --wash-call-strong: rgba(119,68,188,0.06);",
    "  --wash-call-subtle: rgba(119,68,188,0.05);",
    "  --wash-call-trace: rgba(119,68,188,0.02);",
    "  --wash-danger-strong: rgba(198,32,69,0.06);",
    "  --wash-danger-subtle: rgba(198,32,69,0.05);",
    "  --wash-gold-strong: rgba(165,100,0,0.06);",
    "  --wash-muted-strong: rgba(62,86,98,0.06);",
    "  --wash-neutral-strong: rgba(96,123,135,0.06);",
    "  --wash-primary-active: rgba(2,108,185,0.15);",
    "  --wash-primary-faint: rgba(2,108,185,0.03);",
    "  --wash-primary-low: rgba(2,108,185,0.04);",
    "  --wash-primary-selected: rgba(2,108,185,0.15);",
    "  --wash-primary-soft: rgba(2,108,185,0.06);",
    "  --wash-primary-strong: rgba(2,108,185,0.06);",
    "  --wash-primary-subtle: rgba(2,108,185,0.05);",
    "  --wash-scan-disabled: rgba(255,255,255,0.5);",
    "  --wash-success-active: rgba(6,117,91,0.12);",
    "  --wash-success-base: rgba(6,117,91,0.06);",
    "  --wash-success-selected: rgba(6,117,91,0.06);",
    "  --wash-success-soft: rgba(6,117,91,0.06);",
    "  --wash-success-strong: rgba(6,117,91,0.06);",
    "  --wash-success-subtle: rgba(6,117,91,0.05);",
    "  --wash-success-trace: rgba(6,117,91,0.02);",
    "  --wash-warning-base: rgba(165,100,0,0.06);",
    "  --wash-warning-quiet: rgba(165,100,0,0.06);",
    "  --wash-warning-selected: rgba(165,100,0,0.06);",
    "  --wash-warning-soft: rgba(165,100,0,0.06);",
    "  --wash-warning-strong: rgba(165,100,0,0.06);",
    "  --bar-expected: rgba(96,123,135,0.3);",
    "  --bar-institution: #8761c4;",
    "  --bar-institution-end: #925fcf;",
    "  --bar-primary: #2879be;",
    "  --bar-primary-end: #3481c4;",
    "  --bar-recon: #0a805e;",
    "  --bar-recon-end: #198865;",
    "  --bar-success: #0a805e;",
    "  --bar-success-end: #198865;",
    "  --bar-tracked: #002447;",
    "  --bar-tracked-opacity: 1;",
    "  --bar-warning: #9c6108;",
    "  --bar-warning-end: #b27608;",
    "  --mix-call: #7744bc;",
    "  --mix-count: #607b87;",
    "  --mix-cyan: #008295;",
    "  --mix-danger: #c62045;",
    "  --mix-orange: #ce5011;",
    "  --mix-pink: #c42e79;",
    "  --mix-primary: #026cb9;",
    "  --mix-success: #06755b;",
    "  --mix-warning: #a56400;",
    "  --older-chevron: url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='10' height='10' viewBox='0 0 10 10'><path d='M2 4l3 3 3-3' stroke='%233e5662' stroke-width='1.5' fill='none' stroke-linecap='round'/></svg>\");",
    "  --older-chevron-selected: url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='10' height='10' viewBox='0 0 10 10'><path d='M2 4l3 3 3-3' stroke='%23fff' stroke-width='1.5' fill='none' stroke-linecap='round'/></svg>\");",
    "  --plot-axis: #d8e6e9;",
    "  --plot-institution: #7744bc;",
    "  --plot-institution-area: rgba(119,68,188,0.06);",
    "  --plot-tracked: #026cb9;",
    "  color-scheme: light;",
    "}",
    /* Opt in per view, including its shared labels. Leave light mode alone. */
    "body:not(.light-mode) .rvu-readable { --text-dim: var(--text-muted); --text-faint: var(--text-muted); }",
    /* Opt in on plain text buttons. Override inline filled/opacity styles
       only while disabled. An inset outline leaves the hit box unchanged. */
    "button.rvu-action:disabled { opacity: 1 !important; color: var(--text-muted) !important; -webkit-text-fill-color: currentColor; background: var(--bg-inset) !important; outline: 1px dashed currentColor; outline-offset: -3px; cursor: not-allowed !important; }",
    /* Seven 44px days plus six 2px gaps fit in a 320px site card. */
    ".rvu-weekdays { display: grid; grid-template-columns: repeat(4, minmax(44px, 1fr)); gap: 2px; }",
    "@container (min-width: 320px) { .rvu-weekdays { grid-template-columns: repeat(7, minmax(44px, 1fr)); } }",
    /* --- Animations --- */
    "@keyframes rvuFadeIn { from { opacity:0; transform:translateY(6px); } to { opacity:1; transform:translateY(0); } }",
    "@keyframes rvuSlideUp { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:translateY(0); } }",
    "@keyframes rvuScaleIn { from { opacity:0; transform:scale(0.97); } to { opacity:1; transform:scale(1); } }",
    "@keyframes rvuPulse { 0%,100% { opacity:1; } 50% { opacity:0.7; } }",
    /* --- Dynamic viewport height fix --- */
    "@supports (height: 100dvh) { .rvu-shell { height: 100dvh !important; } }",
    /* --- Smooth scrolling --- */
    ".rvu-content { -webkit-overflow-scrolling: touch; overscroll-behavior-y: contain; scroll-behavior: smooth; }",
    ".rvu-content::-webkit-scrollbar { width: 3px; }",
    ".rvu-content::-webkit-scrollbar-track { background: transparent; }",
    ".rvu-content::-webkit-scrollbar-thumb { background: var(--border-default); border-radius: 3px; }",
    ".rvu-content input:focus, .rvu-content textarea:focus, .rvu-content select:focus { outline: 2px solid var(--accent-sky-soft); outline-offset: 1px; }",
    /* --- Light mode input color scheme --- */
    "body.light-mode input[type='date'] { color-scheme: light; }",
    "body.light-mode input[type='month'] { color-scheme: light; }",
    /* --- Button active states --- */
    "button:active { filter: brightness(0.94); }",
  ].join("\n");
  document.head.appendChild(el);
})();

// =======================================
// STYLE CONSTANTS (CSS-variable aware)
// =======================================
var S = {
  // --- Layout: Flex column (fixes mobile nav pinning) ---
  shell: {
    width: "100%", height: "100vh",
    background: "var(--bg-base)",
    display: "flex", justifyContent: "center",
    fontFamily: "'DM Sans', sans-serif"
  },
  app: {
    width: "100%", maxWidth: 480, height: "100%",
    display: "flex", flexDirection: "column",
    background: "var(--bg-base)", position: "relative"
  },
  content: {
    flex: 1, overflowY: "auto", minHeight: 0
  },
  loading: {
    display: "flex", alignItems: "center", justifyContent: "center",
    height: "100vh", color: "var(--text-muted)", fontSize: 16,
    background: "var(--bg-base)"
  },

  // --- Page & Header ---
  page: {
    padding: "16px 16px 24px",
    animation: "rvuFadeIn 0.22s ease-out"
  },
  header: { marginBottom: 16 },
  title: {
    fontSize: 26, fontWeight: 700, color: "var(--text-bright)",
    margin: 0, letterSpacing: -0.5
  },
  subtitle: { fontSize: 13, color: "var(--text-dim)", margin: "4px 0 0" },

  // --- Cards ---
  cardMain: {
    background: "linear-gradient(135deg, var(--card-main-from) 0%, var(--card-main-to) 100%)",
    border: "1px solid var(--border-subtle)", borderRadius: 16,
    padding: 20, marginBottom: 12,
    boxShadow: "var(--card-shadow)",
    animation: "rvuScaleIn 0.25s ease-out"
  },
  card: {
    background: "var(--bg-card)", borderRadius: 12,
    padding: 16, marginBottom: 12,
    boxShadow: "var(--card-shadow)"
  },
  cardLabel: {
    fontSize: 12, fontWeight: 600, color: "var(--text-muted)",
    textTransform: "uppercase", letterSpacing: 1
  },

  // --- Dashboard Metrics ---
  metricBig: {
    fontSize: 36, fontWeight: 700, fontFamily: "'JetBrains Mono'",
    color: "var(--text-bright)", lineHeight: 1
  },
  metricLabel: { fontSize: 13, color: "var(--text-dim)", marginTop: 2 },
  paceTag: {
    display: "inline-block", fontSize: 11, fontWeight: 600,
    padding: "3px 8px", borderRadius: 6, marginTop: 6,
    fontFamily: "'JetBrains Mono'"
  },
  statsRow: { display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginBottom: 12 },
  statCard: {
    background: "var(--bg-card)", borderRadius: 10,
    padding: "12px 10px", textAlign: "center",
    boxShadow: "var(--card-shadow)"
  },
  statValue: {
    fontSize: 18, fontWeight: 600, fontFamily: "'JetBrains Mono'",
    color: "var(--text-primary)"
  },
  statLabel: {
    fontSize: 10, color: "var(--text-dim)", marginTop: 2,
    textTransform: "uppercase", letterSpacing: 0.5
  },

  // --- Recent Procedures ---
  recentItem: {
    display: "flex", justifyContent: "space-between", alignItems: "center",
    padding: "10px 0", borderBottom: "1px solid var(--border-default)"
  },
  recentCode: {
    fontSize: 13, fontFamily: "'JetBrains Mono'", color: "var(--accent-sky)", fontWeight: 600
  },
  recentDesc: {
    fontSize: 12, color: "var(--text-muted)", marginTop: 2,
    maxWidth: 200, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap"
  },
  recentRVU: {
    fontSize: 14, fontFamily: "'JetBrains Mono'", color: "var(--text-primary)", fontWeight: 600
  },
  recentDate: { fontSize: 11, color: "var(--text-dim)" },
  // "no credit" tag (History rows/cards, Home recent list) - same look as the
  // "imported" tag; explicit font because some parents use the mono font.
  ncTag: { fontSize: 9, fontFamily: "'DM Sans', sans-serif", fontWeight: 400, color: "var(--text-dim)", background: "var(--tag-bg)", padding: "1px 5px", borderRadius: 3 },
  linkBtn: {
    background: "none", border: "none", color: "var(--accent-sky)",
    fontSize: 12, fontWeight: 500, cursor: "pointer", padding: 0
  },

  // --- Navigation (flex child, not fixed) ---
  nav: {
    width: "100%", display: "flex", justifyContent: "space-around",
    padding: "8px 0 12px", flexShrink: 0,
    background: "var(--nav-bg)",
    backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)",
    borderTop: "1px solid var(--border-subtle)",
    zIndex: 100
  },
  navBtn: {
    background: "none", border: "none",
    display: "flex", flexDirection: "column", alignItems: "center",
    cursor: "pointer", padding: "4px 8px",
    transition: "color 0.2s, transform 0.15s"
  },

  // --- Form Inputs ---
  fieldGroup: { marginBottom: 12 },
  fieldLabel: {
    fontSize: 12, fontWeight: 500, color: "var(--text-muted)",
    marginBottom: 6, display: "block"
  },
  // A 180px date, an 8px gap and 100px for initials at a 16px root.
  // Wrap when the content box is narrower or the user enlarges text.
  caseFields: { display: "flex", flexWrap: "wrap", columnGap: 8 },
  caseDate: { flex: "1 1 11.25rem", minWidth: 0 },
  casePatient: { flex: "1 1 6.25rem", minWidth: 0 },
  searchInput: {
    width: "100%", padding: "12px 14px",
    background: "var(--bg-input)", border: "1px solid var(--border-default)",
    borderRadius: 10, color: "var(--text-bright)", fontSize: 16,
    minWidth: 0, minHeight: 44, boxSizing: "border-box",
    transition: "border-color 0.15s"
  },
  dateInput: {
    padding: "10px 14px",
    background: "var(--bg-input)", border: "1px solid var(--border-default)",
    borderRadius: 10, color: "var(--text-bright)", fontSize: 16,
    minWidth: 0, maxWidth: "100%", minHeight: 44, boxSizing: "border-box"
  },
  numberInput: {
    padding: "10px 14px",
    background: "var(--bg-inset)", border: "1px solid var(--border-default)",
    borderRadius: 10, color: "var(--text-bright)", fontSize: 18,
    fontFamily: "'JetBrains Mono'", fontWeight: 600,
    minWidth: 0, width: 120, minHeight: 44, boxSizing: "border-box"
  },
  notesInput: {
    width: "100%", padding: "10px 14px",
    background: "var(--bg-input)", border: "1px solid var(--border-default)",
    borderRadius: 10, color: "var(--text-bright)", fontSize: 16,
    minWidth: 0, minHeight: 44, resize: "vertical", boxSizing: "border-box"
  },

  // --- Category / Filter Row ---
  catRow: {
    display: "flex", gap: 6, overflowX: "auto",
    paddingBottom: 8, marginTop: 8, scrollbarWidth: "none"
  },
  catBtn: {
    flexShrink: 0, padding: "6px 12px",
    background: "var(--bg-card)", border: "1px solid var(--border-default)",
    borderRadius: 20, color: "var(--text-muted)", fontSize: 12,
    cursor: "pointer", whiteSpace: "nowrap",
    transition: "all 0.15s"
  },
  catBtnActive: {
    flexShrink: 0, padding: "6px 12px",
    background: "var(--fill-primary)", border: "1px solid var(--fill-primary)",
    borderRadius: 20, color: "var(--on-fill)", fontSize: 12,
    cursor: "pointer", fontWeight: 600, whiteSpace: "nowrap"
  },

  // --- Search Results ---
  resultsList: {
    maxHeight: 360, overflowY: "auto", marginTop: 8,
    scrollbarWidth: "thin", scrollbarColor: "var(--border-default) transparent"
  },
  resultItem: {
    width: "100%", textAlign: "left",
    background: "var(--bg-card)", border: "1px solid var(--border-default)",
    borderRadius: 10, padding: "10px 14px", marginBottom: 6,
    cursor: "pointer", display: "block",
    transition: "border-color 0.15s, transform 0.1s"
  },
  resultCode: {
    fontSize: 14, fontFamily: "'JetBrains Mono'", color: "var(--accent-sky)", fontWeight: 600
  },
  resultRVU: {
    fontSize: 13, fontFamily: "'JetBrains Mono'", color: "var(--accent-green)", fontWeight: 500
  },
  resultDesc: { fontSize: 13, color: "var(--text-secondary)", marginTop: 2 },
  resultCat: { fontSize: 11, color: "var(--text-dim)", marginTop: 2 },

  // --- Selected Procedure Card ---
  selectedCard: {
    // Theme-aware start: the old hardcoded dark navy left light-mode text
    // (star, descriptor) on a dark corner.
    background: "linear-gradient(135deg, var(--selected-from) 0%, var(--bg-card) 100%)",
    border: "1px solid var(--ring-primary)", borderRadius: 12,
    padding: 16, marginBottom: 12,
    animation: "rvuScaleIn 0.2s ease-out"
  },
  selectedCode: {
    fontSize: 20, fontFamily: "'JetBrains Mono'", color: "var(--selected-code)", fontWeight: 700
  },
  selectedDesc: { fontSize: 14, color: "var(--text-primary)", marginTop: 4 },
  // A 44x44 tap area around a small glyph (star, x). Callers pull it back
  // with a negative margin so the layout does not grow; zIndex keeps the
  // overhang above the next (non-clickable) element (check.js 5f-17).
  hitBtn: {
    position: "relative", zIndex: 1,
    background: "none", border: "none", padding: 0, margin: 0,
    minWidth: 44, minHeight: 44, display: "inline-flex", alignItems: "center",
    justifyContent: "center", cursor: "pointer", fontFamily: "inherit",
    color: "inherit", lineHeight: 1, flexShrink: 0
  },

  // --- Modifiers ---
  modGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 },
  modBtn: {
    display: "flex", flexDirection: "column", padding: "8px 10px",
    background: "var(--bg-card)", border: "1px solid var(--border-default)",
    borderRadius: 8, cursor: "pointer", textAlign: "left",
    transition: "all 0.15s"
  },
  modBtnActive: {
    display: "flex", flexDirection: "column", padding: "8px 10px",
    background: "var(--wash-primary-selected)", border: "1px solid var(--ring-primary)",
    borderRadius: 8, cursor: "pointer", textAlign: "left"
  },
  modCode: {
    fontSize: 13, fontFamily: "'JetBrains Mono'", color: "var(--accent-sky-soft)", fontWeight: 600
  },
  modLabel: { fontSize: 11, color: "var(--text-secondary)", marginTop: 1 },
  modFactor: {
    fontSize: 12, color: "var(--text-muted)", marginTop: 1,
    fontFamily: "'JetBrains Mono'"
  },

  // --- Action Buttons ---
  saveBtn: {
    width: "100%", padding: "14px 20px",
    background: "linear-gradient(135deg, var(--fill-primary), var(--fill-primary-end))",
    border: "none", borderRadius: 12, color: "var(--on-fill)",
    fontSize: 16, fontWeight: 600, cursor: "pointer", marginTop: 8,
    transition: "opacity 0.15s, transform 0.1s"
  },
  fabBtn: {
    width: "100%", padding: "14px 20px",
    background: "linear-gradient(135deg, var(--fill-primary), var(--fill-primary-end))",
    border: "none", borderRadius: 12, color: "var(--on-fill)",
    fontSize: 15, fontWeight: 600, cursor: "pointer", marginTop: 12,
    transition: "transform 0.1s"
  },
  secondaryBtn: {
    flex: 1, padding: "12px 16px",
    background: "var(--bg-card)", border: "1px solid var(--border-default)",
    borderRadius: 10, color: "var(--text-primary)",
    fontSize: 14, fontWeight: 500, cursor: "pointer",
    transition: "all 0.15s"
  },
  dangerBtn: {
    flex: 1, padding: "12px 16px",
    background: "var(--wash-danger-strong)", border: "1px solid rgba(var(--edge-danger-rgb),0.3)",
    borderRadius: 10, color: "var(--accent-red-soft)",
    fontSize: 14, fontWeight: 500, cursor: "pointer",
    transition: "all 0.15s"
  },
  successBanner: {
    background: "var(--wash-success-selected)", border: "1px solid rgba(var(--edge-success-rgb),0.3)",
    borderRadius: 10, padding: "12px 16px", color: "var(--accent-green-soft)",
    fontSize: 14, fontWeight: 600, marginBottom: 12, textAlign: "center",
    animation: "rvuSlideUp 0.3s ease-out"
  },

  // --- History ---
  groupHeader: {
    fontSize: 13, fontWeight: 600, color: "var(--text-primary)",
    padding: "8px 0 4px", borderBottom: "1px solid var(--border-default)",
    marginBottom: 6
  },
  historyItem: {
    display: "flex", gap: 12, padding: "10px 0",
    borderBottom: "1px solid rgba(var(--edge-divider-rgb),0.5)"
  },
  histCode: {
    fontSize: 13, fontFamily: "'JetBrains Mono'", color: "var(--accent-sky)", fontWeight: 600
  },
  histMod: {
    fontSize: 10, fontFamily: "'JetBrains Mono'", color: "var(--accent-amber-soft)",
    background: "var(--wash-gold-strong)", padding: "1px 5px", borderRadius: 4
  },
  histDesc: { fontSize: 12, color: "var(--text-muted)", marginTop: 2 },
  histNotes: {
    fontSize: 11, color: "var(--text-dim)", marginTop: 3, fontStyle: "italic"
  },
  histRVU: {
    fontSize: 15, fontFamily: "'JetBrains Mono'", color: "var(--text-primary)", fontWeight: 600
  },
  deleteBtn: {
    background: "none", border: "none", color: "var(--text-dim)",
    fontSize: 12, cursor: "pointer", padding: "2px 4px", marginTop: 4
  },
  backBtn: {
    minWidth: 44, minHeight: 44,
    background: "none", border: "1px solid var(--border-default)",
    borderRadius: 8, color: "var(--text-muted)",
    fontSize: 18, cursor: "pointer", padding: "4px 10px"
  },
  pgBtn: {
    background: "none", border: "1px solid var(--border-default)",
    borderRadius: 6, color: "var(--text-primary)",
    fontSize: 16, cursor: "pointer", padding: "2px 8px"
  },
};
