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
// ANALYTICS / TRENDS
// =======================================
// Acute cross-check flag threshold, in wRVU. Rationale lives on the
// crossCheck memo inside Analytics.
var CROSSCHECK_FLAG = 0.75;
function Analytics(_ref) {
  var data = _ref.data,
    db = _ref.db,
    setView = _ref.setView,
    showComp = _ref.showComp,
    toggleComp = _ref.toggleComp,
    openHistory = _ref.openHistory;
  var _useState = useState("current"),
    _useState2 = _slicedToArray(_useState, 2),
    selectedYear = _useState2[0],
    setSelectedYear = _useState2[1];
  var _useState3 = useState(null),
    _useState4 = _slicedToArray(_useState3, 2),
    detailMonth = _useState4[0],
    setDetailMonth = _useState4[1];
  var _useState5 = useState(false),
    _useState6 = _slicedToArray(_useState5, 2),
    showSummary = _useState6[0],
    setShowSummary = _useState6[1];
  var _useState7 = useState(function () {
      var n = new Date();
      return n.getFullYear() + "-" + String(n.getMonth() + 1).padStart(2, "0");
    }),
    _useState8 = _slicedToArray(_useState7, 2),
    summaryMonth = _useState8[0],
    setSummaryMonth = _useState8[1];
  var _useState9 = useState(""),
    _useState10 = _slicedToArray(_useState9, 2),
    copyStatus = _useState10[0],
    setCopyStatus = _useState10[1];
  var entries = data.entries;
  var settings = data.settings;
  var goal = settings.annualGoal || 0;
  var rate = settings.ratePerRVU || 0;

  // Calculate year boundaries
  // "Current" = the year window holding today (utils.js currentYearStartYMD:
  // Year Start as a yearly anniversary; always a valid key).
  var yearStart = currentYearStartYMD(settings.yearStart, todayLocal());
  var yearStartDate = new Date(yearStart + "T00:00:00");
  var yearEndDate = new Date(yearStartDate);
  yearEndDate.setFullYear(yearEndDate.getFullYear() + 1);
  var now = new Date();

  // Year chips share the Dashboard's derivation (utils.js availableDataYears)
  // so the two chip rows always offer the same set.
  var availableYears = useMemo(function () {
    return availableDataYears(data);
  }, [data.entries, data.institutionData, data.acuteMonths, data.payShifts]);
  var isCurrent = selectedYear === "current";
  var year = isCurrent ? String(now.getFullYear()) : selectedYear;

  // Scope predicates - pure string math on "YYYY-MM-DD" / "YYYY-MM" keys.
  // "Current" mirrors the Dashboard: the year window holding today, from Year
  // Start's latest anniversary (yearStart above, +1yr; identical to the
  // calendar year when Year Start is Jan 1); prior chips are calendar years.
  var yearEndStr = parseInt(yearStart.slice(0, 4), 10) + 1 + yearStart.slice(4);
  var inSelectedYear = function inSelectedYear(dateStr) {
    if (isCurrent) return dateStr >= yearStart && dateStr < yearEndStr;
    return dateStr.slice(0, 4) === year;
  };
  var monthInSelectedYear = function monthInSelectedYear(mk) {
    if (isCurrent) return mk >= yearStart.slice(0, 7) && mk < yearEndStr.slice(0, 7);
    return mk.slice(0, 4) === year;
  };
  // "Logged, no credit" lines open History on the No credit chip with the
  // same scope: the selected year, or one month clipped to it.
  var ncYearRange = isCurrent ? fiscalYearBoundsYMD(yearStart) : {
    start: year + "-01-01",
    end: year + "-12-31"
  };
  var ncMonthRange = function ncMonthRange(ym) {
    var mb = monthBoundsYMD(ym);
    if (!mb || !ncYearRange) return mb;
    return {
      start: mb.start < ncYearRange.start ? ncYearRange.start : mb.start,
      end: mb.end > ncYearRange.end ? ncYearRange.end : mb.end
    };
  };
  var ncLink = {
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    width: "100%",
    border: "none",
    background: "none",
    fontFamily: "inherit",
    textAlign: "left"
  };
  var ncChevron = /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: 6,
      color: "var(--text-dim)",
      fontSize: 13,
      lineHeight: 1
    }
  }, "\u203A");

  // Friendly labels only - every wRVU figure below comes from the entries'
  // snapshotted values, never re-looked-up from the CPT db.
  var cptMapLocal = useMemo(function () {
    return buildCPTMap(db);
  }, [db]);
  var filteredEntries = useMemo(function () {
    return entries.filter(function (e) {
      return inSelectedYear(e.date);
    });
  }, [entries, selectedYear, yearStart]);

  // Credited vs no-credit split (isNoCredit). Counts, averages, shares and
  // the per-month / per-code / weekday breakdowns use CREDITED cases only;
  // no-credit cases appear once, on a quiet "Logged, no credit" line.
  var creditSplit = useMemo(function () {
    var cr = [],
      nc = [];
    filteredEntries.forEach(function (e) {
      if (isNoCredit(e)) nc.push(e);else cr.push(e);
    });
    return {
      credited: cr,
      nc: nc
    };
  }, [filteredEntries]);
  var noneText = creditSplit.nc.length > 0 ? "No credited procedures in " + year + "." : "No procedures logged in " + year + ".";

  // Monthly breakdown
  var monthlyData = useMemo(function () {
    var months = {};
    creditSplit.credited.forEach(function (e) {
      var key = e.date.slice(0, 7);
      if (!months[key]) months[key] = {
        key: key,
        rvu: 0,
        comp: 0,
        count: 0,
        entries: []
      };
      months[key].rvu += creditedRVU(e);
      months[key].comp += creditedRVU(e) * rate;
      months[key].count++;
      months[key].entries.push(e);
    });
    return Object.values(months).sort(function (a, b) {
      return a.key.localeCompare(b.key);
    });
  }, [creditSplit, rate]);
  var selTotal = filteredEntries.reduce(function (s, e) {
    return s + creditedRVU(e);
  }, 0);
  var selComp = selTotal * rate;
  var cutoff = isCurrent ? todayLocal() : "";
  var ncThrough = cutoff && ncYearRange ? {
    start: ncYearRange.start,
    end: cutoff
  } : ncYearRange;
  var futureNote = cutoff && typeof futureCaseNote === "function" ? futureCaseNote(entries, ncYearRange, cutoff) : "";
  var ncYtd = creditSplit.nc.filter(function (e) {
    return !cutoff || e.date <= cutoff;
  });
  var ncYtdRVU = ncYtd.reduce(function (s, e) {
    return s + noCreditRVU(e);
  }, 0);
  var ncYtdEnc = countEncounters(ncYtd);
  var ytdEntries = entries.filter(function (e) {
    var d = new Date(e.date + "T00:00:00");
    return d >= yearStartDate && d < yearEndDate && (!cutoff || e.date <= cutoff);
  });
  var ytdRVU = ytdEntries.reduce(function (s, e) {
    return s + creditedRVU(e);
  }, 0);

  // Pace: Home's Tracked OR rule (utils.js compProjection.trackedPace) with
  // Home's inputs - logged credited wRVU in the Current window (ytdRVU) and
  // days since Year Start, at least 1 (= Home's dp) - so Projected Annual and
  // Ahead/Behind always match Home's 'pace N/yr' and its colour. Expected is
  // the YTD that rule calls on pace (goal x months elapsed / 12).
  var daysPassed = Math.max(1, localDaysBetween(yearStartDate, now));
  var daysInYear = localDaysBetween(yearStartDate, yearEndDate);
  var daysRemaining = Math.max(0, daysInYear - daysPassed);
  var monthsRemaining = Math.max(0.5, daysRemaining / 30.44);
  var expectedRVU = goal > 0 ? goal * trackedPaceMonths(daysPassed) / 12 : 0;
  var rvuNeeded = Math.max(0, goal - ytdRVU);
  var rvuPerMonthNeeded = monthsRemaining > 0 ? rvuNeeded / monthsRemaining : 0;
  var projectedAnnual = compProjection({
    trackedWRVU: ytdRVU,
    trackedDays: daysPassed
  }).trackedPace;
  var onPace = projectedAnnual >= goal;
  var avgMonthly = monthlyData.length > 0 ? monthlyData.reduce(function (s, m) {
    return s + m.rvu;
  }, 0) / monthlyData.length : 0;
  var avgWeekly = daysPassed > 7 ? ytdRVU / daysPassed * 7 : ytdRVU;
  var avgDaily = daysPassed > 0 ? ytdRVU / daysPassed : 0;

  // Top procedures by encounter frequency (grouped by procedure combination)
  var topProcs = useMemo(function () {
    // Group entries into encounters (shared identity: utils.js encounterKey)
    var encounters = {};
    filteredEntries.forEach(function (e) {
      var key = encounterKey(e) || "solo|" + e.id;
      if (!encounters[key]) encounters[key] = [];
      encounters[key].push(e);
    });
    // For each encounter, build a sorted code combination
    var combos = {};
    Object.values(encounters).forEach(function (encEntries) {
      // An encounter with no credited case is not a credited encounter; one
      // with any keeps its full code combination (credited wRVU only).
      if (encEntries.every(isNoCredit)) return;
      // Sort by RVU descending so primary procedure comes first
      var sorted = encEntries.slice().sort(function (a, b) {
        return b.adjustedRVU - a.adjustedRVU;
      });
      var codes = sorted.map(function (e) {
        return e.cptCode;
      });
      var comboKey = codes.join("+");
      var encRVU = sorted.reduce(function (s, e) {
        return s + creditedRVU(e);
      }, 0);
      if (!combos[comboKey]) {
        combos[comboKey] = {
          key: comboKey,
          primaryCode: sorted[0].cptCode,
          primaryDesc: sorted[0].description,
          codes: codes,
          addons: codes.length > 1 ? codes.slice(1) : [],
          count: 0,
          totalRVU: 0
        };
      }
      combos[comboKey].count++;
      combos[comboKey].totalRVU += encRVU;
    });
    return Object.values(combos).sort(function (a, b) {
      return b.count - a.count;
    }).slice(0, 10);
  }, [filteredEntries]);

  // 1. CASE MIX - per-category procedure counts and snapshotted wRVU totals.
  // "Case" = procedure entry here (per-category encounter attribution would
  // be invented math); shares are over ALL categories so they sum to 100%.
  var caseMix = useMemo(function () {
    var cats = {};
    var totalProcs = 0,
      totalRVU = 0;
    creditSplit.credited.forEach(function (e) {
      var cat = e.category || "Other";
      if (!cats[cat]) cats[cat] = {
        name: cat,
        rvu: 0,
        count: 0
      };
      cats[cat].rvu += creditedRVU(e);
      cats[cat].count++;
      totalProcs++;
      totalRVU += creditedRVU(e);
    });
    return {
      list: Object.values(cats).sort(function (a, b) {
        return b.rvu - a.rvu;
      }),
      totalProcs: totalProcs,
      totalRVU: totalRVU
    };
  }, [creditSplit]);

  // 2. TOP CODES by total snapshotted wRVU (individual CPTs, unlike the
  // combo-based Top Encounters card).
  var topCodes = useMemo(function () {
    var m = {};
    creditSplit.credited.forEach(function (e) {
      if (!m[e.cptCode]) m[e.cptCode] = {
        code: e.cptCode,
        desc: e.description,
        count: 0,
        rvu: 0
      };
      m[e.cptCode].count++;
      m[e.cptCode].rvu += creditedRVU(e);
    });
    return Object.values(m).sort(function (a, b) {
      return b.rvu - a.rvu;
    }).slice(0, 10);
  }, [creditSplit]);

  // 3. WRVU PER ENCOUNTER TREND - months with zero encounters are skipped,
  // not plotted as zero: an empty month has no average.
  var encTrend = useMemo(function () {
    var byMonth = {};
    creditSplit.credited.forEach(function (e) {
      var mk = e.date.slice(0, 7);
      if (!byMonth[mk]) byMonth[mk] = [];
      byMonth[mk].push(e);
    });
    return Object.keys(byMonth).sort().map(function (mk) {
      var arr = byMonth[mk];
      var encs = countEncounters(arr);
      var rvu = arr.reduce(function (s, e) {
        return s + creditedRVU(e);
      }, 0);
      return {
        key: mk,
        encs: encs,
        avg: encs > 0 ? rvu / encs : 0
      };
    }).filter(function (p) {
      return p.encs > 0;
    });
  }, [creditSplit]);

  // 6. DAY OF WEEK - weekday from LOCAL date parts of "YYYY-MM-DD". Never
  // new Date(dateString): date-only strings parse as UTC midnight and shift
  // evening dates a day at this timezone (the Batch-1 trap).
  var dayOfWeek = useMemo(function () {
    var counts = [0, 0, 0, 0, 0, 0, 0];
    var rvus = [0, 0, 0, 0, 0, 0, 0];
    creditSplit.credited.forEach(function (e) {
      var p = e.date.split("-");
      var wd = new Date(parseInt(p[0], 10), parseInt(p[1], 10) - 1, parseInt(p[2], 10)).getDay();
      counts[wd]++;
      rvus[wd] += creditedRVU(e);
    });
    var order = [1, 2, 3, 4, 5, 6, 0];
    var names = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    return order.map(function (i) {
      return {
        name: names[i],
        count: counts[i],
        rvu: rvus[i]
      };
    });
  }, [creditSplit]);

  // 4. VALUE PER SHIFT - all acute months, spans years by design.
  // computeAcuteSplit only; a month with pool but no shifts shows a dash.
  var shiftValueSeries = useMemo(function () {
    return Object.keys(data.acuteMonths || {}).sort().map(function (mk) {
      var sp = computeAcuteSplit(data.acuteMonths[mk]);
      return {
        key: mk,
        vpu: sp.empty ? null : sp.valuePerUnit
      };
    });
  }, [data.acuteMonths]);

  // 5. ACUTE CROSS-CHECK - Compare's stored call figure vs my computed share,
  // selected year. Flag threshold 0.75: the institution workbook stores
  // 2-decimal figures, but integer-class values occur in live data (Apr '26
  // displays C:38 against a computed 38.52), so 0.5 would false-flag a
  // matching integer-stored month (max honest gap ~0.51); 0.75 clears that
  // and still catches the ~1.2 restatement class. totalOnly months skipped -
  // their work/call split is unknown by construction.
  var crossCheck = useMemo(function () {
    var me = data.acuteMe || "";
    if (!me) return {
      rows: [],
      noMe: true,
      skipped: 0,
      cum: 0
    };
    var instByMonth = {};
    (data.institutionData || []).forEach(function (r) {
      if (r && r.month) instByMonth[r.month] = r;
    });
    var rows = [];
    var skipped = 0;
    var cum = 0;
    Object.keys(data.acuteMonths || {}).sort().forEach(function (mk) {
      if (!monthInSelectedYear(mk)) return;
      var inst = instByMonth[mk];
      if (!inst) return;
      if (inst.totalOnly) {
        skipped++;
        return;
      }
      var sp = computeAcuteSplit(data.acuteMonths[mk]);
      if (sp.empty) return;
      var myShare = round2(sp.shares[me] || 0);
      var instCall = inst.splitRVU || 0;
      var diff = round2(myShare - instCall);
      cum += diff;
      rows.push({
        key: mk,
        inst: instCall,
        share: myShare,
        diff: diff,
        flag: Math.abs(diff) > CROSSCHECK_FLAG
      });
    });
    return {
      rows: rows,
      noMe: false,
      skipped: skipped,
      cum: round2(cum)
    };
  }, [data.acuteMonths, data.institutionData, data.acuteMe, selectedYear, yearStart]);
  var maxMonthRVU = monthlyData.reduce(function (m, d) {
    return Math.max(m, d.rvu);
  }, 0);
  var emptyHint = {
    fontSize: 11,
    color: "var(--text-dim)",
    padding: "6px 0"
  };
  var monthLabel = function monthLabel(key) {
    var parts = key.split("-");
    var names = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    return names[parseInt(parts[1]) - 1] + " " + parts[0].slice(2);
  };

  // Monthly summary data. MUST stay above the detailMonth early return: a
  // hook below a conditional return renders fewer hooks on detail views and
  // crashes React (rules of hooks).
  var summaryData = useMemo(function () {
    var mAll = entries.filter(function (e) {
      return e.date.slice(0, 7) === summaryMonth;
    });
    // Every report figure counts credited cases; no-credit cases get one line.
    var mEntries = mAll.filter(function (e) {
      return !isNoCredit(e);
    });
    var mNC = mAll.filter(isNoCredit);
    var totalRVU = mEntries.reduce(function (s, e) {
      return s + creditedRVU(e);
    }, 0);
    var totalComp = totalRVU * rate;
    var caseCount = countEncounters(mEntries);
    var avgRVU = caseCount > 0 ? totalRVU / caseCount : 0;
    var privateEntries = mEntries.filter(function (e) {
      return !e.isCall;
    });
    var callEntries = mEntries.filter(function (e) {
      return e.isCall;
    });
    var privateRVU = privateEntries.reduce(function (s, e) {
      return s + creditedRVU(e);
    }, 0);
    var callRVU = callEntries.reduce(function (s, e) {
      return s + creditedRVU(e);
    }, 0);
    // Group by encounter for top procedure combinations (shared identity:
    // utils.js encounterKey)
    var mEncounters = {};
    mAll.forEach(function (e) {
      var key = encounterKey(e) || "solo|" + e.id;
      if (!mEncounters[key]) mEncounters[key] = [];
      mEncounters[key].push(e);
    });
    var mCombos = {};
    Object.values(mEncounters).forEach(function (encEntries) {
      if (encEntries.every(isNoCredit)) return; // same rule as Top Encounters
      var sorted = encEntries.slice().sort(function (a, b) {
        return b.adjustedRVU - a.adjustedRVU;
      });
      var codes = sorted.map(function (e) {
        return e.cptCode;
      });
      var comboKey = codes.join("+");
      var encRVU = sorted.reduce(function (s, e) {
        return s + creditedRVU(e);
      }, 0);
      if (!mCombos[comboKey]) {
        mCombos[comboKey] = {
          key: comboKey,
          code: sorted[0].cptCode,
          desc: sorted[0].description,
          addons: codes.length > 1 ? codes.slice(1) : [],
          count: 0,
          rvu: 0
        };
      }
      mCombos[comboKey].count++;
      mCombos[comboKey].rvu += encRVU;
    });
    var topProcsM = Object.values(mCombos).sort(function (a, b) {
      return b.rvu - a.rvu;
    }).slice(0, 8);
    var patients = {};
    mEntries.forEach(function (e) {
      if (e.encounterId) patients[e.encounterId] = true;
    });
    var days = {};
    mEntries.forEach(function (e) {
      days[e.date] = true;
    });
    return {
      totalRVU: totalRVU,
      totalComp: totalComp,
      caseCount: caseCount,
      avgRVU: avgRVU,
      privateRVU: privateRVU,
      callRVU: callRVU,
      privateCases: countEncounters(privateEntries),
      callCases: countEncounters(callEntries),
      topProcs: topProcsM,
      uniquePatients: Object.keys(patients).length,
      workDays: Object.keys(days).length,
      totalProcs: mEntries.length,
      ncProcs: mNC.length,
      ncEnc: countEncounters(mNC),
      ncRVU: mNC.reduce(function (s, e) {
        return s + noCreditRVU(e);
      }, 0)
    };
  }, [entries, summaryMonth, rate]);

  // Detail view for a specific month
  if (detailMonth) {
    var dm = monthlyData.find(function (m) {
      return m.key === detailMonth;
    });
    if (!dm) {
      setDetailMonth(null);
      return null;
    }
    var monthProcs = {};
    dm.entries.forEach(function (e) {
      if (!monthProcs[e.cptCode]) monthProcs[e.cptCode] = {
        code: e.cptCode,
        desc: e.description,
        count: 0,
        totalRVU: 0
      };
      monthProcs[e.cptCode].count++;
      monthProcs[e.cptCode].totalRVU += creditedRVU(e);
    });
    var monthProcList = Object.values(monthProcs).sort(function (a, b) {
      return b.totalRVU - a.totalRVU;
    });
    var dmNC = creditSplit.nc.filter(function (e) {
      return e.date.slice(0, 7) === detailMonth;
    });
    var dmNCRVU = dmNC.reduce(function (s, e) {
      return s + noCreditRVU(e);
    }, 0);
    return /*#__PURE__*/React.createElement("div", {
      className: "rvu-readable",
      style: S.page
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        flexWrap: "wrap",
        gap: 12,
        marginBottom: 16
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        setDetailMonth(null);
      },
      style: _objectSpread(_objectSpread({}, S.backBtn), {}, {
        minWidth: 44,
        minHeight: 44
      })
    }, "Back"), /*#__PURE__*/React.createElement("h1", {
      style: _objectSpread(_objectSpread({}, S.title), {}, {
        marginBottom: 0
      })
    }, monthLabel(detailMonth)), /*#__PURE__*/React.createElement(CompEye, {
      showComp: showComp,
      toggleComp: toggleComp,
      style: {
        marginLeft: "auto"
      }
    })), /*#__PURE__*/React.createElement("div", {
      style: S.statsRow
    }, /*#__PURE__*/React.createElement("div", {
      style: S.statCard
    }, /*#__PURE__*/React.createElement("div", {
      style: S.statValue
    }, dm.rvu.toFixed(1)), /*#__PURE__*/React.createElement("div", {
      style: S.statLabel
    }, "wRVUs")), /*#__PURE__*/React.createElement("div", {
      style: S.statCard
    }, /*#__PURE__*/React.createElement("div", {
      style: S.statValue
    }, dm.count), /*#__PURE__*/React.createElement("div", {
      style: S.statLabel
    }, "Procedures")), /*#__PURE__*/React.createElement("div", {
      style: S.statCard
    }, /*#__PURE__*/React.createElement("div", {
      style: _objectSpread(_objectSpread({}, S.statValue), {}, {
        color: "var(--accent-green)"
      })
    }, fmtDollar(dm.comp, showComp)), /*#__PURE__*/React.createElement("div", {
      style: S.statLabel
    }, "Compensation"))), dmNC.length > 0 && /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        if (openHistory) openHistory(ncMonthRange(detailMonth));
      },
      style: _objectSpread(_objectSpread({
        fontSize: 11,
        color: "var(--text-muted)",
        padding: "0 4px",
        marginTop: -6,
        marginBottom: 12
      }, ncLink), {}, {
        minWidth: 44,
        minHeight: 44
      })
    }, /*#__PURE__*/React.createElement("span", null, "Logged, no credit: ", /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: "JetBrains Mono",
        color: "var(--text-primary)",
        fontWeight: 600
      }
    }, dmNCRVU.toFixed(1)), " wRVU across " + dmNC.length + " procedure" + (dmNC.length === 1 ? "" : "s")), ncChevron), /*#__PURE__*/React.createElement("div", {
      style: S.card
    }, /*#__PURE__*/React.createElement("div", {
      style: S.cardLabel
    }, "Procedures"), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 8
      }
    }, monthProcList.map(function (p) {
      return /*#__PURE__*/React.createElement("div", {
        key: p.code,
        style: {
          display: "flex",
          justifyContent: "space-between",
          padding: "8px 0",
          borderBottom: "1px solid rgba(var(--edge-divider-rgb),0.3)"
        }
      }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
        style: {
          fontSize: 12,
          fontFamily: "JetBrains Mono",
          color: "var(--accent-sky)",
          fontWeight: 600
        }
      }, p.code), /*#__PURE__*/React.createElement("span", {
        style: {
          fontSize: 11,
          color: "var(--text-dim)",
          marginLeft: 6
        }
      }, "x", p.count), /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 11,
          color: "var(--text-muted)",
          marginTop: 2
        }
      }, p.desc)), /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 13,
          fontFamily: "JetBrains Mono",
          color: "var(--text-primary)",
          fontWeight: 600
        }
      }, p.totalRVU.toFixed(2)));
    }))));
  }
  var summaryMonthName = function summaryMonthName(ym) {
    var parts = ym.split("-");
    return new Date(parseInt(parts[0]), parseInt(parts[1]) - 1, 1).toLocaleDateString("en-US", {
      month: "long",
      year: "numeric"
    });
  };
  var generateSummaryText = function generateSummaryText() {
    var s = summaryData;
    var lines = ["MONTHLY RVU SUMMARY - " + summaryMonthName(summaryMonth).toUpperCase(), "=".repeat(44), "", "Total wRVUs:        " + s.totalRVU.toFixed(2), "Total Compensation: $" + s.totalComp.toLocaleString(undefined, {
      maximumFractionDigits: 0
    }), "Encounters:         " + s.caseCount, "Procedures:         " + s.totalProcs, "Avg wRVU/Encounter: " + s.avgRVU.toFixed(2), "Working Days:       " + s.workDays, "", "Private: " + s.privateCases + " enc, " + s.privateRVU.toFixed(1) + " wRVUs", "Call:    " + s.callCases + " enc, " + s.callRVU.toFixed(1) + " wRVUs"];
    if (s.ncProcs > 0) lines.push("No credit: " + s.ncEnc + " enc, " + s.ncRVU.toFixed(1) + " wRVUs (not in totals)");
    lines.push("");
    if (goal > 0) {
      lines.push("Monthly Goal Pace: " + (s.totalRVU / (goal / 12) * 100).toFixed(0) + "% of " + (goal / 12).toFixed(0) + " wRVU target");
      lines.push("");
    }
    if (s.topProcs.length > 0) {
      lines.push("TOP ENCOUNTERS:");
      lines.push("-".repeat(44));
      s.topProcs.forEach(function (p) {
        var codes = p.addons.length > 0 ? p.code + " + " + p.addons.join(", ") : p.code;
        lines.push("  " + codes + "  x" + p.count + "  " + p.rvu.toFixed(1) + " wRVU  " + p.desc.slice(0, 30));
      });
    }
    return lines.join("\n");
  };
  var copySummary = function copySummary() {
    var fail = function fail() {
      setCopyStatus("Copy failed");
      setTimeout(function () {
        setCopyStatus("");
      }, 3000);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(generateSummaryText()).then(function () {
        setCopyStatus("Copied!");
        setTimeout(function () {
          setCopyStatus("");
        }, 2000);
      })["catch"](fail);
    } else fail();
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
  }, "Trends"), /*#__PURE__*/React.createElement(CompEye, {
    showComp: showComp,
    toggleComp: toggleComp
  })), availableYears.some(function (y) {
    return y !== String(now.getFullYear());
  }) && function () {
    var nowY = now.getFullYear();
    var pinned = [String(nowY - 1), String(nowY - 2)].filter(function (y) {
      return availableYears.indexOf(y) !== -1;
    });
    var older = availableYears.filter(function (y) {
      return y !== String(nowY) && pinned.indexOf(y) === -1;
    });
    var olderSelected = older.indexOf(selectedYear) !== -1;
    return /*#__PURE__*/React.createElement("div", {
      style: _objectSpread(_objectSpread({}, S.catRow), {}, {
        flexWrap: "wrap",
        alignItems: "center",
        overflowX: "visible",
        marginBottom: 12
      })
    }, /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        setSelectedYear("current");
      },
      style: selectedYear === "current" ? S.catBtnActive : S.catBtn
    }, "Current"), pinned.map(function (y) {
      return /*#__PURE__*/React.createElement("button", {
        key: y,
        onClick: function onClick() {
          setSelectedYear(y);
        },
        style: selectedYear === y ? S.catBtnActive : S.catBtn
      }, y);
    }), older.length > 0 && /*#__PURE__*/React.createElement("select", {
      value: olderSelected ? selectedYear : "",
      onChange: function onChange(e) {
        if (e.target.value) setSelectedYear(e.target.value);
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
    }, olderSelected ? selectedYear : "Older"), older.map(function (y) {
      return /*#__PURE__*/React.createElement("option", {
        key: y,
        value: y
      }, y);
    })));
  }(), futureNote && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: "var(--text-muted)",
      marginBottom: 12
    }
  }, futureNote), goal > 0 && isCurrent && /*#__PURE__*/React.createElement("div", {
    style: _objectSpread(_objectSpread({}, S.card), {}, {
      background: "linear-gradient(135deg, var(--card-main-from), var(--card-main-to))",
      border: "1px solid var(--border-default)"
    })
  }, /*#__PURE__*/React.createElement("div", {
    style: S.cardLabel
  }, "Goal Pace"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      marginTop: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 24,
      fontFamily: "JetBrains Mono",
      color: "var(--text-bright)",
      fontWeight: 700
    }
  }, ytdRVU.toFixed(0)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: "var(--text-dim)"
    }
  }, "Current")), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 24,
      fontFamily: "JetBrains Mono",
      color: "var(--text-dim)",
      fontWeight: 700
    }
  }, expectedRVU.toFixed(0)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: "var(--text-dim)"
    }
  }, "Expected")), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 24,
      fontFamily: "JetBrains Mono",
      color: "var(--accent-sky)",
      fontWeight: 700
    }
  }, goal.toFixed ? goal.toFixed(0) : goal), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: "var(--text-dim)"
    }
  }, "Goal"))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 12,
      height: 8,
      background: "var(--bg-track-deep)",
      borderRadius: 4,
      overflow: "hidden",
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 0,
      top: 0,
      height: "100%",
      width: Math.min(100, expectedRVU / goal * 100) + "%",
      background: "var(--bar-expected)",
      borderRadius: 4
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 0,
      top: 0,
      height: "100%",
      width: Math.min(100, ytdRVU / goal * 100) + "%",
      background: onPace ? "linear-gradient(90deg, var(--bar-success), var(--bar-success-end))" : "linear-gradient(90deg, var(--bar-warning), var(--bar-warning-end))",
      borderRadius: 4,
      transition: "width 0.5s"
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      marginTop: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      color: onPace ? "var(--accent-green)" : "var(--accent-amber)"
    }
  }, onPace ? "Ahead of pace" : "Behind pace", " (", (onPace ? "+" : "-") + Math.abs(ytdRVU - expectedRVU).toFixed(0), ")"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      color: "var(--text-dim)"
    }
  }, (ytdRVU / goal * 100).toFixed(1), "%")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 12,
      padding: "10px 0",
      borderTop: "1px solid var(--border-default)",
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: "var(--text-dim)",
      textTransform: "uppercase"
    }
  }, "Remaining"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 18,
      fontFamily: "JetBrains Mono",
      color: "var(--text-bright)",
      fontWeight: 600
    }
  }, rvuNeeded.toFixed(0))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: "var(--text-dim)",
      textTransform: "uppercase"
    }
  }, "Needed/Month"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 18,
      fontFamily: "JetBrains Mono",
      color: rvuPerMonthNeeded > avgMonthly * 1.2 ? "var(--accent-red-soft)" : "var(--accent-green)",
      fontWeight: 600
    }
  }, rvuPerMonthNeeded.toFixed(0))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: "var(--text-dim)",
      textTransform: "uppercase"
    }
  }, "Projected Annual"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 18,
      fontFamily: "JetBrains Mono",
      color: onPace ? "var(--accent-green)" : "var(--accent-amber)",
      fontWeight: 600
    }
  }, projectedAnnual.toFixed(0))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: "var(--text-dim)",
      textTransform: "uppercase"
    }
  }, "Months Left"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 18,
      fontFamily: "JetBrains Mono",
      color: "var(--text-bright)",
      fontWeight: 600
    }
  }, monthsRemaining.toFixed(1))))), /*#__PURE__*/React.createElement("div", {
    style: S.statsRow
  }, /*#__PURE__*/React.createElement("div", {
    style: S.statCard
  }, /*#__PURE__*/React.createElement("div", {
    style: S.statValue
  }, avgMonthly.toFixed(0)), /*#__PURE__*/React.createElement("div", {
    style: S.statLabel
  }, "Avg/Month")), isCurrent ? /*#__PURE__*/React.createElement("div", {
    style: S.statCard
  }, /*#__PURE__*/React.createElement("div", {
    style: S.statValue
  }, avgWeekly.toFixed(0)), /*#__PURE__*/React.createElement("div", {
    style: S.statLabel
  }, "Avg/Week")) : /*#__PURE__*/React.createElement("div", {
    style: S.statCard
  }, /*#__PURE__*/React.createElement("div", {
    style: S.statValue
  }, monthlyData.length), /*#__PURE__*/React.createElement("div", {
    style: S.statLabel
  }, "Months")), /*#__PURE__*/React.createElement("div", {
    style: S.statCard
  }, /*#__PURE__*/React.createElement("div", {
    style: _objectSpread(_objectSpread({}, S.statValue), {}, {
      color: "var(--accent-green)"
    })
  }, fmtDollar(selComp, showComp)), /*#__PURE__*/React.createElement("div", {
    style: S.statLabel
  }, "Logged Comp"))), ncYtd.length > 0 && /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      if (openHistory) openHistory(ncThrough);
    },
    style: _objectSpread(_objectSpread({
      fontSize: 11,
      color: "var(--text-muted)",
      padding: "0 4px",
      marginTop: -6,
      marginBottom: 12
    }, ncLink), {}, {
      minWidth: 44,
      minHeight: 44
    })
  }, /*#__PURE__*/React.createElement("span", null, "Logged, no credit (" + (isCurrent ? "YTD" : year) + "): ", /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "JetBrains Mono",
      color: "var(--text-primary)",
      fontWeight: 600
    }
  }, ncYtdRVU.toFixed(1)), " wRVU across " + ncYtdEnc + " encounter" + (ncYtdEnc === 1 ? "" : "s")), ncChevron), /*#__PURE__*/React.createElement("div", {
    style: S.card
  }, /*#__PURE__*/React.createElement("div", {
    style: S.cardLabel
  }, "Monthly wRVUs"), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 12
    }
  }, monthlyData.map(function (m) {
    var pct = maxMonthRVU > 0 ? m.rvu / maxMonthRVU * 100 : 0;
    var goalLine = goal > 0 ? goal / 12 : 0;
    var goalPct = maxMonthRVU > 0 ? Math.min(100, goalLine / maxMonthRVU * 100) : 0;
    return /*#__PURE__*/React.createElement("button", {
      key: m.key,
      onClick: function onClick() {
        setDetailMonth(m.key);
      },
      style: {
        minWidth: 44,
        minHeight: 44,
        width: "100%",
        background: "none",
        border: "none",
        textAlign: "left",
        fontFamily: "inherit",
        display: "flex",
        alignItems: "center",
        gap: 8,
        padding: "6px 0",
        cursor: "pointer",
        borderBottom: "1px solid rgba(var(--edge-divider-rgb),0.2)"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 50,
        flexShrink: 0,
        fontSize: 11,
        color: "var(--text-muted)",
        fontFamily: "JetBrains Mono"
      }
    }, monthLabel(m.key)), /*#__PURE__*/React.createElement("span", {
      style: {
        flex: 1,
        height: 20,
        background: "var(--bg-track-deep)",
        borderRadius: 4,
        position: "relative",
        overflow: "hidden"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        display: "block",
        height: "100%",
        width: pct + "%",
        background: m.rvu >= goalLine && goal > 0 ? "linear-gradient(90deg, var(--bar-success), var(--bar-success-end))" : "linear-gradient(90deg, var(--bar-primary), var(--bar-primary-end))",
        borderRadius: 4,
        transition: "width 0.3s"
      }
    }), goal > 0 && /*#__PURE__*/React.createElement("span", {
      style: {
        position: "absolute",
        top: 0,
        left: goalPct + "%",
        width: 2,
        height: "100%",
        background: "var(--mark-goal)"
      }
    })), /*#__PURE__*/React.createElement("span", {
      style: {
        minWidth: 55,
        textAlign: "right",
        fontSize: 12,
        fontFamily: "JetBrains Mono",
        color: "var(--text-primary)",
        fontWeight: 600
      }
    }, m.rvu.toFixed(0)), /*#__PURE__*/React.createElement("span", {
      style: {
        minWidth: 20,
        textAlign: "right",
        fontSize: 10,
        color: "var(--text-dim)"
      }
    }, m.count), ncChevron);
  }), goal > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 6,
      marginTop: 6
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 12,
      height: 2,
      background: "var(--mark-goal)"
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 10,
      color: "var(--text-dim)"
    }
  }, "Monthly goal (", (goal / 12).toFixed(0), ")")), monthlyData.length === 0 && /*#__PURE__*/React.createElement("div", {
    style: emptyHint
  }, noneText))), /*#__PURE__*/React.createElement("div", {
    style: _objectSpread(_objectSpread({}, S.card), {}, {
      background: "linear-gradient(135deg, var(--card-main-from), var(--card-main-to))",
      border: "1px solid var(--border-default)",
      padding: 16
    })
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 700,
      color: "var(--text-bright)",
      marginBottom: 4
    }
  }, "Case Mix"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: "var(--text-dim)",
      marginBottom: 12
    }
  }, "Share of procedures (grey) vs share of wRVUs (color) - what fills time vs what pays"), caseMix.list.length === 0 ? /*#__PURE__*/React.createElement("div", {
    style: emptyHint
  }, noneText) : caseMix.list.map(function (c, i) {
    var catColors = ["var(--mix-primary)", "var(--mix-success)", "var(--mix-call)", "var(--mix-warning)", "var(--mix-danger)", "var(--mix-pink)", "var(--mix-cyan)", "var(--mix-orange)"];
    // Match each bar's hue, with lighter text on dark cards.
    var catText = ["var(--accent-sky)", "var(--accent-green)", "var(--accent-violet)", "var(--accent-amber)", "var(--accent-red-soft)", "var(--accent-pink-soft, var(--accent-pink))", "var(--accent-cyan)", "var(--accent-orange)"];
    var color = catColors[i % catColors.length];
    var caseShare = caseMix.totalProcs > 0 ? c.count / caseMix.totalProcs * 100 : 0;
    var rvuShare = caseMix.totalRVU > 0 ? c.rvu / caseMix.totalRVU * 100 : 0;
    return /*#__PURE__*/React.createElement("div", {
      key: c.name,
      style: {
        padding: "8px 0",
        borderBottom: i < caseMix.list.length - 1 ? "1px solid rgba(var(--edge-divider-rgb),0.3)" : "none"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "baseline",
        marginBottom: 5
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 8,
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 10,
        height: 10,
        borderRadius: 3,
        background: color,
        flexShrink: 0
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 13,
        color: "var(--text-bright)",
        fontWeight: 600,
        overflow: "hidden",
        textOverflow: "ellipsis",
        whiteSpace: "nowrap"
      }
    }, c.name), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 11,
        color: "var(--text-dim)",
        flexShrink: 0
      }
    }, "x", c.count)), /*#__PURE__*/React.createElement("div", {
      style: {
        textAlign: "right",
        flexShrink: 0,
        marginLeft: 8
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 14,
        fontFamily: "JetBrains Mono",
        color: catText[i % catText.length],
        fontWeight: 700
      }
    }, c.rvu.toFixed(1)), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 9,
        color: "var(--text-dim)"
      }
    }, "avg ", (c.count > 0 ? c.rvu / c.count : 0).toFixed(1), "/proc"))), [["cases", caseShare, "var(--mix-count)"], ["wRVU", rvuShare, color]].map(function (b) {
      return /*#__PURE__*/React.createElement("div", {
        key: b[0],
        style: {
          display: "flex",
          alignItems: "center",
          gap: 6,
          marginBottom: 2
        }
      }, /*#__PURE__*/React.createElement("span", {
        style: {
          width: 34,
          fontSize: 9,
          color: "var(--text-dim)",
          textTransform: "uppercase",
          flexShrink: 0
        }
      }, b[0]), /*#__PURE__*/React.createElement("div", {
        style: {
          flex: 1,
          height: 6,
          background: "var(--bg-track-deep)",
          borderRadius: 3,
          overflow: "hidden"
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          height: "100%",
          width: b[1] + "%",
          background: b[2],
          borderRadius: 3,
          transition: "width 0.3s"
        }
      })), /*#__PURE__*/React.createElement("span", {
        style: {
          width: 40,
          textAlign: "right",
          fontSize: 10,
          fontFamily: "JetBrains Mono",
          color: "var(--text-muted)",
          flexShrink: 0
        }
      }, b[1].toFixed(1), "%"));
    }));
  })), /*#__PURE__*/React.createElement("div", {
    style: S.card
  }, /*#__PURE__*/React.createElement("div", {
    style: S.cardLabel
  }, "Top Codes by wRVU"), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 8
    }
  }, topCodes.length === 0 ? /*#__PURE__*/React.createElement("div", {
    style: emptyHint
  }, noneText) : topCodes.map(function (c, i) {
    var f = cptMapLocal[c.code];
    var label = f && f.friendly || c.desc || "CPT " + c.code;
    return /*#__PURE__*/React.createElement("div", {
      key: c.code,
      style: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "8px 0",
        borderBottom: i < topCodes.length - 1 ? "1px solid rgba(var(--edge-divider-rgb),0.3)" : "none"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 12,
        fontFamily: "JetBrains Mono",
        color: "var(--accent-sky)",
        fontWeight: 600
      }
    }, c.code), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 11,
        color: "var(--text-dim)",
        marginLeft: 6
      }
    }, "x", c.count)), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: "var(--text-muted)",
        overflow: "hidden",
        textOverflow: "ellipsis",
        whiteSpace: "nowrap"
      }
    }, label)), /*#__PURE__*/React.createElement("div", {
      style: {
        textAlign: "right",
        marginLeft: 8,
        flexShrink: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 13,
        fontFamily: "JetBrains Mono",
        color: "var(--text-primary)",
        fontWeight: 600
      }
    }, c.rvu.toFixed(1)), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 9,
        color: "var(--text-dim)"
      }
    }, "avg ", (c.rvu / c.count).toFixed(2))));
  }))), topProcs.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: S.card
  }, /*#__PURE__*/React.createElement("div", {
    style: S.cardLabel
  }, "Top Encounters"), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 8
    }
  }, topProcs.map(function (p, i) {
    return /*#__PURE__*/React.createElement("div", {
      key: p.key,
      style: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "8px 0",
        borderBottom: i < topProcs.length - 1 ? "1px solid rgba(var(--edge-divider-rgb),0.3)" : "none"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 12,
        fontFamily: "JetBrains Mono",
        color: "var(--accent-sky)",
        fontWeight: 600
      }
    }, p.primaryCode), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 11,
        color: "var(--text-dim)",
        marginLeft: 6
      }
    }, "x", p.count)), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: "var(--text-muted)",
        overflow: "hidden",
        textOverflow: "ellipsis",
        whiteSpace: "nowrap"
      }
    }, p.primaryDesc), p.addons.length > 0 && /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 10,
        fontFamily: "JetBrains Mono",
        color: "var(--text-dim)",
        marginTop: 2
      }
    }, "+ ", p.addons.join(", "))), /*#__PURE__*/React.createElement("div", {
      style: {
        textAlign: "right",
        marginLeft: 8,
        flexShrink: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 13,
        fontFamily: "JetBrains Mono",
        color: "var(--text-primary)",
        fontWeight: 600
      }
    }, p.totalRVU.toFixed(1)), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 9,
        color: "var(--text-dim)"
      }
    }, (p.totalRVU / p.count).toFixed(1), "/enc")));
  }))), /*#__PURE__*/React.createElement("div", {
    style: S.card
  }, /*#__PURE__*/React.createElement("div", {
    style: S.cardLabel
  }, "wRVU per Encounter"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: "var(--text-dim)",
      marginTop: 2,
      marginBottom: 8
    }
  }, "Monthly average, " + year + ". Months with no " + (creditSplit.nc.length > 0 ? "credited " : "") + "encounters are skipped."), encTrend.length === 0 ? /*#__PURE__*/React.createElement("div", {
    style: emptyHint
  }, creditSplit.nc.length > 0 ? "No credited encounters in " + year + "." : "No encounters logged in " + year + ".") : function () {
    var W = 320,
      H = 90,
      PX = 12,
      PY = 14;
    var vals = encTrend.map(function (p) {
      return p.avg;
    });
    var min = Math.min.apply(null, vals);
    var max = Math.max.apply(null, vals);
    if (max - min < 0.5) {
      max += 0.5;
      min = Math.max(0, min - 0.5);
    }
    var pts = encTrend.map(function (p, i) {
      var x = encTrend.length === 1 ? W / 2 : PX + i * ((W - 2 * PX) / (encTrend.length - 1));
      var y = H - PY - (p.avg - min) / (max - min) * (H - 2 * PY);
      return x.toFixed(1) + "," + y.toFixed(1);
    });
    return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("svg", {
      viewBox: "0 0 " + W + " " + H,
      style: {
        width: "100%",
        height: "auto",
        display: "block"
      }
    }, /*#__PURE__*/React.createElement("line", {
      x1: PX,
      y1: H - PY,
      x2: W - PX,
      y2: H - PY,
      stroke: "var(--plot-axis)",
      strokeWidth: "1"
    }), encTrend.length > 1 && /*#__PURE__*/React.createElement("polyline", {
      points: pts.join(" "),
      fill: "none",
      stroke: "var(--plot-tracked)",
      strokeWidth: "2",
      strokeLinejoin: "round",
      strokeLinecap: "round"
    }), pts.map(function (pt, i) {
      var xy = pt.split(",");
      return /*#__PURE__*/React.createElement("circle", {
        key: encTrend[i].key,
        cx: xy[0],
        cy: xy[1],
        r: "3",
        fill: "var(--plot-tracked)"
      });
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexWrap: "wrap",
        gap: 6,
        marginTop: 8
      }
    }, encTrend.map(function (p) {
      return /*#__PURE__*/React.createElement("div", {
        key: p.key,
        style: {
          fontSize: 10,
          fontFamily: "JetBrains Mono",
          color: "var(--text-muted)",
          background: "var(--bg-inset)",
          borderRadius: 4,
          padding: "2px 6px"
        }
      }, monthLabel(p.key).split(" ")[0], " ", /*#__PURE__*/React.createElement("span", {
        style: {
          color: "var(--text-primary)",
          fontWeight: 600
        }
      }, p.avg.toFixed(1)));
    })));
  }()), /*#__PURE__*/React.createElement("div", {
    style: S.card
  }, /*#__PURE__*/React.createElement("div", {
    style: S.cardLabel
  }, "Day of Week"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: "var(--text-dim)",
      marginTop: 2,
      marginBottom: 8
    }
  }, "Cases and wRVUs by weekday, ", year, "."), creditSplit.credited.length === 0 ? /*#__PURE__*/React.createElement("div", {
    style: emptyHint
  }, noneText) : function () {
    var maxDow = dayOfWeek.reduce(function (m, d) {
      return Math.max(m, d.rvu);
    }, 0);
    return dayOfWeek.map(function (d) {
      return /*#__PURE__*/React.createElement("div", {
        key: d.name,
        style: {
          display: "flex",
          alignItems: "center",
          gap: 8,
          padding: "5px 0",
          borderBottom: "1px solid rgba(var(--edge-divider-rgb),0.2)"
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          width: 50,
          fontSize: 11,
          color: "var(--text-muted)",
          fontFamily: "JetBrains Mono"
        }
      }, d.name), /*#__PURE__*/React.createElement("div", {
        style: {
          flex: 1,
          height: 14,
          background: "var(--bg-track-deep)",
          borderRadius: 4,
          overflow: "hidden"
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          height: "100%",
          width: (maxDow > 0 ? d.rvu / maxDow * 100 : 0) + "%",
          background: "linear-gradient(90deg, var(--bar-primary), var(--bar-primary-end))",
          borderRadius: 4,
          transition: "width 0.3s"
        }
      })), /*#__PURE__*/React.createElement("div", {
        style: {
          width: 55,
          textAlign: "right",
          fontSize: 12,
          fontFamily: "JetBrains Mono",
          color: "var(--text-primary)",
          fontWeight: 600
        }
      }, d.rvu.toFixed(0)), /*#__PURE__*/React.createElement("div", {
        style: {
          width: 24,
          textAlign: "right",
          fontSize: 10,
          color: "var(--text-dim)"
        }
      }, d.count));
    });
  }()), acuteInUse(data) && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: S.card
  }, /*#__PURE__*/React.createElement("div", {
    style: S.cardLabel
  }, "Value per Shift (Acute)"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: "var(--text-dim)",
      marginTop: 2,
      marginBottom: 8
    }
  }, "All acute months - spans years, not filtered by the year chips."), shiftValueSeries.length === 0 ? /*#__PURE__*/React.createElement("div", {
    style: emptyHint
  }, "No acute months entered yet - add them in Settings.") : function () {
    var maxV = shiftValueSeries.reduce(function (m, p) {
      return p.vpu !== null ? Math.max(m, p.vpu) : m;
    }, 0);
    return shiftValueSeries.map(function (p) {
      return /*#__PURE__*/React.createElement("div", {
        key: p.key,
        style: {
          display: "flex",
          alignItems: "center",
          gap: 8,
          padding: "5px 0",
          borderBottom: "1px solid rgba(var(--edge-divider-rgb),0.2)"
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          width: 50,
          fontSize: 11,
          color: "var(--text-muted)",
          fontFamily: "JetBrains Mono"
        }
      }, monthLabel(p.key)), /*#__PURE__*/React.createElement("div", {
        style: {
          flex: 1,
          height: 14,
          background: "var(--bg-track-deep)",
          borderRadius: 4,
          overflow: "hidden"
        }
      }, p.vpu !== null && /*#__PURE__*/React.createElement("div", {
        style: {
          height: "100%",
          width: (maxV > 0 ? p.vpu / maxV * 100 : 0) + "%",
          background: "linear-gradient(90deg, var(--bar-recon), var(--bar-recon-end))",
          borderRadius: 4,
          transition: "width 0.3s"
        }
      })), /*#__PURE__*/React.createElement("div", {
        style: {
          width: 50,
          textAlign: "right",
          fontSize: 12,
          fontFamily: "JetBrains Mono",
          color: p.vpu === null ? "var(--text-dim)" : "var(--text-primary)",
          fontWeight: 600
        }
      }, p.vpu === null ? "\u2014" : round2(p.vpu).toFixed(2)));
    });
  }()), /*#__PURE__*/React.createElement("div", {
    style: S.card
  }, /*#__PURE__*/React.createElement("div", {
    style: S.cardLabel
  }, "Acute Cross-Check"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: "var(--text-dim)",
      marginTop: 2,
      marginBottom: 8
    }
  }, "Compare's call figure vs your computed acute share, ", year, ". Flags gaps over ", CROSSCHECK_FLAG, "."), crossCheck.noMe ? /*#__PURE__*/React.createElement("div", {
    style: emptyHint
  }, "Tap Me on the partner roster in Settings to enable the cross-check.") : crossCheck.rows.length === 0 ? /*#__PURE__*/React.createElement("div", {
    style: emptyHint
  }, "No ", year, " months have both a Compare call figure and acute shifts yet.") : /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "50px 1fr 1fr 1fr",
      gap: 4,
      padding: "2px 0 6px",
      fontSize: 9,
      color: "var(--text-dim)",
      textTransform: "uppercase",
      letterSpacing: 0.5
    }
  }, /*#__PURE__*/React.createElement("span", null, "Month"), /*#__PURE__*/React.createElement("span", {
    style: {
      textAlign: "right"
    }
  }, "Inst call"), /*#__PURE__*/React.createElement("span", {
    style: {
      textAlign: "right"
    }
  }, "My share"), /*#__PURE__*/React.createElement("span", {
    style: {
      textAlign: "right"
    }
  }, "Diff")), crossCheck.rows.map(function (r) {
    return /*#__PURE__*/React.createElement("div", {
      key: r.key,
      style: {
        display: "grid",
        gridTemplateColumns: "50px 1fr 1fr 1fr",
        gap: 4,
        padding: "5px 0",
        borderBottom: "1px solid rgba(var(--edge-divider-rgb),0.2)",
        background: r.flag ? "var(--wash-warning-quiet)" : "transparent",
        borderRadius: r.flag ? 4 : 0
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 11,
        color: "var(--text-muted)",
        fontFamily: "JetBrains Mono"
      }
    }, monthLabel(r.key).split(" ")[0]), /*#__PURE__*/React.createElement("span", {
      style: {
        textAlign: "right",
        fontSize: 12,
        fontFamily: "JetBrains Mono",
        color: "var(--text-muted)"
      }
    }, r.inst.toFixed(2)), /*#__PURE__*/React.createElement("span", {
      style: {
        textAlign: "right",
        fontSize: 12,
        fontFamily: "JetBrains Mono",
        color: "var(--text-primary)"
      }
    }, r.share.toFixed(2)), /*#__PURE__*/React.createElement("span", {
      style: {
        textAlign: "right",
        fontSize: 12,
        fontFamily: "JetBrains Mono",
        fontWeight: r.flag ? 700 : 400,
        color: r.flag ? "var(--accent-amber)" : "var(--text-dim)"
      }
    }, (r.diff >= 0 ? "+" : "") + r.diff.toFixed(2), r.flag ? " !" : ""));
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      marginTop: 8,
      paddingTop: 8,
      borderTop: "1px solid var(--border-default)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      color: "var(--text-muted)"
    }
  }, "Cumulative drift ", year), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      fontFamily: "JetBrains Mono",
      fontWeight: 700,
      color: Math.abs(crossCheck.cum) > CROSSCHECK_FLAG ? "var(--accent-amber)" : "var(--text-dim)"
    }
  }, (crossCheck.cum >= 0 ? "+" : "") + crossCheck.cum.toFixed(2)))), crossCheck.skipped > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: "var(--text-dim)",
      marginTop: 6
    }
  }, crossCheck.skipped, " month", crossCheck.skipped === 1 ? "" : "s", " skipped (total-only - work/call split unknown)."))), /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      setShowSummary(!showSummary);
    },
    "aria-expanded": showSummary,
    style: _objectSpread(_objectSpread({}, S.secondaryBtn), {}, {
      minWidth: 44,
      minHeight: 44,
      width: "100%",
      marginBottom: 8,
      color: "var(--accent-violet)",
      borderColor: "rgba(var(--edge-call-rgb),0.3)"
    })
  }, showSummary ? "Hide Summary" : "Monthly Summary Report"), showSummary && /*#__PURE__*/React.createElement("div", {
    style: _objectSpread(_objectSpread({}, S.card), {}, {
      border: "1px solid rgba(var(--edge-call-rgb),0.25)"
    })
  }, /*#__PURE__*/React.createElement("label", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      alignItems: "center",
      gap: 8,
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: S.cardLabel
  }, "Monthly Report"), /*#__PURE__*/React.createElement("input", {
    type: "month",
    value: summaryMonth,
    onChange: function onChange(e) {
      if (e.target.value) setSummaryMonth(e.target.value);
    },
    style: _objectSpread(_objectSpread({}, S.dateInput), {}, {
      flex: "1 1 13rem",
      padding: "6px 8px",
      WebkitAppearance: "none",
      appearance: "none"
    })
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      gap: 8,
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 16,
      fontWeight: 700,
      color: "var(--text-bright)"
    }
  }, summaryMonthName(summaryMonth)), /*#__PURE__*/React.createElement(CompEye, {
    showComp: showComp,
    toggleComp: toggleComp
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 8,
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: "var(--bg-inset)",
      borderRadius: 8,
      padding: 10,
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 22,
      fontFamily: "JetBrains Mono",
      color: "var(--text-bright)",
      fontWeight: 700
    }
  }, summaryData.totalRVU.toFixed(1)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: "var(--text-dim)",
      textTransform: "uppercase"
    }
  }, "wRVUs")), /*#__PURE__*/React.createElement("div", {
    style: {
      background: "var(--bg-inset)",
      borderRadius: 8,
      padding: 10,
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 22,
      fontFamily: "JetBrains Mono",
      color: "var(--accent-green)",
      fontWeight: 700
    }
  }, fmtDollar(summaryData.totalComp, showComp)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: "var(--text-dim)",
      textTransform: "uppercase"
    }
  }, "Compensation"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr 1fr 1fr",
      gap: 6,
      marginBottom: 12
    }
  }, [[summaryData.caseCount, "Encounters"], [summaryData.totalProcs, "Procedures"], [summaryData.avgRVU.toFixed(1), "Avg/Enc"], [summaryData.workDays, "Days"]].map(function (item) {
    return /*#__PURE__*/React.createElement("div", {
      key: item[1],
      style: {
        background: "var(--bg-inset)",
        borderRadius: 6,
        padding: "6px 4px",
        textAlign: "center"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 14,
        fontFamily: "JetBrains Mono",
        color: "var(--text-primary)",
        fontWeight: 600
      }
    }, item[0]), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 8,
        color: "var(--text-dim)",
        textTransform: "uppercase",
        letterSpacing: 0.5
      }
    }, item[1]));
  })), summaryData.privateCases + summaryData.callCases > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8,
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      padding: "6px 10px",
      borderRadius: 6,
      background: "var(--wash-primary-soft)",
      border: "1px solid rgba(var(--edge-primary-rgb),0.15)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: "var(--accent-sky)",
      fontWeight: 600
    }
  }, "Private"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontFamily: "JetBrains Mono",
      color: "var(--text-primary)"
    }
  }, summaryData.privateRVU.toFixed(1), " wRVU | ", summaryData.privateCases, " enc")), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      padding: "6px 10px",
      borderRadius: 6,
      background: "var(--wash-call-soft)",
      border: "1px solid rgba(var(--edge-call-rgb),0.15)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: "var(--accent-violet)",
      fontWeight: 600
    }
  }, "Call"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontFamily: "JetBrains Mono",
      color: "var(--text-primary)"
    }
  }, summaryData.callRVU.toFixed(1), " wRVU | ", summaryData.callCases, " enc"))), summaryData.ncProcs > 0 && /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      if (openHistory) openHistory(monthBoundsYMD(summaryMonth));
    },
    style: _objectSpread(_objectSpread({
      fontSize: 11,
      color: "var(--text-muted)",
      marginTop: -4,
      marginBottom: 12
    }, ncLink), {}, {
      minWidth: 44,
      minHeight: 44
    })
  }, /*#__PURE__*/React.createElement("span", null, "Logged, no credit: ", /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "JetBrains Mono",
      color: "var(--text-primary)",
      fontWeight: 600
    }
  }, summaryData.ncRVU.toFixed(1)), " wRVU | " + summaryData.ncEnc + " enc"), ncChevron), goal > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "8px 10px",
      borderRadius: 6,
      background: "var(--wash-success-soft)",
      border: "1px solid rgba(var(--edge-success-rgb),0.15)",
      marginBottom: 12,
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      color: "var(--accent-green)",
      fontWeight: 600
    }
  }, "Monthly Goal Pace"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: "var(--text-dim)",
      marginTop: 2
    }
  }, "Target: ", (goal / 12).toFixed(0), " wRVU/month")), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      fontFamily: "JetBrains Mono",
      color: "var(--accent-green)",
      fontWeight: 700
    }
  }, (summaryData.totalRVU / (goal / 12) * 100).toFixed(0), "%")), summaryData.topProcs.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      fontWeight: 600,
      color: "var(--text-muted)",
      textTransform: "uppercase",
      letterSpacing: 0.8,
      marginBottom: 6
    }
  }, "Top Encounters"), summaryData.topProcs.map(function (p) {
    return /*#__PURE__*/React.createElement("div", {
      key: p.key,
      style: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "5px 0",
        borderBottom: "1px solid rgba(var(--edge-divider-rgb),0.3)"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 12,
        fontFamily: "JetBrains Mono",
        color: "var(--accent-sky)",
        fontWeight: 600
      }
    }, p.code), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 10,
        color: "var(--text-dim)",
        marginLeft: 4
      }
    }, "x", p.count), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: "var(--text-muted)"
      }
    }, p.desc.length > 35 ? p.desc.slice(0, 35) + "..." : p.desc), p.addons.length > 0 && /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 10,
        fontFamily: "JetBrains Mono",
        color: "var(--text-dim)"
      }
    }, "+ ", p.addons.join(", "))), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 12,
        fontFamily: "JetBrains Mono",
        color: "var(--text-primary)",
        fontWeight: 600,
        flexShrink: 0,
        marginLeft: 8
      }
    }, p.rvu.toFixed(1)));
  })), /*#__PURE__*/React.createElement("button", {
    onClick: copySummary,
    style: _objectSpread(_objectSpread({}, S.saveBtn), {}, {
      minWidth: 44,
      minHeight: 44,
      background: "linear-gradient(135deg, var(--fill-call), var(--fill-call-end))"
    })
  }, copyStatus || "Copy Summary to Clipboard")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8,
      marginTop: 4
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      setView("import");
    },
    style: _objectSpread(_objectSpread({}, S.secondaryBtn), {}, {
      minWidth: 44,
      minHeight: 44,
      flex: 1
    })
  }, "Import Data"), /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      setView("history");
    },
    style: _objectSpread(_objectSpread({}, S.secondaryBtn), {}, {
      minWidth: 44,
      minHeight: 44,
      flex: 1
    })
  }, "View History")));
}
