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
    "  --bg-base: #0f172a;",
    "  --bg-card: #1e293b;",
    "  --bg-input: #1e293b;",
    "  --bg-inset: #0f172a;",
    "  --border-subtle: #1e293b;",
    "  --border-default: #334155;",
    "  --text-bright: #f8fafc;",
    "  --text-primary: #e2e8f0;",
    "  --text-secondary: #cbd5e1;",
    "  --text-muted: #94a3b8;",
    "  --text-dim: #64748b;",
    "  --text-faint: #475569;",
    "  --text-ghost: #334155;",
    "  --selected-from: #0c2e49;",
    "  --selected-code: #38bdf8;",
    "  --global-90: #f59e0b;",
    "  --global-10: #0ea5e9;",
    "  --global-0: #94a3b8;",
    /* Accents: each dark value is the literal it replaced (dark mode is
       unchanged); the light values are darker shades of the same hue. */
    "  --accent-sky: #0ea5e9;",
    "  --accent-sky-soft: #38bdf8;",
    "  --accent-green: #10b981;",
    "  --accent-green-soft: #34d399;",
    "  --accent-amber: #f59e0b;",
    "  --accent-amber-soft: #fbbf24;",
    "  --accent-amber-pale: #fcd34d;",
    "  --accent-star: #fbbf24;",
    "  --accent-violet: #a78bfa;",
    "  --accent-violet-deep: #8b5cf6;",
    "  --accent-red: #ef4444;",
    "  --accent-red-soft: #f87171;",
    "  --accent-pink: #ec4899;",
    "  --accent-pink-soft: #f472b6;",
    "  --accent-cyan: #06b6d4;",
    "  --accent-orange: #f97316;",
    "  --bg-track: rgba(51,65,85,0.6);",
    "  --bg-track-deep: #0f172a;",
    "  --mark-goal: rgba(251,191,36,0.5);",
    "  --tag-bg: rgba(100,116,139,0.15);",
    "  --bar-rest-from: #334155;",
    "  --bar-rest-to: #475569;",
    "  --nav-bg: rgba(15,23,42,0.95);",
    "  --card-shadow: 0 1px 2px rgba(0,0,0,0.25);",
    "  --card-main-from: #1e293b;",
    "  --card-main-to: #0f172a;",
    "  --overlay-bg: rgba(0,0,0,0.75);",
    "  --edge-call-rgb: 139,92,246;",
    "  --edge-danger-rgb: 239,68,68;",
    "  --edge-divider-rgb: 51,65,85;",
    "  --edge-neutral-rgb: 100,116,139;",
    "  --edge-primary-rgb: 14,165,233;",
    "  --edge-success-rgb: 16,185,129;",
    "  --edge-success-soft-rgb: 52,211,153;",
    "  --edge-warning-rgb: 245,158,11;",
    "  --edge-warning-soft-rgb: 251,191,36;",
    "  --fill-call: #7c3aed;",
    "  --fill-call-end: #6d28d9;",
    "  --fill-confirm: #f59e0b;",
    "  --fill-delete: #dc2626;",
    "  --fill-primary: #0369a1;",
    "  --fill-primary-end: #075985;",
    "  --fill-success: #047857;",
    "  --fill-success-end: #065f46;",
    "  --on-confirm: #0f172a;",
    "  --on-fill: #fff;",
    "  --paper-ink: #000;",
    "  --paper-surface: #fff;",
    "  --review-pad: rgba(148,163,184,0.08);",
    "  --review-stripe: rgba(148,163,184,0.15);",
    "  --ring-call: #a78bfa;",
    "  --ring-danger: #ef4444;",
    "  --ring-primary: #0ea5e9;",
    "  --ring-success: #10b981;",
    "  --ring-warning: #f59e0b;",
    "  --tag-call-selected: rgba(139,92,246,0.15);",
    "  --tag-primary-active: rgba(14,165,233,0.12);",
    "  --tag-primary-selected: rgba(14,165,233,0.15);",
    "  --toast-shadow: rgba(0,0,0,0.5);",
    "  --wash-call-faint: rgba(139,92,246,0.03);",
    "  --wash-call-soft: rgba(139,92,246,0.06);",
    "  --wash-call-strong: rgba(139,92,246,0.1);",
    "  --wash-call-subtle: rgba(139,92,246,0.05);",
    "  --wash-call-trace: rgba(139,92,246,0.02);",
    "  --wash-danger-strong: rgba(239,68,68,0.1);",
    "  --wash-danger-subtle: rgba(239,68,68,0.05);",
    "  --wash-gold-strong: rgba(251,191,36,0.1);",
    "  --wash-muted-strong: rgba(148,163,184,0.1);",
    "  --wash-neutral-strong: rgba(100,116,139,0.1);",
    "  --wash-primary-active: rgba(14,165,233,0.12);",
    "  --wash-primary-faint: rgba(14,165,233,0.03);",
    "  --wash-primary-low: rgba(14,165,233,0.04);",
    "  --wash-primary-selected: rgba(14,165,233,0.15);",
    "  --wash-primary-soft: rgba(14,165,233,0.06);",
    "  --wash-primary-strong: rgba(14,165,233,0.1);",
    "  --wash-primary-subtle: rgba(14,165,233,0.05);",
    "  --wash-scan-disabled: rgba(30,41,59,0.5);",
    "  --wash-success-active: rgba(16,185,129,0.12);",
    "  --wash-success-base: rgba(16,185,129,0.08);",
    "  --wash-success-selected: rgba(16,185,129,0.15);",
    "  --wash-success-soft: rgba(16,185,129,0.06);",
    "  --wash-success-strong: rgba(16,185,129,0.1);",
    "  --wash-success-subtle: rgba(16,185,129,0.05);",
    "  --wash-success-trace: rgba(16,185,129,0.02);",
    "  --wash-warning-base: rgba(245,158,11,0.08);",
    "  --wash-warning-quiet: rgba(245,158,11,0.07);",
    "  --wash-warning-selected: rgba(245,158,11,0.15);",
    "  --wash-warning-soft: rgba(245,158,11,0.06);",
    "  --wash-warning-strong: rgba(245,158,11,0.1);",
    "  --bar-expected: rgba(100,116,139,0.3);",
    "  --bar-institution: #8b5cf6;",
    "  --bar-institution-end: #a78bfa;",
    "  --bar-primary: #0ea5e9;",
    "  --bar-primary-end: #38bdf8;",
    "  --bar-recon: #059669;",
    "  --bar-recon-end: #34d399;",
    "  --bar-success: #10b981;",
    "  --bar-success-end: #34d399;",
    "  --bar-tracked: #0ea5e9;",
    "  --bar-tracked-opacity: 0.8;",
    "  --bar-warning: #f59e0b;",
    "  --bar-warning-end: #fbbf24;",
    "  --mix-call: #8b5cf6;",
    "  --mix-count: #64748b;",
    "  --mix-cyan: #06b6d4;",
    "  --mix-danger: #ef4444;",
    "  --mix-orange: #f97316;",
    "  --mix-pink: #ec4899;",
    "  --mix-primary: #0ea5e9;",
    "  --mix-success: #10b981;",
    "  --mix-warning: #f59e0b;",
    "  --older-chevron: url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='10' height='10' viewBox='0 0 10 10'><path d='M2 4l3 3 3-3' stroke='%2394a3b8' stroke-width='1.5' fill='none' stroke-linecap='round'/></svg>\");",
    "  --older-chevron-selected: url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='10' height='10' viewBox='0 0 10 10'><path d='M2 4l3 3 3-3' stroke='%23fff' stroke-width='1.5' fill='none' stroke-linecap='round'/></svg>\");",
    "  --plot-axis: rgba(51,65,85,0.6);",
    "  --plot-institution: #a78bfa;",
    "  --plot-institution-area: rgba(139,92,246,0.08);",
    "  --plot-tracked: #0ea5e9;",
    "  color-scheme: dark;",
    "}",
    /* --- Light theme --- */
    "body.light-mode {",
    "  --bg-base: #f1f5f9;",
    "  --bg-card: #ffffff;",
    "  --bg-input: #ffffff;",
    "  --bg-inset: #f1f5f9;",
    "  --border-subtle: #e2e8f0;",
    "  --border-default: #cbd5e1;",
    "  --text-bright: #0f172a;",
    "  --text-primary: #1e293b;",
    "  --text-secondary: #334155;",
    "  --text-muted: #475569;",
    "  --text-dim: #57677c;",
    "  --text-faint: #607087;",
    "  --text-ghost: #cbd5e1;",
    "  --selected-from: #f0f9ff;",
    "  --selected-code: #0369a1;",
    "  --global-90: #8a5a00;",
    "  --global-10: #0369a1;",
    "  --global-0: #475569;",
    /* AA (4.5:1) on white and the page (#f1f5f9). Red and amber are kept
       apart in lightness and hue (warning vs blocking lines in Call Pay
       differ only by colour), and amber from green (the pace verdicts). */
    "  --accent-sky: #0369a1;",
    "  --accent-sky-soft: #0369a1;",
    "  --accent-green: #047052;",
    "  --accent-green-soft: #047052;",
    "  --accent-amber: #8a5a00;",
    "  --accent-amber-soft: #8a5a00;",
    "  --accent-amber-pale: #8a5a00;",
    "  --accent-star: #b45309;",
    "  --accent-violet: #6d28d9;",
    "  --accent-violet-deep: #6d28d9;",
    "  --accent-red: #9f1239;",
    "  --accent-red-soft: #9f1239;",
    "  --accent-pink: #be185d;",
    "  --accent-pink-soft: #be185d;",
    "  --accent-cyan: #0e7490;",
    "  --accent-orange: #c2410c;",
    "  --bg-track: #e2e8f0;",
    "  --bg-track-deep: #e2e8f0;",
    "  --mark-goal: rgba(138,90,0,0.55);",
    "  --tag-bg: rgba(100,116,139,0.10);",
    "  --bar-rest-from: #cbd5e1;",
    "  --bar-rest-to: #94a3b8;",
    "  --nav-bg: rgba(255,255,255,0.92);",
    "  --card-shadow: 0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04);",
    "  --card-main-from: #ffffff;",
    "  --card-main-to: #f8fafc;",
    "  --overlay-bg: rgba(0,0,0,0.45);",
    "  --edge-call-rgb: 139,92,246;",
    "  --edge-danger-rgb: 239,68,68;",
    "  --edge-divider-rgb: 51,65,85;",
    "  --edge-neutral-rgb: 100,116,139;",
    "  --edge-primary-rgb: 14,165,233;",
    "  --edge-success-rgb: 16,185,129;",
    "  --edge-success-soft-rgb: 52,211,153;",
    "  --edge-warning-rgb: 245,158,11;",
    "  --edge-warning-soft-rgb: 251,191,36;",
    "  --fill-call: #7c3aed;",
    "  --fill-call-end: #6d28d9;",
    "  --fill-confirm: #f59e0b;",
    "  --fill-delete: #dc2626;",
    "  --fill-primary: #0369a1;",
    "  --fill-primary-end: #075985;",
    "  --fill-success: #047857;",
    "  --fill-success-end: #065f46;",
    "  --on-confirm: #0f172a;",
    "  --on-fill: #fff;",
    "  --paper-ink: #000;",
    "  --paper-surface: #fff;",
    "  --review-pad: rgba(148,163,184,0.08);",
    "  --review-stripe: rgba(148,163,184,0.15);",
    "  --ring-call: #a78bfa;",
    "  --ring-danger: #ef4444;",
    "  --ring-primary: #0ea5e9;",
    "  --ring-success: #10b981;",
    "  --ring-warning: #f59e0b;",
    "  --tag-call-selected: rgba(139,92,246,0.15);",
    "  --tag-primary-active: rgba(14,165,233,0.12);",
    "  --tag-primary-selected: rgba(14,165,233,0.15);",
    "  --toast-shadow: rgba(0,0,0,0.5);",
    "  --wash-call-faint: rgba(139,92,246,0.03);",
    "  --wash-call-soft: rgba(139,92,246,0.06);",
    "  --wash-call-strong: rgba(139,92,246,0.1);",
    "  --wash-call-subtle: rgba(139,92,246,0.05);",
    "  --wash-call-trace: rgba(139,92,246,0.02);",
    "  --wash-danger-strong: rgba(239,68,68,0.1);",
    "  --wash-danger-subtle: rgba(239,68,68,0.05);",
    "  --wash-gold-strong: rgba(251,191,36,0.1);",
    "  --wash-muted-strong: rgba(148,163,184,0.1);",
    "  --wash-neutral-strong: rgba(100,116,139,0.1);",
    "  --wash-primary-active: rgba(14,165,233,0.12);",
    "  --wash-primary-faint: rgba(14,165,233,0.03);",
    "  --wash-primary-low: rgba(14,165,233,0.04);",
    "  --wash-primary-selected: rgba(14,165,233,0.15);",
    "  --wash-primary-soft: rgba(14,165,233,0.06);",
    "  --wash-primary-strong: rgba(14,165,233,0.1);",
    "  --wash-primary-subtle: rgba(14,165,233,0.05);",
    "  --wash-scan-disabled: rgba(30,41,59,0.5);",
    "  --wash-success-active: rgba(16,185,129,0.12);",
    "  --wash-success-base: rgba(16,185,129,0.08);",
    "  --wash-success-selected: rgba(16,185,129,0.15);",
    "  --wash-success-soft: rgba(16,185,129,0.06);",
    "  --wash-success-strong: rgba(16,185,129,0.1);",
    "  --wash-success-subtle: rgba(16,185,129,0.05);",
    "  --wash-success-trace: rgba(16,185,129,0.02);",
    "  --wash-warning-base: rgba(245,158,11,0.08);",
    "  --wash-warning-quiet: rgba(245,158,11,0.07);",
    "  --wash-warning-selected: rgba(245,158,11,0.15);",
    "  --wash-warning-soft: rgba(245,158,11,0.06);",
    "  --wash-warning-strong: rgba(245,158,11,0.1);",
    "  --bar-expected: rgba(100,116,139,0.3);",
    "  --bar-institution: #8b5cf6;",
    "  --bar-institution-end: #a78bfa;",
    "  --bar-primary: #0ea5e9;",
    "  --bar-primary-end: #38bdf8;",
    "  --bar-recon: #059669;",
    "  --bar-recon-end: #34d399;",
    "  --bar-success: #10b981;",
    "  --bar-success-end: #34d399;",
    "  --bar-tracked: #0ea5e9;",
    "  --bar-tracked-opacity: 0.8;",
    "  --bar-warning: #f59e0b;",
    "  --bar-warning-end: #fbbf24;",
    "  --mix-call: #8b5cf6;",
    "  --mix-count: #64748b;",
    "  --mix-cyan: #06b6d4;",
    "  --mix-danger: #ef4444;",
    "  --mix-orange: #f97316;",
    "  --mix-pink: #ec4899;",
    "  --mix-primary: #0ea5e9;",
    "  --mix-success: #10b981;",
    "  --mix-warning: #f59e0b;",
    "  --older-chevron: url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='10' height='10' viewBox='0 0 10 10'><path d='M2 4l3 3 3-3' stroke='%2394a3b8' stroke-width='1.5' fill='none' stroke-linecap='round'/></svg>\");",
    "  --older-chevron-selected: url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='10' height='10' viewBox='0 0 10 10'><path d='M2 4l3 3 3-3' stroke='%23fff' stroke-width='1.5' fill='none' stroke-linecap='round'/></svg>\");",
    "  --plot-axis: rgba(51,65,85,0.6);",
    "  --plot-institution: #a78bfa;",
    "  --plot-institution-area: rgba(139,92,246,0.08);",
    "  --plot-tracked: #0ea5e9;",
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
    "button:active { transform: scale(0.97); }",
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
