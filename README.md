# RVU Tracker

A mobile-first Progressive Web App for physicians to track surgical procedure work RVUs and compensation. GitHub Pages serves static files. The views are compiled before deployment.

**Live app:** https://fkhan628.github.io/Work-RVU-Tracker-/

---

## Features

- **Full CMS CY2026 CPT database** — all 7,305 codes from the CMS Physician Fee Schedule embedded directly in the app, with 300+ enhanced surgical descriptions and search keywords for common shorthand (e.g., "lap chole", "appy", "TAR").
- **Multi-procedure encounter logging** — log multiple CPTs per patient encounter with inline modifier support and patient initials.
- **RVU Wallet CSV import** — auto-detects the RVU Wallet format, splits multi-code rows, and extracts modifiers automatically. Generic CSV import also supported.
- **Trends** — goal pacing, monthly bars (tap a month for its codes), projected year-end totals, top codes and encounters, and category breakdowns.
- **History** — browse and edit past encounters, grouped by date.
- **Compare** — enter or import (Excel) the institution's monthly wRVU statements and compare them with the cases you logged.
- **Compensation tracking** — set your contracted $/RVU rate and two yearly wRVU goals (decimals supported): an OR goal for the cases you log, and a Reconciliation goal for the hospital's monthly totals from Compare (incl. call + clinic). Home's Compensation card projects the year from this year's Compare months when you have them and compares that with the Reconciliation goal (or, if none is set, the OR goal); otherwise it projects your logged pace and compares it with the OR goal. The card names the goal it used, and is hidden with no rate or no goal to compare with.
- **Call pay** — log call shifts per site with dated rate versions (stipend, call-in fees, hourly, Day/Night shift types); month and year totals stay separate from wRVU compensation.
- **Acute care** — enter each month's acute pool and partner shifts to see your share.
- **Directorships** — log directorship hours by month and create each month's time-sheet PDF. A directorship without a built-in layout uses the Plain sheet, and can keep your own form (a PDF or photo) on the phone beside it.
- **Offline-first** — all data stored in browser `localStorage` (a Plain directorship's own form in IndexedDB); opens without a network connection once it has been opened with one (`sw.js` keeps a copy of the app's files, never of your data). The first Excel import or export, the time-sheet PDFs, the note scanners and the automatic backup still need a connection.
- **Backup & Restore** — save the whole dataset as a PIN-encrypted backup, either as a file or as a copied code, and restore it from either. A Plain directorship's own form is not included: upload it again on a new phone.
- **Automatic backup (optional, needs a setup code)** — locked copies kept off the phone, sent by themselves after changes and opened only with a recovery code. Patient initials and case notes are left out. See [Automatic backup](#automatic-backup).
- **PIN lock** — a required PIN lock, plus AES-GCM encrypted storage for an optional API key.
- **Dark and light modes** — theme auto-persists across sessions.

---

## Architecture

The app loads index.html and 14 local scripts. Edit the sources in `js files/`. The build generates ten of the scripts in `js build/`.

```
index.html              # Shell: loads scripts in order, startup watchdog
manifest.json           # PWA manifest (name, icons, theme, scope)
sw.js                   # Opens the app without a signal; its file list is written by npm run build
icon-192.png            # PWA icon (Android/Chrome)
icon-512.png            # PWA icon (Android/Chrome, also used for iOS)
README.md               # This file
js build/               # Generated view scripts, committed alongside the sources
js files/
  crypto.js             # PIN auth + AES-GCM encryption helpers
  cpt-data.js           # 7,305 CPT codes (CMS CY2026 PFS, incl. global period and payment-policy indicators) — loaded as plain script
  utils.js              # Constants, helpers, parsers, data persistence
  styles.js             # CSS variable injection + shared style object
  dashboard.js          # Home view
  log.js                # Procedure entry
  analytics.js          # Trends and projections
  history.js            # History browser + CSV import
  compare.js            # Institution statements vs tracked wRVUs (manual + Excel)
  acute.js              # Acute-care history table (read-only, nav-less view)
  callpay.js            # Call pay: shift log, sites + dated rate versions (no nav tab of its own; an unsaved shift form survives a tab switch)
  settings.js           # Settings, backup/restore, theme toggle
  directorships.js      # Directorships: hour log + monthly time-sheet PDFs (nav-less view)
  app.js                # ErrorBoundary, App root, Nav, render entry point
server/                 # Automatic backup's database part and its tests
```

### Load order

1. React 18.3.1 and ReactDOM (UMD, from unpkg, with a same-hash jsdelivr fallback)
2. Plain scripts from `js files/` run in order during parsing. Keep `crypto`, `cpt-data`, `utils` and `styles` free of JSX. The views must avoid redeclaring their global names.
3. Precompiled classic scripts from `js build/` follow in order. The sequence is `dashboard`, `log`, `analytics`, `history`, `compare`, `acute`, `callpay`, `settings`, `directorships`, `app`.
4. All local script URLs carry `?v=ASSET_V` - a hand-bumped constant in index.html's head. **Every deploy that changes any js file must bump ASSET_V** (build reports state the new value). With a signal the page itself always comes from the network, so an update arrives on the first launch after a deploy. The bump is what makes a phone fetch and save the new scripts.
5. SheetJS xlsx 0.20.1 is **not loaded at boot** - Compare's Excel upload and Settings' Excel export lazy-load it via `loadXLSX()` (utils.js) with the same pinned SRI hash and a 15 s timeout. jsPDF 4.2.1 (the Directorships time-sheet PDF) is lazy too: `loadPDF()` tries unpkg, then the same path and hash on jsdelivr, 15 s per host.

### Design principles

- **Build locally.** After editing any app file (a JSX source, a plain script, `index.html`, `manifest.json` or an icon), run `npm run build`, then `npm run check`. Commit the sources and generated scripts together. The check recompiles every view and rejects missing, stale or extra output.
- **ASCII-clean app code.** Use Unicode escapes such as `\u2014` in the source.
- **Data separated from logic.** The browser loads `cpt-data.js` directly.
- **HTML-safe CPT descriptions.** Descriptions containing raw `<` or `>` (e.g., "hernia < 3 cm") are Unicode-escaped (`\u003c`, `\u003e`) to prevent HTML parser corruption when embedded in `<script>` tags.
- **Flex-column layout.** The root is a flex column with a scrollable content area and a `flex-shrink: 0` nav bar. This keeps the nav pinned to the bottom on all mobile browsers without the bugs that come from `position: fixed` + `100vh` on iOS Safari.
- **Error boundaries everywhere.** Each view is wrapped in its own React error boundary so a crash in one tab can't take down the whole app. A global window error handler logs unhandled exceptions.
- **Crash recovery.** A "last known good" copy of the data is kept in `localStorage` (refreshed every few validated saves). If the live data can't be read, the app loads that snapshot with a loud banner and keeps a single forensic copy of the unreadable data, which is discarded when you dismiss the banner or on the next clean load. The whole-app crash screen's Reset App asks you to type RESET before it erases the data, the snapshot and any uploaded forms.

---

## Automatic backup

The card in More shows only while the app knows where the store is. To set up a store:

1. Run `server/auto-backup.sql` once in a Supabase project. `server/auto-backup.test.sql` tests it on an empty local database first.
2. Add an invite for each person who may start a backup. Make the setup code at least 20 random letters and numbers, without O, I or L, and give it to them privately:
   `insert into rvu_private.invites (code_hash) values (rvu_private.digest('THECODE'));`
3. Put the project's address and its publishable key in `AUTO_BACKUP` in `js files/utils.js`, bump `ASSET_V` and publish.

Each person then opens More, saves the recovery code the app shows somewhere off the phone, and types the setup code. On a new phone, the recovery code alone lists and restores the copies. Nobody, including whoever runs the store, can open a copy without it.

---

## Data

- **Source:** CMS CY2026 Physician Fee Schedule (`PPRRVU2026_Jan_nonQPP.csv`)
- **Codes included:** All 7,305 codes from the PFS
- **Fields:** CPT, description, work RVU, category, global period (CMS "GLOB DAYS"), the CMS multiple-procedure, bilateral, assistant and co-surgeon indicators, the facility total RVU (the professional row's where CMS prints one), and the CY2025 work RVU (`PPRRVU2025_Oct.csv`)
- **Tables:** CMS's NCCI add-on code pairs (effective 1 October 2026) and its endoscopy families, for the codes above
- **Enhanced descriptions:** ~301 commonly used surgical codes have cleaned-up descriptions and keyword supplements (e.g., code 47562 matches "lap chole", "cholecystectomy", "gallbladder")
- **Storage:** `localStorage` on the device is the persistence layer, plus IndexedDB for a Plain directorship's own form (on that phone only, not in backups). A "last known good" snapshot is kept beside the live data, and backups are PIN-encrypted codes or files the user saves.
- **Fresh install:** starts empty, with a blank rate and goals. The built-in call-pay sites and directorships load only when you tap their Load button; the acute-care cards appear when you turn them on or have acute data.

### Data versioning

```js
const DATA_VERSION = "CY2026-PFS-v1";
const DATA_YEAR = 2026;
```

When CMS releases a new fee schedule, update `cpt-data.js` via `scripts/build-cpt-data.js` (see its header checklist), bump `DATA_VERSION`, and update `DATA_YEAR`.

---

## Development

### Running locally

Clone the repo and serve it locally:

```bash
git clone https://github.com/fkhan628/Work-RVU-Tracker-.git
cd Work-RVU-Tracker-
npm ci --ignore-scripts
npm run build
npm run check
npm run serve     # http://127.0.0.1:4173
```

Use the preview server for local testing. For iPhone testing, deploy the static site with both script directories. Older cached pages still use the JSX sources and their own copy of Babel.

### Cache busting

Every local script URL and the CPT preload take their version from `ASSET_V` in index.html. Plain files use `js files/<name>.js?v=<ASSET_V>` and compiled views use `js build/<name>.js?v=<ASSET_V>`.

- **Every deploy that changes any js file must bump ASSET_V**, and the build report states the new value. `npm run check` confirms the constant exists; the test on GitHub fails if a script changed and the number didn't go up.
- Without a bump, GitHub Pages' cache headers (about 10 minutes) still let a change through eventually. Until then, a phone can run old and new files side by side, which can white-screen when files depend on each other.
- The CDN libraries (React, ReactDOM, and the lazily loaded SheetJS and jsPDF) are pinned to exact versions with SRI hashes, so they never change underneath the app. Bumping a pinned version means recomputing its hash.
- Rebuild edited JSX before refreshing the local preview. The preview server sends `Cache-Control: no-store`.

### Automatic tests

GitHub runs `.github/workflows/test.yml` on every pull request and on `main`: `npm run check`, the backup's server tests on an empty database, and a check that a changed script comes with a higher `ASSET_V` (`node scripts/check-version.js <base commit>` runs that one locally).

GitHub Pages publishes `main` whether or not the tests pass. To hold a failing change back, `main` needs a ruleset (Settings > Rules > Rulesets) that requires the status check `tests`. That is free for a public repository.

### Editing gotchas

- **Don't use non-ASCII characters in app code.** Use Unicode escapes (`\u00A0`, `\u2014`, etc.) instead of literal curly quotes, em-dashes, or emoji in source files. Babel standalone breaks on some of these.
- **Don't duplicate `const` declarations at the React destructuring line.** `utils.js` already does `const {useState, useEffect, useRef, useMemo, useCallback} = React;` — only declare once per file or you'll get "Identifier already declared" errors.
- **Don't set `viewport-fit=cover`.** It causes status bar overlap and nav bloat on iPhone. The current viewport meta is tuned for the flex-column layout.
- **If you see a blank screen after editing**, run the build and check, then inspect the console and script requests.

---

## Tech stack

- **React 18.3.1** (UMD build, loaded via unpkg, jsdelivr fallback)
- **Babel standalone 7.26.10** (local JSX compiler)
- **SheetJS xlsx 0.20.1** (Excel import and export, lazy-loaded)
- **jsPDF 4.2.1** (Directorships time-sheet PDFs, lazy-loaded)
- **GitHub Pages** (hosting)
- **`localStorage`** (data persistence, on the device only), **IndexedDB** (a Plain directorship's own form)
- **Web Crypto API** (AES-GCM encryption for the optional PIN-locked API key)

Node runs the build, checks and preview server. GitHub Pages serves the committed output directly.

---

## License

Personal project. Not intended for clinical billing use or as a replacement for your institution's official RVU tracking.

##
