"use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
function _classCallCheck(a, n) { if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _callSuper(t, o, e) { return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e)); }
function _possibleConstructorReturn(t, e) { if (e && ("object" == _typeof(e) || "function" == typeof e)) return e; if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined"); return _assertThisInitialized(t); }
function _assertThisInitialized(e) { if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); return e; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
function _getPrototypeOf(t) { return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) { return t.__proto__ || Object.getPrototypeOf(t); }, _getPrototypeOf(t); }
function _inherits(t, e) { if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function"); t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && _setPrototypeOf(t, e); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }
var ErrorBoundary = /*#__PURE__*/function (_React$Component) {
  function ErrorBoundary(props) {
    var _this;
    _classCallCheck(this, ErrorBoundary);
    _this = _callSuper(this, ErrorBoundary, [props]);
    _this.state = {
      hasError: false,
      error: null,
      errorInfo: null
    };
    return _this;
  }
  _inherits(ErrorBoundary, _React$Component);
  return _createClass(ErrorBoundary, [{
    key: "componentDidCatch",
    value: function componentDidCatch(error, errorInfo) {
      this.setState({
        errorInfo: errorInfo
      });
      console.error("ErrorBoundary caught in [" + (this.props.name || "unknown") + "]:", error, errorInfo);
    }
  }, {
    key: "render",
    value: function render() {
      if (this.state.hasError) {
        var self = this;
        var name = this.props.name || "this section";
        var onRetry = this.props.onRetry;
        var onReset = this.props.onReset;
        // The root can fail on the dark boot page before styles.js runs.
        return React.createElement("div", {
          style: {
            padding: 24,
            textAlign: "center",
            color: "var(--text-primary, var(--boot-title))",
            fontFamily: "'DM Sans', sans-serif"
          }
        }, React.createElement("div", {
          style: {
            fontSize: 36,
            marginBottom: 12
          }
        }, "\u26A0\uFE0F"), React.createElement("div", {
          style: {
            fontSize: 16,
            fontWeight: 600,
            marginBottom: 8
          }
        }, "Something went wrong in " + name), React.createElement("div", {
          style: {
            fontSize: 13,
            color: "var(--text-muted, var(--boot-message))",
            marginBottom: 16,
            maxWidth: 300,
            margin: "0 auto 16px"
          }
        }, "The rest of the app is still working. You can retry or go to another tab."), this.state.error && React.createElement("details", {
          style: {
            fontSize: 11,
            color: "var(--text-dim, var(--boot-message))",
            marginBottom: 16,
            textAlign: "left",
            maxWidth: 320,
            margin: "0 auto 16px",
            background: "var(--bg-card, transparent)",
            padding: 12,
            borderRadius: 8,
            border: "1px solid var(--border-default, transparent)"
          }
        }, React.createElement("summary", {
          style: {
            cursor: "pointer",
            marginBottom: 6
          }
        }, "Error details"), React.createElement("pre", {
          style: {
            whiteSpace: "pre-wrap",
            wordBreak: "break-all",
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 10
          }
        }, String(this.state.error) + "\n" + (this.state.errorInfo ? this.state.errorInfo.componentStack : ""))), React.createElement("div", {
          style: {
            display: "flex",
            gap: 10,
            justifyContent: "center",
            flexWrap: "wrap"
          }
        }, React.createElement("button", {
          onClick: function onClick() {
            self.setState({
              hasError: false,
              error: null,
              errorInfo: null
            });
          },
          style: {
            padding: "10px 20px",
            borderRadius: 10,
            border: "none",
            background: "var(--fill-primary, #095fa9)",
            color: "var(--on-fill, #fff)",
            fontSize: 14,
            fontWeight: 600,
            cursor: "pointer"
          }
        }, "Retry"), onRetry && React.createElement("button", {
          onClick: function onClick() {
            self.setState({
              hasError: false,
              error: null,
              errorInfo: null
            });
            if (onRetry) onRetry();
          },
          style: {
            padding: "10px 20px",
            borderRadius: 10,
            border: "1px solid var(--border-default, transparent)",
            background: "none",
            color: "var(--text-muted, var(--boot-message))",
            fontSize: 14,
            cursor: "pointer"
          }
        }, "Go Home"), onReset && React.createElement("button", {
          onClick: function onClick() {
            // Erasing everything must be deliberate: typed, not one tap.
            // Only the whole-app boundary offers it (per-view boundaries
            // keep Retry + Go Home), so a crash on one tab can't lead to
            // wiping all data.
            var typed = prompt("This ERASES ALL app data on this phone (procedures, settings, call pay, directorship hours, signature and uploaded forms). If you can, export a backup from More first." + (typeof readAutoBackup === "function" && readAutoBackup() ? " Automatic copies stay, and only your recovery code opens them." : "") + "\n\nType RESET to erase everything:");
            if (typed !== null && typed.trim().toUpperCase() === "RESET") {
              try {
                localStorage.removeItem(SK);
                localStorage.removeItem(LAST_GOOD_KEY);
              } catch (e) {}
              try {
                if (typeof autoBackupForget === "function") autoBackupForget();
              } catch (e) {}
              try {
                dirFormFilesErase().then(function () {
                  location.reload();
                });
              } catch (e) {
                location.reload();
              }
            }
          },
          style: {
            padding: "10px 20px",
            borderRadius: 10,
            border: "1px solid var(--ring-danger, #fc7084)",
            background: "none",
            color: "var(--accent-red, var(--boot-title))",
            fontSize: 13,
            cursor: "pointer"
          }
        }, "Reset App")));
      }
      return this.props.children;
    }
  }], [{
    key: "getDerivedStateFromError",
    value: function getDerivedStateFromError(error) {
      return {
        hasError: true,
        error: error
      };
    }
  }]);
}(React.Component); // Automatic backup (utils.js autoBackupSend): 20 s after the last change, and
// at once when the app goes to the background or the phone is back online.
// Does nothing until a person has turned it on in More.
function useAutoBackup(data, ready) {
  useEffect(function () {
    if (!ready || typeof autoBackupSend !== "function") return;
    var run = function run() {
      autoBackupSend(data);
    };
    var hidden = function hidden() {
      if (document.visibilityState === "hidden") run();
    };
    var t = setTimeout(run, 20 * 1000);
    document.addEventListener("visibilitychange", hidden);
    window.addEventListener("online", run);
    return function () {
      clearTimeout(t);
      document.removeEventListener("visibilitychange", hidden);
      window.removeEventListener("online", run);
    };
  }, [data, ready]);
}

// =======================================
// APP (flex column layout - nav always visible)
// =======================================
function App() {
  var _useState = useState(defState),
    _useState2 = _slicedToArray(_useState, 2),
    data = _useState2[0],
    setData = _useState2[1];
  var _useState3 = useState("dashboard"),
    _useState4 = _slicedToArray(_useState3, 2),
    view = _useState4[0],
    setView = _useState4[1];
  var _useState5 = useState(false),
    _useState6 = _slicedToArray(_useState5, 2),
    loaded = _useState6[0],
    setLoaded = _useState6[1];
  var _useState7 = useState(null),
    _useState8 = _slicedToArray(_useState7, 2),
    undoAction = _useState8[0],
    setUndoAction = _useState8[1];
  var undoTimer = useRef(null);
  // Bumped per toast: keys the live region's text so a repeat of the same
  // message is a fresh insertion that screen readers announce again.
  var undoSeq = useRef(0);
  var contentRef = useRef(null);
  var _useState9 = useState(function () {
      try {
        return localStorage.getItem("rvu-theme") || "dark";
      } catch (e) {
        return "dark";
      }
    }),
    _useState10 = _slicedToArray(_useState9, 2),
    theme = _useState10[0],
    setTheme = _useState10[1];
  useEffect(function () {
    document.body.className = theme === "light" ? "light-mode" : "";
    if (window.RVU_CRYPTO && window.RVU_CRYPTO.syncThemeColor) window.RVU_CRYPTO.syncThemeColor();
    try {
      localStorage.setItem("rvu-theme", theme);
    } catch (e) {}
  }, [theme]);
  var toggleTheme = function toggleTheme() {
    setTheme(function (t) {
      return t === "dark" ? "light" : "dark";
    });
  };
  var _useState11 = useState(false),
    _useState12 = _slicedToArray(_useState11, 2),
    showComp = _useState12[0],
    setShowComp = _useState12[1];
  var toggleComp = function toggleComp() {
    setShowComp(function (v) {
      return !v;
    });
  };
  var db = useMemo(function () {
    return getDB(data.rvuOverrides);
  }, [data.rvuOverrides]);
  var cptMap = useMemo(function () {
    return buildCPTMap(db);
  }, [db]);
  var categories = useMemo(function () {
    return buildCategories(db);
  }, [db]);

  // localStorage is the single persistence layer (the old window.storage
  // mirror was a dead shim - never defined in production). The loaded gate
  // stays: the save effect below must not clobber localStorage with the
  // initial defState before loadData has run.
  var restoredData = useRef(null);
  var storeRevision = useRef(0);
  var revision = storeRevision.current;
  var _useState13 = useState(false),
    _useState14 = _slicedToArray(_useState13, 2),
    savePaused = _useState14[0],
    setSavePaused = _useState14[1];
  useEffect(function () {
    // A cached reader could overwrite a damaged primary during startup.
    if (typeof runStoreTask !== "function") {
      setSavePaused(true);
      return;
    }
    runStoreTask(function () {
      var initialData = loadData();
      if (typeof pendingRecovery !== "undefined" && pendingRecovery) {
        setLoaded(true);
        return;
      }
      if (validateData(initialData)) saveLastGood(initialData);
      setData(initialData);
      setLoaded(true);
    }, function () {
      setSavePaused(true);
    });
  }, []);
  // An edit or a second restore can overtake file decryption or a queued
  // lock. Check the revision the question was asked about.
  var commitRestore = function commitRestore(next, done) {
    if (typeof runStoreTask !== "function" || typeof writeStore !== "function") {
      done("Reload the app before restoring a backup.");
      return;
    }
    var answered = false;
    var finish = function finish(msg) {
      if (!answered) {
        answered = true;
        done(msg);
      }
    };
    runStoreTask(function () {
      if (revision !== storeRevision.current) {
        finish("Data changed in this copy. Review it and try restoring again.");
        return;
      }
      try {
        if (!writeStore(next)) return;
      } catch (e) {
        finish("Restore failed. The backup was not saved. Your current data is unchanged. Free up space and retry with the same code or file.");
        return;
      }
      storeRevision.current++;
      restoredData.current = next;
      setData(next);
      finish("");
    }, function () {
      setSavePaused(true);
      finish("Saved data changed or could not be checked. Nothing was restored. Reload saved data first.");
    });
  };
  useEffect(function () {
    if (typeof pendingRecovery !== "undefined" && pendingRecovery) return;
    if (!loaded || savePaused || typeof runStoreTask !== "function") return;
    var saved = restoredData.current;
    restoredData.current = null;
    if (saved === data) return;
    runStoreTask(function () {
      saveData(data, true);
    }, function () {
      setSavePaused(true);
    });
  }, [data, loaded, savePaused]);
  var upd = function upd(fn) {
    storeRevision.current++;
    setData(function (prev) {
      return _objectSpread({}, fn(prev));
    });
  };
  useAutoBackup(data, loaded && !savePaused);

  // Scroll content to top on view change
  useEffect(function () {
    if (contentRef.current) contentRef.current.scrollTop = 0;
  }, [view]);
  var showUndo = function showUndo(action) {
    if (undoTimer.current) clearTimeout(undoTimer.current);
    if (action) undoSeq.current++;
    setUndoAction(action);
    undoTimer.current = setTimeout(function () {
      setUndoAction(null);
    }, 8000);
  };
  var doUndo = function doUndo() {
    if (!undoAction) return;
    if (undoAction.type === "delete") {
      // Re-add only entries whose id is not already present (e.g. after a
      // restore brought them back) - never duplicate an entry.
      var delBack = undoAction.entries;
      upd(function (prev) {
        var have = {};
        prev.entries.forEach(function (e) {
          have[e.id] = true;
        });
        return _objectSpread(_objectSpread({}, prev), {}, {
          entries: prev.entries.concat(delBack.filter(function (e) {
            return !have[e.id];
          }))
        });
      });
    } else if (undoAction.type === "log") {
      var ids = undoAction.ids;
      upd(function (prev) {
        return _objectSpread(_objectSpread({}, prev), {}, {
          entries: prev.entries.filter(function (e) {
            return ids.indexOf(e.id) === -1;
          })
        });
      });
    } else if (undoAction.type === "restore") {
      // Entries edited in place (History's call-site fix-up): the saved
      // copies go back where their ids are (utils.js entryRestoreInPlace).
      // Only cases still exactly as the fix-up wrote them go back.
      var copies = undoAction.entries,
        written = undoAction.written;
      upd(function (prev) {
        return _objectSpread(_objectSpread({}, prev), {}, {
          entries: entryRestoreInPlace(prev.entries, copies, written)
        });
      });
    } else if (undoAction.type === "pay") {
      // Call pay shifts: restores IN PLACE (utils.js payUndoApply, tested).
      var payAction = undoAction;
      upd(function (prev) {
        return _objectSpread(_objectSpread({}, prev), {}, {
          payShifts: payUndoApply(prev.payShifts, payAction)
        });
      });
    } else if (undoAction.type === "dir") {
      // Directorship time entries: the same tested id-list restore (save,
      // edit, delete, Repeat confirm).
      var dirAction = undoAction;
      upd(function (prev) {
        return _objectSpread(_objectSpread({}, prev), {}, {
          dirEntries: payUndoApply(dirEntriesOf(prev), dirAction)
        });
      });
    } else if (undoAction.type === "dirRemove") {
      // A removed directorship goes back at its index, only if still missing.
      var rmAction = undoAction;
      upd(function (prev) {
        return dirRemoveUndo(prev, rmAction);
      });
    }
    setUndoAction(null);
    if (undoTimer.current) clearTimeout(undoTimer.current);
  };
  var goHome = function goHome() {
    setView("dashboard");
  };

  // Nav-less acute history view (Import-view precedent): remember which view
  // opened it so Back returns there, not to a fixed tab.
  var _useState15 = useState("dashboard"),
    _useState16 = _slicedToArray(_useState15, 2),
    acuteFrom = _useState16[0],
    setAcuteFrom = _useState16[1];
  var openAcute = function openAcute(from) {
    setAcuteFrom(from === "settings" ? "settings" : "dashboard");
    setView("acute");
  };
  // Call pay view (callpay.js); opened from Log, Home or Settings, Back
  // returns to whichever opened it. The nav stays visible there.
  var _useState17 = useState("settings"),
    _useState18 = _slicedToArray(_useState17, 2),
    callPayFrom = _useState18[0],
    setCallPayFrom = _useState18[1];
  // Log's unsaved encounter, kept across tab switches (memory only - never
  // persisted; LogProc clears it on save).
  var logDraft = useRef(null);
  // Call Pay's unsaved shift form, the same way (memory only, never
  // persisted): CallPay reads it ONCE on mount and clears it, and parks it
  // again only after a render that committed and only while it is dirty, so
  // a form that crashes never reopens (utils.js payParkedDraft).
  var callPayDraft = useRef(null);
  // Log's save bar is pinned (LogProc reports it via setLogBar): lifts the undo toast above it.
  var _useState19 = useState(false),
    _useState20 = _slicedToArray(_useState19, 2),
    logBar = _useState20[0],
    setLogBar = _useState20[1];
  // focus "rates" (Settings' "Call pay rates" button) scrolls Call Pay to
  // its rates card once (one-shot ref, like backupFocus below).
  var callPayFocus = useRef(false);
  var openCallPay = function openCallPay(from, focus) {
    setCallPayFrom(from === "log" || from === "dashboard" ? from : "settings");
    callPayFocus.current = focus === "rates";
    setView("callpay");
  };
  // History's one-shot filter preset from a "Logged, no credit" line (memory
  // only; History reads it when it mounts, then clears it). range: an
  // inclusive { start, end } of "YYYY-MM-DD" strings, or null for all time.
  var historyPreset = useRef(null);
  var openHistory = function openHistory(range) {
    historyPreset.current = {
      type: "nc",
      start: range ? range.start : "",
      end: range ? range.end : ""
    };
    setView("history");
  };
  // Home's backup nudge opens More scrolled to Backup & Restore (one-shot,
  // memory only; Settings reads and clears it).
  var backupFocus = useRef(false);
  var openBackup = function openBackup() {
    backupFocus.current = true;
    setView("settings");
  };
  // Nav-less Directorships view (directorships.js); opened from More or from
  // Home's month-end reminder, which passes its month (one-shot, memory only).
  var _useState21 = useState("settings"),
    _useState22 = _slicedToArray(_useState21, 2),
    dirFrom = _useState22[0],
    setDirFrom = _useState22[1];
  var dirMonth = useRef(null);
  var openDirectorships = function openDirectorships(from, month) {
    setDirFrom(from === "dashboard" ? "dashboard" : "settings");
    dirMonth.current = typeof month === "string" && /^\d{4}-\d{2}$/.test(month) ? month : null;
    setView("directorships");
  };
  if (!loaded) return /*#__PURE__*/React.createElement("div", {
    style: S.loading
  }, savePaused ? /*#__PURE__*/React.createElement("button", {
    style: S.secondaryBtn,
    onClick: function onClick() {
      location.reload();
    }
  }, "Could not check saved data. Retry") : "Loading...");
  if (typeof pendingRecovery !== "undefined" && pendingRecovery) return /*#__PURE__*/React.createElement(RecoveryPanel, {
    recovery: pendingRecovery,
    data: data,
    db: db,
    showComp: showComp,
    toggleComp: toggleComp
  });
  // Cached History maps e.modifiers directly. Never change the stored row
  // to accommodate that renderer during an update.
  var historyNeedsReload = view === "history" && (typeof History !== "function" || !History.acceptsMissingModifiers && data.entries.some(function (e) {
    return !e || !Array.isArray(e.modifiers);
  }));
  return /*#__PURE__*/React.createElement("div", {
    style: S.shell,
    className: "rvu-shell"
  }, /*#__PURE__*/React.createElement("div", {
    style: S.app
  }, savePaused && /*#__PURE__*/React.createElement("div", {
    role: "alert",
    style: {
      flexShrink: 0,
      padding: 12,
      background: "var(--bg-card)",
      color: "var(--text-primary)",
      fontSize: 14,
      lineHeight: 1.4
    }
  }, /*#__PURE__*/React.createElement("strong", {
    style: {
      color: "var(--accent-red-soft)"
    }
  }, "Saving stopped."), " Saved data changed or could not be checked. Changes here are not saved. To keep this copy, use More > Save Backup File before reloading.", /*#__PURE__*/React.createElement("button", {
    style: _objectSpread(_objectSpread({}, S.secondaryBtn), {}, {
      width: "100%",
      minHeight: 44,
      marginTop: 6
    }),
    onClick: function onClick() {
      if (confirm("Reload saved data and discard unsaved changes in this copy?")) location.reload();
    }
  }, "Reload saved data")), /*#__PURE__*/React.createElement("div", {
    style: S.content,
    className: "rvu-content",
    ref: contentRef
  }, view === "dashboard" && /*#__PURE__*/React.createElement(ErrorBoundary, {
    name: "Dashboard",
    onRetry: goHome,
    key: "eb-dash"
  }, /*#__PURE__*/React.createElement(Dashboard, {
    data: data,
    db: db,
    setView: setView,
    showComp: showComp,
    toggleComp: toggleComp,
    openAcute: openAcute,
    openCallPay: openCallPay,
    openHistory: openHistory,
    openBackup: openBackup,
    openDirectorships: openDirectorships
  })), view === "log" && /*#__PURE__*/React.createElement(ErrorBoundary, {
    name: "Log Procedure",
    onRetry: goHome,
    key: "eb-log"
  }, /*#__PURE__*/React.createElement(LogProc, {
    data: data,
    db: db,
    cptMap: cptMap,
    categories: categories,
    upd: upd,
    setView: setView,
    showUndo: showUndo,
    openCallPay: openCallPay,
    logDraft: logDraft,
    setLogBar: setLogBar
  })), view === "analytics" && /*#__PURE__*/React.createElement(ErrorBoundary, {
    name: "Trends",
    onRetry: goHome,
    key: "eb-analytics"
  }, /*#__PURE__*/React.createElement(Analytics, {
    data: data,
    db: db,
    setView: setView,
    showComp: showComp,
    toggleComp: toggleComp,
    openHistory: openHistory
  })), view === "compare" && /*#__PURE__*/React.createElement(ErrorBoundary, {
    name: "Compare",
    onRetry: goHome,
    key: "eb-compare"
  }, /*#__PURE__*/React.createElement(Compare, {
    data: data,
    upd: upd,
    setView: setView,
    showComp: showComp,
    toggleComp: toggleComp
  })), view === "import" && /*#__PURE__*/React.createElement(ErrorBoundary, {
    name: "Import",
    onRetry: goHome,
    key: "eb-import"
  }, /*#__PURE__*/React.createElement(Import, {
    data: data,
    cptMap: cptMap,
    upd: upd,
    setView: setView,
    showUndo: showUndo
  })), view === "history" && (historyNeedsReload ? /*#__PURE__*/React.createElement("div", {
    style: S.page
  }, /*#__PURE__*/React.createElement("button", {
    style: S.secondaryBtn,
    onClick: function onClick() {
      location.reload();
    }
  }, "Reload the app to view History")) : /*#__PURE__*/React.createElement(ErrorBoundary, {
    name: "History",
    onRetry: goHome,
    key: "eb-history"
  }, /*#__PURE__*/React.createElement(History, {
    data: data,
    db: db,
    cptMap: cptMap,
    categories: categories,
    upd: upd,
    setView: setView,
    showUndo: showUndo,
    historyPreset: historyPreset
  }))), view === "settings" && /*#__PURE__*/React.createElement(ErrorBoundary, {
    name: "Settings",
    onRetry: goHome,
    key: "eb-settings"
  }, /*#__PURE__*/React.createElement(Settings, {
    data: data,
    db: db,
    cptMap: cptMap,
    categories: categories,
    upd: upd,
    commitRestore: commitRestore,
    setView: setView,
    theme: theme,
    toggleTheme: toggleTheme,
    showComp: showComp,
    toggleComp: toggleComp,
    openAcute: openAcute,
    openCallPay: openCallPay,
    showUndo: showUndo,
    openHistory: openHistory,
    backupFocus: backupFocus,
    openDirectorships: openDirectorships
  })), view === "acute" && /*#__PURE__*/React.createElement(ErrorBoundary, {
    name: "Acute Care History",
    onRetry: goHome,
    key: "eb-acute"
  }, /*#__PURE__*/React.createElement(AcuteHistory, {
    data: data,
    onBack: function onBack() {
      setView(acuteFrom);
    }
  })), view === "callpay" && /*#__PURE__*/React.createElement(ErrorBoundary, {
    name: "Call Pay",
    onRetry: function onRetry() {
      callPayDraft.current = null;
      goHome();
    },
    key: "eb-callpay"
  }, /*#__PURE__*/React.createElement(CallPay, {
    data: data,
    upd: upd,
    onBack: function onBack() {
      setView(callPayFrom);
    },
    showComp: showComp,
    toggleComp: toggleComp,
    showUndo: showUndo,
    focus: callPayFocus,
    keep: callPayDraft
  })), view === "directorships" && /*#__PURE__*/React.createElement(ErrorBoundary, {
    name: "Directorships",
    onRetry: goHome,
    key: "eb-dir"
  }, typeof Directorships === "function" ? /*#__PURE__*/React.createElement(Directorships, {
    data: data,
    upd: upd,
    onBack: function onBack() {
      setView(dirFrom);
    },
    showComp: showComp,
    toggleComp: toggleComp,
    showUndo: showUndo,
    dirMonth: dirMonth
  }) : /*#__PURE__*/React.createElement("div", {
    style: S.page
  }, "Directorships did not load - reload the app."))), /*#__PURE__*/React.createElement("span", {
    role: "status",
    "aria-live": "polite",
    style: {
      position: "absolute",
      width: 1,
      height: 1,
      margin: -1,
      padding: 0,
      border: 0,
      overflow: "hidden",
      clip: "rect(0 0 0 0)",
      clipPath: "inset(50%)",
      whiteSpace: "nowrap"
    }
  }, undoAction ? /*#__PURE__*/React.createElement("span", {
    key: undoSeq.current
  }, undoAction.message) : null), undoAction && /*#__PURE__*/React.createElement("div", {
    className: "rvu-readable",
    style: {
      position: "absolute",
      bottom: view === "log" && logBar ? 148 : 64,
      left: "50%",
      transform: "translateX(-50%)",
      zIndex: 9990,
      background: "var(--bg-card)",
      border: "1px solid var(--border-default)",
      borderRadius: 12,
      padding: "10px 16px",
      display: "flex",
      alignItems: "center",
      gap: 12,
      boxShadow: "0 4px 24px var(--toast-shadow)",
      maxWidth: 360,
      width: "90%",
      animation: "rvuSlideUp 0.25s ease-out"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      color: "var(--text-primary)",
      flex: 1,
      minWidth: 0,
      overflowWrap: "anywhere"
    }
  }, undoAction.message), /*#__PURE__*/React.createElement("button", {
    onClick: doUndo,
    style: {
      minHeight: 44,
      flexShrink: 0,
      padding: "0 16px",
      borderRadius: 8,
      border: "none",
      background: "var(--fill-primary)",
      color: "var(--on-fill)",
      fontSize: 13,
      fontWeight: 700,
      cursor: "pointer",
      whiteSpace: "nowrap"
    }
  }, "Undo"), /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      if (undoTimer.current) clearTimeout(undoTimer.current);
      setUndoAction(null);
    },
    "aria-label": "Dismiss",
    style: {
      minWidth: 44,
      minHeight: 44,
      flexShrink: 0,
      padding: 0,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "none",
      border: "none",
      color: "var(--text-faint)",
      fontSize: 16,
      cursor: "pointer",
      lineHeight: 1
    }
  }, "\u2715")), /*#__PURE__*/React.createElement(Nav, {
    view: view,
    setView: setView
  })));
}

// Only the encrypted file controls from More are available here.
function RecoveryPanel(_ref) {
  var recovery = _ref.recovery,
    data = _ref.data,
    db = _ref.db,
    showComp = _ref.showComp,
    toggleComp = _ref.toggleComp;
  var r = recovery;
  // A cached Settings would mount the entire editable More tab here.
  var ready = typeof Settings === "function" && Settings.recoveryFiles === true && typeof runStoreTask === "function" && typeof acceptRecovery === "function";
  var replace = function replace() {
    if (!ready) return;
    if (r.snapshot) {
      if (!confirm(r.envelope ? "Use this older snapshot as your saved data? Any later changes will be lost." : "Replace the original with this older snapshot and discard the raw copy? Later changes will be lost.")) return;
    } else if (prompt(r.envelope ? "This replaces the saved data and any snapshot with an empty store. Type START EMPTY to continue:" : "This discards the damaged data and starts empty. Type START EMPTY to continue:") !== "START EMPTY") return;
    var answered = false;
    runStoreTask(function () {
      var error = acceptRecovery();
      answered = true;
      if (error) alert(error);else location.reload();
    }, function () {
      if (!answered) alert("Saved data changed. Retry to check it again.");
    });
  };
  return /*#__PURE__*/React.createElement("div", {
    style: S.shell,
    className: "rvu-shell"
  }, /*#__PURE__*/React.createElement("div", {
    style: S.app
  }, /*#__PURE__*/React.createElement("div", {
    style: S.content,
    className: "rvu-content"
  }, /*#__PURE__*/React.createElement("div", {
    className: "rvu-readable",
    style: S.page
  }, /*#__PURE__*/React.createElement("div", {
    role: "alert",
    style: S.card
  }, /*#__PURE__*/React.createElement("h1", {
    style: _objectSpread(_objectSpread({}, S.title), {}, {
      color: "var(--accent-red-soft)"
    })
  }, "Data recovery"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "var(--text-primary)",
      lineHeight: 1.5
    }
  }, r.message)), /*#__PURE__*/React.createElement("button", {
    style: _objectSpread(_objectSpread({}, S.secondaryBtn), {}, {
      minHeight: 44
    }),
    onClick: function onClick() {
      location.reload();
    }
  }, "Retry reading saved data"), !ready && /*#__PURE__*/React.createElement("div", {
    role: "alert",
    style: {
      color: "var(--text-primary)"
    }
  }, "Reload the app before recovering saved data."), ready && r.raw !== null && /*#__PURE__*/React.createElement(Settings, {
    data: data,
    db: db,
    showComp: showComp,
    toggleComp: toggleComp,
    recoveryFile: {
      value: {
        damagedStore: r.raw
      },
      original: true
    }
  }), ready && r.snapshot && /*#__PURE__*/React.createElement(Settings, {
    data: data,
    db: db,
    showComp: showComp,
    toggleComp: toggleComp,
    recoveryFile: {
      value: r.snapshot,
      duplicateIds: r.duplicateIds
    }
  }), ready && r.canReplace && /*#__PURE__*/React.createElement("button", {
    style: S.saveBtn,
    onClick: replace
  }, r.snapshot ? "Use older snapshot" : "Start empty")))));
}
function Nav(_ref2) {
  var view = _ref2.view,
    setView = _ref2.setView;
  var tabs = [{
    id: "dashboard",
    icon: "\u25C9",
    label: "Home"
  }, {
    id: "log",
    icon: "\uFF0B",
    label: "Log"
  }, {
    id: "analytics",
    icon: "\u2191",
    label: "Trends"
  }, {
    id: "compare",
    icon: "\u2194",
    label: "Compare"
  }, {
    id: "history",
    icon: "\u2630",
    label: "History"
  }, {
    id: "settings",
    icon: "\u2699",
    label: "More"
  }];
  return /*#__PURE__*/React.createElement("div", {
    style: S.nav,
    className: "rvu-nav-bar"
  }, tabs.map(function (t) {
    return /*#__PURE__*/React.createElement("button", {
      key: t.id,
      onClick: function onClick() {
        return setView(t.id);
      },
      "aria-label": t.label,
      "aria-current": view === t.id ? "page" : undefined,
      style: _objectSpread(_objectSpread({}, S.navBtn), {}, {
        flex: 1,
        minHeight: 48,
        color: view === t.id ? "var(--accent-sky)" : "var(--text-muted)"
      })
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: t.id === "log" ? 22 : 17,
        transition: "transform 0.15s",
        transform: view === t.id ? "scale(1.15)" : "scale(1)"
      }
    }, t.icon), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 10,
        marginTop: 2,
        letterSpacing: 0.2,
        fontWeight: view === t.id ? 700 : 400
      }
    }, t.label));
  }));
}

// The one show/hide-$ button. showComp lives in App (memory only: every
// launch starts hidden); every view that masks $ renders this near its $.
// Hook-free. Other Babel files use it at render time (app.js runs before
// root.render). JSX: never move it into a plain script.
function CompEye(_ref3) {
  var showComp = _ref3.showComp,
    toggleComp = _ref3.toggleComp,
    style = _ref3.style;
  if (!toggleComp) return null;
  return /*#__PURE__*/React.createElement("button", {
    onClick: toggleComp,
    "aria-label": "Show dollar amounts",
    "aria-pressed": !!showComp,
    title: showComp ? "Hide $" : "Show $",
    style: _objectSpread({
      minHeight: 44,
      minWidth: 44,
      padding: 0,
      background: "none",
      border: "1px solid var(--border-default)",
      borderRadius: 8,
      cursor: "pointer",
      color: showComp ? "var(--accent-green)" : "var(--text-dim)",
      fontSize: 16,
      lineHeight: 1,
      flexShrink: 0
    }, style || {})
  }, showComp ? "\uD83D\uDC41" : "\uD83D\uDC41\u200D\uD83D\uDDE8");
}

// Global error handler - prevents white screen on unhandled errors
window.addEventListener("error", function (e) {
  console.error("RVU Tracker global error:", e.error);
});
window.addEventListener("unhandledrejection", function (e) {
  console.error("RVU Tracker unhandled rejection:", e.reason);
});
var root = ReactDOM.createRoot(document.getElementById("root"));
root.render(React.createElement(ErrorBoundary, {
  name: "RVU Tracker",
  onReset: true
}, React.createElement(App)));
