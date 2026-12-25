class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error: error };
  }
  componentDidCatch(error, errorInfo) {
    this.setState({ errorInfo: errorInfo });
    console.error("ErrorBoundary caught in [" + (this.props.name || "unknown") + "]:", error, errorInfo);
  }
  render() {
    if (this.state.hasError) {
      var self = this;
      var name = this.props.name || "this section";
      var onRetry = this.props.onRetry;
      var onReset = this.props.onReset;
      // The root can fail on the dark boot page before styles.js runs.
      return React.createElement("div", { style: { padding: 24, textAlign: "center", color: "var(--text-primary, var(--boot-title))", fontFamily: "'DM Sans', sans-serif" } },
        React.createElement("div", { style: { fontSize: 36, marginBottom: 12 } }, "\u26A0\uFE0F"),
        React.createElement("div", { style: { fontSize: 16, fontWeight: 600, marginBottom: 8 } }, "Something went wrong in " + name),
        React.createElement("div", { style: { fontSize: 13, color: "var(--text-muted, var(--boot-message))", marginBottom: 16, maxWidth: 300, margin: "0 auto 16px" } },
          "The rest of the app is still working. You can retry or go to another tab."
        ),
        this.state.error && React.createElement("details", { style: { fontSize: 11, color: "var(--text-dim, var(--boot-message))", marginBottom: 16, textAlign: "left", maxWidth: 320, margin: "0 auto 16px", background: "var(--bg-card, transparent)", padding: 12, borderRadius: 8, border: "1px solid var(--border-default, transparent)" } },
          React.createElement("summary", { style: { cursor: "pointer", marginBottom: 6 } }, "Error details"),
          React.createElement("pre", { style: { whiteSpace: "pre-wrap", wordBreak: "break-all", fontFamily: "'JetBrains Mono', monospace", fontSize: 10 } },
            String(this.state.error) + "\n" + (this.state.errorInfo ? this.state.errorInfo.componentStack : "")
          )
        ),
        React.createElement("div", { style: { display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" } },
          React.createElement("button", {
            onClick: function() { self.setState({ hasError: false, error: null, errorInfo: null }); },
            style: { padding: "10px 20px", borderRadius: 10, border: "none", background: "var(--fill-primary, #095fa9)", color: "var(--on-fill, #fff)", fontSize: 14, fontWeight: 600, cursor: "pointer" }
          }, "Retry"),
          onRetry && React.createElement("button", {
            onClick: function() { self.setState({ hasError: false, error: null, errorInfo: null }); if (onRetry) onRetry(); },
            style: { padding: "10px 20px", borderRadius: 10, border: "1px solid var(--border-default, transparent)", background: "none", color: "var(--text-muted, var(--boot-message))", fontSize: 14, cursor: "pointer" }
          }, "Go Home"),
          onReset && React.createElement("button", {
            onClick: function() {
              // Erasing everything must be deliberate: typed, not one tap.
              // Only the whole-app boundary offers it (per-view boundaries
              // keep Retry + Go Home), so a crash on one tab can't lead to
              // wiping all data.
              var typed = prompt("This ERASES ALL app data on this phone (procedures, settings, call pay, directorship hours, signature and uploaded forms). If you can, export a backup from More first." +
                (typeof readAutoBackup === "function" && readAutoBackup() ? " Automatic copies stay, and only your recovery code opens them." : "") + "\n\nType RESET to erase everything:");
              if (typed !== null && typed.trim().toUpperCase() === "RESET") {
                try { localStorage.removeItem(SK); localStorage.removeItem(LAST_GOOD_KEY); } catch(e) {}
                try { if (typeof autoBackupForget === "function") autoBackupForget(); } catch(e) {}
                try { dirFormFilesErase().then(function() { location.reload(); }); } catch(e) { location.reload(); }
              }
            },
            style: { padding: "10px 20px", borderRadius: 10, border: "1px solid var(--ring-danger, #fc7084)", background: "none", color: "var(--accent-red, var(--boot-title))", fontSize: 13, cursor: "pointer" }
          }, "Reset App")
        )
      );
    }
    return this.props.children;
  }
}

// Automatic backup (utils.js autoBackupSend): 20 s after the last change, and
// at once when the app goes to the background or the phone is back online.
// Does nothing until a person has turned it on in More.
function useAutoBackup(data, ready) {
  useEffect(function() {
    if (!ready || typeof autoBackupSend !== "function") return;
    var run = function() { autoBackupSend(data); };
    var hidden = function() { if (document.visibilityState === "hidden") run(); };
    var t = setTimeout(run, 20 * 1000);
    document.addEventListener("visibilitychange", hidden);
    window.addEventListener("online", run);
    return function() { clearTimeout(t); document.removeEventListener("visibilitychange", hidden); window.removeEventListener("online", run); };
  }, [data, ready]);
}

// =======================================
// APP (flex column layout - nav always visible)
// =======================================
function App() {
  const [data, setData] = useState(defState);
  const [view, setView] = useState("dashboard");
  const [loaded, setLoaded] = useState(false);
  const [undoAction, setUndoAction] = useState(null);
  const undoTimer = useRef(null);
  // Bumped per toast: keys the live region's text so a repeat of the same
  // message is a fresh insertion that screen readers announce again.
  const undoSeq = useRef(0);
  const contentRef = useRef(null);
  const [theme, setTheme] = useState(function() {
    try { return localStorage.getItem("rvu-theme") || "dark"; } catch(e) { return "dark"; }
  });

  useEffect(function() {
    document.body.className = theme === "light" ? "light-mode" : "";
    if (window.RVU_CRYPTO && window.RVU_CRYPTO.syncThemeColor) window.RVU_CRYPTO.syncThemeColor();
    try { localStorage.setItem("rvu-theme", theme); } catch(e) {}
  }, [theme]);

  var toggleTheme = function() { setTheme(function(t) { return t === "dark" ? "light" : "dark"; }); };

  const [showComp, setShowComp] = useState(false);
  var toggleComp = function() { setShowComp(function(v) { return !v; }); };

  const db = useMemo(() => getDB(data.rvuOverrides), [data.rvuOverrides]);
  const cptMap = useMemo(() => buildCPTMap(db), [db]);
  const categories = useMemo(() => buildCategories(db), [db]);

  // localStorage is the single persistence layer (the old window.storage
  // mirror was a dead shim - never defined in production). The loaded gate
  // stays: the save effect below must not clobber localStorage with the
  // initial defState before loadData has run.
  const restoredData = useRef(null);
  const storeRevision = useRef(0);
  const revision = storeRevision.current;
  const [savePaused, setSavePaused] = useState(false);
  useEffect(function() {
    // A cached reader could overwrite a damaged primary during startup.
    if (typeof runStoreTask !== "function") { setSavePaused(true); return; }
    runStoreTask(function() {
      var initialData = loadData();
      if (typeof pendingRecovery !== "undefined" && pendingRecovery) { setLoaded(true); return; }
      if (validateData(initialData)) saveLastGood(initialData);
      setData(initialData); setLoaded(true);
    }, function() { setSavePaused(true); });
  }, []);
  // An edit or a second restore can overtake file decryption or a queued
  // lock. Check the revision the question was asked about.
  var commitRestore = function(next, done) {
    if (typeof runStoreTask !== "function" || typeof writeStore !== "function") {
      done("Reload the app before restoring a backup."); return;
    }
    var answered = false;
    var finish = function(msg) { if (!answered) { answered = true; done(msg); } };
    runStoreTask(function() {
      if (revision !== storeRevision.current) { finish("Data changed in this copy. Review it and try restoring again."); return; }
      try { if (!writeStore(next)) return; }
      catch (e) { finish("Restore failed. The backup was not saved. Your current data is unchanged. Free up space and retry with the same code or file."); return; }
      storeRevision.current++;
      restoredData.current = next;
      setData(next);
      finish("");
    }, function() {
      setSavePaused(true);
      finish("Saved data changed or could not be checked. Nothing was restored. Reload saved data first.");
    });
  };
  useEffect(function() {
    if (typeof pendingRecovery !== "undefined" && pendingRecovery) return;
    if (!loaded || savePaused || typeof runStoreTask !== "function") return;
    var saved = restoredData.current;
    restoredData.current = null;
    if (saved === data) return;
    runStoreTask(function() { saveData(data, true); }, function() { setSavePaused(true); });
  }, [data, loaded, savePaused]);
  const upd = fn => { storeRevision.current++; setData(prev => ({ ...fn(prev) })); };
  useAutoBackup(data, loaded && !savePaused);

  // Scroll content to top on view change
  useEffect(function() {
    if (contentRef.current) contentRef.current.scrollTop = 0;
  }, [view]);

  var showUndo = function(action) {
    if (undoTimer.current) clearTimeout(undoTimer.current);
    if (action) undoSeq.current++;
    setUndoAction(action);
    undoTimer.current = setTimeout(function() { setUndoAction(null); }, 8000);
  };

  var doUndo = function() {
    if (!undoAction) return;
    if (undoAction.type === "delete") {
      // Re-add only entries whose id is not already present (e.g. after a
      // restore brought them back) - never duplicate an entry.
      var delBack = undoAction.entries;
      upd(function(prev) {
        var have = {};
        prev.entries.forEach(function(e) { have[e.id] = true; });
        return { ...prev, entries: prev.entries.concat(delBack.filter(function(e) { return !have[e.id]; })) };
      });
    } else if (undoAction.type === "log") {
      var ids = undoAction.ids;
      upd(function(prev) { return { ...prev, entries: prev.entries.filter(function(e) { return ids.indexOf(e.id) === -1; }) }; });
    } else if (undoAction.type === "restore") {
      // Entries edited in place (History's call-site fix-up): the saved
      // copies go back where their ids are (utils.js entryRestoreInPlace).
      // Only cases still exactly as the fix-up wrote them go back.
      var copies = undoAction.entries, written = undoAction.written;
      upd(function(prev) { return { ...prev, entries: entryRestoreInPlace(prev.entries, copies, written) }; });
    } else if (undoAction.type === "pay") {
      // Call pay shifts: restores IN PLACE (utils.js payUndoApply, tested).
      var payAction = undoAction;
      upd(function(prev) { return { ...prev, payShifts: payUndoApply(prev.payShifts, payAction) }; });
    } else if (undoAction.type === "dir") {
      // Directorship time entries: the same tested id-list restore (save,
      // edit, delete, Repeat confirm).
      var dirAction = undoAction;
      upd(function(prev) { return { ...prev, dirEntries: payUndoApply(dirEntriesOf(prev), dirAction) }; });
    } else if (undoAction.type === "dirRemove") {
      // A removed directorship goes back at its index, only if still missing.
      var rmAction = undoAction;
      upd(function(prev) { return dirRemoveUndo(prev, rmAction); });
    }
    setUndoAction(null);
    if (undoTimer.current) clearTimeout(undoTimer.current);
  };

  var goHome = function() { setView("dashboard"); };

  // Nav-less acute history view (Import-view precedent): remember which view
  // opened it so Back returns there, not to a fixed tab.
  const [acuteFrom, setAcuteFrom] = useState("dashboard");
  var openAcute = function(from) { setAcuteFrom(from === "settings" ? "settings" : "dashboard"); setView("acute"); };
  // Call pay view (callpay.js); opened from Log, Home or Settings, Back
  // returns to whichever opened it. The nav stays visible there.
  const [callPayFrom, setCallPayFrom] = useState("settings");
  // Log's unsaved encounter, kept across tab switches (memory only - never
  // persisted; LogProc clears it on save).
  const logDraft = useRef(null);
  // Call Pay's unsaved shift form, the same way (memory only, never
  // persisted): CallPay reads it ONCE on mount and clears it, and parks it
  // again only after a render that committed and only while it is dirty, so
  // a form that crashes never reopens (utils.js payParkedDraft).
  const callPayDraft = useRef(null);
  // Log's save bar is pinned (LogProc reports it via setLogBar): lifts the undo toast above it.
  const [logBar, setLogBar] = useState(false);
  // focus "rates" (Settings' "Call pay rates" button) scrolls Call Pay to
  // its rates card once (one-shot ref, like backupFocus below).
  const callPayFocus = useRef(false);
  var openCallPay = function(from, focus) { setCallPayFrom(from === "log" || from === "dashboard" ? from : "settings"); callPayFocus.current = focus === "rates"; setView("callpay"); };
  // History's one-shot filter preset from a "Logged, no credit" line (memory
  // only; History reads it when it mounts, then clears it). range: an
  // inclusive { start, end } of "YYYY-MM-DD" strings, or null for all time.
  const historyPreset = useRef(null);
  var openHistory = function(range) { historyPreset.current = { type: "nc", start: range ? range.start : "", end: range ? range.end : "" }; setView("history"); };
  // Home's backup nudge opens More scrolled to Backup & Restore (one-shot,
  // memory only; Settings reads and clears it).
  const backupFocus = useRef(false);
  var openBackup = function() { backupFocus.current = true; setView("settings"); };
  // Nav-less Directorships view (directorships.js); opened from More or from
  // Home's month-end reminder, which passes its month (one-shot, memory only).
  const [dirFrom, setDirFrom] = useState("settings");
  const dirMonth = useRef(null);
  var openDirectorships = function(from, month) {
    setDirFrom(from === "dashboard" ? "dashboard" : "settings");
    dirMonth.current = typeof month === "string" && /^\d{4}-\d{2}$/.test(month) ? month : null;
    setView("directorships");
  };

  if (!loaded) return <div style={S.loading}>{savePaused
    ? <button style={S.secondaryBtn} onClick={function() { location.reload(); }}>Could not check saved data. Retry</button>
    : "Loading..."}</div>;
  if (typeof pendingRecovery !== "undefined" && pendingRecovery)
    return <RecoveryPanel recovery={pendingRecovery} data={data} db={db} showComp={showComp} toggleComp={toggleComp} />;
  // Cached History maps e.modifiers directly. Never change the stored row
  // to accommodate that renderer during an update.
  var historyNeedsReload = view === "history" && (typeof History !== "function" ||
    (!History.acceptsMissingModifiers && data.entries.some(function(e) { return !e || !Array.isArray(e.modifiers); })));
  return (
    <div style={S.shell} className="rvu-shell"><div style={S.app}>
      {savePaused && <div role="alert" style={{ flexShrink: 0, padding: 12, background: "var(--bg-card)", color: "var(--text-primary)", fontSize: 14, lineHeight: 1.4 }}>
        <strong style={{ color: "var(--accent-red-soft)" }}>Saving stopped.</strong>{" Saved data changed or could not be checked. Changes here are not saved. To keep this copy, use More > Save Backup File before reloading."}
        <button style={{ ...S.secondaryBtn, width: "100%", minHeight: 44, marginTop: 6 }} onClick={function() {
          if (confirm("Reload saved data and discard unsaved changes in this copy?")) location.reload();
        }}>Reload saved data</button>
      </div>}
      {/* Scrollable content area */}
      <div style={S.content} className="rvu-content" ref={contentRef}>
        {view === "dashboard" && <ErrorBoundary name="Dashboard" onRetry={goHome} key="eb-dash"><Dashboard data={data} db={db} setView={setView} showComp={showComp} toggleComp={toggleComp} openAcute={openAcute} openCallPay={openCallPay} openHistory={openHistory} openBackup={openBackup} openDirectorships={openDirectorships} /></ErrorBoundary>}
        {view === "log" && <ErrorBoundary name="Log Procedure" onRetry={goHome} key="eb-log"><LogProc data={data} db={db} cptMap={cptMap} categories={categories} upd={upd} setView={setView} showUndo={showUndo} openCallPay={openCallPay} logDraft={logDraft} setLogBar={setLogBar} /></ErrorBoundary>}
        {view === "analytics" && <ErrorBoundary name="Trends" onRetry={goHome} key="eb-analytics"><Analytics data={data} db={db} setView={setView} showComp={showComp} toggleComp={toggleComp} openHistory={openHistory} /></ErrorBoundary>}
        {view === "compare" && <ErrorBoundary name="Compare" onRetry={goHome} key="eb-compare"><Compare data={data} upd={upd} setView={setView} showComp={showComp} toggleComp={toggleComp} /></ErrorBoundary>}
        {view === "import" && <ErrorBoundary name="Import" onRetry={goHome} key="eb-import"><Import data={data} cptMap={cptMap} upd={upd} setView={setView} showUndo={showUndo} /></ErrorBoundary>}
        {view === "history" && (historyNeedsReload
          ? <div style={S.page}><button style={S.secondaryBtn} onClick={function() { location.reload(); }}>Reload the app to view History</button></div>
          : <ErrorBoundary name="History" onRetry={goHome} key="eb-history"><History data={data} db={db} cptMap={cptMap} categories={categories} upd={upd} setView={setView} showUndo={showUndo} historyPreset={historyPreset} /></ErrorBoundary>)}
        {view === "settings" && <ErrorBoundary name="Settings" onRetry={goHome} key="eb-settings"><Settings data={data} db={db} cptMap={cptMap} categories={categories} upd={upd} commitRestore={commitRestore} setView={setView} theme={theme} toggleTheme={toggleTheme} showComp={showComp} toggleComp={toggleComp} openAcute={openAcute} openCallPay={openCallPay} showUndo={showUndo} openHistory={openHistory} backupFocus={backupFocus} openDirectorships={openDirectorships} /></ErrorBoundary>}
        {view === "acute" && <ErrorBoundary name="Acute Care History" onRetry={goHome} key="eb-acute"><AcuteHistory data={data} onBack={function() { setView(acuteFrom); }} /></ErrorBoundary>}
        {view === "callpay" && <ErrorBoundary name="Call Pay" onRetry={function() { callPayDraft.current = null; goHome(); }} key="eb-callpay"><CallPay data={data} upd={upd} onBack={function() { setView(callPayFrom); }} showComp={showComp} toggleComp={toggleComp} showUndo={showUndo} focus={callPayFocus} keep={callPayDraft} /></ErrorBoundary>}
        {view === "directorships" && <ErrorBoundary name="Directorships" onRetry={goHome} key="eb-dir">{typeof Directorships === "function"
          ? <Directorships data={data} upd={upd} onBack={function() { setView(dirFrom); }} showComp={showComp} toggleComp={toggleComp} showUndo={showUndo} dirMonth={dirMonth} />
          : <div style={S.page}>Directorships did not load - reload the app.</div>}</ErrorBoundary>}
      </div>

      {/* Screen readers: an always-mounted, visually hidden live region
          announces each toast (one inserted with its text is often missed).
          The keyed child makes a repeated message a new insertion. */}
      <span role="status" aria-live="polite" style={{ position: "absolute", width: 1, height: 1, margin: -1, padding: 0, border: 0, overflow: "hidden", clip: "rect(0 0 0 0)", clipPath: "inset(50%)", whiteSpace: "nowrap" }}>{undoAction ? <span key={undoSeq.current}>{undoAction.message}</span> : null}</span>
      {/* Undo toast - above the nav; on Log, above the pinned save bar (log.js: 64px bar on the ~71px nav), so Undo never covers Save.
          Undo and Dismiss are 44px targets; the toast grows upward from its fixed bottom offset. */}
      {undoAction && <div className="rvu-readable" style={{
        position: "absolute", bottom: view === "log" && logBar ? 148 : 64, left: "50%", transform: "translateX(-50%)",
        zIndex: 9990, background: "var(--bg-card)", border: "1px solid var(--border-default)",
        borderRadius: 12, padding: "10px 16px", display: "flex", alignItems: "center",
        gap: 12, boxShadow: "0 4px 24px var(--toast-shadow)", maxWidth: 360, width: "90%",
        animation: "rvuSlideUp 0.25s ease-out"
      }}>
        <span style={{ fontSize: 13, color: "var(--text-primary)", flex: 1, minWidth: 0, overflowWrap: "anywhere" }}>{undoAction.message}</span>
        <button onClick={doUndo} style={{ minHeight: 44, flexShrink: 0, padding: "0 16px", borderRadius: 8, border: "none", background: "var(--fill-primary)", color: "var(--on-fill)", fontSize: 13, fontWeight: 700, cursor: "pointer", whiteSpace: "nowrap" }}>Undo</button>
        <button onClick={function() { if (undoTimer.current) clearTimeout(undoTimer.current); setUndoAction(null); }} aria-label="Dismiss" style={{ minWidth: 44, minHeight: 44, flexShrink: 0, padding: 0, display: "flex", alignItems: "center", justifyContent: "center", background: "none", border: "none", color: "var(--text-faint)", fontSize: 16, cursor: "pointer", lineHeight: 1 }}>{"\u2715"}</button>
      </div>}

      {/* Nav bar - flex child, always at bottom */}
      <Nav view={view} setView={setView} />
    </div></div>
  );
}

// Only the encrypted file controls from More are available here.
function RecoveryPanel({ recovery, data, db, showComp, toggleComp }) {
  var r = recovery;
  // A cached Settings would mount the entire editable More tab here.
  var ready = typeof Settings === "function" && Settings.recoveryFiles === true &&
    typeof runStoreTask === "function" && typeof acceptRecovery === "function";
  var replace = function() {
    if (!ready) return;
    if (r.snapshot) {
      if (!confirm(r.envelope ? "Use this older snapshot as your saved data? Any later changes will be lost."
        : "Replace the original with this older snapshot and discard the raw copy? Later changes will be lost.")) return;
    } else if (prompt(r.envelope ? "This replaces the saved data and any snapshot with an empty store. Type START EMPTY to continue:"
      : "This discards the damaged data and starts empty. Type START EMPTY to continue:") !== "START EMPTY") return;
    var answered = false;
    runStoreTask(function() {
      var error = acceptRecovery();
      answered = true;
      if (error) alert(error);
      else location.reload();
    }, function() { if (!answered) alert("Saved data changed. Retry to check it again."); });
  };
  return <div style={S.shell} className="rvu-shell"><div style={S.app}>
    <div style={S.content} className="rvu-content"><div className="rvu-readable" style={S.page}>
      <div role="alert" style={S.card}>
        <h1 style={{ ...S.title, color: "var(--accent-red-soft)" }}>Data recovery</h1>
        <div style={{ color: "var(--text-primary)", lineHeight: 1.5 }}>{r.message}</div>
      </div>
      <button style={{ ...S.secondaryBtn, minHeight: 44 }} onClick={function() { location.reload(); }}>Retry reading saved data</button>
      {!ready && <div role="alert" style={{ color: "var(--text-primary)" }}>Reload the app before recovering saved data.</div>}
      {ready && r.raw !== null && <Settings data={data} db={db} showComp={showComp} toggleComp={toggleComp} recoveryFile={{ value: { damagedStore: r.raw }, original: true }} />}
      {ready && r.snapshot && <Settings data={data} db={db} showComp={showComp} toggleComp={toggleComp} recoveryFile={{ value: r.snapshot, duplicateIds: r.duplicateIds }} />}
      {ready && r.canReplace && <button style={S.saveBtn} onClick={replace}>{r.snapshot ? "Use older snapshot" : "Start empty"}</button>}
    </div></div>
  </div></div>;
}

function Nav({ view, setView }) {
  const tabs = [
    { id: "dashboard", icon: "\u25C9", label: "Home" },
    { id: "log", icon: "\uFF0B", label: "Log" },
    { id: "analytics", icon: "\u2191", label: "Trends" },
    { id: "compare", icon: "\u2194", label: "Compare" },
    { id: "history", icon: "\u2630", label: "History" },
    { id: "settings", icon: "\u2699", label: "More" }
  ];
  return (
    <div style={S.nav} className="rvu-nav-bar">
      {tabs.map(t => (
        <button key={t.id} onClick={() => setView(t.id)} aria-label={t.label} aria-current={view === t.id ? "page" : undefined} style={{
          ...S.navBtn,
          flex: 1, minHeight: 48,
          color: view === t.id ? "var(--accent-sky)" : "var(--text-muted)"
        }}>
          <span style={{ fontSize: t.id === "log" ? 22 : 17, transition: "transform 0.15s", transform: view === t.id ? "scale(1.15)" : "scale(1)" }}>{t.icon}</span>
          <span style={{ fontSize: 10, marginTop: 2, letterSpacing: 0.2, fontWeight: view === t.id ? 700 : 400 }}>{t.label}</span>
        </button>
      ))}
    </div>
  );
}

// The one show/hide-$ button. showComp lives in App (memory only: every
// launch starts hidden); every view that masks $ renders this near its $.
// Hook-free. Other Babel files use it at render time (app.js runs before
// root.render). JSX: never move it into a plain script.
function CompEye({ showComp, toggleComp, style }) {
  if (!toggleComp) return null;
  return <button onClick={toggleComp} aria-label="Show dollar amounts" aria-pressed={!!showComp} title={showComp ? "Hide $" : "Show $"} style={{ minHeight: 44, minWidth: 44, padding: 0, background: "none", border: "1px solid var(--border-default)", borderRadius: 8, cursor: "pointer", color: showComp ? "var(--accent-green)" : "var(--text-dim)", fontSize: 16, lineHeight: 1, flexShrink: 0, ...(style || {}) }}>{showComp ? "\uD83D\uDC41" : "\uD83D\uDC41\u200D\uD83D\uDDE8"}</button>;
}

// Global error handler - prevents white screen on unhandled errors
window.addEventListener("error", function(e) {
  console.error("RVU Tracker global error:", e.error);
});
window.addEventListener("unhandledrejection", function(e) {
  console.error("RVU Tracker unhandled rejection:", e.reason);
});

const root=ReactDOM.createRoot(document.getElementById("root"));
root.render(React.createElement(ErrorBoundary, { name: "RVU Tracker", onReset: true }, React.createElement(App)));
