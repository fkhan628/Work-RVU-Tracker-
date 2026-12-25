"use strict";

function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
// =======================================
// SETTINGS (with wRVU Editor)
// =======================================
Settings.recoveryFiles = true;
function Settings(_ref) {
  var data = _ref.data,
    db = _ref.db,
    cptMap = _ref.cptMap,
    categories = _ref.categories,
    upd = _ref.upd,
    commitRestore = _ref.commitRestore,
    setView = _ref.setView,
    theme = _ref.theme,
    toggleTheme = _ref.toggleTheme,
    showComp = _ref.showComp,
    toggleComp = _ref.toggleComp,
    openAcute = _ref.openAcute,
    openCallPay = _ref.openCallPay,
    showUndo = _ref.showUndo,
    openHistory = _ref.openHistory,
    backupFocus = _ref.backupFocus,
    recoveryFile = _ref.recoveryFile,
    openDirectorships = _ref.openDirectorships;
  var settings = data.settings;
  var _useState = useState(""),
    _useState2 = _slicedToArray(_useState, 2),
    editSearch = _useState2[0],
    setEditSearch = _useState2[1];
  var _useState3 = useState("All"),
    _useState4 = _slicedToArray(_useState3, 2),
    editCat = _useState4[0],
    setEditCat = _useState4[1];
  var _useState5 = useState(false),
    _useState6 = _slicedToArray(_useState5, 2),
    showEditor = _useState6[0],
    setShowEditor = _useState6[1];
  var _useState7 = useState(null),
    _useState8 = _slicedToArray(_useState7, 2),
    rvuDraft = _useState8[0],
    setRvuDraft = _useState8[1]; // wRVU editor: { code, text } of the row being typed in
  var rvuEsc = useRef(false); // Escape pressed: that blur reverts instead of committing
  var _useState9 = useState(false),
    _useState10 = _slicedToArray(_useState9, 2),
    showRestore = _useState10[0],
    setShowRestore = _useState10[1];
  var _useState11 = useState(""),
    _useState12 = _slicedToArray(_useState11, 2),
    restoreText = _useState12[0],
    setRestoreText = _useState12[1];
  var _useState13 = useState(""),
    _useState14 = _slicedToArray(_useState13, 2),
    backupStatus = _useState14[0],
    setBackupStatus = _useState14[1];
  var _useState15 = useState(""),
    _useState16 = _slicedToArray(_useState15, 2),
    backupManual = _useState16[0],
    setBackupManual = _useState16[1]; // encrypted code shown when auto-copy fails
  var _useState17 = useState(false),
    _useState18 = _slicedToArray(_useState17, 2),
    backupWarn = _useState18[0],
    setBackupWarn = _useState18[1]; // status line in amber
  var _useState19 = useState(null),
    _useState20 = _slicedToArray(_useState19, 2),
    backupFile = _useState20[0],
    setBackupFile = _useState20[1]; // encrypted file ready to share (memory only)
  var _useState21 = useState(false),
    _useState22 = _slicedToArray(_useState21, 2),
    fileBusy = _useState22[0],
    setFileBusy = _useState22[1];
  var _useState23 = useState(readBackupStamp),
    _useState24 = _slicedToArray(_useState23, 2),
    backupStamp = _useState24[0],
    setBackupStamp = _useState24[1]; // per-device, NOT the store
  var restoreFileRef = useRef(null);
  var backupCardRef = useRef(null);
  var sharingRef = useRef(false); // one share sheet at a time (iOS InvalidStateError)
  var _useState25 = useState(""),
    _useState26 = _slicedToArray(_useState25, 2),
    shareStatus = _useState26[0],
    setShareStatus = _useState26[1];
  var _useState27 = useState(""),
    _useState28 = _slicedToArray(_useState27, 2),
    newApiKey = _useState28[0],
    setNewApiKey = _useState28[1];
  var _useState29 = useState(false),
    _useState30 = _slicedToArray(_useState29, 2),
    showApiKeyInput = _useState30[0],
    setShowApiKeyInput = _useState30[1];
  var _useState31 = useState(function () {
      try {
        return localStorage.getItem("rvu-pin-hint") || "";
      } catch (e) {
        return "";
      }
    }),
    _useState32 = _slicedToArray(_useState31, 2),
    hintText = _useState32[0],
    setHintText = _useState32[1];
  var _useState33 = useState(false),
    _useState34 = _slicedToArray(_useState33, 2),
    editingHint = _useState34[0],
    setEditingHint = _useState34[1];
  // hintText is the STORED hint (what Forgot PIN shows); the editor types into
  // hintDraft, seeded from it on every open, so Cancel just drops the draft.
  var _useState35 = useState(""),
    _useState36 = _slicedToArray(_useState35, 2),
    hintDraft = _useState36[0],
    setHintDraft = _useState36[1];
  var _useState37 = useState(false),
    _useState38 = _slicedToArray(_useState37, 2),
    bioAvailable = _useState38[0],
    setBioAvailable = _useState38[1];
  var _useState39 = useState(function () {
      try {
        return window.RVU_CRYPTO && window.RVU_CRYPTO.hasBiometrics && window.RVU_CRYPTO.hasBiometrics();
      } catch (e) {
        return false;
      }
    }),
    _useState40 = _slicedToArray(_useState39, 2),
    bioEnabled = _useState40[0],
    setBioEnabled = _useState40[1];
  var _useState41 = useState(""),
    _useState42 = _slicedToArray(_useState41, 2),
    bioStatus = _useState42[0],
    setBioStatus = _useState42[1];
  useEffect(function () {
    try {
      if (window.RVU_CRYPTO && window.RVU_CRYPTO.biometricsAvailable) {
        window.RVU_CRYPTO.biometricsAvailable().then(function (avail) {
          setBioAvailable(avail);
        })["catch"](function () {});
      }
    } catch (e) {}
  }, []);
  // An automatic copy can finish while More is open: show its date.
  useEffect(function () {
    var again = function again() {
      setBackupStamp(readBackupStamp());
    };
    window.addEventListener("rvu-auto-backup", again);
    return function () {
      window.removeEventListener("rvu-auto-backup", again);
    };
  }, []);
  // Retire pending jobs and ready files before a changed store paints.
  var fileGeneration = useRef(0);
  var resetBackupFile = function resetBackupFile() {
    fileGeneration.current++;
    if (fileBusy || backupFile) {
      setBackupFile(null);
      setFileBusy(false);
      setBackupStatus("Data changed. Make a new backup file.");
      setBackupWarn(true);
    }
    return function () {
      fileGeneration.current++;
    };
  };
  React.useLayoutEffect(resetBackupFile, [data]);
  // Home's nudge opens More here, scrolled to Backup & Restore (one-shot ref;
  // the timeout lands after App's scroll-to-top on a view change).
  useEffect(function () {
    if (!backupFocus || !backupFocus.current) return;
    backupFocus.current = false;
    var t = setTimeout(function () {
      var el = backupCardRef.current,
        c = el && el.closest ? el.closest(".rvu-content") : null;
      if (c) c.scrollTop = c.scrollTop + (el.getBoundingClientRect().top - c.getBoundingClientRect().top) - 8;
    }, 80);
    return function () {
      clearTimeout(t);
    };
  }, []);

  // (Removed: legacy plaintext auto-backup. It wrote an UNENCRYPTED copy of all
  // entries incl. patient initials/notes to localStorage ("rvu-backup") and was
  // never read anywhere. The encrypted clipboard backup below is the real one.)

  // THE backup code. The clipboard copy and the file share this builder, so a
  // file's text pastes into Restore (and into an older build) unchanged.
  var buildBackupCode = function buildBackupCode(pin) {
    return window.RVU_CRYPTO.encrypt(pin, JSON.stringify(recoveryFile ? recoveryFile.value : data)).then(function (enc) {
      return btoa(unescape(encodeURIComponent(JSON.stringify({
        encrypted: true,
        v: 1,
        payload: enc
      }))));
    });
  };
  var copyBackup = function copyBackup() {
    setBackupWarn(false);
    setBackupFile(null);
    var pin = window.RVU_CRYPTO.getPin();
    if (!pin) {
      setBackupStatus("PIN session expired. Lock and unlock first.");
      setBackupWarn(true);
      return;
    }
    try {
      setBackupStatus("Encrypting backup...");
      buildBackupCode(pin).then(function (encoded) {
        var copyFallback = function copyFallback() {
          var ta = document.createElement("textarea");
          ta.value = encoded;
          ta.style.cssText = "position:fixed;left:-9999px;top:0;";
          document.body.appendChild(ta);
          ta.focus();
          ta.select();
          // Only claim success when the copy really happened; otherwise
          // show the code in a selectable box (a backup that silently never
          // reached the clipboard is a backup the user does not have).
          var ok = false;
          try {
            ok = document.execCommand("copy");
          } catch (e) {
            ok = false;
          }
          document.body.removeChild(ta);
          if (ok) {
            setBackupManual("");
            setBackupStamp(markBackupSaved("copy", todayLocal()));
            setBackupStatus("Encrypted backup copied! (" + data.entries.length + " procedures, " + (encoded.length / 1024).toFixed(0) + " KB)");
            setTimeout(function () {
              setBackupStatus("");
            }, 4000);
          } else {
            setBackupManual(encoded);
            setBackupStatus("Couldn't copy automatically - select the backup code below and copy it.");
          }
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(encoded).then(function () {
            setBackupManual("");
            setBackupStamp(markBackupSaved("copy", todayLocal()));
            setBackupStatus("Encrypted backup copied! (" + data.entries.length + " procedures, " + (encoded.length / 1024).toFixed(0) + " KB)");
            setTimeout(function () {
              setBackupStatus("");
            }, 4000);
          })["catch"](function () {
            copyFallback();
          });
        } else {
          copyFallback();
        }
      })["catch"](function (e) {
        setBackupStatus("Encryption error: " + e.message);
        setBackupWarn(true);
      });
    } catch (e) {
      setBackupStatus("Error creating backup: " + e.message);
      setBackupWarn(true);
    }
  };

  // Backup FILE: same code as the clipboard backup, shared as a .txt file.
  var canShareFile = function canShareFile(f) {
    try {
      return !!(f && navigator.share && navigator.canShare && navigator.canShare({
        files: [f]
      }));
    } catch (e) {
      return false;
    }
  };
  var finePointer = function finePointer() {
    try {
      return !!(window.matchMedia && window.matchMedia("(pointer: fine)").matches);
    } catch (e) {
      return false;
    }
  };
  var saveBackupFile = function saveBackupFile() {
    if (fileBusy) return;
    var pin = window.RVU_CRYPTO.getPin();
    setBackupManual("");
    setBackupFile(null);
    setBackupStatus("");
    setBackupWarn(false);
    if (!pin) {
      setBackupStatus("PIN session expired. Lock and unlock first.");
      setBackupWarn(true);
      return;
    }
    var count = data.entries.length,
      shifts = (data.payShifts || []).length;
    var job = ++fileGeneration.current;
    setFileBusy(true);
    Promise.resolve().then(function () {
      return buildBackupCode(pin);
    }).then(function (encoded) {
      if (job !== fileGeneration.current) return;
      var name = recoveryFile ? (recoveryFile.original ? "rvu-damaged-" : "rvu-snapshot-") + todayLocal() + ".txt" : backupFileName(todayLocal()),
        file = null;
      try {
        file = new File([encoded], name, {
          type: "text/plain"
        });
      } catch (e) {
        file = null;
      }
      setFileBusy(false);
      setBackupFile({
        text: encoded,
        name: name,
        file: file,
        kb: Math.max(1, Math.round(encoded.length / 1024)),
        count: count,
        shifts: shifts,
        shareFailed: false
      });
    })["catch"](function (e) {
      if (job !== fileGeneration.current) return;
      setFileBusy(false);
      setBackupStatus("Encryption error: " + (e && e.message ? e.message : "unknown"));
      setBackupWarn(true);
    });
  };
  // TWO taps on purpose: iOS opens the share sheet only inside a user gesture,
  // and the async encrypt can use that gesture up. So navigator.share runs
  // directly from this tap - never after the encrypt.
  var shareBackupFile = function shareBackupFile() {
    var bf = backupFile;
    if (!bf || sharingRef.current || !canShareFile(bf.file)) return;
    sharingRef.current = true;
    var failed = function failed(e) {
      sharingRef.current = false;
      setBackupFile(function (cur) {
        return cur === bf ? _objectSpread(_objectSpread({}, bf), {}, {
          shareFailed: true
        }) : cur;
      });
      setBackupStatus("Couldn't open the share sheet" + (e && e.name ? " (" + e.name + ")" : "") + (recoveryFile ? ". Use Download File instead." : ". Use Copy Encrypted Backup instead."));
      setBackupWarn(true);
    };
    try {
      navigator.share({
        files: [bf.file]
      }).then(function () {
        // files only: on iOS, adding text makes a second item
        sharingRef.current = false;
        if (!recoveryFile) setBackupStamp(markBackupSaved("file", todayLocal()));
        setBackupFile(null);
        setBackupWarn(false);
        setBackupStatus(recoveryFile ? "Recovery file saved." : "Backup file saved (" + bf.count + " procedures).");
        setTimeout(function () {
          setBackupStatus("");
        }, 5000);
      })["catch"](function (e) {
        if (e && e.name === "AbortError") {
          sharingRef.current = false;
          return;
        }
        failed(e);
      }); // sheet closed: the panel stays
    } catch (e) {
      failed(e);
    }
  };
  var downloadBackupFile = function downloadBackupFile() {
    var bf = backupFile;
    if (!bf) return;
    try {
      downloadBlob(new Blob([bf.text], {
        type: "text/plain"
      }), bf.name);
      if (!recoveryFile) {
        setBackupFile(_objectSpread(_objectSpread({}, bf), {}, {
          started: true
        }));
        setBackupStatus("");
        setBackupWarn(false);
        return;
      }
      setBackupFile(null);
      setBackupWarn(false);
      setBackupStatus("Recovery file downloaded.");
      setTimeout(function () {
        setBackupStatus("");
      }, 5000);
    } catch (e) {
      setBackupStatus(recoveryFile ? "Download failed. Retry or use Save / Share File if available." : "Download failed. Use Copy Encrypted Backup instead.");
      setBackupWarn(true);
    }
  };
  var confirmBackupFile = function confirmBackupFile() {
    var bf = backupFile;
    if (!bf || !bf.started || recoveryFile) return;
    setBackupStamp(markBackupSaved("file", todayLocal()));
    setBackupFile(null);
    setBackupWarn(false);
    setBackupStatus("Backup file saved (" + bf.count + " procedures).");
    setTimeout(function () {
      setBackupStatus("");
    }, 5000);
  };
  var _useState43 = useState(""),
    _useState44 = _slicedToArray(_useState43, 2),
    manualLink = _useState44[0],
    setManualLink = _useState44[1];
  var doShare = function doShare() {
    setManualLink("");
    setShareStatus("");
    var url = "https://fkhan628.github.io/Work-RVU-Tracker-/";
    var shareData = {
      title: "RVU Tracker",
      text: "RVU Tracker - surgical wRVU and CPT tracker (PWA)",
      url: url
    };
    var copyFallback = function copyFallback() {
      var ta,
        copied = false;
      try {
        ta = document.createElement("textarea");
        ta.value = url;
        ta.style.cssText = "position:fixed;left:-9999px;top:0;";
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        copied = document.execCommand("copy");
      } catch (e) {
        copied = false;
      } finally {
        if (ta && ta.parentNode) ta.parentNode.removeChild(ta);
      }
      if (!copied) {
        setManualLink(url);
        return;
      }
      setShareStatus("Link copied to clipboard!");
      setTimeout(function () {
        setShareStatus("");
      }, 3000);
    };
    try {
      if (navigator.share) {
        navigator.share(shareData).then(function () {
          setShareStatus("Shared!");
          setTimeout(function () {
            setShareStatus("");
          }, 2500);
        })["catch"](function (e) {
          // User cancelled share sheet - no status update needed
          if (e && e.name !== "AbortError") {
            if (navigator.clipboard && navigator.clipboard.writeText) {
              navigator.clipboard.writeText(url).then(function () {
                setShareStatus("Link copied to clipboard!");
                setTimeout(function () {
                  setShareStatus("");
                }, 3000);
              })["catch"](copyFallback);
            } else {
              copyFallback();
            }
          }
        });
      } else if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(function () {
          setShareStatus("Link copied to clipboard!");
          setTimeout(function () {
            setShareStatus("");
          }, 3000);
        })["catch"](copyFallback);
      } else {
        copyFallback();
      }
    } catch (e) {
      copyFallback();
    }
  };

  // ONE restore path: a pasted code and a chosen file both land here, then
  // finishRestore (whose state object check.js 5c parses - keep it as is).
  // label (a file name, which carries the backup date) goes in the confirm.
  var restoreFromText = function restoreFromText(raw, src, label) {
    var text = String(raw || "").replace(/^\uFEFF/, "").trim();
    var notBackup = src === "file" ? "That file isn't an RVU Tracker backup." : "Invalid backup code.";
    if (!text) {
      if (src === "file") alert(notBackup);
      return;
    }
    var pin = window.RVU_CRYPTO.getPin();
    if (!pin) {
      alert("PIN session expired. Lock and unlock first.");
      return;
    }
    try {
      var decoded;
      try {
        decoded = decodeURIComponent(escape(atob(text)));
      } catch (e) {
        decoded = text;
      }
      var parsed;
      try {
        parsed = JSON.parse(decoded);
      } catch (e) {
        alert(notBackup + " " + e.message);
        return;
      }
      if (parsed && parsed.encrypted && parsed.payload) {
        setBackupStatus("Decrypting backup...");
        window.RVU_CRYPTO.decrypt(pin, parsed.payload).then(function (plaintext) {
          setBackupStatus("");
          finishRestore(JSON.parse(plaintext), label);
        }, function (e) {
          setBackupStatus("");
          if (e && e.message === "Invalid encrypted data") {
            alert("This backup is damaged and can't be opened.");
            return;
          }
          // A new phone usually has a different PIN than the one the backup
          // was made with: ask once instead of dead-ending.
          var other = prompt("This backup did not open with this phone's PIN. If it was made with a different PIN, enter that PIN:");
          if (other === null || !String(other).trim()) return;
          setBackupStatus("Decrypting backup...");
          return window.RVU_CRYPTO.decrypt(String(other).trim(), parsed.payload).then(function (pt) {
            setBackupStatus("");
            finishRestore(JSON.parse(pt), label);
          }, function () {
            setBackupStatus("");
            alert("Decryption failed with that PIN too. Check the PIN - or the backup may be damaged.");
          });
        })["catch"](function (e) {
          setBackupStatus("");
          alert("Could not restore: " + (e && e.message ? e.message : "unreadable backup"));
        });
      } else if (parsed && parsed.entries) {
        finishRestore(parsed, label); // also accepts the plain JSON export, as paste always has
      } else {
        alert(src === "file" ? notBackup : "Invalid backup: no procedure entries found.");
      }
    } catch (e) {
      alert("Could not restore: " + notBackup + " " + e.message);
    }
  };
  var doRestore = function doRestore() {
    restoreFromText(restoreText, "code");
  };
  var restoreFromFile = function restoreFromFile(f) {
    if (!f) return;
    if (f.size > 25 * 1024 * 1024) {
      alert("That file is too large to be an RVU Tracker backup.");
      return;
    }
    var r = new FileReader();
    r.onload = function (ev) {
      restoreFromText(ev && ev.target ? ev.target.result : "", "file", f.name);
    };
    r.onerror = function () {
      alert("Couldn't read that file. You can also open it, copy its text and paste it below.");
    };
    r.readAsText(f);
  };
  var finishRestore = function finishRestore(restored, label) {
    if (typeof commitRestore !== "function" || typeof writeStore !== "function" || typeof showRepairNotice !== "function" || typeof backupProblem !== "function") {
      alert("Reload the app before restoring a backup.");
      return;
    }
    if (!restored || !Array.isArray(restored.entries)) {
      alert("Invalid backup: no procedure entries found.");
      return;
    }
    // File and paste each supply a fresh JSON.parse result. Stage all
    // repairs here so the question describes exactly what would be saved.
    var fixed = repairData(restored, true);
    var problem = backupProblem(restored, true);
    if (problem) {
      alert("Invalid backup: " + problem + ". Nothing was restored.");
      return;
    }
    // Call-pay counts too: a backup without call-pay data REPLACES the
    // phone's sites/shifts with nothing, so say so before confirming.
    var cnt = function cnt(v) {
      return Array.isArray(v) ? v.length : 0;
    };
    var plural = function plural(n, w) {
      return n + " " + w + (n === 1 ? "" : "s");
    };
    var bShifts = cnt(restored.payShifts),
      bSites = cnt(restored.paySites);
    var pShifts = cnt(data.payShifts),
      pSites = cnt(data.paySites);
    // Directorship hours count too (on both sides, when either has any).
    var bDir = cnt(restored.dirEntries),
      pDir = dirEntriesOf(data).length,
      showDir = bDir > 0 || pDir > 0;
    var dirN = function dirN(n) {
      return n + " directorship " + (n === 1 ? "entry" : "entries");
    };
    var msg = (label ? "From " + label + ": " : "") + "Restore " + restored.entries.length + " procedures and " + plural(bShifts, "call-pay shift") + (showDir ? " and " + dirN(bDir) : "") + "? This will replace your current data (" + data.entries.length + " procedures, " + plural(pShifts, "call-pay shift") + (showDir ? ", " + dirN(pDir) : "") + ").";
    if (bShifts === 0 && bSites === 0 && (pShifts > 0 || pSites > 0)) msg += " WARNING: this backup has no call-pay data - the " + plural(pSites, "site") + " and " + plural(pShifts, "shift") + " on this phone will be removed. Add your sites again in Call Pay before logging call cases.";
    msg += dirRestoreNote(restored, data);
    if (fixed.loss) msg += "\n\nIn the backup: " + fixed.loss;
    if (confirm(msg)) {
      var next = {
        entries: restored.entries || [],
        settings: _objectSpread(_objectSpread({}, defSettings()), restored.settings || {}),
        rvuOverrides: restored.rvuOverrides || {},
        favorites: restored.favorites || [],
        institutionData: restored.institutionData || [],
        acuteRoster: restored.acuteRoster || [],
        acuteMe: restored.acuteMe || "",
        acuteMonths: restored.acuteMonths || {},
        templates: restored.templates || [],
        paySites: restored.paySites || [],
        payShifts: restored.payShifts || [],
        directorships: restored.directorships,
        dirEntries: restored.dirEntries || [],
        dirHandoff: restored.dirHandoff || {},
        dirSignatureEnc: restored.dirSignatureEnc || null,
        dataVersion: restored.dataVersion || DATA_VERSION
      };
      commitRestore(next, function (error) {
        if (error) {
          alert(error);
          return;
        }
        // A successful replacement also invalidates a draft for a month
        // absent from both stores. Failed or cancelled restores keep it.
        var closed = expandedMonth ? "\nMonthly Acute Care closed without saving the old draft. Tap a month to reopen it." : "";
        closeAcuteEditor();
        if (showUndo) showUndo(null);
        showRepairNotice(fixed);
        setShowRestore(false);
        setRestoreText("");
        setBackupStatus("");
        alert("Restored " + restored.entries.length + " procedures and " + plural(cnt(restored.payShifts), "call-pay shift") + " successfully!" + closed);
      });
    }
  };
  var set = function set(k, v) {
    return upd(function (prev) {
      return _objectSpread(_objectSpread({}, prev), {}, {
        settings: _objectSpread(_objectSpread({}, prev.settings), {}, _defineProperty({}, k, v))
      });
    });
  };
  // Acute-care cards: hidden on a store with no acute data; this button shows
  // them for the visit, and a partner or month then keeps them on.
  var _useState45 = useState(false),
    _useState46 = _slicedToArray(_useState45, 2),
    acuteReveal = _useState46[0],
    setAcuteReveal = _useState46[1];
  var showAcute = acuteInUse(data) || acuteReveal;
  // The Reconciliation goal box stays for the visit once shown, so clearing it
  // to retype a goal never removes it under the keystroke.
  var reconSeen = useRef(false);
  if (reconInUse(data)) reconSeen.current = true;

  // Single key-clearing path, reused by the Settings card's Remove button and the
  // stranded-key affordance shown when scanning is disabled. Do not duplicate.
  var removeApiKey = function removeApiKey() {
    upd(function (prev) {
      var s = _objectSpread({}, prev.settings);
      delete s.encryptedApiKey;
      delete s.apiKey;
      delete s.apiKeyLast4;
      return _objectSpread(_objectSpread({}, prev), {}, {
        settings: s
      });
    });
  };

  // Numeric settings inputs: keep the raw text in LOCAL state while typing and
  // commit only parseFloat-valid numbers to settings. Strings in the store used
  // to trip validateData and silently roll data back on the next launch.
  var _useState47 = useState(function () {
      return settings.ratePerRVU === 0 ? "" : String(settings.ratePerRVU);
    }),
    _useState48 = _slicedToArray(_useState47, 2),
    rateText = _useState48[0],
    setRateText = _useState48[1];
  var _useState49 = useState(function () {
      return settings.annualGoal === 0 ? "" : String(settings.annualGoal);
    }),
    _useState50 = _slicedToArray(_useState49, 2),
    goalText = _useState50[0],
    setGoalText = _useState50[1];
  useEffect(function () {
    if (parseFloat(rateText || "0") !== settings.ratePerRVU) setRateText(settings.ratePerRVU === 0 ? "" : String(settings.ratePerRVU));
  }, [settings.ratePerRVU]);
  useEffect(function () {
    if (parseFloat(goalText || "0") !== settings.annualGoal) setGoalText(settings.annualGoal === 0 ? "" : String(settings.annualGoal));
  }, [settings.annualGoal]);
  var _useState51 = useState(function () {
      return !settings.reconGoal ? "" : String(settings.reconGoal);
    }),
    _useState52 = _slicedToArray(_useState51, 2),
    reconGoalText = _useState52[0],
    setReconGoalText = _useState52[1];
  useEffect(function () {
    if (parseFloat(reconGoalText || "0") !== (settings.reconGoal || 0)) setReconGoalText(!settings.reconGoal ? "" : String(settings.reconGoal));
  }, [settings.reconGoal]);

  // --- Monthly Reconciliation entry state ---
  // expandedMonth: which "YYYY-MM" row is open. Drafts hold raw text while
  // typing (parseFloat committed on Save - Batch 1 discipline; strings never
  // hit the store).
  var _useState53 = useState(null),
    _useState54 = _slicedToArray(_useState53, 2),
    monthSource = _useState54[0],
    setMonthSource = _useState54[1];
  var expandedMonth = monthSource && monthSource.key;
  var RECON_MONTH_NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  // The current year window (Home's 'Current'): Year Start's latest
  // anniversary on or before today - shown under the Year Start input, never
  // stored (the input keeps showing the STORED date).
  var acuteToday = todayLocal();
  var curYS = currentYearStartYMD(settings.yearStart, acuteToday);
  var curFY = fiscalYearBoundsYMD(curYS);
  // Monthly Acute Care rows: the current window's 12 months, plus the 3
  // before it early in the window, plus 12 per "Show the 12 months before
  // ..." tap (per visit to Settings - resets when Settings is left; Year
  // Start is never touched; utils.js acuteEntryMonths).
  var _useState55 = useState(0),
    _useState56 = _slicedToArray(_useState55, 2),
    acuteEarlier = _useState56[0],
    setAcuteEarlier = _useState56[1];
  var reconYearMonths = useMemo(function () {
    return acuteEntryMonths(curYS, acuteToday, acuteEarlier);
  }, [curYS, acuteToday.slice(0, 7), acuteEarlier]);
  var reconMonthLabel = function reconMonthLabel(mk) {
    return RECON_MONTH_NAMES[parseInt(mk.slice(5, 7), 10) - 1] + " " + mk.slice(0, 4);
  };

  // --- Acute care group state ---
  var acuteRoster = data.acuteRoster || [];
  var acuteMonths = data.acuteMonths || {};
  var _useState57 = useState(""),
    _useState58 = _slicedToArray(_useState57, 2),
    newPartner = _useState58[0],
    setNewPartner = _useState58[1];
  var _useState59 = useState(null),
    _useState60 = _slicedToArray(_useState59, 2),
    renaming = _useState60[0],
    setRenaming = _useState60[1];
  var _useState61 = useState(""),
    _useState62 = _slicedToArray(_useState61, 2),
    renameDraft = _useState62[0],
    setRenameDraft = _useState62[1];
  // Procedure template management (create lives in Log, where a selection exists)
  var _useState63 = useState(null),
    _useState64 = _slicedToArray(_useState63, 2),
    tplRenaming = _useState64[0],
    setTplRenaming = _useState64[1];
  var _useState65 = useState(""),
    _useState66 = _slicedToArray(_useState65, 2),
    tplRenameDraft = _useState66[0],
    setTplRenameDraft = _useState66[1];
  var moveTemplate = function moveTemplate(id, dir) {
    upd(function (prev) {
      var l = (prev.templates || []).slice();
      var i = -1;
      l.forEach(function (t, ix) {
        if (t.id === id) i = ix;
      });
      var j = i + dir;
      if (i < 0 || j < 0 || j >= l.length) return prev;
      var tmp = l[i];
      l[i] = l[j];
      l[j] = tmp;
      return _objectSpread(_objectSpread({}, prev), {}, {
        templates: l
      });
    });
  };
  var renameTemplate = function renameTemplate(id) {
    var n = tplRenameDraft.trim();
    if (!n) {
      setTplRenaming(null);
      setTplRenameDraft("");
      return;
    }
    upd(function (prev) {
      return _objectSpread(_objectSpread({}, prev), {}, {
        templates: (prev.templates || []).map(function (t) {
          return t.id === id ? _objectSpread(_objectSpread({}, t), {}, {
            name: n
          }) : t;
        })
      });
    });
    setTplRenaming(null);
    setTplRenameDraft("");
  };
  var deleteTemplate = function deleteTemplate(t) {
    if (!confirm('Delete template "' + t.name + '"? This does not affect any logged procedures.')) return;
    upd(function (prev) {
      return _objectSpread(_objectSpread({}, prev), {}, {
        templates: (prev.templates || []).filter(function (x) {
          return x.id !== t.id;
        })
      });
    });
  };
  var _useState67 = useState(false),
    _useState68 = _slicedToArray(_useState67, 2),
    showAcuteImport = _useState68[0],
    setShowAcuteImport = _useState68[1];
  var _useState69 = useState(""),
    _useState70 = _slicedToArray(_useState69, 2),
    acuteImportText = _useState70[0],
    setAcuteImportText = _useState70[1];
  var _useState71 = useState(""),
    _useState72 = _slicedToArray(_useState71, 2),
    acuteImportStatus = _useState72[0],
    setAcuteImportStatus = _useState72[1];
  var _useState73 = useState(""),
    _useState74 = _slicedToArray(_useState73, 2),
    poolDraft = _useState74[0],
    setPoolDraft = _useState74[1];
  var _useState75 = useState({}),
    _useState76 = _slicedToArray(_useState75, 2),
    shiftsDraft = _useState76[0],
    setShiftsDraft = _useState76[1];
  var _useState77 = useState(null),
    _useState78 = _slicedToArray(_useState77, 2),
    showSplitFor = _useState78[0],
    setShowSplitFor = _useState78[1];
  var closeAcuteEditor = function closeAcuteEditor() {
    setMonthSource(null);
    setPoolDraft("");
    setShiftsDraft({});
    setShowSplitFor(null);
  };
  // The editor belongs to the exact row it opened. Another month's
  // import preserves that row. Never save a typed name that has disappeared
  // from the grid (for example a renamed partner on a new month).
  var monthCurrent = function monthCurrent(store) {
    if (!monthSource || (store.acuteMonths || {})[monthSource.key] !== monthSource.entry) return false;
    var old = monthSource.entry && monthSource.entry.shifts || {};
    return Object.keys(shiftsDraft).every(function (name) {
      return !String(shiftsDraft[name]).trim() || (store.acuteRoster || []).indexOf(name) !== -1 || Object.prototype.hasOwnProperty.call(old, name);
    });
  };
  var checkAcuteEditor = function checkAcuteEditor() {
    if (!expandedMonth || monthCurrent(data)) return;
    closeAcuteEditor();
    alert(reconMonthLabel(expandedMonth) + " changed. The old draft closed without saving. Tap the month to reopen it.");
  };
  useEffect(checkAcuteEditor, [monthSource, data.acuteMonths, data.acuteRoster]);
  var _useState79 = useState(""),
    _useState80 = _slicedToArray(_useState79, 2),
    copyStatus = _useState80[0],
    setCopyStatus = _useState80[1];
  var addPartner = function addPartner() {
    var n = newPartner.trim();
    if (!n) return;
    upd(function (prev) {
      var r = (prev.acuteRoster || []).slice();
      if (r.indexOf(n) !== -1) return prev;
      r.push(n);
      return _objectSpread(_objectSpread({}, prev), {}, {
        acuteRoster: r
      });
    });
    setNewPartner("");
  };
  var renamePartner = function renamePartner(oldName) {
    var n = renameDraft.trim();
    if (!n || n === oldName) {
      setRenaming(null);
      setRenameDraft("");
      return;
    }
    // Removal keeps historical keys. Even a zero belongs to that partner.
    var conflicts = function conflicts(months) {
      return Object.keys(months).filter(function (mk) {
        var sh = (months[mk] || {}).shifts || {};
        return Object.prototype.hasOwnProperty.call(sh, oldName) && Object.prototype.hasOwnProperty.call(sh, n);
      });
    };
    var overlap = conflicts(acuteMonths);
    if (overlap.length) {
      alert("Cannot rename " + oldName + " to " + n + ". Both names have entries in " + overlap.sort().join(", ") + ". Nothing changed. Choose a different name.");
      return;
    }
    upd(function (prev) {
      var r = (prev.acuteRoster || []).slice();
      if (r.indexOf(n) !== -1) return prev; // collision with existing name: no-op
      var i = r.indexOf(oldName);
      if (i === -1) return prev;
      if (prev.acuteMonths !== acuteMonths && conflicts(prev.acuteMonths || {}).length) return prev;
      r[i] = n;
      // Migrate the name key inside every month so history follows the rename.
      var am = _objectSpread({}, prev.acuteMonths || {});
      Object.keys(am).forEach(function (mk) {
        var m = am[mk];
        if (!m || !Object.prototype.hasOwnProperty.call(m.shifts || {}, oldName)) return;
        var sh = _objectSpread(_objectSpread({}, m.shifts), {}, _defineProperty({}, n, m.shifts[oldName]));
        delete sh[oldName];
        am[mk] = _objectSpread(_objectSpread({}, m), {}, {
          shifts: sh
        });
      });
      return _objectSpread(_objectSpread({}, prev), {}, {
        acuteRoster: r,
        acuteMonths: am,
        acuteMe: prev.acuteMe === oldName ? n : prev.acuteMe
      });
    });
    setRenaming(null);
    setRenameDraft("");
  };
  var removePartner = function removePartner(name) {
    var monthsWith = Object.keys(acuteMonths).filter(function (mk) {
      var s = (acuteMonths[mk] || {}).shifts || {};
      return Object.prototype.hasOwnProperty.call(s, name);
    }).length;
    var warn = "Remove " + name + " from the roster?";
    if ((data.acuteMe || "") === name) warn += " NOTE: this partner is marked as YOU - your acute share lines will stop showing until you mark a new Me.";
    if (monthsWith > 0) warn += " " + monthsWith + " historical month(s) keep their entries; the name only stops appearing for new months.";
    if (!confirm(warn)) return;
    upd(function (prev) {
      return _objectSpread(_objectSpread({}, prev), {}, {
        acuteRoster: (prev.acuteRoster || []).filter(function (x) {
          return x !== name;
        })
      });
    });
  };
  var setAcuteMe = function setAcuteMe(name) {
    upd(function (prev) {
      return _objectSpread(_objectSpread({}, prev), {}, {
        acuteMe: name
      });
    });
  };

  // All-or-nothing JSON import: numeric-coerce everything into a clean copy
  // first; if ANY month is malformed, import NOTHING and name the bad month.
  var doAcuteImport = function doAcuteImport() {
    var txt = acuteImportText.trim();
    if (!txt) return;
    var parsed;
    try {
      parsed = JSON.parse(txt);
    } catch (e) {
      setAcuteImportStatus("Import failed: not valid JSON. Nothing was imported.");
      return;
    }
    if (!parsed || _typeof(parsed) !== "object" || Array.isArray(parsed) || !parsed.acuteMonths || _typeof(parsed.acuteMonths) !== "object" || Array.isArray(parsed.acuteMonths)) {
      setAcuteImportStatus("Import failed: missing acuteMonths object. Nothing was imported.");
      return;
    }
    var quantity = function quantity(v) {
      if (typeof v === "string" && /^(?:\d+(?:\.\d+)?|\.\d+)$/.test(v.trim())) v = Number(v);
      return Number.isFinite(v) && v >= 0 ? v : null;
    };
    var cleanMonths = {};
    var namesSeen = Object.create(null);
    var monthKeys = Object.keys(parsed.acuteMonths);
    for (var i = 0; i < monthKeys.length; i++) {
      var mk = monthKeys[i];
      if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(mk)) {
        setAcuteImportStatus("Import failed: bad month key \"" + mk + "\" (expected YYYY-MM). Nothing was imported.");
        return;
      }
      var m = parsed.acuteMonths[mk];
      if (!m || _typeof(m) !== "object" || Array.isArray(m)) {
        setAcuteImportStatus("Import failed: month " + mk + " is not an object. Nothing was imported.");
        return;
      }
      var pool = quantity(m.pool);
      if (pool === null) {
        setAcuteImportStatus("Import failed: month " + mk + " needs a nonnegative pool without commas. Nothing was imported.");
        return;
      }
      if (!m.shifts || _typeof(m.shifts) !== "object" || Array.isArray(m.shifts)) {
        setAcuteImportStatus("Import failed: month " + mk + " needs a shifts object. Nothing was imported.");
        return;
      }
      var shifts = {};
      var sk = Object.keys(m.shifts);
      for (var j = 0; j < sk.length; j++) {
        var nm = String(sk[j]).trim();
        if (!nm) {
          setAcuteImportStatus("Import failed: month " + mk + " has an empty partner name. Nothing was imported.");
          return;
        }
        if (nm === "__proto__" || Object.prototype.hasOwnProperty.call(shifts, nm)) {
          setAcuteImportStatus("Import failed: check partner name " + nm + " in " + mk + ". Use unique names. Nothing was imported.");
          return;
        }
        var sv = quantity(m.shifts[sk[j]]);
        if (sv === null) {
          setAcuteImportStatus("Import failed: month " + mk + " has an unreadable shift count for " + nm + ". Nothing was imported.");
          return;
        }
        shifts[nm] = sv;
        namesSeen[nm] = true;
      }
      cleanMonths[mk] = {
        pool: pool,
        shifts: shifts
      };
    }
    var pastedRoster = Array.isArray(parsed.acuteRoster) ? parsed.acuteRoster.map(function (x) {
      return String(x).trim();
    }).filter(function (x) {
      return x;
    }) : [];
    var pastedMe = typeof parsed.acuteMe === "string" && parsed.acuteMe.trim() ? parsed.acuteMe.trim() : null;
    upd(function (prev) {
      var roster = (prev.acuteRoster || []).slice();
      pastedRoster.forEach(function (n) {
        if (roster.indexOf(n) === -1) roster.push(n);
      });
      Object.keys(namesSeen).forEach(function (n) {
        if (roster.indexOf(n) === -1) roster.push(n);
      });
      var am = _objectSpread({}, prev.acuteMonths || {});
      Object.keys(cleanMonths).forEach(function (k) {
        am[k] = cleanMonths[k];
      });
      return _objectSpread(_objectSpread({}, prev), {}, {
        acuteRoster: roster,
        acuteMonths: am,
        acuteMe: pastedMe !== null ? pastedMe : prev.acuteMe || ""
      });
    });
    setAcuteImportStatus("Imported " + monthKeys.length + " month" + (monthKeys.length === 1 ? "" : "s") + ", " + Object.keys(namesSeen).length + " partner" + (Object.keys(namesSeen).length === 1 ? "" : "s") + ".");
    setAcuteImportText("");
  };

  // Clipboard with the mandated hidden-textarea fallback.
  var copyText = function copyText(text, doneMsg) {
    var fallback = function fallback() {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.style.cssText = "position:fixed;left:-9999px;top:0;";
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      try {
        document.execCommand("copy");
      } catch (e) {}
      document.body.removeChild(ta);
      setCopyStatus(doneMsg);
      setTimeout(function () {
        setCopyStatus("");
      }, 3000);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        setCopyStatus(doneMsg);
        setTimeout(function () {
          setCopyStatus("");
        }, 3000);
      })["catch"](fallback);
    } else {
      fallback();
    }
  };
  var copyAcuteTable = function copyAcuteTable(mk) {
    var m = acuteMonths[mk];
    if (!m) return;
    var sp = computeAcuteSplit(m);
    var lines = ["Acute care split - " + reconMonthLabel(mk)];
    if (sp.empty) {
      lines.push("Pool: " + round2(sp.pool).toFixed(2) + " | no shifts entered");
    } else {
      lines.push("Pool: " + round2(sp.pool).toFixed(2) + " | Units: " + (sp.units % 1 === 0 ? String(sp.units) : round2(sp.units).toFixed(2)) + " | Value/unit: " + round2(sp.valuePerUnit).toFixed(2));
      Object.keys(m.shifts).forEach(function (n) {
        lines.push(n + ": " + m.shifts[n] + " shift" + (m.shifts[n] === 1 ? "" : "s") + " = " + round2(sp.shares[n]).toFixed(2));
      });
    }
    copyText(lines.join("\n"), "Split table copied!");
  };
  // Save commits the month's acute entry (pool + shifts). Institution totals
  // are read-only here - they live in Compare.
  var saveAcuteMonth = function saveAcuteMonth() {
    var key = expandedMonth;
    if (!key || !monthCurrent(data)) return;
    var pd = poolDraft.trim();
    var shiftEntries = {};
    var anyShift = false;
    Object.keys(shiftsDraft).forEach(function (nm) {
      var st = String(shiftsDraft[nm]).trim();
      if (st === "") return; // blank = not entered (never zero)
      var sv = parseFloat(st);
      if (isNaN(sv) || sv < 0) return;
      shiftEntries[nm] = sv;
      anyShift = true;
    });
    upd(function (prev) {
      if (!monthCurrent(prev)) return prev;
      var am = _objectSpread({}, prev.acuteMonths || {});
      if (pd === "" && !anyShift) {
        delete am[key];
      } else {
        var pv = pd === "" ? 0 : parseFloat(pd);
        if (isNaN(pv) || pv < 0) pv = 0;
        am[key] = {
          pool: pv,
          shifts: shiftEntries
        };
      }
      return _objectSpread(_objectSpread({}, prev), {}, {
        acuteMonths: am
      });
    });
    closeAcuteEditor();
  };
  var clearAcuteMonth = function clearAcuteMonth() {
    var key = expandedMonth;
    if (!key || !monthCurrent(data)) return;
    upd(function (prev) {
      if (!monthCurrent(prev)) return prev;
      var am = _objectSpread({}, prev.acuteMonths || {});
      delete am[key];
      return _objectSpread(_objectSpread({}, prev), {}, {
        acuteMonths: am
      });
    });
    closeAcuteEditor();
  };
  var invalidAmount = function invalidAmount(s) {
    return s !== "" && payAmountText(s) === null;
  };
  var amountHint = function amountHint(s) {
    return invalidAmount(s) ? /*#__PURE__*/React.createElement("div", {
      role: "status",
      style: {
        color: "var(--accent-red-soft)",
        fontSize: 13
      }
    }, "Use a decimal point, for example 40.50 or 1,200.50. The saved value is unchanged.") : null;
  };
  var numericKey = function numericKey(e) {
    if (e.key === "Enter") e.currentTarget.blur();
  };
  var commitNumeric = function commitNumeric(raw, setText, key) {
    var n = raw === "" ? 0 : payAmountText(raw);
    var current = settings[key] || 0;
    if (n !== null && n !== current) set(key, n);
    var display = n === null ? current : n;
    setText(display ? String(display) : "");
  };
  // wRVU editor: a row commits its typed draft on blur or Enter (Escape
  // reverts) only when the text changed; rvuOverrideFromText (utils.js) is
  // the rule. Nothing changed = no store write.
  var commitOverride = function commitOverride(code, text) {
    var orig = CPT_DATABASE_DEFAULT.find(function (c) {
      return c.code === code;
    });
    var val = rvuOverrideFromText(text, orig ? orig.wRVU : undefined);
    if (val === undefined) return;
    var cur = data.rvuOverrides || {};
    if (val === null ? cur[code] === undefined : cur[code] === val) return;
    upd(function (prev) {
      var o = _objectSpread({}, prev.rvuOverrides || {});
      if (val === null) delete o[code];else o[code] = val;
      return _objectSpread(_objectSpread({}, prev), {}, {
        rvuOverrides: o
      });
    });
  };
  var resetOverrides = function resetOverrides() {
    if (confirm("Reset all wRVU values to CMS defaults?")) upd(function (prev) {
      return _objectSpread(_objectSpread({}, prev), {}, {
        rvuOverrides: {}
      });
    });
  };
  var editFiltered = useMemo(function () {
    var items = db;
    if (editCat !== "All") items = items.filter(function (c) {
      return c.category === editCat;
    });
    if (editSearch.trim()) {
      var q = editSearch.trim();
      items = items.filter(function (c) {
        return matchesCPTQuery(c, q);
      });
    }
    return items;
  }, [db, editCat, editSearch]);
  var expCSV = function expCSV() {
    // Credit is appended LAST so older spreadsheets keep their column layout;
    // every row is kept (a no-credit case shows Compensation 0.00).
    var h = ["Date", "CPT", "Description", "Category", "Base wRVU", "Modifiers", "Adjusted wRVU", "Compensation", "Notes", "Credit"];
    var rows = data.entries.map(function (e) {
      return [e.date, e.cptCode, e.description || '', e.category, e.baseRVU, (e.modifiers || []).join(';'), e.adjustedRVU.toFixed(2), (creditedRVU(e) * settings.ratePerRVU).toFixed(2), e.notes || '', isNoCredit(e) ? "No credit" : "Credited"];
    });
    var csv = [h.join(',')].concat(_toConsumableArray(rows.map(function (r) {
      return r.map(csvField).join(',');
    }))).join('\n');
    // Acute block appended as a second long-form table. Round-trip safety: under
    // the entries header the CPT column is index 1; every acute row (incl. its
    // header) has the "YYYY-MM" month there - never a 5-digit run - so the app's
    // own CSV importer rejects these rows instead of minting junk entries.
    var amKeys = Object.keys(acuteMonths).sort();
    if (amKeys.length > 0) {
      var acuteRows = [["Section", "Month", "Partner", "Shifts", "Share", "Pool", "Units", "ValuePerUnit"]];
      amKeys.forEach(function (mk) {
        var m = acuteMonths[mk];
        var sp = computeAcuteSplit(m);
        var names = Object.keys(m && m.shifts || {});
        if (names.length === 0) {
          acuteRows.push(["Acute", mk, "", "", "", round2(sp.pool).toFixed(2), "", ""]);
        } else {
          names.forEach(function (nm) {
            acuteRows.push(["Acute", mk, nm, m.shifts[nm], round2(sp.shares[nm] || 0).toFixed(2), round2(sp.pool).toFixed(2), sp.units, round2(sp.valuePerUnit).toFixed(2)]);
          });
        }
      });
      csv += "\n\n" + acuteRows.map(function (r) {
        return r.map(csvField).join(",");
      }).join("\n");
    }
    downloadBlob(new Blob([csv], {
      type: "text/csv"
    }), "rvu-export-" + todayLocal() + ".csv");
  };
  var expJSON = function expJSON() {
    // Key material is deliberately NOT part of the device-transfer export.
    // (The separate encrypted clipboard backup is PIN-bound and unaffected.)
    var clean = _objectSpread(_objectSpread({}, data), {}, {
      settings: _objectSpread({}, data.settings)
    });
    delete clean.settings.encryptedApiKey;
    delete clean.settings.apiKey;
    delete clean.settings.apiKeyLast4;
    // The signature never leaves in a plaintext file, not even as ciphertext.
    delete clean.dirSignatureEnc;
    downloadBlob(new Blob([JSON.stringify(clean, null, 2)], {
      type: "application/json"
    }), "rvu-export-" + todayLocal() + ".json");
  };

  // SheetJS is lazy-loaded on first use (loadXLSX in utils.js) - the
  // library is no longer present at boot.
  var _useState81 = useState(false),
    _useState82 = _slicedToArray(_useState81, 2),
    excelBusy = _useState82[0],
    setExcelBusy = _useState82[1];
  var expExcel = function expExcel() {
    if (excelBusy) return;
    setExcelBusy(true);
    loadXLSX().then(function () {
      setExcelBusy(false);
      doExcelExport();
    })["catch"](function (err) {
      setExcelBusy(false);
      alert(err && err.message ? err.message : "Could not load the Excel library.");
    });
  };
  var doExcelExport = function doExcelExport() {
    try {
      var wb = XLSX.utils.book_new();
      var monthMap = {};
      data.entries.forEach(function (e) {
        var key = e.date.slice(0, 7);
        if (!monthMap[key]) monthMap[key] = {
          rvu: 0,
          comp: 0,
          cases: 0,
          ncCases: 0,
          ncRVU: 0
        };
        monthMap[key].rvu += creditedRVU(e);
        monthMap[key].comp += creditedRVU(e) * settings.ratePerRVU;
        if (isNoCredit(e)) {
          monthMap[key].ncCases += 1;
          monthMap[key].ncRVU += noCreditRVU(e);
        } else monthMap[key].cases += 1;
      });
      var instData = data.institutionData || [];
      if (instData.length > 0) {
        var compHeaders = ["Month", "Work RVU (Private)", "Split RVU (Call)", "Institution Total", "Tracked RVUs", "Difference", "Diff %", "Inst Cases", "Tracked Cases", "Logged, no credit (cases)"];
        var compSorted = instData.slice().sort(function (a, b) {
          return a.month.localeCompare(b.month);
        });
        var compRows = compSorted.map(function (d) {
          var instT = (d.workRVU || 0) + (d.splitRVU || 0);
          var meas = monthMap[d.month];
          var measT = meas ? meas.rvu : 0;
          var measCases = meas ? meas.cases : 0;
          var diff = measT - instT;
          var diffPct = instT > 0 ? diff / instT * 100 : 0;
          return [d.month, parseFloat((d.workRVU || 0).toFixed(2)), parseFloat((d.splitRVU || 0).toFixed(2)), parseFloat(instT.toFixed(2)), parseFloat(measT.toFixed(2)), parseFloat(diff.toFixed(2)), parseFloat(diffPct.toFixed(1)), d.cases || 0, measCases, meas ? meas.ncCases : 0];
        });
        var cTotWork = compRows.reduce(function (s, r) {
          return s + r[1];
        }, 0);
        var cTotSplit = compRows.reduce(function (s, r) {
          return s + r[2];
        }, 0);
        var cTotInst = compRows.reduce(function (s, r) {
          return s + r[3];
        }, 0);
        var cTotMeas = compRows.reduce(function (s, r) {
          return s + r[4];
        }, 0);
        var cTotDiff = cTotMeas - cTotInst;
        var cTotPct = cTotInst > 0 ? cTotDiff / cTotInst * 100 : 0;
        var cTotICases = compRows.reduce(function (s, r) {
          return s + r[7];
        }, 0);
        var cTotTCases = compRows.reduce(function (s, r) {
          return s + r[8];
        }, 0);
        var cTotNC = compRows.reduce(function (s, r) {
          return s + r[9];
        }, 0);
        compRows.push(["TOTAL", parseFloat(cTotWork.toFixed(2)), parseFloat(cTotSplit.toFixed(2)), parseFloat(cTotInst.toFixed(2)), parseFloat(cTotMeas.toFixed(2)), parseFloat(cTotDiff.toFixed(2)), parseFloat(cTotPct.toFixed(1)), cTotICases, cTotTCases, cTotNC]);
        var compData = [compHeaders].concat(compRows);
        var ws3 = XLSX.utils.aoa_to_sheet(compData);
        ws3["!cols"] = [{
          wch: 10
        }, {
          wch: 17
        }, {
          wch: 15
        }, {
          wch: 16
        }, {
          wch: 14
        }, {
          wch: 12
        }, {
          wch: 8
        }, {
          wch: 11
        }, {
          wch: 13
        }, {
          wch: 22
        }];
        XLSX.utils.book_append_sheet(wb, ws3, "Institution Comparison");
      }
      var procHeaders = ["Date", "CPT Code", "Description", "Category", "Type", "Base wRVU", "Modifiers", "Adjusted wRVU", "Compensation", "Patient", "Notes", "Credit"];
      var procRows = data.entries.slice().sort(function (a, b) {
        return a.date.localeCompare(b.date);
      }).map(function (e) {
        return [e.date, e.cptCode, e.description, e.category, e.isCall ? "Call" : "Private", e.baseRVU, (e.modifiers || []).join(", "), parseFloat(e.adjustedRVU.toFixed(2)), parseFloat((creditedRVU(e) * settings.ratePerRVU).toFixed(2)), e.encounterId || "", e.notes || "", isNoCredit(e) ? "No credit" : "Credited"];
      });
      var procData = [procHeaders].concat(procRows);
      var ws1 = XLSX.utils.aoa_to_sheet(procData);
      ws1["!cols"] = [{
        wch: 11
      }, {
        wch: 8
      }, {
        wch: 40
      }, {
        wch: 22
      }, {
        wch: 8
      }, {
        wch: 10
      }, {
        wch: 12
      }, {
        wch: 12
      }, {
        wch: 13
      }, {
        wch: 8
      }, {
        wch: 30
      }, {
        wch: 10
      }];
      XLSX.utils.book_append_sheet(wb, ws1, "Procedures");
      var monthKeys = Object.keys(monthMap).sort();
      var sumHeaders = ["Month", "Tracked wRVUs", "Cases", "Avg wRVU/Case", "Compensation", "Logged, no credit (cases)", "Logged, no credit (wRVU)"];
      var sumRows = monthKeys.map(function (k) {
        var m = monthMap[k];
        return [k, parseFloat(m.rvu.toFixed(2)), m.cases, parseFloat((m.rvu / Math.max(m.cases, 1)).toFixed(2)), parseFloat(m.comp.toFixed(2)), m.ncCases, parseFloat(m.ncRVU.toFixed(2))];
      });
      var sumTotRVU = sumRows.reduce(function (s, r) {
        return s + r[1];
      }, 0);
      var sumTotCases = sumRows.reduce(function (s, r) {
        return s + r[2];
      }, 0);
      var sumTotComp = sumRows.reduce(function (s, r) {
        return s + r[4];
      }, 0);
      var sumTotNC = sumRows.reduce(function (s, r) {
        return s + r[5];
      }, 0);
      var sumTotNCRVU = sumRows.reduce(function (s, r) {
        return s + r[6];
      }, 0);
      sumRows.push(["TOTAL", parseFloat(sumTotRVU.toFixed(2)), sumTotCases, parseFloat((sumTotRVU / Math.max(sumTotCases, 1)).toFixed(2)), parseFloat(sumTotComp.toFixed(2)), sumTotNC, parseFloat(sumTotNCRVU.toFixed(2))]);
      var sumData = [sumHeaders].concat(sumRows);
      var ws2 = XLSX.utils.aoa_to_sheet(sumData);
      ws2["!cols"] = [{
        wch: 10
      }, {
        wch: 14
      }, {
        wch: 8
      }, {
        wch: 14
      }, {
        wch: 14
      }, {
        wch: 22
      }, {
        wch: 22
      }];
      XLSX.utils.book_append_sheet(wb, ws2, "Monthly Summary");
      var codeMap = {};
      data.entries.forEach(function (e) {
        if (!codeMap[e.cptCode]) codeMap[e.cptCode] = {
          code: e.cptCode,
          desc: e.description,
          cat: e.category,
          count: 0,
          totalRVU: 0,
          ncCount: 0
        };
        codeMap[e.cptCode].count += 1;
        codeMap[e.cptCode].totalRVU += creditedRVU(e);
        if (isNoCredit(e)) codeMap[e.cptCode].ncCount += 1;
      });
      var topList = Object.values(codeMap).sort(function (a, b) {
        return b.totalRVU - a.totalRVU;
      });
      // Times Logged counts every logged case; Avg wRVU is over credited cases.
      var topHeaders = ["CPT Code", "Description", "Category", "Times Logged", "Total wRVUs", "Avg wRVU", "Total Compensation", "Logged, no credit"];
      var topRows = topList.map(function (t) {
        var cred = t.count - t.ncCount;
        return [t.code, t.desc, t.cat, t.count, parseFloat(t.totalRVU.toFixed(2)), cred > 0 ? parseFloat((t.totalRVU / cred).toFixed(2)) : "", parseFloat((t.totalRVU * settings.ratePerRVU).toFixed(2)), t.ncCount];
      });
      var topData = [topHeaders].concat(topRows);
      var ws4 = XLSX.utils.aoa_to_sheet(topData);
      ws4["!cols"] = [{
        wch: 10
      }, {
        wch: 40
      }, {
        wch: 22
      }, {
        wch: 12
      }, {
        wch: 12
      }, {
        wch: 10
      }, {
        wch: 16
      }, {
        wch: 16
      }];
      XLSX.utils.book_append_sheet(wb, ws4, "Top Procedures");
      XLSX.writeFile(wb, "RVU-Export-" + todayLocal() + ".xlsx");
    } catch (e) {
      alert("Excel export failed: " + e.message);
    }
  };
  // Deletes logged procedures only (settings, Compare, acute and call-pay
  // data stay) - with the standard 8s Undo, like History's delete.
  var clear = function clear() {
    var all = data.entries || [];
    if (!all.length) {
      alert("There are no logged procedures to delete.");
      return;
    }
    if (!confirm("Delete all " + all.length + " logged procedures? Settings, Compare, acute, call-pay and directorship data are kept. You can Undo for a few seconds.")) return;
    upd(function (prev) {
      return _objectSpread(_objectSpread({}, prev), {}, {
        entries: []
      });
    });
    if (showUndo) showUndo({
      type: "delete",
      entries: all,
      message: "Deleted " + all.length + " procedures"
    });
  };
  var removeDuplicates = function removeDuplicates() {
    // Duplicate = same date + CPT + modifiers + PATIENT + NOTES + call fields
    // (Call/Private, call site, credit) - the one rule is utils.js
    // entryDuplicateScan. The old key ignored encounterId/notes and silently
    // flattened legitimate same-day repeats (same code on two patients, or a
    // deliberate repeat procedure). The confirm PREVIEWS exactly what will be
    // removed, and the removal is undoable via the standard toast. Copies
    // that differ only in Call/Private, call site or credit are never merged -
    // they are reported for the user to check instead.
    var scan = entryDuplicateScan(data.entries);
    var unique = scan.unique,
      removed = scan.removed,
      mixed = scan.mixed;
    var mixedNote = mixed > 0 ? "\n\n" + mixed + " case" + (mixed === 1 ? " is" : "s are") + " logged more than once with a different Call/Private, call site or credit - not removed. Check " + (mixed === 1 ? "it" : "them") + " in History." : "";
    if (scan.figures) mixedNote += "\n\nSaved wRVUs differ for " + scan.figures + " matching group(s). Each distinct value is kept. Check History.";
    if (removed.length === 0) {
      alert("No duplicates found. (Same-day repeats with different patient initials, notes, Call/Private, call site or credit are not counted as duplicates.)" + mixedNote);
      return;
    }
    var preview = removed.slice(0, 8).map(function (e) {
      var site = e.isCall ? entrySiteLabel(e, data.paySites || []) : "";
      return "  " + e.date + "  " + e.cptCode + "  " + (e.adjustedRVU || 0).toFixed(2) + " wRVU" + (e.encounterId ? "  " + e.encounterId : "") + (e.isCall ? "  call" + (site ? " at " + site : "") : "") + (isNoCredit(e) ? "  no credit" : "");
    }).join("\n");
    if (removed.length > 8) preview += "\n  ...and " + (removed.length - 8) + " more";
    if (confirm("Remove " + removed.length + " duplicate(s)? Exact copies only - same date, code, modifiers, patient, notes, Call/Private, call site, credit, base and adjusted wRVUs.\n\n" + preview + mixedNote)) {
      upd(function (prev) {
        return _objectSpread(_objectSpread({}, prev), {}, {
          entries: unique
        });
      });
      if (showUndo) showUndo({
        type: "delete",
        entries: removed,
        message: "Removed " + removed.length + " duplicate(s)"
      });
    }
  };

  // Use the existing encrypted file and two-tap share path. Never
  // present a damaged string as a restorable store or stamp a backup.
  if (recoveryFile) return /*#__PURE__*/React.createElement("div", {
    style: _objectSpread(_objectSpread({}, S.card), {}, {
      marginTop: 12
    })
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: "var(--text-muted)",
      lineHeight: 1.5,
      fontSize: 14
    }
  }, recoveryFile.original ? "The encrypted original needs manual repair. Restore cannot open it." : recoveryFile.duplicateIds ? "This snapshot contains duplicate IDs. You can use it here, but its file needs manual repair before Restore." : "The encrypted snapshot can be restored as a backup."), !backupFile && /*#__PURE__*/React.createElement("button", {
    className: "rvu-action",
    disabled: fileBusy,
    onClick: saveBackupFile,
    style: _objectSpread(_objectSpread({}, S.saveBtn), {}, {
      minWidth: 44,
      minHeight: 44
    })
  }, fileBusy ? "Encrypting..." : recoveryFile.original ? "Prepare encrypted original" : "Prepare encrypted snapshot"), backupFile && /*#__PURE__*/React.createElement("div", null, canShareFile(backupFile.file) && /*#__PURE__*/React.createElement("button", {
    style: _objectSpread(_objectSpread({}, S.saveBtn), {}, {
      minWidth: 44,
      minHeight: 44
    }),
    onClick: shareBackupFile
  }, "Save / Share File"), /*#__PURE__*/React.createElement("button", {
    style: _objectSpread(_objectSpread({}, S.secondaryBtn), {}, {
      minWidth: 44,
      minHeight: 44,
      marginTop: 8
    }),
    onClick: downloadBackupFile
  }, "Download File")), backupStatus && /*#__PURE__*/React.createElement("div", {
    role: "status",
    style: {
      marginTop: 8,
      color: "var(--text-primary)"
    }
  }, backupStatus));
  var tRVU = data.entries.reduce(function (s, e) {
    return s + creditedRVU(e);
  }, 0);
  // Summary Stats count credited cases; no-credit cases get one quiet line.
  var ncCount = data.entries.filter(isNoCredit).length;
  var ncRVU = data.entries.reduce(function (s, e) {
    return s + noCreditRVU(e);
  }, 0);
  var credCount = data.entries.length - ncCount;
  var avg = credCount > 0 ? tRVU / credCount : 0;
  // Same test as getDB: only a truthy override is in force. A stored 0 is
  // inert, so it is neither counted nor badged "custom".
  var ovr = data.rvuOverrides || {};
  var overrideCount = Object.keys(ovr).filter(function (k) {
    return ovr[k];
  }).length;
  // Call shifts logged before Day/Night rates that still need a type (utils.js
  // payShiftNeedsType) - shown on the Call Pay card, set only in Call Pay.
  var payNeedsType = payNeedsTypeCount(data.payShifts || [], data.paySites || []);
  return /*#__PURE__*/React.createElement("div", {
    className: "rvu-readable",
    style: S.page
  }, /*#__PURE__*/React.createElement("div", {
    style: S.header
  }, /*#__PURE__*/React.createElement("h1", {
    style: S.title
  }, "Settings")), /*#__PURE__*/React.createElement("div", {
    style: S.card
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: S.cardLabel
  }, "Appearance"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: "var(--text-muted)",
      marginTop: 4
    }
  }, theme === "dark" ? "Dark mode" : "Light mode")), /*#__PURE__*/React.createElement("button", {
    onClick: toggleTheme,
    style: {
      minWidth: 44,
      minHeight: 44,
      padding: "8px 16px",
      borderRadius: 10,
      border: "1px solid var(--border-default)",
      background: theme === "dark" ? "var(--bg-card)" : "var(--wash-primary-strong)",
      color: theme === "dark" ? "var(--text-primary)" : "var(--accent-sky)",
      fontSize: 13,
      fontWeight: 600,
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      gap: 6,
      transition: "all 0.2s"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 16
    }
  }, theme === "dark" ? "\u2600" : "\u263D"), theme === "dark" ? "Light Mode" : "Dark Mode"))), /*#__PURE__*/React.createElement("div", {
    style: _objectSpread(_objectSpread({}, S.card), {}, {
      border: "1px solid rgba(var(--edge-success-rgb),0.2)"
    })
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: S.cardLabel
  }, "Security"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: "var(--text-muted)",
      marginTop: 4
    }
  }, "PIN lock with AES-256-GCM encryption")), /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      if (window.RVU_CRYPTO && window.RVU_CRYPTO.lock) window.RVU_CRYPTO.lock();
    },
    style: {
      minWidth: 44,
      minHeight: 44,
      padding: "8px 16px",
      borderRadius: 10,
      border: "1px solid rgba(var(--edge-danger-rgb),0.3)",
      background: "var(--wash-danger-subtle)",
      color: "var(--accent-red-soft)",
      fontSize: 13,
      fontWeight: 600,
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14
    }
  }, "\uD83D\uDD12"), "Lock Now")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: "var(--text-faint)",
      marginTop: 8,
      lineHeight: 1.5
    }
  }, "Auto-locks after 5 min of inactivity. API key is encrypted at rest. Backups are AES encrypted with your PIN."), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 10,
      padding: "10px 12px",
      background: "var(--bg-inset)",
      borderRadius: 8,
      border: "1px solid var(--border-subtle)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: "var(--text-muted)",
      fontWeight: 600
    }
  }, "Recovery Hint"), /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      if (!editingHint) setHintDraft(hintText);
      setEditingHint(!editingHint);
    },
    style: {
      minWidth: 44,
      minHeight: 44,
      background: "none",
      border: "none",
      color: "var(--accent-sky)",
      fontSize: 11,
      cursor: "pointer",
      fontFamily: "inherit"
    }
  }, editingHint ? "Cancel" : hintText ? "Edit" : "Add")), !editingHint ? /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: hintText ? "var(--text-primary)" : "var(--text-faint)",
      marginTop: 4,
      fontStyle: hintText ? "normal" : "italic"
    }
  }, hintText || "No hint set") : /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 6
    }
  }, /*#__PURE__*/React.createElement("input", {
    type: "text",
    maxLength: 100,
    value: hintDraft,
    onChange: function onChange(e) {
      return setHintDraft(e.target.value);
    },
    placeholder: "e.g. Birthday year + house number",
    style: _objectSpread(_objectSpread({}, S.searchInput), {}, {
      padding: "8px 10px",
      borderRadius: 6,
      background: "var(--bg-inset)",
      color: "var(--text-primary)",
      fontFamily: "inherit"
    })
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 6,
      marginTop: 6
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      var h = hintDraft.trim();
      try {
        if (h) localStorage.setItem("rvu-pin-hint", h);else localStorage.removeItem("rvu-pin-hint");
        setHintText(h);
      } catch (e) {}
      setEditingHint(false);
    },
    style: {
      minWidth: 44,
      minHeight: 44,
      flex: 1,
      padding: "6px 10px",
      borderRadius: 6,
      border: "none",
      background: "var(--fill-primary)",
      color: "var(--on-fill)",
      fontSize: 11,
      fontWeight: 600,
      cursor: "pointer",
      fontFamily: "inherit"
    }
  }, "Save Hint"), hintText && /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      setHintText("");
      try {
        localStorage.removeItem("rvu-pin-hint");
      } catch (e) {}
      setEditingHint(false);
    },
    style: {
      minWidth: 44,
      minHeight: 44,
      padding: "6px 10px",
      borderRadius: 6,
      border: "1px solid var(--border-default)",
      background: "none",
      color: "var(--accent-red-soft)",
      fontSize: 11,
      cursor: "pointer",
      fontFamily: "inherit"
    }
  }, "Remove")))), bioAvailable && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 10,
      padding: "10px 12px",
      background: "var(--bg-inset)",
      borderRadius: 8,
      border: "1px solid var(--border-subtle)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: "var(--text-muted)",
      fontWeight: 600
    }
  }, "\uD83E\uDDEC", " Biometric Unlock"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: "var(--text-faint)",
      marginTop: 2
    }
  }, "Use Face ID or fingerprint to unlock")), /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      if (bioEnabled) {
        window.RVU_CRYPTO.disableBiometrics();
        setBioEnabled(false);
        setBioStatus("Biometrics disabled");
        setTimeout(function () {
          setBioStatus("");
        }, 2000);
      } else {
        var pin = window.RVU_CRYPTO.getPin();
        if (!pin) {
          setBioStatus("PIN session expired. Lock and unlock first.");
          return;
        }
        setBioStatus("Setting up...");
        window.RVU_CRYPTO.enableBiometrics(pin).then(function () {
          setBioEnabled(true);
          setBioStatus("Biometrics enabled!");
          setTimeout(function () {
            setBioStatus("");
          }, 2000);
        })["catch"](function (e) {
          setBioStatus("Setup failed: " + (e.message || "Cancelled"));
          setTimeout(function () {
            setBioStatus("");
          }, 3000);
        });
      }
    },
    style: {
      minWidth: 44,
      minHeight: 44,
      padding: "8px 16px",
      borderRadius: 10,
      border: bioEnabled ? "1px solid rgba(var(--edge-success-rgb),0.3)" : "1px solid var(--border-default)",
      background: bioEnabled ? "var(--wash-success-base)" : "var(--bg-card)",
      color: bioEnabled ? "var(--accent-green)" : "var(--text-muted)",
      fontSize: 12,
      fontWeight: 600,
      cursor: "pointer",
      fontFamily: "inherit"
    }
  }, bioEnabled ? "Disable" : "Enable")), bioStatus && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: bioStatus.includes("fail") || bioStatus.includes("expired") ? "var(--accent-red-soft)" : "var(--accent-green)",
      marginTop: 6
    }
  }, bioStatus))), /*#__PURE__*/React.createElement("div", {
    style: S.card
  }, /*#__PURE__*/React.createElement("div", {
    style: S.cardLabel
  }, "Compensation Rate"), /*#__PURE__*/React.createElement("div", {
    style: S.fieldGroup
  }, /*#__PURE__*/React.createElement("label", {
    style: S.fieldLabel
  }, "$ per wRVU"), /*#__PURE__*/React.createElement("input", {
    type: "text",
    inputMode: "decimal",
    value: rateText,
    onChange: function onChange(e) {
      return setRateText(e.target.value);
    },
    onBlur: function onBlur() {
      return commitNumeric(rateText, setRateText, "ratePerRVU");
    },
    onKeyDown: numericKey,
    "aria-invalid": invalidAmount(rateText),
    placeholder: "0",
    style: S.numberInput
  }), amountHint(rateText))), /*#__PURE__*/React.createElement("div", {
    style: S.card
  }, /*#__PURE__*/React.createElement("div", {
    style: S.cardLabel
  }, "Yearly Goals"), /*#__PURE__*/React.createElement("div", {
    style: S.fieldGroup
  }, /*#__PURE__*/React.createElement("label", {
    style: S.fieldLabel
  }, "OR / Tracked goal (logged cases)"), /*#__PURE__*/React.createElement("input", {
    type: "text",
    inputMode: "decimal",
    value: goalText,
    onChange: function onChange(e) {
      return setGoalText(e.target.value);
    },
    onBlur: function onBlur() {
      return commitNumeric(goalText, setGoalText, "annualGoal");
    },
    onKeyDown: numericKey,
    "aria-invalid": invalidAmount(goalText),
    placeholder: "0",
    style: S.numberInput
  }), amountHint(goalText)), reconSeen.current && /*#__PURE__*/React.createElement("div", {
    style: S.fieldGroup
  }, /*#__PURE__*/React.createElement("label", {
    style: S.fieldLabel
  }, "Reconciliation goal (total incl. call + clinic)"), /*#__PURE__*/React.createElement("input", {
    type: "text",
    inputMode: "decimal",
    value: reconGoalText,
    onChange: function onChange(e) {
      return setReconGoalText(e.target.value);
    },
    onBlur: function onBlur() {
      return commitNumeric(reconGoalText, setReconGoalText, "reconGoal");
    },
    onKeyDown: numericKey,
    "aria-invalid": invalidAmount(reconGoalText),
    placeholder: "0",
    style: S.numberInput
  }), amountHint(reconGoalText)), /*#__PURE__*/React.createElement("div", {
    style: S.fieldGroup
  }, /*#__PURE__*/React.createElement("label", {
    style: S.fieldLabel
  }, "Year Start Date"), /*#__PURE__*/React.createElement("input", {
    type: "date",
    value: settings.yearStart,
    onChange: function onChange(e) {
      return set("yearStart", e.target.value);
    },
    style: S.dateInput
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: "var(--text-muted)",
      marginTop: 4,
      lineHeight: 1.5
    }
  }, "Repeats every year. Current year: " + fmt(curYS) + " to " + (curFY ? fmt(curFY.end) : "") + "."))), showAcute ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: S.card
  }, /*#__PURE__*/React.createElement("div", {
    style: S.cardLabel
  }, "Monthly Acute Care"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: "var(--text-muted)",
      marginTop: 4,
      lineHeight: 1.5
    }
  }, "The group's acute-care pool and each partner's shifts, per month. Tap a month to add or edit. Institution totals are shown for reference - edit those in Compare."), /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      setAcuteEarlier(function (n) {
        return n + 1;
      });
    },
    style: {
      minWidth: 44,
      minHeight: 44,
      padding: "0 2px",
      marginTop: 4,
      background: "none",
      border: "none",
      color: "var(--selected-code)",
      fontSize: 12,
      fontWeight: 600,
      cursor: "pointer"
    }
  }, "Show the 12 months before " + reconMonthLabel(reconYearMonths[0])), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 8
    }
  }, reconYearMonths.map(function (mk) {
    var instRow = (data.institutionData || []).find(function (r) {
      return r && r.month === mk;
    });
    var instTotalRef = instRow ? (instRow.workRVU || 0) + (instRow.splitRVU || 0) : undefined;
    var acuteEntry = acuteMonths[mk];
    var isOpen = expandedMonth === mk && monthCurrent(data);
    // Grid rows: roster order first, then any historical names in this
    // month that are no longer on the roster (so Save round-trips them).
    var gridNames = acuteRoster.slice();
    if (acuteEntry && acuteEntry.shifts) Object.keys(acuteEntry.shifts).forEach(function (n) {
      if (gridNames.indexOf(n) === -1) gridNames.push(n);
    });
    var openRow = function openRow() {
      if (isOpen) {
        closeAcuteEditor();
        return;
      }
      setMonthSource({
        key: mk,
        entry: acuteEntry
      });
      setPoolDraft(acuteEntry && acuteEntry.pool !== undefined ? String(acuteEntry.pool) : "");
      var sd = {};
      if (acuteEntry && acuteEntry.shifts) Object.keys(acuteEntry.shifts).forEach(function (n) {
        sd[n] = String(acuteEntry.shifts[n]);
      });
      setShiftsDraft(sd);
      setShowSplitFor(null);
    };
    var saveDisabled = poolDraft.trim() !== "" && isNaN(parseFloat(poolDraft));
    return /*#__PURE__*/React.createElement("div", {
      key: mk,
      style: {
        borderBottom: "1px solid rgba(var(--edge-divider-rgb),0.4)"
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: openRow,
      "aria-expanded": isOpen,
      style: {
        minWidth: 44,
        minHeight: 44,
        width: "100%",
        border: "none",
        background: "none",
        fontFamily: "inherit",
        flexWrap: "wrap",
        gap: 6,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "10px 2px",
        cursor: "pointer"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 13,
        color: acuteEntry ? "var(--text-primary)" : "var(--text-dim)"
      }
    }, reconMonthLabel(mk)), /*#__PURE__*/React.createElement("span", {
      style: {
        display: "flex",
        flexWrap: "wrap",
        marginLeft: "auto",
        justifyContent: "flex-end",
        alignItems: "baseline",
        gap: 8
      }
    }, instTotalRef !== undefined && /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 10,
        fontFamily: "JetBrains Mono",
        color: "var(--text-faint)"
      }
    }, "inst ", round2(instTotalRef).toFixed(1)), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 13,
        fontFamily: "JetBrains Mono",
        color: acuteEntry ? "var(--accent-green-soft)" : "var(--text-faint)",
        fontWeight: acuteEntry ? 600 : 400
      }
    }, acuteEntry ? round2(acuteEntry.pool).toLocaleString() : "\u2014"))), isOpen && /*#__PURE__*/React.createElement("div", {
      style: {
        padding: "2px 2px 12px"
      }
    }, instTotalRef !== undefined && /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: "var(--text-faint)",
        marginBottom: 8,
        padding: "6px 10px",
        borderRadius: 6,
        background: "var(--bg-inset)",
        border: "1px dashed var(--border-default)"
      }
    }, "Institution total (Compare): ", /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: "JetBrains Mono",
        color: "var(--text-muted)"
      }
    }, round2(instTotalRef).toLocaleString()), " - read-only, edit in Compare"), acuteRoster.length > 0 && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 10,
        color: "var(--accent-green-soft)",
        textTransform: "uppercase",
        letterSpacing: 0.8,
        fontWeight: 700,
        margin: "6px 0 6px"
      }
    }, "Acute care (group)"), /*#__PURE__*/React.createElement("div", {
      style: S.fieldGroup
    }, /*#__PURE__*/React.createElement("label", {
      style: S.fieldLabel
    }, "Pool wRVU (group total)"), /*#__PURE__*/React.createElement("input", {
      type: "text",
      inputMode: "decimal",
      value: poolDraft,
      onChange: function onChange(e) {
        setPoolDraft(e.target.value.replace(/[^0-9.]/g, ""));
      },
      placeholder: "0",
      autoFocus: true,
      style: S.numberInput
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 9.5rem), 1fr))",
        gap: "6px 10px",
        marginBottom: 8
      }
    }, gridNames.map(function (nm) {
      return /*#__PURE__*/React.createElement("label", {
        key: nm,
        style: {
          display: "flex",
          alignItems: "center",
          gap: 6,
          minWidth: 0
        }
      }, /*#__PURE__*/React.createElement("span", {
        style: {
          flex: 1,
          fontSize: 11,
          color: acuteRoster.indexOf(nm) === -1 ? "var(--text-faint)" : "var(--text-muted)",
          minWidth: 0,
          overflowWrap: "anywhere"
        }
      }, nm), /*#__PURE__*/React.createElement("input", {
        type: "text",
        inputMode: "decimal",
        value: shiftsDraft[nm] !== undefined ? shiftsDraft[nm] : "",
        onChange: function onChange(e) {
          var v = e.target.value.replace(/[^0-9.]/g, "");
          setShiftsDraft(function (prev) {
            var c = _objectSpread({}, prev);
            c[nm] = v;
            return c;
          });
        },
        placeholder: "-",
        style: _objectSpread(_objectSpread({}, S.numberInput), {}, {
          flexShrink: 0,
          width: 80,
          padding: "5px 6px",
          borderRadius: 6,
          fontWeight: 400,
          textAlign: "right"
        })
      }));
    }))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "grid",
        gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
        gap: 8
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: saveAcuteMonth,
      className: "rvu-action",
      disabled: saveDisabled,
      style: _objectSpread(_objectSpread({}, S.saveBtn), {}, {
        minWidth: 44,
        minHeight: 44,
        marginTop: 0,
        padding: "8px 12px",
        fontSize: 12,
        opacity: saveDisabled ? 0.4 : 1
      })
    }, "Save"), acuteEntry && /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        setShowSplitFor(showSplitFor === mk ? null : mk);
      },
      style: {
        minWidth: 44,
        minHeight: 44,
        padding: "8px 12px",
        borderRadius: 8,
        border: "1px solid rgba(var(--edge-success-soft-rgb),0.3)",
        background: "transparent",
        color: "var(--accent-green-soft)",
        fontSize: 12,
        cursor: "pointer"
      }
    }, showSplitFor === mk ? "Hide split" : "View split"), /*#__PURE__*/React.createElement("button", {
      onClick: closeAcuteEditor,
      style: {
        minWidth: 44,
        minHeight: 44,
        padding: "8px 12px",
        borderRadius: 8,
        border: "1px solid var(--border-default)",
        background: "transparent",
        color: "var(--text-muted)",
        fontSize: 12,
        cursor: "pointer"
      }
    }, "Cancel"), acuteEntry && /*#__PURE__*/React.createElement("button", {
      onClick: clearAcuteMonth,
      style: {
        minWidth: 44,
        minHeight: 44,
        padding: "8px 12px",
        borderRadius: 8,
        border: "1px solid rgba(var(--edge-danger-rgb),0.3)",
        background: "transparent",
        color: "var(--accent-red-soft)",
        fontSize: 12,
        cursor: "pointer"
      }
    }, "Clear")), showSplitFor === mk && function () {
      var m = acuteMonths[mk];
      if (!m) return /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 11,
          color: "var(--text-faint)",
          marginTop: 8
        }
      }, "No acute data saved for this month yet.");
      var sp = computeAcuteSplit(m);
      if (sp.empty) return /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 11,
          color: "var(--text-faint)",
          marginTop: 8
        }
      }, "Pool ", round2(sp.pool).toFixed(2), " - no shifts entered.");
      return /*#__PURE__*/React.createElement("div", {
        style: {
          marginTop: 10,
          padding: 10,
          borderRadius: 8,
          background: "var(--bg-inset)",
          border: "1px solid rgba(var(--edge-success-soft-rgb),0.2)"
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 11,
          fontFamily: "JetBrains Mono",
          color: "var(--text-muted)",
          marginBottom: 6
        }
      }, "Pool ", round2(sp.pool).toFixed(2), " | Units ", sp.units % 1 === 0 ? sp.units : round2(sp.units).toFixed(2), " | Value/unit ", round2(sp.valuePerUnit).toFixed(2)), Object.keys(m.shifts).map(function (nm) {
        return /*#__PURE__*/React.createElement("div", {
          key: nm,
          style: {
            display: "flex",
            gap: 8,
            justifyContent: "space-between",
            padding: "3px 0",
            borderTop: "1px solid rgba(var(--edge-divider-rgb),0.4)"
          }
        }, /*#__PURE__*/React.createElement("span", {
          style: {
            minWidth: 0,
            overflowWrap: "anywhere",
            fontSize: 12,
            color: nm === (data.acuteMe || "") ? "var(--accent-green-soft)" : "var(--text-primary)",
            fontWeight: nm === (data.acuteMe || "") ? 600 : 400
          }
        }, nm), /*#__PURE__*/React.createElement("span", {
          style: {
            flexShrink: 0,
            fontSize: 12,
            fontFamily: "JetBrains Mono",
            color: "var(--text-muted)"
          }
        }, m.shifts[nm], " ", /*#__PURE__*/React.createElement("span", {
          style: {
            color: "var(--text-bright)",
            fontWeight: 600
          }
        }, round2(sp.shares[nm]).toFixed(2))));
      }), /*#__PURE__*/React.createElement("button", {
        onClick: function onClick() {
          copyAcuteTable(mk);
        },
        style: {
          minWidth: 44,
          minHeight: 44,
          marginTop: 8,
          padding: "6px 12px",
          borderRadius: 6,
          border: "1px solid var(--border-default)",
          background: "transparent",
          color: "var(--text-muted)",
          fontSize: 11,
          cursor: "pointer"
        }
      }, "Copy table"), copyStatus && /*#__PURE__*/React.createElement("span", {
        style: {
          marginLeft: 8,
          fontSize: 11,
          color: "var(--accent-green-soft)"
        }
      }, copyStatus));
    }()));
  }))), /*#__PURE__*/React.createElement("div", {
    style: S.card
  }, /*#__PURE__*/React.createElement("div", {
    style: S.cardLabel
  }, "Acute Care Group"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: "var(--text-muted)",
      marginTop: 4,
      lineHeight: 1.5
    }
  }, "Partner roster for the monthly acute-care pool split. Enter each month's pool and shifts in Monthly Acute Care above; shares are computed from shifts. Tap Me to mark yourself."), /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      if (openAcute) openAcute("settings");
    },
    style: {
      minWidth: 44,
      minHeight: 44,
      marginTop: 8,
      padding: "6px 12px",
      borderRadius: 6,
      border: "1px solid rgba(var(--edge-success-soft-rgb),0.3)",
      background: "var(--wash-success-soft)",
      color: "var(--accent-green-soft)",
      fontSize: 11,
      fontWeight: 600,
      cursor: "pointer"
    }
  }, "View full history"), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 8
    }
  }, acuteRoster.length === 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: "var(--text-faint)",
      padding: "8px 0"
    }
  }, "No partners yet - add names below or import JSON."), acuteRoster.map(function (nm) {
    var isMe = (data.acuteMe || "") === nm;
    return /*#__PURE__*/React.createElement("div", {
      key: nm,
      style: {
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: 8,
        padding: "7px 0",
        borderBottom: "1px solid rgba(var(--edge-divider-rgb),0.4)"
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        setAcuteMe(nm);
      },
      "aria-pressed": isMe,
      "aria-label": "Mark " + nm + " as Me",
      style: {
        minWidth: 44,
        minHeight: 44,
        padding: "2px 8px",
        borderRadius: 10,
        border: isMe ? "1px solid rgba(var(--edge-success-soft-rgb),0.5)" : "1px solid var(--border-default)",
        background: isMe ? "var(--wash-success-active)" : "transparent",
        color: isMe ? "var(--accent-green-soft)" : "var(--text-faint)",
        fontSize: 12,
        fontWeight: 600,
        cursor: "pointer"
      }
    }, "Me"), renaming === nm ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("input", {
      type: "text",
      "aria-label": "Rename partner " + nm,
      value: renameDraft,
      onChange: function onChange(e) {
        setRenameDraft(e.target.value);
      },
      autoFocus: true,
      style: _objectSpread(_objectSpread({}, S.searchInput), {}, {
        flex: "1 1 10.5rem",
        padding: "5px 8px",
        marginBottom: 0
      })
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 8,
        marginLeft: "auto"
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        renamePartner(nm);
      },
      style: {
        minWidth: 44,
        minHeight: 44,
        padding: "4px 10px",
        borderRadius: 6,
        border: "none",
        background: "var(--fill-primary)",
        color: "var(--on-fill)",
        fontSize: 11,
        fontWeight: 600,
        cursor: "pointer"
      }
    }, "Save"), /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        setRenaming(null);
        setRenameDraft("");
      },
      style: {
        minWidth: 44,
        minHeight: 44,
        padding: "4px 8px",
        borderRadius: 6,
        border: "1px solid var(--border-default)",
        background: "transparent",
        color: "var(--text-muted)",
        fontSize: 11,
        cursor: "pointer"
      }
    }, "Cancel"))) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("span", {
      style: {
        flex: "1 1 auto",
        minWidth: 0,
        fontSize: 13,
        color: "var(--text-primary)",
        overflowWrap: "anywhere"
      }
    }, nm), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 8,
        marginLeft: "auto"
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        setRenaming(nm);
        setRenameDraft(nm);
      },
      "aria-label": "Rename partner " + nm,
      style: {
        minWidth: 44,
        minHeight: 44,
        padding: "4px 8px",
        borderRadius: 6,
        border: "1px solid var(--border-default)",
        background: "transparent",
        color: "var(--text-muted)",
        fontSize: 11,
        cursor: "pointer"
      }
    }, "Rename"), /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        removePartner(nm);
      },
      "aria-label": "Remove partner " + nm,
      style: _objectSpread(_objectSpread({}, S.hitBtn), {}, {
        borderRadius: 6,
        border: "1px solid var(--border-default)",
        color: "var(--accent-red-soft)",
        fontSize: 18
      })
    }, "\xD7"))));
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8,
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement("input", {
    type: "text",
    value: newPartner,
    onChange: function onChange(e) {
      setNewPartner(e.target.value);
    },
    placeholder: "New partner name",
    style: _objectSpread(_objectSpread({}, S.searchInput), {}, {
      flex: 1,
      marginBottom: 0
    })
  }), /*#__PURE__*/React.createElement("button", {
    onClick: addPartner,
    className: "rvu-action",
    disabled: !newPartner.trim(),
    style: {
      minWidth: 44,
      minHeight: 44,
      padding: "8px 14px",
      borderRadius: 8,
      border: "none",
      background: "var(--fill-primary)",
      color: "var(--on-fill)",
      fontSize: 12,
      fontWeight: 600,
      cursor: "pointer",
      opacity: newPartner.trim() ? 1 : 0.4
    }
  }, "Add"))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 12,
      borderTop: "1px solid var(--border-default)",
      paddingTop: 10
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      setShowAcuteImport(!showAcuteImport);
      setAcuteImportStatus("");
    },
    style: {
      minWidth: 44,
      minHeight: 44,
      background: "none",
      border: "1px solid var(--border-default)",
      borderRadius: 6,
      color: showAcuteImport ? "var(--accent-sky)" : "var(--text-muted)",
      fontSize: 11,
      cursor: "pointer",
      padding: "4px 10px"
    }
  }, showAcuteImport ? "Hide import" : "Import acute data (JSON)"), showAcuteImport && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: "var(--text-faint)",
      lineHeight: 1.5,
      marginBottom: 6
    }
  }, 'Paste: {"acuteRoster": [..], "acuteMe": "..", "acuteMonths": {"YYYY-MM": {"pool": n, "shifts": {"name": n}}}}. Pasted months overwrite same months; other months untouched. All-or-nothing: one bad month imports nothing.'), /*#__PURE__*/React.createElement("textarea", {
    value: acuteImportText,
    onChange: function onChange(e) {
      setAcuteImportText(e.target.value);
    },
    placeholder: "Paste acute JSON here...",
    style: _objectSpread(_objectSpread({}, S.notesInput), {}, {
      minHeight: 80,
      fontFamily: "JetBrains Mono"
    })
  }), /*#__PURE__*/React.createElement("button", {
    onClick: doAcuteImport,
    className: "rvu-action",
    disabled: !acuteImportText.trim(),
    style: _objectSpread(_objectSpread({}, S.saveBtn), {}, {
      minWidth: 44,
      minHeight: 44,
      width: "100%",
      marginTop: 6,
      padding: "8px 12px",
      fontSize: 12,
      opacity: acuteImportText.trim() ? 1 : 0.4
    })
  }, "Import")), acuteImportStatus && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 6,
      fontSize: 11,
      color: acuteImportStatus.indexOf("failed") !== -1 ? "var(--accent-red-soft)" : "var(--accent-green-soft)"
    }
  }, acuteImportStatus)))) : /*#__PURE__*/React.createElement("div", {
    style: S.card
  }, /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      setAcuteReveal(true);
    },
    style: {
      minWidth: 44,
      minHeight: 44,
      width: "100%",
      borderRadius: 8,
      border: "1px solid var(--border-default)",
      background: "transparent",
      color: "var(--text-muted)",
      fontSize: 13,
      fontWeight: 600,
      cursor: "pointer"
    }
  }, "Track a group acute-care pool")), /*#__PURE__*/React.createElement("div", {
    style: S.card
  }, /*#__PURE__*/React.createElement("div", {
    style: S.cardLabel
  }, "Call Pay"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: "var(--text-muted)",
      marginTop: 4,
      lineHeight: 1.5
    }
  }, "Call stipends, call-in fees and hourly pay per site, in dollars. Kept separate from wRVUs and Comp."), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: "var(--text-faint)",
      marginTop: 6
    }
  }, (data.paySites || []).length + " site" + ((data.paySites || []).length === 1 ? "" : "s") + ", " + (data.payShifts || []).length + " shift" + ((data.payShifts || []).length === 1 ? "" : "s"), payNeedsType > 0 ? /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--accent-amber)"
    }
  }, " \xB7 " + payNeedsType + " need" + (payNeedsType === 1 ? "s" : "") + " a type") : null), /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      if (openCallPay) openCallPay("settings");
    },
    style: {
      marginTop: 8,
      minWidth: 44,
      minHeight: 44,
      width: "100%",
      borderRadius: 8,
      border: "1px solid rgba(var(--edge-primary-rgb),0.3)",
      background: "var(--wash-primary-soft)",
      color: "var(--accent-sky)",
      fontSize: 13,
      fontWeight: 600,
      cursor: "pointer"
    }
  }, "Open Call Pay"), /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      if (openCallPay) openCallPay("settings", "rates");
    },
    style: {
      marginTop: 8,
      minWidth: 44,
      minHeight: 44,
      width: "100%",
      borderRadius: 8,
      border: "1px solid var(--border-default)",
      background: "transparent",
      color: "var(--text-muted)",
      fontSize: 13,
      fontWeight: 600,
      cursor: "pointer"
    }
  }, "Call pay rates")), typeof DirectorshipsCard === "function" && /*#__PURE__*/React.createElement(ErrorBoundary, {
    name: "Directorships card"
  }, /*#__PURE__*/React.createElement(DirectorshipsCard, {
    data: data,
    upd: upd,
    openDirectorships: openDirectorships,
    showUndo: showUndo
  })), SCAN_ENABLED && /*#__PURE__*/React.createElement("div", {
    style: _objectSpread(_objectSpread({}, S.card), {}, {
      border: hasApiKey(settings) ? "1px solid rgba(var(--edge-success-rgb),0.3)" : "1px solid rgba(var(--edge-warning-rgb),0.3)"
    })
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: S.cardLabel
  }, "AI Scan Features"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      padding: "2px 8px",
      borderRadius: 4,
      background: hasApiKey(settings) ? "var(--wash-success-selected)" : "var(--wash-warning-selected)",
      color: hasApiKey(settings) ? "var(--accent-green)" : "var(--accent-amber)"
    }
  }, hasApiKey(settings) ? "Active" : "Not configured")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: "var(--text-muted)",
      marginTop: 4,
      lineHeight: 1.5
    }
  }, "Enter an Anthropic API key to enable scanning operative notes and clinic schedules. Get a key at platform.claude.com/settings/keys (scope it to one workspace)."), hasApiKey(settings) && !showApiKeyInput ? /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 8,
      padding: "10px 12px",
      background: "var(--bg-inset)",
      borderRadius: 8,
      border: "1px solid var(--border-default)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      fontFamily: "JetBrains Mono",
      color: "var(--text-dim)",
      letterSpacing: 2,
      flex: 1
    }
  }, "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022", settings.apiKeyLast4 || "\u2022\u2022\u2022\u2022"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 9,
      color: "var(--accent-green)",
      background: "var(--wash-success-strong)",
      padding: "2px 6px",
      borderRadius: 3
    }
  }, "AES-256")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: 8,
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: "1 1 8rem",
      fontSize: 11,
      color: "var(--text-dim)",
      lineHeight: 1.4
    }
  }, "Key is AES-256-GCM encrypted with your PIN."), /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      setShowApiKeyInput(true);
      setNewApiKey("");
    },
    style: {
      minWidth: 44,
      minHeight: 44,
      padding: "4px 10px",
      borderRadius: 6,
      border: "1px solid var(--border-default)",
      background: "transparent",
      color: "var(--text-muted)",
      fontSize: 11,
      cursor: "pointer",
      whiteSpace: "nowrap"
    }
  }, "Change"), /*#__PURE__*/React.createElement("button", {
    onClick: removeApiKey,
    style: {
      minWidth: 44,
      minHeight: 44,
      padding: "4px 10px",
      borderRadius: 6,
      border: "1px solid var(--border-default)",
      background: "transparent",
      color: "var(--accent-red-soft)",
      fontSize: 11,
      cursor: "pointer",
      whiteSpace: "nowrap"
    }
  }, "Remove"))) : /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: S.fieldGroup
  }, /*#__PURE__*/React.createElement("label", {
    style: S.fieldLabel
  }, "API Key"), /*#__PURE__*/React.createElement("input", {
    type: "password",
    value: newApiKey,
    onChange: function onChange(e) {
      return setNewApiKey(e.target.value.trim());
    },
    placeholder: "sk-ant-...",
    style: _objectSpread(_objectSpread({}, S.searchInput), {}, {
      fontFamily: "JetBrains Mono"
    })
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8,
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement("button", {
    className: "rvu-action",
    disabled: !newApiKey || newApiKey.length < 10,
    onClick: function onClick() {
      encryptAndStoreApiKey(newApiKey, upd).then(function () {
        setNewApiKey("");
        setShowApiKeyInput(false);
      });
    },
    style: _objectSpread(_objectSpread({}, S.saveBtn), {}, {
      minWidth: 44,
      minHeight: 44,
      flex: 1,
      opacity: newApiKey.length >= 10 ? 1 : 0.4,
      padding: "8px 12px",
      fontSize: 12
    })
  }, "Encrypt & Save Key"), hasApiKey(settings) && /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      setShowApiKeyInput(false);
      setNewApiKey("");
    },
    style: {
      minWidth: 44,
      minHeight: 44,
      padding: "8px 12px",
      borderRadius: 8,
      border: "1px solid var(--border-default)",
      background: "transparent",
      color: "var(--text-muted)",
      fontSize: 12,
      cursor: "pointer"
    }
  }, "Cancel")))), /*#__PURE__*/React.createElement("div", {
    style: S.card
  }, /*#__PURE__*/React.createElement("div", {
    style: S.cardLabel
  }, "Procedure Templates"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: "var(--text-muted)",
      marginTop: 4,
      lineHeight: 1.5
    }
  }, "One-tap code bundles for the Log tab. To create one: build a selection in Log, then tap \"Save as template\" in the Encounter Summary."), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 8
    }
  }, (data.templates || []).length === 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: "var(--text-faint)",
      padding: "6px 0"
    }
  }, "No templates yet."), (data.templates || []).map(function (t, ti) {
    var list = data.templates || [];
    return /*#__PURE__*/React.createElement("div", {
      key: t.id,
      style: {
        padding: "8px 0",
        borderBottom: ti < list.length - 1 ? "1px solid rgba(var(--edge-divider-rgb),0.4)" : "none"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        overflowWrap: "anywhere"
      }
    }, tplRenaming === t.id ? /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 6,
        alignItems: "center"
      }
    }, /*#__PURE__*/React.createElement("input", {
      type: "text",
      "aria-label": "Rename template " + t.name,
      value: tplRenameDraft,
      onChange: function onChange(e) {
        setTplRenameDraft(e.target.value);
      },
      autoFocus: true,
      style: _objectSpread(_objectSpread({}, S.searchInput), {}, {
        flex: 1,
        padding: "5px 8px",
        marginBottom: 0
      })
    }), /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        renameTemplate(t.id);
      },
      style: {
        minWidth: 44,
        minHeight: 44,
        padding: "5px 10px",
        borderRadius: 6,
        border: "none",
        background: "var(--fill-primary)",
        color: "var(--on-fill)",
        fontSize: 11,
        fontWeight: 600,
        cursor: "pointer"
      }
    }, "Save")) : /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 13,
        color: "var(--text-primary)",
        fontWeight: 600
      }
    }, t.name), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 10,
        fontFamily: "JetBrains Mono",
        color: "var(--text-dim)"
      }
    }, t.codes.join(", "), t.note ? " | note" : ""))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: 8,
        marginTop: 6
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        width: 92,
        gap: 4,
        justifyContent: ti === 0 ? "flex-end" : "flex-start",
        marginRight: "auto"
      }
    }, ti > 0 && /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        moveTemplate(t.id, -1);
      },
      "aria-label": "Move " + t.name + " up",
      style: _objectSpread(_objectSpread({}, S.hitBtn), {}, {
        fontSize: 13,
        color: "var(--text-muted)"
      })
    }, "\u25B2"), ti < list.length - 1 && /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        moveTemplate(t.id, 1);
      },
      "aria-label": "Move " + t.name + " down",
      style: _objectSpread(_objectSpread({}, S.hitBtn), {}, {
        fontSize: 13,
        color: "var(--text-muted)"
      })
    }, "\u25BC")), tplRenaming !== t.id && /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        setTplRenaming(t.id);
        setTplRenameDraft(t.name);
      },
      "aria-label": "Rename template " + t.name,
      style: {
        minWidth: 44,
        minHeight: 44,
        padding: "4px 10px",
        borderRadius: 6,
        border: "1px solid var(--border-default)",
        background: "transparent",
        color: "var(--text-muted)",
        fontSize: 11,
        cursor: "pointer",
        flexShrink: 0
      }
    }, "Rename"), /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        deleteTemplate(t);
      },
      "aria-label": "Delete template " + t.name,
      style: _objectSpread(_objectSpread({}, S.hitBtn), {}, {
        borderRadius: 6,
        border: "1px solid rgba(var(--edge-danger-rgb),0.3)",
        color: "var(--accent-red-soft)",
        fontSize: 18
      })
    }, "\xD7")));
  }))), !SCAN_ENABLED && hasApiKey(settings) && /*#__PURE__*/React.createElement("div", {
    style: S.card
  }, /*#__PURE__*/React.createElement("div", {
    style: S.cardLabel
  }, "AI Scan Features"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: "var(--text-muted)",
      marginTop: 4,
      lineHeight: 1.5
    }
  }, "Scanning is turned off. An API key is still stored on this device."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 8,
      marginTop: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      fontSize: 12,
      color: "var(--text-dim)"
    }
  }, "\u2022\u2022\u2022\u2022", settings.apiKeyLast4 || "", " (AES-256, encrypted with your PIN)"), /*#__PURE__*/React.createElement("button", {
    onClick: removeApiKey,
    style: {
      minWidth: 44,
      minHeight: 44,
      padding: "6px 12px",
      borderRadius: 6,
      border: "1px solid var(--border-default)",
      background: "transparent",
      color: "var(--accent-red-soft)",
      fontSize: 12,
      cursor: "pointer",
      whiteSpace: "nowrap"
    }
  }, "Remove"))), /*#__PURE__*/React.createElement("div", {
    style: S.card
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: S.cardLabel
  }, "wRVU Values Editor"), /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      return setShowEditor(!showEditor);
    },
    style: _objectSpread(_objectSpread({}, S.linkBtn), {}, {
      minWidth: 44,
      minHeight: 44
    })
  }, showEditor ? "Hide" : "Edit Values")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: "var(--text-muted)",
      marginTop: 4
    }
  }, "Data: CMS CY", DATA_YEAR, " PFS  ", db.length, " codes  ", overrideCount > 0 ? overrideCount + " custom override(s)" : "No overrides"), showEditor && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("input", {
    type: "text",
    value: editSearch,
    onChange: function onChange(e) {
      return setEditSearch(e.target.value);
    },
    placeholder: "Search codes to edit...",
    autoCorrect: "off",
    autoCapitalize: "off",
    spellCheck: false,
    style: _objectSpread(_objectSpread({}, S.searchInput), {}, {
      marginTop: 10
    })
  }), /*#__PURE__*/React.createElement("div", {
    style: _objectSpread(_objectSpread({}, S.catRow), {}, {
      marginTop: 6
    })
  }, /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      return setEditCat("All");
    },
    style: editCat === "All" ? S.catBtnActive : S.catBtn
  }, "All"), categories.map(function (c) {
    return /*#__PURE__*/React.createElement("button", {
      key: c,
      onClick: function onClick() {
        return setEditCat(c);
      },
      style: editCat === c ? S.catBtnActive : S.catBtn
    }, c);
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      maxHeight: 300,
      overflowY: "auto",
      marginTop: 8,
      paddingRight: 4,
      marginRight: -4,
      scrollbarWidth: "thin",
      scrollbarColor: "var(--border-default) transparent"
    }
  }, editFiltered.slice(0, 30).map(function (cpt) {
    var orig = CPT_DATABASE_DEFAULT.find(function (c) {
      return c.code === cpt.code;
    });
    var isOverridden = !!ovr[cpt.code];
    return /*#__PURE__*/React.createElement("div", {
      key: cpt.code,
      style: {
        display: "flex",
        alignItems: "center",
        padding: "8px 0",
        borderBottom: "1px solid rgba(var(--edge-divider-rgb),0.4)",
        gap: 8
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 6,
        alignItems: "center"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 12,
        fontFamily: "JetBrains Mono",
        color: isOverridden ? "var(--accent-amber-soft)" : "var(--accent-sky)",
        fontWeight: 600
      }
    }, cpt.code), isOverridden && /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 9,
        color: "var(--accent-amber-soft)",
        background: "var(--wash-gold-strong)",
        padding: "1px 5px",
        borderRadius: 3
      }
    }, "custom")), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: "var(--text-muted)",
        marginTop: 1,
        overflow: "hidden",
        textOverflow: "ellipsis",
        whiteSpace: "nowrap"
      }
    }, cpt.friendly || cpt.desc), cpt.friendly && /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 10,
        color: "var(--text-faint)",
        marginTop: 1,
        overflow: "hidden",
        textOverflow: "ellipsis",
        whiteSpace: "nowrap"
      }
    }, cpt.desc)), /*#__PURE__*/React.createElement("input", {
      type: "text",
      inputMode: "decimal",
      value: rvuDraft && rvuDraft.code === cpt.code ? rvuDraft.text : String(cpt.wRVU),
      placeholder: orig ? String(orig.wRVU) : "",
      onFocus: function onFocus() {
        rvuEsc.current = false;
        setRvuDraft({
          code: cpt.code,
          text: String(cpt.wRVU)
        });
      },
      onChange: function onChange(e) {
        setRvuDraft({
          code: cpt.code,
          text: e.target.value.replace(/,/g, ".").replace(/[^0-9.]/g, "")
        });
      },
      onKeyDown: function onKeyDown(e) {
        if (e.key === "Enter") {
          e.target.blur();
        } else if (e.key === "Escape") {
          rvuEsc.current = true;
          e.target.blur();
        }
      },
      onBlur: function onBlur(e) {
        var t = e.target.value;
        var esc = rvuEsc.current;
        rvuEsc.current = false;
        setRvuDraft(null);
        if (!esc && t !== String(cpt.wRVU)) commitOverride(cpt.code, t);
      },
      style: _objectSpread(_objectSpread({}, S.numberInput), {}, {
        flexShrink: 0,
        width: 90,
        padding: "4px 6px",
        background: isOverridden ? "var(--wash-gold-strong)" : "var(--bg-inset)",
        border: "1px solid " + (isOverridden ? "rgba(var(--edge-warning-soft-rgb),0.3)" : "var(--border-default)"),
        borderRadius: 6,
        textAlign: "right"
      })
    }));
  }), editFiltered.length > 30 && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: "var(--text-faint)",
      padding: 8,
      textAlign: "center"
    }
  }, "Showing 30 of ", editFiltered.length, " - narrow your search")), overrideCount > 0 && /*#__PURE__*/React.createElement("button", {
    onClick: resetOverrides,
    style: _objectSpread(_objectSpread({}, S.dangerBtn), {}, {
      minWidth: 44,
      minHeight: 44,
      width: "100%",
      marginTop: 8,
      fontSize: 12,
      padding: "8px 12px"
    })
  }, "Reset All to CMS Defaults"))), /*#__PURE__*/React.createElement("div", {
    style: S.card
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: S.cardLabel
  }, "Summary Stats"), /*#__PURE__*/React.createElement(CompEye, {
    showComp: showComp,
    toggleComp: toggleComp
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 12,
      marginTop: 8
    }
  }, [["Total Cases", credCount, "var(--text-primary)"], ["Total wRVUs", tRVU.toFixed(1), "var(--text-primary)"], ["Avg wRVU/Case", avg.toFixed(2), "var(--accent-sky)"], ["Total Comp", fmtDollar(tRVU * settings.ratePerRVU, showComp), "var(--accent-green)"]].map(function (item) {
    return /*#__PURE__*/React.createElement("div", {
      key: item[0]
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: "var(--text-dim)"
      }
    }, item[0]), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 20,
        fontFamily: "JetBrains Mono",
        color: item[2],
        fontWeight: 600
      }
    }, item[1]));
  })), ncCount > 0 && /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      if (openHistory) openHistory(null);
    },
    style: {
      fontSize: 11,
      color: "var(--text-muted)",
      marginTop: 8,
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      minWidth: 44,
      minHeight: 44,
      width: "100%",
      fontFamily: "inherit",
      textAlign: "left",
      background: "none",
      border: "none"
    }
  }, /*#__PURE__*/React.createElement("span", null, "Logged, no credit: ", /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "JetBrains Mono",
      color: "var(--text-primary)",
      fontWeight: 600
    }
  }, ncRVU.toFixed(1)), " wRVU across " + ncCount + " case" + (ncCount === 1 ? "" : "s")), /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: 6,
      color: "var(--text-dim)",
      fontSize: 13,
      lineHeight: 1
    }
  }, "\u203A"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: 8,
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: expExcel,
    className: "rvu-action",
    disabled: excelBusy,
    style: _objectSpread(_objectSpread({}, S.secondaryBtn), {}, {
      padding: "10px 6px",
      flex: "1 1 auto",
      minWidth: 44,
      minHeight: 44,
      color: "var(--accent-green)",
      borderColor: "rgba(var(--edge-success-rgb),0.3)",
      opacity: excelBusy ? 0.6 : 1
    })
  }, excelBusy ? "Loading..." : "Export Excel"), /*#__PURE__*/React.createElement("button", {
    onClick: expCSV,
    style: _objectSpread(_objectSpread({}, S.secondaryBtn), {}, {
      padding: "10px 6px",
      flex: "1 1 auto",
      minWidth: 44,
      minHeight: 44
    })
  }, "Export CSV"), /*#__PURE__*/React.createElement("button", {
    onClick: expJSON,
    style: _objectSpread(_objectSpread({}, S.secondaryBtn), {}, {
      padding: "10px 6px",
      flex: "1 1 auto",
      minWidth: 44,
      minHeight: 44
    })
  }, "JSON")), /*#__PURE__*/React.createElement("div", {
    ref: backupCardRef,
    style: _objectSpread(_objectSpread({}, S.card), {}, {
      border: "1px solid rgba(var(--edge-primary-rgb),0.3)"
    })
  }, /*#__PURE__*/React.createElement("div", {
    style: S.cardLabel
  }, "Backup & Restore"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: "var(--text-muted)",
      marginTop: 4,
      lineHeight: 1.5
    }
  }, "Backups are AES-256 encrypted with your PIN. Save the file to iCloud Drive (or anywhere off this phone) and keep it private - it holds patient initials and notes."), function () {
    var due = backupNudgeDue({
      date: backupStamp.date
    }, todayLocal(), data.entries.length + (data.payShifts || []).length + dirEntriesOf(data).length);
    var txt = backupStamp.date ? "Last backup: " + fmt(backupStamp.date) + (backupStamp.how === "copy" ? " (copied code)" : backupStamp.how === "auto" ? " (automatic)" : " (file)") + (due ? " - over 2 weeks ago" : "") : "No backup recorded on this phone yet";
    // var(--global-90) is the theme-aware amber (#f59e0b dark, #8a5a00 light).
    return /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 12,
        marginTop: 6,
        color: due ? "var(--global-90)" : "var(--text-dim)",
        fontWeight: due ? 600 : 400
      }
    }, txt);
  }(), /*#__PURE__*/React.createElement("button", {
    onClick: saveBackupFile,
    className: "rvu-action",
    disabled: fileBusy,
    style: _objectSpread(_objectSpread({}, S.saveBtn), {}, {
      minWidth: 44,
      minHeight: 44,
      marginTop: 10,
      fontSize: 15,
      opacity: fileBusy ? 0.6 : 1
    })
  }, fileBusy ? "Encrypting..." : "Save Backup File"), backupFile && function () {
    var bf = backupFile,
      shareOk = canShareFile(bf.file),
      showDl = !shareOk || finePointer() || bf.shareFailed;
    return /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 8,
        padding: 10,
        borderRadius: 8,
        background: "var(--bg-inset)",
        border: "1px solid rgba(var(--edge-primary-rgb),0.3)"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 12,
        color: "var(--text-primary)",
        fontWeight: 600,
        wordBreak: "break-all"
      }
    }, "Ready: " + bf.name), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: "var(--text-muted)",
        marginTop: 2,
        lineHeight: 1.5
      }
    }, bf.count + " procedures, " + bf.shifts + " call-pay shift" + (bf.shifts === 1 ? "" : "s") + ", " + bf.kb + " KB. Choose Save to Files - iCloud Drive is best."), shareOk && /*#__PURE__*/React.createElement("button", {
      onClick: shareBackupFile,
      style: _objectSpread(_objectSpread({}, S.secondaryBtn), {}, {
        width: "100%",
        marginTop: 8,
        minWidth: 44,
        minHeight: 44,
        color: "var(--accent-sky)",
        borderColor: "rgba(var(--edge-primary-rgb),0.3)"
      })
    }, "Save / Share File"), showDl && /*#__PURE__*/React.createElement("button", {
      onClick: downloadBackupFile,
      style: _objectSpread(_objectSpread({}, S.secondaryBtn), {}, {
        width: "100%",
        marginTop: 8,
        minWidth: 44,
        minHeight: 44
      })
    }, "Download File"), bf.started && /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 8,
        overflowWrap: "anywhere"
      }
    }, /*#__PURE__*/React.createElement("div", {
      role: "status",
      style: {
        color: "var(--text-primary)",
        fontSize: 13,
        lineHeight: 1.5
      }
    }, "Download started (", bf.name, "). When the file is in your Files or Downloads, tap I have the file."), /*#__PURE__*/React.createElement("button", {
      onClick: confirmBackupFile,
      style: _objectSpread(_objectSpread({}, S.saveBtn), {}, {
        width: "100%",
        marginTop: 8,
        minHeight: 44,
        minWidth: 44
      })
    }, "I have the file")), /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        setBackupFile(null);
      },
      style: _objectSpread(_objectSpread({}, S.linkBtn), {}, {
        display: "block",
        width: "100%",
        marginTop: 6,
        minWidth: 44,
        minHeight: 44
      })
    }, "Cancel"));
  }(), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8,
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: copyBackup,
    style: _objectSpread(_objectSpread({}, S.secondaryBtn), {}, {
      minWidth: 44,
      minHeight: 44,
      flex: 1,
      color: "var(--accent-sky)",
      borderColor: "rgba(var(--edge-primary-rgb),0.3)"
    })
  }, "\uD83D\uDD12", " Copy Encrypted Backup"), /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      setShowRestore(!showRestore);
    },
    style: _objectSpread(_objectSpread({}, S.secondaryBtn), {}, {
      minWidth: 44,
      minHeight: 44,
      flex: 1
    })
  }, showRestore ? "Cancel" : "Restore")), backupStatus && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: backupManual || backupWarn ? "var(--accent-amber)" : "var(--accent-green)",
      marginTop: 6,
      textAlign: "center"
    }
  }, backupStatus), backupManual && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 6
    }
  }, /*#__PURE__*/React.createElement("textarea", {
    readOnly: true,
    value: backupManual,
    onFocus: function onFocus(e) {
      e.target.select();
    },
    style: _objectSpread(_objectSpread({}, S.notesInput), {}, {
      minHeight: 80,
      fontFamily: "JetBrains Mono"
    })
  }), /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      setBackupManual("");
      setBackupStatus("");
    },
    style: _objectSpread(_objectSpread({}, S.secondaryBtn), {}, {
      width: "100%",
      marginTop: 6,
      minWidth: 44,
      minHeight: 44
    })
  }, "Done")), showRestore && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 10
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      if (restoreFileRef.current) restoreFileRef.current.click();
    },
    style: _objectSpread(_objectSpread({}, S.secondaryBtn), {}, {
      width: "100%",
      minWidth: 44,
      minHeight: 44,
      color: "var(--accent-sky)",
      borderColor: "rgba(var(--edge-primary-rgb),0.3)"
    })
  }, "Restore from File..."), /*#__PURE__*/React.createElement("input", {
    ref: restoreFileRef,
    type: "file",
    accept: ".txt,.json,text/plain,application/json",
    style: {
      display: "none"
    },
    onChange: function onChange(e) {
      var f = e.target.files && e.target.files[0];
      e.target.value = "";
      if (f) restoreFromFile(f);
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: "var(--text-faint)",
      textAlign: "center",
      margin: "10px 0 6px"
    }
  }, "or paste a backup code"), /*#__PURE__*/React.createElement("textarea", {
    value: restoreText,
    onChange: function onChange(e) {
      setRestoreText(e.target.value);
    },
    placeholder: "Paste your backup code here...",
    style: _objectSpread(_objectSpread({}, S.notesInput), {}, {
      minHeight: 80,
      fontFamily: "JetBrains Mono"
    })
  }), /*#__PURE__*/React.createElement("button", {
    onClick: doRestore,
    className: "rvu-action",
    disabled: !restoreText.trim(),
    style: _objectSpread(_objectSpread({}, S.saveBtn), {}, {
      minWidth: 44,
      minHeight: 44,
      width: "100%",
      marginTop: 8,
      opacity: restoreText.trim() ? 1 : 0.4
    })
  }, "Restore Data"))), /*#__PURE__*/React.createElement(AutoBackup, {
    data: data,
    restoreFromText: restoreFromText
  }), /*#__PURE__*/React.createElement("div", {
    style: _objectSpread(_objectSpread({}, S.card), {}, {
      border: "1px solid rgba(var(--edge-call-rgb),0.3)"
    })
  }, /*#__PURE__*/React.createElement("div", {
    style: S.cardLabel
  }, "Share App"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: "var(--text-muted)",
      marginTop: 4,
      lineHeight: 1.5
    }
  }, "Send RVU Tracker to a colleague. Opens your device share sheet, or copies the link if unavailable."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8,
      marginTop: 10
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: doShare,
    style: _objectSpread(_objectSpread({}, S.secondaryBtn), {}, {
      minWidth: 44,
      minHeight: 44,
      flex: 1,
      color: "var(--accent-violet)",
      borderColor: "rgba(var(--edge-call-rgb),0.3)"
    })
  }, "\uD83D\uDD17", " Share App Link")), manualLink && /*#__PURE__*/React.createElement("div", {
    style: {
      color: "var(--text-primary)",
      marginTop: 6
    }
  }, "Copy this link manually", /*#__PURE__*/React.createElement("div", {
    style: {
      userSelect: "all",
      WebkitUserSelect: "text",
      overflowWrap: "anywhere",
      fontSize: 16,
      padding: "10px 0"
    }
  }, manualLink)), shareStatus && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: "var(--accent-green)",
      marginTop: 6,
      textAlign: "center"
    }
  }, shareStatus)), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: removeDuplicates,
    style: _objectSpread(_objectSpread({}, S.secondaryBtn), {}, {
      minWidth: 44,
      minHeight: 44,
      width: "100%",
      color: "var(--accent-amber-soft)",
      borderColor: "rgba(var(--edge-warning-soft-rgb),0.3)"
    })
  }, "Remove Duplicates")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 20,
      paddingTop: 16,
      borderTop: "1px solid var(--border-default)"
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: clear,
    style: _objectSpread(_objectSpread({}, S.dangerBtn), {}, {
      minWidth: 44,
      minHeight: 44,
      width: "100%"
    })
  }, "Delete All Procedures")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 16,
      textAlign: "center",
      fontSize: 11,
      color: "var(--text-faint)"
    }
  }, "App version " + (typeof ASSET_V === "string" ? ASSET_V : "?")));
}
function BackupButton(_ref2) {
  var onClick = _ref2.onClick,
    disabled = _ref2.disabled,
    main = _ref2.main,
    danger = _ref2.danger,
    left = _ref2.left,
    children = _ref2.children;
  return /*#__PURE__*/React.createElement("button", {
    onClick: onClick,
    className: "rvu-action",
    disabled: !!disabled,
    style: _objectSpread(_objectSpread({}, main ? S.saveBtn : danger ? S.dangerBtn : S.secondaryBtn), {}, {
      width: "100%",
      minWidth: 44,
      minHeight: 44,
      marginTop: 8,
      textAlign: left ? "left" : "center",
      opacity: disabled ? 0.6 : 1
    })
  }, children);
}
function BackupField(_ref3) {
  var label = _ref3.label,
    value = _ref3.value,
    setValue = _ref3.setValue;
  return /*#__PURE__*/React.createElement("input", {
    type: "text",
    value: value,
    onChange: function onChange(e) {
      setValue(e.target.value);
    },
    "aria-label": label,
    autoComplete: "off",
    autoCapitalize: "characters",
    autoCorrect: "off",
    spellCheck: false,
    style: _objectSpread(_objectSpread({}, S.searchInput), {}, {
      fontFamily: "JetBrains Mono",
      marginTop: 8
    })
  });
}
// Automatic backup card (utils.js autoBackup*, server/auto-backup.sql). Shows
// nothing until this build knows where the store is.
function AutoBackup(_ref4) {
  var data = _ref4.data,
    restoreFromText = _ref4.restoreFromText;
  var _useState83 = useState(readAutoBackup),
    _useState84 = _slicedToArray(_useState83, 2),
    st = _useState84[0],
    setSt = _useState84[1];
  var _useState85 = useState(""),
    _useState86 = _slicedToArray(_useState85, 2),
    mode = _useState86[0],
    setMode = _useState86[1]; // "", "setup" or "find"
  var _useState87 = useState(""),
    _useState88 = _slicedToArray(_useState87, 2),
    newCode = _useState88[0],
    setNewCode = _useState88[1]; // memory only, until it is turned on
  var _useState89 = useState(""),
    _useState90 = _slicedToArray(_useState89, 2),
    invite = _useState90[0],
    setInvite = _useState90[1];
  var _useState91 = useState(""),
    _useState92 = _slicedToArray(_useState91, 2),
    typed = _useState92[0],
    setTyped = _useState92[1];
  var _useState93 = useState(null),
    _useState94 = _slicedToArray(_useState93, 2),
    copies = _useState94[0],
    setCopies = _useState94[1];
  var _useState95 = useState(false),
    _useState96 = _slicedToArray(_useState95, 2),
    showCode = _useState96[0],
    setShowCode = _useState96[1];
  var _useState97 = useState(""),
    _useState98 = _slicedToArray(_useState97, 2),
    busy = _useState98[0],
    setBusy = _useState98[1];
  var _useState99 = useState(""),
    _useState100 = _slicedToArray(_useState99, 2),
    msg = _useState100[0],
    setMsg = _useState100[1];
  useEffect(function () {
    var again = function again() {
      setSt(readAutoBackup());
    };
    window.addEventListener("rvu-auto-backup", again);
    return function () {
      window.removeEventListener("rvu-auto-backup", again);
    };
  }, []);
  if (!autoBackupAvailable()) return null;
  var OFFLINE = "Could not reach the backup store. Check your connection and try again.";
  var small = {
    fontSize: 12,
    color: "var(--text-muted)",
    marginTop: 6,
    lineHeight: 1.5
  };
  var run = function run(label, job) {
    if (busy) return;
    setBusy(label);
    setMsg("");
    job()["catch"](function () {
      setMsg(OFFLINE);
    }).then(function () {
      setBusy("");
    });
  };
  var close = function close() {
    setMode("");
    setNewCode("");
    setInvite("");
    setTyped("");
    setMsg("");
  };
  var sent = function sent(result) {
    setMsg(result === "sent" ? "Backed up." : result === "empty" ? "Nothing to back up yet. The first copy goes after you log something." : result === "unready" ? "This copy of the app may be out of date. Reload it and try again." : result === "refused" ? "The backup store did not accept the copy. Save a backup file for now." : result === "offline" ? OFFLINE : "");
  };
  var send = function send(smallerOk) {
    run("Backing up...", function () {
      return autoBackupSend(data, {
        force: true,
        smallerOk: smallerOk
      }).then(sent);
    });
  };
  var startSetup = function startSetup() {
    close();
    setNewCode(newRecoveryCode());
    setMode("setup");
  };
  var copyCode = function copyCode(code) {
    var no = function no() {
      setMsg("Couldn't copy. Select the code and copy it.");
    };
    if (!navigator.clipboard || !navigator.clipboard.writeText) {
      no();
      return;
    }
    navigator.clipboard.writeText(recoveryCodeShow(code)).then(function () {
      setMsg("Recovery code copied. Paste it somewhere off this phone.");
    }, no);
  };
  var turnOn = function turnOn() {
    if (typed.trim().toUpperCase() !== newCode.slice(-4)) {
      setMsg("The last 4 characters do not match. Check the copy you saved.");
      return;
    }
    run("Turning on...", function () {
      return autoBackupOpen(newCode, invite).then(function (out) {
        if (!out || !out.ok) {
          setMsg("That setup code did not work. Check it and try again.");
          return;
        }
        if (!autoBackupConnect(newCode)) {
          setMsg("This phone could not save the setting. Free up space and try again.");
          return;
        }
        close();
        return autoBackupSend(data, {
          force: true
        }).then(sent);
      });
    });
  };
  var openCopies = function openCopies(code) {
    return autoBackupList(code).then(function (list) {
      if (!Array.isArray(list)) {
        setCopies(null);
        return false;
      }
      setCopies(list);
      return true;
    });
  };
  var find = function find() {
    var code = recoveryCodeClean(typed);
    if (!code) {
      setMsg("A recovery code has 32 letters and numbers. Check what you typed.");
      return;
    }
    run("Looking...", function () {
      return openCopies(code).then(function (ok) {
        if (!ok) {
          setMsg("No backup matches that code.");
          return;
        }
        if (!autoBackupConnect(code)) {
          setMsg("This phone could not save the setting. Free up space and try again.");
          return;
        }
        close();
      });
    });
  };
  var when = function when(at) {
    return new Date(at).toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit"
    });
  };
  var restore = function restore(c) {
    run("Opening the copy...", function () {
      return autoBackupLoad(st.code, c.id).then(function (copy) {
        restoreFromText(JSON.stringify(autoBackupMerge(copy, data)), "code", "the automatic copy of " + when(c.at) + " (no patient initials or case notes, except for cases still on this phone)");
      });
    });
  };
  var turnOff = function turnOff() {
    if (!confirm("Turn off automatic backup on this phone? The copies stay, and only your recovery code opens them. Make sure you have it saved somewhere else.")) return;
    autoBackupForget();
    setCopies(null);
    setShowCode(false);
    setMsg("");
  };
  var erase = function erase() {
    if (!confirm("Delete every automatic copy and turn this off? The copies cannot be brought back. What is on this phone stays.")) return;
    run("Deleting...", function () {
      return autoBackupDeleteAll(st.code).then(function () {
        autoBackupForget();
        setCopies(null);
        setShowCode(false);
        setMsg("The automatic copies were deleted.");
      });
    });
  };
  var problem = !st ? "" : st.error === "smaller" ? "Paused: this phone holds far fewer items (" + backupItemCount(data) + ") than the last copy (" + st.items + "). The earlier copies are safe. If something is missing here, restore a copy." : st.error === "unknown" ? "The backup store no longer has these copies. Turn this off, then set it up again." : st.error === "refused" ? "The last copy was not accepted. Save a backup file for now." : st.error === "offline" ? "The last try did not get through. It tries again after your next change or when you reopen the app." : "";
  var codeBox = function codeBox(code) {
    return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        userSelect: "all",
        WebkitUserSelect: "text",
        overflowWrap: "anywhere",
        fontFamily: "JetBrains Mono",
        fontSize: 16,
        lineHeight: 1.6,
        color: "var(--text-primary)",
        padding: 10,
        marginTop: 8,
        borderRadius: 8,
        background: "var(--bg-inset)",
        border: "1px solid var(--border-default)"
      }
    }, recoveryCodeShow(code)), /*#__PURE__*/React.createElement(BackupButton, {
      onClick: function onClick() {
        copyCode(code);
      }
    }, "Copy Recovery Code"));
  };
  return /*#__PURE__*/React.createElement("div", {
    style: _objectSpread(_objectSpread({}, S.card), {}, {
      border: "1px solid rgba(var(--edge-primary-rgb),0.3)"
    })
  }, /*#__PURE__*/React.createElement("div", {
    style: S.cardLabel
  }, "Automatic Backup"), /*#__PURE__*/React.createElement("div", {
    style: small
  }, "Keeps locked copies off this phone, sent by itself after changes. Patient initials and case notes are left out; the backup file above still has them. Only your recovery code opens the copies."), st && /*#__PURE__*/React.createElement("div", {
    style: _objectSpread(_objectSpread({}, small), {}, {
      color: "var(--text-primary)"
    })
  }, st.date ? "On. Last copy: " + fmt(st.date) + (st.time ? ", " + st.time : "") + "." : "On. No copy sent from this phone yet."), problem && /*#__PURE__*/React.createElement("div", {
    role: "alert",
    style: _objectSpread(_objectSpread({}, small), {}, {
      color: "var(--global-90)",
      fontWeight: 600
    })
  }, problem), !st && !mode && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(BackupButton, {
    onClick: startSetup
  }, "Set Up Automatic Backup"), /*#__PURE__*/React.createElement(BackupButton, {
    onClick: function onClick() {
      close();
      setMode("find");
    }
  }, "I Have a Recovery Code")), !st && mode === "setup" && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: small
  }, "1. Save this recovery code somewhere off this phone, such as a password manager or on paper. If you lose both the phone and the code, no one can open your copies."), codeBox(newCode), /*#__PURE__*/React.createElement("div", {
    style: _objectSpread(_objectSpread({}, small), {}, {
      marginTop: 12
    })
  }, "2. From the copy you saved, type the last 4 characters."), /*#__PURE__*/React.createElement(BackupField, {
    label: "Last 4 characters of the recovery code",
    value: typed,
    setValue: setTyped
  }), /*#__PURE__*/React.createElement("div", {
    style: _objectSpread(_objectSpread({}, small), {}, {
      marginTop: 12
    })
  }, "3. Type the setup code you were given."), /*#__PURE__*/React.createElement(BackupField, {
    label: "Setup code",
    value: invite,
    setValue: setInvite
  }), /*#__PURE__*/React.createElement(BackupButton, {
    main: true,
    onClick: turnOn,
    disabled: !!busy || !typed.trim() || !invite.trim()
  }, busy || "Turn On"), /*#__PURE__*/React.createElement(BackupButton, {
    onClick: close,
    disabled: !!busy
  }, "Cancel")), !st && mode === "find" && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: small
  }, "Type or paste the recovery code. This phone then lists the copies and keeps backing up to the same place."), /*#__PURE__*/React.createElement(BackupField, {
    label: "Recovery code",
    value: typed,
    setValue: setTyped
  }), /*#__PURE__*/React.createElement(BackupButton, {
    main: true,
    onClick: find,
    disabled: !!busy || !typed.trim()
  }, busy || "Find My Copies"), /*#__PURE__*/React.createElement(BackupButton, {
    onClick: close,
    disabled: !!busy
  }, "Cancel")), st && /*#__PURE__*/React.createElement("div", null, st.error === "smaller" && /*#__PURE__*/React.createElement(BackupButton, {
    onClick: function onClick() {
      if (confirm("Back up this phone as it is now? The earlier copies stay in the list for now.")) send(true);
    },
    disabled: !!busy
  }, "Back Up Anyway"), st.error !== "smaller" && /*#__PURE__*/React.createElement(BackupButton, {
    onClick: function onClick() {
      send(false);
    },
    disabled: !!busy
  }, busy || "Back Up Now"), /*#__PURE__*/React.createElement(BackupButton, {
    onClick: function onClick() {
      if (copies) {
        setCopies(null);
        return;
      }
      run("Looking...", function () {
        return openCopies(st.code).then(function (ok) {
          if (!ok) setMsg("The backup store has no copies for this phone's code.");
        });
      });
    },
    disabled: !!busy
  }, copies ? "Hide Copies" : "Restore a Copy"), copies && copies.length === 0 && /*#__PURE__*/React.createElement("div", {
    style: small
  }, "No copies yet."), copies && copies.map(function (c) {
    return /*#__PURE__*/React.createElement(BackupButton, {
      key: c.id,
      onClick: function onClick() {
        restore(c);
      },
      disabled: !!busy,
      left: true
    }, when(c.at) + " \xB7 " + c.items + " items" + (c.device === st.device ? "" : " \xB7 another phone"));
  }), /*#__PURE__*/React.createElement(BackupButton, {
    onClick: function onClick() {
      setShowCode(!showCode);
    }
  }, showCode ? "Hide Recovery Code" : "Show Recovery Code"), showCode && codeBox(st.code), /*#__PURE__*/React.createElement(BackupButton, {
    onClick: turnOff,
    disabled: !!busy
  }, "Turn Off"), /*#__PURE__*/React.createElement(BackupButton, {
    onClick: erase,
    disabled: !!busy,
    danger: true
  }, "Delete All Copies")), (msg || busy && st) && /*#__PURE__*/React.createElement("div", {
    role: "status",
    style: _objectSpread(_objectSpread({}, small), {}, {
      color: "var(--text-primary)",
      textAlign: "center"
    })
  }, msg || busy));
}
