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
// CALL PAY (sites + dated rate versions)
// =======================================
// Dollar-only call-shift pay, fully separate from entries, wRVU totals and
// Comp. All pay math and validity rules live in utils.js (cleanPayRate,
// cleanPayTyped, payNum, rateInForce, computeShiftPay, payShiftsFromDraft) -
// this file only edits paySites and renders. Site names and rates are
// USER-ENTERED data: never hardcode either anywhere in source (public repo),
// except the built-in preset DEFAULT_PAY_SITES in utils.js (CLAUDE.md).
// Recorded shifts keep their own rate copy, so editing or deleting a rate
// version here never changes pay already recorded - unless the user confirms
// the re-price offered after a version is saved or deleted, or taps "Use
// current rates" while editing a shift. Two kinds of rate version share a
// site's list: LEGACY (stipend + call-in fees + hourly) and TYPED (Day/Night
// shift types: a flat amount, plus call-in pay once the night's time in
// reaches a threshold). A legacy shift dated where a typed version is in
// force "needs a type": it is never guessed and never summed until it is
// set here. Opened from Log, Home or Settings; onBack returns to whichever
// opened it. The nav stays visible, so an unsaved shift form is parked in
// App's memory-only `keep` ref across a tab switch (utils.js payParkedDraft
// decides whether it can come back). `focus` (App's one-shot ref) scrolls
// to the Call pay rates card once the list shows. Dollar amounts follow the app's show-$ toggle; with $
// hidden every rate amount shown without being opened is masked too (only
// an opened rate form shows amounts).
function CallPay(_ref) {
  var data = _ref.data,
    upd = _ref.upd,
    onBack = _ref.onBack,
    showComp = _ref.showComp,
    toggleComp = _ref.toggleComp,
    showUndo = _ref.showUndo,
    focus = _ref.focus,
    keep = _ref.keep;
  var sites = data.paySites || [];
  var shifts = data.payShifts || [];
  var today = todayLocal();
  var DAYS = ["Su", "M", "Tu", "W", "Th", "F", "Sa"];
  var DAY3 = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  var DOT = " \xB7 ";
  var RATE_FIELDS = [["stipend", "Stipend ($ per shift)"], ["stipendHours", "Shift length (hours)"], ["callInWeekday", "Call-in fee, weekday ($)"], ["callInWeekendHoliday", "Call-in fee, weekend/holiday ($)"], ["hourly", "Hourly rate ($/hr)"], ["hourlyMinHours", "Minimum hours per trip (0 = none)"]];
  var _useState = useState(""),
    _useState2 = _slicedToArray(_useState, 2),
    newSite = _useState2[0],
    setNewSite = _useState2[1];
  var _useState3 = useState(null),
    _useState4 = _slicedToArray(_useState3, 2),
    renaming = _useState4[0],
    setRenaming = _useState4[1];
  var _useState5 = useState(""),
    _useState6 = _slicedToArray(_useState5, 2),
    renameDraft = _useState6[0],
    setRenameDraft = _useState6[1];
  var _useState7 = useState(null),
    _useState8 = _slicedToArray(_useState7, 2),
    rateForm = _useState8[0],
    setRateForm = _useState8[1]; // { siteId, rateId, editing, kind: "legacy" | "typed", f } - f: legacy text fields, or the typed form (utils.js payTypedFormFromVersion)
  // A shift form parked by a tab switch: read ONCE and cleared at once, so a
  // form that throws while rendering is never restored again (the effect
  // above the form's return parks it only after a render that committed).
  var _useState9 = useState(function () {
      var p = keep ? keep.current : null;
      if (keep) keep.current = null;
      return payParkedDraft(p, data.payShifts || [], data.paySites);
    }),
    _useState10 = _slicedToArray(_useState9, 1),
    parked = _useState10[0];
  var _useState11 = useState(parked ? parked.draft : null),
    _useState12 = _slicedToArray(_useState11, 2),
    draft = _useState12[0],
    setDraft = _useState12[1]; // shift form draft (text as typed) or null
  var _useState13 = useState(parked ? parked.draftInit : ""),
    _useState14 = _slicedToArray(_useState13, 2),
    draftInit = _useState14[0],
    setDraftInit = _useState14[1]; // draft JSON when opened, for the discard check
  var _useState15 = useState(parked && typeof parked.draftBase === "string" ? parked.draftBase : ""),
    _useState16 = _slicedToArray(_useState15, 2),
    draftBase = _useState16[0],
    setDraftBase = _useState16[1]; // the saved shift's JSON before "+ Call-in" added its row ("" otherwise)
  var _useState17 = useState(parked ? parked.editOrig : null),
    _useState18 = _slicedToArray(_useState17, 2),
    editOrig = _useState18[0],
    setEditOrig = _useState18[1]; // the saved shift being edited (null = new)
  var savingRef = useRef(false); // double-tap guard on Save
  var _useState19 = useState(false),
    _useState20 = _slicedToArray(_useState19, 2),
    allShifts = _useState20[0],
    setAllShifts = _useState20[1]; // Recent: newest 5 vs every shift
  var _useState21 = useState(false),
    _useState22 = _slicedToArray(_useState21, 2),
    flagOnly = _useState22[0],
    setFlagOnly = _useState22[1]; // Recent: only the shifts that need Day or Night
  var listScroll = useRef(0); // list scroll position while a form is open
  var _useState23 = useState(null),
    _useState24 = _slicedToArray(_useState23, 2),
    repriceOffer = _useState24[0],
    setRepriceOffer = _useState24[1]; // { siteIds: [...] } after rates change
  var _useState25 = useState(false),
    _useState26 = _slicedToArray(_useState25, 2),
    offerHidden = _useState26[0],
    setOfferHidden = _useState26[1]; // "Not now" on the Built-in rates card (this visit)
  var _useState27 = useState(false),
    _useState28 = _slicedToArray(_useState27, 2),
    creditHidden = _useState28[0],
    setCreditHidden = _useState28[1]; // "Not now" on the Built-in credit rule card (this visit)
  var _useState29 = useState(false),
    _useState30 = _slicedToArray(_useState29, 2),
    typedOfferHidden = _useState30[0],
    setTypedOfferHidden = _useState30[1]; // "Not now" on the "Use new Davenport rates" card (this visit)
  var _useState31 = useState(false),
    _useState32 = _slicedToArray(_useState31, 2),
    typeCardHidden = _useState32[0],
    setTypeCardHidden = _useState32[1]; // "Not now" on the Day-or-Night card (this visit)
  var _useState33 = useState(parked ? !!parked.hoursOpen : false),
    _useState34 = _slicedToArray(_useState33, 2),
    hoursOpen = _useState34[0],
    setHoursOpen = _useState34[1]; // shift form: hours-on-call input shown
  var _useState35 = useState(parked && parked.moreOpen ? parked.moreOpen : {}),
    _useState36 = _slicedToArray(_useState35, 2),
    moreOpen = _useState36[0],
    setMoreOpen = _useState36[1]; // shift form: call-in index -> "More options" open
  var _useState37 = useState(""),
    _useState38 = _slicedToArray(_useState37, 2),
    payYear = _useState38[0],
    setPayYear = _useState38[1]; // Totals year chip ("" = newest)
  var _useState39 = useState(""),
    _useState40 = _slicedToArray(_useState39, 2),
    openMonth = _useState40[0],
    setOpenMonth = _useState40[1]; // expanded Totals month "YYYY-MM"
  var ratesCardRef = useRef(null); // the Call pay rates card (Settings' button scrolls here)
  var payYears = payShiftYears(shifts);
  var yr = payYears.indexOf(payYear) !== -1 ? payYear : payYears[0] || "";
  var totals = useMemo(function () {
    return yr ? payMonthTotals(shifts, yr, sites) : null;
  }, [data.payShifts, data.paySites, yr]);
  // Settings' "Call pay rates" button opens this view scrolled to the rates
  // card (one-shot ref; the timeout lands after App's scroll-to-top). A
  // restored shift form is shown first: the jump waits for the list.
  useEffect(function () {
    if (draft || !focus || !focus.current) return;
    focus.current = false;
    var t = setTimeout(function () {
      var el = ratesCardRef.current,
        c = el && el.closest ? el.closest(".rvu-content") : null;
      if (!c) return;
      var top = c.scrollTop + (el.getBoundingClientRect().top - c.getBoundingClientRect().top) - 8;
      // An instant jump: the content's smooth scroll-behavior animates a plain
      // scrollTop assignment (which did not move at all in the preview pane).
      if (c.scrollTo) c.scrollTo({
        top: top,
        behavior: "instant"
      });else c.scrollTop = top;
    }, 80);
    return function () {
      clearTimeout(t);
    };
  }, [draft]);
  var money = function money(v) {
    return "$" + Number(v).toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  };
  var btn = function btn(extra) {
    return _objectSpread({
      minHeight: 44,
      padding: "0 14px",
      borderRadius: 8,
      border: "1px solid var(--border-default)",
      background: "transparent",
      color: "var(--text-muted)",
      fontSize: 13,
      fontWeight: 600,
      cursor: "pointer"
    }, extra);
  };
  var nameTaken = function nameTaken(n, exceptId) {
    var k = n.trim().toLowerCase();
    return sites.some(function (s) {
      return s.id !== exceptId && s.name.trim().toLowerCase() === k;
    });
  };
  var updSites = function updSites(fn) {
    upd(function (prev) {
      return _objectSpread(_objectSpread({}, prev), {}, {
        paySites: fn(prev.paySites || [])
      });
    });
  };
  // Masking (show/hide $): every $ shown without being opened goes through
  // paid() or maskText(); only an opened rate form shows amounts.
  var MASK = "$\u2022\u2022\u2022\u2022\u2022";
  var paid = function paid(v) {
    return showComp ? money(v) : MASK;
  };
  var maskText = function maskText(s) {
    return showComp ? s : String(s).replace(/\$[\d,]+(\.\d\d)?/g, MASK);
  };
  var plural = function plural(n, w) {
    return n + " " + w + (n === 1 ? "" : "s");
  };
  var addSite = function addSite() {
    var n = newSite.trim();
    if (!n || nameTaken(n, null)) return;
    updSites(function (l) {
      return l.concat([{
        id: "own-" + Date.now().toString(36),
        name: n,
        weekendDays: [0, 6],
        casesEarnRVU: true,
        rates: []
      }]);
    });
    setNewSite("");
  };
  // Built-in sites (utils.js DEFAULT_PAY_SITES) with no standing site at all
  // (payMissingBuiltIns: id, same name or "<name> ..." alias) - e.g. after
  // deleting one; offered only beside a site that stands for a built-in (at
  // zero sites the one-tap load replaces it, and another user's own sites never
  // see it). A standing site that lacks rates gets the Built-in rates
  // card instead (payBuiltInOffers); one whose built-in now pays by shift
  // type gets the "Use new ... rates" card (payTypedOffers).
  var missingDefaults = payMissingBuiltIns(sites);
  var addDefaults = function addDefaults() {
    var names = missingDefaults.map(function (ds) {
      return ds.name;
    }).join(" and ");
    if (!names || !confirm("Add " + names + " with the built-in rates? You can edit them afterwards.")) return;
    updSites(function (l) {
      var miss = payMissingBuiltIns(l).map(function (ds) {
        return ds.id;
      });
      return l.concat(defaultPaySites().filter(function (ds) {
        return miss.indexOf(ds.id) !== -1;
      }));
    });
  };
  var offers = payBuiltInOffers(sites);
  var typedOffers = payTypedOffers(sites, shifts);
  var needsType = payNeedsTypeCount(shifts, sites);
  var builtInDefOf = {}; // site id -> the built-in def it stands for
  DEFAULT_PAY_SITES.forEach(function (def) {
    var m = payBuiltInFor(sites, def);
    if (m && m.site) builtInDefOf[m.site.id] = def;
  });
  // Built-in credit rule (7b): older sites matched by name to the built-in that
  // holds the owner's no-credit rule (utils.js PAY_CREDIT_RULE_ID) and that still
  // credit their call cases. Nothing changes without a confirmed tap.
  var creditOffers = payCreditOffers(sites);
  var creditOfferOf = {};
  creditOffers.forEach(function (o) {
    creditOfferOf[o.site.id] = o;
  });
  var dayList = function dayList(days) {
    return days.slice().sort(function (a, b) {
      return (a + 6) % 7 - (b + 6) % 7;
    }).map(function (d) {
      return DAY3[d];
    }).join(", ");
  };
  var saveRename = function saveRename(id) {
    var n = renameDraft.trim();
    if (!n || nameTaken(n, id)) return;
    updSites(function (l) {
      return l.map(function (s) {
        return s.id === id ? _objectSpread(_objectSpread({}, s), {}, {
          name: n
        }) : s;
      });
    });
    setRenaming(null);
    setRenameDraft("");
  };
  var deleteSite = function deleteSite(s) {
    var used = shifts.filter(function (p) {
      return p.siteId === s.id;
    }).length;
    var cases = (data.entries || []).filter(function (e) {
      return entrySiteId(e) === s.id;
    }).length;
    var msg = "Delete " + s.name + " and its " + s.rates.length + " rate version" + (s.rates.length === 1 ? "" : "s") + "?" + (used ? " Its " + used + " recorded shift" + (used === 1 ? "" : "s") + " keep their own pay and rates." : "") + (cases ? " Its " + cases + " logged call case" + (cases === 1 ? " keeps its" : "s keep their") + " site name and credit." : "");
    if (!confirm(msg)) return;
    updSites(function (l) {
      return l.filter(function (x) {
        return x.id !== s.id;
      });
    });
    if (rateForm && rateForm.siteId === s.id) setRateForm(null);
  };
  var toggleWeekend = function toggleWeekend(siteId, d) {
    updSites(function (l) {
      return l.map(function (x) {
        if (x.id !== siteId) return x;
        var wd = (x.weekendDays || []).slice();
        var i = wd.indexOf(d);
        if (i === -1) wd.push(d);else wd.splice(i, 1);
        return _objectSpread(_objectSpread({}, x), {}, {
          weekendDays: wd.sort()
        });
      });
    });
  };

  // Versions sort by payEffKey (a null date = the Original, earliest).
  var byStartDesc = function byStartDesc(a, b) {
    var ka = payEffKey(a),
      kb = payEffKey(b);
    return ka < kb ? 1 : ka > kb ? -1 : 0;
  };
  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var fromLabel = function fromLabel(ymd) {
    return isYMD(ymd) ? MONTHS[+ymd.slice(5, 7) - 1] + " " + +ymd.slice(8, 10) + ", " + ymd.slice(0, 4) : ymd;
  };
  // ---- Rates editor ----
  // Legacy form: numbers stay as typed text and are stored only when the
  // whole version passes cleanPayRate (the rule repairData enforces). Typed
  // form: the fields come from utils.js payTypedFormFromVersion and are
  // parsed ONCE on Save by payTypedVersionFromForm. "+ Add new rates" copies
  // the site's latest version (the Original counts as the oldest) under a
  // blank date; a new version may switch style, starting from the site's
  // latest version of the other style or a blank form.
  var numText = function numText(v) {
    return typeof v === "number" ? String(v) : "";
  };
  var latestOf = function latestOf(s, typed) {
    return s.rates.filter(function (x) {
      return payRateIsTyped(x) === typed;
    }).sort(byStartDesc)[0] || null;
  };
  var legacyFormFrom = function legacyFormFrom(src, r) {
    var f = {
      effective: r ? r.effective === null ? "" : r.effective : "",
      original: !!r && r.effective === null,
      label: r && r.label ? r.label : "",
      hourlyWeekdayDay: src ? src.hourlyWeekdayDay === true : true
    };
    RATE_FIELDS.forEach(function (rf) {
      f[rf[0]] = src ? numText(src[rf[0]]) : "";
    });
    return f;
  };
  var openRateForm = function openRateForm(s, r) {
    var latest = s.rates.slice().sort(byStartDesc)[0] || null;
    var typed = r ? payRateIsTyped(r) : payRateIsTyped(latest);
    var f = typed ? r ? payTypedFormFromVersion(r) : latest ? payNewTypedForm(latest) : payBlankTypedForm() : legacyFormFrom(r || latestOf(s, false), r);
    setRateForm({
      siteId: s.id,
      rateId: r ? r.id : "rate-" + Date.now().toString(36),
      editing: !!r,
      kind: typed ? "typed" : "legacy",
      f: f
    });
  };
  var switchStyle = function switchStyle(s, kind) {
    setRateForm(function (rf) {
      if (!rf || rf.editing || rf.kind === kind) return rf;
      var src = latestOf(s, kind === "typed");
      return _objectSpread(_objectSpread({}, rf), {}, {
        kind: kind,
        f: kind === "typed" ? src ? payNewTypedForm(src) : payBlankTypedForm() : legacyFormFrom(src, null)
      });
    });
  };
  var setField = function setField(k, v) {
    setRateForm(function (rf) {
      return rf ? _objectSpread(_objectSpread({}, rf), {}, {
        f: _objectSpread(_objectSpread({}, rf.f), {}, _defineProperty({}, k, v))
      }) : rf;
    });
  };
  var setForm = function setForm(fn) {
    setRateForm(function (rf) {
      return rf ? _objectSpread(_objectSpread({}, rf), {}, {
        f: fn(rf.f)
      }) : rf;
    });
  };
  var fieldBad = function fieldBad(k) {
    var n = payNum(rateForm.f[k]);
    return n === null || k === "stipendHours" && !(n > 0);
  };
  var formSite = rateForm ? sites.filter(function (s) {
    return s.id === rateForm.siteId;
  })[0] : null;
  var formRate = null,
    formErr = "";
  if (rateForm && formSite && rateForm.kind === "legacy") {
    var old = rateForm.editing ? formSite.rates.filter(function (r) {
      return r.id === rateForm.rateId;
    })[0] : null;
    var cand = _objectSpread(_objectSpread({}, old || {}), {}, {
      id: rateForm.rateId,
      effective: rateForm.f.original ? null : rateForm.f.effective,
      hourlyWeekdayDay: rateForm.f.hourlyWeekdayDay
    });
    RATE_FIELDS.forEach(function (rf) {
      cand[rf[0]] = rateForm.f[rf[0]];
    });
    var lbl = rateForm.f.label.trim();
    if (lbl) cand.label = lbl;else delete cand.label;
    formRate = cleanPayRate(cand, rateForm.rateId);
    if (!rateForm.f.original && !isYMD(rateForm.f.effective)) formErr = "Pick the date these rates start.";else if (RATE_FIELDS.some(function (rf) {
      return fieldBad(rf[0]);
    })) formErr = "Fill every amount with a number (0 is allowed; shift length must be more than 0).";else if (!rateForm.f.original && formSite.rates.some(function (r) {
      return r.id !== rateForm.rateId && r.effective === rateForm.f.effective;
    })) formErr = "Another version already starts on " + fromLabel(rateForm.f.effective) + " - edit that one instead.";else if (!formRate) formErr = "Check the values.";
    if (formErr) formRate = null;
  }
  var typedRes = rateForm && formSite && rateForm.kind === "typed" ? payTypedVersionFromForm(rateForm.f, rateForm.rateId, formSite) : null;
  // Saving or deleting a version can move recorded legacy shifts under a
  // typed version (e.g. the Day/Night date moves from Oct 1 to Sep 1): ask first.
  var needsTypeAsk = function needsTypeAsk(s, nextRates, verb, imperative) {
    var delta = payNeedsTypeDelta(s, nextRates, shifts);
    if (delta.count === 0) return true;
    return confirm(verb + " puts " + plural(delta.count, "recorded " + s.name + " shift") + " (" + fromLabel(delta.from) + (delta.to !== delta.from ? " to " + fromLabel(delta.to) : "") + ") under shift-type rates. " + (delta.count === 1 ? "It" : "They") + " will need Day or Night and leave the totals until set. " + imperative + " anyway?");
  };
  var withVersion = function withVersion(s, nr) {
    return s.rates.some(function (r) {
      return r.id === nr.id;
    }) ? s.rates.map(function (r) {
      return r.id === nr.id ? nr : r;
    }) : s.rates.concat([nr]);
  };
  var saveRate = function saveRate() {
    if (!rateForm || !formSite) return;
    var nr = rateForm.kind === "typed" ? typedRes && typedRes.version : formRate;
    if (!nr) return;
    var s = formSite;
    if (!needsTypeAsk(s, withVersion(s, nr), "Saving", "Save")) return;
    var rf = rateForm;
    updSites(function (l) {
      return l.map(function (x) {
        return x.id !== rf.siteId ? x : _objectSpread(_objectSpread({}, x), {}, {
          rates: withVersion(x, nr)
        });
      });
    });
    setRateForm(null);
    // Offer to re-price this site's shifts; the card shows only if any
    // recorded shift now prices differently from the version in force.
    setRepriceOffer({
      siteIds: [rf.siteId]
    });
  };
  var deleteRate = function deleteRate(s, r) {
    var rest = s.rates.filter(function (y) {
      return y.id !== r.id;
    });
    if (!confirm("Delete the " + s.name + " rates " + (r.effective === null ? "(the Original)" : "from " + fromLabel(r.effective)) + "? Recorded shifts keep their own rates; you'll be offered a re-price for shifts the remaining rates price differently.")) return;
    if (!needsTypeAsk(s, rest, "Deleting", "Delete")) return;
    updSites(function (l) {
      return l.map(function (x) {
        return x.id !== s.id ? x : _objectSpread(_objectSpread({}, x), {}, {
          rates: x.rates.filter(function (y) {
            return y.id !== r.id;
          })
        });
      });
    });
    if (rateForm && rateForm.rateId === r.id) setRateForm(null);
    setRepriceOffer({
      siteIds: [s.id]
    });
  };
  var rateSummary = function rateSummary(r) {
    return money(r.stipend) + " per " + r.stipendHours + "h shift" + DOT + "call-in " + money(r.callInWeekday) + " weekday / " + money(r.callInWeekendHoliday) + " weekend-holiday" + DOT + money(r.hourly) + "/hr" + (r.hourlyMinHours > 0 ? " (min " + r.hourlyMinHours + "h per trip)" : "") + DOT + (r.hourlyWeekdayDay ? "hourly any time" : "no hourly weekdays 7am-5pm");
  };
  // One line for a version of either kind (the only caller of rateSummary).
  var versionSummary = function versionSummary(v) {
    return payRateIsTyped(v) ? payRateTypes(v).map(payTypePreview).join("; ") : rateSummary(v);
  };
  // ---- Shift form ----
  // The draft holds text as typed plus UI-only flags (rel, timeAuto, clsSet,
  // hoursSet) and the typed fields (types, ciRows, id2, savedTrips).
  // payShiftsFromDraft (utils.js) is the ONLY thing that turns it into stored
  // shifts (one, or two for a Day + Night pick) and computeShiftPay prices
  // them - no pay math here.
  var CLS = [["wd", "Day"], ["wn", "Night"], ["we", "Wknd"], ["hol", "Hol"]];
  var PROB = {
    site: "Pick a site.",
    date: "Pick the day you were on call.",
    hours: "Enter hours on call.",
    rates: "No rates for this site on this date - add them under Call pay rates.",
    overLength: "Hours on call are more than this rate's shift length.",
    future: "This shift is dated in the future.",
    duplicate: "Another shift at this site is already logged on this date.",
    payNothing: "This shift pays nothing - check the rates.",
    pay: "Pay can't be worked out - check the values.",
    evDate: "Pick the call-in date.",
    evBefore: "This call-in is dated before the shift.",
    evLate: "This call-in is dated well after the shift - check the date.",
    evCls: "Pick when you went in.",
    evHours: "Enter the hours you were in (0 if none).",
    midnight: "Pick before or after midnight.",
    noType: function noType(p) {
      return "Pick " + (p.label || "a shift type") + ".";
    },
    dupType: function dupType(p) {
      return "Another " + (p.label || "") + " shift at this site is already logged on this date.";
    },
    dupFlagged: function dupFlagged(p) {
      return "A shift at this site on this date still needs " + (p.label || "Day or Night") + " - set it instead of adding another.";
    },
    ciBlank: "Enter how long you were in.",
    ciBad: "Use whole numbers for hours and minutes.",
    ciMin: "Minutes must be 0 to 59.",
    ciLong: "Call-ins add up to more than the shift length - check the times."
  };
  var probText = function probText(p) {
    var t = PROB[p.code];
    return typeof t === "function" ? t(p) : t || p.code;
  };
  var siteById = function siteById(id) {
    return sites.filter(function (s) {
      return s.id === id;
    })[0] || null;
  };
  // A shift whose site was deleted stays editable: a stand-in site built from
  // the shift itself keeps its saved rates and name (payShiftsFromDraft then
  // reports ratesFrom "kept"). orig defaults to the shift being edited.
  var siteFor = function siteFor(id, orig) {
    var s = siteById(id);
    var o = orig || editOrig;
    if (s || !o || !id || id !== o.siteId) return s;
    return {
      id: o.siteId,
      name: o.siteName || "Deleted site",
      weekendDays: [],
      rates: [],
      deleted: true
    };
  };
  var nowHM = function nowHM() {
    return localHM(new Date());
  };
  var DAY_FULL = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  var dayLabel = function dayLabel(ymd) {
    var w = ymdWeekday(ymd);
    return w < 0 ? ymd : DAY3[w] + " " + +ymd.slice(5, 7) + "/" + +ymd.slice(8, 10);
  };
  // Whole dollars without cents ($1,500), otherwise cents ($291.13).
  var cash = function cash(v) {
    var n = Number(v);
    return n === Math.round(n) ? "$" + n.toLocaleString("en-US") : money(n);
  };
  var shortDay = function shortDay(ymd) {
    var w = ymdWeekday(ymd);
    return w < 0 ? ymd : DAYS[w] + " " + +ymd.slice(5, 7) + "/" + +ymd.slice(8, 10);
  };
  var monthLabel = function monthLabel(mk) {
    return MONTHS[+mk.slice(5, 7) - 1] + " " + mk.slice(0, 4);
  };
  // Site credit switch (7b). One confirmed tap; the offer is re-planned
  // inside the updater against the CURRENT list, so a stale render or a
  // second tap changes nothing. Logged cases keep their credit either way.
  var applyCreditRule = function applyCreditRule() {
    if (!creditOffers.length || !confirm(payCreditConfirm(creditOffers))) return;
    var ids = creditOffers.map(function (o) {
      return o.site.id;
    });
    updSites(function (l) {
      return payApplyNoCredit(l, ids);
    });
  };
  var setSiteCredit = function setSiteCredit(s, earns) {
    if (s.casesEarnRVU !== false === earns) return;
    if (!confirm(earns ? s.name + ": call cases you log here will earn wRVU credit.\n\nCases already logged keep their credit; you can change each one in History." : s.name + ": call cases you log here dated " + fromLabel(CALL_NO_CREDIT_FROM) + " or later will earn NO wRVU credit - logged for the record, out of your wRVU and comp totals.\n\nCases already logged keep their credit; you can change each one in History.")) return;
    var id = s.id;
    updSites(function (l) {
      return l.map(function (x) {
        return x.id === id ? paySiteWithCredit(x, earns) : x;
      });
    });
  };
  // One confirmed tap applies the preset version (payBuiltInVersion: legacy
  // or typed) to every offered site. The updater re-plans against the
  // CURRENT list, so a second tap is a no-op. Amounts only when $ is shown.
  var useBuiltIns = function useBuiltIns() {
    if (!offers.length) return;
    var froms = offers.map(function (o) {
      return payBuiltInFrom(o.def);
    }).filter(function (f, i, a) {
      return a.indexOf(f) === i;
    });
    var anyTyped = offers.some(function (o) {
      return payRateIsTyped(payBuiltInVersion(o.def));
    });
    var parts = offers.map(function (o) {
      var p = o.plan,
        n = p.removeDates.length,
        v = payBuiltInVersion(o.def);
      var added = o.def.weekendDays.filter(function (d) {
        return (o.site.weekendDays || []).indexOf(d) === -1;
      });
      // A typed built-in version can put recorded legacy shifts under it
      // (payApplyBuiltIn is pure): say so, as saveRate and deleteRate do.
      var nt = payNeedsTypeDelta(o.site, payApplyBuiltIn(o.site, o.def, o.plan).rates, shifts);
      return o.site.name + (o.site.name.trim().toLowerCase() !== o.def.name.toLowerCase() ? " (built-in " + o.def.name + ")" : "") + ": " + (showComp ? versionSummary(v) : payRateIsTyped(v) ? "built-in Day/Night rates (amounts hidden)" : "built-in rates (amounts hidden)") + "." + (n ? " Removes the $0 version" + (n > 1 ? "s" : "") + " from " + p.removeDates.join(", ") + "." : "") + (p.later ? " Your version from " + p.later + " still applies from that date." : "") + (p.days && added.length ? " Also counts " + dayList(added) + " as " + (added.length > 1 ? "weekend days" : "a weekend day") + ", as the built-in rates do." : "") + (nt.count ? " " + plural(nt.count, "recorded shift") + " from " + fromLabel(nt.from) + " will need Day or Night and leave the totals until set." : "");
    });
    if (!confirm("Use the built-in rates" + (froms.length === 1 ? " from " + fromLabel(froms[0]) : "") + "?\n\n" + parts.join("\n\n") + "\n\nYour other rate versions stay as they are. " + (anyTyped ? "Recorded shifts keep their pay; any that need Day or Night leave the totals until set." : "Recorded shifts keep their own rates until you re-price them."))) return;
    var ids = offers.map(function (o) {
      return o.site.id;
    });
    // Sites whose weekend days this tap extends: their recorded weekday
    // call-ins on the added days (from the built-in start) become weekend
    // call-ins in the re-price that follows (payReclassShift).
    var reclass = {};
    offers.forEach(function (o) {
      if (o.plan.days) reclass[o.site.id] = {
        oldDays: (o.site.weekendDays || []).slice(),
        from: payBuiltInFrom(o.def)
      };
    });
    updSites(function (l) {
      var fresh = payBuiltInOffers(l);
      return l.map(function (s) {
        var o = fresh.filter(function (x) {
          return x.site === s;
        })[0];
        return o ? payApplyBuiltIn(s, o.def, o.plan) : s;
      });
    });
    setRepriceOffer({
      siteIds: ids,
      reclass: reclass
    });
  };
  // "Use new <built-in> rates": one confirmed tap adds the built-in's typed
  // version to the site standing for it and re-dates the site's start-date
  // legacy version to the Original (utils.js payTypedPlan / payApplyTyped,
  // re-planned inside the updater). It never opens a re-price: recorded
  // shifts keep their pay, and the Oct-and-later ones are flagged instead.
  var useTypedRates = function useTypedRates() {
    if (!typedOffers.length) return;
    var parts = typedOffers.map(function (o) {
      var v = payBuiltInVersion(o.def),
        from = fromLabel(payBuiltInFrom(o.def)),
        p = o.plan;
      var origV = p.original ? o.site.rates.filter(function (r) {
        return r.id === p.original;
      })[0] : null;
      var inForce = rateInForce(o.site, payBuiltInFrom(o.def));
      return o.site.name + ": new Day/Night rates from " + from + (showComp ? " - " + versionSummary(v) : " (amounts hidden)") + ". " + (origV ? "Your " + o.site.name + " rates from " + from + (origV.label ? " (" + origV.label + ")" : "") + " become the Original rates." : inForce ? "Your " + o.site.name + " rates from " + fromLabel(inForce.effective) + " still apply before " + from + "." : "") + (p.removeDates.length ? " Removes the $0 version" + (p.removeDates.length > 1 ? "s" : "") + " from " + p.removeDates.join(", ") + "." : "") + (p.later ? " Your version from " + fromLabel(p.later) + " still applies from that date." : "") + " Recorded shifts keep their pay; " + (p.needType ? plural(p.needType, "shift") + " from " + from + " will need Day or Night and leave the totals until set." : "none of them needs a type.");
    });
    if (!confirm("Use the new rates?\n\n" + parts.join("\n\n"))) return;
    updSites(function (l) {
      var fresh = payTypedOffers(l, shifts);
      return l.map(function (s) {
        var o = fresh.filter(function (x) {
          return x.site === s;
        })[0];
        return o ? payApplyTyped(s, o.def, o.plan) : s;
      });
    });
  };
  // Rows use the SAME name rule as the Totals split (utils.js paySiteNames):
  // current name for a live site, newest stored name for a deleted one.
  var siteNameMap = paySiteNames(shifts, sites);
  var shiftSiteName = function shiftSiteName(s) {
    return s.siteId && siteNameMap[s.siteId] || s.siteName || "Deleted site";
  };
  // Draft rules live in utils.js (payDraftEvent / payDraftRefresh / payDraftTrip)
  // where check.js pins them; these wrappers only supply "now" and the
  // draft's rate choice (payDraftRate).
  // The form opens at the top (Cancel, title and site/date chips visible);
  // closing it returns the list to where it was (e.g. the expanded month).
  var scrollBox = function scrollBox() {
    return document.querySelector(".rvu-content");
  };
  var formOpened = function formOpened() {
    var sc = scrollBox();
    if (sc) {
      listScroll.current = sc.scrollTop;
      sc.scrollTop = 0;
    }
  };
  var formClosed = function formClosed() {
    setTimeout(function () {
      var sc = scrollBox();
      if (sc) sc.scrollTop = listScroll.current;
    }, 0);
  };
  // The draft's rate choice (utils.js payDraftRate) drives the form: which
  // kind of form shows, which questions to ask and the quiet class where day
  // and night pay the same. orig defaults to the shift being edited.
  var rateOf = function rateOf(d, orig) {
    var o = orig === undefined ? editOrig : orig;
    return payDraftRate(d, siteFor(d.siteId, o || undefined), o).rates;
  };
  var reEvent = function reEvent(e, d) {
    return payDraftEvent(e, d.date, siteFor(d.siteId), todayLocal(), nowHM(), rateOf(d));
  };
  var refresh = function refresh(d) {
    return payDraftRefresh(d, siteFor(d.siteId), todayLocal(), nowHM(), rateOf(d));
  };
  var trip = function trip(d, orig) {
    return payDraftTrip(d.date, siteFor(d.siteId, orig || undefined), rateOf(d, orig));
  };
  // A new shift starts with nothing picked (no guessed site, day or type).
  var openNew = function openNew() {
    if (showUndo) showUndo(null); // a pending Undo must not act behind an open form
    var id = "shift-" + Date.now().toString(36);
    var d = refresh({
      id: id,
      siteId: sites.length === 1 ? sites[0].id : "",
      date: "",
      callHours: "",
      hoursSet: false,
      events: [],
      note: "",
      types: [],
      ciRows: [],
      id2: payDraftId2(id, shifts),
      savedTrips: []
    });
    setEditOrig(null);
    setHoursOpen(false);
    setMoreOpen({});
    setDraftInit(JSON.stringify(d));
    setDraftBase("");
    setDraft(d);
    formOpened();
  };
  var openEdit = function openEdit(s, addCallIn) {
    if (showUndo) showUndo(null);
    var d = _objectSpread(_objectSpread({}, payDraftFromShift(s, siteFor(s.siteId, s))), {}, {
      id2: payDraftId2(s.id, shifts)
    });
    // "+ Call-in" adds a blank row. Both the form with that row and the saved
    // shift without it count as unchanged (utils.js payDraftDirty): an
    // untouched row, or one added then removed, is not a change.
    var base = addCallIn ? JSON.stringify(d) : "";
    if (addCallIn) d = payShiftIsTyped(s) ? _objectSpread(_objectSpread({}, d), {}, {
      ciRows: d.ciRows.concat([{
        h: "",
        m: ""
      }])
    }) : _objectSpread(_objectSpread({}, d), {}, {
      events: d.events.concat([trip(d, s)])
    });
    setDraftInit(JSON.stringify(d));
    setDraftBase(base);
    setEditOrig(s);
    setHoursOpen(false);
    setMoreOpen({});
    setDraft(d);
    formOpened();
  };
  var closeDraft = function closeDraft() {
    if (payDraftDirty(draft, draftInit, draftBase) && !confirm("Discard changes to this shift?")) return;
    setDraft(null);
    formClosed();
    setEditOrig(null);
  };
  var setD = function setD(fn) {
    setDraft(function (d) {
      return d ? fn(d) : d;
    });
  };
  var setEv = function setEv(i, fn) {
    setD(function (d) {
      var evs = d.events.slice();
      evs[i] = fn(_objectSpread({}, evs[i]), d);
      return _objectSpread(_objectSpread({}, d), {}, {
        events: evs
      });
    });
  };
  // Every call-in change goes back through payDraftEvent, so the date /
  // auto time / class rules apply the same way whatever the tap order.
  var setRel = function setRel(i, rel) {
    setEv(i, function (e, d) {
      e.rel = rel;
      e.relSet = true;
      e.timeAuto = false;
      return reEvent(e, d);
    });
  };
  var setDn = function setDn(i, v) {
    setEv(i, function (e, d) {
      e.dn = v;
      return reEvent(e, d);
    });
  };
  var setEvField = function setEvField(i, k, v) {
    setEv(i, function (e, d) {
      e[k] = v;
      if (k === "time" || k === "date") e.timeAuto = false;
      if (k === "date") e.rel = "other";
      return reEvent(e, d);
    });
  };
  var setCi = function setCi(i, k, v) {
    setD(function (d) {
      var rows = (d.ciRows || []).slice();
      rows[i] = _objectSpread(_objectSpread({}, rows[i]), {}, _defineProperty({}, k, v));
      return _objectSpread(_objectSpread({}, d), {}, {
        ciRows: rows
      });
    });
  };
  var draftSite = draft ? siteFor(draft.siteId) : null;
  var built = draft ? payShiftsFromDraft(draft, draftSite, editOrig, {
    shifts: shifts,
    today: today,
    sites: sites
  }) : null;
  var builtShifts = built ? built.shifts : [];
  var dispRates = draft ? payDraftRate(draft, draftSite, editOrig).rates : null;
  var typedForm = !!dispRates && payRateIsTyped(dispRates);
  var editFlagged = !!editOrig && payShiftNeedsType(editOrig, sites);
  var saveDraft = function saveDraft() {
    if (savingRef.current || !built || !builtShifts.length) return;
    var list = builtShifts,
      old = editOrig;
    // A cached builder can still give two new rows the same id. Refuse the
    // whole batch before closing the form. Only an edit may replace a row.
    var fits = function fits(rows) {
      var ids = new Set(rows.map(function (s) {
        return s.id;
      }));
      if (old) {
        if (list[0].id !== old.id || rows.indexOf(old) === -1 || rows.filter(function (s) {
          return s.id === old.id;
        }).length !== 1) return false;
        ids["delete"](old.id);
      }
      return list.every(function (s) {
        if (!s.id || ids.has(s.id)) return false;
        ids.add(s.id);
        return true;
      });
    };
    if (!fits(shifts)) {
      alert("Shift IDs overlap or the shift has changed. Nothing saved. Check your shifts before trying again.");
      return;
    }
    savingRef.current = {
      list: list,
      old: old,
      wasFlagged: editFlagged
    };
    upd(function (prev) {
      var rows = prev.payShifts || [];
      if (rows !== shifts && !fits(rows)) return prev;
      if (!old) return _objectSpread(_objectSpread({}, prev), {}, {
        payShifts: rows.concat(list)
      });
      var edited = rows.map(function (s) {
        return s.id === old.id ? list[0] : s;
      });
      return _objectSpread(_objectSpread({}, prev), {}, {
        payShifts: edited.concat(list.slice(1))
      });
    });
  };
  // App.upd publishes a new data object even on refusal. Only offer Undo
  // for the exact objects accepted by the updater, never a competing row.
  var finishSave = function finishSave() {
    var pending = savingRef.current;
    if (!pending || !pending.list) return;
    var list = pending.list,
      old = pending.old,
      wasFlagged = pending.wasFlagged;
    if (!list.every(function (s) {
      return shifts.indexOf(s) !== -1;
    })) {
      savingRef.current = false;
      alert("Shifts changed before saving. Check your shifts before trying again.");
      return;
    }
    savingRef.current = true;
    var name = list[0].siteName ? " - " + list[0].siteName : "";
    var typeNames = payShiftIsTyped(list[0]) ? list.map(function (s) {
      return s.rates.shiftType.label;
    }).join(" + ") : "";
    var extra = old ? list.filter(function (s) {
      return s.id !== old.id;
    }).map(function (s) {
      return s.id;
    }) : list.map(function (s) {
      return s.id;
    });
    if (showUndo) showUndo(old ? {
      type: "pay",
      remove: extra,
      restore: [old],
      message: (wasFlagged && typeNames ? "Set to " + typeNames : "Shift updated") + name
    } : {
      type: "pay",
      remove: extra,
      restore: [],
      message: (list.length > 1 ? list.length + " shifts saved" : "Shift saved") + name
    });
    setDraft(null);
    formClosed();
    setEditOrig(null);
    setTimeout(function () {
      savingRef.current = false;
    }, 400);
  };
  useEffect(finishSave, [data]);
  var deleteShift = function deleteShift() {
    if (!editOrig) return;
    var old = editOrig;
    var at = -1;
    shifts.forEach(function (s, i) {
      if (s.id === old.id) at = i;
    });
    upd(function (prev) {
      return _objectSpread(_objectSpread({}, prev), {}, {
        payShifts: (prev.payShifts || []).filter(function (s) {
          return s.id !== old.id;
        })
      });
    });
    if (showUndo) showUndo({
      type: "pay",
      remove: [],
      restore: [old],
      at: at,
      message: "Deleted " + shortDay(old.date) + " shift" + (old.siteName ? " - " + old.siteName : "")
    });
    setDraft(null);
    formClosed();
    setEditOrig(null);
  };
  // Pay-line labels in plain words; "Call-in n: " only with 2+ call-ins.
  var lineLabel = function lineLabel(l, shift) {
    if (payShiftIsTyped(shift)) {
      var t = shift.rates.shiftType;
      if (l.kind === "flat") return t.label + " shift (" + t.hours + "h flat)";
      if (l.kind === "stipend") return t.stipendLabel || "Stipend";
      if (l.trips === 0) return "No call-ins";
      if (!l.met) return "Call-in " + payFmtHM(l.minutes) + DOT + "under " + payFmtHM(l.threshold) + " - not paid";
      return "Call-in " + payFmtHM(l.minutes) + " \xD7 " + paid(l.hourly) + "/hr";
    }
    var r = shift.rates;
    if (l.kind === "stipend") {
      if (l.hours === r.stipendHours) return "Stipend (full " + r.stipendHours + "h shift)";
      if (l.hours > r.stipendHours && l.hours % r.stipendHours === 0) return "Stipend (" + l.hours + "h = " + l.hours / r.stipendHours + " \xD7 " + r.stipendHours + "h shift)";
      return l.hours > r.stipendHours ? "Stipend (" + l.hours + "h at the " + r.stipendHours + "h rate)" : "Stipend (" + l.hours + " of " + r.stipendHours + "h)";
    }
    var ev = shift.events[l.ev],
      pre = shift.events.length > 1 ? "Call-in " + (l.ev + 1) + ": " : "";
    if (l.kind === "fee") return pre + "Call-in fee (" + (ev.cls === "we" || ev.cls === "hol" ? "weekend/holiday" : "weekday") + ")";
    if (!l.paid) return pre + ev.hours + "h weekday daytime - no hourly";
    return pre + (l.hours > ev.hours ? ev.hours + "h, paid " + l.hours + "h minimum" : l.hours + "h") + " \xD7 " + paid(r.hourly) + "/hr";
  };
  // One row line for a shift of either kind (Recent and the month lists).
  var rowDetail = function rowDetail(s, p) {
    if (payShiftIsTyped(s)) {
      var t = s.rates.shiftType,
        ci = p ? p.lines.filter(function (l) {
          return l.kind === "callIn";
        })[0] : null;
      var part = !t.callIn ? t.hours + "h" : ci && ci.trips > 0 ? payFmtHM(ci.minutes) + " in" + DOT + (ci.met ? payFmtHM(ci.threshold) + " met" : "under " + payFmtHM(ci.threshold)) : "quiet night";
      return part + DOT + (p ? paid(p.total) : "?");
    }
    return s.callHours + "h" + DOT + payShiftCallInWords(s) + DOT + (p ? paid(p.total) : "?");
  };
  var typeTag = function typeTag(s) {
    return payShiftIsTyped(s) ? DOT + s.rates.shiftType.label : "";
  };
  var FLAG_TAG = /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: 6,
      fontSize: 10,
      padding: "1px 6px",
      borderRadius: 8,
      background: "var(--wash-warning-selected)",
      color: "var(--accent-amber)",
      fontFamily: "inherit",
      whiteSpace: "nowrap"
    }
  }, "Set Day or Night");
  // Shift list: newest shift date first, then most recently added. Shows the
  // newest 5 unless "Show all" is on - every shift must stay reachable. The
  // Day-or-Night card's Review shows only the shifts that need a type.
  var sortedShifts = shifts.map(function (s, i) {
    return {
      s: s,
      i: i
    };
  }).sort(function (a, b) {
    return a.s.date < b.s.date ? 1 : a.s.date > b.s.date ? -1 : b.i - a.i;
  }).map(function (x) {
    return x.s;
  });
  var flaggedList = sortedShifts.filter(function (s) {
    return payShiftNeedsType(s, sites);
  });
  var recent = flagOnly && flaggedList.length ? flaggedList : allShifts ? sortedShifts : sortedShifts.slice(0, 5);
  var reviewFlagged = function reviewFlagged() {
    setFlagOnly(true);
    setAllShifts(true);
  };

  // ---- Re-pricing (utils.js payShiftStale / payRepriceShift / payReclassShift) ----
  // fixShift: the shift re-priced at the version in force and, for a site
  // whose weekend days "Use built-in rates" just extended, re-classified;
  // null when nothing changes. Both kinds; re-pricing never crosses kinds.
  var reclassFor = function reclassFor(site) {
    return repriceOffer && repriceOffer.reclass ? repriceOffer.reclass[site.id] || null : null;
  };
  var fixShift = function fixShift(x, site, rc) {
    if (!x || x.siteId !== site.id) return null;
    var r = payRepriceShift(x, site) || x;
    var c = rc ? payReclassShift(r, rc.oldDays, site.weekendDays || [], rc.from) : null;
    return c || (r !== x ? r : null);
  };
  var staleFor = function staleFor(site) {
    var rc = reclassFor(site);
    return shifts.filter(function (x) {
      return !!fixShift(x, site, rc);
    });
  };
  var dateRange = function dateRange(list) {
    var ds = list.map(function (x) {
      return x.date;
    }).sort();
    return ds.length ? ds[0] === ds[ds.length - 1] ? ds[0] : ds[0] + " to " + ds[ds.length - 1] : "";
  };
  var dropOffer = function dropOffer(siteId) {
    setRepriceOffer(function (o) {
      var rest = o ? o.siteIds.filter(function (id) {
        return id !== siteId;
      }) : [];
      return rest.length ? {
        siteIds: rest,
        reclass: o.reclass
      } : null;
    });
  };
  var repriceSite = function repriceSite(site) {
    var rc = reclassFor(site);
    var stale = staleFor(site);
    if (!stale.length) {
      dropOffer(site.id);
      return;
    }
    var sum = payRepriceSummary(stale.map(function (x) {
      return {
        before: x,
        after: fixShift(x, site, rc) || x
      };
    }));
    var msg = "Re-price " + plural(stale.length, "shift") + " at " + site.name + " (" + dateRange(stale) + ") with the rate version in force for each date?" + (sum.lenChange ? " Full-length shifts take the new shift length; partial shifts keep their hours." : "") + (sum.moved ? " " + plural(sum.moved, "call-in") + " on " + (sum.moved === 1 ? "a new weekend day becomes a weekend call-in." : "new weekend days become weekend call-ins.") : "") + (showComp ? " Their total changes from " + money(sum.before / 100) + " to " + money(sum.after / 100) + "." : "") + " You can Undo.";
    if (!confirm(msg)) return;
    var ids = stale.map(function (x) {
      return x.id;
    });
    upd(function (prev) {
      var cur = (prev.paySites || []).filter(function (x) {
        return x.id === site.id;
      })[0];
      return _objectSpread(_objectSpread({}, prev), {}, {
        payShifts: (prev.payShifts || []).map(function (x) {
          if (ids.indexOf(x.id) === -1) return x;
          var r = cur ? fixShift(x, cur, rc) : null; // re-checked against the CURRENT site
          return r || x;
        })
      });
    });
    if (showUndo) showUndo({
      type: "pay",
      remove: [],
      restore: stale,
      message: "Re-priced " + plural(stale.length, "shift") + " - " + site.name
    });
    dropOffer(site.id);
  };
  // Editor: re-take the version in force for this date, like a bulk
  // re-price (utils.js payDraftUseCurrent: a full-length shift takes the new
  // shift length). A call-in set to Day/Night on a day the site counts as a
  // weekend day (e.g. Friday after "Use built-in rates") becomes a weekend
  // call-in only if the user confirms - it may be a deliberate pick - and
  // the question comes only when the answer changes the pay
  // (payDraftReopenAsks). confirm() runs in this tap, never in the updater.
  var useCurrentRates = function useCurrentRates() {
    if (!draft) return;
    // Asked only when the answer changes the pay (payDraftReopenAsks).
    var site0 = siteFor(draft.siteId),
      picks = payDraftReopenAsks(draft, site0, editOrig, todayLocal(), nowHM());
    var one = picks.length === 1,
      siteName = site0 ? site0.name : "This site";
    var clsName = function clsName(i) {
      return draft.events[i].cls === "wd" ? "Day" : "Night";
    };
    var reopen = picks.length > 0 && confirm(one ? siteName + " counts " + dayLabel(draft.events[picks[0]].date) + " as a weekend day, but this call-in is set to " + clsName(picks[0]) + ".\n\nMake it a weekend call-in, as a call-in logged on that day now would be? Cancel keeps " + clsName(picks[0]) + " (the new rates apply either way)." : siteName + " counts these days as weekend days, but the call-ins are set to a weekday rate type:\n\n" + picks.map(function (i) {
      return dayLabel(draft.events[i].date) + " - " + clsName(i);
    }).join("\n") + "\n\nMake them weekend call-ins, as call-ins logged on those days now would be? Cancel keeps their rate types (the new rates apply either way).");
    setD(function (x) {
      // Every call-in is re-derived under the new rate, exactly like a
      // site/day change - a question that now matters re-opens and blocks.
      return refresh(payDraftUseCurrent(x, siteFor(x.siteId), editOrig, reopen));
    });
  };
  var staleTag = function staleTag(s) {
    return payShiftStale(s, siteById(s.siteId)) ? /*#__PURE__*/React.createElement("span", {
      style: {
        marginLeft: 6,
        fontSize: 10,
        padding: "1px 6px",
        borderRadius: 8,
        background: "var(--wash-warning-selected)",
        color: "var(--accent-amber)",
        fontFamily: "inherit",
        whiteSpace: "nowrap"
      }
    }, "Rates changed") : null;
  };
  var danger = {
    color: "var(--accent-red-soft)",
    border: "1px solid rgba(var(--edge-danger-rgb),0.3)"
  };
  var primary = {
    border: "none",
    background: "var(--fill-primary)",
    color: "var(--on-fill)"
  };
  var amber = "var(--accent-amber)";
  var eyeBtn = /*#__PURE__*/React.createElement(CompEye, {
    showComp: showComp,
    toggleComp: toggleComp
  });
  var chip = function chip(on, label, onClick, key, extra) {
    return /*#__PURE__*/React.createElement("button", {
      key: key,
      onClick: onClick,
      "aria-pressed": on,
      style: btn(_objectSpread({
        flex: 1,
        padding: "0 6px",
        fontSize: 12,
        border: on ? "1px solid rgba(var(--edge-primary-rgb),0.6)" : "1px solid var(--border-default)",
        background: on ? "var(--wash-primary-selected)" : "transparent",
        color: on ? "var(--accent-sky-soft)" : "var(--text-muted)"
      }, extra || {}))
    }, label);
  };
  var probLine = function probLine(p, k) {
    return /*#__PURE__*/React.createElement("div", {
      key: k,
      style: {
        fontSize: 11,
        lineHeight: 1.5,
        marginTop: 4,
        color: p.block ? "var(--accent-red-soft)" : amber
      }
    }, (p.block ? "x " : "! ") + probText(p));
  };
  var pick = function pick(on) {
    return {
      border: on ? "2px solid var(--ring-primary)" : "1px solid var(--border-default)",
      background: on ? "var(--wash-primary-active)" : "transparent"
    };
  };
  var payCard = function payCard(shift, p, title) {
    return /*#__PURE__*/React.createElement("div", {
      key: shift.id,
      style: {
        marginTop: title ? 8 : 0
      }
    }, title && /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 12,
        fontWeight: 700,
        color: "var(--text-bright)"
      }
    }, title), p.lines.map(function (l, k) {
      return /*#__PURE__*/React.createElement("div", {
        key: k,
        style: {
          display: "flex",
          justifyContent: "space-between",
          gap: 8,
          fontSize: 12,
          padding: "4px 0",
          color: l.paid ? "var(--text-primary)" : "var(--text-faint)"
        }
      }, /*#__PURE__*/React.createElement("span", null, lineLabel(l, shift)), /*#__PURE__*/React.createElement("span", {
        style: {
          fontFamily: "JetBrains Mono",
          flexShrink: 0
        }
      }, paid(l.amount)));
    }));
  };

  // The shift form. Legacy rates (R2): tap a site, tap the day, tick "I went
  // in", type the hours - the Total updates live; it asks only what changes
  // pay (payAsksDayNight, payMidnightAsks). Typed (Day/Night) rates: a chip
  // per shift type (both chips = a Day and a Night on one date when creating
  // or setting a flagged shift), and call-in rows (hours + minutes boxes)
  // under a type that pays time in, with the running total and the
  // threshold status. A flagged legacy shift opens as "Set Day or Night".
  var renderForm = function renderForm() {
    var d = draft;
    var site = draftSite,
      r = dispRates;
    var probsOf = function probsOf(ev) {
      return built.problems.filter(function (p) {
        return p.ev === ev;
      });
    };
    var topBlocked = probsOf(-1).some(function (p) {
      return p.code === "site" || p.code === "date" || p.code === "rates";
    });
    // ciLong (call-ins longer than the shift) shows in the Call-ins card.
    var shiftProbs = probsOf(-1).filter(function (p) {
      return !(p.code === "hours" && topBlocked) && !(p.code === "noType" && topBlocked) && p.code !== "ciLong";
    });
    var ciLongProbs = probsOf(-1).filter(function (p) {
      return p.code === "ciLong";
    });
    var yesterday = addDaysYMD(today, -1);
    var feeOn = function feeOn(ymd) {
      return r ? payWeOrHol(ymd, site) ? r.callInWeekendHoliday : r.callInWeekday : 0;
    };
    var siteSummary = function siteSummary(x) {
      if (payRateIsTyped(x)) return payRateTypes(x).map(payTypePreview).join(DOT);
      return cash(x.stipend) + " / " + x.stipendHours + "h shift" + (x.stipendHours < PAY_LONG_SHIFT_HOURS ? " (" + PAY_LONG_SHIFT_HOURS + "h wknd/hol)" : "") + DOT + "call-in " + cash(x.callInWeekday) + (x.callInWeekendHoliday !== x.callInWeekday ? " (" + cash(x.callInWeekendHoliday) + " wknd/hol)" : "") + DOT + cash(x.hourly) + "/hr" + (x.hourlyMinHours > 0 ? ", " + x.hourlyMinHours + "h min" : "") + (x.hourlyWeekdayDay ? "" : ", no hourly weekdays 7am-5pm");
    };
    // A deleted site's weekend days are unknown: name only a holiday there.
    var dayKind = function dayKind(ymd) {
      var h = payHolidayName(ymd);
      return h ? h : site && site.deleted ? "" : payWeOrHol(ymd, site) ? "weekend" : "weekday";
    };
    var ratesWord = r ? (r.effective === null ? "Original rates" : "rates from " + fromLabel(r.effective)) + (r.label ? " (" + r.label + ")" : "") : "";
    // A flagged shift moved onto legacy rates (another site or an earlier
    // day) is a plain legacy edit again: the typed-only words go with typedForm.
    var title = editFlagged && typedForm ? "Set Day or Night" : editOrig ? "Edit shift" : "New shift";
    var moved = !!editOrig && (editOrig.siteId !== d.siteId || editOrig.date !== d.date);
    var header = /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 12,
        marginBottom: 16
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: closeDraft,
      style: S.backBtn
    }, "Cancel"), /*#__PURE__*/React.createElement("h1", {
      style: _objectSpread(_objectSpread({}, S.title), {}, {
        marginBottom: 0,
        flex: 1
      })
    }, title), eyeBtn);
    var siteCard = /*#__PURE__*/React.createElement("div", {
      style: S.card
    }, /*#__PURE__*/React.createElement("div", {
      style: S.fieldLabel
    }, "Site"), site && site.deleted && /*#__PURE__*/React.createElement("div", {
      style: _objectSpread({
        padding: "10px 12px",
        marginTop: 6,
        borderRadius: 10
      }, pick(true))
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 15,
        fontWeight: 700,
        color: "var(--accent-sky-soft)"
      }
    }, site.name + " (deleted)"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: "var(--text-muted)",
        marginTop: 2,
        lineHeight: 1.5
      }
    }, "This site was deleted. The shift keeps the rates it was saved with; changing its day needs a current site.")), sites.map(function (s) {
      var on = d.siteId === s.id;
      var sr = rateInForce(s, isYMD(d.date) ? d.date : today);
      return /*#__PURE__*/React.createElement("button", {
        key: s.id,
        onClick: function onClick() {
          setD(function (x) {
            return refresh(_objectSpread(_objectSpread({}, x), {}, {
              siteId: s.id
            }));
          });
        },
        style: _objectSpread({
          display: "block",
          width: "100%",
          textAlign: "left",
          minHeight: 56,
          padding: "10px 12px",
          marginTop: 6,
          borderRadius: 10,
          cursor: "pointer"
        }, pick(on))
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 15,
          fontWeight: 700,
          color: on ? "var(--accent-sky-soft)" : "var(--text-bright)"
        }
      }, s.name), /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 11,
          marginTop: 2,
          lineHeight: 1.4,
          color: sr ? "var(--text-muted)" : amber
        }
      }, sr ? maskText(siteSummary(sr)) : "No rates for this date"));
    }), /*#__PURE__*/React.createElement("div", {
      style: _objectSpread(_objectSpread({}, S.fieldLabel), {}, {
        marginTop: 14
      })
    }, "Day on call (the day the shift started)"), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 6
      }
    }, chip(d.date === yesterday, "Yesterday" + DOT + dayLabel(yesterday), function () {
      setD(function (x) {
        return refresh(_objectSpread(_objectSpread({}, x), {}, {
          date: yesterday
        }));
      });
    }, "y"), chip(d.date === today, "Today" + DOT + dayLabel(today), function () {
      setD(function (x) {
        return refresh(_objectSpread(_objectSpread({}, x), {}, {
          date: today
        }));
      });
    }, "t")), /*#__PURE__*/React.createElement("input", {
      type: "date",
      value: d.date,
      onChange: function onChange(e) {
        var v = e.target.value;
        setD(function (x) {
          return refresh(_objectSpread(_objectSpread({}, x), {}, {
            date: v
          }));
        });
      },
      style: _objectSpread(_objectSpread({}, S.dateInput), {}, {
        marginTop: 6
      })
    }), isYMD(d.date) && r && /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: "var(--text-muted)",
        marginTop: 6,
        lineHeight: 1.5
      }
    }, dayLabel(d.date) + (dayKind(d.date) ? DOT + dayKind(d.date) : "") + DOT + ratesWord + (built.ratesFrom === "kept" ? ", saved with this shift" : ""), editOrig && built.ratesFrom === "inForce" && !editFlagged ? d.reprice ? " - updated to the current rates." : moved ? " - updated for the new site/day." : "" : ""), editOrig && built.ratesFrom === "kept" && site && !site.deleted && payShiftStale(editOrig, site) && /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 8,
        padding: 10,
        borderRadius: 8,
        border: "1px solid rgba(var(--edge-warning-rgb),0.4)",
        background: "var(--wash-warning-soft)",
        fontSize: 11,
        color: "var(--text-primary)",
        lineHeight: 1.5
      }
    }, "This shift was saved with the version from " + payVersionDateLabel(editOrig.rates) + "; the version from " + payVersionDateLabel(rateInForce(site, d.date)) + " is now in force for its date.", /*#__PURE__*/React.createElement("button", {
      onClick: useCurrentRates,
      style: btn({
        display: "block",
        marginTop: 6,
        color: amber,
        border: "1px solid rgba(var(--edge-warning-rgb),0.4)"
      })
    }, "Use current rates")));
    var noteCard = /*#__PURE__*/React.createElement("div", {
      style: S.card
    }, /*#__PURE__*/React.createElement("div", {
      style: S.fieldLabel
    }, "Note (optional - no patient info)"), /*#__PURE__*/React.createElement("input", {
      type: "text",
      value: d.note,
      onChange: function onChange(e) {
        var v = e.target.value;
        setD(function (x) {
          return _objectSpread(_objectSpread({}, x), {}, {
            note: v
          });
        });
      },
      style: _objectSpread(_objectSpread({}, S.searchInput), {}, {
        padding: "10px 12px"
      })
    }));
    var pays = builtShifts.map(function (s) {
      return {
        s: s,
        p: computeShiftPay(s)
      };
    }).filter(function (x) {
      return !!x.p;
    });
    var wasPay = editFlagged ? computeShiftPay(editOrig) : null;
    var allTyped = builtShifts.length > 0 && builtShifts.every(payShiftIsTyped);
    var saveLabel = editOrig ? editFlagged && allTyped ? "Save as " + builtShifts.map(function (s) {
      return s.rates.shiftType.label;
    }).join(" + ") : "Save changes" : builtShifts.length > 1 ? "Save " + builtShifts.length + " shifts" + DOT + builtShifts[0].siteName + DOT + dayLabel(builtShifts[0].date) : builtShifts.length ? "Save " + builtShifts[0].siteName + DOT + dayLabel(builtShifts[0].date) + typeTag(builtShifts[0]) : "Save shift";
    var footer = /*#__PURE__*/React.createElement("div", null, pays.length > 0 && /*#__PURE__*/React.createElement("div", {
      style: S.card
    }, /*#__PURE__*/React.createElement("div", {
      style: S.cardLabel
    }, "Pay"), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 6
      }
    }, pays.map(function (x) {
      return payCard(x.s, x.p, pays.length > 1 ? x.s.rates.shiftType.label + " shift" : "");
    }))), /*#__PURE__*/React.createElement("div", {
      style: {
        position: "sticky",
        bottom: 0,
        zIndex: 5,
        background: "var(--bg-base)",
        borderTop: "1px solid var(--border-default)",
        padding: "10px 0 12px",
        marginTop: 4
      }
    }, wasPay && /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "baseline",
        gap: 8,
        padding: "0 2px 4px",
        fontSize: 11,
        color: "var(--text-faint)"
      }
    }, /*#__PURE__*/React.createElement("span", null, "Was (old rates, not counted)"), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: "JetBrains Mono"
      }
    }, paid(wasPay.total))), /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        if (!showComp) toggleComp();
      },
      style: {
        width: "100%",
        minHeight: 44,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "baseline",
        gap: 8,
        background: "none",
        border: "none",
        padding: "0 2px 8px",
        cursor: showComp ? "default" : "pointer"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 13,
        color: "var(--text-muted)"
      }
    }, pays.length ? (pays.length > 1 ? "Total (" + pays.map(function (x) {
      return x.s.rates.shiftType.label;
    }).join(" + ") + ")" : "Total") + (showComp ? "" : " (tap to show)") : "Total - fill in the items above"), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 20,
        fontWeight: 700,
        fontFamily: "JetBrains Mono",
        color: "var(--accent-green)"
      }
    }, pays.length ? paid(built.total) : "-")), /*#__PURE__*/React.createElement("button", {
      onClick: saveDraft,
      className: "rvu-action",
      disabled: !builtShifts.length,
      style: btn(_objectSpread(_objectSpread({}, primary), {}, {
        width: "100%",
        minHeight: 50,
        fontSize: 15,
        opacity: builtShifts.length ? 1 : 0.4
      }))
    }, saveLabel)), editOrig && /*#__PURE__*/React.createElement("button", {
      onClick: deleteShift,
      style: btn(_objectSpread(_objectSpread({}, danger), {}, {
        width: "100%",
        marginTop: 10
      }))
    }, "Delete shift"));
    if (typedForm) {
      // ---- Typed (Day/Night) shift ----
      // The chips come from the typed version in force at a live site (a
      // saved shift's kept copy holds only its own type, so Night -> Day is one
      // tap); a type that version no longer has stays offered while kept.
      // Pricing, the picked keys and the Call-ins card stay on r.
      var rif = site && !site.deleted ? rateInForce(site, d.date) : null;
      var chipSrc = payRateIsTyped(rif) ? rif : r;
      var types = payRateTypes(chipSrc);
      // The edited shift's own type stays a chip while its site and date are
      // unchanged, even after the version in force renamed or dropped its key
      // - then marked "(saved rates)", as is the only chip at a deleted site
      // or where no typed version is in force.
      var keptType = editOrig && payShiftIsTyped(editOrig) && !moved ? editOrig.rates.shiftType : null;
      if (keptType && !types.some(function (t) {
        return t.key === keptType.key;
      })) types = types.concat([keptType]);
      var picked = payDraftTypes(d, r);
      var typeOf = function typeOf(k) {
        return payTypeByKey(chipSrc, k) || payTypeByKey(r, k) || (keptType && keptType.key === k ? keptType : null);
      };
      var ciType = picked.map(function (k) {
        return payTypeByKey(r, k);
      }).filter(function (t) {
        return !!t && !!t.callIn;
      })[0] || null;
      var canBoth = !editOrig || editFlagged;
      var keptCopy = built.ratesFrom === "kept";
      var savedTag = function savedTag(t) {
        return keptCopy && chipSrc === r || keptType && t.key === keptType.key && !payTypeByKey(chipSrc, t.key) ? " (saved rates)" : "";
      };
      var pickType = function pickType(k) {
        var cur = Array.isArray(d.types) ? d.types.slice() : [],
          i = cur.indexOf(k),
          t = typeOf(k);
        if (i !== -1) cur.splice(i, 1);else {
          if (!canBoth) cur = [];
          if (t && t.callIn) cur = cur.filter(function (c) {
            var o = typeOf(c);
            return !(o && o.callIn);
          }); // one picked type may take call-ins
          cur.push(k);
        }
        var rows = d.ciRows || [],
          stillCi = cur.some(function (c) {
            var o = typeOf(c);
            return !!(o && o.callIn);
          });
        var losesCi = !!ciType && !stillCi && rows.length > 0 && !!editOrig && payShiftIsTyped(editOrig);
        if (losesCi && !confirm("Remove the " + plural(rows.length, "call-in") + " from this shift?")) return;
        setD(function (x) {
          return _objectSpread(_objectSpread({}, x), {}, {
            types: cur,
            ciRows: losesCi ? [] : x.ciRows
          });
        });
      };
      var rows = d.ciRows || [];
      var rowProbs = rows.map(payCiRowProblem);
      var ciSum = ciType ? payCallInSummary(rows.map(function (row) {
        return payHM(row.h, row.m);
      }).filter(function (m) {
        return m !== null;
      }), ciType.callIn) : null;
      var running = !ciType ? null : rowProbs.some(Boolean) ? {
        text: "Fix the call-in times above.",
        color: amber
      } : ciSum.trips === 0 ? {
        text: "No call-ins - quiet night.",
        color: "var(--text-muted)"
      } : !ciSum.met ? {
        text: "Total in " + payFmtHM(ciSum.minutes) + DOT + "under " + payFmtHM(ciSum.threshold) + " - not paid",
        color: "var(--text-muted)"
      } : {
        text: "Total in " + payFmtHM(ciSum.minutes) + DOT + payFmtHM(ciSum.threshold) + " met - all " + payFmtHM(ciSum.minutes) + " paid",
        color: "var(--accent-green)"
      };
      var savedMin = (d.savedTrips || []).reduce(function (a, t) {
        return a + (t.minutes || 0);
      }, 0);
      var savedText = (d.savedTrips || []).map(function (t) {
        return payFmtHM(t.minutes) + " on " + dayLabel(t.date);
      }).join(", ");
      var dayOnly = picked.length > 0 && !ciType;
      return /*#__PURE__*/React.createElement("div", {
        className: "rvu-readable",
        style: S.page
      }, header, editFlagged && /*#__PURE__*/React.createElement("div", {
        style: _objectSpread(_objectSpread({}, S.card), {}, {
          border: "1px solid rgba(var(--edge-warning-rgb),0.4)",
          background: "var(--wash-warning-soft)"
        })
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 12,
          fontWeight: 700,
          color: amber
        }
      }, "Logged before Day/Night shifts"), /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 12,
          color: "var(--text-primary)",
          marginTop: 4,
          lineHeight: 1.5
        }
      }, dayLabel(editOrig.date) + DOT + editOrig.callHours + "h" + DOT + payShiftCallInWords(editOrig) + (savedMin ? " (" + payFmtHM(savedMin) + ")" : "")), /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 12,
          color: "var(--text-primary)",
          marginTop: 4,
          lineHeight: 1.5
        }
      }, "Pick Day, Night or both. It is re-priced with the " + ratesWord + ".")), siteCard, /*#__PURE__*/React.createElement("div", {
        style: S.card
      }, /*#__PURE__*/React.createElement("div", {
        style: S.fieldLabel
      }, "Shift"), /*#__PURE__*/React.createElement("div", {
        style: {
          display: "flex",
          gap: 6,
          flexWrap: types.length > 2 ? "wrap" : "nowrap"
        }
      }, types.map(function (t) {
        return chip(picked.indexOf(t.key) !== -1, t.label + DOT + t.hours + "h" + savedTag(t), function () {
          pickType(t.key);
        }, t.key, {
          minHeight: 44,
          minWidth: types.length > 2 ? "45%" : 0
        });
      })), canBoth && types.length > 1 && /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 11,
          color: "var(--text-muted)",
          marginTop: 6,
          lineHeight: 1.5
        }
      }, types.length > 2 ? "Pick one or more types. Each saves as a separate shift." : "Tap both for a day + night (two shifts)."), types.some(function (t) {
        return !!t.callIn;
      }) && /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 11,
          color: "var(--text-muted)",
          marginTop: 4,
          lineHeight: 1.5
        }
      }, "A night is dated by the day it starts (Fri night = Fri)."), shiftProbs.map(probLine)), ciType && /*#__PURE__*/React.createElement("div", {
        style: S.card
      }, /*#__PURE__*/React.createElement("div", {
        style: S.cardLabel
      }, "Call-ins"), /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 11,
          color: "var(--text-muted)",
          marginTop: 4,
          lineHeight: 1.5
        }
      }, maskText(money(ciType.callIn.hourly)) + "/hr for time in" + (ciType.callIn.thresholdMinutes > 0 ? ", once the night's total reaches " + payFmtHM(ciType.callIn.thresholdMinutes) + ". Under " + payFmtHM(ciType.callIn.thresholdMinutes) + " pays $0." : ".")), editFlagged && (d.savedTrips || []).length > 0 && /*#__PURE__*/React.createElement("div", {
        style: {
          marginTop: 8
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 11,
          color: "var(--text-muted)",
          lineHeight: 1.5
        }
      }, "Saved with this shift: " + savedText), /*#__PURE__*/React.createElement("button", {
        onClick: function onClick() {
          setD(function (x) {
            return payDraftUseSaved(x);
          });
        },
        style: btn({
          width: "100%",
          marginTop: 6,
          color: "var(--accent-sky)",
          border: "1px solid rgba(var(--edge-primary-rgb),0.3)"
        })
      }, "Use saved call-ins (" + payFmtHM(savedMin) + ")")), rows.map(function (row, i) {
        var probs = probsOf(i);
        return /*#__PURE__*/React.createElement("div", {
          key: i,
          style: {
            marginTop: 10,
            paddingTop: 10,
            borderTop: "1px solid var(--border-default)"
          }
        }, /*#__PURE__*/React.createElement("div", {
          style: {
            display: "flex",
            alignItems: "center",
            gap: 8
          }
        }, /*#__PURE__*/React.createElement("div", {
          style: {
            flex: 1,
            fontSize: 13,
            fontWeight: 700,
            color: "var(--text-bright)"
          }
        }, "Call-in " + (i + 1)), /*#__PURE__*/React.createElement("button", {
          onClick: function onClick() {
            setD(function (x) {
              return _objectSpread(_objectSpread({}, x), {}, {
                ciRows: (x.ciRows || []).filter(function (y, j) {
                  return j !== i;
                })
              });
            });
          },
          style: btn(danger)
        }, "Remove")), /*#__PURE__*/React.createElement("div", {
          style: {
            display: "flex",
            alignItems: "center",
            gap: 6,
            marginTop: 6
          }
        }, /*#__PURE__*/React.createElement("input", {
          type: "text",
          inputMode: "numeric",
          pattern: "[0-9]*",
          maxLength: 2,
          "aria-label": "Call-in " + (i + 1) + " hours",
          value: row.h,
          onChange: function onChange(e) {
            setCi(i, "h", e.target.value);
          },
          placeholder: "0",
          style: _objectSpread(_objectSpread({}, S.numberInput), {}, {
            width: 64,
            fontSize: 18,
            textAlign: "center"
          })
        }), /*#__PURE__*/React.createElement("span", {
          style: {
            fontSize: 12,
            color: "var(--text-muted)"
          }
        }, "h"), /*#__PURE__*/React.createElement("input", {
          type: "text",
          inputMode: "numeric",
          pattern: "[0-9]*",
          maxLength: 2,
          "aria-label": "Call-in " + (i + 1) + " minutes",
          value: row.m,
          onChange: function onChange(e) {
            setCi(i, "m", e.target.value);
          },
          placeholder: "00",
          style: _objectSpread(_objectSpread({}, S.numberInput), {}, {
            width: 64,
            fontSize: 18,
            textAlign: "center"
          })
        }), /*#__PURE__*/React.createElement("span", {
          style: {
            fontSize: 12,
            color: "var(--text-muted)"
          }
        }, "min")), probs.map(probLine));
      }), running && /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 12,
          fontWeight: 600,
          color: running.color,
          marginTop: 10
        }
      }, running.text), ciLongProbs.map(probLine), /*#__PURE__*/React.createElement("button", {
        onClick: function onClick() {
          setD(function (x) {
            return _objectSpread(_objectSpread({}, x), {}, {
              ciRows: (x.ciRows || []).concat([{
                h: "",
                m: ""
              }])
            });
          });
        },
        style: btn({
          width: "100%",
          marginTop: 10,
          color: "var(--accent-sky)",
          border: "1px solid rgba(var(--edge-primary-rgb),0.3)"
        })
      }, "+ Add call-in")), dayOnly && editFlagged && savedMin > 0 && /*#__PURE__*/React.createElement("div", {
        style: _objectSpread(_objectSpread({}, S.card), {}, {
          fontSize: 12,
          color: amber,
          lineHeight: 1.5
        })
      }, "The saved call-in (" + payFmtHM(savedMin) + ") is not paid on a " + picked.map(function (k) {
        return payTypeByKey(r, k).label;
      }).join(" + ") + " shift and is not kept."), noteCard, footer);
    }

    // ---- Legacy shift (unchanged rules) ----
    // Shift length: where the stipend period is shorter than a 24h shift
    // (weekend and holiday call), a stipend-period / 24h choice; the form
    // starts at payDefaultShiftHours for the day. Any other length is typed.
    var fullH = r ? payDefaultShiftHours(d.date, site, r) : null;
    var lenChoices = r && r.stipendHours < PAY_LONG_SHIFT_HOURS ? [r.stipendHours, PAY_LONG_SHIFT_HOURS] : null;
    var curH = payNum(d.callHours);
    var showHoursInput = !!r && (hoursOpen || (lenChoices ? lenChoices.indexOf(curH) === -1 : curH !== fullH));
    var pickLen = function pickLen(h) {
      setHoursOpen(false);
      setD(function (x) {
        return _objectSpread(_objectSpread({}, x), {}, {
          callHours: String(h),
          hoursSet: true
        });
      });
    };
    var went = d.events.length > 0;
    var setWent = function setWent(on) {
      if (on) {
        setD(function (x) {
          return _objectSpread(_objectSpread({}, x), {}, {
            events: x.events.concat([trip(x)])
          });
        });
        return;
      }
      var details = editOrig && (editOrig.events || []).length > 0 || d.events.some(function (e) {
        return e.hours !== "" || !!e.time || e.fee === false || e.clsSet || !!e.dn;
      });
      if (details && !confirm("Remove the call-in details from this shift?")) return;
      setMoreOpen({});
      setD(function (x) {
        return _objectSpread(_objectSpread({}, x), {}, {
          events: []
        });
      });
    };
    var rateLine = function rateLine(e) {
      if (!e.cls || !isYMD(e.date)) return "";
      if (e.clsSet) return "Rate type you picked: " + {
        wd: "Day",
        wn: "Night",
        we: "Weekend",
        hol: "Holiday"
      }[e.cls];
      if (site && site.deleted && e.cls !== "hol") return "Saved rate type: " + {
        wd: "Day",
        wn: "Night",
        we: "Weekend"
      }[e.cls];
      if (e.cls === "hol") return "Holiday rates (" + payHolidayName(e.date) + ")";
      if (e.cls === "we") return "Weekend rates (" + DAY_FULL[ymdWeekday(e.date)] + ")";
      if (r && r.hourlyWeekdayDay) return "Weekday rates (day and night pay the same)";
      return e.cls === "wd" ? "Weekday daytime rates (no hourly)" : "Weeknight rates";
    };
    return /*#__PURE__*/React.createElement("div", {
      className: "rvu-readable",
      style: S.page
    }, header, siteCard, /*#__PURE__*/React.createElement("div", {
      style: S.card
    }, r && lenChoices && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: S.fieldLabel
    }, "Shift length"), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 6
      }
    }, lenChoices.map(function (h) {
      return chip(!showHoursInput && curH === h, h + "h shift", function () {
        pickLen(h);
      }, "len" + h);
    }), chip(showHoursInput, "Other hours", function () {
      setHoursOpen(true);
    }, "lenOther")), showHoursInput && /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 8
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: S.fieldLabel
    }, "Hours on call"), /*#__PURE__*/React.createElement("input", {
      type: "text",
      inputMode: "decimal",
      value: d.callHours,
      onChange: function onChange(e) {
        var v = e.target.value;
        setD(function (x) {
          return _objectSpread(_objectSpread({}, x), {}, {
            callHours: v,
            hoursSet: true
          });
        });
      },
      placeholder: "0",
      style: _objectSpread(_objectSpread({}, S.numberInput), {}, {
        width: 110
      })
    }))), r && !lenChoices && /*#__PURE__*/React.createElement("div", null, !showHoursInput ? /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 8
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        fontSize: 13,
        color: "var(--text-primary)"
      }
    }, "Full shift: " + d.callHours + "h"), /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        setHoursOpen(true);
      },
      style: btn({
        minHeight: 44,
        fontSize: 12
      })
    }, "Change hours")) : /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: S.fieldLabel
    }, "Hours on call"), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 8,
        alignItems: "center"
      }
    }, /*#__PURE__*/React.createElement("input", {
      type: "text",
      inputMode: "decimal",
      value: d.callHours,
      onChange: function onChange(e) {
        var v = e.target.value;
        setD(function (x) {
          return _objectSpread(_objectSpread({}, x), {}, {
            callHours: v,
            hoursSet: true
          });
        });
      },
      placeholder: "0",
      style: _objectSpread(_objectSpread({}, S.numberInput), {}, {
        width: 110
      })
    }), /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        setHoursOpen(false);
        setD(function (x) {
          return _objectSpread(_objectSpread({}, x), {}, {
            callHours: String(fullH),
            hoursSet: false
          });
        });
      },
      style: btn()
    }, "Full " + fullH + "h")))), !r && shiftProbs.length === 0 && /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 12,
        color: "var(--text-faint)"
      }
    }, "Pick a site and a day."), shiftProbs.map(probLine)), (r || went) && /*#__PURE__*/React.createElement("div", {
      style: S.card
    }, /*#__PURE__*/React.createElement("label", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 10,
        minHeight: 48,
        fontSize: 15,
        fontWeight: 600,
        color: "var(--text-bright)",
        cursor: "pointer"
      }
    }, /*#__PURE__*/React.createElement("input", {
      type: "checkbox",
      checked: went,
      onChange: function onChange(e) {
        setWent(e.target.checked);
      },
      style: {
        width: 22,
        height: 22
      }
    }), "I went in to the hospital"), went && r && /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: "var(--text-muted)",
        lineHeight: 1.5
      }
    }, "Each time you go in is paid its own call-in fee" + (r.hourlyMinHours > 0 ? " and " + r.hourlyMinHours + "h minimum" : "") + "."), d.events.map(function (e, i) {
      var asks = payMidnightAsks(d.date, site, r);
      var askDN = payAsksDayNight(e.date, site, r) && !e.time && !e.clsSet;
      var pickType = !!(site && site.deleted) && !e.cls; // deleted site: the rate type must be picked
      var forced = e.clsSet || !!e.time || e.rel === "other" || e.rel === "next" && !asks || e.fee === false || pickType;
      var more = forced || !!moreOpen[i];
      var next = addDaysYMD(d.date, 1);
      var evProbs = probsOf(i).filter(function (p) {
        return !(p.code === "evCls" && e.rel === "");
      }).map(function (p) {
        return p.code === "evDate" && e.rel === "" ? {
          code: "midnight",
          ev: i,
          block: true
        } : p;
      });
      return /*#__PURE__*/React.createElement("div", {
        key: i,
        style: {
          marginTop: 12,
          paddingTop: 12,
          borderTop: "1px solid var(--border-default)"
        }
      }, d.events.length > 1 && /*#__PURE__*/React.createElement("div", {
        style: {
          display: "flex",
          alignItems: "center",
          gap: 8,
          marginBottom: 6
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          flex: 1,
          fontSize: 13,
          fontWeight: 700,
          color: "var(--text-bright)"
        }
      }, "Call-in " + (i + 1)), /*#__PURE__*/React.createElement("button", {
        onClick: function onClick() {
          setMoreOpen({});
          setD(function (x) {
            return _objectSpread(_objectSpread({}, x), {}, {
              events: x.events.filter(function (y, j) {
                return j !== i;
              })
            });
          });
        },
        style: btn(danger)
      }, "Remove")), /*#__PURE__*/React.createElement("div", {
        style: S.fieldLabel
      }, "Hours in the hospital"), /*#__PURE__*/React.createElement("input", {
        type: "text",
        inputMode: "decimal",
        value: e.hours,
        onChange: function onChange(ev) {
          setEvField(i, "hours", ev.target.value);
        },
        placeholder: "e.g. 2.5",
        style: _objectSpread(_objectSpread({}, S.numberInput), {}, {
          width: 110
        })
      }), (asks || e.rel === "") && /*#__PURE__*/React.createElement("div", {
        style: {
          marginTop: 10
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: S.fieldLabel
      }, "Did you go in before or after midnight?"), [["same", "Before midnight", d.date], ["next", "After midnight", next]].map(function (o) {
        var on = e.rel === o[0];
        return /*#__PURE__*/React.createElement("button", {
          key: o[0],
          onClick: function onClick() {
            setRel(i, o[0]);
          },
          style: btn(_objectSpread(_objectSpread({
            display: "block",
            width: "100%",
            textAlign: "left",
            marginTop: 6
          }, pick(on)), {}, {
            color: on ? "var(--accent-sky-soft)" : "var(--text-primary)"
          }))
        }, o[1] + DOT + dayLabel(o[2]) + DOT + maskText(cash(feeOn(o[2]))) + " fee");
      })), askDN && /*#__PURE__*/React.createElement("div", {
        style: {
          marginTop: 10
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: S.fieldLabel
      }, "When did you go in?"), /*#__PURE__*/React.createElement("div", {
        style: {
          display: "flex",
          gap: 6
        }
      }, chip(e.dn === "wd", "Day, 7 am - 5 pm", function () {
        setDn(i, "wd");
      }, "d"), chip(e.dn === "wn", "Night, 5 pm - 7 am", function () {
        setDn(i, "wn");
      }, "n")), /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 11,
          color: "var(--text-muted)",
          marginTop: 4,
          lineHeight: 1.5
        }
      }, (site ? site.name : "This site") + " pays hourly only at night, on weekends and holidays.")), rateLine(e) && /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 11,
          color: "var(--text-muted)",
          marginTop: 8
        }
      }, rateLine(e)), /*#__PURE__*/React.createElement("button", {
        onClick: function onClick() {
          if (!forced) setMoreOpen(_objectSpread(_objectSpread({}, moreOpen), {}, _defineProperty({}, i, !moreOpen[i])));
        },
        style: {
          background: "none",
          border: "none",
          padding: "8px 0",
          minHeight: 44,
          color: forced ? "var(--text-faint)" : "var(--accent-sky)",
          fontSize: 12,
          fontWeight: 600,
          cursor: forced ? "default" : "pointer"
        }
      }, more ? "Fewer options" : "More options"), more && /*#__PURE__*/React.createElement("div", {
        style: {
          padding: 10,
          borderRadius: 8,
          background: "var(--bg-inset)",
          border: "1px solid var(--border-default)"
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: S.fieldLabel
      }, "Start time (optional)"), /*#__PURE__*/React.createElement("div", {
        style: {
          display: "flex",
          gap: 8,
          alignItems: "center"
        }
      }, /*#__PURE__*/React.createElement("input", {
        type: "time",
        value: e.time,
        onChange: function onChange(ev) {
          setEvField(i, "time", ev.target.value);
        },
        style: S.dateInput
      }), e.time && /*#__PURE__*/React.createElement("button", {
        onClick: function onClick() {
          setEvField(i, "time", "");
        },
        style: btn()
      }, "Clear")), /*#__PURE__*/React.createElement("div", {
        style: _objectSpread(_objectSpread({}, S.fieldLabel), {}, {
          marginTop: 10
        })
      }, "Date of this call-in" + (isYMD(e.date) ? DOT + dayLabel(e.date) : "")), /*#__PURE__*/React.createElement("div", {
        style: {
          display: "flex",
          gap: 6
        }
      }, chip(e.rel === "same", "Shift day", function () {
        setRel(i, "same");
      }, "s"), chip(e.rel === "next", "Next day", function () {
        setRel(i, "next");
      }, "n"), chip(e.rel === "other", "Other", function () {
        setRel(i, "other");
      }, "o")), e.rel === "other" && /*#__PURE__*/React.createElement("input", {
        type: "date",
        value: e.date,
        onChange: function onChange(ev) {
          setEvField(i, "date", ev.target.value);
        },
        style: _objectSpread(_objectSpread({}, S.dateInput), {}, {
          marginTop: 6
        })
      }), /*#__PURE__*/React.createElement("label", {
        style: {
          display: "flex",
          alignItems: "center",
          gap: 10,
          minHeight: 44,
          fontSize: 13,
          color: "var(--text-primary)",
          cursor: "pointer",
          marginTop: 6
        }
      }, /*#__PURE__*/React.createElement("input", {
        type: "checkbox",
        checked: e.fee,
        onChange: function onChange() {
          setEv(i, function (x) {
            x.fee = !x.fee;
            return x;
          });
        },
        style: {
          width: 20,
          height: 20
        }
      }), "Call-in fee"), /*#__PURE__*/React.createElement("div", {
        style: _objectSpread(_objectSpread({}, S.fieldLabel), {}, {
          marginTop: 6
        })
      }, "Rate type"), pickType && /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 11,
          color: amber,
          marginBottom: 6,
          lineHeight: 1.5
        }
      }, "This site was deleted, so its weekend days are unknown - pick the rate type for this call-in."), /*#__PURE__*/React.createElement("div", {
        style: {
          display: "flex",
          gap: 6
        }
      }, CLS.map(function (c) {
        return chip(e.cls === c[0], c[1], function () {
          setEv(i, function (x) {
            x.cls = c[0];
            x.clsSet = true;
            return x;
          });
        }, c[0]);
      })), e.clsSet && /*#__PURE__*/React.createElement("button", {
        onClick: function onClick() {
          setEv(i, function (x, dd) {
            x.clsSet = false;
            return reEvent(x, dd);
          });
        },
        style: btn({
          minHeight: 44,
          padding: "0 10px",
          fontSize: 11,
          marginTop: 6
        })
      }, "Use auto")), evProbs.map(probLine));
    }), went && /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        setD(function (x) {
          return _objectSpread(_objectSpread({}, x), {}, {
            events: x.events.concat([trip(x)])
          });
        });
      },
      style: btn({
        width: "100%",
        marginTop: 10,
        color: "var(--accent-sky)",
        border: "1px solid rgba(var(--edge-primary-rgb),0.3)"
      })
    }, "+ Went in again")), noteCard, footer);
  };

  // ---- The rates editor forms (inside the site's block of the rates card) ----
  var renderLegacyRateForm = function renderLegacyRateForm(s) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 10,
        padding: 12,
        borderRadius: 10,
        border: "1px solid rgba(var(--edge-primary-rgb),0.3)",
        background: "var(--bg-inset)"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 12,
        fontWeight: 700,
        color: "var(--accent-sky)",
        marginBottom: 10
      }
    }, rateForm.editing ? rateForm.f.original ? "Edit the Original rates" : "Edit rate version" : "New rates - " + s.name), !rateForm.editing && styleToggle(s), rateForm.f.original ? /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: "var(--text-muted)",
        marginBottom: 10,
        lineHeight: 1.5
      }
    }, "Original rates - apply before " + (firstDated(s) ? fromLabel(firstDated(s).effective) : "any dated version") + ".") : /*#__PURE__*/React.createElement("div", {
      style: S.fieldGroup
    }, /*#__PURE__*/React.createElement("label", {
      style: S.fieldLabel
    }, "Starts on"), /*#__PURE__*/React.createElement("input", {
      type: "date",
      value: rateForm.f.effective,
      onChange: function onChange(e) {
        setField("effective", e.target.value);
      },
      style: S.dateInput
    })), RATE_FIELDS.map(function (rf) {
      var bad = rateForm.f[rf[0]] !== "" && fieldBad(rf[0]);
      return /*#__PURE__*/React.createElement("div", {
        key: rf[0],
        style: S.fieldGroup
      }, /*#__PURE__*/React.createElement("label", {
        style: S.fieldLabel
      }, rf[1]), /*#__PURE__*/React.createElement("input", {
        type: "text",
        inputMode: "decimal",
        value: rateForm.f[rf[0]],
        onChange: function onChange(e) {
          setField(rf[0], e.target.value);
        },
        placeholder: "0",
        style: _objectSpread(_objectSpread({}, S.numberInput), {}, {
          width: 160,
          border: bad ? "1px solid var(--ring-danger)" : "1px solid var(--border-default)"
        })
      }));
    }), /*#__PURE__*/React.createElement("label", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 10,
        minHeight: 44,
        fontSize: 13,
        color: "var(--text-primary)",
        cursor: "pointer",
        marginBottom: 8
      }
    }, /*#__PURE__*/React.createElement("input", {
      type: "checkbox",
      checked: rateForm.f.hourlyWeekdayDay,
      onChange: function onChange(e) {
        setField("hourlyWeekdayDay", e.target.checked);
      },
      style: {
        width: 20,
        height: 20
      }
    }), "Hourly also paid on weekday daytime (7 am - 5 pm)"), /*#__PURE__*/React.createElement("div", {
      style: S.fieldGroup
    }, /*#__PURE__*/React.createElement("label", {
      style: S.fieldLabel
    }, "Label (optional, e.g. Proposal)"), /*#__PURE__*/React.createElement("input", {
      type: "text",
      value: rateForm.f.label,
      onChange: function onChange(e) {
        setField("label", e.target.value);
      },
      style: _objectSpread(_objectSpread({}, S.searchInput), {}, {
        padding: "10px 12px"
      })
    })), formErr && /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: amber,
        marginBottom: 8,
        lineHeight: 1.5
      }
    }, formErr), rateForm.editing && /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: "var(--text-faint)",
        marginBottom: 8,
        lineHeight: 1.5
      }
    }, "Editing a version does not change shifts already recorded; after saving you'll be offered a re-price."), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 8
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: saveRate,
      className: "rvu-action",
      disabled: !formRate,
      style: btn(_objectSpread(_objectSpread({}, primary), {}, {
        flex: 1,
        opacity: formRate ? 1 : 0.4
      }))
    }, "Save"), /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        setRateForm(null);
      },
      style: btn()
    }, "Cancel")));
  };
  var firstDated = function firstDated(s) {
    return s.rates.filter(function (r) {
      return isYMD(r.effective);
    }).sort(byStartDesc).reverse()[0] || null;
  };
  var styleToggle = function styleToggle(s) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        marginBottom: 10
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: S.fieldLabel
    }, "Rate style"), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 6
      }
    }, chip(rateForm.kind === "typed", "Shift types", function () {
      switchStyle(s, "typed");
    }, "typed"), chip(rateForm.kind === "legacy", "Stipend + call-in fees", function () {
      switchStyle(s, "legacy");
    }, "legacy")));
  };
  var renderTypedRateForm = function renderTypedRateForm(s) {
    var f = rateForm.f,
      err = typedRes && typedRes.errors.length ? typedRes.errors[0] : "";
    var setT = function setT(i, k, v) {
      setForm(function (ff) {
        return _objectSpread(_objectSpread({}, ff), {}, {
          types: ff.types.map(function (t, j) {
            return j === i ? _objectSpread(_objectSpread({}, t), {}, _defineProperty({}, k, v)) : t;
          })
        });
      });
    };
    var numIn = function numIn(i, k, width, ph) {
      return /*#__PURE__*/React.createElement("input", {
        type: "text",
        inputMode: "decimal",
        value: f.types[i][k],
        onChange: function onChange(e) {
          setT(i, k, e.target.value);
        },
        placeholder: ph || "0",
        style: _objectSpread(_objectSpread({}, S.numberInput), {}, {
          width: width || 110
        })
      });
    };
    return /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 10,
        padding: 12,
        borderRadius: 10,
        border: "1px solid rgba(var(--edge-primary-rgb),0.3)",
        background: "var(--bg-inset)"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 12,
        fontWeight: 700,
        color: "var(--accent-sky)",
        marginBottom: 10
      }
    }, rateForm.editing ? f.original ? "Edit the Original rates" : "Edit rates" : "New rates - " + s.name), !rateForm.editing && styleToggle(s), f.original ? /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: "var(--text-muted)",
        marginBottom: 10,
        lineHeight: 1.5
      }
    }, "Original rates - apply before " + (firstDated(s) ? fromLabel(firstDated(s).effective) : "any dated version") + ".") : /*#__PURE__*/React.createElement("div", {
      style: S.fieldGroup
    }, /*#__PURE__*/React.createElement("label", {
      style: S.fieldLabel
    }, "Starts on"), /*#__PURE__*/React.createElement("input", {
      type: "date",
      value: f.effective,
      onChange: function onChange(e) {
        setField("effective", e.target.value);
      },
      style: S.dateInput
    })), /*#__PURE__*/React.createElement("div", {
      style: S.fieldGroup
    }, /*#__PURE__*/React.createElement("label", {
      style: S.fieldLabel
    }, "Label (optional)"), /*#__PURE__*/React.createElement("input", {
      type: "text",
      value: f.label,
      onChange: function onChange(e) {
        setField("label", e.target.value);
      },
      style: _objectSpread(_objectSpread({}, S.searchInput), {}, {
        padding: "10px 12px"
      })
    })), /*#__PURE__*/React.createElement("div", {
      style: S.fieldLabel
    }, "Shift types"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 12,
        color: "var(--text-muted)",
        lineHeight: 1.5
      }
    }, "Use a decimal point for amounts, for example 40.50 or 1,200.50."), f.types.map(function (t, i) {
      var parsed = payTypeFromForm(t);
      return /*#__PURE__*/React.createElement("div", {
        key: t.key,
        style: {
          marginTop: 8,
          padding: 10,
          borderRadius: 8,
          border: "1px solid var(--border-default)"
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          display: "flex",
          flexWrap: "wrap",
          gap: 8,
          alignItems: "center"
        }
      }, /*#__PURE__*/React.createElement("input", {
        type: "text",
        value: t.label,
        onChange: function onChange(e) {
          setT(i, "label", e.target.value);
        },
        placeholder: "Name (e.g. Day)",
        style: _objectSpread(_objectSpread({}, S.searchInput), {}, {
          flex: "1 1 10rem",
          padding: "10px 12px"
        })
      }), f.types.length > 1 && /*#__PURE__*/React.createElement("button", {
        onClick: function onClick() {
          setForm(function (ff) {
            return _objectSpread(_objectSpread({}, ff), {}, {
              types: ff.types.filter(function (y, j) {
                return j !== i;
              })
            });
          });
        },
        style: btn(danger)
      }, "Remove")), /*#__PURE__*/React.createElement("div", {
        style: {
          display: "flex",
          gap: 12,
          marginTop: 8,
          flexWrap: "wrap"
        }
      }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
        style: S.fieldLabel
      }, "Hours"), numIn(i, "hours", 72, "12")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
        style: S.fieldLabel
      }, "Flat $"), numIn(i, "flat", 120)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
        style: S.fieldLabel
      }, "Stipend $"), numIn(i, "stipend", 100))), payAmountText(t.stipend) > 0 && /*#__PURE__*/React.createElement("div", {
        style: {
          marginTop: 8
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: S.fieldLabel
      }, "Stipend name (prints on its pay line)"), /*#__PURE__*/React.createElement("input", {
        type: "text",
        value: t.stipendLabel,
        onChange: function onChange(e) {
          setT(i, "stipendLabel", e.target.value);
        },
        placeholder: "e.g. Trauma",
        style: _objectSpread(_objectSpread({}, S.searchInput), {}, {
          padding: "10px 12px"
        })
      })), /*#__PURE__*/React.createElement("label", {
        style: {
          display: "flex",
          alignItems: "center",
          gap: 10,
          minHeight: 44,
          fontSize: 13,
          color: "var(--text-primary)",
          cursor: "pointer",
          marginTop: 4
        }
      }, /*#__PURE__*/React.createElement("input", {
        type: "checkbox",
        checked: !!t.ci,
        onChange: function onChange(e) {
          setT(i, "ci", e.target.checked);
        },
        style: {
          width: 20,
          height: 20
        }
      }), "Pays time in the hospital"), t.ci && /*#__PURE__*/React.createElement("div", {
        style: {
          paddingLeft: 4
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          display: "flex",
          gap: 12,
          alignItems: "flex-end",
          flexWrap: "wrap"
        }
      }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
        style: S.fieldLabel
      }, "$/hr"), numIn(i, "hourly", 110)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
        style: S.fieldLabel
      }, "Paid once in"), /*#__PURE__*/React.createElement("div", {
        style: {
          display: "flex",
          alignItems: "center",
          gap: 6
        }
      }, /*#__PURE__*/React.createElement("input", {
        type: "text",
        inputMode: "numeric",
        pattern: "[0-9]*",
        maxLength: 2,
        "aria-label": "Threshold hours",
        value: t.thrH,
        onChange: function onChange(e) {
          setT(i, "thrH", e.target.value);
        },
        placeholder: "0",
        style: _objectSpread(_objectSpread({}, S.numberInput), {}, {
          width: 56,
          textAlign: "center"
        })
      }), /*#__PURE__*/React.createElement("span", {
        style: {
          fontSize: 12,
          color: "var(--text-muted)"
        }
      }, "h"), /*#__PURE__*/React.createElement("input", {
        type: "text",
        inputMode: "numeric",
        pattern: "[0-9]*",
        maxLength: 2,
        "aria-label": "Threshold minutes",
        value: t.thrM,
        onChange: function onChange(e) {
          setT(i, "thrM", e.target.value);
        },
        placeholder: "00",
        style: _objectSpread(_objectSpread({}, S.numberInput), {}, {
          width: 56,
          textAlign: "center"
        })
      }), /*#__PURE__*/React.createElement("span", {
        style: {
          fontSize: 12,
          color: "var(--text-muted)"
        }
      }, "min")))), /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 11,
          color: "var(--text-faint)",
          marginTop: 4,
          lineHeight: 1.5
        }
      }, "Counted across the night: the trips are added up and paid in full once the total reaches this. 0:00 = paid from the first minute.")), /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 12,
          color: "var(--text-primary)",
          fontFamily: "JetBrains Mono",
          marginTop: 8,
          lineHeight: 1.5
        }
      }, payTypePreview(parsed)));
    }), /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        setForm(function (ff) {
          return _objectSpread(_objectSpread({}, ff), {}, {
            types: ff.types.concat([{
              key: payNewTypeKey(),
              label: "",
              hours: "",
              flat: "",
              stipend: "",
              stipendLabel: "",
              ci: false,
              hourly: "",
              thrH: "",
              thrM: ""
            }])
          });
        });
      },
      style: btn({
        width: "100%",
        marginTop: 10,
        color: "var(--accent-sky)",
        border: "1px solid rgba(var(--edge-primary-rgb),0.3)"
      })
    }, "+ Add shift type"), err && /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: amber,
        marginTop: 8,
        lineHeight: 1.5
      }
    }, err), rateForm.editing && /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: "var(--text-faint)",
        marginTop: 8,
        lineHeight: 1.5
      }
    }, "Renaming a type keeps its place; recorded shifts change only through the re-price you'll be offered after saving."), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 8,
        marginTop: 10
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: saveRate,
      className: "rvu-action",
      disabled: !typedRes || !typedRes.version,
      style: btn(_objectSpread(_objectSpread({}, primary), {}, {
        flex: 1,
        opacity: typedRes && typedRes.version ? 1 : 0.4
      }))
    }, "Save"), /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        setRateForm(null);
      },
      style: btn()
    }, "Cancel")));
  };
  // Version row status (d1): dates by string slicing, never new Date().
  var versionStatus = function versionStatus(r, cur, newer) {
    if (r.effective === null) return r === cur ? "Original - current" : "Original - before " + (newer ? payVersionDateLabel(newer) : "");
    if (r === cur) return "From " + payDateLabel(r.effective) + " - current";
    if (payEffKey(r) > today) return "From " + payDateLabel(r.effective) + " - starts later";
    return "From " + payDateLabel(r.effective) + " - replaced " + (newer ? payVersionDateLabel(newer) : "");
  };
  // One split bucket line (utils.js payBucketInLine: Home, the year block and
  // the expanded month share the words).
  var nightsLine = payBucketInLine;
  var countsLine = function countsLine(x) {
    return x.split.map(function (b) {
      return b.label + " " + b.shifts;
    }).concat(x.needsType ? [x.needsType + " need" + (x.needsType === 1 ? "s" : "") + " type"] : []).join(DOT);
  };

  // Park the shift form in App's memory-only ref while it is changed
  // (utils.js payDraftDirty), so a tab switch does not throw away what was
  // typed (Log's draft precedent). Runs only after a render that committed;
  // Save, Delete and Cancel null the draft, which clears the ref.
  useEffect(function () {
    if (!keep) return;
    keep.current = payDraftDirty(draft, draftInit, draftBase) ? {
      draft: draft,
      draftInit: draftInit,
      draftBase: draftBase,
      editOrig: editOrig,
      hoursOpen: hoursOpen,
      moreOpen: moreOpen,
      sites: data.paySites
    } : null;
  }, [draft, draftInit, draftBase, editOrig, hoursOpen, moreOpen, data.paySites]);

  // Every hook is declared above this line (CLAUDE.md: hooks before any
  // conditional return).
  if (draft) return renderForm();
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
      marginBottom: 0,
      flex: 1
    })
  }, "Call Pay"), eyeBtn), typedOffers.length > 0 && !typedOfferHidden && /*#__PURE__*/React.createElement("div", {
    style: _objectSpread(_objectSpread({}, S.card), {}, {
      border: "1px solid rgba(var(--edge-primary-rgb),0.4)",
      background: "var(--wash-primary-soft)"
    })
  }, /*#__PURE__*/React.createElement("div", {
    style: S.cardLabel
  }, "New Day/Night rates"), typedOffers.map(function (o) {
    var from = fromLabel(payBuiltInFrom(o.def)),
      v = payBuiltInVersion(o.def),
      p = o.plan;
    var origV = p.original ? o.site.rates.filter(function (r) {
        return r.id === p.original;
      })[0] : null,
      inForce = rateInForce(o.site, payBuiltInFrom(o.def));
    return /*#__PURE__*/React.createElement("div", {
      key: o.site.id,
      style: {
        fontSize: 12,
        color: "var(--text-primary)",
        marginTop: 6,
        lineHeight: 1.5
      }
    }, o.site.name + ": new Day/Night rates from " + from + " - " + maskText(versionSummary(v)) + ". " + (origV ? "Your " + o.site.name + " rates from " + from + (origV.label ? " (" + origV.label + ")" : "") + " become the Original rates. " : inForce ? "Your " + o.site.name + " rates from " + fromLabel(inForce.effective) + " still apply before " + from + ". " : "") + "Recorded shifts keep their pay; " + (p.needType ? plural(p.needType, "shift") + " from " + from + " will need Day or Night and leave the totals until set." : "none of them needs a type."));
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8,
      marginTop: 10
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: useTypedRates,
    style: btn(_objectSpread(_objectSpread({}, primary), {}, {
      flex: 1
    }))
  }, "Use new rates"), /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      setTypedOfferHidden(true);
    },
    style: btn()
  }, "Not now"))), needsType > 0 && !typeCardHidden && /*#__PURE__*/React.createElement("div", {
    style: _objectSpread(_objectSpread({}, S.card), {}, {
      border: "1px solid rgba(var(--edge-warning-rgb),0.4)",
      background: "var(--wash-warning-soft)"
    })
  }, /*#__PURE__*/React.createElement("div", {
    style: S.cardLabel
  }, "Day or Night"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: "var(--text-primary)",
      marginTop: 6,
      lineHeight: 1.5
    }
  }, plural(needsType, "shift") + " " + (needsType === 1 ? "was" : "were") + " logged before Day/Night shifts. " + (needsType === 1 ? "It is" : "They are") + " left out of your totals until you set Day or Night."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8,
      marginTop: 10
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: reviewFlagged,
    style: btn(_objectSpread(_objectSpread({}, primary), {}, {
      flex: 1
    }))
  }, "Review " + plural(needsType, "shift")), /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      setTypeCardHidden(true);
    },
    style: btn()
  }, "Not now"))), offers.length > 0 && !offerHidden && /*#__PURE__*/React.createElement("div", {
    style: _objectSpread(_objectSpread({}, S.card), {}, {
      border: "1px solid rgba(var(--edge-primary-rgb),0.4)",
      background: "var(--wash-primary-soft)"
    })
  }, /*#__PURE__*/React.createElement("div", {
    style: S.cardLabel
  }, "Built-in rates"), offers.map(function (o) {
    return /*#__PURE__*/React.createElement("div", {
      key: o.site.id,
      style: {
        fontSize: 12,
        color: "var(--text-primary)",
        marginTop: 6,
        lineHeight: 1.5
      }
    }, o.site.name + ": no paying rates from " + fromLabel(payBuiltInFrom(o.def)) + (o.plan.later ? " until " + o.plan.later : "") + ".");
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8,
      marginTop: 10
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: useBuiltIns,
    style: btn(_objectSpread(_objectSpread({}, primary), {}, {
      flex: 1
    }))
  }, "Use built-in rates"), /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      setOfferHidden(true);
    },
    style: btn()
  }, "Not now"))), creditOffers.length > 0 && !creditHidden && /*#__PURE__*/React.createElement("div", {
    style: _objectSpread(_objectSpread({}, S.card), {}, {
      border: "1px solid rgba(var(--edge-warning-rgb),0.4)",
      background: "var(--wash-warning-soft)"
    })
  }, /*#__PURE__*/React.createElement("div", {
    style: S.cardLabel
  }, "Built-in credit rule"), creditOffers.map(function (o) {
    return /*#__PURE__*/React.createElement("div", {
      key: o.site.id,
      style: {
        fontSize: 12,
        color: "var(--text-primary)",
        marginTop: 6,
        lineHeight: 1.5
      }
    }, o.site.name + ": the built-in " + o.def.name + " rule gives call cases from " + fromLabel(CALL_NO_CREDIT_FROM) + " no wRVU credit. This site still credits them.");
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8,
      marginTop: 10
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: applyCreditRule,
    style: btn(_objectSpread(_objectSpread({}, primary), {}, {
      flex: 1
    }))
  }, "Use no credit"), /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      setCreditHidden(true);
    },
    style: btn()
  }, "Not now"))), /*#__PURE__*/React.createElement("div", {
    style: S.card
  }, /*#__PURE__*/React.createElement("div", {
    style: S.cardLabel
  }, "Call shifts"), sites.length === 0 ? /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: "var(--text-muted)",
      marginTop: 6,
      lineHeight: 1.5
    }
  }, "Add a site and its rates below to get started."), /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      upd(function (prev) {
        return payLoadBuiltIns(prev);
      });
    },
    style: btn({
      width: "100%",
      marginTop: 10,
      color: "var(--accent-sky)",
      border: "1px solid rgba(var(--edge-primary-rgb),0.3)"
    })
  }, "Load Davenport / Silvis general surgery rates")) : /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("button", {
    onClick: openNew,
    style: btn(_objectSpread(_objectSpread({}, primary), {}, {
      width: "100%",
      marginTop: 10,
      minHeight: 50,
      fontSize: 15
    }))
  }, "+ New shift"), recent.length === 0 ? /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: "var(--text-faint)",
      marginTop: 10
    }
  }, "No shifts logged yet.") : /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: flagOnly && flaggedList.length ? amber : "var(--text-muted)",
      marginBottom: 2
    }
  }, flagOnly && flaggedList.length ? "Need a type (" + flaggedList.length + ")" : allShifts ? "All shifts (" + shifts.length + ")" : "Recent"), recent.map(function (s) {
    var p = computeShiftPay(s),
      flagged = payShiftNeedsType(s, sites),
      typedS = payShiftIsTyped(s);
    return /*#__PURE__*/React.createElement("div", {
      key: s.id,
      style: {
        display: "flex",
        alignItems: "center",
        gap: 8,
        borderTop: "1px solid rgba(var(--edge-divider-rgb),0.4)"
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        openEdit(s, false);
      },
      style: {
        flex: 1,
        minWidth: 0,
        minHeight: 48,
        textAlign: "left",
        background: "none",
        border: "none",
        padding: "4px 0",
        cursor: "pointer"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 13,
        fontWeight: 600,
        color: "var(--text-primary)",
        overflow: "hidden",
        textOverflow: "ellipsis",
        whiteSpace: "nowrap"
      }
    }, shortDay(s.date) + DOT + shiftSiteName(s) + typeTag(s), flagged ? FLAG_TAG : null), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: flagged ? amber : "var(--text-muted)",
        fontFamily: "JetBrains Mono"
      }
    }, flagged ? s.callHours + "h" + DOT + "(Set Day or Night)" : rowDetail(s, p), staleTag(s))), flagged ? /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        openEdit(s, false);
      },
      style: btn({
        color: amber,
        border: "1px solid rgba(var(--edge-warning-rgb),0.4)"
      })
    }, "Set type") : !typedS || s.rates.shiftType.callIn ? /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        openEdit(s, true);
      },
      style: btn()
    }, "+ Call-in") : null);
  }), flagOnly && flaggedList.length > 0 && /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      setFlagOnly(false);
    },
    style: btn({
      width: "100%",
      marginTop: 6
    })
  }, "Show all shifts"), !(flagOnly && flaggedList.length) && shifts.length > 5 && /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      setAllShifts(!allShifts);
    },
    style: btn({
      width: "100%",
      marginTop: 6
    })
  }, allShifts ? "Show recent only" : "Show all " + shifts.length + " shifts")))), totals && /*#__PURE__*/React.createElement("div", {
    style: S.card
  }, /*#__PURE__*/React.createElement("div", {
    style: S.cardLabel
  }, "Totals"), payYears.length > 1 && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 6,
      marginTop: 8,
      flexWrap: "wrap"
    }
  }, payYears.map(function (y) {
    return chip(y === yr, y, function () {
      setPayYear(y);
      setOpenMonth("");
    }, y);
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "baseline",
      gap: 8,
      marginTop: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: "var(--text-muted)"
    }
  }, yr + DOT + plural(totals.shifts, "shift") + DOT + plural(totals.callIns, "call-in")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 18,
      fontWeight: 700,
      fontFamily: "JetBrains Mono",
      color: "var(--accent-green)",
      flexShrink: 0
    }
  }, paid(totals.total))), totals.split.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 6
    }
  }, totals.split.map(function (b) {
    return /*#__PURE__*/React.createElement("div", {
      key: b.key || "other",
      style: {
        paddingLeft: 8
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        justifyContent: "space-between",
        gap: 8,
        fontSize: 12,
        color: "var(--text-primary)",
        lineHeight: 1.6
      }
    }, /*#__PURE__*/React.createElement("span", null, b.label + DOT + plural(b.shifts, "shift")), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: "JetBrains Mono"
      }
    }, paid(b.total))), b.ciShifts > 0 && /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: "var(--text-muted)",
        paddingLeft: 10
      }
    }, nightsLine(b)));
  })), totals.needsType > 0 && /*#__PURE__*/React.createElement("button", {
    onClick: reviewFlagged,
    style: {
      display: "flex",
      justifyContent: "space-between",
      width: "100%",
      background: "none",
      border: "none",
      padding: "6px 0 2px 8px",
      minHeight: 44,
      fontSize: 12,
      color: amber,
      cursor: "pointer",
      textAlign: "left"
    }
  }, /*#__PURE__*/React.createElement("span", null, plural(totals.needsType, "shift") + " need" + (totals.needsType === 1 ? "s" : "") + " a type - not counted"), /*#__PURE__*/React.createElement("span", null, "\u203A")), totals.months.map(function (m) {
    var open = openMonth === m.key;
    return /*#__PURE__*/React.createElement("div", {
      key: m.key,
      style: {
        borderTop: "1px solid rgba(var(--edge-divider-rgb),0.4)",
        marginTop: 6
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        setOpenMonth(open ? "" : m.key);
      },
      style: {
        width: "100%",
        minHeight: 48,
        display: "flex",
        alignItems: "center",
        gap: 8,
        background: "none",
        border: "none",
        padding: "4px 0",
        cursor: "pointer",
        textAlign: "left"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 12,
        fontSize: 12,
        color: "var(--text-faint)"
      }
    }, open ? "\u25BE" : "\u25B8"), /*#__PURE__*/React.createElement("span", {
      style: {
        flex: 1,
        fontSize: 14,
        fontWeight: 600,
        color: "var(--text-primary)"
      }
    }, monthLabel(m.key)), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 11,
        color: "var(--text-muted)"
      }
    }, plural(m.shifts, "shift")), /*#__PURE__*/React.createElement("span", {
      style: {
        minWidth: 88,
        textAlign: "right",
        fontSize: 13,
        fontWeight: 600,
        fontFamily: "JetBrains Mono",
        color: "var(--text-bright)"
      }
    }, paid(m.total))), !open && (m.split.length > 0 || m.needsType > 0) && /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: m.needsType ? amber : "var(--text-muted)",
        padding: "0 0 6px 20px"
      }
    }, countsLine(m)), open && /*#__PURE__*/React.createElement("div", {
      style: {
        padding: "0 0 8px 20px"
      }
    }, m.split.map(function (b) {
      return /*#__PURE__*/React.createElement("div", {
        key: b.key || "other",
        style: {
          fontSize: 11,
          color: "var(--text-primary)",
          lineHeight: 1.6
        }
      }, b.label + " " + b.shifts + DOT + paid(b.total), b.ciShifts > 0 ? /*#__PURE__*/React.createElement("span", {
        style: {
          color: "var(--text-muted)"
        }
      }, DOT + nightsLine(b)) : null);
    }), m.needsType > 0 && /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: amber,
        lineHeight: 1.6
      }
    }, plural(m.needsType, "shift") + " need" + (m.needsType === 1 ? "s" : "") + " a type - open " + (m.needsType === 1 ? "it" : "them") + " to set Day or Night."), m.sites.length > 1 && /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: "var(--text-muted)",
        lineHeight: 1.6,
        marginBottom: 4
      }
    }, m.sites.map(function (st) {
      return st.name + (st.deleted ? " (deleted)" : "") + " " + paid(st.total) + " (" + st.shifts + ")";
    }).join(DOT)), m.unpriced > 0 && /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: amber,
        marginBottom: 4
      }
    }, plural(m.unpriced, "shift") + " could not be priced - open " + (m.unpriced === 1 ? "it" : "them") + " to check."), m.list.map(function (s) {
      var p = computeShiftPay(s),
        flagged = payShiftNeedsType(s, sites),
        tail = flagged ? "Set Day or Night" : payShiftCallInWords(s);
      return /*#__PURE__*/React.createElement("button", {
        key: s.id,
        onClick: function onClick() {
          openEdit(s, false);
        },
        style: {
          width: "100%",
          minHeight: 44,
          display: "flex",
          alignItems: "center",
          gap: 8,
          background: "none",
          border: "none",
          borderTop: "1px solid rgba(var(--edge-divider-rgb),0.25)",
          padding: "2px 0",
          cursor: "pointer",
          textAlign: "left"
        }
      }, /*#__PURE__*/React.createElement("span", {
        style: {
          flex: 1,
          minWidth: 0,
          fontSize: 12,
          color: flagged ? amber : "var(--text-primary)",
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap"
        }
      }, shortDay(s.date) + DOT + shiftSiteName(s) + typeTag(s) + (tail ? DOT + tail : "")), staleTag(s), /*#__PURE__*/React.createElement("span", {
        style: {
          fontSize: 12,
          fontFamily: "JetBrains Mono",
          color: "var(--text-muted)",
          flexShrink: 0
        }
      }, flagged ? "-" : p ? paid(p.total) : "?"));
    })));
  })), /*#__PURE__*/React.createElement("div", {
    ref: ratesCardRef,
    style: S.card
  }, /*#__PURE__*/React.createElement("div", {
    style: S.cardLabel
  }, "Call pay rates"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: "var(--text-muted)",
      marginTop: 4,
      lineHeight: 1.5
    }
  }, "Each site keeps dated rate versions - when rates change, add a new version instead of overwriting. Recorded shifts keep the rates they were saved with."), sites.length === 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: "var(--text-faint)",
      padding: "10px 0"
    }
  }, "No sites yet."), sites.map(function (s) {
    var cur = rateInForce(s, today);
    var sorted = s.rates.slice().sort(byStartDesc);
    var wd = s.weekendDays || [];
    return /*#__PURE__*/React.createElement("div", {
      key: s.id,
      style: {
        marginTop: 12,
        paddingTop: 12,
        borderTop: "1px solid var(--border-default)"
      }
    }, renaming === s.id ? /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexWrap: "wrap",
        gap: 8,
        alignItems: "center"
      }
    }, /*#__PURE__*/React.createElement("input", {
      type: "text",
      value: renameDraft,
      onChange: function onChange(e) {
        setRenameDraft(e.target.value);
      },
      autoFocus: true,
      style: _objectSpread(_objectSpread({}, S.searchInput), {}, {
        flex: "1 1 10rem",
        padding: "10px 12px"
      })
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 8
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        saveRename(s.id);
      },
      className: "rvu-action",
      disabled: !renameDraft.trim() || nameTaken(renameDraft, s.id),
      style: btn(_objectSpread(_objectSpread({}, primary), {}, {
        opacity: renameDraft.trim() && !nameTaken(renameDraft, s.id) ? 1 : 0.4
      }))
    }, "Save"), /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        setRenaming(null);
        setRenameDraft("");
      },
      style: btn()
    }, "Cancel"))) : /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 8,
        alignItems: "center"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0,
        fontSize: 15,
        fontWeight: 700,
        color: "var(--text-bright)",
        overflow: "hidden",
        textOverflow: "ellipsis",
        whiteSpace: "nowrap"
      }
    }, s.name), /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        setRenaming(s.id);
        setRenameDraft(s.name);
      },
      style: btn()
    }, "Rename"), /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        deleteSite(s);
      },
      style: btn(danger)
    }, "Delete")), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: "var(--text-muted)",
        marginTop: 10,
        marginBottom: 6
      }
    }, "Weekend days (weekend call-in fee and weekend hourly)"), /*#__PURE__*/React.createElement("div", {
      style: {
        containerType: "inline-size"
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "rvu-weekdays"
    }, DAYS.map(function (dn, d) {
      var on = wd.indexOf(d) !== -1;
      return /*#__PURE__*/React.createElement("button", {
        key: dn,
        onClick: function onClick() {
          toggleWeekend(s.id, d);
        },
        "aria-label": DAY_FULL[d],
        "aria-pressed": on,
        style: btn({
          minWidth: 44,
          minHeight: 44,
          padding: 0,
          fontSize: 12,
          border: on ? "1px solid rgba(var(--edge-primary-rgb),0.6)" : "1px solid var(--border-default)",
          background: on ? "var(--wash-primary-selected)" : "transparent",
          color: on ? "var(--accent-sky-soft)" : "var(--text-faint)"
        })
      }, dn);
    }))), builtInDefOf[s.id] && wd.slice().sort().join(",") !== builtInDefOf[s.id].weekendDays.slice().sort().join(",") && /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: "var(--text-muted)",
        marginTop: 6,
        lineHeight: 1.5
      }
    }, "The built-in " + builtInDefOf[s.id].name + " rates count " + dayList(builtInDefOf[s.id].weekendDays) + " as weekend days."), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: "var(--text-muted)",
        marginTop: 10,
        marginBottom: 6
      }
    }, "Call cases logged here"), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 6
      }
    }, [[true, "Earn wRVU credit"], [false, "No wRVU credit"]].map(function (c) {
      var on = s.casesEarnRVU !== false === c[0];
      return /*#__PURE__*/React.createElement("button", {
        key: c[1],
        onClick: function onClick() {
          setSiteCredit(s, c[0]);
        },
        style: btn({
          flex: 1,
          padding: "0 8px",
          fontSize: 12,
          border: on ? "1px solid rgba(var(--edge-primary-rgb),0.6)" : "1px solid var(--border-default)",
          background: on ? "var(--wash-primary-selected)" : "transparent",
          color: on ? "var(--accent-sky-soft)" : "var(--text-faint)"
        })
      }, c[1]);
    })), s.casesEarnRVU === false && /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: "var(--text-muted)",
        marginTop: 6,
        lineHeight: 1.5
      }
    }, "Call cases dated " + fromLabel(CALL_NO_CREDIT_FROM) + " or later are logged with no wRVU credit; earlier ones earn credit."), creditOfferOf[s.id] && /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: amber,
        marginTop: 6,
        lineHeight: 1.5
      }
    }, "The built-in " + creditOfferOf[s.id].def.name + " rule is no wRVU credit for call cases from " + fromLabel(CALL_NO_CREDIT_FROM) + " - tap No wRVU credit if that applies here."), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 10
      }
    }, sorted.length === 0 && /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 12,
        color: "var(--text-faint)",
        padding: "6px 0"
      }
    }, "No rates yet - add the first version."), sorted.map(function (r, i) {
      var newer = sorted[i - 1],
        typedV = payRateIsTyped(r);
      return /*#__PURE__*/React.createElement("div", {
        key: r.id,
        style: {
          padding: "8px 0",
          borderTop: "1px solid rgba(var(--edge-divider-rgb),0.4)"
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 12,
          fontWeight: 600,
          color: r === cur ? "var(--accent-green-soft)" : "var(--text-muted)"
        }
      }, versionStatus(r, cur, newer) + (r.label ? " (" + r.label + ")" : "")), typedV ? payRateTypes(r).map(function (t) {
        return /*#__PURE__*/React.createElement("div", {
          key: t.key,
          style: {
            fontSize: 12,
            color: "var(--text-primary)",
            fontFamily: "JetBrains Mono",
            marginTop: 3,
            lineHeight: 1.5
          }
        }, maskText(payTypePreview(t)));
      }) : /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 12,
          color: "var(--text-primary)",
          fontFamily: "JetBrains Mono",
          marginTop: 3,
          lineHeight: 1.5
        }
      }, maskText(versionSummary(r))), /*#__PURE__*/React.createElement("div", {
        style: {
          display: "flex",
          gap: 8,
          marginTop: 6
        }
      }, /*#__PURE__*/React.createElement("button", {
        onClick: function onClick() {
          openRateForm(s, r);
        },
        style: btn()
      }, "Edit"), /*#__PURE__*/React.createElement("button", {
        onClick: function onClick() {
          deleteRate(s, r);
        },
        style: btn(danger)
      }, "Delete")));
    })), repriceOffer && repriceOffer.siteIds.indexOf(s.id) !== -1 && staleFor(s).length > 0 && /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 10,
        padding: 12,
        borderRadius: 10,
        border: "1px solid rgba(var(--edge-warning-rgb),0.4)",
        background: "var(--wash-warning-soft)"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 12,
        color: "var(--text-primary)",
        lineHeight: 1.5
      }
    }, plural(staleFor(s).length, "recorded shift") + " (" + dateRange(staleFor(s)) + ") use rates that differ from the version now in force for their dates."), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 8,
        marginTop: 8
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        repriceSite(s);
      },
      style: btn(_objectSpread(_objectSpread({}, primary), {}, {
        flex: 1
      }))
    }, "Re-price " + plural(staleFor(s).length, "shift")), /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        dropOffer(s.id);
      },
      style: btn()
    }, "Not now"))), rateForm && rateForm.siteId === s.id ? rateForm.kind === "typed" ? renderTypedRateForm(s) : renderLegacyRateForm(s) : /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        openRateForm(s, null);
      },
      style: btn({
        marginTop: 8,
        width: "100%",
        color: "var(--accent-sky)",
        border: "1px solid rgba(var(--edge-primary-rgb),0.3)"
      })
    }, "+ Add new rates"));
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8,
      marginTop: 14,
      paddingTop: 12,
      borderTop: "1px solid var(--border-default)"
    }
  }, /*#__PURE__*/React.createElement("input", {
    type: "text",
    value: newSite,
    onChange: function onChange(e) {
      setNewSite(e.target.value);
    },
    placeholder: "New site name",
    style: _objectSpread(_objectSpread({}, S.searchInput), {}, {
      flex: 1,
      padding: "10px 12px"
    })
  }), /*#__PURE__*/React.createElement("button", {
    onClick: addSite,
    className: "rvu-action",
    disabled: !newSite.trim() || nameTaken(newSite, null),
    style: btn(_objectSpread(_objectSpread({}, primary), {}, {
      opacity: newSite.trim() && !nameTaken(newSite, null) ? 1 : 0.4
    }))
  }, "Add site")), newSite.trim() && nameTaken(newSite, null) && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: amber,
      marginTop: 6
    }
  }, "A site with that name already exists."), missingDefaults.length > 0 && Object.keys(builtInDefOf).length > 0 && /*#__PURE__*/React.createElement("button", {
    onClick: addDefaults,
    style: btn({
      width: "100%",
      marginTop: 10,
      color: "var(--accent-sky)",
      border: "1px solid rgba(var(--edge-primary-rgb),0.3)"
    })
  }, "Add built-in site" + (missingDefaults.length === 1 ? "" : "s") + ": " + missingDefaults.map(function (ds) {
    return ds.name;
  }).join(", "))));
}
