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
// ACUTE CARE HISTORY (read-only)
// =======================================
// Full-history table of the monthly acute-care pool split. Pure presentation:
// every number comes from computeAcuteSplit + round2 (utils.js) - this file
// does no math of its own beyond summing the totals row. YTD share = sum of
// per-month ROUNDED shares (matches the group's paper table, not round-of-sum).
// Nav-less view: opened from the Dashboard acute line or Settings; onBack
// returns to whichever view opened it.
function AcuteHistory(_ref) {
  var data = _ref.data,
    onBack = _ref.onBack;
  var acuteMonths = data.acuteMonths || {};
  var roster = data.acuteRoster || [];
  var me = data.acuteMe || "";
  var MN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var DASH = "\u2014";

  // Years with at least one entered month, newest first.
  var years = useMemo(function () {
    var ySet = {};
    Object.keys(acuteMonths).forEach(function (mk) {
      ySet[mk.slice(0, 4)] = true;
    });
    return Object.keys(ySet).sort().reverse();
  }, [data.acuteMonths]);
  var _useState = useState(years.length ? years[0] : ""),
    _useState2 = _slicedToArray(_useState, 2),
    year = _useState2[0],
    setYear = _useState2[1];
  var tableBox = useRef(null);
  var _useState3 = useState(false),
    _useState4 = _slicedToArray(_useState3, 2),
    overflow = _useState4[0],
    setOverflow = _useState4[1];
  React.useLayoutEffect(function () {
    var box = tableBox.current;
    if (!box) return;
    function measure() {
      setOverflow(box.scrollWidth > box.clientWidth);
    }
    measure();
    var observer = typeof ResizeObserver === "function" ? new ResizeObserver(measure) : null;
    if (observer) {
      observer.observe(box);
      observer.observe(box.firstElementChild);
    } else window.addEventListener("resize", measure);
    return function () {
      if (observer) observer.disconnect();else window.removeEventListener("resize", measure);
    };
  }, [year, data.acuteMonths, data.acuteRoster, me]);
  if (!years.length) return /*#__PURE__*/React.createElement("div", {
    className: "rvu-readable",
    style: S.page
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12,
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onBack,
    style: S.backBtn
  }, "Back"), /*#__PURE__*/React.createElement("h1", {
    style: _objectSpread(_objectSpread({}, S.title), {}, {
      marginBottom: 0
    })
  }, "Acute Care History")), /*#__PURE__*/React.createElement("div", {
    style: _objectSpread(_objectSpread({}, S.card), {}, {
      textAlign: "center",
      padding: "32px 16px"
    })
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: "var(--text-muted)"
    }
  }, "No acute-care months entered yet."), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: "var(--text-faint)",
      marginTop: 6
    }
  }, "Enter pool + shifts in Settings under Monthly Acute Care.")));
  var yr = years.indexOf(year) !== -1 ? year : years[0];

  // Columns: roster order first, then any names that appear only in this
  // year's months (removed partners keep their history honest).
  var names = roster.slice();
  var mks = [];
  for (var mi = 1; mi <= 12; mi++) mks.push(yr + "-" + (mi < 10 ? "0" + mi : String(mi)));
  mks.forEach(function (mk) {
    var m = acuteMonths[mk];
    if (m && m.shifts) Object.keys(m.shifts).forEach(function (nm) {
      if (names.indexOf(nm) === -1) names.push(nm);
    });
  });

  // Precompute each entered month's split once; accumulate the totals row.
  var rows = mks.map(function (mk, i) {
    var m = acuteMonths[mk];
    return {
      mk: mk,
      label: MN[i],
      m: m,
      sp: m ? computeAcuteSplit(m) : null
    };
  });
  // A partner entered with 0 shifts (real case in the official table) shows
  // 0 / 0.00; a partner absent from the month entirely shows a dash.
  var inMonth = function inMonth(m, nm) {
    return !!(m && m.shifts && Object.prototype.hasOwnProperty.call(m.shifts, nm));
  };
  var tot = {
    pool: 0,
    units: 0,
    shifts: {},
    shares: {},
    present: {},
    count: 0
  };
  names.forEach(function (nm) {
    tot.shifts[nm] = 0;
    tot.shares[nm] = 0;
  });
  rows.forEach(function (r) {
    if (!r.sp) return;
    tot.count++;
    tot.pool += r.sp.pool;
    tot.units += r.sp.units;
    names.forEach(function (nm) {
      if (!inMonth(r.m, nm)) return;
      tot.present[nm] = true;
      tot.shifts[nm] += r.m.shifts[nm] || 0;
      tot.shares[nm] += round2(r.sp.shares[nm] || 0);
    });
  });
  var fmtUnits = function fmtUnits(u) {
    return u % 1 === 0 ? String(u) : round2(u).toFixed(2);
  };
  var thBase = {
    padding: "6px 5px",
    fontSize: 11,
    color: "var(--text-dim)",
    textTransform: "uppercase",
    letterSpacing: 0.5,
    fontWeight: 700,
    whiteSpace: "nowrap",
    textAlign: "right",
    borderBottom: "1px solid var(--border-default)",
    background: "var(--bg-card)"
  };
  var tdBase = {
    padding: "6px 5px",
    fontSize: 12,
    fontFamily: "JetBrains Mono",
    color: "var(--text-primary)",
    whiteSpace: "nowrap",
    textAlign: "right",
    borderBottom: "1px solid var(--border-subtle)"
  };
  var second = {
    display: "block",
    marginTop: 3,
    color: "var(--text-muted)",
    fontWeight: 400
  };
  var totalCell = _objectSpread(_objectSpread({}, tdBase), {}, {
    fontWeight: 700,
    color: "var(--text-bright)",
    borderBottom: "none",
    borderTop: "1px solid var(--border-default)"
  });
  var stickyCol = {
    position: "sticky",
    left: 0,
    zIndex: 1,
    background: "var(--bg-card)",
    textAlign: "left",
    borderRight: "1px solid var(--border-default)"
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "rvu-readable",
    style: S.page
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12,
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onBack,
    style: S.backBtn
  }, "Back"), /*#__PURE__*/React.createElement("h1", {
    style: _objectSpread(_objectSpread({}, S.title), {}, {
      marginBottom: 0
    })
  }, "Acute Care History")), /*#__PURE__*/React.createElement("p", {
    style: _objectSpread(_objectSpread({}, S.subtitle), {}, {
      marginTop: -8
    })
  }, "Read-only. Enter months in Settings under Monthly Acute Care."), years.length > 1 && /*#__PURE__*/React.createElement("div", {
    style: S.catRow
  }, years.map(function (y) {
    return /*#__PURE__*/React.createElement("button", {
      key: y,
      onClick: function onClick() {
        setYear(y);
      },
      style: y === yr ? S.catBtnActive : S.catBtn
    }, y);
  })), overflow && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: "var(--text-muted)",
      marginBottom: 6
    }
  }, "Scroll sideways to see all partners."), /*#__PURE__*/React.createElement("div", {
    ref: tableBox,
    role: "region",
    "aria-label": "Monthly acute care split for " + yr,
    tabIndex: overflow ? 0 : -1,
    style: {
      overflowX: "auto",
      WebkitOverflowScrolling: "touch",
      background: "var(--bg-card)",
      border: "1px solid var(--border-default)",
      borderRadius: 12
    }
  }, /*#__PURE__*/React.createElement("table", {
    style: {
      borderCollapse: "separate",
      borderSpacing: 0,
      width: "100%"
    }
  }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("th", {
    scope: "col",
    style: _objectSpread(_objectSpread(_objectSpread({}, thBase), stickyCol), {}, {
      zIndex: 2
    })
  }, "Month"), /*#__PURE__*/React.createElement("th", {
    scope: "col",
    style: thBase
  }, "Pool", /*#__PURE__*/React.createElement("span", {
    style: second
  }, "Units")), /*#__PURE__*/React.createElement("th", {
    scope: "col",
    style: thBase
  }, "Value", /*#__PURE__*/React.createElement("br", null), "/ unit"), names.map(function (nm) {
    return /*#__PURE__*/React.createElement("th", {
      key: nm,
      scope: "col",
      style: _objectSpread(_objectSpread({}, thBase), {}, {
        color: nm === me ? "var(--accent-green-soft)" : "var(--text-muted)",
        borderLeft: "1px solid var(--border-subtle)"
      })
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        display: "block",
        whiteSpace: "normal",
        overflowWrap: "anywhere",
        maxWidth: 120,
        textTransform: "none"
      }
    }, nm, nm === me ? " (me)" : ""), /*#__PURE__*/React.createElement("span", {
      style: second
    }, "Share", /*#__PURE__*/React.createElement("br", null), "Shifts"));
  }))), /*#__PURE__*/React.createElement("tbody", null, rows.map(function (r) {
    if (!r.sp) return /*#__PURE__*/React.createElement("tr", {
      key: r.mk
    }, /*#__PURE__*/React.createElement("td", {
      style: _objectSpread(_objectSpread(_objectSpread({}, tdBase), stickyCol), {}, {
        color: "var(--text-faint)",
        fontFamily: "'DM Sans', sans-serif",
        fontSize: 11
      })
    }, r.label), /*#__PURE__*/React.createElement("td", {
      colSpan: 2 + names.length,
      style: _objectSpread(_objectSpread({}, tdBase), {}, {
        color: "var(--text-faint)",
        textAlign: "left",
        paddingLeft: 14
      })
    }, DASH));
    return /*#__PURE__*/React.createElement("tr", {
      key: r.mk
    }, /*#__PURE__*/React.createElement("td", {
      style: _objectSpread(_objectSpread(_objectSpread({}, tdBase), stickyCol), {}, {
        fontFamily: "'DM Sans', sans-serif",
        fontSize: 11,
        color: "var(--text-muted)",
        fontWeight: 600
      })
    }, r.label), /*#__PURE__*/React.createElement("td", {
      style: tdBase
    }, round2(r.sp.pool).toFixed(2), /*#__PURE__*/React.createElement("span", {
      style: second
    }, fmtUnits(r.sp.units))), /*#__PURE__*/React.createElement("td", {
      style: tdBase
    }, r.sp.empty ? DASH : round2(r.sp.valuePerUnit).toFixed(2)), names.map(function (nm) {
      var here = inMonth(r.m, nm);
      return /*#__PURE__*/React.createElement("td", {
        key: nm,
        style: _objectSpread(_objectSpread({}, tdBase), {}, {
          borderLeft: "1px solid var(--border-subtle)",
          color: nm === me ? "var(--accent-green-soft)" : "var(--text-primary)",
          fontWeight: nm === me ? 700 : 400
        })
      }, !here || r.sp.empty ? DASH : round2(r.sp.shares[nm] || 0).toFixed(2), /*#__PURE__*/React.createElement("span", {
        style: second
      }, here ? fmtUnits(r.m.shifts[nm] || 0) : DASH));
    }));
  }), /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("td", {
    style: _objectSpread(_objectSpread(_objectSpread({}, tdBase), stickyCol), {}, {
      fontFamily: "'DM Sans', sans-serif",
      fontSize: 11,
      color: "var(--text-bright)",
      fontWeight: 700,
      borderBottom: "none",
      borderTop: "1px solid var(--border-default)"
    })
  }, "Total"), /*#__PURE__*/React.createElement("td", {
    style: totalCell
  }, round2(tot.pool).toFixed(2), /*#__PURE__*/React.createElement("span", {
    style: second
  }, fmtUnits(round2(tot.units)))), /*#__PURE__*/React.createElement("td", {
    style: _objectSpread(_objectSpread({}, tdBase), {}, {
      color: "var(--text-faint)",
      borderBottom: "none",
      borderTop: "1px solid var(--border-default)"
    })
  }, DASH), names.map(function (nm) {
    return /*#__PURE__*/React.createElement("td", {
      key: nm,
      style: _objectSpread(_objectSpread({}, totalCell), {}, {
        color: nm === me ? "var(--accent-green-soft)" : "var(--text-bright)",
        borderLeft: "1px solid var(--border-subtle)"
      })
    }, tot.present[nm] ? round2(tot.shares[nm]).toFixed(2) : DASH, /*#__PURE__*/React.createElement("span", {
      style: second
    }, tot.present[nm] ? fmtUnits(round2(tot.shifts[nm])) : DASH));
  }))))), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: "var(--text-faint)",
      marginTop: 8,
      lineHeight: 1.5,
      padding: "0 4px"
    }
  }, tot.count, " month", tot.count === 1 ? "" : "s", " entered in ", yr, ". Year share = sum of monthly rounded shares (matches the paper table)."));
}
