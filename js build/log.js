"use strict";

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
// LOG PROCEDURE
// =======================================
function LogProc(_ref) {
  var data = _ref.data,
    db = _ref.db,
    cptMap = _ref.cptMap,
    categories = _ref.categories,
    upd = _ref.upd,
    setView = _ref.setView,
    showUndo = _ref.showUndo,
    openCallPay = _ref.openCallPay,
    logDraft = _ref.logDraft,
    setLogBar = _ref.setLogBar;
  // An unsaved encounter survives switching tabs: App owns a MEMORY-ONLY
  // draft ref (never written to storage); these lazy initialisers read it and
  // the effect below keeps it current. Saving or emptying the form clears it.
  var dr = logDraft && logDraft.current;
  var _useState = useState(function () {
      return dr ? dr.date : todayLocal();
    }),
    _useState2 = _slicedToArray(_useState, 2),
    date = _useState2[0],
    setDate = _useState2[1];
  var _useState3 = useState(function () {
      return dr ? dr.patientId : "";
    }),
    _useState4 = _slicedToArray(_useState3, 2),
    patientId = _useState4[0],
    setPatientId = _useState4[1];
  var _useState5 = useState(function () {
      return dr ? dr.procs : [{
        id: 1,
        code: null,
        search: "",
        mods: []
      }];
    }),
    _useState6 = _slicedToArray(_useState5, 2),
    procs = _useState6[0],
    setProcs = _useState6[1];
  var _useState7 = useState(function () {
      return dr ? dr.notes : "";
    }),
    _useState8 = _slicedToArray(_useState7, 2),
    notes = _useState8[0],
    setNotes = _useState8[1];
  var _useState9 = useState(false),
    _useState10 = _slicedToArray(_useState9, 2),
    saved = _useState10[0],
    setSaved = _useState10[1]; // false, or the frozen "Logged ..." line the save bar shows in the 1.2s post-save window (truthiness reads only)
  var _useState11 = useState(function () {
      return dr ? dr.activeProc : 0;
    }),
    _useState12 = _slicedToArray(_useState11, 2),
    activeProc = _useState12[0],
    setActiveProc = _useState12[1];
  var _useState13 = useState("All"),
    _useState14 = _slicedToArray(_useState13, 2),
    cat = _useState14[0],
    setCat = _useState14[1];
  // Favorites show when the ACTIVE procedure is empty (as after addProc).
  var _useState15 = useState(function () {
      var ap = dr ? dr.procs[dr.activeProc] || dr.procs[0] : null;
      return !(ap && (ap.code || ap.search));
    }),
    _useState16 = _slicedToArray(_useState15, 2),
    showFavs = _useState16[0],
    setShowFavs = _useState16[1];
  var _useState17 = useState(function () {
      return dr ? dr.call : false;
    }),
    _useState18 = _slicedToArray(_useState17, 2),
    isCall = _useState18[0],
    setIsCall = _useState18[1];
  // Call site pick (7b): "" (none yet), a site id, or CALL_SITE_OTHER. Only the
  // id is kept; the site is looked up again on every render and in save().
  var _useState19 = useState(function () {
      return dr && dr.call && typeof dr.callSite === "string" ? dr.callSite : "";
    }),
    _useState20 = _slicedToArray(_useState19, 2),
    callSite = _useState20[0],
    setCallSite = _useState20[1];
  var _useState21 = useState(false),
    _useState22 = _slicedToArray(_useState21, 2),
    creditOfferHidden = _useState22[0],
    setCreditOfferHidden = _useState22[1]; // "Keep credit" (this Log visit)
  // The lead-code card's "Keep as is": the signature (seqSig below) of the
  // case it was tapped for, or "". Parked in the draft so it survives a tab
  // switch; the post-save reset clears it (never remembered after a save).
  var _useState23 = useState(function () {
      return dr && typeof dr.seqKept === "string" ? dr.seqKept : "";
    }),
    _useState24 = _slicedToArray(_useState23, 2),
    seqKept = _useState24[0],
    setSeqKept = _useState24[1];
  // The hernia picker's card (under the search box): null when closed, else
  // { id, kind, size } - the procedure row it is open for and the type and
  // size chosen there. Keyed to the row, so another Proc tab, + Add, an "Also
  // add?" or mesh tap (a new row, made active) and the post-save reset (a new
  // row) close it. Memory only: never parked in the draft.
  var _useState25 = useState(null),
    _useState26 = _slicedToArray(_useState25, 2),
    herniaOpen = _useState26[0],
    setHerniaOpen = _useState26[1];
  // Procedure templates: PRE-FILL only. applyTemplate composes the exact
  // state manual entry writes (selectCode / companion addSuggestion draft
  // shapes) and then STOPS - it never saves, never touches the save
  // guards, and never adds a second save path.
  var _useState27 = useState(null),
    _useState28 = _slicedToArray(_useState27, 2),
    tplNotice = _useState28[0],
    setTplNotice = _useState28[1]; // { text, warn }
  var _useState29 = useState(false),
    _useState30 = _slicedToArray(_useState29, 2),
    tplSaving = _useState30[0],
    setTplSaving = _useState30[1];
  var _useState31 = useState(""),
    _useState32 = _slicedToArray(_useState31, 2),
    tplName = _useState32[0],
    setTplName = _useState32[1];
  var _useState33 = useState(""),
    _useState34 = _slicedToArray(_useState33, 2),
    tplNote = _useState34[0],
    setTplNote = _useState34[1];
  var scanning = useRef(false);
  var scanAbort = useRef(null);
  var _useState35 = useState(""),
    _useState36 = _slicedToArray(_useState35, 2),
    scanStatus = _useState36[0],
    setScanStatus = _useState36[1];
  var _useState37 = useState(""),
    _useState38 = _slicedToArray(_useState37, 2),
    scanError = _useState38[0],
    setScanError = _useState38[1];
  var cancelScan = function cancelScan() {
    if (scanAbort.current) {
      try {
        scanAbort.current.abort();
      } catch (e) {}
      scanAbort.current = null;
    }
    scanning.current = false;
    setScanStatus("");
    setScanError("Scan cancelled.");
    setTimeout(function () {
      setScanError("");
    }, 3000);
  };
  var fetchWithTimeout = function fetchWithTimeout(url, opts, timeoutMs) {
    var controller = new AbortController();
    scanAbort.current = controller;
    opts.signal = controller.signal;
    var timer = setTimeout(function () {
      controller.abort();
    }, timeoutMs || 90000);
    return fetch(url, opts).then(function (res) {
      clearTimeout(timer);
      if (!res.ok) {
        // utils.js scanHttpErrorText: what to do, by status and error type.
        return res.json()["catch"](function () {
          return null;
        }).then(function (body) {
          throw new Error(scanHttpErrorText(res.status, body && body.error));
        });
      }
      return res.json();
    })["catch"](function (err) {
      clearTimeout(timer);
      if (err.name === "AbortError") throw new Error("Request timed out or was cancelled. Try a smaller/clearer image.");
      throw err;
    });
  };

  // Compress image if base64 exceeds ~4.5MB (the Claude API allows 10 MB per
  // image as base64, Amazon Bedrock 5 MB: 4.5MB keeps a margin for both)
  var MAX_IMG_B64 = 4.5 * 1024 * 1024; // 4.5MB in base64 chars (~3.3MB raw)
  var compressImage = function compressImage(dataURL, callback, statusFn) {
    var b64 = dataURL.split(",")[1];
    // Send the file's own type; any other type is re-encoded as JPEG below.
    var srcType = dataURL.slice(5, dataURL.indexOf(";"));
    var sendable = ["image/jpeg", "image/png", "image/gif", "image/webp"].indexOf(srcType) !== -1;
    if (b64.length <= MAX_IMG_B64 && sendable) {
      callback(b64, srcType);
      return;
    }
    if (statusFn) statusFn("Compressing image...");
    var img = new Image();
    img.onload = function () {
      var maxDim = 2048;
      var w = img.width,
        h = img.height;
      // Scale down if needed
      if (w > maxDim || h > maxDim) {
        var scale = maxDim / Math.max(w, h);
        w = Math.round(w * scale);
        h = Math.round(h * scale);
      }
      var canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      var ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, w, h);
      // Try quality levels until under limit
      var qualities = [0.85, 0.7, 0.5, 0.35, 0.2];
      for (var qi = 0; qi < qualities.length; qi++) {
        var compressed = canvas.toDataURL("image/jpeg", qualities[qi]);
        var compB64 = compressed.split(",")[1];
        if (compB64.length <= MAX_IMG_B64) {
          callback(compB64, "image/jpeg");
          return;
        }
      }
      // Last resort: scale down further
      var scale2 = 0.5;
      canvas.width = Math.round(w * scale2);
      canvas.height = Math.round(h * scale2);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      var final64 = canvas.toDataURL("image/jpeg", 0.5).split(",")[1];
      callback(final64, "image/jpeg");
    };
    img.onerror = function () {
      // If image load fails, send original and let API error naturally
      callback(b64, "image/jpeg");
    };
    img.src = dataURL;
  };
  var imgRef = useRef(null);
  var clinicRef = useRef(null);
  var inpatientRef = useRef(null);
  var _useState39 = useState(false),
    _useState40 = _slicedToArray(_useState39, 2),
    hipaaAck = _useState40[0],
    setHipaaAck = _useState40[1];
  var _useState41 = useState(false),
    _useState42 = _slicedToArray(_useState41, 2),
    showHipaaWarn = _useState42[0],
    setShowHipaaWarn = _useState42[1];
  var _useState43 = useState(false),
    _useState44 = _slicedToArray(_useState43, 2),
    showModHelp = _useState44[0],
    setShowModHelp = _useState44[1];
  var pendingScanType = useRef(null);
  var nextId = useRef(dr && dr.nextId ? dr.nextId : 2);
  // Synchronous double-save lock: a fast double-tap fires both clicks before
  // React re-renders, so the `saved` state alone is a stale closure - the ref
  // is the real guard.
  var savingRef = useRef(false);
  var resetTimer = useRef(null); // the 1.2s post-save reset
  var afterSaveRef = useRef(false); // set by the post-save reset; the next case's first code dismisses the old Undo
  var mountedRef = useRef(true);
  // Leaving Log during the post-save window: cancel the reset and drop the
  // draft, so the encounter just saved can never come back pre-filled (a
  // duplicate-save / wrong-patient risk).
  useEffect(function () {
    mountedRef.current = true;
    return function () {
      mountedRef.current = false;
      if (resetTimer.current) {
        clearTimeout(resetTimer.current);
        resetTimer.current = null;
        if (logDraft) logDraft.current = null;
      }
    };
  }, []);
  // Keep App's memory-only draft current. Only real content (codes, a search,
  // initials, notes, the Call toggle) keeps a draft - a date on its own does
  // NOT, so a stale date can never carry into a later case after a save.
  // Skipped while a save is pending (save() already cleared the draft).
  // The card's Keep as is (seqKept) rides along but never keeps a draft.
  useEffect(function () {
    if (!logDraft || savingRef.current) return;
    var empty = !procs.some(function (p) {
      return p.code || p.search;
    }) && !notes && !patientId && !isCall;
    logDraft.current = empty ? null : {
      date: date,
      patientId: patientId,
      procs: procs,
      notes: notes,
      activeProc: activeProc,
      call: isCall,
      callSite: callSite,
      nextId: nextId.current,
      seqKept: seqKept
    };
  }, [date, patientId, procs, notes, activeProc, isCall, callSite, seqKept]);
  var favorites = data.favorites || [];
  var favCodes = useMemo(function () {
    return favorites.map(function (code) {
      return cptMap[code];
    }).filter(function (c) {
      return c;
    });
  }, [favorites, cptMap]);

  // Usage counts for each CPT code
  var usageCounts = useMemo(function () {
    var counts = {};
    (data.entries || []).forEach(function (e) {
      counts[e.cptCode] = (counts[e.cptCode] || 0) + 1;
    });
    return counts;
  }, [data.entries]);

  // Most-used codes (top 8 that aren't already in favorites)
  var mostUsed = useMemo(function () {
    var sorted = Object.entries(usageCounts).filter(function (pair) {
      return cptMap[pair[0]] && !favorites.includes(pair[0]);
    }).sort(function (a, b) {
      return b[1] - a[1];
    }).slice(0, 8).map(function (pair) {
      return cptMap[pair[0]];
    });
    return sorted;
  }, [usageCounts, cptMap, favorites]);
  var toggleFav = function toggleFav(code) {
    upd(function (prev) {
      var favs = prev.favorites || [];
      if (favs.includes(code)) {
        return _objectSpread(_objectSpread({}, prev), {}, {
          favorites: favs.filter(function (c) {
            return c !== code;
          })
        });
      } else {
        return _objectSpread(_objectSpread({}, prev), {}, {
          favorites: favs.concat([code])
        });
      }
    });
  };
  var moveFav = function moveFav(code, direction) {
    upd(function (prev) {
      var favs = (prev.favorites || []).slice();
      var idx = favs.indexOf(code);
      if (idx === -1) return prev;
      var newIdx = idx + direction;
      if (newIdx < 0 || newIdx >= favs.length) return prev;
      var temp = favs[newIdx];
      favs[newIdx] = favs[idx];
      favs[idx] = temp;
      return _objectSpread(_objectSpread({}, prev), {}, {
        favorites: favs
      });
    });
  };
  var isFav = function isFav(code) {
    return favorites.includes(code);
  };
  var cur = procs[activeProc] || procs[0];
  var curSearch = cur.search;
  var curSel = cur.code ? cptMap[cur.code] : null;
  var curMods = cur.mods;

  // A stable ref runs when the strip comes back, not on every keystroke.
  // Move just this strip. scrollIntoView could also move the page.
  var revealCategory = useCallback(function (row) {
    if (!row) return;
    var chip = row.querySelector('[aria-pressed="true"]');
    if (!chip) return;
    var frame = row.getBoundingClientRect();
    var box = chip.getBoundingClientRect();
    if (box.left < frame.left || box.width > frame.width) row.scrollLeft += Math.floor(box.left - frame.left);else if (box.right > frame.right) row.scrollLeft += Math.ceil(box.right - frame.right);
  }, []);
  var filtered = useMemo(function () {
    var items = db;
    if (cat !== "All") items = items.filter(function (c) {
      return c.category === cat;
    });
    if (curSearch.trim()) {
      var q = curSearch.trim();
      // Same matches, ranked: exact code, code prefix, then the codes that
      // hold fewer typed words only in weak ("~") search words, your
      // most-used codes, favorites, short words (3 characters or fewer, not
      // all digits) as whole words, then at a word start, then CPT order
      // (utils.js rankCPTMatches).
      items = rankCPTMatches(items.filter(function (c) {
        return matchesCPTQuery(c, q);
      }), q, usageCounts, favorites);
    }
    return items;
    // `favorites` is deliberately NOT a dependency: starring a row in the
    // results must not re-rank the list under the user's finger (the next
    // tap would land on a neighbouring code). New favorites apply the next
    // time the search, category or database changes.
  }, [curSearch, cat, db, usageCounts]);
  var updateProc = function updateProc(idx, updates) {
    setProcs(function (prev) {
      return prev.map(function (p, i) {
        return i === idx ? Object.assign({}, p, updates) : p;
      });
    });
  };
  var selectCode = function selectCode(cpt) {
    updateProc(activeProc, {
      code: cpt.code,
      search: cpt.code + " - " + (cpt.friendly || cpt.desc)
    });
  };

  // Picking a code or typing hides the favorites list (setShowFavs(false));
  // every way back to an empty draft must bring it back, or the next case
  // starts on the first 20 codes in CMS order instead of the user's favorites.
  var showFavList = function showFavList() {
    setShowFavs(true);
    setCat("All");
  };
  var clearCode = function clearCode() {
    updateProc(activeProc, {
      code: null,
      search: "",
      mods: []
    });
    showFavList();
  };
  var toggleMod = function toggleMod(mc) {
    var newMods = curMods.includes(mc) ? curMods.filter(function (m) {
      return m !== mc;
    }) : curMods.concat([mc]);
    updateProc(activeProc, {
      mods: newMods
    });
  };
  var addProc = function addProc() {
    var newP = {
      id: nextId.current++,
      code: null,
      search: "",
      mods: []
    };
    setProcs(function (prev) {
      return prev.concat([newP]);
    });
    setActiveProc(procs.length);
    showFavList();
  };

  // An "Also add?" chip or a hernia picker mesh line: a NEW procedure row
  // with that code, made active - the current row is never touched. One
  // writer for both (check.js Log hernia picker P1).
  var addSuggestion = function addSuggestion(s) {
    var newP = {
      id: nextId.current++,
      code: s.code,
      search: s.code + " - " + (s.friendly || s.desc),
      mods: []
    };
    setProcs(function (prev) {
      return prev.concat([newP]);
    });
    setActiveProc(procs.length);
  };

  // Hernia picker, under the search box. utils.js herniaPickerFor decides
  // when it shows (a picked code of the twelve, or a ventral hernia search)
  // and gives the grid, each code's wRVU from the code map, and the mesh
  // add-ons; Log only wires it. A big button picks exactly as a search
  // result does, and a mesh line adds a row as an "Also add?" chip does
  // (check.js Log hernia picker P1-P4). For a few minutes after a deploy a
  // phone can hold this file beside the old utils.js, which has no helper:
  // the picker then simply does not show. It is hidden in the post-save
  // window (as the lead-code card is), and it closes when the active row
  // changes (a Proc tab, + Add, a mesh line or the post-save reset), so
  // going back to a row never finds it open.
  var herniaOk = typeof herniaPickerFor === "function";
  var herniaOn = herniaOk && !saved;
  var hernia = herniaOn ? herniaPickerFor(cptMap, cur.code, curSearch) : null;
  var herniaCard = herniaOn && !!hernia && !!herniaOpen && herniaOpen.id === cur.id;
  useEffect(function () {
    setHerniaOpen(null);
  }, [cur.id]);
  // The mesh lines: on a row whose code is one of the twelve, each add-on the
  // case does not hold yet (as "Also add?" skips a code already typed).
  var herniaClean = herniaCard && !!hernia.at && !!hernia.clean && !procs.some(function (p) {
    return p.code === hernia.clean.code;
  });
  var herniaInfected = herniaCard && !!hernia.at && !!hernia.infected && !procs.some(function (p) {
    return p.code === hernia.infected.code;
  });

  // Apply a template: resolve codes against the CURRENT db (correct across
  // yearly CPT updates), fill the first empty draft, append the rest as new
  // drafts - the identical shapes selectCode and the companion-chip
  // addSuggestion write, same nextId counter. Codes missing from the db are
  // listed in a visible notice; known ones still apply; nothing is zeroed.
  // Duplicates are applied literally (visible in the Encounter Summary
  // before save, exactly like manual double-entry). Default note fills only
  // an empty note field. Then it STOPS - save and its guards are untouched.
  var applyTemplate = function applyTemplate(tpl) {
    var known = [];
    var missing = [];
    tpl.codes.forEach(function (code) {
      var info = cptMap[code];
      if (info) known.push(info);else missing.push(code);
    });
    if (known.length > 0) {
      var next = procs.slice();
      var lastIdx = activeProc;
      known.forEach(function (info) {
        var draft = {
          code: info.code,
          search: info.code + " - " + (info.friendly || info.desc),
          mods: []
        };
        var emptyIdx = -1;
        for (var i = 0; i < next.length; i++) {
          if (!next[i].code) {
            emptyIdx = i;
            break;
          }
        }
        if (emptyIdx !== -1) {
          next[emptyIdx] = Object.assign({}, next[emptyIdx], draft);
          lastIdx = emptyIdx;
        } else {
          next = next.concat([Object.assign({
            id: nextId.current++
          }, draft)]);
          lastIdx = next.length - 1;
        }
      });
      setProcs(next);
      setActiveProc(lastIdx);
      setShowFavs(false);
    }
    if (tpl.note && !notes.trim()) setNotes(tpl.note);
    if (missing.length > 0) {
      setTplNotice({
        warn: true,
        text: '"' + tpl.name + '": ' + known.length + " code" + (known.length === 1 ? "" : "s") + " added. Not in the current database, skipped: " + missing.join(", ")
      });
    } else if (known.length > 0) {
      setTplNotice(null);
    } else {
      setTplNotice({
        warn: true,
        text: '"' + tpl.name + '": none of its codes are in the current database - nothing added.'
      });
    }
  };
  var openTplForm = function openTplForm() {
    setTplName("");
    setTplNote(notes); // VISIBLE prefill - edit or clear before saving
    setTplSaving(true);
  };
  var saveTemplate = function saveTemplate() {
    var name = tplName.trim();
    var codes = procs.filter(function (p) {
      return p.code;
    }).map(function (p) {
      return p.code;
    });
    if (!name || codes.length === 0) return;
    var t = {
      id: "tpl-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 6),
      name: name,
      codes: codes
    };
    var dn = tplNote.trim();
    if (dn) t.note = dn;
    upd(function (prev) {
      return _objectSpread(_objectSpread({}, prev), {}, {
        templates: (prev.templates || []).concat([t])
      });
    });
    setTplSaving(false);
    setTplNotice({
      warn: false,
      text: 'Template "' + name + '" saved (' + codes.length + " code" + (codes.length === 1 ? "" : "s") + ")."
    });
  };
  var removeProc = function removeProc(idx) {
    if (procs.length <= 1) return;
    setProcs(function (prev) {
      return prev.filter(function (_, i) {
        return i !== idx;
      });
    });
    if (activeProc >= idx && activeProc > 0) setActiveProc(activeProc - 1);
  };
  var calcProcRVU = function calcProcRVU(p) {
    var info = p.code ? cptMap[p.code] : null;
    return info ? calcAdj(info.wRVU, p.mods) : 0;
  };
  var totalRVU = procs.reduce(function (sum, p) {
    return sum + calcProcRVU(p);
  }, 0);
  var canSave = procs.some(function (p) {
    return p.code;
  });
  // Call site + credit (7b). Credit comes from the SAME writer save() uses
  // (utils.js entryWithCall), run on a preview: every procedure of the
  // encounter shares its date and site, so one preview decides them all.
  var callSites = data.paySites || [];
  var pickedSite = isCall ? paySiteById(callSites, callSite) : null;
  var siteGone = isCall && callSite !== "" && callSite !== CALL_SITE_OTHER && !pickedSite;
  var needSite = isCall && (callSites.length > 0 || siteGone) && !pickedSite && callSite !== CALL_SITE_OTHER;
  var encPreview = function encPreview(v) {
    return entryWithCall({
      date: date,
      adjustedRVU: v
    }, null, isCall, callSite, callSites, true);
  };
  var pvAll = encPreview(totalRVU);
  var ncNow = isNoCredit(pvAll),
    credRVU = creditedRVU(pvAll),
    ncRVUNow = noCreditRVU(pvAll);
  var totalComp = credRVU * data.settings.ratePerRVU;
  var saveReady = isYMD(date) && !needSite;
  // Sticky save bar (end of render). PINNED once the active procedure has a
  // code, and through the post-save window; while a code is being picked
  // (+ Add list) it sits in flow at the page end so it never covers list rows.
  // While pinned, App lifts the undo toast above it (app.js) so Undo never
  // sits on Save; otherwise the toast keeps its old spot (bottom 64).
  var barPinned = !!(saved || canSave && curSel);
  useEffect(function () {
    if (setLogBar) setLogBar(barPinned);
    return function () {
      if (setLogBar) setLogBar(false);
    };
  }, [barPinned]);
  // After a save, the NEXT case's first code dismisses the previous case's
  // Undo (Call Pay precedent, callpay.js openNew/openEdit): an Undo left up
  // would float over the next case's controls. History can still delete it.
  useEffect(function () {
    if (canSave && afterSaveRef.current) {
      afterSaveRef.current = false;
      if (showUndo) showUndo(null);
    }
  }, [canSave]);
  // Lead-code card (under the Encounter Summary). The case is the typed rows,
  // then the saved cases of the same date and exactly the same initials
  // (History's encounter). Every decision is a utils.js helper; this wiring
  // runs by value in check.js Log card C3, and only a tap on the card's
  // Apply / Use this order changes the rows' modifiers (C1, C4). For a few
  // minutes after a deploy a phone can hold this file beside the old
  // utils.js, which has the lead-code function but none of the helpers: the
  // card then simply does not show.
  var seqOk = typeof caseLinesFromRows === "function" && typeof caseSavedMates === "function" && typeof caseCardPlan === "function" && typeof caseApplyOrder === "function" && typeof caseCardTotals === "function";
  var seqOn = seqOk && !saved && canSave;
  var seqMates = seqOn ? caseSavedMates(data.entries, date, patientId) : [];
  var seqR = seqOn ? proposeCaseModifiers(caseLinesFromRows(procs, cptMap).concat(seqMates)) : null;
  var seqPlan = seqOn ? caseCardPlan(seqR, procs.length) : null;
  // Typed lines count as the Encounter Summary totals them (a no-credit
  // encounter's too, marked "no credit"); each saved case adds its figure in
  // the same column - its no-credit figure while this encounter earns no
  // credit (ncNow), else its credited one.
  var seqTot = seqOn ? caseCardTotals(seqR, procs.length, seqMates, ncNow) : null;
  // Keep as is hides the card for these codes and modifiers: the typed rows'
  // codes and modifiers (a row with neither does not count) and the saved
  // cases' ids, codes and modifiers. Any change brings the card back.
  var seqSig = seqOn ? JSON.stringify(procs.filter(function (p) {
    return p.code || p.mods && p.mods.length;
  }).map(function (p) {
    return [p.code, p.mods];
  }).concat(seqMates.map(function (m) {
    return [m.id, m.code, m.modifiers];
  }))) : "";
  var seqShow = seqOn && !!seqTot && seqPlan.show !== "nothing" && seqSig !== seqKept;
  var seqHint = seqShow && seqPlan.needsTap; // the save bar's "sequencing suggested"
  var creditOffer = pickedSite && callNoCreditDate(date) ? payCreditOffers(callSites).filter(function (o) {
    return o.site.id === pickedSite.id;
  })[0] || null : null;
  var applySiteRule = function applySiteRule() {
    if (!creditOffer || !confirm(payCreditConfirm([creditOffer]))) return;
    var id = creditOffer.site.id;
    upd(function (prev) {
      return _objectSpread(_objectSpread({}, prev), {}, {
        paySites: payApplyNoCredit(prev.paySites || [], [id])
      });
    });
  };

  // --- Robust JSON extraction from AI responses ---
  var extractJSON = function extractJSON(raw) {
    // Strip markdown fences
    var text = raw.replace(/```json\s*/gi, "").replace(/```\s*/g, "").trim();
    // Try direct parse first
    try {
      return JSON.parse(text);
    } catch (e) {}
    // Find first { and last } to extract JSON object
    var start = text.indexOf("{");
    var end = text.lastIndexOf("}");
    if (start !== -1 && end > start) {
      try {
        return JSON.parse(text.substring(start, end + 1));
      } catch (e2) {}
    }
    // Find first [ and last ] for array responses
    var aStart = text.indexOf("[");
    var aEnd = text.lastIndexOf("]");
    if (aStart !== -1 && aEnd > aStart) {
      try {
        return {
          codes: JSON.parse(text.substring(aStart, aEnd + 1))
        };
      } catch (e3) {}
    }
    return null;
  };

  // PHI rule: the scanned patient field must never store more than 2-letter
  // initials, even if the model returns a fuller name.
  var sanitizeInitials = function sanitizeInitials(v) {
    if (!v) return "";
    var words = String(v).trim().split(/\s+/).filter(function (w) {
      return /[A-Za-z]/.test(w);
    });
    var init = "";
    if (words.length >= 2) {
      init = words[0].replace(/[^A-Za-z]/g, "").charAt(0) + words[1].replace(/[^A-Za-z]/g, "").charAt(0);
    } else {
      init = String(v).replace(/[^A-Za-z]/g, "").substring(0, 2);
    }
    return init.toUpperCase();
  };
  var handleScanResponse = function handleScanResponse(apiResp, label, allowed) {
    // utils.js scanReplyText: only a finished answer (stop_reason end_turn)
    // is read, its text blocks by type; a refusal or a cut-off answer is
    // never parsed.
    var reply = scanReplyText(apiResp);
    if (!reply.text) {
      setScanStatus("");
      setScanError(reply.problem);
      scanning.current = false;
      return;
    }
    var text = reply.text;
    var result = extractJSON(text);
    if (!result) {
      // PHI rule: never log response CONTENT - an unparseable response is exactly
      // the case where the model may have echoed note text. Metadata only.
      console.warn("Scan parse failed. Response length: " + text.length + " chars; contains '{': " + (text.indexOf("{") !== -1) + "; contains '[': " + (text.indexOf("[") !== -1));
      setScanStatus("");
      setScanError("Could not parse AI response. Try a clearer image or PDF.");
      scanning.current = false;
      return;
    }
    if (result.date) setDate(result.date);
    if (result.patient) setPatientId(sanitizeInitials(result.patient));
    if (result.codes && result.codes.length > 0) {
      var newProcs = [];
      result.codes.forEach(function (c) {
        var found = cptMap[c.code];
        // utils.js scanModifiersFrom: the dash added, and only what this
        // scanner's list allows; what it leaves out is kept on the row
        // (scanDropped) for the line under the scan buttons.
        var m = scanModifiersFrom(c.modifiers, allowed);
        if (found) {
          newProcs.push({
            id: nextId.current++,
            code: c.code,
            search: "",
            mods: m.mods
          });
        } else {
          newProcs.push({
            id: nextId.current++,
            code: null,
            search: c.code + " " + (c.description || ""),
            mods: m.mods
          });
        }
        var row = newProcs[newProcs.length - 1];
        if (m.dropped.length > 0) row.scanDropped = {
          code: row.code,
          search: row.search,
          on: c.code === undefined || c.code === null || c.code === "" ? "a code" : String(c.code),
          dropped: m.dropped
        };
      });
      if (newProcs.length > 0) {
        setProcs(newProcs);
        setActiveProc(0);
      }
      setScanStatus("Found " + result.codes.length + " " + label);
      setTimeout(function () {
        setScanStatus("");
      }, 3000);
    } else {
      setScanStatus("");
      setScanError("No codes identified in note");
    }
    scanning.current = false;
  };

  // The line that names what a scan did not take from the note. It is read
  // from the rows the scan filled (their scanDropped), so it lasts while they
  // do - through a tab switch (the draft keeps the rows) - and goes with the
  // next scan (it replaces every row), the save (the next case starts on a new
  // row), or a row cleared or given another code.
  var scanDropWords = function scanDropWords(d) {
    if (d.why === "role") return "set it yourself if you were " + (d.code === "-62" ? "a co-surgeon" : "the assistant");
    if (d.why === "laterality") return "the app has no RT or LT modifier";
    if (d.why === "sequencing") return "the app proposes -51 itself";
    return "a scan does not set it";
  };
  var scanDropLine = function scanDropLine(rows) {
    var parts = [];
    rows.forEach(function (p) {
      var d = p.scanDropped;
      if (!d || p.code !== d.code || p.code === null && p.search !== d.search) return;
      d.dropped.forEach(function (x) {
        parts.push(x.code + " on " + d.on + " - " + scanDropWords(x));
      });
    });
    return parts.length > 0 ? "Not taken from the note: " + parts.join("; ") : "";
  };
  var scanDropText = scanDropLine(procs);

  // ONE request for the three scanners (utils.js SCAN_MODEL is the model).
  // Thinking is on by default on this model and counts against max_tokens.
  // No thinking, temperature, top_p, top_k or prefill is sent, and no beta
  // header (beta features are generally outside a BAA).
  var sendScan = function sendScan(apiKey, contentBlock, promptText, label, allowed) {
    fetchWithTimeout("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
        "anthropic-dangerous-direct-browser-access": "true"
      },
      body: JSON.stringify({
        model: SCAN_MODEL,
        max_tokens: 16 * 1000,
        output_config: {
          effort: "medium"
        },
        messages: [{
          role: "user",
          content: [contentBlock, {
            type: "text",
            text: promptText
          }]
        }]
      })
    }).then(function (apiResp) {
      handleScanResponse(apiResp, label, allowed);
    })["catch"](function (err) {
      setScanStatus("");
      setScanError("Scan failed: " + err.message);
      scanning.current = false;
    });
  };
  var scanNote = function scanNote(file) {
    if (!SCAN_ENABLED) return; // feature flag: no PHI leaves the browser when off
    if (!file || scanning.current) return;
    getDecryptedApiKey(data.settings).then(function (apiKey) {
      if (!apiKey) {
        setScanError("No API key configured. Add one in Settings to enable scanning.");
        return;
      }
      scanning.current = true;
      var isPDF = file.type === "application/pdf" || file.name && file.name.toLowerCase().endsWith(".pdf");
      setScanStatus(isPDF ? "Reading PDF..." : "Reading image...");
      setScanError("");
      var reader = new FileReader();
      reader.onload = function (ev) {
        var sendToAPI = function sendToAPI(base64, mediaType) {
          setScanStatus("Analyzing operative note...");
          var contentBlock = isPDF ? {
            type: "document",
            source: {
              type: "base64",
              media_type: "application/pdf",
              data: base64
            }
          } : {
            type: "image",
            source: {
              type: "base64",
              media_type: mediaType,
              data: base64
            }
          };
          sendScan(apiKey, contentBlock, "You are analyzing an operative report/note (which may be a PDF document or image) for a surgical RVU tracking app. The document may be multi-page - analyze ALL pages thoroughly.\n\nCRITICAL PRIVACY RULE: Do NOT include any Protected Health Information (PHI) in your response. Never return patient full names, MRNs, dates of birth, SSNs, addresses, phone numbers, or any other HIPAA identifiers. For patient field, generate only 2-letter initials (e.g. \"JD\"). For descriptions, use only generic procedure names - never include patient-specific clinical details.\n\nExtract:\n1. date: the procedure date in YYYY-MM-DD format (look for Date of Surgery, Date of Procedure, DOS, etc.)\n2. patient: 2-letter initials ONLY derived from patient name. If you cannot determine, use empty string.\n3. codes: an array of objects, each with:\n   - code: the most likely CPT code (5-digit number)\n   - description: brief GENERIC procedure name (e.g. \"Lap cholecystectomy\" not patient-specific details)\n   - confidence: high/medium/low\n   - modifiers: array of only the modifier codes DOCUMENTED in the note for this procedure, from this list: 50, 80, 62, 78, 79, RT, LT. Never include 51 (the app sets it itself).\n\nIMPORTANT: Suggest standard CPT codes based on the procedures described. Common surgical codes include:\n- 47562/47563 lap chole, 44970 lap appy, 49505 inguinal hernia\n- 44140/44204 colectomy, 44120 small bowel resection\n- 19301 partial mastectomy, 19303 simple mastectomy, 38525 axillary node dissection\n- 27447 TKA, 27130 THA, 27590 AKA, 27880 BKA\n- 35301 CEA, 36821 AV fistula, 47562 lap chole\n- Also look for: central line (36556/36561), chest tube (32551), tracheostomy (31600)\n- Include any separately billable add-on procedures mentioned\n\nIf the document contains MULTIPLE operative notes (e.g. a day's cases), extract ALL of them.\n\nRespond ONLY with valid JSON, no markdown backticks or other text:\n{\"date\": \"YYYY-MM-DD\", \"patient\": \"XX\", \"codes\": [{\"code\": \"XXXXX\", \"description\": \"...\", \"confidence\": \"high\", \"modifiers\": []}]}", "procedure(s)", SCAN_MODS_OPNOTE);
        }; // end sendToAPI
        if (isPDF) {
          sendToAPI(ev.target.result.split(",")[1], "application/pdf");
        } else {
          compressImage(ev.target.result, sendToAPI, setScanStatus);
        }
      };
      reader.onerror = function () {
        setScanStatus("");
        setScanError("Failed to read file");
        scanning.current = false;
      };
      if (file.size > 30 * 1024 * 1024) {
        setScanStatus("");
        setScanError("File too large (max 30MB). Try a smaller file or image.");
        scanning.current = false;
        return;
      }
      reader.readAsDataURL(file);
    }); // end getDecryptedApiKey for scanNote
  };
  var scanClinicNote = function scanClinicNote(file) {
    if (!SCAN_ENABLED) return; // feature flag: no PHI leaves the browser when off
    if (!file || scanning.current) return;
    getDecryptedApiKey(data.settings).then(function (apiKey) {
      if (!apiKey) {
        setScanError("No API key configured. Add one in Settings to enable scanning.");
        return;
      }
      scanning.current = true;
      var isPDF = file.type === "application/pdf" || file.name && file.name.toLowerCase().endsWith(".pdf");
      setScanStatus(isPDF ? "Reading PDF..." : "Reading image...");
      setScanError("");
      var reader = new FileReader();
      reader.onload = function (ev) {
        var sendToAPI = function sendToAPI(base64, mediaType) {
          setScanStatus("Analyzing clinic note...");
          var contentBlock = isPDF ? {
            type: "document",
            source: {
              type: "base64",
              media_type: "application/pdf",
              data: base64
            }
          } : {
            type: "image",
            source: {
              type: "base64",
              media_type: mediaType,
              data: base64
            }
          };
          sendScan(apiKey, contentBlock, "You are analyzing an outpatient clinic encounter note (which may be a PDF or image) for a surgical RVU tracking app. This is a SINGLE patient visit note (H&P, progress note, or consult note). The document may be multi-page - analyze ALL pages thoroughly.\n\nCRITICAL PRIVACY RULE: Do NOT include any Protected Health Information (PHI) in your response. Never return patient full names, MRNs, dates of birth, SSNs, addresses, phone numbers, or any other HIPAA identifiers. For patient field, generate only 2-letter initials (e.g. \"JD\"). For descriptions, use only generic procedure names.\n\nExtract:\n1. date: the visit date in YYYY-MM-DD format\n2. patient: 2-letter initials ONLY derived from patient name. If you cannot determine, use empty string.\n3. codes: an array of objects, each with:\n   - code: the most likely CPT code (5-digit number)\n   - description: brief GENERIC description\n   - confidence: high/medium/low\n   - modifiers: array of applicable modifier codes\n\nE&M CODE SELECTION GUIDE - Determine level by Medical Decision Making (MDM) complexity:\n- New patient: 99202 (straightforward), 99203 (low), 99204 (moderate), 99205 (high)\n- Established patient: 99211 (minimal/nurse), 99212 (straightforward), 99213 (low), 99214 (moderate), 99215 (high)\n\nMDM complexity factors: number of diagnoses, data reviewed (labs, imaging, records), risk of complications/morbidity.\n- Straightforward: 1 self-limited problem, minimal data, minimal risk\n- Low: 2+ self-limited problems OR 1 stable chronic, limited data, low risk\n- Moderate: 1 chronic illness with exacerbation OR undiagnosed new problem, moderate data, moderate risk (Rx drug management)\n- High: 1 chronic illness with severe exacerbation OR acute life-threatening, extensive data, high risk (surgery, hospitalization)\n\nAlso look for office procedures performed during the visit:\n- Biopsy (skin 11102-11107, breast 19081-19086), I&D (10060-10061), excision, wound care\n- Joint injection (20610-20611), trigger point (20552-20553)\n- Lesion destruction, laceration repair, etc.\n- If procedure + E&M on same visit, include modifier 25 on the E&M code\n\nRespond ONLY with valid JSON, no markdown backticks or other text:\n{\"date\": \"YYYY-MM-DD\", \"patient\": \"XX\", \"codes\": [{\"code\": \"XXXXX\", \"description\": \"...\", \"confidence\": \"high\", \"modifiers\": []}]}", "code(s)", SCAN_MODS_CLINIC);
        }; // end sendToAPI
        if (isPDF) {
          sendToAPI(ev.target.result.split(",")[1], "application/pdf");
        } else {
          compressImage(ev.target.result, sendToAPI, setScanStatus);
        }
      };
      reader.onerror = function () {
        setScanStatus("");
        setScanError("Failed to read file");
        scanning.current = false;
      };
      if (file.size > 30 * 1024 * 1024) {
        setScanStatus("");
        setScanError("File too large (max 30MB).");
        scanning.current = false;
        return;
      }
      reader.readAsDataURL(file);
    }); // end getDecryptedApiKey for scanClinicNote
  };
  var scanInpatient = function scanInpatient(file) {
    if (!SCAN_ENABLED) return; // feature flag: no PHI leaves the browser when off
    if (!file || scanning.current) return;
    getDecryptedApiKey(data.settings).then(function (apiKey) {
      if (!apiKey) {
        setScanError("No API key configured. Add one in Settings to enable scanning.");
        return;
      }
      scanning.current = true;
      var isPDF = file.type === "application/pdf" || file.name && file.name.toLowerCase().endsWith(".pdf");
      setScanStatus(isPDF ? "Reading PDF..." : "Reading image...");
      setScanError("");
      var reader = new FileReader();
      reader.onload = function (ev) {
        var sendToAPI = function sendToAPI(base64, mediaType) {
          setScanStatus("Analyzing inpatient note...");
          var contentBlock = isPDF ? {
            type: "document",
            source: {
              type: "base64",
              media_type: "application/pdf",
              data: base64
            }
          } : {
            type: "image",
            source: {
              type: "base64",
              media_type: mediaType,
              data: base64
            }
          };
          sendScan(apiKey, contentBlock, "You are analyzing an INPATIENT hospital note (which may be a PDF or image) for a surgical RVU tracking app. This could be an H&P, progress note, consult note, discharge summary, or critical care note. The document may be multi-page - analyze ALL pages thoroughly.\n\nCRITICAL PRIVACY RULE: Do NOT include any Protected Health Information (PHI) in your response. Never return patient full names, MRNs, dates of birth, SSNs, addresses, phone numbers, or any other HIPAA identifiers. For patient field, generate only 2-letter initials (e.g. \"JD\"). For descriptions, use only generic procedure names.\n\nExtract:\n1. date: the note/service date in YYYY-MM-DD format\n2. patient: 2-letter initials ONLY derived from patient name. If you cannot determine, use empty string.\n3. codes: an array of objects, each with:\n   - code: the most likely CPT code (5-digit number)\n   - description: brief GENERIC description\n   - confidence: high/medium/low\n   - modifiers: array of applicable modifier codes\n\nINPATIENT E&M CODE GUIDE:\n- Initial hospital care (admission H&P): 99221 (straightforward/low MDM), 99222 (moderate MDM), 99223 (high MDM)\n- Subsequent hospital care (daily rounding): 99231 (straightforward/low), 99232 (moderate), 99233 (high)\n- Observation care: 99218 (straightforward/low), 99219 (moderate), 99220 (high)\n- Hospital discharge: 99238 (30 min or less), 99239 (more than 30 min)\n- Consult (inpatient): 99251 (straightforward), 99252 (low), 99253 (moderate), 99254 (high), 99255 (high complexity)\n- Critical care: 99291 (first 30-74 min), 99292 (each additional 30 min)\n\nMDM complexity factors: number of diagnoses, data reviewed, risk level.\n- Low: 2+ self-limited problems OR 1 stable chronic, limited data, low risk\n- Moderate: 1+ chronic illness with exacerbation OR undiagnosed new problem, moderate data, moderate risk (Rx management)\n- High: 1+ chronic illness with severe exacerbation OR acute life-threatening, extensive data, high risk (surgical decisions, ICU)\n\nAlso look for BEDSIDE PROCEDURES:\n- Central venous catheter: 36555-36558 (non-tunneled), 36560-36563 (tunneled)\n- Arterial line: 36620\n- Chest tube/thoracostomy: 32551\n- Paracentesis: 49083, Thoracentesis: 32554-32555\n- Lumbar puncture: 62270\n- Intubation: 31500\n- Tracheostomy: 31600-31601\n- Wound debridement: 97597-97598 or 11042-11047\n- If procedure + E&M on same day, include modifier 25 on the E&M code\n\nRespond ONLY with valid JSON, no markdown backticks or other text:\n{\"date\": \"YYYY-MM-DD\", \"patient\": \"XX\", \"codes\": [{\"code\": \"XXXXX\", \"description\": \"...\", \"confidence\": \"high\", \"modifiers\": []}]}", "code(s)", SCAN_MODS_INPATIENT);
        }; // end sendToAPI
        if (isPDF) {
          sendToAPI(ev.target.result.split(",")[1], "application/pdf");
        } else {
          compressImage(ev.target.result, sendToAPI, setScanStatus);
        }
      };
      reader.onerror = function () {
        setScanStatus("");
        setScanError("Failed to read file");
        scanning.current = false;
      };
      if (file.size > 30 * 1024 * 1024) {
        setScanStatus("");
        setScanError("File too large (max 30MB).");
        scanning.current = false;
        return;
      }
      reader.readAsDataURL(file);
    }); // end getDecryptedApiKey for scanInpatient
  };
  var save = function save() {
    if (!canSave || !saveReady || saved || savingRef.current) return;
    savingRef.current = true;
    if (logDraft) logDraft.current = null; // the saved encounter is no longer a draft
    var newEntries = [];
    procs.forEach(function (p) {
      if (!p.code) return;
      var info = cptMap[p.code];
      if (!info) return;
      var adj = calcAdj(info.wRVU, p.mods);
      // Call fields (site + credit) go through utils.js entryWithCall
      // (check.js G8); a new case always derives its credit.
      newEntries.push(entryWithCall({
        id: Date.now().toString() + "-" + p.id + "-" + Math.random().toString(36).slice(2, 8),
        date: date,
        cptCode: p.code,
        description: info.desc,
        category: info.category,
        baseRVU: info.wRVU,
        modifiers: p.mods.slice(),
        adjustedRVU: adj,
        notes: patientId ? patientId + (notes ? " - " + notes : "") : notes,
        encounterId: patientId || undefined,
        isCall: isCall,
        imported: false
      }, null, isCall, callSite, callSites, true));
    });
    upd(function (prev) {
      return _objectSpread(_objectSpread({}, prev), {}, {
        entries: prev.entries.concat(newEntries)
      });
    });
    var loggedRVU = newEntries.reduce(function (s, e) {
      return s + creditedRVU(e);
    }, 0);
    var loggedNC = newEntries.reduce(function (s, e) {
      return s + noCreditRVU(e);
    }, 0);
    var allNC = newEntries.length > 0 && newEntries.every(isNoCredit);
    showUndo({
      type: "log",
      ids: newEntries.map(function (e) {
        return e.id;
      }),
      message: "Logged " + newEntries.length + " proc" + (pickedSite ? " at " + pickedSite.name : "") + (allNC ? " - no credit (" + loggedNC.toFixed(1) + " wRVU)" : " (" + loggedRVU.toFixed(1) + " wRVUs)")
    });
    // The bar's confirmation comes from the entries actually written, not the
    // live preview, so an edit during the 1.2s window cannot change it.
    setSaved("Logged " + newEntries.length + " code" + (newEntries.length === 1 ? "" : "s") + " \xB7 " + (allNC ? "no credit (" + loggedNC.toFixed(2) + " wRVU)" : loggedRVU.toFixed(2) + " wRVU"));
    resetTimer.current = setTimeout(function () {
      resetTimer.current = null;
      savingRef.current = false;
      setSaved(false);
      // Armed only now: a code changed inside the saved window is still the
      // case just saved, so it must not dismiss that case's Undo.
      afterSaveRef.current = true;
      setProcs([{
        id: nextId.current++,
        code: null,
        search: "",
        mods: []
      }]);
      setActiveProc(0);
      setNotes("");
      setSeqKept(""); // the card's Keep as is is not remembered after a save
      // A "Save as template" form left open must not carry this case's note
      // into the next case (it closed only by its own buttons before).
      setTplSaving(false);
      setTplName("");
      setTplNote("");
      setPatientId("");
      setIsCall(false);
      setCallSite("");
      showFavList();
      // Next case starts at the top of the screen (the scroll container is
      // App's .rvu-content).
      var sc = mountedRef.current ? document.querySelector(".rvu-content") : null;
      if (sc) sc.scrollTop = 0;
    }, 1200);
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "rvu-readable",
    style: S.page
  }, /*#__PURE__*/React.createElement("div", {
    style: _objectSpread(_objectSpread({}, S.header), {}, {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 8
    })
  }, /*#__PURE__*/React.createElement("h1", {
    style: S.title
  }, "Log Encounter"), openCallPay && /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      openCallPay("log");
    },
    style: {
      minHeight: 44,
      padding: "0 12px",
      borderRadius: 8,
      border: "1px solid rgba(var(--edge-primary-rgb),0.3)",
      background: "var(--wash-primary-soft)",
      color: "var(--accent-sky)",
      fontSize: 13,
      fontWeight: 600,
      cursor: "pointer",
      flexShrink: 0
    }
  }, "Call pay")), SCAN_ENABLED && function () {
    var hasKey = hasApiKey(data.settings);
    return /*#__PURE__*/React.createElement("div", {
      style: {
        marginBottom: 12
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 6
      }
    }, /*#__PURE__*/React.createElement("input", {
      ref: imgRef,
      type: "file",
      accept: "image/*,application/pdf",
      style: {
        display: "none"
      },
      onChange: function onChange(e) {
        if (e.target.files && e.target.files[0]) scanNote(e.target.files[0]);
        e.target.value = "";
      }
    }), /*#__PURE__*/React.createElement("input", {
      ref: clinicRef,
      type: "file",
      accept: "image/*,application/pdf",
      style: {
        display: "none"
      },
      onChange: function onChange(e) {
        if (e.target.files && e.target.files[0]) scanClinicNote(e.target.files[0]);
        e.target.value = "";
      }
    }), /*#__PURE__*/React.createElement("input", {
      ref: inpatientRef,
      type: "file",
      accept: "image/*,application/pdf",
      style: {
        display: "none"
      },
      onChange: function onChange(e) {
        if (e.target.files && e.target.files[0]) scanInpatient(e.target.files[0]);
        e.target.value = "";
      }
    }), /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        if (!hasKey) {
          setScanError("No API key. Go to Settings to add one.");
          return;
        }
        if (hipaaAck) {
          imgRef.current && imgRef.current.click();
        } else {
          pendingScanType.current = "opnote";
          setShowHipaaWarn(true);
        }
      },
      disabled: scanning.current,
      style: {
        flex: 1,
        padding: "10px 6px",
        borderRadius: 12,
        border: hasKey ? "1px dashed var(--ring-primary)" : "1px dashed var(--border-default)",
        background: hasKey ? "var(--wash-primary-subtle)" : "var(--wash-scan-disabled)",
        color: hasKey ? "var(--accent-sky)" : "var(--text-faint)",
        fontSize: 12,
        fontWeight: 600,
        cursor: "pointer",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 2
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 18
      }
    }, "\uD83D\uDCF7"), /*#__PURE__*/React.createElement("div", null, "Op Note")), /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        if (!hasKey) {
          setScanError("No API key. Go to Settings to add one.");
          return;
        }
        if (hipaaAck) {
          clinicRef.current && clinicRef.current.click();
        } else {
          pendingScanType.current = "clinic";
          setShowHipaaWarn(true);
        }
      },
      disabled: scanning.current,
      style: {
        flex: 1,
        padding: "10px 6px",
        borderRadius: 12,
        border: hasKey ? "1px dashed var(--ring-success)" : "1px dashed var(--border-default)",
        background: hasKey ? "var(--wash-success-subtle)" : "var(--wash-scan-disabled)",
        color: hasKey ? "var(--accent-green)" : "var(--text-faint)",
        fontSize: 12,
        fontWeight: 600,
        cursor: "pointer",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 2
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 18
      }
    }, "\uD83D\uDCCB"), /*#__PURE__*/React.createElement("div", null, "Clinic Note")), /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        if (!hasKey) {
          setScanError("No API key. Go to Settings to add one.");
          return;
        }
        if (hipaaAck) {
          inpatientRef.current && inpatientRef.current.click();
        } else {
          pendingScanType.current = "inpatient";
          setShowHipaaWarn(true);
        }
      },
      disabled: scanning.current,
      style: {
        flex: 1,
        padding: "10px 6px",
        borderRadius: 12,
        border: hasKey ? "1px dashed var(--ring-call)" : "1px dashed var(--border-default)",
        background: hasKey ? "var(--wash-call-subtle)" : "var(--wash-scan-disabled)",
        color: hasKey ? "var(--accent-violet)" : "var(--text-faint)",
        fontSize: 12,
        fontWeight: 600,
        cursor: "pointer",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 2
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 18
      }
    }, "\uD83C\uDFE5"), /*#__PURE__*/React.createElement("div", null, "Inpatient Note"))), !hasKey && /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 6,
        fontSize: 11,
        color: "var(--text-faint)",
        textAlign: "center"
      }
    }, "Add an API key in Settings to enable AI scanning"));
  }(), SCAN_ENABLED && showHipaaWarn && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: "var(--overlay-bg)",
      zIndex: 9999,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 400,
      width: "100%",
      background: "var(--bg-card)",
      borderRadius: 16,
      border: "1px solid var(--ring-warning)",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "16px 20px",
      background: "var(--wash-warning-strong)",
      borderBottom: "1px solid rgba(var(--edge-warning-rgb),0.2)",
      display: "flex",
      alignItems: "center",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 24
    }
  }, "\u26A0\uFE0F"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 16,
      fontWeight: 700,
      color: "var(--accent-amber)"
    }
  }, "PHI / HIPAA Notice")), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "16px 20px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: "var(--text-primary)",
      lineHeight: 1.6,
      marginBottom: 12
    }
  }, "This feature sends your image or PDF to Anthropic's API for analysis. If the file contains ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--accent-amber)",
      fontWeight: 600
    }
  }, "Protected Health Information (PHI)"), " such as patient names, MRNs, dates of birth, or other identifiers, that data will be transmitted to external servers."), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: "var(--text-primary)",
      lineHeight: 1.6,
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 600,
      color: "var(--text-bright)"
    }
  }, "Safeguards in place:")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: "var(--text-muted)",
      lineHeight: 1.7,
      marginBottom: 12,
      paddingLeft: 12
    }
  }, "\u2022", " The AI is instructed to return only CPT codes, dates, and generated initials - never patient names, MRNs, or other PHI", "\n", "\u2022", " Anthropic's API does not use inputs for model training by default", "\n", "\u2022", " No image or PDF data is stored in this app"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: "var(--text-primary)",
      lineHeight: 1.6,
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 600,
      color: "var(--accent-amber)"
    }
  }, "Recommendation:"), " When possible, crop or redact patient identifiers before scanning. Use at your own discretion as the treating provider."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      setShowHipaaWarn(false);
      pendingScanType.current = null;
    },
    style: {
      flex: 1,
      padding: "12px 16px",
      borderRadius: 10,
      border: "1px solid var(--border-default)",
      background: "var(--bg-inset)",
      color: "var(--text-muted)",
      fontSize: 14,
      cursor: "pointer"
    }
  }, "Cancel"), /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      setHipaaAck(true);
      setShowHipaaWarn(false);
      setTimeout(function () {
        if (pendingScanType.current === "opnote") {
          imgRef.current && imgRef.current.click();
        } else if (pendingScanType.current === "clinic") {
          clinicRef.current && clinicRef.current.click();
        } else if (pendingScanType.current === "inpatient") {
          inpatientRef.current && inpatientRef.current.click();
        }
        pendingScanType.current = null;
      }, 100);
    },
    style: {
      flex: 1,
      padding: "12px 16px",
      borderRadius: 10,
      border: "none",
      background: "var(--fill-confirm)",
      color: "var(--on-confirm)",
      fontSize: 14,
      fontWeight: 700,
      cursor: "pointer"
    }
  }, "I Understand"))))), scanStatus && /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 8,
      padding: "8px 12px",
      borderRadius: 8,
      background: "var(--wash-primary-strong)",
      color: "var(--accent-sky)",
      fontSize: 13,
      textAlign: "center",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      animation: "rvuPulse 1.5s ease-in-out infinite"
    }
  }, scanStatus), /*#__PURE__*/React.createElement("button", {
    onClick: cancelScan,
    style: {
      padding: "3px 10px",
      borderRadius: 6,
      border: "1px solid rgba(var(--edge-danger-rgb),0.4)",
      background: "var(--wash-danger-strong)",
      color: "var(--accent-red-soft)",
      fontSize: 11,
      fontWeight: 600,
      cursor: "pointer"
    }
  }, "Cancel")), scanError && /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 8,
      padding: "8px 12px",
      borderRadius: 8,
      background: "var(--wash-danger-strong)",
      color: "var(--accent-red)",
      fontSize: 13,
      textAlign: "center"
    }
  }, scanError), scanDropText && /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 8,
      padding: "8px 12px",
      borderRadius: 8,
      background: "var(--wash-warning-strong)",
      color: "var(--accent-amber)",
      fontSize: 13,
      lineHeight: 1.5
    }
  }, scanDropText), /*#__PURE__*/React.createElement("div", {
    style: S.caseFields
  }, /*#__PURE__*/React.createElement("div", {
    style: S.caseDate
  }, /*#__PURE__*/React.createElement("div", {
    style: S.fieldGroup
  }, /*#__PURE__*/React.createElement("label", {
    style: S.fieldLabel
  }, "Date"), /*#__PURE__*/React.createElement("input", {
    type: "date",
    value: date,
    onChange: function onChange(e) {
      setDate(e.target.value);
    },
    style: _objectSpread(_objectSpread({}, S.dateInput), {}, {
      width: "100%",
      padding: "10px",
      WebkitAppearance: "none",
      appearance: "none"
    })
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 6,
      marginTop: 6
    }
  }, [["Today", todayLocal()], ["Yesterday", addDaysYMD(todayLocal(), -1)]].map(function (c) {
    var on = date === c[1];
    // The date is computed when TAPPED (not at render) so the chip is
    // right after midnight even if the screen has not re-rendered.
    return /*#__PURE__*/React.createElement("button", {
      key: c[0],
      onClick: function onClick() {
        setDate(c[0] === "Today" ? todayLocal() : addDaysYMD(todayLocal(), -1));
      },
      style: {
        flex: 1,
        minHeight: 44,
        borderRadius: 8,
        border: on ? "1px solid rgba(var(--edge-primary-rgb),0.6)" : "1px solid var(--border-default)",
        background: on ? "var(--wash-primary-selected)" : "transparent",
        color: on ? "var(--accent-sky)" : "var(--text-muted)",
        fontSize: 12,
        fontWeight: 600,
        cursor: "pointer"
      }
    }, c[0]);
  })))), /*#__PURE__*/React.createElement("div", {
    style: S.casePatient
  }, /*#__PURE__*/React.createElement("div", {
    style: S.fieldGroup
  }, /*#__PURE__*/React.createElement("label", {
    style: S.fieldLabel
  }, "Patient ID"), /*#__PURE__*/React.createElement("input", {
    type: "text",
    value: patientId,
    onChange: function onChange(e) {
      setPatientId(e.target.value);
    },
    placeholder: "Initials",
    style: S.searchInput
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 6,
      marginBottom: 10
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      setIsCall(false);
      setCallSite("");
    },
    style: {
      flex: 1,
      minHeight: 44,
      padding: "10px 12px",
      borderRadius: 10,
      border: !isCall ? "2px solid var(--ring-primary)" : "1px solid var(--border-default)",
      background: !isCall ? "var(--wash-primary-strong)" : "var(--bg-card)",
      color: !isCall ? "var(--accent-sky)" : "var(--text-dim)",
      fontSize: 13,
      fontWeight: 600,
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 16,
      height: 16,
      borderRadius: 8,
      border: !isCall ? "2px solid var(--accent-sky)" : "2px solid var(--text-faint)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center"
    }
  }, !isCall && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 8,
      height: 8,
      borderRadius: 4,
      background: "var(--accent-sky)"
    }
  })), "Private"), /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      setIsCall(true);
    },
    style: {
      flex: 1,
      minHeight: 44,
      padding: "10px 12px",
      borderRadius: 10,
      border: isCall ? "2px solid var(--ring-call)" : "1px solid var(--border-default)",
      background: isCall ? "var(--wash-call-strong)" : "var(--bg-card)",
      color: isCall ? "var(--accent-violet)" : "var(--text-dim)",
      fontSize: 13,
      fontWeight: 600,
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 16,
      height: 16,
      borderRadius: 8,
      border: isCall ? "2px solid var(--accent-violet)" : "2px solid var(--text-faint)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center"
    }
  }, isCall && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 8,
      height: 8,
      borderRadius: 4,
      background: "var(--accent-violet)"
    }
  })), "Call")), isCall && (callSites.length > 0 || siteGone) && /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: needSite ? "var(--accent-amber)" : "var(--text-muted)",
      marginBottom: 6
    }
  }, needSite ? "Pick the call site" : "Call site"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 6,
      flexWrap: "wrap"
    }
  }, callSites.map(function (s) {
    return {
      key: s.id,
      on: !!pickedSite && pickedSite.id === s.id,
      label: s.name,
      note: paySiteCreditNote(s, date),
      pick: s.id
    };
  }).concat([{
    key: "other",
    on: callSite === CALL_SITE_OTHER,
    label: "Other site",
    note: "",
    pick: CALL_SITE_OTHER
  }]).map(function (c) {
    return /*#__PURE__*/React.createElement("button", {
      key: c.key,
      onClick: function onClick() {
        setCallSite(c.pick);
      },
      style: {
        flex: "1 1 120px",
        minHeight: 44,
        padding: "6px 10px",
        borderRadius: 10,
        border: c.on ? "2px solid var(--ring-call)" : "1px solid var(--border-default)",
        background: c.on ? "var(--wash-call-strong)" : "var(--bg-card)",
        color: c.on ? "var(--accent-violet)" : "var(--text-dim)",
        fontSize: 13,
        fontWeight: 600,
        cursor: "pointer",
        textAlign: "left"
      }
    }, c.label, c.note ? /*#__PURE__*/React.createElement("span", {
      style: {
        fontWeight: 400,
        fontSize: 11
      }
    }, " - " + c.note) : null);
  })), siteGone && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: "var(--accent-amber)",
      marginTop: 6
    }
  }, "That site was removed - pick again."), creditOffer && !creditOfferHidden && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 8,
      padding: "8px 10px",
      borderRadius: 8,
      border: "1px solid rgba(var(--edge-warning-rgb),0.3)",
      background: "var(--wash-warning-soft)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: "var(--text-primary)",
      lineHeight: 1.5
    }
  }, "The built-in " + creditOffer.def.name + " rule gives call cases from " + fmt(CALL_NO_CREDIT_FROM) + " no wRVU credit; " + pickedSite.name + " still credits them."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 6,
      marginTop: 6
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: applySiteRule,
    style: {
      flex: 1,
      minHeight: 44,
      borderRadius: 8,
      border: "none",
      background: "var(--fill-confirm)",
      color: "var(--on-confirm)",
      fontSize: 12,
      fontWeight: 700,
      cursor: "pointer"
    }
  }, "No credit for " + pickedSite.name), /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      setCreditOfferHidden(true);
    },
    style: {
      minHeight: 44,
      padding: "0 12px",
      borderRadius: 8,
      border: "1px solid var(--border-default)",
      background: "transparent",
      color: "var(--text-muted)",
      fontSize: 12,
      cursor: "pointer"
    }
  }, "Keep credit")))), (data.templates || []).length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 6,
      flexWrap: "wrap",
      marginBottom: 8
    }
  }, (data.templates || []).map(function (t) {
    return /*#__PURE__*/React.createElement("button", {
      key: t.id,
      onClick: function onClick() {
        applyTemplate(t);
      },
      style: {
        minHeight: 44,
        padding: "6px 12px",
        borderRadius: 10,
        cursor: "pointer",
        border: "1px solid rgba(var(--edge-success-rgb),0.3)",
        background: "var(--wash-success-soft)",
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        justifyContent: "center",
        gap: 1
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 12,
        fontWeight: 700,
        color: "var(--accent-green-soft)"
      }
    }, t.name), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 9,
        fontFamily: "JetBrains Mono",
        color: "var(--text-dim)"
      }
    }, t.codes.length + " code" + (t.codes.length === 1 ? "" : "s")));
  })), tplNotice && /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 8,
      padding: "8px 12px",
      borderRadius: 8,
      background: tplNotice.warn ? "var(--wash-warning-base)" : "var(--wash-success-base)",
      border: tplNotice.warn ? "1px solid rgba(var(--edge-warning-rgb),0.25)" : "1px solid rgba(var(--edge-success-rgb),0.25)",
      color: tplNotice.warn ? "var(--accent-amber)" : "var(--accent-green-soft)",
      fontSize: 11,
      display: "flex",
      justifyContent: "space-between",
      alignItems: "flex-start",
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", null, tplNotice.text), /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      setTplNotice(null);
    },
    "aria-label": "Dismiss",
    style: _objectSpread(_objectSpread({}, S.hitBtn), {}, {
      margin: "-14px -12px",
      fontWeight: 700
    })
  }, "x")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 4,
      rowGap: 8,
      marginBottom: 8,
      flexWrap: "wrap"
    }
  }, procs.map(function (p, i) {
    var info = p.code ? cptMap[p.code] : null;
    var isActive = i === activeProc;
    // The remove x is a sibling button (a button cannot hold a button),
    // a 44x44 tap area laid over the tab's 44px right padding only, so
    // it never covers the label that selects the tab.
    return /*#__PURE__*/React.createElement("div", {
      key: p.id,
      style: {
        position: "relative",
        display: "inline-flex"
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        setActiveProc(i);
      },
      style: {
        minWidth: 88,
        minHeight: 44,
        padding: procs.length > 1 ? "6px 44px 6px 12px" : "6px 12px",
        borderRadius: 8,
        border: isActive ? "2px solid var(--ring-primary)" : "1px solid var(--border-default)",
        background: isActive ? "var(--wash-primary-strong)" : "var(--bg-card)",
        color: isActive ? "var(--accent-sky)" : "var(--text-muted)",
        fontSize: 12,
        fontFamily: "JetBrains Mono",
        cursor: "pointer",
        fontWeight: isActive ? 700 : 400
      }
    }, info ? info.code : "Proc " + (i + 1)), procs.length > 1 && /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        removeProc(i);
      },
      "aria-label": "Remove " + (info ? info.code : "Proc " + (i + 1)),
      style: _objectSpread(_objectSpread({}, S.hitBtn), {}, {
        position: "absolute",
        right: 0,
        top: "50%",
        marginTop: -22,
        color: "var(--text-dim)",
        fontSize: 10
      })
    }, "x"));
  }), /*#__PURE__*/React.createElement("button", {
    onClick: addProc,
    style: {
      minWidth: 44,
      minHeight: 44,
      padding: "6px 12px",
      borderRadius: 8,
      border: "1px dashed var(--border-default)",
      background: "transparent",
      color: "var(--text-dim)",
      fontSize: 12,
      cursor: "pointer"
    }
  }, "+ Add")), /*#__PURE__*/React.createElement("div", {
    style: S.fieldGroup
  }, /*#__PURE__*/React.createElement("label", {
    style: S.fieldLabel
  }, "Search CPT Code or Procedure"), /*#__PURE__*/React.createElement("input", {
    type: "text",
    value: curSearch,
    onChange: function onChange(e) {
      updateProc(activeProc, {
        search: e.target.value,
        code: null
      });
      setShowFavs(false);
    },
    placeholder: "e.g. 47562, cholecystectomy, hernia...",
    autoCorrect: "off",
    autoCapitalize: "off",
    spellCheck: false,
    style: S.searchInput,
    onFocus: function onFocus() {
      if (!curSearch.trim()) setShowFavs(true);
    }
  })), herniaOk && !!hernia && !herniaCard && /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      setHerniaOpen({
        id: cur.id,
        kind: hernia.at ? hernia.at[0] : null,
        size: hernia.at ? hernia.at[1] : null
      });
    },
    style: {
      display: "block",
      width: "100%",
      minHeight: 44,
      marginBottom: 8,
      padding: "0 12px",
      borderRadius: 10,
      border: "1px solid rgba(var(--edge-primary-rgb),0.3)",
      background: "var(--wash-primary-soft)",
      color: "var(--accent-sky)",
      fontSize: 13,
      fontWeight: 600,
      textAlign: "left",
      cursor: "pointer"
    }
  }, hernia.at ? "Ventral hernia: change type or size, mesh" : "Ventral hernia? Pick by type and size"), herniaCard && /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 12,
      padding: 12,
      borderRadius: 12,
      border: "1px solid rgba(var(--edge-primary-rgb),0.3)",
      background: "var(--wash-primary-soft)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: "var(--text-muted)",
      lineHeight: 1.5,
      marginBottom: 10
    }
  }, "Repaired through another abdominal operation's incision? CMS does not pay it separately."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 6
    }
  }, ["Initial", "Recurrent"].map(function (label, k) {
    var on = herniaOpen.kind === k;
    return /*#__PURE__*/React.createElement("button", {
      key: label,
      "aria-pressed": on,
      onClick: function onClick() {
        setHerniaOpen({
          id: cur.id,
          kind: k,
          size: herniaOpen.size
        });
      },
      style: {
        flex: 1,
        minHeight: 44,
        padding: "6px 8px",
        borderRadius: 10,
        border: on ? "2px solid var(--ring-primary)" : "1px solid var(--border-default)",
        background: on ? "var(--wash-primary-strong)" : "var(--bg-card)",
        color: on ? "var(--accent-sky)" : "var(--text-dim)",
        fontSize: 13,
        fontWeight: 600,
        cursor: "pointer"
      }
    }, label);
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: "var(--text-muted)",
      lineHeight: 1.5,
      margin: "6px 0 10px"
    }
  }, "Recurrent: repaired before at this site. If any defect was repaired before, the repair is recurrent. A first repair of an incisional hernia is initial."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 6
    }
  }, ["Under 3 cm", "3 to 10 cm", "Over 10 cm"].map(function (label, sz) {
    var on = herniaOpen.size === sz;
    return /*#__PURE__*/React.createElement("button", {
      key: label,
      "aria-pressed": on,
      onClick: function onClick() {
        setHerniaOpen({
          id: cur.id,
          kind: herniaOpen.kind,
          size: sz
        });
      },
      style: {
        flex: 1,
        minHeight: 44,
        padding: "6px 4px",
        borderRadius: 10,
        border: on ? "2px solid var(--ring-primary)" : "1px solid var(--border-default)",
        background: on ? "var(--wash-primary-strong)" : "var(--bg-card)",
        color: on ? "var(--accent-sky)" : "var(--text-dim)",
        fontSize: 13,
        fontWeight: 600,
        cursor: "pointer"
      }
    }, label);
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: "var(--text-muted)",
      lineHeight: 1.5,
      margin: "6px 0 10px"
    }
  }, "Size: the longest distance across all defects, up-down or side to side (not diagonal), outer edge to outer edge, measured before opening. Defects 10 cm or more apart: add each one's size."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 6
    }
  }, ["Reducible", "Incarcerated / strangulated"].map(function (label, st) {
    // Greyed (no code) until both the type and the size are chosen; the
    // row's own code is marked.
    var cell = herniaOpen.kind !== null && herniaOpen.size !== null ? hernia.grid[herniaOpen.kind][herniaOpen.size][st] : null;
    var on = !!cell && cell.code === cur.code;
    return /*#__PURE__*/React.createElement("button", {
      key: label,
      className: "rvu-action",
      disabled: !cell,
      "aria-pressed": on,
      onClick: function onClick() {
        selectCode(cptMap[cell.code]);
        setShowFavs(false);
      },
      style: {
        flex: 1,
        minHeight: 64,
        padding: "6px 8px",
        borderRadius: 10,
        border: on ? "2px solid var(--ring-primary)" : "1px solid var(--border-default)",
        background: on ? "var(--wash-primary-strong)" : cell ? "var(--bg-card)" : "transparent",
        color: on ? "var(--accent-sky)" : cell ? "var(--text-primary)" : "var(--text-faint)",
        fontSize: 13,
        fontWeight: 600,
        cursor: cell ? "pointer" : "default",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 3
      }
    }, /*#__PURE__*/React.createElement("span", null, label), cell && /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 12,
        fontFamily: "JetBrains Mono"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        color: "var(--accent-sky)"
      }
    }, cell.code), " ", /*#__PURE__*/React.createElement("span", {
      style: {
        color: "var(--accent-green)"
      }
    }, cell.wRVU)));
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: "var(--text-muted)",
      lineHeight: 1.5,
      marginTop: 6
    }
  }, "If any defect was incarcerated, the repair is incarcerated."), (herniaClean || herniaInfected) && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 10,
      paddingTop: 10,
      borderTop: "1px solid rgba(var(--edge-primary-rgb),0.2)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      fontWeight: 600,
      color: "var(--text-primary)",
      marginBottom: 6
    }
  }, "Old mesh removed?"), herniaClean && /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      addSuggestion(cptMap[hernia.clean.code]);
    },
    style: {
      display: "block",
      width: "100%",
      minHeight: 44,
      marginBottom: 6,
      padding: "6px 12px",
      borderRadius: 10,
      border: "1px solid rgba(var(--edge-primary-rgb),0.25)",
      background: "var(--bg-card)",
      color: "var(--accent-sky)",
      fontSize: 13,
      fontWeight: 600,
      textAlign: "left",
      cursor: "pointer"
    }
  }, "+ " + hernia.clean.code + ", not infected, all or nearly all (" + hernia.clean.wRVU + ")"), herniaInfected && /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      addSuggestion(cptMap[hernia.infected.code]);
    },
    style: {
      display: "block",
      width: "100%",
      minHeight: 44,
      marginBottom: 6,
      padding: "6px 12px",
      borderRadius: 10,
      border: "1px solid rgba(var(--edge-primary-rgb),0.25)",
      background: "var(--bg-card)",
      color: "var(--accent-sky)",
      fontSize: 13,
      fontWeight: 600,
      textAlign: "left",
      cursor: "pointer"
    }
  }, "+ " + hernia.infected.code + ", infected (" + hernia.infected.wRVU + ")"), herniaInfected && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: "var(--text-muted)",
      lineHeight: 1.5
    }
  }, hernia.infected.text)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "flex-end",
      marginTop: 4
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      setHerniaOpen(null);
    },
    style: {
      minHeight: 44,
      padding: "0 12px",
      border: "none",
      background: "transparent",
      color: "var(--accent-sky)",
      fontSize: 13,
      fontWeight: 600,
      cursor: "pointer"
    }
  }, "Close"))), !curSel && /*#__PURE__*/React.createElement("div", {
    style: S.catRow,
    ref: revealCategory
  }, /*#__PURE__*/React.createElement("button", {
    "aria-pressed": cat === "All" && !showFavs,
    onClick: function onClick() {
      setCat("All");
      setShowFavs(false);
    },
    style: cat === "All" && !showFavs ? S.catBtnActive : S.catBtn
  }, "All"), /*#__PURE__*/React.createElement("button", {
    "aria-pressed": showFavs,
    onClick: function onClick() {
      setShowFavs(true);
      setCat("All");
      updateProc(activeProc, {
        search: "",
        code: null
      });
    },
    style: showFavs ? _objectSpread(_objectSpread({}, S.catBtnActive), {}, {
      color: "var(--accent-amber-soft)",
      borderColor: "rgba(var(--edge-warning-soft-rgb),0.4)",
      background: "var(--wash-gold-strong)"
    }) : _objectSpread(_objectSpread({}, S.catBtn), {}, {
      color: "var(--accent-amber-soft)"
    })
  }, "\u2605", " Favorites", favorites.length > 0 ? " (" + favorites.length + ")" : ""), categories.map(function (c) {
    return /*#__PURE__*/React.createElement("button", {
      key: c,
      "aria-pressed": cat === c && !showFavs,
      onClick: function onClick() {
        setCat(c);
        setShowFavs(false);
      },
      style: cat === c && !showFavs ? S.catBtnActive : S.catBtn
    }, c);
  })), !curSel && showFavs && !curSearch.trim() && /*#__PURE__*/React.createElement("div", {
    style: S.resultsList
  }, favCodes.length === 0 && mostUsed.length === 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 20,
      textAlign: "center",
      color: "var(--text-dim)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 28,
      marginBottom: 8
    }
  }, "\u2606"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 600,
      color: "var(--text-muted)",
      marginBottom: 4
    }
  }, "No favorites yet"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      lineHeight: 1.5
    }
  }, "Tap the ", "\u2606", " star next to any CPT code to add it here for quick access.")), favCodes.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "4px 0 6px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      fontWeight: 600,
      color: "var(--accent-amber-soft)",
      textTransform: "uppercase",
      letterSpacing: 1
    }
  }, "\u2605", " Favorites (", favCodes.length, ")")), favCodes.map(function (cpt, idx) {
    var count = usageCounts[cpt.code] || 0;
    var comp = cpt.wRVU * data.settings.ratePerRVU;
    // The star and the move arrows are sibling buttons laid over the row
    // (a button cannot hold a button); spacers keep the row's layout.
    var canMove = favCodes.length > 1;
    // The row's gap sits on the wrapper (a child's bottom margin would
    // collapse through it and lift the bottom-anchored arrows).
    return /*#__PURE__*/React.createElement("div", {
      key: cpt.code,
      style: {
        position: "relative",
        marginBottom: 6
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        selectCode(cpt);
        setShowFavs(false);
      },
      style: _objectSpread(_objectSpread({}, S.resultItem), {}, {
        marginBottom: 0,
        borderLeft: "3px solid rgba(var(--edge-warning-soft-rgb),0.4)",
        position: "relative",
        minHeight: canMove ? 88 : undefined
      })
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 6
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: S.resultCode
    }, cpt.code), count > 0 && /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 9,
        padding: "1px 6px",
        borderRadius: 10,
        background: "var(--tag-primary-active)",
        color: "var(--accent-sky-soft)",
        fontFamily: "JetBrains Mono",
        fontWeight: 600
      }
    }, "x", count)), /*#__PURE__*/React.createElement("div", {
      style: _objectSpread(_objectSpread({}, S.resultDesc), {}, {
        marginTop: 3
      })
    }, cpt.friendly || cpt.desc), cpt.friendly && /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 10,
        color: "var(--text-faint)",
        marginTop: 2
      }
    }, cpt.desc), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 8,
        alignItems: "center",
        marginTop: 4
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 11,
        color: "var(--text-muted)"
      }
    }, cpt.category))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-end",
        gap: 4,
        flexShrink: 0,
        marginLeft: 8
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 6
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        textAlign: "right"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: _objectSpread(_objectSpread({}, S.resultRVU), {}, {
        fontSize: 14
      })
    }, cpt.wRVU), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 10,
        color: "var(--text-dim)"
      }
    }, " wRVU")), /*#__PURE__*/React.createElement("span", {
      "aria-hidden": "true",
      style: {
        width: 18,
        flexShrink: 0
      }
    })), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 10,
        fontFamily: "JetBrains Mono",
        color: "var(--accent-green)"
      }
    }, "$", comp.toFixed(0))))), /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        toggleFav(cpt.code);
      },
      "aria-label": "Favorite " + cpt.code,
      "aria-pressed": true,
      style: _objectSpread(_objectSpread({}, S.hitBtn), {}, {
        position: "absolute",
        top: 0,
        right: 0,
        fontSize: 18,
        color: "var(--accent-star)"
      })
    }, "\u2605"), canMove && /*#__PURE__*/React.createElement("div", {
      style: {
        position: "absolute",
        right: 0,
        bottom: 0,
        display: "flex"
      }
    }, idx > 0 && /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        moveFav(cpt.code, -1);
      },
      "aria-label": "Move " + cpt.code + " up",
      style: _objectSpread(_objectSpread({}, S.hitBtn), {}, {
        fontSize: 14,
        color: "var(--text-faint)"
      })
    }, "\u25B2"), idx < favCodes.length - 1 && /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        moveFav(cpt.code, 1);
      },
      "aria-label": "Move " + cpt.code + " down",
      style: _objectSpread(_objectSpread({}, S.hitBtn), {}, {
        fontSize: 14,
        color: "var(--text-faint)"
      })
    }, "\u25BC")));
  }), mostUsed.length > 0 && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "12px 0 6px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      borderTop: favCodes.length > 0 ? "1px solid var(--border-default)" : "none",
      marginTop: favCodes.length > 0 ? 8 : 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      fontWeight: 600,
      color: "var(--accent-sky)",
      textTransform: "uppercase",
      letterSpacing: 1
    }
  }, "Most Used"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 10,
      color: "var(--text-faint)"
    }
  }, "Based on your history")), mostUsed.map(function (cpt) {
    var count = usageCounts[cpt.code] || 0;
    var comp = cpt.wRVU * data.settings.ratePerRVU;
    return /*#__PURE__*/React.createElement("div", {
      key: cpt.code,
      style: {
        position: "relative"
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        selectCode(cpt);
        setShowFavs(false);
      },
      style: _objectSpread(_objectSpread({}, S.resultItem), {}, {
        borderLeft: "3px solid rgba(var(--edge-primary-rgb),0.3)"
      })
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 6
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: S.resultCode
    }, cpt.code), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 9,
        padding: "1px 6px",
        borderRadius: 10,
        background: "var(--tag-primary-active)",
        color: "var(--accent-sky-soft)",
        fontFamily: "JetBrains Mono",
        fontWeight: 600
      }
    }, "x", count)), /*#__PURE__*/React.createElement("div", {
      style: _objectSpread(_objectSpread({}, S.resultDesc), {}, {
        marginTop: 3
      })
    }, cpt.friendly || cpt.desc), cpt.friendly && /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 10,
        color: "var(--text-faint)",
        marginTop: 2
      }
    }, cpt.desc), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: "var(--text-muted)",
        marginTop: 3
      }
    }, cpt.category)), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-end",
        gap: 4,
        flexShrink: 0,
        marginLeft: 8
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 6
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        textAlign: "right"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: _objectSpread(_objectSpread({}, S.resultRVU), {}, {
        fontSize: 14
      })
    }, cpt.wRVU), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 10,
        color: "var(--text-dim)"
      }
    }, " wRVU")), /*#__PURE__*/React.createElement("span", {
      "aria-hidden": "true",
      style: {
        width: 18,
        flexShrink: 0
      }
    })), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 10,
        fontFamily: "JetBrains Mono",
        color: "var(--accent-green)"
      }
    }, "$", comp.toFixed(0))))), /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        toggleFav(cpt.code);
      },
      "aria-label": "Favorite " + cpt.code,
      "aria-pressed": false,
      style: _objectSpread(_objectSpread({}, S.hitBtn), {}, {
        position: "absolute",
        top: 0,
        right: 0,
        fontSize: 18,
        color: "var(--text-ghost)"
      })
    }, "\u2606"));
  }))), !curSel && (!showFavs || curSearch.trim()) && /*#__PURE__*/React.createElement("div", {
    style: S.resultsList
  }, filtered.slice(0, 20).map(function (cpt) {
    var count = usageCounts[cpt.code] || 0;
    var comp = cpt.wRVU * data.settings.ratePerRVU;
    return /*#__PURE__*/React.createElement("div", {
      key: cpt.code,
      style: {
        position: "relative"
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        selectCode(cpt);
        setShowFavs(false);
      },
      style: S.resultItem
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 6
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: S.resultCode
    }, cpt.code), count > 0 && /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 9,
        padding: "1px 6px",
        borderRadius: 10,
        background: "var(--tag-primary-active)",
        color: "var(--accent-sky-soft)",
        fontFamily: "JetBrains Mono",
        fontWeight: 600
      }
    }, "x", count)), /*#__PURE__*/React.createElement("div", {
      style: _objectSpread(_objectSpread({}, S.resultDesc), {}, {
        marginTop: 3
      })
    }, cpt.friendly || cpt.desc), cpt.friendly && /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 10,
        color: "var(--text-faint)",
        marginTop: 2
      }
    }, cpt.desc), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 8,
        alignItems: "center",
        marginTop: 3
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 11,
        color: "var(--text-muted)"
      }
    }, cpt.category), getGlobalDays(cpt.code) && /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 9,
        padding: "1px 5px",
        borderRadius: 4,
        background: "var(--wash-neutral-strong)",
        border: "1px solid rgba(var(--edge-neutral-rgb),0.15)",
        color: getGlobalColor(cpt.code),
        fontFamily: "JetBrains Mono",
        fontWeight: 600
      }
    }, getGlobalDays(cpt.code)))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-end",
        gap: 2,
        flexShrink: 0,
        marginLeft: 8
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 6
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        textAlign: "right"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: _objectSpread(_objectSpread({}, S.resultRVU), {}, {
        fontSize: 14
      })
    }, cpt.wRVU), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 10,
        color: "var(--text-dim)"
      }
    }, " wRVU")), /*#__PURE__*/React.createElement("span", {
      "aria-hidden": "true",
      style: {
        width: 18,
        flexShrink: 0
      }
    })), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 10,
        fontFamily: "JetBrains Mono",
        color: "var(--accent-green)"
      }
    }, "$", comp.toFixed(0))))), /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        toggleFav(cpt.code);
      },
      "aria-label": "Favorite " + cpt.code,
      "aria-pressed": isFav(cpt.code),
      style: _objectSpread(_objectSpread({}, S.hitBtn), {}, {
        position: "absolute",
        top: 0,
        right: 0,
        fontSize: 18,
        color: isFav(cpt.code) ? "var(--accent-star)" : "var(--text-ghost)"
      })
    }, isFav(cpt.code) ? "\u2605" : "\u2606"));
  }), filtered.length === 0 && curSearch && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 20,
      textAlign: "center",
      color: "var(--text-dim)"
    }
  }, "No matching CPT codes found"), filtered.length > 20 && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "8px 4px",
      textAlign: "center",
      fontSize: 11,
      color: "var(--text-dim)"
    }
  }, "Showing 20 of " + filtered.length + " matches - type more to narrow")), curSel && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: S.selectedCard
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: S.selectedCode
  }, curSel.code), /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      toggleFav(curSel.code);
    },
    "aria-label": "Favorite " + curSel.code,
    "aria-pressed": isFav(curSel.code),
    style: _objectSpread(_objectSpread({}, S.hitBtn), {}, {
      margin: -11,
      fontSize: 22,
      color: isFav(curSel.code) ? "var(--accent-star)" : "var(--text-faint)"
    })
  }, isFav(curSel.code) ? "\u2605" : "\u2606"), usageCounts[curSel.code] > 0 && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 10,
      padding: "2px 7px",
      borderRadius: 10,
      background: "var(--tag-primary-active)",
      color: "var(--accent-sky-soft)",
      fontFamily: "JetBrains Mono",
      fontWeight: 600
    }
  }, "x", usageCounts[curSel.code])), /*#__PURE__*/React.createElement("button", {
    onClick: clearCode,
    "aria-label": "Remove code",
    style: _objectSpread(_objectSpread({}, S.hitBtn), {}, {
      margin: "-9px -14px",
      color: "var(--text-dim)",
      fontSize: 18
    })
  }, "x")), /*#__PURE__*/React.createElement("div", {
    style: S.selectedDesc
  }, curSel.friendly || curSel.desc), curSel.friendly && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: "var(--text-faint)",
      marginTop: 2
    }
  }, curSel.desc), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 16,
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: "var(--text-dim)"
    }
  }, "Base wRVU"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 18,
      fontFamily: "JetBrains Mono",
      color: "var(--text-primary)",
      fontWeight: 600
    }
  }, curSel.wRVU)), curMods.length > 0 && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: "var(--text-dim)"
    }
  }, "Adjusted"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 18,
      fontFamily: "JetBrains Mono",
      color: "var(--accent-sky)",
      fontWeight: 600
    }
  }, calcProcRVU(cur).toFixed(2))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: "var(--text-dim)"
    }
  }, "Compensation"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 18,
      fontFamily: "JetBrains Mono",
      color: "var(--accent-green)",
      fontWeight: 600
    }
  }, "$", (creditedRVU(encPreview(calcProcRVU(cur))) * data.settings.ratePerRVU).toFixed(0), ncNow && /*#__PURE__*/React.createElement("span", {
    style: _objectSpread(_objectSpread({}, S.ncTag), {}, {
      marginLeft: 6
    })
  }, "no credit"))))), function () {
    var alreadyCodes = procs.map(function (p) {
      return p.code;
    }).filter(Boolean);
    // The card's saved cases count as in the case for an add-on's primary.
    var suggestions = getCompanionSuggestions(curSel.code, data.entries, cptMap, alreadyCodes, seqOn ? seqMates.map(function (m) {
      return m.code;
    }) : []);
    if (suggestions.length === 0) return null;
    return /*#__PURE__*/React.createElement("div", {
      style: {
        marginBottom: 8,
        animation: "rvuFadeIn 0.2s ease-out"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: "var(--text-dim)",
        marginBottom: 5,
        fontWeight: 600
      }
    }, "Also add?"), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 6,
        flexWrap: "wrap"
      }
    }, suggestions.map(function (s) {
      return /*#__PURE__*/React.createElement("button", {
        key: s.code,
        onClick: function onClick() {
          addSuggestion(s);
        },
        style: {
          minWidth: 44,
          minHeight: 44,
          maxWidth: "100%",
          overflowWrap: "anywhere",
          padding: "6px 10px",
          borderRadius: 8,
          cursor: "pointer",
          border: s.source === "history" ? "1px solid rgba(var(--edge-call-rgb),0.3)" : "1px solid rgba(var(--edge-primary-rgb),0.25)",
          background: s.source === "history" ? "var(--wash-call-soft)" : "var(--wash-primary-soft)",
          display: "flex",
          flexDirection: "column",
          gap: 1,
          alignItems: "flex-start",
          justifyContent: "center",
          transition: "all 0.15s ease"
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          display: "flex",
          alignItems: "center",
          gap: 5
        }
      }, /*#__PURE__*/React.createElement("span", {
        style: {
          fontSize: 11,
          fontFamily: "JetBrains Mono",
          fontWeight: 700,
          color: s.source === "history" ? "var(--accent-violet)" : "var(--accent-sky)"
        }
      }, s.code), /*#__PURE__*/React.createElement("span", {
        style: {
          fontSize: 10,
          fontFamily: "JetBrains Mono",
          color: "var(--accent-green)"
        }
      }, s.wRVU)), /*#__PURE__*/React.createElement("span", {
        style: {
          fontSize: 10,
          color: "var(--text-muted)",
          lineHeight: 1.2
        }
      }, s.label));
    })));
  }(), /*#__PURE__*/React.createElement("div", {
    style: S.fieldGroup
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 6
    }
  }, /*#__PURE__*/React.createElement("label", {
    style: _objectSpread(_objectSpread({}, S.fieldLabel), {}, {
      marginBottom: 0
    })
  }, "Modifiers"), /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      setShowModHelp(!showModHelp);
    },
    "aria-expanded": showModHelp,
    style: _objectSpread(_objectSpread({}, S.hitBtn), {}, {
      margin: "-6px 0"
    })
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      border: "1px solid var(--border-default)",
      borderRadius: 6,
      color: showModHelp ? "var(--accent-sky)" : "var(--text-dim)",
      fontSize: 11,
      padding: "2px 8px"
    }
  }, showModHelp ? "Hide Guide" : "? Guide"))), showModHelp && /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 10,
      padding: 12,
      borderRadius: 10,
      background: "var(--bg-inset)",
      border: "1px solid var(--border-default)",
      animation: "rvuFadeIn 0.2s ease-out"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      fontWeight: 700,
      color: "var(--text-bright)",
      marginBottom: 8
    }
  }, "When to Use Each Modifier"), MODIFIERS.map(function (m) {
    return /*#__PURE__*/React.createElement("div", {
      key: m.code,
      style: {
        padding: "8px 0",
        borderBottom: "1px solid var(--border-default)"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 6,
        marginBottom: 3
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 13,
        fontFamily: "JetBrains Mono",
        color: "var(--accent-sky)",
        fontWeight: 700
      }
    }, m.code), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 12,
        color: "var(--text-primary)",
        fontWeight: 600
      }
    }, m.label), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 10,
        fontFamily: "JetBrains Mono",
        color: "var(--accent-green)"
      }
    }, m.desc)), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: "var(--text-muted)",
        lineHeight: 1.5
      }
    }, m.guide));
  })), /*#__PURE__*/React.createElement("div", {
    style: S.modGrid
  }, MODIFIERS.map(function (m) {
    return /*#__PURE__*/React.createElement("button", {
      key: m.code,
      onClick: function onClick() {
        toggleMod(m.code);
      },
      style: curMods.includes(m.code) ? S.modBtnActive : S.modBtn
    }, /*#__PURE__*/React.createElement("span", {
      style: S.modCode
    }, m.code), /*#__PURE__*/React.createElement("span", {
      style: S.modLabel
    }, m.label), /*#__PURE__*/React.createElement("span", {
      style: S.modFactor
    }, m.desc));
  })))), canSave && /*#__PURE__*/React.createElement("div", {
    style: _objectSpread(_objectSpread({}, S.card), {}, {
      background: "linear-gradient(135deg, var(--card-main-from), var(--card-main-to))",
      border: isCall ? "1px solid rgba(var(--edge-call-rgb),0.3)" : "1px solid var(--border-default)",
      marginTop: 8
    })
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: 6,
      justifyContent: "space-between",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: S.cardLabel
  }, "Encounter Summary"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      minWidth: 0,
      alignItems: "center",
      gap: 6
    }
  }, !tplSaving && /*#__PURE__*/React.createElement("button", {
    onClick: openTplForm,
    style: {
      minWidth: 44,
      minHeight: 44,
      padding: "6px 10px",
      borderRadius: 6,
      border: "1px solid rgba(var(--edge-success-rgb),0.3)",
      background: "transparent",
      color: "var(--accent-green-soft)",
      fontSize: 12,
      fontWeight: 700,
      cursor: "pointer"
    }
  }, "Save as template"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 10,
      overflowWrap: "anywhere",
      padding: "2px 8px",
      borderRadius: 4,
      background: isCall ? "var(--tag-call-selected)" : "var(--tag-primary-selected)",
      color: isCall ? "var(--accent-violet)" : "var(--accent-sky-soft)",
      fontWeight: 600
    }
  }, isCall ? "Call" + (pickedSite ? " - " + pickedSite.name : "") : "Private"), ncNow && /*#__PURE__*/React.createElement("span", {
    style: S.ncTag
  }, "no credit"))), tplSaving && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 8,
      padding: 10,
      borderRadius: 8,
      background: "var(--bg-inset)",
      border: "1px solid rgba(var(--edge-success-rgb),0.25)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      fontWeight: 600,
      color: "var(--accent-green-soft)",
      marginBottom: 6
    }
  }, "New template from this selection (", procs.filter(function (p) {
    return p.code;
  }).length, " code", procs.filter(function (p) {
    return p.code;
  }).length === 1 ? "" : "s", ")"), /*#__PURE__*/React.createElement("label", {
    htmlFor: "log-template-name",
    style: S.fieldLabel
  }, "Template name"), /*#__PURE__*/React.createElement("input", {
    type: "text",
    id: "log-template-name",
    value: tplName,
    onChange: function onChange(e) {
      setTplName(e.target.value);
    },
    placeholder: "e.g. Lap chole + IOC",
    autoFocus: true,
    style: _objectSpread(_objectSpread({}, S.searchInput), {}, {
      marginBottom: 6
    })
  }), /*#__PURE__*/React.createElement("label", {
    htmlFor: "log-template-note",
    style: S.fieldLabel
  }, "Default note (optional - applied only when the note field is empty)"), /*#__PURE__*/React.createElement("input", {
    type: "text",
    id: "log-template-note",
    value: tplNote,
    onChange: function onChange(e) {
      setTplNote(e.target.value);
    },
    placeholder: "No default note",
    style: _objectSpread(_objectSpread({}, S.searchInput), {}, {
      marginBottom: 6
    })
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: "var(--text-faint)",
      lineHeight: 1.5,
      marginBottom: 8
    }
  }, "Templates store CPT codes only - keep names and default notes free of patient info. The note above was copied from the current case; edit or clear it before saving."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      setTplSaving(false);
    },
    style: {
      padding: "7px 12px",
      borderRadius: 8,
      border: "1px solid var(--border-default)",
      background: "transparent",
      color: "var(--text-muted)",
      fontSize: 12,
      cursor: "pointer"
    }
  }, "Cancel"), /*#__PURE__*/React.createElement("button", {
    onClick: saveTemplate,
    className: "rvu-action",
    disabled: !tplName.trim(),
    style: _objectSpread(_objectSpread({}, S.saveBtn), {}, {
      flex: 1,
      padding: "7px 12px",
      fontSize: 12,
      opacity: tplName.trim() ? 1 : 0.4
    })
  }, "Save template"))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 8
    }
  }, procs.filter(function (p) {
    return p.code;
  }).map(function (p, i) {
    var info = cptMap[p.code];
    var adj = calcProcRVU(p);
    return /*#__PURE__*/React.createElement("div", {
      key: p.id,
      style: {
        display: "flex",
        justifyContent: "space-between",
        padding: "4px 0",
        borderBottom: i < procs.filter(function (x) {
          return x.code;
        }).length - 1 ? "1px solid rgba(var(--edge-divider-rgb),0.5)" : "none"
      }
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 12,
        fontFamily: "JetBrains Mono",
        color: "var(--accent-sky)",
        fontWeight: 600
      }
    }, p.code), p.mods.map(function (m) {
      return /*#__PURE__*/React.createElement("span", {
        key: m,
        style: {
          fontSize: 10,
          color: "var(--accent-amber-soft)",
          marginLeft: 4
        }
      }, m);
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: "var(--text-muted)"
      }
    }, info ? info.friendly || info.desc : "")), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 13,
        fontFamily: "JetBrains Mono",
        color: ncNow ? "var(--text-dim)" : "var(--text-primary)",
        fontWeight: 600
      }
    }, adj.toFixed(2)));
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      marginTop: 8,
      paddingTop: 8,
      borderTop: "1px solid var(--border-default)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      color: "var(--text-muted)",
      fontWeight: 600
    }
  }, "Total"), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "right"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 18,
      fontFamily: "JetBrains Mono",
      color: "var(--text-bright)",
      fontWeight: 700
    }
  }, ncNow ? /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--text-dim)"
    }
  }, ncRVUNow.toFixed(2) + " wRVU ", /*#__PURE__*/React.createElement("span", {
    style: S.ncTag
  }, "no credit")) : credRVU.toFixed(2) + " wRVU"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontFamily: "JetBrains Mono",
      color: "var(--accent-green)"
    }
  }, "$", totalComp.toFixed(0))))), seqShow && function () {
    var typed = procs.length,
      show = seqPlan.show;
    var fig = function fig(v) {
      return typeof v === "number" && isFinite(v) ? v.toFixed(2) : "?";
    };
    var nameOf = function nameOf(i) {
      return seqR.lines[i].code + (i >= typed ? " (saved)" : "");
    };
    var listOf = function listOf(a) {
      return a.length <= 2 ? a.join(" and ") : a.slice(0, -1).join(", ") + " and " + a[a.length - 1];
    };
    var leadText = function leadText(idx) {
      return idx.length ? listOf(idx.map(nameOf)) + (idx.length === 1 ? " leads" : " lead") : "";
    };
    var needs = function needs(o) {
      return "Needs " + listOf(o.savedLines.map(nameOf)) + " changed - edit " + (o.savedLines.length === 1 ? "it" : "them") + " in History";
    };
    // A flag that does not name its line gets the line's code in front; a
    // saved line's code is marked (saved).
    var flagText = function flagText(f) {
      var c = seqR.lines[f.line].code,
        at = c ? f.text.indexOf(c) : -1;
      return !c ? f.text : at === -1 ? nameOf(f.line) + ": " + f.text : f.text.slice(0, at) + nameOf(f.line) + f.text.slice(at + c.length);
    };
    var cText = {
      fontSize: 11,
      color: "var(--text-primary)",
      lineHeight: 1.5
    };
    var cQuiet = {
      fontSize: 11,
      color: "var(--text-muted)",
      lineHeight: 1.5
    };
    var cHead = {
      fontSize: 12,
      fontWeight: 700,
      color: "var(--text-primary)",
      lineHeight: 1.5
    };
    var cRow = {
      display: "flex",
      justifyContent: "space-between",
      gap: 8
    };
    var cNum = {
      fontFamily: "JetBrains Mono",
      whiteSpace: "nowrap"
    };
    var cCol = {
      flex: 1,
      minWidth: 0,
      display: "flex",
      flexDirection: "column",
      gap: 2
    };
    var cApply = {
      flex: 1,
      minHeight: 44,
      borderRadius: 8,
      border: "none",
      background: "var(--fill-confirm)",
      color: "var(--on-confirm)",
      fontSize: 12,
      fontWeight: 700,
      cursor: "pointer"
    };
    // The card's three buttons, each built once (the two orders' only
    // writes of the rows are these taps).
    var apply = /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        var next = caseApplyOrder(procs, seqR, "main");
        if (next) setProcs(next);
      },
      style: show === "both" ? _objectSpread(_objectSpread({}, cApply), {}, {
        flex: "none",
        marginTop: "auto"
      }) : cApply
    }, "Apply");
    var other = /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        var next = caseApplyOrder(procs, seqR, "alt");
        if (next) setProcs(next);
      },
      style: _objectSpread(_objectSpread({}, cApply), {}, {
        flex: "none",
        marginTop: "auto"
      })
    }, "Use this order");
    var keep = /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        setSeqKept(seqSig);
      },
      style: {
        minHeight: 44,
        padding: "0 12px",
        borderRadius: 8,
        border: "1px solid var(--border-default)",
        background: "transparent",
        color: "var(--text-muted)",
        fontSize: 12,
        cursor: "pointer"
      }
    }, "Keep as is");
    var nc = ncNow ? " (no credit)" : "";
    var leads = [],
      mainLeads = [],
      altLeads = [];
    seqPlan.leads.forEach(function (on, i) {
      if (on) leads.push(i);
    });
    if (show === "both") seqR.lines.forEach(function (l, i) {
      var a = seqR.alt.lines[i];
      if (l.lead && !a.lead) mainLeads.push(i);
      if (a.lead && !l.lead) altLeads.push(i);
    });
    // Warnings ("! ") and notes; under "both" its measures-disagree note is
    // what the two columns show, so it is not repeated.
    var extra = seqPlan.flags.map(function (f, k) {
      return /*#__PURE__*/React.createElement("div", {
        key: "f" + k,
        style: _objectSpread(_objectSpread({}, cText), {}, {
          color: "var(--accent-amber)",
          marginTop: 4
        })
      }, "! " + flagText(f));
    }).concat(seqPlan.notes.filter(function (n) {
      return !(show === "both" && n.kind === "measures-disagree");
    }).map(function (n, k) {
      return /*#__PURE__*/React.createElement("div", {
        key: "n" + k,
        style: _objectSpread(_objectSpread({}, cQuiet), {}, {
          marginTop: 4
        })
      }, n.text);
    }));
    return /*#__PURE__*/React.createElement("div", {
      style: {
        marginBottom: 12,
        padding: "8px 10px",
        borderRadius: 8,
        border: "1px solid rgba(var(--edge-warning-rgb),0.3)",
        background: "var(--wash-warning-soft)"
      }
    }, show === "proposal" && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
      style: cHead
    }, "Suggested sequencing" + (leads.length ? ": " + leadText(leads) : "")), seqR.lines.map(function (l, i) {
      if (i < typed && !l.changed) return null;
      return /*#__PURE__*/React.createElement("div", {
        key: "l" + i,
        style: _objectSpread(_objectSpread({}, cRow), cText)
      }, /*#__PURE__*/React.createElement("span", null, i < typed ? l.code + (l.proposed.length > l.modifiers.length ? ": add -51" : ": remove -51") : nameOf(i)), /*#__PURE__*/React.createElement("span", {
        style: cNum
      }, i < typed ? fig(seqTot.lines[i].before) + " \u2192 " + fig(seqTot.lines[i].main) : fig(seqTot.lines[i].before)));
    }), /*#__PURE__*/React.createElement("div", {
      style: _objectSpread(_objectSpread(_objectSpread({}, cRow), cText), {}, {
        fontWeight: 700,
        marginTop: 4
      })
    }, /*#__PURE__*/React.createElement("span", null, "Case total" + nc), /*#__PURE__*/React.createElement("span", {
      style: cNum
    }, fig(seqTot.before) + (seqTot.main === null ? "" : " \u2192 " + fig(seqTot.main)) + " wRVU")), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 6,
        marginTop: 6
      }
    }, seqPlan.main.applies ? apply : seqPlan.main.savedLines.length ? /*#__PURE__*/React.createElement("div", {
      style: _objectSpread(_objectSpread({}, cQuiet), {}, {
        flex: 1,
        alignSelf: "center"
      })
    }, needs(seqPlan.main)) : null, keep)), show === "both" && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
      style: cHead
    }, "Two ways to sequence this case"), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 8,
        marginTop: 4
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: cCol
    }, /*#__PURE__*/React.createElement("div", {
      style: cQuiet
    }, "By work RVU"), /*#__PURE__*/React.createElement("div", {
      style: _objectSpread(_objectSpread({}, cText), {}, {
        fontWeight: 700
      })
    }, leadText(mainLeads)), /*#__PURE__*/React.createElement("div", {
      style: _objectSpread(_objectSpread({}, cText), {}, {
        fontFamily: "JetBrains Mono"
      })
    }, seqTot.main === null ? "" : fig(seqTot.main) + " wRVU" + nc), seqPlan.main.applies ? apply : /*#__PURE__*/React.createElement("div", {
      style: _objectSpread(_objectSpread({}, cQuiet), {}, {
        marginTop: "auto"
      })
    }, seqPlan.main.savedLines.length ? needs(seqPlan.main) : "The case follows this order")), /*#__PURE__*/React.createElement("div", {
      style: cCol
    }, /*#__PURE__*/React.createElement("div", {
      style: cQuiet
    }, "By CMS's facility total"), /*#__PURE__*/React.createElement("div", {
      style: _objectSpread(_objectSpread({}, cText), {}, {
        fontWeight: 700
      })
    }, leadText(altLeads)), /*#__PURE__*/React.createElement("div", {
      style: _objectSpread(_objectSpread({}, cText), {}, {
        fontFamily: "JetBrains Mono"
      })
    }, seqTot.alt === null ? "" : fig(seqTot.alt) + " wRVU" + nc), seqPlan.alt.applies ? other : /*#__PURE__*/React.createElement("div", {
      style: _objectSpread(_objectSpread({}, cQuiet), {}, {
        marginTop: "auto"
      })
    }, seqPlan.alt.savedLines.length ? needs(seqPlan.alt) : "The case follows this order"))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 6,
        marginTop: 6
      }
    }, keep)), show === "flags" && /*#__PURE__*/React.createElement("div", {
      style: cHead
    }, "Check this case"), extra, show === "flags" && /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 6,
        marginTop: 6
      }
    }, keep));
  }(), /*#__PURE__*/React.createElement("div", {
    style: S.fieldGroup
  }, /*#__PURE__*/React.createElement("label", {
    style: S.fieldLabel
  }, "Case Notes (optional)"), /*#__PURE__*/React.createElement("textarea", {
    value: notes,
    onChange: function onChange(e) {
      setNotes(e.target.value);
    },
    placeholder: "Complexity, attending, indication, complications...",
    style: S.notesInput,
    rows: 2
  })), (canSave || saved) && function () {
    var nCodes = procs.filter(function (p) {
      return p.code;
    }).length;
    var mode = isCall ? "Call" + (pickedSite ? " - " + pickedSite.name : callSite === CALL_SITE_OTHER ? " - other site" : "") : "Private";
    var fix = saved ? "" : !isYMD(date) ? "Pick a valid date" : needSite ? "Pick the call site" : "";
    var toTop = function toTop() {
      var sc = document.querySelector(".rvu-content");
      if (sc) sc.scrollTop = 0;
    };
    var line1 = /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: "var(--text-muted)",
        whiteSpace: "nowrap",
        overflow: "hidden",
        textOverflow: "ellipsis"
      }
    }, nCodes + " code" + (nCodes === 1 ? "" : "s") + " \xB7 " + mode, seqHint && /*#__PURE__*/React.createElement("span", {
      style: {
        color: "var(--accent-amber)"
      }
    }, " \xB7 sequencing suggested"));
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: barPinned ? "sticky" : "static",
        bottom: 0,
        zIndex: 5,
        height: 64,
        boxSizing: "border-box",
        display: "flex",
        alignItems: "center",
        gap: 10,
        marginTop: 8,
        background: "var(--bg-base)",
        borderTop: "1px solid var(--border-default)"
      }
    }, saved ? /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0,
        fontSize: 13,
        fontWeight: 600,
        color: "var(--accent-green)",
        whiteSpace: "nowrap",
        overflow: "hidden",
        textOverflow: "ellipsis"
      }
    }, saved) : fix ? /*#__PURE__*/React.createElement("button", {
      onClick: toTop,
      style: {
        flex: 1,
        minWidth: 0,
        minHeight: 44,
        textAlign: "left",
        background: "none",
        border: "none",
        padding: 0,
        cursor: "pointer"
      }
    }, line1, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 13,
        fontWeight: 600,
        color: "var(--accent-amber)"
      }
    }, fix + " \u2191")) : /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0
      }
    }, line1, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 16,
        fontFamily: "JetBrains Mono",
        fontWeight: 700,
        color: "var(--text-bright)",
        whiteSpace: "nowrap"
      }
    }, ncNow ? /*#__PURE__*/React.createElement("span", {
      style: {
        color: "var(--text-dim)"
      }
    }, ncRVUNow.toFixed(2) + " wRVU ", /*#__PURE__*/React.createElement("span", {
      style: S.ncTag
    }, "no credit")) : credRVU.toFixed(2) + " wRVU")), /*#__PURE__*/React.createElement("button", {
      onClick: save,
      className: saved ? "" : "rvu-action",
      disabled: !!saved || !saveReady,
      style: {
        flexShrink: 0,
        height: 48,
        padding: "0 18px",
        borderRadius: 12,
        border: "none",
        color: "var(--on-fill)",
        fontSize: 15,
        fontWeight: 700,
        cursor: "pointer",
        opacity: saved || saveReady ? 1 : 0.45,
        background: saved ? "linear-gradient(135deg, var(--fill-success), var(--fill-success-end))" : isCall ? "linear-gradient(135deg, var(--fill-call), var(--fill-call-end))" : "linear-gradient(135deg, var(--fill-primary), var(--fill-primary-end))"
      }
    }, saved ? "\u2713 Logged" : "Log " + (isCall ? "Call" : "Private")));
  }());
}

// --- CMS PFS File Parser ---
