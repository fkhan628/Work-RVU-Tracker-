"use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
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
// COMPARE (Institution vs Measured)
// =======================================
function Compare(_ref) {
  var data = _ref.data,
    upd = _ref.upd,
    setView = _ref.setView,
    showComp = _ref.showComp,
    toggleComp = _ref.toggleComp;
  var instData = data.institutionData || [];
  var entries = data.entries || [];
  var settings = data.settings || {};
  var _useState = useState(""),
    _useState2 = _slicedToArray(_useState, 2),
    editMonth = _useState2[0],
    setEditMonth = _useState2[1];
  var _useState3 = useState(""),
    _useState4 = _slicedToArray(_useState3, 2),
    editWork = _useState4[0],
    setEditWork = _useState4[1];
  var _useState5 = useState(""),
    _useState6 = _slicedToArray(_useState5, 2),
    editSplit = _useState6[0],
    setEditSplit = _useState6[1];
  var _useState7 = useState(""),
    _useState8 = _slicedToArray(_useState7, 2),
    editCases = _useState8[0],
    setEditCases = _useState8[1];
  var _useState9 = useState(false),
    _useState10 = _slicedToArray(_useState9, 2),
    showAdd = _useState10[0],
    setShowAdd = _useState10[1];
  // The row being edited, by identity (never a list index: a delete or an
  // import while the form is open would shift an index onto another month).
  var _useState11 = useState(null),
    _useState12 = _slicedToArray(_useState11, 2),
    editRow = _useState12[0],
    setEditRow = _useState12[1];
  var _useState13 = useState(function () {
      return String(new Date().getFullYear());
    }),
    _useState14 = _slicedToArray(_useState13, 2),
    viewYear = _useState14[0],
    setViewYear = _useState14[1];
  var _useState15 = useState(false),
    _useState16 = _slicedToArray(_useState15, 2),
    showMonthlyDetail = _useState16[0],
    setShowMonthlyDetail = _useState16[1];
  var _useState17 = useState(null),
    _useState18 = _slicedToArray(_useState17, 2),
    xlRows = _useState18[0],
    setXlRows = _useState18[1];
  var _useState19 = useState({}),
    _useState20 = _slicedToArray(_useState19, 2),
    xlPicks = _useState20[0],
    setXlPicks = _useState20[1];
  var setXlPreview = function setXlPreview(rows) {
    setXlRows(rows);
    setXlPicks({});
  };
  var planSheet = function planSheet(input, picks) {
    var groups = new Map(),
      rows = [],
      conflicts = [],
      pending = 0;
    (input || []).forEach(function (row) {
      if (!groups.has(row.month)) groups.set(row.month, []);
      var options = groups.get(row.month);
      if (!options.some(function (e) {
        return e.workRVU === row.workRVU && e.splitRVU === row.splitRVU && e.cases === row.cases;
      })) options.push(row);
    });
    groups.forEach(function (options, month) {
      if (options.length > 1) conflicts.push({
        month: month,
        options: options
      });
      var selected = options.length === 1 ? options[0] : options[picks[month]];
      if (selected) rows.push(selected);else pending++;
    });
    return {
      rows: rows,
      conflicts: conflicts,
      pending: pending,
      count: groups.size
    };
  };
  var xlPlan = useMemo(function () {
    return planSheet(xlRows, xlPicks);
  }, [xlRows, xlPicks]);
  var xlPreview = xlRows ? xlPlan.rows : null;
  var _useState21 = useState(""),
    _useState22 = _slicedToArray(_useState21, 2),
    xlError = _useState22[0],
    setXlError = _useState22[1];
  var _useState23 = useState(0),
    _useState24 = _slicedToArray(_useState23, 2),
    xlSheet = _useState24[0],
    setXlSheet = _useState24[1];
  var _useState25 = useState([]),
    _useState26 = _slicedToArray(_useState25, 2),
    xlSheets = _useState26[0],
    setXlSheets = _useState26[1];
  var _useState27 = useState(null),
    _useState28 = _slicedToArray(_useState27, 2),
    xlRawWb = _useState28[0],
    setXlRawWb = _useState28[1];
  var _useState29 = useState(false),
    _useState30 = _slicedToArray(_useState29, 2),
    xlLoading = _useState30[0],
    setXlLoading = _useState30[1];
  var xlRef = useRef(null);
  // The Excel preview panel is open while there is a preview, and also while
  // a workbook of two or more sheets is loaded with no preview (the chosen
  // sheet has no rows), so its sheet chooser stays reachable.
  var xlPanel = !!xlPreview || !!xlRawWb && xlSheets.length > 1;

  // Excel cell value -> "YYYY-MM". ALL LOCAL, no UTC anywhere: the old path
  // built an absolute UTC instant ((serial - 25569) * 86400000) and read it
  // with local getters - at UTC-6 a Jan-1 serial reads as Dec-31 18:00
  // local, shifting the month (and at year boundaries the year). Serials
  // now map through local date PARTS from the Excel epoch (1899-12-30);
  // the Date constructor's day-field overflow does the calendar walk with
  // no timezone involved. Text month labels are parsed as text.
  var excelDateToYM = function excelDateToYM(v) {
    if (v === null || v === undefined || v === "") return null;
    var y = 0,
      m = 0,
      mm;
    if (typeof v === "string") {
      var s = v.trim();
      mm = s.match(/^(\d{4})-(\d{1,2})(?:-(\d{1,2}))?$/);
      if (mm && mm[3] && !isYMD(mm[1] + "-" + mm[2].padStart(2, "0") + "-" + mm[3].padStart(2, "0"))) return null;
      if (mm) {
        y = parseInt(mm[1], 10);
        m = parseInt(mm[2], 10);
      }
      if (!y) {
        // "Mar 2026", "March, 2026", "Mar-2026"
        mm = s.match(/^([A-Za-z]{3,})\.?[\s,-]+(\d{4})$/);
        if (mm) {
          var abbr = {
            jan: 1,
            feb: 2,
            mar: 3,
            apr: 4,
            may: 5,
            jun: 6,
            jul: 7,
            aug: 8,
            sep: 9,
            oct: 10,
            nov: 11,
            dec: 12
          };
          var mn = abbr[mm[1].slice(0, 3).toLowerCase()];
          if (mn) {
            y = parseInt(mm[2], 10);
            m = mn;
          }
        }
      }
      if (!y) {
        // "1/2026", "01/15/2026"
        mm = s.match(/^(\d{1,2})[\/-](?:(\d{1,2})[\/-])?(\d{4})$/);
        if (mm && mm[2] && !isYMD(mm[3] + "-" + mm[1].padStart(2, "0") + "-" + mm[2].padStart(2, "0"))) return null;
        if (mm) {
          m = parseInt(mm[1], 10);
          y = parseInt(mm[3], 10);
        }
      }
    } else if (v instanceof Date) {
      // Defensive only: XLSX.read runs with cellDates off, so date cells
      // arrive as serial numbers and take the branch below.
      y = v.getFullYear();
      m = v.getMonth() + 1;
    } else if (typeof v === "number" && v > 40000 && v < 60000) {
      var d = new Date(1899, 11, 30 + Math.floor(v)); // Excel epoch, local parts
      y = d.getFullYear();
      m = d.getMonth() + 1;
    }
    if (y > 2000 && y < 2100 && m >= 1 && m <= 12) return y + "-" + String(m).padStart(2, "0");
    return null;
  };
  var parseExcelSheet = function parseExcelSheet(wb, sheetIdx) {
    var sheetName = wb.SheetNames[sheetIdx];
    var ws = wb.Sheets[sheetName];
    if (!ws) return [];
    var raw = XLSX.utils.sheet_to_json(ws, {
      header: 1,
      defval: null,
      raw: true
    });
    // Use one header row. A missing Call or Cases column contributes zero.
    var problem = function problem(message) {
      var none = [];
      none.issue = message;
      return none;
    };
    var header = -1,
      col,
      fromA = false;
    var fields = {
      month: "Month",
      work: "Work",
      split: "Call",
      cases: "Cases"
    };
    for (var r = 0; r < Math.min(raw.length, 5); r++) {
      var titles = raw[r] || [];
      var matches = {
        month: [],
        work: [],
        split: [],
        cases: []
      };
      titles.forEach(function (value, i) {
        var text = String(value || "").toLowerCase().trim().replace(/\s+/g, " ");
        var h = text.replace(/[^a-z0-9]/g, "");
        var key = /^(month|date|period|statementmonth|monthyear|servicemonth)$/.test(h) ? "month" : /^(workrvus?|wrvus?|workrvus?private|privatervus?)$/.test(h) ? "work" : /^(split|call|callsplit|splitcall|splitrvus?call|splitrvus?|callrvus?|callsplitrvus?)$/.test(h) ? "split" : /^(casetotals?|cases|casecount|instcases|institutioncases)$/.test(h) ? "cases" : "";
        var exact = !!key;
        // A Call heading can also contain "work rvu". Never count it twice.
        if (!key && (text.includes("split") || text.includes("call"))) key = "split";
        if (!key && text.includes("work rvu") && !text.includes("total") && !text.includes("predicted")) key = "work";
        if (key) matches[key].push({
          index: i,
          exact: exact
        });
      });
      if (!matches.work.length && !matches.split.length) continue;
      fromA = !matches.month.length;
      if (fromA) {
        if (["work", "split", "cases"].some(function (k) {
          return matches[k].some(function (m) {
            return m.index === 0;
          });
        })) continue;
        if (!raw.slice(r + 1).some(function (row) {
          return row && excelDateToYM(row[0]);
        })) continue;
      }
      col = {};
      var issue = "";
      Object.keys(fields).forEach(function (k) {
        var exact = matches[k].filter(function (m) {
          return m.exact;
        });
        var best = exact.length ? exact : matches[k];
        if (best.length > 1 && !issue) {
          issue = "Repeated column headings for " + fields[k] + ": " + best.map(function (m) {
            return XLSX.utils.encode_col(m.index) + ' "' + titles[m.index] + '"';
          }).join(", ") + ". Keep one column per field and upload again.";
        }
        if (best.length) col[k] = best[0].index;
      });
      if (issue) return problem(issue);
      if (fromA) col.month = 0;
      header = r;
      break;
    }
    if (header < 0) return problem("Use a Month heading or months in column A, and Work RVU or Split RVU headings. Cases is optional.");
    var number = function number(v) {
      if (v == null || String(v).trim() === "") return 0;
      if (typeof v === "number") return v;
      var s = String(v).trim();
      return /^[+-]?(?:(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d*)?|\.\d+)$/.test(s) ? Number(s.replace(/,/g, "")) : NaN;
    };
    var results = [];
    // Preview metadata stays on the array. Only its individual rows are saved.
    results.mapping = Object.keys(fields).map(function (k) {
      var title = String(titles[col[k]] || "").trim();
      if (k === "month" && fromA) title = "column A" + (title ? " (" + title + ")" : "");
      return fields[k] + ": " + (title || "none (0)");
    }).join(" \xB7 ");
    for (var i = header + 1; i < raw.length; i++) {
      var row = raw[i] || [];
      var ym = excelDateToYM(row[col.month]);
      if (!ym) {
        var label = String(row[col.month] || "").trim();
        if (/^(grand )?totals?$/i.test(label) || [col.work, col.split].every(function (j) {
          return row[j] == null || String(row[j]).trim() === "";
        })) continue;
        return problem("Check the month on row " + (i + 1) + ". Use YYYY-MM.");
      }
      var work = number(row[col.work]),
        split = number(row[col.split]),
        cases = number(row[col.cases]);
      if (!Number.isFinite(work + split) || !Number.isSafeInteger(cases) || cases < 0) {
        return problem("Check Work, Call and Cases on row " + (i + 1) + ". Use complete numbers and whole case counts.");
      }
      if (work > 0 || split > 0) results.push({
        month: ym,
        workRVU: work,
        splitRVU: split,
        cases: cases
      });
    }
    return results;
  };
  var handleExcelUpload = function handleExcelUpload(file) {
    if (!file) return;
    setXlError("");
    setXlPreview(null);
    // A new file drops the last workbook, so a failed read never leaves the
    // previous file's sheet chooser on screen.
    setXlRawWb(null);
    setXlSheets([]);
    // SheetJS is lazy-loaded on first use (loadXLSX in utils.js). The
    // in-flight guard lives in the helper; the visible state lives here.
    // Busy lasts until the file is read: readExcelFile's onload and onerror
    // clear it (this catch covers a failed load).
    setXlLoading(true);
    loadXLSX().then(function () {
      readExcelFile(file);
    })["catch"](function (err) {
      setXlLoading(false);
      setXlError(err && err.message ? err.message : "Could not load the Excel library.");
    });
  };
  var readExcelFile = function readExcelFile(file) {
    var reader = new FileReader();
    // A file the browser cannot read (a cloud file that never downloaded, a
    // permission that lapsed) fires error, never load: say so and free the
    // Upload button instead of leaving the screen silent.
    reader.onerror = function () {
      setXlLoading(false);
      setXlError("Could not read the file" + (reader.error && reader.error.message ? " (" + reader.error.message + ")" : "") + ". Try choosing it again.");
    };
    reader.onload = function (ev) {
      setXlLoading(false);
      try {
        var ab = ev.target.result;
        // cellDates deliberately OFF: date cells stay raw serial numbers so
        // excelDateToYM's explicit local math is the ONLY serial conversion
        // path - no SheetJS-constructed Date objects with their own
        // epoch/timezone behavior in the pipeline.
        var wb = XLSX.read(ab, {
          type: "array"
        });
        setXlRawWb(wb);
        setXlSheets(wb.SheetNames);
        // Auto-pick: prefer sheet with "work rvu" in name, then first sheet with data
        var bestSheet = 0;
        var bestScore = 0;
        wb.SheetNames.forEach(function (name, idx) {
          var n = name.toLowerCase();
          var score = 0;
          if (n.includes("work") && n.includes("rvu")) score = 10;else if (n.includes("rvu") && n.includes("recon")) score = 8;else if (n.includes("calculated") && n.includes("rvu")) score = 7;else if (n === "work rvu" || n === "rvu data") score = 9;else if (n.includes("rvu") && !n.includes("partner") && !n.includes("salary")) score = 5;
          if (score > bestScore) {
            bestScore = score;
            bestSheet = idx;
          }
        });
        // If no good match by name, try each sheet and pick first with parseable data
        if (bestScore === 0) {
          for (var si = 0; si < wb.SheetNames.length; si++) {
            var testParsed = parseExcelSheet(wb, si);
            if (testParsed.length > 0) {
              bestSheet = si;
              break;
            }
          }
        }
        setXlSheet(bestSheet);
        var parsed = parseExcelSheet(wb, bestSheet);
        if (parsed.length > 0) {
          setXlPreview(parsed);
        } else if (parsed.issue) {
          setXlError(parsed.issue);
        } else if (wb.SheetNames.length < 2) {
          // One sheet: nothing to switch to, so no chooser - just say so.
          setXlError("No monthly RVU data found in '" + (wb.SheetNames[bestSheet] || "this file") + "'. Try a different file.");
        }
        // Two or more sheets and no rows here: the preview panel stays open
        // on this sheet with its chooser and a "no rows" line.
      } catch (e) {
        setXlError("Could not read Excel file: " + e.message);
      }
    };
    reader.readAsArrayBuffer(file);
  };
  var switchXlSheet = function switchXlSheet(idx) {
    setXlSheet(idx);
    if (xlRawWb) {
      var parsed = parseExcelSheet(xlRawWb, idx);
      // A sheet with no rows keeps the panel and its chooser open (the panel
      // opens on a workbook of two or more sheets, not only on a preview)
      // and says so there, so another sheet stays one tap away.
      setXlError(parsed.issue || "");
      setXlPreview(parsed.length > 0 ? parsed : null);
    }
  };
  var importXlData = function importXlData(mode) {
    if (!xlPreview || xlPreview.length === 0 || xlPlan.pending) return;
    // Replace All drops every saved month that is not in this file - say
    // which ones before doing it.
    if (mode === "replace") {
      var dropped = (data.institutionData || []).filter(function (d) {
        return !xlPreview.some(function (e) {
          return e.month === d.month;
        });
      }).map(function (d) {
        return d.month;
      }).sort();
      if (dropped.length && !confirm("Replace All will REMOVE " + dropped.length + " saved month" + (dropped.length === 1 ? "" : "s") + " that " + (dropped.length === 1 ? "is" : "are") + " not in this file: " + dropped.join(", ") + ". Continue?")) return;
    }
    upd(function (prev) {
      var arr = mode === "replace" ? [] : (prev.institutionData || []).slice();
      xlPreview.forEach(function (entry) {
        var existIdx = arr.findIndex(function (d) {
          return d.month === entry.month;
        });
        if (existIdx >= 0) {
          arr[existIdx] = entry;
        } else {
          arr.push(entry);
        }
      });
      return _objectSpread(_objectSpread({}, prev), {}, {
        institutionData: arr
      });
    });
    // An open Edit form whose row this import replaced (Replace All, or a
    // Merge of its month) would otherwise save a month back: close it.
    if (editRow && (mode === "replace" || xlPreview.some(function (e) {
      return e.month === editRow.month;
    }))) resetForm();
    var total = xlPreview.reduce(function (s, e) {
      return s + e.workRVU + e.splitRVU;
    }, 0);
    setXlPreview(null);
    setXlRawWb(null);
    setXlSheets([]);
    setXlError("Imported " + xlPreview.length + (xlPreview.length === 1 ? " month (" : " months (") + total.toFixed(0) + " total wRVUs)");
    setTimeout(function () {
      setXlError("");
    }, 4000);
  };

  // Get measured RVUs per month from user entries. Credited cases only - a
  // no-credit case (isNoCredit) is counted separately (nc), never compared.
  var measuredByMonth = useMemo(function () {
    var m = {};
    entries.forEach(function (e) {
      var key = e.date.slice(0, 7); // YYYY-MM
      if (!m[key]) m[key] = {
        rvu: 0,
        cases: 0,
        nc: 0
      };
      if (isNoCredit(e)) {
        m[key].nc += 1;
        return;
      }
      m[key].rvu += creditedRVU(e);
      m[key].cases += 1;
    });
    return m;
  }, [entries]);

  // All unique years in institution data
  var years = useMemo(function () {
    var ySet = {};
    instData.forEach(function (d) {
      ySet[d.month.slice(0, 4)] = true;
    });
    return Object.keys(ySet).sort().reverse();
  }, [instData]);

  // Filtered and sorted institution data
  var displayData = useMemo(function () {
    var sorted = instData.slice().sort(function (a, b) {
      return a.month.localeCompare(b.month);
    });
    if (viewYear !== "all") {
      sorted = sorted.filter(function (d) {
        return d.month.startsWith(viewYear);
      });
    }
    return sorted;
  }, [instData, viewYear]);

  // Totals
  var totals = useMemo(function () {
    var instWork = 0,
      instSplit = 0,
      instTotal = 0,
      instCases = 0,
      measRVU = 0,
      measCases = 0,
      measNC = 0;
    displayData.forEach(function (d) {
      instWork += d.workRVU || 0;
      instSplit += d.splitRVU || 0;
      instTotal += (d.workRVU || 0) + (d.splitRVU || 0);
      instCases += d.cases || 0;
      var mKey = d.month;
      var m = measuredByMonth[mKey];
      if (m) {
        measRVU += m.rvu;
        measCases += m.cases;
        measNC += m.nc;
      }
    });
    return {
      instWork: instWork,
      instSplit: instSplit,
      instTotal: instTotal,
      instCases: instCases,
      measRVU: measRVU,
      measCases: measCases,
      measNC: measNC
    };
  }, [displayData, measuredByMonth]);
  var diff = totals.measRVU - totals.instTotal;
  var diffPct = totals.instTotal > 0 ? diff / totals.instTotal * 100 : 0;
  var saveMonth = function saveMonth() {
    if (!editMonth) return;
    var entry = {
      month: editMonth,
      workRVU: parseFloat(editWork) || 0,
      splitRVU: parseFloat(editSplit) || 0,
      cases: parseInt(editCases) || 0
    };
    // One row per month: replacing another saved row of this month (an Add
    // over a saved month, an edit moved onto one, or a duplicate an older
    // build left) is asked here in the tap - never in the updater, which
    // works the rows out again from prev (utils.js instSaveMonth).
    // The edited row was replaced or removed meanwhile: saving would add it
    // back as a new row - ask first.
    if (editRow && instData.indexOf(editRow) === -1 && !confirm("The " + monthLabel(editRow.month) + " row you were editing is no longer saved (an import or a delete changed it). Save these figures as " + monthLabel(editMonth) + " anyway?")) return;
    var others = instSameMonth(instData, editRow, editMonth);
    if (others.length) {
      var otherT = others.reduce(function (s, d) {
        return s + (d.workRVU || 0) + (d.splitRVU || 0);
      }, 0);
      if (!confirm(monthLabel(editMonth) + " already has " + (others.length === 1 ? "a saved row" : others.length + " saved rows") + " (" + otherT.toFixed(1) + " wRVUs). Replace " + (others.length === 1 ? "it" : "them") + " with these figures?")) return;
    }
    var row = editRow;
    upd(function (prev) {
      return _objectSpread(_objectSpread({}, prev), {}, {
        institutionData: instSaveMonth(prev.institutionData, row, entry)
      });
    });
    // A month saved into another year would vanish from this view: show it.
    var y = editMonth.slice(0, 4);
    if (viewYear !== "all" && viewYear !== y) setViewYear(y);
    resetForm();
  };
  var deleteMonth = function deleteMonth(d) {
    if (!d || !confirm("Delete " + monthLabel(d.month) + " institution data (" + ((d.workRVU || 0) + (d.splitRVU || 0)).toFixed(1) + " wRVUs)?")) return;
    upd(function (prev) {
      return _objectSpread(_objectSpread({}, prev), {}, {
        institutionData: instDeleteRow(prev.institutionData, d)
      });
    });
    // Deleting the month being edited closes its form, so Update cannot
    // bring it back.
    if (d === editRow) resetForm();
  };
  var startEdit = function startEdit(d) {
    if (!d) return;
    setEditMonth(d.month);
    setEditWork(String(d.workRVU || 0));
    setEditSplit(String(d.splitRVU || 0));
    setEditCases(String(d.cases || 0));
    setEditRow(d);
    setShowAdd(true);
  };
  var resetForm = function resetForm() {
    setEditMonth("");
    setEditWork("");
    setEditSplit("");
    setEditCases("");
    setEditRow(null);
    setShowAdd(false);
  };

  // Line chart data
  var chartData = useMemo(function () {
    var mx = 0;
    var points = displayData.map(function (d, i) {
      var instT = (d.workRVU || 0) + (d.splitRVU || 0);
      var mKey = d.month;
      var measT = measuredByMonth[mKey] ? measuredByMonth[mKey].rvu : 0;
      mx = Math.max(mx, instT, measT);
      return {
        month: d.month,
        inst: instT,
        meas: measT,
        work: d.workRVU || 0,
        split: d.splitRVU || 0
      };
    });
    // Round max up to nice number
    var ceil = mx > 0 ? Math.ceil(mx / 100) * 100 : 800;
    return {
      points: points,
      max: ceil
    };
  }, [displayData, measuredByMonth]);
  var monthLabel = function monthLabel(m) {
    var parts = m.split("-");
    var months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    return months[parseInt(parts[1]) - 1] + " '" + parts[0].slice(2);
  };
  var _useState31 = useState(-1),
    _useState32 = _slicedToArray(_useState31, 2),
    hoverIdx = _useState32[0],
    setHoverIdx = _useState32[1];
  var _useState33 = useState(0),
    _useState34 = _slicedToArray(_useState33, 2),
    plotWidth = _useState34[0],
    setPlotWidth = _useState34[1];
  var plotBox = useRef(null),
    tipTimer = useRef(null);
  React.useLayoutEffect(function () {
    var box = plotBox.current;
    if (!box) return;
    function measure() {
      setPlotWidth(box.clientWidth);
    }
    measure();
    var observer = typeof ResizeObserver === "function" ? new ResizeObserver(measure) : null;
    if (observer) observer.observe(box);else window.addEventListener("resize", measure);
    return function () {
      if (observer) observer.disconnect();else window.removeEventListener("resize", measure);
    };
  }, [displayData.length > 1]);
  React.useEffect(function () {
    setHoverIdx(-1);
    return function () {
      clearTimeout(tipTimer.current);
    };
  }, [viewYear, displayData.length]);

  // Pointer events only. A compatibility mouseleave cannot clear a later touch.
  var plotEvents = function plotEvents(i) {
    function show() {
      clearTimeout(tipTimer.current);
      setHoverIdx(i);
    }
    return {
      onPointerEnter: function onPointerEnter(e) {
        if (e.pointerType === "mouse") show();
      },
      onPointerLeave: function onPointerLeave(e) {
        if (e.pointerType === "mouse") setHoverIdx(-1);
      },
      onPointerDown: function onPointerDown(e) {
        if (e.pointerType !== "mouse") show();
      },
      onPointerUp: function onPointerUp(e) {
        if (e.pointerType === "mouse") return;
        clearTimeout(tipTimer.current);
        tipTimer.current = setTimeout(function () {
          setHoverIdx(-1);
        }, 2000);
      },
      onPointerCancel: function onPointerCancel() {
        clearTimeout(tipTimer.current);
        setHoverIdx(-1);
      }
    };
  };

  // The 480px shell leaves at most 416px for the plot. Work in actual CSS
  // pixels, with room for twelve 28px month labels in the horizontal plot.
  var plotLayout = function plotLayout(width, n, maxV) {
    var W = width || 256,
      down = W < 400,
      H = down ? 28 + 44 * n : 210;
    var left = down ? 62 : 45,
      right = W - (down ? 21 : 16);
    var month = function month(i) {
      return down ? 50 + 44 * i : left + i * (right - left) / (n - 1);
    };
    var value = function value(v) {
      return down ? left + v / maxV * (right - left) : 170 - v / maxV * 155;
    };
    var x = function x(i, v) {
      return down ? value(v) : month(i);
    };
    var y = function y(i, v) {
      return down ? month(i) : value(v);
    };
    var band = function band(i) {
      if (down) return {
        x: 0,
        y: month(i) - 22,
        width: W,
        height: 44
      };
      var start = i ? (month(i - 1) + month(i)) / 2 : 0;
      return {
        x: start,
        y: 15,
        width: (i === n - 1 ? W : (month(i) + month(i + 1)) / 2) - start,
        height: H - 15
      };
    };
    var tip = function tip(i) {
      var m = month(i);
      return {
        x: down ? W - 142 : Math.max(2, Math.min(W - 142, m > W / 2 ? m - 148 : m + 8)),
        y: down ? Math.max(2, Math.min(H - 70, m > H / 2 ? m - 76 : m + 8)) : 15
      };
    };
    return {
      W: W,
      H: H,
      down: down,
      left: left,
      right: right,
      month: month,
      value: value,
      x: x,
      y: y,
      band: band,
      tip: tip
    };
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "rvu-readable",
    style: S.page
  }, /*#__PURE__*/React.createElement("div", {
    style: S.header
  }, /*#__PURE__*/React.createElement("h1", {
    style: S.title
  }, "Compare"), /*#__PURE__*/React.createElement("p", {
    style: S.subtitle
  }, "Institution vs. Your Tracked RVUs")), instData.length > 0 && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 8,
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: _objectSpread(_objectSpread({}, S.card), {}, {
      border: "1px solid rgba(var(--edge-call-rgb),0.3)"
    })
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: "var(--accent-violet)",
      textTransform: "uppercase",
      letterSpacing: 0.8,
      fontWeight: 600
    }
  }, "Institution Total"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 24,
      fontFamily: "JetBrains Mono",
      color: "var(--accent-violet)",
      fontWeight: 700,
      marginTop: 4
    }
  }, totals.instTotal.toFixed(1)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: "var(--text-dim)",
      marginTop: 2
    }
  }, "Work: ", totals.instWork.toFixed(1), " | Call: ", totals.instSplit.toFixed(1))), /*#__PURE__*/React.createElement("div", {
    style: _objectSpread(_objectSpread({}, S.card), {}, {
      border: "1px solid rgba(var(--edge-primary-rgb),0.3)"
    })
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: "var(--accent-sky)",
      textTransform: "uppercase",
      letterSpacing: 0.8,
      fontWeight: 600
    }
  }, "Your Tracked"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 24,
      fontFamily: "JetBrains Mono",
      color: "var(--accent-sky)",
      fontWeight: 700,
      marginTop: 4
    }
  }, totals.measRVU.toFixed(1)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: "var(--text-dim)",
      marginTop: 2
    }
  }, totals.measNC > 0 ? totals.measCases + " credited cases, " + totals.measNC + " no credit" : totals.measCases + " cases logged"))), /*#__PURE__*/React.createElement("div", {
    style: _objectSpread(_objectSpread({}, S.card), {}, {
      border: diff >= 0 ? "1px solid rgba(var(--edge-success-rgb),0.3)" : "1px solid rgba(var(--edge-warning-rgb),0.3)",
      marginBottom: 12
    })
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: diff >= 0 ? "var(--accent-green)" : "var(--accent-amber)",
      textTransform: "uppercase",
      letterSpacing: 0.8,
      fontWeight: 600
    }
  }, "Difference"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: "var(--text-muted)",
      marginTop: 2
    }
  }, diff >= 0 ? "You tracked more than institution reported" : "Institution reported more than you tracked")), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "right"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 22,
      fontFamily: "JetBrains Mono",
      color: diff >= 0 ? "var(--accent-green)" : "var(--accent-amber)",
      fontWeight: 700
    }
  }, diff >= 0 ? "+" : "", diff.toFixed(1)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      fontFamily: "JetBrains Mono",
      color: "var(--text-dim)"
    }
  }, diff >= 0 ? "+" : "", diffPct.toFixed(1), "%"))))), years.length > 0 && function () {
    var nowY = new Date().getFullYear();
    var pinned = [String(nowY), String(nowY - 1), String(nowY - 2)];
    var older = years.filter(function (y) {
      return pinned.indexOf(y) === -1;
    });
    var olderSelected = older.indexOf(viewYear) !== -1;
    return /*#__PURE__*/React.createElement("div", {
      style: _objectSpread(_objectSpread({}, S.catRow), {}, {
        flexWrap: "wrap",
        alignItems: "center",
        overflowX: "visible"
      })
    }, pinned.map(function (y) {
      return /*#__PURE__*/React.createElement("button", {
        key: y,
        onClick: function onClick() {
          setViewYear(y);
        },
        style: viewYear === y ? S.catBtnActive : S.catBtn
      }, y);
    }), older.length > 0 && /*#__PURE__*/React.createElement("select", {
      value: olderSelected ? viewYear : "",
      onChange: function onChange(e) {
        if (e.target.value) setViewYear(e.target.value);
      },
      style: {
        flexShrink: 0,
        padding: "6px 22px 6px 12px",
        borderRadius: 20,
        backgroundColor: olderSelected ? "var(--fill-primary)" : "var(--bg-card)",
        border: olderSelected ? "1px solid var(--fill-primary)" : "1px solid var(--border-default)",
        color: olderSelected ? "var(--on-fill)" : "var(--text-muted)",
        fontSize: 16,
        minHeight: 44,
        minWidth: 0,
        boxSizing: "border-box",
        fontWeight: olderSelected ? 600 : 400,
        cursor: "pointer",
        appearance: "none",
        WebkitAppearance: "none",
        MozAppearance: "none",
        backgroundImage: olderSelected ? "var(--older-chevron-selected)" : "var(--older-chevron)",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "right 6px center",
        fontFamily: "'DM Sans', sans-serif"
      }
    }, /*#__PURE__*/React.createElement("option", {
      value: ""
    }, olderSelected ? viewYear : "Older"), older.map(function (y) {
      return /*#__PURE__*/React.createElement("option", {
        key: y,
        value: y
      }, y);
    })), /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        setViewYear("all");
      },
      style: viewYear === "all" ? S.catBtnActive : S.catBtn
    }, "All"));
  }(), displayData.length > 1 && function () {
    var pts = chartData.points;
    var maxV = chartData.max;
    var n = pts.length;
    var layout = plotLayout(plotWidth, n, maxV),
      down = layout.down,
      W = layout.W,
      H = layout.H;
    var gridLines = [];
    var divisions = down && (layout.right - layout.left) / 4 < String(maxV).length * 8 + 4 ? 2 : 4;
    for (var gi = 0; gi <= divisions; gi++) {
      var gVal = maxV * gi / divisions;
      gridLines.push({
        pos: layout.value(gVal),
        label: gVal.toFixed(0)
      });
    }
    var point = function point(i, v) {
      return layout.x(i, v).toFixed(1) + "," + layout.y(i, v).toFixed(1);
    };
    var instPath = pts.map(function (p, i) {
      return (i ? "L" : "M") + point(i, p.inst);
    }).join(" ");
    var measPath = pts.map(function (p, i) {
      return (i ? "L" : "M") + point(i, p.meas);
    }).join(" ");
    var instArea = instPath + " L" + point(n - 1, 0) + " L" + point(0, 0) + " Z";
    return /*#__PURE__*/React.createElement("div", {
      style: _objectSpread(_objectSpread({}, S.card), {}, {
        marginBottom: 12,
        overflow: "hidden"
      })
    }, /*#__PURE__*/React.createElement("div", {
      style: S.cardLabel
    }, "Monthly Comparison"), /*#__PURE__*/React.createElement("div", {
      ref: plotBox,
      style: {
        marginTop: 8
      }
    }, /*#__PURE__*/React.createElement("svg", {
      width: "100%",
      height: H,
      style: {
        display: "block"
      }
    }, gridLines.map(function (g, i) {
      return /*#__PURE__*/React.createElement("g", {
        key: i
      }, /*#__PURE__*/React.createElement("line", {
        x1: down ? g.pos : layout.left,
        y1: down ? 28 : g.pos,
        x2: down ? g.pos : layout.right,
        y2: down ? H : g.pos,
        stroke: "var(--border-subtle)",
        strokeWidth: "1"
      }), /*#__PURE__*/React.createElement("text", {
        x: down ? g.pos : layout.left - 4,
        y: down ? 16 : g.pos + 4,
        textAnchor: down ? "middle" : "end",
        fill: "var(--text-faint)",
        fontSize: "12",
        fontFamily: "JetBrains Mono"
      }, g.label));
    }), /*#__PURE__*/React.createElement("path", {
      d: instArea,
      fill: "var(--plot-institution-area)"
    }), /*#__PURE__*/React.createElement("path", {
      d: instPath,
      fill: "none",
      stroke: "var(--plot-institution)",
      strokeWidth: "2.5",
      strokeLinejoin: "round",
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("path", {
      d: measPath,
      fill: "none",
      stroke: "var(--plot-tracked)",
      strokeWidth: "2.5",
      strokeLinejoin: "round",
      strokeLinecap: "round",
      strokeDasharray: pts.some(function (p) {
        return p.meas > 0;
      }) ? "none" : "4,4"
    }), pts.map(function (p, i) {
      return /*#__PURE__*/React.createElement("circle", {
        key: "i" + i,
        cx: layout.x(i, p.inst),
        cy: layout.y(i, p.inst),
        r: hoverIdx === i ? 5 : 3,
        fill: "var(--plot-institution)",
        stroke: "var(--bg-base)",
        strokeWidth: "1.5"
      });
    }), pts.map(function (p, i) {
      if (p.meas === 0) return null;
      return /*#__PURE__*/React.createElement("circle", {
        key: "m" + i,
        cx: layout.x(i, p.meas),
        cy: layout.y(i, p.meas),
        r: hoverIdx === i ? 5 : 3,
        fill: "var(--plot-tracked)",
        stroke: "var(--bg-base)",
        strokeWidth: "1.5"
      });
    }), pts.map(function (p, i) {
      var m = layout.month(i);
      var step = Math.ceil((n - 1) / 11);
      var show = down || i === n - 1 || i % step === 0 && n - 1 - i >= step;
      return /*#__PURE__*/React.createElement("g", {
        key: "h" + i
      }, show && /*#__PURE__*/React.createElement("text", {
        x: down ? 2 : m,
        y: down ? m + 4 : 188,
        textAnchor: down ? "start" : "middle",
        fill: "var(--text-faint)",
        fontSize: "12",
        fontFamily: "JetBrains Mono"
      }, down ? monthLabel(p.month) : monthLabel(p.month).slice(0, 3), !down && /*#__PURE__*/React.createElement("tspan", {
        x: m,
        dy: 15
      }, monthLabel(p.month).slice(4))), /*#__PURE__*/React.createElement("rect", _extends({}, layout.band(i), {
        fill: "transparent"
      }, plotEvents(i))));
    }), hoverIdx >= 0 && hoverIdx < pts.length && function () {
      var hp = pts[hoverIdx],
        m = layout.month(hoverIdx),
        tip = layout.tip(hoverIdx);
      return /*#__PURE__*/React.createElement("g", {
        pointerEvents: "none"
      }, /*#__PURE__*/React.createElement("line", {
        x1: down ? layout.left : m,
        y1: down ? m : 15,
        x2: down ? layout.right : m,
        y2: down ? m : 170,
        stroke: "var(--border-default)",
        strokeWidth: "1",
        strokeDasharray: "3,3"
      }), /*#__PURE__*/React.createElement("g", {
        transform: "translate(" + tip.x + " " + tip.y + ")"
      }, /*#__PURE__*/React.createElement("rect", {
        width: 140,
        height: 68,
        rx: "4",
        fill: "var(--bg-inset)",
        stroke: "var(--border-default)",
        strokeWidth: "1"
      }), /*#__PURE__*/React.createElement("text", {
        x: 6,
        y: 15,
        fill: "var(--text-muted)",
        fontSize: "12",
        fontFamily: "DM Sans"
      }, monthLabel(hp.month)), /*#__PURE__*/React.createElement("text", {
        x: 6,
        y: 31,
        fill: "var(--accent-violet)",
        fontSize: "12",
        fontFamily: "JetBrains Mono",
        fontWeight: "600"
      }, "Inst: " + hp.inst.toFixed(0)), /*#__PURE__*/React.createElement("text", {
        x: 6,
        y: 47,
        fill: "var(--accent-sky)",
        fontSize: "12",
        fontFamily: "JetBrains Mono",
        fontWeight: "600"
      }, "Trk: " + hp.meas.toFixed(0)), /*#__PURE__*/React.createElement("text", {
        x: 6,
        y: 63,
        fill: hp.meas - hp.inst >= 0 ? "var(--accent-green)" : "var(--accent-amber)",
        fontSize: "12",
        fontFamily: "JetBrains Mono"
      }, (hp.meas - hp.inst >= 0 ? "+" : "") + (hp.meas - hp.inst).toFixed(0) + " diff")));
    }())), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 16,
        justifyContent: "center",
        marginTop: 6
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 4
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 16,
        height: 3,
        borderRadius: 2,
        background: "var(--plot-institution)"
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 10,
        color: "var(--text-muted)"
      }
    }, "Institution")), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 4
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 16,
        height: 3,
        borderRadius: 2,
        background: "var(--plot-tracked)"
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 10,
        color: "var(--text-muted)"
      }
    }, "Tracked"))));
  }(), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8,
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement("input", {
    ref: xlRef,
    type: "file",
    accept: ".xlsx,.xls,.csv",
    style: {
      display: "none"
    },
    onChange: function onChange(e) {
      if (e.target.files && e.target.files[0]) handleExcelUpload(e.target.files[0]);
      e.target.value = "";
    }
  }), /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      if (showAdd) {
        resetForm();
      } else {
        setShowAdd(true);
        setEditMonth(todayLocal().slice(0, 7));
      }
    },
    style: _objectSpread(_objectSpread({}, S.secondaryBtn), {}, {
      minWidth: 44,
      minHeight: 44,
      flex: 1,
      color: "var(--accent-violet)",
      borderColor: "rgba(var(--edge-call-rgb),0.3)"
    })
  }, showAdd ? "Cancel" : "+ Add Month"), /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      if (!xlLoading && xlRef.current) xlRef.current.click();
    },
    className: "rvu-action",
    disabled: xlLoading,
    style: _objectSpread(_objectSpread({}, S.secondaryBtn), {}, {
      minWidth: 44,
      minHeight: 44,
      flex: 1,
      color: "var(--accent-green)",
      borderColor: "rgba(var(--edge-success-rgb),0.3)",
      opacity: xlLoading ? 0.6 : 1
    })
  }, xlLoading ? "Loading Excel engine..." : "\u2191 Upload Excel")), xlError && /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 10,
      padding: "8px 12px",
      borderRadius: 8,
      background: xlError.startsWith("Imported") ? "var(--wash-success-strong)" : "var(--wash-danger-strong)",
      color: xlError.startsWith("Imported") ? "var(--accent-green)" : "var(--accent-red-soft)",
      fontSize: 13,
      textAlign: "center"
    }
  }, xlError), xlPanel && /*#__PURE__*/React.createElement("div", {
    style: _objectSpread(_objectSpread({}, S.card), {}, {
      border: "1px solid rgba(var(--edge-success-rgb),0.3)",
      marginBottom: 12
    })
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 700,
      color: "var(--accent-green)"
    }
  }, "Excel Import Preview"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: "var(--text-dim)"
    }
  }, xlPlan.count, " months found")), /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      setXlPreview(null);
      setXlRawWb(null);
      setXlSheets([]);
      setXlError("");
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
      cursor: "pointer"
    }
  }, "Cancel")), xlSheets.length > 1 && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: "var(--text-dim)",
      marginBottom: 4
    }
  }, "Sheet:"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 4,
      flexWrap: "wrap"
    }
  }, xlSheets.map(function (name, idx) {
    return /*#__PURE__*/React.createElement("button", {
      key: idx,
      onClick: function onClick() {
        switchXlSheet(idx);
      },
      "aria-pressed": idx === xlSheet,
      style: {
        minWidth: 44,
        minHeight: 44,
        maxWidth: "100%",
        overflowWrap: "anywhere",
        padding: "4px 10px",
        borderRadius: 6,
        border: idx === xlSheet ? "1px solid var(--ring-success)" : "1px solid var(--border-default)",
        background: idx === xlSheet ? "var(--wash-success-strong)" : "transparent",
        color: idx === xlSheet ? "var(--accent-green)" : "var(--text-muted)",
        fontSize: 11,
        cursor: "pointer"
      }
    }, name);
  }))), xlRows && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 10,
      color: "var(--text-muted)",
      fontSize: 13,
      lineHeight: 1.5,
      overflowWrap: "anywhere"
    }
  }, xlRows.mapping), !xlPreview && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 10,
      padding: "10px 12px",
      borderRadius: 8,
      background: "var(--bg-inset)",
      color: "var(--text-muted)",
      fontSize: 13,
      textAlign: "center"
    }
  }, "This sheet has no rows to import. Pick another sheet above."), xlPlan.conflicts.map(function (group) {
    return /*#__PURE__*/React.createElement("div", {
      key: group.month,
      style: {
        marginTop: 12
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: S.cardLabel
    }, "Choose one row for ", group.month), group.options.map(function (row, i) {
      var selected = xlPicks[group.month] === i;
      return /*#__PURE__*/React.createElement("button", {
        key: i,
        "aria-pressed": selected,
        onClick: function onClick() {
          setXlPicks(function (prev) {
            return _objectSpread(_objectSpread({}, prev), {}, _defineProperty({}, group.month, i));
          });
        },
        style: _objectSpread(_objectSpread({}, S.secondaryBtn), {}, {
          minHeight: 44,
          minWidth: 44,
          width: "100%",
          marginTop: 6,
          whiteSpace: "normal",
          overflowWrap: "anywhere"
        })
      }, selected ? "Selected / " : "", "Work ", row.workRVU, " / Call ", row.splitRVU, " / Cases ", row.cases);
    }));
  }), xlPlan.pending > 0 && /*#__PURE__*/React.createElement("div", {
    role: "status",
    style: {
      marginTop: 10
    }
  }, "Choose a row for each repeated month to see totals and import."), xlPreview && (xlPlan.pending ? null : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      maxHeight: 280,
      overflowY: "auto",
      marginTop: 10,
      scrollbarWidth: "thin"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr 1fr 1fr 1fr",
      gap: 0,
      fontSize: 10,
      color: "var(--text-dim)",
      padding: "4px 0",
      borderBottom: "1px solid var(--border-default)",
      fontWeight: 600
    }
  }, /*#__PURE__*/React.createElement("span", null, "Month"), /*#__PURE__*/React.createElement("span", {
    style: {
      textAlign: "right"
    }
  }, "Work"), /*#__PURE__*/React.createElement("span", {
    style: {
      textAlign: "right"
    }
  }, "Call"), /*#__PURE__*/React.createElement("span", {
    style: {
      textAlign: "right"
    }
  }, "Total"), /*#__PURE__*/React.createElement("span", {
    style: {
      textAlign: "right"
    }
  }, "Cases")), xlPreview.map(function (d) {
    var total = d.workRVU + d.splitRVU;
    var existing = instData.find(function (x) {
      return x.month === d.month;
    });
    return /*#__PURE__*/React.createElement("div", {
      key: d.month,
      style: {
        display: "grid",
        gridTemplateColumns: "1fr 1fr 1fr 1fr 1fr",
        gap: 0,
        fontSize: 12,
        padding: "6px 0",
        borderBottom: "1px solid rgba(var(--edge-divider-rgb),0.3)",
        alignItems: "center"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        color: "var(--text-bright)",
        fontFamily: "JetBrains Mono",
        fontSize: 11
      }
    }, d.month, existing && /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 8,
        color: "var(--accent-amber)",
        marginLeft: 3
      },
      title: "Will update existing"
    }, "\u25CF")), /*#__PURE__*/React.createElement("span", {
      style: {
        textAlign: "right",
        color: "var(--accent-violet)",
        fontFamily: "JetBrains Mono"
      }
    }, d.workRVU.toFixed(1)), /*#__PURE__*/React.createElement("span", {
      style: {
        textAlign: "right",
        color: "var(--text-muted)",
        fontFamily: "JetBrains Mono"
      }
    }, d.splitRVU.toFixed(1)), /*#__PURE__*/React.createElement("span", {
      style: {
        textAlign: "right",
        color: "var(--text-primary)",
        fontFamily: "JetBrains Mono",
        fontWeight: 600
      }
    }, total.toFixed(1)), /*#__PURE__*/React.createElement("span", {
      style: {
        textAlign: "right",
        color: "var(--text-dim)",
        fontFamily: "JetBrains Mono"
      }
    }, d.cases || "-"));
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr 1fr 1fr 1fr",
      gap: 0,
      fontSize: 11,
      padding: "8px 0 4px",
      borderTop: "1px solid var(--border-default)",
      marginTop: 4,
      fontWeight: 600
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--text-muted)"
    }
  }, "Total"), /*#__PURE__*/React.createElement("span", {
    style: {
      textAlign: "right",
      color: "var(--accent-violet)",
      fontFamily: "JetBrains Mono"
    }
  }, xlPreview.reduce(function (s, d) {
    return s + d.workRVU;
  }, 0).toFixed(0)), /*#__PURE__*/React.createElement("span", {
    style: {
      textAlign: "right",
      color: "var(--text-muted)",
      fontFamily: "JetBrains Mono"
    }
  }, xlPreview.reduce(function (s, d) {
    return s + d.splitRVU;
  }, 0).toFixed(0)), /*#__PURE__*/React.createElement("span", {
    style: {
      textAlign: "right",
      color: "var(--text-primary)",
      fontFamily: "JetBrains Mono"
    }
  }, xlPreview.reduce(function (s, d) {
    return s + d.workRVU + d.splitRVU;
  }, 0).toFixed(0)), /*#__PURE__*/React.createElement("span", {
    style: {
      textAlign: "right",
      color: "var(--text-dim)",
      fontFamily: "JetBrains Mono"
    }
  }, xlPreview.reduce(function (s, d) {
    return s + (d.cases || 0);
  }, 0))), instData.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: "var(--accent-amber)",
      marginTop: 6
    }
  }, "\u25CF", " Orange dot = month already exists and will be updated"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8,
      marginTop: 10
    }
  }, instData.length > 0 && /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      importXlData("merge");
    },
    style: _objectSpread(_objectSpread({}, S.saveBtn), {}, {
      minWidth: 44,
      minHeight: 44,
      flex: 1,
      fontSize: 13,
      background: "linear-gradient(135deg, var(--fill-success), var(--fill-success-end))"
    })
  }, "Merge (", xlPreview.length, " months)"), /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      importXlData("replace");
    },
    style: _objectSpread(_objectSpread({}, S.saveBtn), {}, {
      minWidth: 44,
      minHeight: 44,
      flex: 1,
      fontSize: 13,
      background: instData.length > 0 ? "linear-gradient(135deg, var(--fill-call), var(--fill-call-end))" : "linear-gradient(135deg, var(--fill-success), var(--fill-success-end))"
    })
  }, instData.length > 0 ? "Replace All" : "Import " + xlPreview.length + " months"))))), showAdd && /*#__PURE__*/React.createElement("div", {
    style: _objectSpread(_objectSpread({}, S.card), {}, {
      border: "1px solid rgba(var(--edge-call-rgb),0.3)",
      marginBottom: 12
    })
  }, /*#__PURE__*/React.createElement("div", {
    style: S.cardLabel
  }, editRow ? "Edit Month" : "Add Month"), /*#__PURE__*/React.createElement("div", {
    style: S.fieldGroup
  }, /*#__PURE__*/React.createElement("label", {
    style: S.fieldLabel
  }, "Month"), /*#__PURE__*/React.createElement("input", {
    type: "month",
    value: editMonth,
    onChange: function onChange(e) {
      setEditMonth(e.target.value);
    },
    style: _objectSpread(_objectSpread({}, S.dateInput), {}, {
      width: "100%",
      WebkitAppearance: "none",
      appearance: "none"
    })
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: S.fieldGroup
  }, /*#__PURE__*/React.createElement("label", {
    style: S.fieldLabel
  }, "Work RVUs (Private)"), /*#__PURE__*/React.createElement("input", {
    type: "text",
    inputMode: "decimal",
    value: editWork,
    onChange: function onChange(e) {
      setEditWork(e.target.value.replace(/[^0-9.]/g, ""));
    },
    placeholder: "0",
    style: _objectSpread(_objectSpread({}, S.numberInput), {}, {
      width: "100%"
    })
  })), /*#__PURE__*/React.createElement("div", {
    style: S.fieldGroup
  }, /*#__PURE__*/React.createElement("label", {
    style: S.fieldLabel
  }, "Split RVUs (Call)"), /*#__PURE__*/React.createElement("input", {
    type: "text",
    inputMode: "decimal",
    value: editSplit,
    onChange: function onChange(e) {
      setEditSplit(e.target.value.replace(/[^0-9.]/g, ""));
    },
    placeholder: "0",
    style: _objectSpread(_objectSpread({}, S.numberInput), {}, {
      width: "100%"
    })
  }))), /*#__PURE__*/React.createElement("div", {
    style: S.fieldGroup
  }, /*#__PURE__*/React.createElement("label", {
    style: S.fieldLabel
  }, "Case Count (optional)"), /*#__PURE__*/React.createElement("input", {
    type: "text",
    inputMode: "numeric",
    value: editCases,
    onChange: function onChange(e) {
      setEditCases(e.target.value.replace(/[^0-9]/g, ""));
    },
    placeholder: "0",
    style: _objectSpread(_objectSpread({}, S.numberInput), {}, {
      width: "100%"
    })
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: "var(--text-dim)",
      marginBottom: 8
    }
  }, "Total: ", /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "JetBrains Mono",
      color: "var(--accent-violet)",
      fontWeight: 600
    }
  }, ((parseFloat(editWork) || 0) + (parseFloat(editSplit) || 0)).toFixed(1), " wRVUs")), /*#__PURE__*/React.createElement("button", {
    onClick: saveMonth,
    className: "rvu-action",
    disabled: !editMonth,
    style: _objectSpread(_objectSpread({}, S.saveBtn), {}, {
      minWidth: 44,
      minHeight: 44,
      opacity: editMonth ? 1 : 0.4,
      background: "linear-gradient(135deg, var(--fill-call), var(--fill-call-end))"
    })
  }, editRow ? "Update Month" : "Save Month")), displayData.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: S.card
  }, /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      setShowMonthlyDetail(function (v) {
        return !v;
      });
    },
    "aria-expanded": showMonthlyDetail,
    style: {
      minWidth: 44,
      minHeight: 44,
      width: "100%",
      background: "none",
      border: "none",
      padding: 0,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      cursor: "pointer",
      textAlign: "left"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: S.cardLabel
  }, "Monthly Detail ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--text-dim)",
      fontWeight: 400,
      textTransform: "none",
      letterSpacing: 0
    }
  }, "(", displayData.length, ")")), /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--text-muted)",
      fontSize: 14,
      transition: "transform 0.15s",
      transform: showMonthlyDetail ? "rotate(90deg)" : "rotate(0deg)",
      display: "inline-block"
    }
  }, "\u203A")), showMonthlyDetail && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 8
    }
  }, displayData.map(function (d, dispIdx) {
    var realIdx = instData.indexOf(d);
    var instT = (d.workRVU || 0) + (d.splitRVU || 0);
    var mKey = d.month;
    var m = measuredByMonth[mKey];
    var measT = m ? m.rvu : 0;
    var mDiff = measT - instT;
    return /*#__PURE__*/React.createElement("div", {
      key: d.month + "-" + realIdx,
      style: {
        padding: "10px 0",
        borderBottom: dispIdx < displayData.length - 1 ? "1px solid rgba(var(--edge-divider-rgb),0.5)" : "none"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexWrap: "wrap",
        gap: 8,
        justifyContent: "space-between",
        alignItems: "flex-start"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        flex: "1 1 14rem",
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 13,
        fontWeight: 600,
        color: "var(--text-bright)"
      }
    }, monthLabel(d.month)), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexWrap: "wrap",
        overflowWrap: "anywhere",
        gap: 12,
        marginTop: 4
      }
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 9,
        color: "var(--accent-violet)",
        textTransform: "uppercase",
        letterSpacing: 0.5
      }
    }, "Institution"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 15,
        fontFamily: "JetBrains Mono",
        color: "var(--accent-violet)",
        fontWeight: 600
      }
    }, instT.toFixed(1)), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 9,
        color: "var(--text-dim)"
      }
    }, "W:", (d.workRVU || 0).toFixed(0), " C:", (d.splitRVU || 0).toFixed(0), d.cases ? " | " + d.cases + " cases" : "")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 9,
        color: "var(--accent-sky)",
        textTransform: "uppercase",
        letterSpacing: 0.5
      }
    }, "Tracked"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 15,
        fontFamily: "JetBrains Mono",
        color: "var(--accent-sky)",
        fontWeight: 600
      }
    }, measT.toFixed(1)), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 9,
        color: "var(--text-dim)"
      }
    }, m ? m.cases + " cases" + (m.nc > 0 ? " + " + m.nc + " no credit" : "") : "No data")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 9,
        color: mDiff >= 0 ? "var(--accent-green)" : "var(--accent-amber)",
        textTransform: "uppercase",
        letterSpacing: 0.5
      }
    }, "Diff"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 15,
        fontFamily: "JetBrains Mono",
        color: mDiff >= 0 ? "var(--accent-green)" : "var(--accent-amber)",
        fontWeight: 600
      }
    }, mDiff >= 0 ? "+" : "", mDiff.toFixed(1))))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        marginLeft: "auto",
        gap: 4,
        flexShrink: 0
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        startEdit(d);
      },
      "aria-label": "Edit " + monthLabel(d.month),
      style: _objectSpread(_objectSpread({}, S.hitBtn), {}, {
        fontSize: 16,
        color: "var(--text-muted)"
      })
    }, "\u270E"), /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        deleteMonth(d);
      },
      "aria-label": "Delete " + monthLabel(d.month),
      style: _objectSpread(_objectSpread({}, S.hitBtn), {}, {
        fontSize: 16,
        color: "var(--text-dim)"
      })
    }, "\u2715"))));
  }))), instData.length > 0 && settings.ratePerRVU > 0 && /*#__PURE__*/React.createElement("div", {
    style: _objectSpread(_objectSpread({}, S.card), {}, {
      border: "1px solid rgba(var(--edge-success-rgb),0.3)"
    })
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: S.cardLabel
  }, "Compensation Estimate"), /*#__PURE__*/React.createElement(CompEye, {
    showComp: showComp,
    toggleComp: toggleComp
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 12,
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: "var(--text-dim)"
    }
  }, "Institution Based"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 18,
      fontFamily: "JetBrains Mono",
      color: "var(--accent-violet)",
      fontWeight: 600
    }
  }, fmtDollar(totals.instTotal * settings.ratePerRVU, showComp))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: "var(--text-dim)"
    }
  }, "Your Tracked"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 18,
      fontFamily: "JetBrains Mono",
      color: "var(--accent-sky)",
      fontWeight: 600
    }
  }, fmtDollar(totals.measRVU * settings.ratePerRVU, showComp)))), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: "var(--text-faint)",
      marginTop: 6
    }
  }, showComp ? "Based on $" + settings.ratePerRVU + "/wRVU rate" : "")), instData.length === 0 && !showAdd && !xlPanel && /*#__PURE__*/React.createElement("div", {
    style: _objectSpread(_objectSpread({}, S.card), {}, {
      textAlign: "center",
      padding: 30
    })
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 28,
      marginBottom: 8,
      color: "var(--accent-violet)"
    }
  }, "\u2194"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 600,
      color: "var(--text-muted)",
      marginBottom: 4
    }
  }, "No Institution Data Yet"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: "var(--text-dim)",
      lineHeight: 1.5
    }
  }, "Upload your Excel spreadsheet or add months manually to compare institution RVUs against what you're tracking.")));
}
