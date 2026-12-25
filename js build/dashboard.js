"use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
// =======================================
// DASHBOARD
// =======================================
function Dashboard(_ref) {
  var data = _ref.data,
    db = _ref.db,
    setView = _ref.setView,
    showComp = _ref.showComp,
    toggleComp = _ref.toggleComp,
    openAcute = _ref.openAcute,
    openCallPay = _ref.openCallPay,
    openHistory = _ref.openHistory,
    openBackup = _ref.openBackup,
    openDirectorships = _ref.openDirectorships;
  var entries = data.entries,
    settings = data.settings;
  var instData = data.institutionData || [];
  var now = new Date();
  var hasInst = instData.length > 0;

  // Years with any data - shared derivation with Trends (utils.js), so the
  // two chip rows can never drift.
  var availableYears = useMemo(function () {
    return availableDataYears(data);
  }, [entries, instData, data.acuteMonths, data.payShifts]);

  // "Current" is the year window holding today: Year Start read as a yearly
  // anniversary (utils.js currentYearStartYMD; nothing stored changes).
  var curYS = currentYearStartYMD(settings.yearStart, todayLocal());
  var _useState = useState("current"),
    _useState2 = _slicedToArray(_useState, 2),
    selectedYear = _useState2[0],
    setSelectedYear = _useState2[1];
  // Backup nudge: per-device stamp outside the store (utils.js). Home remounts
  // on every view switch, so a backup saved in More is picked up on return.
  var _useState3 = useState(readBackupStamp),
    _useState4 = _slicedToArray(_useState3, 2),
    backupStamp = _useState4[0],
    setBackupStamp = _useState4[1];
  // An automatic copy can finish, or be held back, while Home is open.
  var _useState5 = useState(autoBackupHeld),
    _useState6 = _slicedToArray(_useState5, 2),
    backupHeld = _useState6[0],
    setBackupHeld = _useState6[1];
  useEffect(function () {
    var again = function again() {
      setBackupStamp(readBackupStamp());
      setBackupHeld(autoBackupHeld());
    };
    window.addEventListener("rvu-auto-backup", again);
    return function () {
      window.removeEventListener("rvu-auto-backup", again);
    };
  }, []);
  // Directorships month-end reminder: dismissed per month, per device, in a
  // key OUTSIDE the store (utils.js readDirReminder / dismissDirReminder).
  var _useState7 = useState(readDirReminder),
    _useState8 = _slicedToArray(_useState7, 2),
    dirHide = _useState8[0],
    setDirHide = _useState8[1];

  // Calculate year boundaries based on selection. LOCAL midnights
  // (localDateYMD): new Date("YYYY-MM-DD") is UTC midnight - the evening
  // before in US time zones - which ran the pace day count one day high
  // every evening. curYS is always a valid key (a cleared or malformed Year
  // Start reads as Jan 1).
  var yearBounds = useMemo(function () {
    if (selectedYear === "current") {
      var ys = localDateYMD(curYS);
      var ye = new Date(ys);
      ye.setFullYear(ye.getFullYear() + 1);
      return {
        start: ys,
        end: ye,
        isCurrent: true,
        label: curYS.slice(0, 4)
      };
    }
    var ys = localDateYMD(selectedYear + "-01-01");
    var ye = localDateYMD(parseInt(selectedYear, 10) + 1 + "-01-01");
    var isCurrent = now >= ys && now < ye;
    return {
      start: ys,
      end: ye,
      isCurrent: isCurrent,
      label: selectedYear
    };
  }, [selectedYear, curYS]);
  var ys = yearBounds.start;
  var isCurrent = yearBounds.isCurrent;
  var effectiveNow = isCurrent ? now : yearBounds.end;

  // Current YTD and its History link stop today. Monthly and statement data retain the full window.
  var ncRange = fiscalYearBoundsYMD(selectedYear === "current" ? curYS : selectedYear + "-01-01");
  var cutoff = isCurrent ? todayLocal() : "";
  var ncThrough = cutoff && ncRange ? {
    start: ncRange.start,
    end: cutoff
  } : ncRange;
  var futureNote = cutoff && typeof futureCaseNote === "function" ? futureCaseNote(entries, ncRange, cutoff) : "";
  var ye = entries.filter(function (e) {
    var d = new Date(e.date + "T12:00:00");
    return d >= ys && d < yearBounds.end && (!cutoff || e.date <= cutoff);
  });
  var trackedRVU = ye.reduce(function (s, e) {
    return s + creditedRVU(e);
  }, 0);
  var yeNC = ncThrough ? entries.filter(function (e) {
    return isNoCredit(e) && e.date >= ncThrough.start && e.date <= ncThrough.end;
  }) : [];
  var yeCredited = ye.filter(function (e) {
    return !isNoCredit(e);
  });
  var ncRVU = yeNC.reduce(function (s, e) {
    return s + noCreditRVU(e);
  }, 0);
  var ncEnc = countEncounters(yeNC);
  var credEnc = countEncounters(yeCredited);

  // Comp YTD comes from proj.ytdComp below (compProjection: this window's
  // Compare months when there are any, else logged wRVU).
  var dp = Math.max(1, localDaysBetween(ys, effectiveNow));

  // Compare months, one row per month (a duplicated month counts once, the
  // last row) - shared by the chart below and the Reconciliation track.
  var instByMonth = {};
  instData.forEach(function (row) {
    if (row && row.month) instByMonth[row.month] = (row.workRVU || 0) + (row.splitRVU || 0);
  });

  // Monthly chart - for current year show last 6 months, for past years show
  // all 12. The chart's OWN months decide its style (chartInst: one of them
  // has a Compare row - on Current these are the last 6 calendar months,
  // which can reach before Year Start), never Compare data from any year.
  // When chartInst, a month with a row shows that total (0 included) and a
  // month without one (the current month, before its statement is entered)
  // shows its logged figure in the Tracked colour over a narrow in-flow bar;
  // otherwise it is the plain tracked chart.
  var months = [];
  var chartMonths = isCurrent ? 6 : 12;
  var chartBase = isCurrent ? now : new Date(parseInt(yearBounds.label), 11, 1);
  for (var i = chartMonths - 1; i >= 0; i--) {
    var md = new Date(chartBase.getFullYear(), chartBase.getMonth() - i, 1);
    var mKey = md.getFullYear() + "-" + String(md.getMonth() + 1).padStart(2, "0");
    var mLabel = md.toLocaleDateString("en-US", {
      month: "short"
    });
    var hasRow = instByMonth[mKey] !== undefined;
    var trackedMonth = entries.filter(function (e) {
      var ed = new Date(e.date + "T12:00:00");
      return ed.getMonth() === md.getMonth() && ed.getFullYear() === md.getFullYear();
    });
    var trackedMRVU = trackedMonth.reduce(function (s, e) {
      return s + creditedRVU(e);
    }, 0);
    var instMRVU = hasRow ? instByMonth[mKey] : 0;
    months.push({
      label: mLabel,
      inst: instMRVU,
      tracked: trackedMRVU,
      hasRow: hasRow,
      primary: hasRow ? instMRVU : trackedMRVU
    });
  }
  var chartInst = months.some(function (m) {
    return m.hasRow;
  });
  var maxM = Math.max.apply(Math, _toConsumableArray(months.map(function (m) {
    return Math.max(m.inst, m.tracked);
  })).concat([1]));

  // Today and this week from tracked entries (current year only). This Week
  // is Sunday through TODAY, as date keys (a case dated later this week
  // counts on its own day, like Today and the call-pay window).
  var ws = new Date(now);
  ws.setDate(now.getDate() - now.getDay());
  ws.setHours(0, 0, 0, 0);
  var wRVU = isCurrent ? entries.filter(function (e) {
    return e.date >= localYMD(ws) && e.date <= localYMD(now);
  }).reduce(function (s, e) {
    return s + creditedRVU(e);
  }, 0) : 0;
  var todayRVU = isCurrent ? entries.filter(function (e) {
    return e.date === localYMD(now);
  }).reduce(function (s, e) {
    return s + creditedRVU(e);
  }, 0) : 0;

  // --- Two independent tracks (never blended) ---
  // Track 1 "Tracked OR": logged entries only. Track 2 "Reconciliation":
  // institution monthly totals read directly from institutionData (Compare).
  // Year window as "YYYY-MM" strings - pure string math, no Date/UTC involved,
  // over instByMonth (above: one row per month, the last). The current
  // window starts from curYS, like ys, cpFrom and ncRange.
  var startYM;
  if (selectedYear === "current") {
    startYM = curYS.slice(0, 7);
  } else {
    startYM = selectedYear + "-01";
  }
  var endYM = parseInt(startYM.slice(0, 4), 10) + 1 + startYM.slice(4);
  var reconKeys = Object.keys(instByMonth).filter(function (k) {
    return k >= startYM && k < endYM;
  }).sort();
  var reconYTD = reconKeys.reduce(function (s, k) {
    return s + instByMonth[k];
  }, 0);
  var reconCount = reconKeys.length;
  var reconGoal = settings.reconGoal || 0;
  var reconPct = reconGoal > 0 ? Math.min(reconYTD / reconGoal * 100, 100) : 0;
  // Both paces and the Compensation card come from ONE rule (utils.js
  // compProjection): Recon pace annualizes from months actually ENTERED, not
  // days elapsed; Tracked OR pace from logged entries ONLY, never institution
  // data. The card projects from the Compare months when there are any (the
  // Reconciliation card's own months and pace), else from the tracked pace;
  // Comp YTD (proj.ytdComp) adds up the same source.
  var proj = compProjection({
    trackedWRVU: trackedRVU,
    trackedDays: dp,
    compareWRVU: reconYTD,
    compareMonths: reconCount,
    annualGoal: settings.annualGoal,
    reconGoal: settings.reconGoal,
    rate: settings.ratePerRVU
  });
  var reconPace = proj.comparePace;
  var orPace = proj.trackedPace;
  var orPct = settings.annualGoal > 0 ? Math.min(trackedRVU / settings.annualGoal * 100, 100) : 0;
  // Statement months include days before a midmonth Year Start.
  // Subtract all credited cases in the matched statement months
  // only. Negative means more OR logged than the institution credited - real
  // information, shown plainly, never clamped.
  var reconKeySet = {};
  reconKeys.forEach(function (k) {
    reconKeySet[k] = true;
  });
  var orSameMonths = entries.reduce(function (s, e) {
    return e && typeof e.date === "string" && reconKeySet[e.date.slice(0, 7)] ? s + creditedRVU(e) : s;
  }, 0);
  var derivedCallClinic = reconYTD - orSameMonths;

  // --- Acute care: my share + derived decomposition (quiet lines, no cards) ---
  // YTD = sum of per-month ROUNDED shares (matches how the group's monthly
  // statements add up on paper; round-of-sum can differ by a cent).
  var acuteMonthsAll = data.acuteMonths || {};
  var acuteMe = data.acuteMe || "";
  var acuteKeys = Object.keys(acuteMonthsAll).filter(function (k) {
    return k >= startYM && k < endYM;
  }).sort();
  // Call pay (dollars) for the selected period - a SEPARATE line, never
  // added to Comp YTD. Same window as the rest of the page: the fiscal year
  // from curYS for "current", the calendar year for a chip;
  // the current period counts only shifts dated today or earlier.
  var cpFrom = selectedYear === "current" ? curYS : selectedYear + "-01-01";
  var cpTo = +cpFrom.slice(0, 4) + 1 + cpFrom.slice(4);
  // Sites are passed so a shift that still needs Day or Night (payShiftNeedsType)
  // is counted in needsType, never guessed into the total.
  var callPay = payTotalInRange(data.payShifts || [], cpFrom, cpTo, isCurrent ? todayLocal() : null, data.paySites);
  // Directorship pay: the same window, its own line - never added to Comp.
  var dirPay = dirTotalInRange(data, cpFrom, cpTo, isCurrent ? todayLocal() : null);
  var dirLine = dirReminderLine(data, todayLocal(), dirHide);
  var myAcuteYTD = 0;
  var myAcuteCount = 0;
  acuteKeys.forEach(function (k) {
    var sp = computeAcuteSplit(acuteMonthsAll[k]);
    if (sp.empty || !acuteMe) return;
    myAcuteYTD += round2(((acuteMonthsAll[k].shifts || {})[acuteMe] || 0) * sp.valuePerUnit);
    myAcuteCount++;
  });
  myAcuteYTD = round2(myAcuteYTD);
  // Decompose derived call+clinic over the recon-AND-acute overlapping months only.
  var overlapKeys = reconKeys.filter(function (k) {
    return acuteKeys.indexOf(k) !== -1;
  });
  var overlapKeySet = {};
  overlapKeys.forEach(function (k) {
    overlapKeySet[k] = true;
  });
  var overlapRecon = overlapKeys.reduce(function (s, k) {
    return s + instByMonth[k];
  }, 0);
  var overlapOR = entries.reduce(function (s, e) {
    return e && typeof e.date === "string" && overlapKeySet[e.date.slice(0, 7)] ? s + creditedRVU(e) : s;
  }, 0);
  var overlapMyAcute = 0;
  overlapKeys.forEach(function (k) {
    var sp = computeAcuteSplit(acuteMonthsAll[k]);
    if (sp.empty || !acuteMe) return;
    overlapMyAcute += round2(((acuteMonthsAll[k].shifts || {})[acuteMe] || 0) * sp.valuePerUnit);
  });
  var clinicOther = overlapRecon - overlapOR - overlapMyAcute;

  // Prior Year (Institution) card: the WHOLE prior year of institution rows.
  // (vs. Prior Year below compares the same span instead - see yoy.)
  var prevYearRVU = useMemo(function () {
    var priorYM = Number(startYM.slice(0, 4)) - 1 + startYM.slice(4);
    var prevInst = instData.filter(function (d) {
      return d && d.month >= priorYM && d.month < startYM;
    });
    var prevInstTotal = prevInst.reduce(function (s, d) {
      return s + (d.workRVU || 0) + (d.splitRVU || 0);
    }, 0);
    var prevInstWork = prevInst.reduce(function (s, d) {
      return s + (d.workRVU || 0);
    }, 0);
    var prevInstSplit = prevInst.reduce(function (s, d) {
      return s + (d.splitRVU || 0);
    }, 0);
    return {
      instTotal: prevInstTotal,
      instWork: prevInstWork,
      instSplit: prevInstSplit,
      monthCount: prevInst.length
    };
  }, [instData, startYM]);

  // vs. Prior Year: the SAME span on both sides (utils.js yoyTotals over
  // priorSpanYMD, string date keys only). This window's Compare months that
  // ALSO have the month a year earlier (a month missing on either side drops
  // out of both); when there are none - no Compare month here, or none with
  // last year's month - logged cases (creditedRVU) over the year window cut
  // at today vs the same span a year earlier (a past-year chip, or a year
  // already over, compares whole years). The label names the source; the
  // tracks never blend.
  var yoySpan = priorSpanYMD(cpFrom, todayLocal());
  var yoy = yoyTotals(reconKeys, instByMonth, entries, yoySpan);
  var yoyLabel = yoy.source === "compare" ? "Compare - same " + yoy.months + " month" + (yoy.months === 1 ? "" : "s") + ", prior year" : "Tracked OR - " + (yoySpan && yoySpan.toDate ? "same period last year (to " + fmtShort(yoySpan.cur.end) + ")" : "prior full year");

  // Compensation card figures come from proj (compProjection) above.
  var prevYearComp = prevYearRVU.instTotal * settings.ratePerRVU;
  var backupDue = backupNudgeDue(backupStamp, todayLocal(), entries.length + (data.payShifts || []).length + dirEntriesOf(data).length);
  var homeLink = {
    background: "none",
    border: "none",
    padding: 0,
    cursor: "pointer",
    fontFamily: "inherit",
    fontSize: 12,
    textAlign: "left",
    color: "var(--text-muted)",
    minHeight: 44,
    minWidth: 44
  };
  var yearRow = {
    display: "grid",
    width: "100%",
    gridTemplateColumns: "minmax(0, 1fr) 41% 12px",
    columnGap: 4,
    alignItems: "center",
    fontSize: 12,
    color: "var(--text-muted)",
    padding: "5px 0",
    boxSizing: "border-box",
    overflowWrap: "anywhere"
  };
  var yearLink = _objectSpread(_objectSpread({}, homeLink), yearRow);
  var yearValue = {
    fontFamily: "JetBrains Mono",
    fontWeight: 600,
    textAlign: "right"
  };
  var yearDetail = {
    gridColumn: "1 / -1",
    lineHeight: 1.6
  };
  var disclosure = /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      textAlign: "right",
      color: "var(--text-muted)",
      fontSize: 16
    }
  }, "\u203A");
  return /*#__PURE__*/React.createElement("div", {
    className: "rvu-readable",
    style: S.page
  }, /*#__PURE__*/React.createElement("div", {
    style: S.header
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "flex-start"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h1", {
    style: S.title
  }, "RVU Tracker"), /*#__PURE__*/React.createElement("p", {
    style: S.subtitle
  }, now.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric"
  }))), /*#__PURE__*/React.createElement(CompEye, {
    showComp: showComp,
    toggleComp: toggleComp,
    style: {
      marginTop: 4
    }
  }))), availableYears.some(function (y) {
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
        overflowX: "visible"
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
  }(), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: 8,
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: _objectSpread(_objectSpread({}, S.card), {}, {
      flex: "1 1 150px",
      marginBottom: 0
    })
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: "var(--accent-sky-soft)",
      textTransform: "uppercase",
      letterSpacing: 0.8,
      fontWeight: 700
    }
  }, "Tracked OR wRVUs"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 26,
      fontFamily: "JetBrains Mono",
      fontWeight: 700,
      color: "var(--text-bright)",
      marginTop: 6
    }
  }, trackedRVU.toFixed(1)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: "var(--text-muted)",
      marginTop: 2
    }
  }, settings.annualGoal > 0 ? "of " + settings.annualGoal.toLocaleString() + " goal" : "no goal set"), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 6,
      borderRadius: 3,
      background: "var(--bg-track)",
      marginTop: 8,
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: orPct + "%",
      height: "100%",
      borderRadius: 3,
      background: "linear-gradient(90deg, var(--bar-primary), var(--bar-primary-end))",
      transition: "width 0.5s"
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      marginTop: 6,
      minHeight: 13
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 10,
      fontFamily: "JetBrains Mono",
      color: "var(--text-dim)"
    }
  }, settings.annualGoal > 0 ? orPct.toFixed(0) + "%" : ""), isCurrent && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 10,
      fontFamily: "JetBrains Mono",
      color: settings.annualGoal > 0 ? orPace >= settings.annualGoal ? "var(--accent-green-soft)" : "var(--accent-amber-soft)" : "var(--text-dim)"
    }
  }, "pace ", orPace.toFixed(0), "/yr")), futureNote && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: "var(--text-muted)",
      marginTop: 8
    }
  }, futureNote)), reconInUse(data) && /*#__PURE__*/React.createElement("div", {
    style: _objectSpread(_objectSpread({}, S.card), {}, {
      flex: "1 1 150px",
      marginBottom: 0
    })
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: "var(--accent-green-soft)",
      textTransform: "uppercase",
      letterSpacing: 0.8,
      fontWeight: 700
    }
  }, "Reconciliation"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 26,
      fontFamily: "JetBrains Mono",
      fontWeight: 700,
      color: "var(--text-bright)",
      marginTop: 6
    }
  }, reconYTD.toFixed(1)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: "var(--text-muted)",
      marginTop: 2
    }
  }, reconGoal > 0 ? "of " + reconGoal.toLocaleString() + " goal" : "no goal set"), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 6,
      borderRadius: 3,
      background: "var(--bg-track)",
      marginTop: 8,
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: reconPct + "%",
      height: "100%",
      borderRadius: 3,
      background: "linear-gradient(90deg, var(--bar-recon), var(--bar-recon-end))",
      transition: "width 0.5s"
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      marginTop: 6,
      minHeight: 13
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 10,
      fontFamily: "JetBrains Mono",
      color: "var(--text-dim)"
    }
  }, reconGoal > 0 && reconCount > 0 ? reconPct.toFixed(0) + "%" : ""), reconCount > 0 ? isCurrent && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 10,
      fontFamily: "JetBrains Mono",
      color: reconGoal > 0 ? reconPace >= reconGoal ? "var(--accent-green-soft)" : "var(--accent-amber-soft)" : "var(--text-dim)"
    }
  }, "pace ", reconPace.toFixed(0), "/yr") : /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      setView("compare");
    },
    style: _objectSpread(_objectSpread({}, homeLink), {}, {
      color: "var(--text-faint)"
    })
  }, "add months in Compare \u203A")))), (yeNC.length > 0 || reconCount > 0 || myAcuteCount > 0 || callPay.shifts > 0 || callPay.needsType > 0 || dirList(data).length > 0 && dirPay.entries > 0) && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "0 4px",
      marginTop: -6,
      marginBottom: 12
    }
  }, yeNC.length > 0 && /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      if (openHistory) openHistory(ncThrough);
    },
    style: yearLink
  }, /*#__PURE__*/React.createElement("span", null, "Logged, no credit (" + (isCurrent ? "YTD" : yearBounds.label) + "): "), /*#__PURE__*/React.createElement("span", {
    style: _objectSpread(_objectSpread({}, yearValue), {}, {
      color: "var(--text-primary)"
    })
  }, ncRVU.toFixed(1), " wRVU"), disclosure, /*#__PURE__*/React.createElement("span", {
    style: yearDetail
  }, "across " + ncEnc + " encounter" + (ncEnc === 1 ? "" : "s"))), (callPay.shifts > 0 || callPay.needsType > 0) && /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      if (openCallPay) openCallPay("dashboard");
    },
    style: yearLink
  }, /*#__PURE__*/React.createElement("span", null, "Call pay (" + (isCurrent ? "YTD" : yearBounds.label) + "): "), callPay.shifts > 0 ? /*#__PURE__*/React.createElement("span", {
    style: _objectSpread(_objectSpread({}, yearValue), {}, {
      color: "var(--accent-green)"
    })
  }, fmtDollar(callPay.total, showComp)) : /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--accent-amber)",
      textAlign: "right"
    }
  }, "nothing counted yet"), disclosure, callPay.shifts > 0 && /*#__PURE__*/React.createElement("span", {
    style: yearDetail
  }, "across " + callPay.shifts + " shift" + (callPay.shifts === 1 ? "" : "s")), callPay.split.length > 0 && /*#__PURE__*/React.createElement("span", {
    style: _objectSpread(_objectSpread({}, yearDetail), {}, {
      paddingLeft: 10,
      color: "var(--text-faint)",
      lineHeight: 1.6
    })
  }, callPay.split.map(function (b, i) {
    return /*#__PURE__*/React.createElement("span", {
      key: b.key || "other",
      style: {
        display: "inline-block",
        maxWidth: "100%"
      }
    }, (i ? " \xB7 " : "") + b.label + " " + b.shifts + " ", /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: "JetBrains Mono"
      }
    }, fmtDollar(b.total, showComp)));
  })), callPay.split.filter(function (b) {
    return b.ciShifts > 0;
  }).map(function (b) {
    return /*#__PURE__*/React.createElement("span", {
      key: "in-" + (b.key || "other"),
      style: _objectSpread(_objectSpread({}, yearDetail), {}, {
        paddingLeft: 10,
        color: "var(--text-faint)",
        lineHeight: 1.6
      })
    }, b.label + "s: " + payBucketInLine(b));
  }), callPay.needsType > 0 && /*#__PURE__*/React.createElement("span", {
    style: _objectSpread(_objectSpread({}, yearDetail), {}, {
      paddingLeft: 10,
      color: "var(--accent-amber)",
      lineHeight: 1.6
    })
  }, callPay.needsType + " shift" + (callPay.needsType === 1 ? " needs" : "s need") + " a type - not in the total")), dirList(data).length > 0 && dirPay.entries > 0 && /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      if (openDirectorships) openDirectorships("dashboard");
    },
    style: yearLink
  }, /*#__PURE__*/React.createElement("span", null, "Directorships (" + (isCurrent ? "YTD" : yearBounds.label) + "): "), /*#__PURE__*/React.createElement("span", {
    style: _objectSpread(_objectSpread({}, yearValue), {}, {
      color: "var(--accent-green)"
    })
  }, dirMoneyShown(dirPay.total, showComp)), disclosure), reconCount > 0 && /*#__PURE__*/React.createElement("div", {
    style: yearRow
  }, /*#__PURE__*/React.createElement("span", null, "Call + clinic (derived): "), /*#__PURE__*/React.createElement("span", {
    style: _objectSpread(_objectSpread({}, yearValue), {}, {
      color: derivedCallClinic >= 0 ? "var(--text-primary)" : "var(--accent-amber)"
    })
  }, (derivedCallClinic >= 0 ? "+" : "") + derivedCallClinic.toFixed(1)), /*#__PURE__*/React.createElement("span", {
    style: yearDetail
  }, "across ", reconCount, " entered month", reconCount === 1 ? "" : "s")), myAcuteCount > 0 && /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      if (openAcute) openAcute("dashboard");
    },
    style: yearLink
  }, /*#__PURE__*/React.createElement("span", null, "My acute share (" + (isCurrent ? "YTD" : yearBounds.label) + "): "), /*#__PURE__*/React.createElement("span", {
    style: _objectSpread(_objectSpread({}, yearValue), {}, {
      color: "var(--accent-green-soft)"
    })
  }, myAcuteYTD.toFixed(2)), disclosure, /*#__PURE__*/React.createElement("span", {
    style: yearDetail
  }, "across ", myAcuteCount, " entered month", myAcuteCount === 1 ? "" : "s")), myAcuteCount > 0 && reconCount > 0 && overlapKeys.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: yearRow
  }, /*#__PURE__*/React.createElement("span", null, "Clinic + other (derived): "), /*#__PURE__*/React.createElement("span", {
    style: _objectSpread(_objectSpread({}, yearValue), {}, {
      color: clinicOther >= 0 ? "var(--text-primary)" : "var(--accent-amber)"
    })
  }, (clinicOther >= 0 ? "+" : "") + clinicOther.toFixed(1)), /*#__PURE__*/React.createElement("span", {
    style: yearDetail
  }, "across ", overlapKeys.length, " overlapping month", overlapKeys.length === 1 ? "" : "s"))), backupHeld && /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      if (openBackup) openBackup();
    },
    style: _objectSpread(_objectSpread({}, homeLink), {}, {
      width: "100%",
      padding: "0 4px",
      marginTop: -6,
      marginBottom: 12,
      color: "var(--global-90)",
      display: "flex",
      alignItems: "center"
    })
  }, /*#__PURE__*/React.createElement("span", null, "Automatic backup is paused: this phone holds far fewer items than the last copy"), /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: 6,
      fontSize: 13,
      lineHeight: 1
    }
  }, "\u203A")), backupDue && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "0 4px",
      marginTop: -6,
      marginBottom: 12,
      display: "flex",
      alignItems: "center",
      gap: 4
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      if (openBackup) openBackup();
    },
    style: _objectSpread(_objectSpread({}, homeLink), {}, {
      flex: 1,
      color: "var(--global-90)",
      cursor: "pointer",
      display: "flex",
      alignItems: "center"
    })
  }, /*#__PURE__*/React.createElement("span", null, backupStamp.date ? "Last backup " + fmt(backupStamp.date) + " - save a new backup file" : "No backup recorded on this phone yet - save a backup file"), /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: 6,
      fontSize: 13,
      lineHeight: 1
    }
  }, "\u203A")), /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      setBackupStamp(snoozeBackupNudge(todayLocal()));
    },
    "aria-label": "Remind me in a week",
    style: {
      background: "none",
      border: "none",
      color: "var(--text-faint)",
      fontSize: 13,
      cursor: "pointer",
      minWidth: 44,
      minHeight: 44,
      maxWidth: 98,
      padding: 0
    }
  }, "Remind me in a week")), dirLine && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "0 4px",
      marginTop: -6,
      marginBottom: 12,
      display: "flex",
      alignItems: "center",
      gap: 4
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      if (openDirectorships) openDirectorships("dashboard", dirLine.ym);
    },
    style: _objectSpread(_objectSpread({}, homeLink), {}, {
      flex: 1,
      color: dirLine.late ? "var(--global-90)" : "var(--text-muted)",
      cursor: "pointer",
      display: "flex",
      alignItems: "center"
    })
  }, /*#__PURE__*/React.createElement("span", null, dirLine.text), /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: 6,
      fontSize: 13,
      lineHeight: 1
    }
  }, "\u203A")), /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      setDirHide(dismissDirReminder(dirLine.ym));
    },
    "aria-label": "Hide for " + dirMonthLabel(dirLine.ym).split(" ")[0],
    style: {
      background: "none",
      border: "none",
      color: "var(--text-faint)",
      fontSize: 13,
      cursor: "pointer",
      minWidth: 44,
      minHeight: 44,
      padding: 0
    }
  }, "\u2715")), /*#__PURE__*/React.createElement("div", {
    style: S.statsRow
  }, isCurrent ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: S.statCard
  }, /*#__PURE__*/React.createElement("div", {
    style: S.statValue
  }, todayRVU.toFixed(1)), /*#__PURE__*/React.createElement("div", {
    style: S.statLabel
  }, "Today")), /*#__PURE__*/React.createElement("div", {
    style: S.statCard
  }, /*#__PURE__*/React.createElement("div", {
    style: S.statValue
  }, wRVU.toFixed(1)), /*#__PURE__*/React.createElement("div", {
    style: S.statLabel
  }, "This Week"))) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: S.statCard
  }, /*#__PURE__*/React.createElement("div", {
    style: S.statValue
  }, credEnc), /*#__PURE__*/React.createElement("div", {
    style: S.statLabel
  }, "Encounters")), /*#__PURE__*/React.createElement("div", {
    style: S.statCard
  }, /*#__PURE__*/React.createElement("div", {
    style: S.statValue
  }, credEnc > 0 ? (trackedRVU / credEnc).toFixed(1) : "0"), /*#__PURE__*/React.createElement("div", {
    style: S.statLabel
  }, "Avg/Enc"))), /*#__PURE__*/React.createElement("div", {
    style: S.statCard
  }, /*#__PURE__*/React.createElement("div", {
    style: _objectSpread(_objectSpread({}, S.statValue), {}, {
      color: "var(--accent-green)"
    })
  }, fmtDollar(proj.ytdComp, showComp)), /*#__PURE__*/React.createElement("div", {
    style: S.statLabel
  }, isCurrent ? "Comp YTD" : "Comp " + yearBounds.label))), Math.round(yoy.prev) > 0 && /*#__PURE__*/React.createElement("div", {
    style: _objectSpread(_objectSpread({}, S.card), {}, {
      border: "1px solid rgba(var(--edge-call-rgb),0.2)",
      background: "var(--wash-call-trace)"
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
      color: "var(--accent-violet)",
      textTransform: "uppercase",
      letterSpacing: 0.8,
      fontWeight: 600
    }
  }, "vs. Prior Year"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: "var(--text-dim)",
      marginTop: 2
    }
  }, yoyLabel, ": ", yoy.prev.toFixed(0), " wRVUs")), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "right"
    }
  }, function () {
    var yoyDiff = yoy.cur - yoy.prev;
    var yoyPct = yoyDiff / yoy.prev * 100;
    return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 18,
        fontFamily: "JetBrains Mono",
        color: yoyDiff >= 0 ? "var(--accent-green)" : "var(--accent-amber)",
        fontWeight: 700
      }
    }, yoyDiff >= 0 ? "+" : "", yoyDiff.toFixed(0)), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 10,
        fontFamily: "JetBrains Mono",
        color: "var(--text-dim)"
      }
    }, yoyDiff >= 0 ? "+" : "", yoyPct.toFixed(1), "%"));
  }()))), hasInst && prevYearRVU.instTotal > 0 && /*#__PURE__*/React.createElement("div", {
    style: _objectSpread(_objectSpread({}, S.card), {}, {
      border: "1px solid rgba(var(--edge-neutral-rgb),0.25)"
    })
  }, /*#__PURE__*/React.createElement("div", {
    style: S.cardLabel
  }, "Prior Year (Institution)"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 24,
      fontFamily: "JetBrains Mono",
      color: "var(--text-primary)",
      fontWeight: 700
    }
  }, prevYearRVU.instTotal.toFixed(0)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: "var(--text-dim)",
      marginTop: 1
    }
  }, "wRVUs total"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: "var(--text-dim)",
      marginTop: 1
    }
  }, "W: ", prevYearRVU.instWork.toFixed(0), " | C: ", prevYearRVU.instSplit.toFixed(0))), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "right"
    }
  }, settings.ratePerRVU > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 18,
      fontFamily: "JetBrains Mono",
      color: "var(--accent-green)",
      fontWeight: 600
    }
  }, fmtDollar(prevYearComp, showComp)), settings.ratePerRVU > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: "var(--text-dim)"
    }
  }, "prior year comp"), prevYearRVU.monthCount > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: "var(--text-faint)",
      marginTop: 2
    }
  }, prevYearRVU.monthCount, " months | avg ", (prevYearRVU.instTotal / prevYearRVU.monthCount).toFixed(0), "/mo")))), proj.show && /*#__PURE__*/React.createElement("div", {
    style: _objectSpread(_objectSpread({}, S.card), {}, {
      border: "1px solid rgba(var(--edge-success-rgb),0.2)",
      background: "var(--wash-success-trace)"
    })
  }, /*#__PURE__*/React.createElement("div", {
    style: S.cardLabel
  }, "Compensation"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 12,
      marginTop: 10
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: "var(--text-dim)",
      textTransform: "uppercase",
      letterSpacing: 0.5
    }
  }, proj.goalTile), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 18,
      fontFamily: "JetBrains Mono",
      color: "var(--text-primary)",
      fontWeight: 600
    }
  }, fmtDollar(proj.goalComp, showComp)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: "var(--text-faint)"
    }
  }, proj.goalWRVU.toLocaleString(), " wRVUs")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: proj.onPace ? "var(--accent-green)" : "var(--accent-amber)",
      textTransform: "uppercase",
      letterSpacing: 0.5,
      fontWeight: 600
    }
  }, "Projected"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 18,
      fontFamily: "JetBrains Mono",
      color: proj.onPace ? "var(--accent-green)" : "var(--accent-amber)",
      fontWeight: 600
    }
  }, fmtDollar(proj.comp, showComp)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: "var(--text-faint)"
    }
  }, proj.wrvu.toFixed(0), " wRVUs"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 9,
      color: "var(--text-dim)"
    }
  }, proj.sourceLabel))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 10,
      padding: "6px 10px",
      borderRadius: 8,
      background: proj.onPace ? "var(--wash-success-base)" : "var(--wash-warning-base)",
      display: "flex",
      flexWrap: "wrap",
      gap: 4,
      justifyContent: "space-between",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      color: proj.onPace ? "var(--accent-green)" : "var(--accent-amber)",
      fontWeight: 600
    }
  }, (showComp ? (proj.onPace ? "+" : "") + proj.diff.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }) : "$\u2022\u2022\u2022\u2022\u2022") + " vs " + proj.goalName), /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: "auto",
      fontSize: 10,
      color: "var(--text-dim)"
    }
  }, showComp ? "$" + settings.ratePerRVU + "/wRVU" : ""))), /*#__PURE__*/React.createElement("div", {
    style: S.card
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: S.cardLabel
  }, isCurrent ? "Monthly wRVUs" : yearBounds.label + " Monthly wRVUs"), chartInst && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 3,
      fontSize: 9,
      color: "var(--accent-violet)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-block",
      width: 8,
      height: 8,
      borderRadius: 2,
      background: "var(--plot-institution)"
    }
  }), "Inst (Compare)"), /*#__PURE__*/React.createElement("span", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 3,
      fontSize: 9,
      color: "var(--accent-sky)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-block",
      width: 8,
      height: 3,
      borderRadius: 1,
      background: "var(--bar-tracked)"
    }
  }), "Tracked"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "flex-end",
      gap: 8,
      height: 110,
      marginTop: 12
    }
  }, months.map(function (m, i) {
    var instH = maxM > 0 ? m.inst / maxM * 80 : 0;
    var trackH = maxM > 0 ? m.tracked / maxM * 80 : 0;
    var isLast = i === months.length - 1 && isCurrent;
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        flex: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 3
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 10,
        fontFamily: "JetBrains Mono",
        color: chartInst && !m.hasRow ? "var(--global-10)" : "var(--text-secondary)",
        fontWeight: 500
      }
    }, chartInst && m.hasRow || m.primary > 0 ? m.primary.toFixed(0) : ""), /*#__PURE__*/React.createElement("div", {
      style: {
        width: "100%",
        position: "relative"
      }
    }, chartInst && m.hasRow && /*#__PURE__*/React.createElement("div", {
      style: {
        width: "100%",
        height: Math.max(instH > 0 ? instH : 0, instH > 0 ? 4 : 0),
        background: isLast ? "linear-gradient(to top, var(--bar-institution), var(--bar-institution-end))" : "linear-gradient(to top, var(--bar-rest-from), var(--bar-rest-to))",
        borderRadius: 4,
        transition: "height 0.3s"
      }
    }), chartInst && m.hasRow && m.inst > 0 && m.tracked > 0 && /*#__PURE__*/React.createElement("div", {
      style: {
        position: "absolute",
        bottom: 0,
        left: "25%",
        width: "50%",
        height: Math.max(4, trackH),
        background: "var(--bar-tracked)",
        borderRadius: 2,
        opacity: "var(--bar-tracked-opacity)"
      }
    }), chartInst && !(m.hasRow && m.inst > 0) && m.tracked > 0 && /*#__PURE__*/React.createElement("div", {
      style: {
        width: "50%",
        margin: "0 auto",
        height: Math.max(4, trackH),
        background: "var(--bar-tracked)",
        borderRadius: 2,
        opacity: "var(--bar-tracked-opacity)"
      }
    }), !chartInst && /*#__PURE__*/React.createElement("div", {
      style: {
        width: "100%",
        height: Math.max(4, trackH > 0 ? trackH : 0),
        background: isLast ? "linear-gradient(to top, var(--bar-primary), var(--bar-primary-end))" : "linear-gradient(to top, var(--bar-rest-from), var(--bar-rest-to))",
        borderRadius: 4
      }
    })), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 10,
        color: "var(--text-muted)"
      }
    }, m.label));
  }))), entries.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: S.card
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: S.cardLabel
  }, "Recent Procedures"), /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      return setView("history");
    },
    style: _objectSpread(_objectSpread({}, S.linkBtn), {}, {
      minWidth: 44,
      minHeight: 44
    })
  }, "View All ", disclosure)), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 8
    }
  }, entries.slice(-3).reverse().map(function (e, i) {
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      style: S.recentItem
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: S.recentCode
    }, e.cptCode, isNoCredit(e) && /*#__PURE__*/React.createElement("span", {
      style: _objectSpread(_objectSpread({}, S.ncTag), {}, {
        marginLeft: 6
      })
    }, "no credit")), /*#__PURE__*/React.createElement("div", {
      style: S.recentDesc
    }, e.description)), /*#__PURE__*/React.createElement("div", {
      style: {
        textAlign: "right"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: isNoCredit(e) ? _objectSpread(_objectSpread({}, S.recentRVU), {}, {
        color: "var(--text-dim)"
      }) : S.recentRVU
    }, e.adjustedRVU.toFixed(2)), /*#__PURE__*/React.createElement("div", {
      style: S.recentDate
    }, fmtShort(e.date))));
  }))), !hasInst && /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      setView("compare");
    },
    style: _objectSpread(_objectSpread({}, S.card), {}, {
      width: "100%",
      textAlign: "left",
      fontFamily: "inherit",
      border: "1px solid rgba(var(--edge-call-rgb),0.2)",
      background: "var(--wash-call-faint)",
      cursor: "pointer",
      minHeight: 44
    })
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 18,
      color: "var(--accent-violet)"
    }
  }, "\u2194"), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "block",
      fontSize: 12,
      fontWeight: 600,
      color: "var(--accent-violet)"
    }
  }, "Add Institution Data"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      color: "var(--text-muted)"
    }
  }, "Open Compare to add your institution's monthly RVU figures for a month-by-month comparison")), /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--accent-violet)",
      fontSize: 16,
      lineHeight: 1
    }
  }, "\u203A"))), /*#__PURE__*/React.createElement("div", {
    style: _objectSpread(_objectSpread({}, S.card), {}, {
      background: "var(--bg-inset)",
      border: "1px solid var(--border-subtle)",
      padding: "10px 16px"
    })
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      color: "var(--text-faint)"
    }
  }, "Data: Tracked", reconCount > 0 || chartInst ? " | Compare" : "", " | CMS ", DATA_YEAR), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 10,
      color: "var(--text-faint)",
      fontFamily: "JetBrains Mono"
    }
  }, DATA_VERSION))), /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      return setView("log");
    },
    style: S.fabBtn
  }, "+ Log Procedure"));
}
