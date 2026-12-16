"use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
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
// IMPORT
// =======================================
function Import(_ref) {
  var data = _ref.data,
    cptMap = _ref.cptMap,
    upd = _ref.upd,
    setView = _ref.setView,
    showUndo = _ref.showUndo;
  var _useState = useState("choose"),
    _useState2 = _slicedToArray(_useState, 2),
    mode = _useState2[0],
    setMode = _useState2[1];
  var _useState3 = useState(""),
    _useState4 = _slicedToArray(_useState3, 2),
    raw = _useState4[0],
    setRaw = _useState4[1];
  var _useState5 = useState(null),
    _useState6 = _slicedToArray(_useState5, 2),
    parsed = _useState6[0],
    setParsed = _useState6[1];
  var _useState7 = useState(null),
    _useState8 = _slicedToArray(_useState7, 2),
    status = _useState8[0],
    setStatus = _useState8[1];
  var _useState9 = useState(0),
    _useState10 = _slicedToArray(_useState9, 2),
    page = _useState10[0],
    setPage = _useState10[1];
  var fRef = useRef(null);
  var _useState11 = useState({}),
    _useState12 = _slicedToArray(_useState11, 2),
    choices = _useState12[0],
    setChoices = _useState12[1];
  var importing = useRef(null);
  // Match each stored copy at most once. Rows in this file never consume
  // each other. Keep modifier order in storage and compare a sorted copy.
  var reviewImport = function reviewImport(file, existing) {
    var used = new Set(),
      ids = new Set(existing.map(function (e) {
        return String(e.id);
      }));
    var mods = function mods(e) {
      return JSON.stringify(Array.isArray(e.modifiers) ? e.modifiers.slice().sort() : []);
    };
    var rows = file.entries.map(function (e) {
      var matches = existing.filter(function (s) {
        return s.date === e.date && s.cptCode === e.cptCode && s.notes === e.notes;
      });
      // Today's database and edits to a saved case can change its details.
      // Only the date, code, notes and sorted modifiers identify a match.
      var incoming = mods(e);
      var same = matches.filter(function (s) {
        return mods(s) === incoming;
      });
      var copy = same.find(function (s) {
        return !used.has(s);
      });
      if (copy) used.add(copy);
      var kept = copy && (copy.baseRVU !== e.baseRVU || isNoCredit(copy) !== isNoCredit(e) || creditedRVU(copy) !== creditedRVU(e) || noCreditRVU(copy) !== noCreditRVU(e)) ? copy : null;
      var id = e.id,
        suffix = 2;
      while (ids.has(String(id))) {
        id = e.id + "-" + suffix;
        suffix++;
      }
      ids.add(String(id));
      var kind = copy ? "exact" : same.length ? "repeat" : matches.length ? "conflict" : "new";
      return {
        entry: id === e.id ? e : _objectSpread(_objectSpread({}, e), {}, {
          id: id
        }),
        kind: kind,
        kept: kept,
        matches: kind === "conflict" ? matches : []
      };
    });
    return _objectSpread(_objectSpread({}, file), {}, {
      source: existing,
      rows: rows
    });
  };
  var chooseImport = function chooseImport(file, picks) {
    var add = [],
      pending = 0,
      skipped = 0;
    var rows = file.rows.map(function (r, i) {
      var pick = picks[i] || (r.kind === "exact" ? "skip" : r.kind === "conflict" ? "" : "add");
      if (pick === "add") add.push(r.entry);else if (pick === "skip") skipped++;else pending++;
      return _objectSpread(_objectSpread({}, r), {}, {
        pick: pick
      });
    });
    return {
      rows: rows,
      add: add,
      pending: pending,
      skipped: skipped,
      source: file.source
    };
  };
  var plan = useMemo(function () {
    return parsed ? chooseImport(parsed, choices) : null;
  }, [parsed, choices]);
  var doParse = function doParse(t) {
    importing.current = null;
    setChoices({});
    setParsed(reviewImport(parseImport(t, cptMap), data.entries));
    setPage(0);
    setMode("preview");
  };
  var onFile = function onFile(e) {
    var f = e.target.files[0];
    if (!f) return;
    var r = new FileReader();
    r.onload = function (ev) {
      setRaw(ev.target.result);
      doParse(ev.target.result);
    };
    r.readAsText(f);
  };
  // Append exactly the reviewed rows. A stale list requires a new review.
  var doImport = function doImport() {
    if (importing.current || status || !plan || !plan.rows.length || plan.pending || plan.source !== data.entries) return;
    if (!plan.add.length) {
      setView("dashboard");
      return;
    }
    importing.current = plan;
    upd(function (prev) {
      return prev.entries !== plan.source ? prev : _objectSpread(_objectSpread({}, prev), {}, {
        entries: prev.entries.concat(plan.add)
      });
    });
  };
  var finishImport = function finishImport() {
    var sent = importing.current;
    if (!sent || !sent.add) return;
    if (!sent.add.every(function (e, i) {
      return data.entries[sent.source.length + i] === e;
    })) {
      importing.current = null;
      return;
    }
    importing.current = true;
    if (showUndo) showUndo({
      type: "log",
      ids: sent.add.map(function (e) {
        return e.id;
      }),
      message: "Imported " + sent.add.length + " procedure" + (sent.add.length === 1 ? "" : "s")
    });
    setStatus("ok");
    setTimeout(function () {
      setStatus(null);
      setView("dashboard");
    }, 2000);
  };
  useEffect(finishImport, [data]);
  var PS = 20;
  if (mode === "choose") return /*#__PURE__*/React.createElement("div", {
    className: "rvu-readable",
    style: S.page
  }, /*#__PURE__*/React.createElement("div", {
    style: S.header
  }, /*#__PURE__*/React.createElement("h1", {
    style: S.title
  }, "Import Data"), /*#__PURE__*/React.createElement("p", {
    style: S.subtitle
  }, "Import your procedure history")), /*#__PURE__*/React.createElement("div", {
    style: _objectSpread(_objectSpread({}, S.card), {}, {
      border: "1px solid var(--border-default)",
      cursor: "pointer"
    }),
    onClick: function onClick() {
      return fRef.current && fRef.current.click();
    }
  }, /*#__PURE__*/React.createElement("input", {
    ref: fRef,
    type: "file",
    accept: ".csv,.tsv,.txt",
    style: {
      display: "none"
    },
    onChange: onFile
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center",
      padding: "24px 0"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 40,
      marginBottom: 8
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 16,
      fontWeight: 600,
      color: "var(--text-primary)"
    }
  }, "Upload CSV / Spreadsheet"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: "var(--text-dim)",
      marginTop: 4
    }
  }, "Export from RVU Wallet and upload"))), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center",
      color: "var(--text-faint)",
      fontSize: 13,
      margin: "14px 0"
    }
  }, "- or -"), /*#__PURE__*/React.createElement("div", {
    style: _objectSpread(_objectSpread({}, S.card), {}, {
      border: "1px solid var(--border-default)",
      cursor: "pointer"
    }),
    onClick: function onClick() {
      return setMode("paste");
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center",
      padding: "24px 0"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 40,
      marginBottom: 8
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 16,
      fontWeight: 600,
      color: "var(--text-primary)"
    }
  }, "Paste Data"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: "var(--text-dim)",
      marginTop: 4
    }
  }, "Copy rows from a spreadsheet and paste"))), /*#__PURE__*/React.createElement("div", {
    style: _objectSpread(_objectSpread({}, S.card), {}, {
      marginTop: 16,
      background: "var(--bg-inset)",
      border: "1px solid var(--border-subtle)"
    })
  }, /*#__PURE__*/React.createElement("div", {
    style: _objectSpread(_objectSpread({}, S.cardLabel), {}, {
      marginBottom: 8
    })
  }, "Complete CMS Database"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: "var(--text-muted)",
      lineHeight: 1.6
    }
  }, Object.keys(cptMap).length, " preloaded codes  ", DATA_VERSION)));
  if (mode === "paste") return /*#__PURE__*/React.createElement("div", {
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
    onClick: function onClick() {
      return setMode("choose");
    },
    style: _objectSpread(_objectSpread({}, S.backBtn), {}, {
      minHeight: 44
    })
  }, "Back"), /*#__PURE__*/React.createElement("h1", {
    style: _objectSpread(_objectSpread({}, S.title), {}, {
      marginBottom: 0
    })
  }, "Paste Data")), /*#__PURE__*/React.createElement("textarea", {
    value: raw,
    onChange: function onChange(e) {
      return setRaw(e.target.value);
    },
    placeholder: "Date,CPT,Description,wRVU,Modifier\n01/15/2025,47562,Lap cholecystectomy,10.21,",
    style: _objectSpread(_objectSpread({}, S.notesInput), {}, {
      minHeight: 200,
      fontFamily: "'JetBrains Mono', monospace",
      lineHeight: 1.6
    })
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8,
      marginTop: 12
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      return setMode("choose");
    },
    style: S.secondaryBtn
  }, "Cancel"), /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      return doParse(raw);
    },
    className: "rvu-action",
    disabled: !raw.trim(),
    style: _objectSpread(_objectSpread({}, S.saveBtn), {}, {
      flex: 1,
      opacity: raw.trim() ? 1 : 0.4
    })
  }, "Parse Data ")));
  if (mode === "preview" && parsed) {
    var matched = parsed.entries.filter(function (e) {
      return cptMap[e.cptCode];
    });
    var tRVU = parsed.entries.reduce(function (s, e) {
      return s + creditedRVU(e);
    }, 0);
    var changed = !status && plan.source !== data.entries;
    var total = plan.add.reduce(function (sum, e) {
      return sum + creditedRVU(e);
    }, 0);
    var details = function details(e) {
      var reviewFigure = function reviewFigure(value) {
        return Number.isFinite(value) ? value.toFixed(2) : String(value);
      };
      return [(e.modifiers || []).join(", ") || "No modifiers", "base " + reviewFigure(e.baseRVU), "adjusted " + reviewFigure(e.adjustedRVU), isNoCredit(e) ? "no credit" : "credited", e.isCall ? ["Call", entrySiteLabel(e, data.paySites || [])].filter(Boolean).join(" ") : "Private", e.encounterId ? "linked encounter" : "", e.description, e.category].filter(Boolean).join(" / ");
    };
    var changePick = function changePick(index, pick) {
      return setChoices(function (prev) {
        return _objectSpread(_objectSpread({}, prev), {}, _defineProperty({}, index, pick));
      });
    };
    var tPages = Math.ceil(plan.rows.length / PS);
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
      onClick: function onClick() {
        setMode(raw ? "paste" : "choose");
        setParsed(null);
      },
      style: _objectSpread(_objectSpread({}, S.backBtn), {}, {
        minHeight: 44
      })
    }, "Back"), /*#__PURE__*/React.createElement("h1", {
      style: _objectSpread(_objectSpread({}, S.title), {}, {
        marginBottom: 0
      })
    }, "Import Preview")), status === "ok" ? /*#__PURE__*/React.createElement("div", {
      style: S.successBanner
    }, "Imported ", plan.add.length, " / Skipped ", plan.skipped) : changed ? /*#__PURE__*/React.createElement("div", {
      role: "alert",
      style: S.card
    }, "History changed. Review this file again before importing.", /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        setChoices({});
        setParsed(reviewImport(parsed, data.entries));
        setPage(0);
      },
      style: _objectSpread(_objectSpread({}, S.secondaryBtn), {}, {
        width: "100%",
        marginTop: 8
      })
    }, "Review again")) : /*#__PURE__*/React.createElement("div", {
      style: S.card
    }, /*#__PURE__*/React.createElement("div", {
      style: S.cardLabel
    }, "Import plan"), /*#__PURE__*/React.createElement("div", {
      role: "status",
      style: {
        color: "var(--text-primary)",
        fontSize: 14,
        lineHeight: 1.6
      }
    }, "Add ", plan.add.length, " (", total.toFixed(2), " wRVUs) / Skip ", plan.skipped, " / Review ", plan.pending), /*#__PURE__*/React.createElement("div", {
      style: {
        color: "var(--text-muted)",
        fontSize: 12,
        lineHeight: 1.5,
        marginTop: 4
      }
    }, "Each saved match skips one copy. Extra copies are included. Choose Add separately or Skip when modifiers differ. Saved procedures stay unchanged."), plan.pending > 0 && /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        return setPage(Math.floor(plan.rows.findIndex(function (r) {
          return !r.pick;
        }) / PS));
      },
      style: _objectSpread(_objectSpread({}, S.secondaryBtn), {}, {
        width: "100%",
        marginTop: 8
      })
    }, "Show first page needing review")), /*#__PURE__*/React.createElement("div", {
      style: _objectSpread(_objectSpread({}, S.card), {}, {
        background: "linear-gradient(135deg, var(--bg-card), var(--bg-inset))",
        border: "1px solid var(--border-default)"
      })
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "grid",
        gridTemplateColumns: "1fr 1fr 1fr",
        gap: 12
      }
    }, [[parsed.entries.length, "File rows", "var(--text-bright)"], [tRVU.toFixed(2), "File wRVUs", "var(--accent-sky)"], [matched.length, "CPT matches", "var(--accent-green)"]].map(function (_ref2) {
      var _ref3 = _slicedToArray(_ref2, 3),
        v = _ref3[0],
        l = _ref3[1],
        c = _ref3[2];
      return /*#__PURE__*/React.createElement("div", {
        key: l,
        style: {
          textAlign: "center",
          minWidth: 0,
          overflowWrap: "anywhere"
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 19,
          fontFamily: "JetBrains Mono",
          fontWeight: 700,
          color: c
        }
      }, v), /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 10,
          color: "var(--text-dim)",
          textTransform: "uppercase",
          letterSpacing: 0.5
        }
      }, l));
    }))), parsed.errors.length > 0 && /*#__PURE__*/React.createElement("div", {
      style: {
        background: "var(--wash-gold-strong)",
        border: "1px solid rgba(var(--edge-warning-soft-rgb),0.25)",
        borderRadius: 10,
        padding: 12,
        marginBottom: 12
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 12,
        fontWeight: 600,
        color: "var(--accent-amber-soft)",
        marginBottom: 4
      }
    }, " Warnings"), parsed.errors.slice(0, 6).map(function (e, i) {
      return /*#__PURE__*/React.createElement("div", {
        key: i,
        style: {
          fontSize: 11,
          color: "var(--accent-amber-pale)",
          padding: "2px 0"
        }
      }, e);
    })), /*#__PURE__*/React.createElement("div", {
      style: S.card
    }, /*#__PURE__*/React.createElement("div", {
      style: S.cardLabel
    }, "Preview (", plan.rows.length, " rows)"), /*#__PURE__*/React.createElement("div", {
      key: page,
      style: {
        maxHeight: 340,
        overflowY: "auto",
        scrollbarWidth: "thin"
      }
    }, plan.rows.slice(page * PS, (page + 1) * PS).map(function (r, i) {
      var n = page * PS + i,
        e = r.entry;
      return /*#__PURE__*/React.createElement("div", {
        key: n,
        style: {
          padding: "10px 0",
          borderBottom: "1px solid var(--border-default)",
          overflowWrap: "anywhere",
          lineHeight: 1.5
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 13,
          fontWeight: 600,
          color: "var(--text-bright)"
        }
      }, n + 1, ". ", e.date, " / ", e.cptCode, " / ", r.pick === "add" ? "Add" : r.pick === "skip" ? "Skip" : "Review"), /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 12,
          color: "var(--text-muted)"
        }
      }, details(e)), r.kind !== "new" && /*#__PURE__*/React.createElement("div", {
        style: {
          marginTop: 4,
          fontSize: 12,
          color: "var(--text-primary)"
        }
      }, r.kind === "exact" ? "Same date, code, notes and modifiers" : r.kind === "repeat" ? "Extra copy in this file" : "Same date, code and notes, different modifiers", r.kept && /*#__PURE__*/React.createElement("div", {
        style: {
          color: "var(--text-muted)",
          marginTop: 4
        }
      }, "Saved figures kept / ", details(r.kept)), r.matches.map(function (s, j) {
        return /*#__PURE__*/React.createElement("div", {
          key: j,
          style: {
            marginTop: 4
          }
        }, "Saved ", j + 1, " / ", details(s));
      }), !status && !changed && /*#__PURE__*/React.createElement("div", {
        role: "group",
        "aria-label": "Import row " + (n + 1),
        style: {
          display: "flex",
          flexWrap: "wrap",
          gap: 8,
          marginTop: 6
        }
      }, ["add", "skip"].map(function (p) {
        return /*#__PURE__*/React.createElement("button", {
          key: p,
          "aria-pressed": r.pick === p,
          onClick: function onClick() {
            return changePick(n, p);
          },
          style: _objectSpread(_objectSpread({}, S.secondaryBtn), {}, {
            minHeight: 44,
            minWidth: 64,
            flex: "1 0 auto",
            padding: "8px 10px",
            border: r.pick === p ? "2px solid var(--accent-sky-soft)" : "1px solid var(--border-default)"
          })
        }, r.pick === p ? "Selected / " : "", p === "add" ? "Add separately" : "Skip");
      }))));
    })), tPages > 1 && /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        justifyContent: "center",
        gap: 8,
        marginTop: 8
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        return setPage(function (p) {
          return Math.max(0, p - 1);
        });
      },
      className: "rvu-action",
      disabled: page === 0,
      style: _objectSpread(_objectSpread({}, S.pgBtn), {}, {
        opacity: page === 0 ? 0.3 : 1
      })
    }, "Prev"), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 11,
        color: "var(--text-dim)",
        fontFamily: "JetBrains Mono"
      }
    }, page + 1, "/", tPages), /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        return setPage(function (p) {
          return Math.min(tPages - 1, p + 1);
        });
      },
      className: "rvu-action",
      disabled: page === tPages - 1,
      style: _objectSpread(_objectSpread({}, S.pgBtn), {}, {
        opacity: page === tPages - 1 ? 0.3 : 1
      })
    }, "Next"))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 8,
        marginTop: 8
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        setParsed(null);
        setMode("choose");
        setRaw("");
      },
      style: S.secondaryBtn
    }, "Cancel"), /*#__PURE__*/React.createElement("button", {
      onClick: doImport,
      className: "rvu-action",
      disabled: !!status || changed || !parsed.entries.length || plan.pending > 0,
      style: _objectSpread(_objectSpread({}, S.saveBtn), {}, {
        flex: 2,
        background: "linear-gradient(135deg, var(--fill-success), var(--fill-success-end))"
      })
    }, plan.pending ? "Review " + plan.pending + " first" : plan.add.length ? "Import " + plan.add.length + (plan.add.length === 1 ? " procedure" : " procedures") : "Done")));
  }
  return null;
}

// =======================================
// HISTORY
// =======================================
History.acceptsMissingModifiers = true;
function History(_ref4) {
  var data = _ref4.data,
    db = _ref4.db,
    cptMap = _ref4.cptMap,
    categories = _ref4.categories,
    upd = _ref4.upd,
    setView = _ref4.setView,
    showUndo = _ref4.showUndo,
    historyPreset = _ref4.historyPreset;
  var _useState13 = useState(""),
    _useState14 = _slicedToArray(_useState13, 2),
    filter = _useState14[0],
    setFilter = _useState14[1];
  var _useState15 = useState("date"),
    _useState16 = _slicedToArray(_useState15, 2),
    sortBy = _useState16[0],
    setSortBy = _useState16[1];
  var _useState17 = useState("date"),
    _useState18 = _slicedToArray(_useState17, 2),
    groupBy = _useState18[0],
    setGroupBy = _useState18[1];
  var _useState19 = useState(null),
    _useState20 = _slicedToArray(_useState19, 2),
    editId = _useState20[0],
    setEditId = _useState20[1];
  var _useState21 = useState(""),
    _useState22 = _slicedToArray(_useState21, 2),
    editDate = _useState22[0],
    setEditDate = _useState22[1];
  var _useState23 = useState(""),
    _useState24 = _slicedToArray(_useState23, 2),
    editCode = _useState24[0],
    setEditCode = _useState24[1];
  var _useState25 = useState([]),
    _useState26 = _slicedToArray(_useState25, 2),
    editMods = _useState26[0],
    setEditMods = _useState26[1];
  var _useState27 = useState(""),
    _useState28 = _slicedToArray(_useState27, 2),
    editNotes = _useState28[0],
    setEditNotes = _useState28[1];
  var _useState29 = useState(""),
    _useState30 = _slicedToArray(_useState29, 2),
    editSearch = _useState30[0],
    setEditSearch = _useState30[1];
  var _useState31 = useState(""),
    _useState32 = _slicedToArray(_useState31, 2),
    editPatient = _useState32[0],
    setEditPatient = _useState32[1];
  var _useState33 = useState(false),
    _useState34 = _slicedToArray(_useState33, 2),
    editIsCall = _useState34[0],
    setEditIsCall = _useState34[1];
  // Call site + credit drafts (7b). editSite: "" (Private / not picked yet), a
  // site id, or CALL_SITE_OTHER. editRederive: "Apply site rule" tapped.
  // editApplyEnc: also give the rest of the encounter the new call fields.
  var _useState35 = useState(""),
    _useState36 = _slicedToArray(_useState35, 2),
    editSite = _useState36[0],
    setEditSite = _useState36[1];
  var _useState37 = useState(false),
    _useState38 = _slicedToArray(_useState37, 2),
    editRederive = _useState38[0],
    setEditRederive = _useState38[1];
  var _useState39 = useState(true),
    _useState40 = _slicedToArray(_useState39, 2),
    editApplyEnc = _useState40[0],
    setEditApplyEnc = _useState40[1];
  var _useState41 = useState(false),
    _useState42 = _slicedToArray(_useState41, 2),
    fixHidden = _useState42[0],
    setFixHidden = _useState42[1]; // "Not now" on the call-site fix-up card (this visit)
  // Fix-up cases the user chose to keep without a site: ids remembered on
  // this device (a UI choice outside the data store, like the theme).
  var _useState43 = useState(function () {
      try {
        var v = JSON.parse(localStorage.getItem("rvu-callfix-kept") || "[]");
        return Array.isArray(v) ? v.filter(function (x) {
          return typeof x === "string";
        }) : [];
      } catch (e) {
        return [];
      }
    }),
    _useState44 = _slicedToArray(_useState43, 2),
    fixKept = _useState44[0],
    setFixKept = _useState44[1];
  // Manual wRVU draft, used ONLY when the user actively changes an entry's
  // code to one the database doesn't know. Prefilled with the entry's prior
  // base value, so leaving it untouched means "keep prior value".
  var _useState45 = useState(""),
    _useState46 = _slicedToArray(_useState45, 2),
    editManualBase = _useState46[0],
    setEditManualBase = _useState46[1];
  // Add-mode: editId === ADD_SENTINEL means the panel is creating a NEW
  // sibling procedure instead of editing one. addSourceId is the entry the
  // panel was opened from - needed to backfill initials onto a standalone
  // source entry so the pair merges into an encounter card (buildEncounters
  // keys on encounterId). Real ids are Date.now()-based; no collision.
  var _useState47 = useState(null),
    _useState48 = _slicedToArray(_useState47, 2),
    addSourceId = _useState48[0],
    setAddSourceId = _useState48[1];
  var addSavingRef = useRef(false);
  // editSnap: the open panel's values, taken by the editId effect below
  // cancelEdit (for the discard check). listScroll: the list's offset,
  // saved by keepListScroll (startEdit / startAdd) and restored by that
  // effect on close.
  var editSnap = useRef(null);
  var listScroll = useRef(null);
  // editNotesLinked: the Notes box is still in Log's form for the Patient ID
  // ("XX - note", bare "XX", or the plain note when the initials are empty -
  // utils.js notesForInitials); set by startEdit / startAdd /
  // addAnother, kept by the Patient ID and Notes onChanges.
  // editNotesLinkable: the panel opened linked, so a Notes edit may restore
  // the link (notesLinkAfterEdit); set with it by the three openers.
  var editNotesLinked = useRef(false);
  var editNotesLinkable = useRef(false);
  var ADD_SENTINEL = "__add__";
  // A "Logged, no credit" line elsewhere opens History on the No credit chip
  // with its date range (App's one-shot historyPreset, cleared after mount).
  var hp = historyPreset && historyPreset.current;
  var _useState49 = useState(function () {
      return hp && hp.start ? "custom" : "all";
    }),
    _useState50 = _slicedToArray(_useState49, 2),
    dateRange = _useState50[0],
    setDateRange = _useState50[1];
  var _useState51 = useState(function () {
      return hp && hp.start ? hp.start : "";
    }),
    _useState52 = _slicedToArray(_useState51, 2),
    customStart = _useState52[0],
    setCustomStart = _useState52[1];
  var _useState53 = useState(function () {
      return hp && hp.end ? hp.end : "";
    }),
    _useState54 = _slicedToArray(_useState53, 2),
    customEnd = _useState54[0],
    setCustomEnd = _useState54[1];
  var _useState55 = useState(function () {
      return hp ? hp.type : "all";
    }),
    _useState56 = _slicedToArray(_useState55, 2),
    showCallFilter = _useState56[0],
    setShowCallFilter = _useState56[1];
  var entries = data.entries,
    settings = data.settings;
  var dateRangeBounds = useMemo(function () {
    var now = new Date();
    var todayStr = localYMD(now);
    if (dateRange === "all") return null;
    if (dateRange === "today") return {
      start: todayStr,
      end: todayStr
    };
    if (dateRange === "week") {
      var ws = new Date(now);
      ws.setDate(now.getDate() - now.getDay());
      ws.setHours(0, 0, 0, 0);
      return {
        start: localYMD(ws),
        end: todayStr
      };
    }
    if (dateRange === "month") {
      return {
        start: now.getFullYear() + "-" + String(now.getMonth() + 1).padStart(2, "0") + "-01",
        end: todayStr
      };
    }
    if (dateRange === "lastMonth") {
      var lm = new Date(now.getFullYear(), now.getMonth() - 1, 1);
      var lmEnd = new Date(now.getFullYear(), now.getMonth(), 0);
      return {
        start: localYMD(lm),
        end: localYMD(lmEnd)
      };
    }
    if (dateRange === "quarter") {
      var qStart = new Date(now.getFullYear(), Math.floor(now.getMonth() / 3) * 3, 1);
      return {
        start: localYMD(qStart),
        end: todayStr
      };
    }
    if (dateRange === "ytd") {
      var ys = currentYearStartYMD(settings.yearStart, todayLocal());
      return {
        start: ys,
        end: todayStr
      };
    }
    if (dateRange === "custom") {
      return {
        start: customStart || "2000-01-01",
        end: customEnd || todayStr
      };
    }
    return null;
  }, [dateRange, customStart, customEnd, settings.yearStart]);
  var filtered = useMemo(function () {
    var items = _toConsumableArray(entries);
    if (dateRangeBounds) {
      items = items.filter(function (e) {
        return e.date >= dateRangeBounds.start && e.date <= dateRangeBounds.end;
      });
    }
    if (showCallFilter === "private") items = items.filter(function (e) {
      return !e.isCall;
    });
    if (showCallFilter === "call") items = items.filter(function (e) {
      return e.isCall;
    });
    if (showCallFilter === "nc") items = items.filter(isNoCredit);
    if (filter.trim()) {
      var terms = filter.toLowerCase().split(/\s+/).filter(function (t) {
        return t;
      });
      var paySites = data.paySites || [];
      items = items.filter(function (e) {
        var f = cptMap[e.cptCode];
        // Also matches a call case's site name and "no credit" (not the word
        // "call", so results stay the same for users without sites).
        var hay = (e.cptCode + " " + e.description + " " + e.category + " " + (e.notes || "") + " " + (f && f.friendly ? f.friendly : "") + " " + entrySiteLabel(e, paySites) + (isNoCredit(e) ? " no credit" : "")).toLowerCase();
        for (var i = 0; i < terms.length; i++) {
          if (hay.indexOf(terms[i]) === -1) return false;
        }
        return true;
      });
    }
    // Dates are "YYYY-MM-DD" strings: comparing them directly gives the same
    // order as building two Date objects per comparison, much faster.
    items.sort(function (a, b) {
      if (sortBy === "rvu") return b.adjustedRVU - a.adjustedRVU;
      if (sortBy === "code") return a.cptCode.localeCompare(b.cptCode);
      return b.date < a.date ? -1 : b.date > a.date ? 1 : 0;
    });
    return items;
  }, [entries, filter, sortBy, dateRangeBounds, showCallFilter, cptMap, data.paySites]);
  var grouped = useMemo(function () {
    if (groupBy === "none") return {
      "All": filtered
    };
    var g = {};
    filtered.forEach(function (e) {
      var k = groupBy === "date" ? e.date : e.category;
      if (!g[k]) g[k] = [];
      g[k].push(e);
    });
    return g;
  }, [filtered, groupBy]);
  // Render about ROWS_STEP rows and add more on demand - thousands of rows on
  // a phone are slow to draw. The window follows the ON-SCREEN order (group
  // by group), so only the last group above "Show more" can be partial, and
  // a DAY is never split when grouping by date (encounter cards must see the
  // whole day or their totals would be wrong). Totals, group headers and
  // Export still use the FULL filtered list.
  var ROWS_STEP = 150;
  var _useState57 = useState(ROWS_STEP),
    _useState58 = _slicedToArray(_useState57, 2),
    rowLimit = _useState58[0],
    setRowLimit = _useState58[1];
  useEffect(function () {
    setRowLimit(ROWS_STEP);
  }, [filter, sortBy, dateRangeBounds, showCallFilter, groupBy]);
  useEffect(function () {
    if (historyPreset) historyPreset.current = null;
  }, []);
  var visible = useMemo(function () {
    var ids = {},
      n = 0,
      keys = Object.keys(grouped);
    for (var gi = 0; gi < keys.length && n < rowLimit; gi++) {
      var list = grouped[keys[gi]];
      var take = groupBy === "date" ? list.length : Math.min(list.length, rowLimit - n);
      for (var i = 0; i < take; i++) ids[list[i].id] = true;
      n += take;
    }
    return {
      ids: ids,
      count: n
    };
  }, [grouped, groupBy, rowLimit]);
  var visibleIds = visible.ids;
  var del = function del(id) {
    var entry = data.entries.find(function (e) {
      return e.id === id;
    });
    upd(function (prev) {
      return _objectSpread(_objectSpread({}, prev), {}, {
        entries: prev.entries.filter(function (e) {
          return e.id !== id;
        })
      });
    });
    if (entry) {
      showUndo({
        type: "delete",
        entries: [entry],
        message: "Deleted " + (entry.cptCode || "entry") + " (" + entry.adjustedRVU.toFixed(2) + " wRVU)"
      });
    }
  };
  var tF = filtered.reduce(function (s, e) {
    return s + creditedRVU(e);
  }, 0);
  var filteredCount = filtered.length;
  var ncF = filtered.filter(isNoCredit).length; // no-credit rows: counted as procedures, out of the wRVU/$ totals
  var _useState59 = useState(null),
    _useState60 = _slicedToArray(_useState59, 2),
    swipedId = _useState60[0],
    setSwipedId = _useState60[1];
  var touchStart = useRef({
    x: 0,
    id: null
  });
  var handleTouchStart = function handleTouchStart(id, e) {
    touchStart.current = {
      x: e.touches[0].clientX,
      id: id
    };
  };
  var handleTouchEnd = function handleTouchEnd(id, e) {
    var dx = e.changedTouches[0].clientX - touchStart.current.x;
    if (dx < -60 && touchStart.current.id === id) {
      setSwipedId(id);
    } else if (dx > 30) {
      setSwipedId(null);
    }
  };

  // Build encounter groups within a date group
  var buildEncounters = function buildEncounters(items) {
    var encounters = [];
    var encMap = {};
    var order = [];
    items.forEach(function (e) {
      if (e.encounterId) {
        if (!encMap[e.encounterId]) {
          encMap[e.encounterId] = [];
          order.push({
            type: "enc",
            key: e.encounterId
          });
        }
        encMap[e.encounterId].push(e);
      } else {
        order.push({
          type: "single",
          entry: e
        });
      }
    });
    return order.map(function (o) {
      if (o.type === "enc") {
        var ents = encMap[o.key];
        if (ents.length === 1) return {
          type: "single",
          entry: ents[0]
        };
        return {
          type: "encounter",
          patient: o.key,
          entries: ents,
          totalRVU: ents.reduce(function (s, x) {
            return s + creditedRVU(x);
          }, 0),
          ncCount: ents.filter(isNoCredit).length
        };
      }
      return o;
    });
  };

  // Single procedure row (reused by both grouped and ungrouped)
  var renderProcRow = function renderProcRow(e, compact) {
    var isSwiped = swipedId === e.id;
    return /*#__PURE__*/React.createElement("div", {
      key: e.id,
      style: {
        position: "relative",
        overflow: "hidden"
      },
      onTouchStart: function onTouchStart(ev) {
        handleTouchStart(e.id, ev);
      },
      onTouchEnd: function onTouchEnd(ev) {
        handleTouchEnd(e.id, ev);
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: _objectSpread(_objectSpread({}, S.historyItem), {}, {
        transform: isSwiped ? "translateX(-80px)" : "translateX(0)",
        transition: "transform 0.2s ease",
        borderBottom: compact ? "1px solid rgba(var(--edge-divider-rgb),0.3)" : "1px solid rgba(var(--edge-divider-rgb),0.5)"
      })
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        cursor: "pointer"
      },
      onClick: function onClick() {
        startEdit(e);
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 8,
        alignItems: "center",
        flexWrap: "wrap"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: S.histCode
    }, e.cptCode), (e.modifiers || []).map(function (m) {
      return /*#__PURE__*/React.createElement("span", {
        key: m,
        style: S.histMod
      }, m);
    }), e.isCall && /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 9,
        color: "var(--accent-violet)",
        background: "var(--tag-call-selected)",
        padding: "1px 5px",
        borderRadius: 3
      }
    }, "call" + (entrySiteId(e) ? " \xB7 " + entrySiteLabel(e, data.paySites || []) : "")), isNoCredit(e) && /*#__PURE__*/React.createElement("span", {
      style: S.ncTag
    }, "no credit"), e.imported && /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 9,
        color: "var(--text-dim)",
        background: "var(--tag-bg)",
        padding: "1px 5px",
        borderRadius: 3
      }
    }, "imported"), getGlobalDays(e.cptCode) && /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 9,
        padding: "1px 5px",
        borderRadius: 3,
        background: "var(--wash-neutral-strong)",
        border: "1px solid rgba(var(--edge-neutral-rgb),0.15)",
        color: getGlobalColor(e.cptCode),
        fontFamily: "JetBrains Mono",
        fontWeight: 600
      }
    }, getGlobalDays(e.cptCode)), !compact && e.encounterId && /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 9,
        color: "var(--text-muted)",
        background: "var(--wash-muted-strong)",
        padding: "1px 5px",
        borderRadius: 3
      }
    }, e.encounterId)), /*#__PURE__*/React.createElement("div", {
      style: S.histDesc
    }, cptMap[e.cptCode] && cptMap[e.cptCode].friendly || e.description), cptMap[e.cptCode] && cptMap[e.cptCode].friendly && !compact && /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 10,
        color: "var(--text-faint)",
        marginTop: 1
      }
    }, e.description), groupBy !== "date" && /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: "var(--text-dim)",
        marginTop: 2
      }
    }, fmtShort(e.date)), e.notes && !compact && /*#__PURE__*/React.createElement("div", {
      style: S.histNotes
    }, e.notes)), /*#__PURE__*/React.createElement("div", {
      style: {
        textAlign: "right",
        flexShrink: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: isNoCredit(e) ? _objectSpread(_objectSpread({}, S.histRVU), {}, {
        color: "var(--text-dim)"
      }) : S.histRVU
    }, e.adjustedRVU.toFixed(2)), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: "var(--accent-green)",
        fontFamily: "JetBrains Mono"
      }
    }, "$", (creditedRVU(e) * settings.ratePerRVU).toFixed(0)), !isSwiped && /*#__PURE__*/React.createElement("button", {
      onClick: function onClick(ev) {
        ev.stopPropagation();
        del(e.id);
      },
      "aria-label": "Delete " + e.cptCode,
      style: _objectSpread(_objectSpread({}, S.deleteBtn), {}, {
        minWidth: 44,
        minHeight: 44,
        padding: "0 4px",
        marginTop: -12,
        marginBottom: -10
      })
    }, "Delete"))), isSwiped && /*#__PURE__*/React.createElement("div", {
      style: {
        position: "absolute",
        right: 0,
        top: 0,
        bottom: 0,
        width: 80,
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        del(e.id);
        setSwipedId(null);
      },
      style: {
        width: "100%",
        height: "100%",
        background: "var(--fill-delete)",
        border: "none",
        color: "var(--on-fill)",
        fontSize: 12,
        fontWeight: 700,
        cursor: "pointer"
      }
    }, "Delete")));
  };
  var exportFiltered = function exportFiltered() {
    var h = ["Date", "CPT", "Description", "Category", "Type", "Base wRVU", "Modifiers", "Adjusted wRVU", "Compensation", "Patient", "Notes", "Credit"];
    var rows = filtered.map(function (e) {
      return [e.date, e.cptCode, e.description || "", e.category, e.isCall ? "Call" : "Private", e.baseRVU, (e.modifiers || []).join(";"), e.adjustedRVU.toFixed(2), (creditedRVU(e) * settings.ratePerRVU).toFixed(2), e.encounterId || "", e.notes || "", isNoCredit(e) ? "No credit" : "Credited"];
    });
    var csv = [h.join(",")].concat(rows.map(function (r) {
      return r.map(csvField).join(",");
    })).join("\n");
    var suffix = dateRange !== "all" ? "-" + dateRange : "";
    downloadBlob(new Blob([csv], {
      type: "text/csv"
    }), "rvu-history" + suffix + "-" + todayLocal() + ".csv");
  };

  // Opening the panel from the list remembers where the list was.
  var keepListScroll = function keepListScroll() {
    var sc = document.querySelector(".rvu-content");
    if (listScroll.current === null) listScroll.current = sc ? sc.scrollTop : null;
  };
  var startEdit = function startEdit(e) {
    keepListScroll();
    setEditId(e.id);
    setEditDate(e.date);
    setEditCode(e.cptCode);
    setEditMods(e.modifiers || []);
    setEditNotes(e.notes || "");
    setEditSearch("");
    setEditPatient(e.encounterId || "");
    editNotesLinked.current = editNotesLinkable.current = notesHasInitials(e.notes, e.encounterId);
    setEditIsCall(!!e.isCall);
    setEditSite(entrySiteKey(e));
    setEditRederive(false);
    setEditApplyEnc(true);
    setEditManualBase(String(e.baseRVU || 0));
  };

  // The panel's values as one string (modifiers order-free), for the
  // discard check - an array, never an object literal with an isCall key
  // (check.js G8).
  var editJSON = function editJSON() {
    return JSON.stringify([editDate, editCode, (editMods || []).slice().sort(), editNotes, editPatient, editIsCall, editSite, editManualBase, editRederive, editApplyEnc]);
  };
  // An instant jump: .rvu-content's smooth scroll-behavior would animate a
  // plain scrollTop assignment (callpay.js rates focus).
  var jumpTo = function jumpTo(top) {
    var sc = document.querySelector(".rvu-content");
    if (!sc) return;
    if (sc.scrollTo) sc.scrollTo({
      top: top,
      behavior: "instant"
    });else sc.scrollTop = top;
  };
  // Back / Cancel ask before discarding a change; the saves and Delete close
  // the panel directly.
  var cancelEdit = function cancelEdit() {
    if (editSnap.current && editJSON() !== editSnap.current && !confirm(editId === ADD_SENTINEL ? "Discard this new procedure?" : "Discard changes to this procedure?")) return;
    setEditId(null);
    setAddSourceId(null);
  };
  // On every editId change (open, add mode, "+ Save + add another", close):
  // an open panel snapshots what it shows and starts at the top; a closed
  // one returns the list to where it was (approximate if rows moved: the
  // same pixel offset, clamped only if the list got shorter).
  useEffect(function () {
    if (editId) {
      editSnap.current = editJSON();
      jumpTo(0);
      return;
    }
    editSnap.current = null;
    if (listScroll.current !== null) {
      var top = listScroll.current;
      listScroll.current = null;
      setTimeout(function () {
        jumpTo(top);
      }, 0);
    }
  }, [editId]);

  // Open the panel in add mode, inheriting the encounter context (date,
  // initials, call status, notes) from a source entry. Notes are copied
  // verbatim: siblings logged together share one identical notes string, and
  // the encounter-count fallback keys on notes.substring(0,2). Patient ID
  // edits keep the notes prefix in step (utils.js notesForInitials).
  var startAdd = function startAdd(src) {
    keepListScroll();
    setEditId(ADD_SENTINEL);
    setAddSourceId(src.id);
    setEditDate(src.date);
    setEditCode("");
    setEditMods([]);
    setEditNotes(src.notes || "");
    setEditSearch("");
    setEditPatient(src.encounterId || "");
    editNotesLinked.current = editNotesLinkable.current = notesHasInitials(src.notes, src.encounterId);
    setEditIsCall(!!src.isCall);
    setEditSite(entryAddSiteKey(src, fixKept));
    setEditRederive(false);
    addSavingRef.current = false;
  };

  // From inside the edit panel: commit the current edits first (so the new
  // sibling inherits exactly what was just saved), then reopen in add mode.
  var addAnother = function addAnother() {
    var srcId = editId;
    var orig = data.entries.find(function (x) {
      return x.id === srcId;
    });
    // Only a save that went through opens add mode: a blocked save (no
    // date, call site needed, unknown code without a wRVU - the button is
    // disabled then anyway) must never drop the edit.
    if (!saveEdit()) return;
    // Add mode starts from the row just saved, as startAdd would.
    editNotesLinked.current = editNotesLinkable.current = notesHasInitials(editNotes, editPatient);
    setAddSourceId(srcId);
    setEditId(ADD_SENTINEL);
    setEditCode("");
    setEditMods([]);
    setEditSearch("");
    setEditRederive(false); // the site pick carries over; the source now holds the saved result
    // ...but not an old siteless case's unknown site: the new case asks for one.
    if (editSite === CALL_SITE_OTHER && orig && entryAddSiteKey(orig, fixKept) === "") setEditSite("");
    addSavingRef.current = false;
  };

  // The open panel's call inputs (7b): the source case (edit: the case; add:
  // the encounter's source), its own deleted site, and whether Save waits for
  // a site pick. Credit itself is decided only by utils.js entryWithCall.
  var editCallInfo = function editCallInfo() {
    var sites = data.paySites || [];
    var srcId = editId === ADD_SENTINEL ? addSourceId : editId;
    var src = data.entries.find(function (x) {
      return x.id === srcId;
    }) || null;
    var sid = src && src.isCall ? entrySiteId(src) : "";
    var gone = sid && !paySiteById(sites, sid) ? {
      id: sid,
      label: entrySiteLabel(src, sites)
    } : null;
    return {
      sites: sites,
      src: src,
      gone: gone,
      need: editIsCall && editSite === "" && (sites.length > 0 || !!gone)
    };
  };
  var siteChip = function siteChip(on) {
    return {
      flex: "1 1 120px",
      minHeight: 44,
      padding: "6px 10px",
      borderRadius: 10,
      border: on ? "2px solid var(--ring-call)" : "1px solid var(--border-default)",
      background: on ? "var(--wash-call-strong)" : "var(--bg-card)",
      color: on ? "var(--accent-violet)" : "var(--text-dim)",
      fontSize: 12,
      fontWeight: 600,
      cursor: "pointer",
      textAlign: "left"
    };
  };

  // Add-mode save: appends a NEW entry in the Log flow's shape. Unlike
  // saveEdit, an unknown code is refused (the Log flow skips unknown codes;
  // a 0-RVU orphan would be silent junk). Append is not idempotent, so the
  // ref lock guards double-taps; it resets on the next startAdd/addAnother.
  var saveAdd = function saveAdd() {
    var info = cptMap[editCode];
    var ci = editCallInfo();
    if (!info || addSavingRef.current || ci.need || !isYMD(editDate)) return;
    addSavingRef.current = true;
    var adj = calcAdj(info.wRVU, editMods);
    var newEntry = entryWithCall({
      id: Date.now().toString() + "-h-" + Math.random().toString(36).slice(2, 8),
      date: editDate,
      cptCode: editCode,
      description: info.desc,
      category: info.category,
      baseRVU: info.wRVU,
      modifiers: editMods.slice(),
      adjustedRVU: adj,
      notes: editNotes,
      encounterId: editPatient || undefined,
      isCall: editIsCall,
      imported: false
    }, ci.src, editIsCall, editSite, ci.sites, editRederive);
    var srcId = addSourceId;
    var pat = editPatient;
    upd(function (prev) {
      var next = prev.entries.concat([newEntry]);
      // Backfill initials onto a source entry that had none so the pair
      // groups into one encounter card. Undo removes only the new entry;
      // the backfilled initials stay (harmless).
      if (pat && srcId) {
        next = next.map(function (x) {
          return x.id === srcId && !x.encounterId ? _objectSpread(_objectSpread({}, x), {}, {
            encounterId: pat
          }) : x;
        });
      }
      return _objectSpread(_objectSpread({}, prev), {}, {
        entries: next
      });
    });
    showUndo({
      type: "log",
      ids: [newEntry.id],
      message: "Added " + editCode + " (" + adj.toFixed(2) + " wRVU" + (isNoCredit(newEntry) ? ", no credit" : "") + ")"
    });
    setEditId(null);
    setAddSourceId(null);
  };

  // Snapshot-authoritative save. WHAT an edit writes is decided in ONE place,
  // utils.js entryEditFields (check.js contract tests, 5f-18, 5f-19): an edit that
  // does not change the CPT code NEVER re-derives wRVU/description/category
  // from the database (the old path silently wrote 0 for an imported/unknown
  // code - editing just a note destroyed the value); the db is consulted only
  // when the user actively changed to a KNOWN code; a change to an unknown
  // code takes the explicit manual value - never a silent zero. And an edit
  // that changes neither the code nor the SET of modifiers writes neither
  // modifiers nor the adjusted wRVU: the stored snapshot stays exactly as it
  // is, whatever the modifier table says today. Only a changed code or
  // modifier is recalculated - never call calcAdj here. Returns true only
  // when the edit was written (addAnother opens add mode only then).
  var saveEdit = function saveEdit() {
    var orig = data.entries.find(function (e) {
      return e.id === editId;
    });
    if (!orig) {
      setEditId(null);
      return false;
    }
    if (editCallInfo().need || !isYMD(editDate)) return false; // Save is disabled in these states; backstop
    var edited = entryEditFields(orig, {
      date: editDate,
      cptCode: editCode,
      info: cptMap[editCode] || null,
      manualBase: editManualBase,
      modifiers: editMods,
      notes: editNotes,
      patient: editPatient
    });
    if (!edited) return false; // a changed, unknown code with no usable wRVU: Save is disabled in this state; backstop
    var call = editIsCall,
      siteKey = editSite,
      rederive = editRederive,
      applyEnc = editApplyEnc,
      id = editId;
    // Credit and site through utils.js entryWithCall (kept unless Call/
    // Private, site or the side of the start date changed, or the rule was
    // re-applied). The rest of the encounter - read from prev, matched on the
    // case BEFORE this edit - takes the new call fields when the box is
    // checked; only mates whose call fields change are rewritten.
    upd(function (prev) {
      var sites = prev.paySites || [];
      var cur = prev.entries.find(function (x) {
        return x.id === id;
      });
      if (!cur) return prev;
      var mates = applyEnc ? entryEncounterCallPlan(prev.entries, cur, call, siteKey, sites, rederive) : {};
      return _objectSpread(_objectSpread({}, prev), {}, {
        entries: prev.entries.map(function (e) {
          if (e.id === id) return entryWithCall(_objectSpread(_objectSpread(_objectSpread({}, e), edited), {}, {
            isCall: call
          }), e, call, siteKey, sites, rederive);
          return mates[e.id] || e;
        })
      });
    });
    setEditId(null);
    return true;
  };
  var toggleEditMod = function toggleEditMod(mc) {
    setEditMods(function (prev) {
      return prev.includes(mc) ? prev.filter(function (m) {
        return m !== mc;
      }) : [].concat(_toConsumableArray(prev), [mc]);
    });
  };

  // Ranked like Log's search (utils.js rankCPTMatches): exact code, prefix,
  // fewer typed words held only in weak ("~") search words, most-used,
  // favorites, short words (3 characters or fewer, not all digits) as whole
  // words, then at a word start, then CPT order - the top 10 are the likely
  // ones.
  var editUsage = useMemo(function () {
    var counts = {};
    (data.entries || []).forEach(function (e) {
      counts[e.cptCode] = (counts[e.cptCode] || 0) + 1;
    });
    return counts;
  }, [data.entries]);
  var editFiltered = useMemo(function () {
    if (!editSearch.trim()) return [];
    var q = editSearch.trim().toLowerCase();
    return rankCPTMatches(db.filter(function (c) {
      return matchesCPTQuery(c, q);
    }), q, editUsage, data.favorites || []).slice(0, 10);
  }, [editSearch, db, editUsage, data.favorites]);

  // Edit / add panel (add mode when editId is the sentinel)
  if (editId) {
    var isAddMode = editId === ADD_SENTINEL;
    var editInfo = cptMap[editCode];
    var editOrig = isAddMode ? null : data.entries.find(function (e) {
      return e.id === editId;
    });
    var editCodeChanged = editOrig ? editCode !== editOrig.cptCode : false;
    var editUnknownChanged = editCodeChanged && !editInfo;
    // Display mirrors what save will write: the stored snapshot for an
    // unchanged code (known or not - saveEdit never re-derives it), the db
    // value for a newly picked known code, the manual draft for an
    // actively-changed unknown code. Never a phantom 0.
    var editBase = editOrig && !editCodeChanged ? editOrig.baseRVU || 0 : editInfo ? editInfo.wRVU : editUnknownChanged ? parseFloat(editManualBase) || 0 : 0;
    // The adjusted wRVU follows Save's rule (utils.js entryEditKeeps, the test
    // entryEditFields writes by): while the code and the SET of modifiers are
    // the stored ones, Save writes neither, so the STORED value is shown as it
    // is - never recalculated. A changed code or modifier is recalculated
    // (editCalc), and the "Saved ..., after save ..." line under the tiles
    // shows both figures when they differ - but not while a changed code that
    // is not in the database has no usable typed wRVU (Save is disabled then,
    // so there is no "after save"). editBase above mirrors the base
    // entryEditFields resolves; check.js 5f-18 pins every line here and 5f-19
    // runs this block and saveEdit on made-up cases.
    var editKeeps = !isAddMode && entryEditKeeps(editOrig, editCode, editMods);
    var editCalc = calcAdj(editBase, editMods);
    var editStored = editOrig ? editOrig.adjustedRVU : editCalc;
    var editAdj = editKeeps && typeof editStored === "number" ? editStored : editCalc;
    var editReprice = !isAddMode && !!editOrig && !editKeeps && !(editUnknownChanged && isNaN(parseFloat(editManualBase))) && typeof editStored === "number" && editStored.toFixed(2) !== editCalc.toFixed(2);
    // Call site + credit (7b). The preview runs the SAME entryWithCall as
    // Save, so what it shows is what Save writes. editRuleNC is the current
    // site rule; a kept snapshot that disagrees offers "Apply site rule".
    var ci = editCallInfo();
    var editPv = entryWithCall({
      date: editDate,
      adjustedRVU: editAdj
    }, ci.src, editIsCall, editSite, ci.sites, editRederive);
    var editNC = isNoCredit(editPv);
    var editRuleNC = isNoCredit(entryWithCall({
      date: editDate,
      adjustedRVU: editAdj
    }, ci.src, editIsCall, editSite, ci.sites, true));
    var editMismatch = !isAddMode && !editRederive && editRuleNC !== editNC;
    var editSiteLbl = editIsCall ? entrySiteLabel(editPv, ci.sites) : "";
    var editMates = !isAddMode && editOrig ? entryEncounterCallPlan(data.entries, editOrig, editIsCall, editSite, ci.sites, editRederive) : {};
    var editMateOuts = Object.keys(editMates).map(function (k) {
      return editMates[k];
    });
    var editOffer = editIsCall && callNoCreditDate(editDate) ? payCreditOffers(ci.sites).filter(function (o) {
      return o.site.id === editSite;
    })[0] || null : null;
    var applyEditOffer = function applyEditOffer() {
      if (!editOffer || !confirm(payCreditConfirm([editOffer]))) return;
      var sid = editOffer.site.id;
      upd(function (prev) {
        return _objectSpread(_objectSpread({}, prev), {}, {
          paySites: payApplyNoCredit(prev.paySites || [], [sid])
        });
      });
    };
    // A cleared or impossible date would save "" and drop the case out of
    // every dated total (Log refuses it the same way).
    var editDateOk = isYMD(editDate);
    var editSaveDisabled = editUnknownChanged && isNaN(parseFloat(editManualBase)) || ci.need || !editDateOk;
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
      onClick: cancelEdit,
      style: _objectSpread(_objectSpread({}, S.backBtn), {}, {
        minHeight: 44
      })
    }, "Back"), /*#__PURE__*/React.createElement("h1", {
      style: _objectSpread(_objectSpread({}, S.title), {}, {
        marginBottom: 0
      })
    }, isAddMode ? "Add Procedure" : "Edit Procedure")), isAddMode && /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: "var(--text-muted)",
        marginTop: -10,
        marginBottom: 12
      }
    }, "Adding to this encounter - date, patient, call status and call site are carried over. Pick the CPT code below."), /*#__PURE__*/React.createElement("div", {
      style: S.caseFields
    }, /*#__PURE__*/React.createElement("div", {
      style: S.caseDate
    }, /*#__PURE__*/React.createElement("div", {
      style: S.fieldGroup
    }, /*#__PURE__*/React.createElement("label", {
      style: S.fieldLabel
    }, "Date"), /*#__PURE__*/React.createElement("input", {
      type: "date",
      value: editDate,
      onChange: function onChange(e) {
        return setEditDate(e.target.value);
      },
      style: _objectSpread(_objectSpread({}, S.dateInput), {}, {
        width: "100%",
        padding: "10px",
        WebkitAppearance: "none",
        appearance: "none"
      })
    }), !editDateOk && /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: "var(--accent-amber)",
        marginTop: 4
      }
    }, "Pick a valid date"))), /*#__PURE__*/React.createElement("div", {
      style: S.casePatient
    }, /*#__PURE__*/React.createElement("div", {
      style: S.fieldGroup
    }, /*#__PURE__*/React.createElement("label", {
      style: S.fieldLabel
    }, "Patient ID"), /*#__PURE__*/React.createElement("input", {
      type: "text",
      value: editPatient,
      onChange: function onChange(e) {
        var v = e.target.value;
        var r = notesForInitials(editNotes, editPatient, v, editNotesLinked.current);
        editNotesLinked.current = r.linked;
        setEditPatient(v);
        setEditNotes(r.notes);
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
        setEditIsCall(false);
        setEditSite("");
      },
      style: {
        flex: 1,
        minHeight: 44,
        padding: "8px 12px",
        borderRadius: 10,
        border: !editIsCall ? "2px solid var(--ring-primary)" : "1px solid var(--border-default)",
        background: !editIsCall ? "var(--wash-primary-strong)" : "var(--bg-card)",
        color: !editIsCall ? "var(--accent-sky)" : "var(--text-dim)",
        fontSize: 12,
        fontWeight: 600,
        cursor: "pointer"
      }
    }, "Private"), /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        setEditIsCall(true);
      },
      style: {
        flex: 1,
        minHeight: 44,
        padding: "8px 12px",
        borderRadius: 10,
        border: editIsCall ? "2px solid var(--ring-call)" : "1px solid var(--border-default)",
        background: editIsCall ? "var(--wash-call-strong)" : "var(--bg-card)",
        color: editIsCall ? "var(--accent-violet)" : "var(--text-dim)",
        fontSize: 12,
        fontWeight: 600,
        cursor: "pointer"
      }
    }, "Call")), editIsCall && (ci.sites.length > 0 || ci.gone) && /*#__PURE__*/React.createElement("div", {
      style: {
        marginBottom: 10
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: ci.need ? "var(--accent-amber)" : "var(--text-muted)",
        marginBottom: 6
      }
    }, ci.need ? "Pick the call site" : "Call site"), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 6,
        flexWrap: "wrap"
      }
    }, ci.sites.map(function (s) {
      var note = paySiteCreditNote(s, editDate);
      return /*#__PURE__*/React.createElement("button", {
        key: s.id,
        onClick: function onClick() {
          setEditSite(s.id);
        },
        style: siteChip(editSite === s.id)
      }, s.name, note ? /*#__PURE__*/React.createElement("span", {
        style: {
          fontWeight: 400,
          fontSize: 11
        }
      }, " - " + note) : null);
    }), ci.gone && /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        setEditSite(ci.gone.id);
      },
      style: siteChip(editSite === ci.gone.id)
    }, ci.gone.label), /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        setEditSite(CALL_SITE_OTHER);
      },
      style: siteChip(editSite === CALL_SITE_OTHER)
    }, "Other site")), editOffer && /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 8,
        padding: "10px 12px",
        borderRadius: 10,
        background: "var(--wash-warning-soft)",
        border: "1px solid rgba(var(--edge-warning-rgb),0.3)"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: "var(--text-primary)",
        lineHeight: 1.5
      }
    }, editOffer.site.name + " still credits its call cases. The built-in " + editOffer.def.name + " rule gives call cases from " + fmt(CALL_NO_CREDIT_FROM) + " no wRVU credit."), /*#__PURE__*/React.createElement("button", {
      onClick: applyEditOffer,
      style: {
        marginTop: 6,
        minHeight: 44,
        padding: "0 14px",
        borderRadius: 8,
        border: "1px solid rgba(var(--edge-warning-rgb),0.4)",
        background: "transparent",
        color: "var(--accent-amber)",
        fontSize: 12,
        fontWeight: 600,
        cursor: "pointer"
      }
    }, "No credit for " + editOffer.site.name))), /*#__PURE__*/React.createElement("div", {
      style: S.fieldGroup
    }, /*#__PURE__*/React.createElement("label", {
      style: S.fieldLabel
    }, "CPT Code"), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 8,
        alignItems: "center"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        padding: "8px 12px",
        background: "var(--bg-card)",
        border: "1px solid var(--border-default)",
        borderRadius: 8,
        color: editCode ? "var(--accent-sky)" : "var(--text-faint)",
        fontFamily: "JetBrains Mono",
        fontWeight: 600
      }
    }, editCode || "\u2014")), /*#__PURE__*/React.createElement("input", {
      type: "text",
      value: editSearch,
      onChange: function onChange(e) {
        return setEditSearch(e.target.value);
      },
      autoCorrect: "off",
      autoCapitalize: "off",
      spellCheck: false,
      placeholder: isAddMode ? "Search for the CPT code..." : "Search to change CPT code...",
      autoFocus: isAddMode,
      style: _objectSpread(_objectSpread({}, S.searchInput), {}, {
        marginTop: 8
      })
    }), editFiltered.length > 0 && /*#__PURE__*/React.createElement("div", {
      style: {
        maxHeight: 200,
        overflowY: "auto",
        marginTop: 4
      }
    }, editFiltered.map(function (c) {
      return /*#__PURE__*/React.createElement("button", {
        key: c.code,
        onClick: function onClick() {
          setEditCode(c.code);
          setEditSearch("");
        },
        style: _objectSpread(_objectSpread({}, S.resultItem), {}, {
          padding: "6px 10px"
        })
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          display: "flex",
          justifyContent: "space-between"
        }
      }, /*#__PURE__*/React.createElement("span", {
        style: {
          fontSize: 12,
          fontFamily: "JetBrains Mono",
          color: "var(--accent-sky)"
        }
      }, c.code), /*#__PURE__*/React.createElement("span", {
        style: {
          fontSize: 11,
          color: "var(--text-muted)"
        }
      }, c.wRVU, " wRVU")), /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 11,
          color: "var(--text-muted)"
        }
      }, c.friendly || c.desc), c.friendly && /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 10,
          color: "var(--text-faint)"
        }
      }, c.desc));
    })), !isAddMode && /^\d{5}$/.test(editSearch.trim()) && !cptMap[editSearch.trim()] && /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        setEditCode(editSearch.trim());
        setEditSearch("");
      },
      style: _objectSpread(_objectSpread({}, S.resultItem), {}, {
        padding: "6px 10px",
        marginTop: 4,
        border: "1px dashed rgba(var(--edge-warning-rgb),0.4)"
      })
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 12,
        fontFamily: "JetBrains Mono",
        color: "var(--accent-amber)",
        fontWeight: 600
      }
    }, editSearch.trim()), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 11,
        color: "var(--text-muted)",
        marginLeft: 6
      }
    }, "use as entered - not in database, set wRVU below")), editInfo && /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 12,
        color: "var(--text-muted)",
        marginTop: 4
      }
    }, editInfo.friendly || editInfo.desc), editInfo && editInfo.friendly && /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 10,
        color: "var(--text-faint)",
        marginTop: 2
      }
    }, editInfo.desc)), editUnknownChanged && /*#__PURE__*/React.createElement("div", {
      style: {
        padding: "10px 12px",
        borderRadius: 10,
        background: "var(--wash-warning-soft)",
        border: "1px solid rgba(var(--edge-warning-rgb),0.3)",
        marginBottom: 10
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: "var(--accent-amber)",
        fontWeight: 600,
        marginBottom: 6
      }
    }, "CPT ", editCode, " is not in the database"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 10,
        color: "var(--text-muted)",
        marginBottom: 6
      }
    }, "Set its wRVU yourself - the prior value (", editOrig ? editOrig.baseRVU || 0 : 0, ") is prefilled, so leaving it keeps that value."), /*#__PURE__*/React.createElement("input", {
      type: "text",
      inputMode: "decimal",
      value: editManualBase,
      onChange: function onChange(e) {
        setEditManualBase(e.target.value.replace(/[^0-9.]/g, ""));
      },
      placeholder: "wRVU",
      style: _objectSpread(_objectSpread({}, S.numberInput), {}, {
        width: "100%"
      })
    })), /*#__PURE__*/React.createElement("div", {
      style: S.fieldGroup
    }, /*#__PURE__*/React.createElement("label", {
      style: S.fieldLabel
    }, "Modifiers"), /*#__PURE__*/React.createElement("div", {
      style: S.modGrid
    }, MODIFIERS.map(function (m) {
      return /*#__PURE__*/React.createElement("button", {
        key: m.code,
        onClick: function onClick() {
          return toggleEditMod(m.code);
        },
        style: editMods.includes(m.code) ? S.modBtnActive : S.modBtn
      }, /*#__PURE__*/React.createElement("span", {
        style: S.modCode
      }, m.code), /*#__PURE__*/React.createElement("span", {
        style: S.modLabel
      }, m.label), /*#__PURE__*/React.createElement("span", {
        style: S.modFactor
      }, m.desc));
    }))), /*#__PURE__*/React.createElement("div", {
      style: _objectSpread(_objectSpread({}, S.card), {}, {
        marginBottom: 12
      })
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        justifyContent: "space-around"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        textAlign: "center"
      }
    }, /*#__PURE__*/React.createElement("div", {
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
    }, editBase.toFixed(2))), editMods.length > 0 && /*#__PURE__*/React.createElement("div", {
      style: {
        textAlign: "center"
      }
    }, /*#__PURE__*/React.createElement("div", {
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
    }, editAdj.toFixed(2))), /*#__PURE__*/React.createElement("div", {
      style: {
        textAlign: "center"
      }
    }, /*#__PURE__*/React.createElement("div", {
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
    }, "$", (creditedRVU(editPv) * settings.ratePerRVU).toFixed(0)), editNC && /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 2
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: S.ncTag
    }, "no credit")))), editReprice && /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: "var(--text-muted)",
        textAlign: "center",
        marginTop: 8,
        lineHeight: 1.5
      }
    }, "Saved " + editStored.toFixed(2) + " wRVU, after save " + editCalc.toFixed(2))), editMismatch && /*#__PURE__*/React.createElement("div", {
      style: {
        padding: "10px 12px",
        borderRadius: 10,
        background: "var(--wash-warning-soft)",
        border: "1px solid rgba(var(--edge-warning-rgb),0.3)",
        marginBottom: 10
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: "var(--text-primary)",
        lineHeight: 1.5
      }
    }, editRuleNC ? "Saved with credit. Call cases at " + editSiteLbl + " dated " + fmt(CALL_NO_CREDIT_FROM) + " or later now earn no wRVU credit." : "Saved as no credit. " + (editSiteLbl ? "Call cases at " + editSiteLbl + " now earn credit." : "A call case with no site earns credit.")), /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        setEditRederive(true);
      },
      style: {
        marginTop: 6,
        minHeight: 44,
        padding: "0 14px",
        borderRadius: 8,
        border: "1px solid rgba(var(--edge-warning-rgb),0.4)",
        background: "transparent",
        color: "var(--accent-amber)",
        fontSize: 12,
        fontWeight: 600,
        cursor: "pointer"
      }
    }, "Apply site rule")), /*#__PURE__*/React.createElement("div", {
      style: S.fieldGroup
    }, /*#__PURE__*/React.createElement("label", {
      style: S.fieldLabel
    }, "Case Notes"), /*#__PURE__*/React.createElement("textarea", {
      value: editNotes,
      onChange: function onChange(e) {
        editNotesLinked.current = notesLinkAfterEdit(editNotesLinkable.current, e.target.value, editPatient);
        setEditNotes(e.target.value);
      },
      placeholder: "Complexity, attending, indication, complications...",
      style: S.notesInput,
      rows: 2
    })), editMateOuts.length > 0 && /*#__PURE__*/React.createElement("label", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 10,
        minHeight: 44,
        fontSize: 12,
        color: "var(--text-primary)",
        cursor: "pointer",
        marginBottom: 8
      }
    }, /*#__PURE__*/React.createElement("input", {
      type: "checkbox",
      checked: editApplyEnc,
      onChange: function onChange(e) {
        setEditApplyEnc(e.target.checked);
      },
      style: {
        width: 20,
        height: 20,
        flexShrink: 0
      }
    }), "Also set the other " + editMateOuts.length + " procedure" + (editMateOuts.length === 1 ? "" : "s") + " for " + editOrig.encounterId + " on " + fmt(editOrig.date) + " to " + (editIsCall ? "Call" + (editSiteLbl ? " - " + editSiteLbl : "") : "Private") + (editMateOuts.some(isNoCredit) ? " (no credit)" : "")), !isAddMode && /*#__PURE__*/React.createElement("button", {
      onClick: addAnother,
      className: "rvu-action",
      disabled: editSaveDisabled,
      style: {
        width: "100%",
        marginBottom: 10,
        padding: "9px 12px",
        borderRadius: 10,
        border: "1px dashed rgba(var(--edge-primary-rgb),0.4)",
        background: "var(--wash-primary-low)",
        color: "var(--accent-sky)",
        fontSize: 12,
        fontWeight: 600,
        cursor: "pointer",
        opacity: editSaveDisabled ? 0.4 : 1
      }
    }, "+ Save + add another procedure to this encounter"), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 8
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: cancelEdit,
      style: S.secondaryBtn
    }, "Cancel"), isAddMode ? /*#__PURE__*/React.createElement("button", {
      onClick: saveAdd,
      className: "rvu-action",
      disabled: !editInfo || ci.need || !editDateOk,
      style: _objectSpread(_objectSpread({}, S.saveBtn), {}, {
        flex: 1,
        opacity: editInfo && !ci.need && editDateOk ? 1 : 0.4
      })
    }, "Add Procedure") : /*#__PURE__*/React.createElement("button", {
      onClick: saveEdit,
      className: "rvu-action",
      disabled: editSaveDisabled,
      style: _objectSpread(_objectSpread({}, S.saveBtn), {}, {
        flex: 1,
        opacity: editSaveDisabled ? 0.4 : 1
      })
    }, "Save Changes")), !isAddMode && /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        var id = editId;
        setEditId(null);
        setAddSourceId(null);
        del(id);
      },
      style: _objectSpread(_objectSpread({}, S.dangerBtn), {}, {
        width: "100%",
        marginTop: 10,
        minHeight: 44
      })
    }, "Delete this procedure"));
  }

  // One-tap fix-up (7b): call cases since the start date saved with no call
  // site (logged before Log had the site picker) earn credit until a site is
  // picked. Pick it once for all of them (utils.js entrySitelessCallPlan,
  // credit by the rule per case; Undo restores them). Shown only while some
  // current site would change their credit; "Not now" hides it this visit.
  var fixSites = (data.paySites || []).filter(function (s) {
    return !!paySiteById(data.paySites, s && s.id);
  });
  var fixCases = entrySitelessCalls(entries, fixKept);
  var keepFixCase = function keepFixCase(id) {
    var next = fixKept.concat([id]);
    setFixKept(next);
    try {
      localStorage.setItem("rvu-callfix-kept", JSON.stringify(next));
    } catch (e) {}
  };
  var fixOffers = payCreditOffers(fixSites);
  var showFix = !fixHidden && fixCases.length > 0 && (fixSites.some(function (s) {
    return s.casesEarnRVU === false;
  }) || fixOffers.length > 0);
  var applyFixOffer = function applyFixOffer(o) {
    if (!confirm(payCreditConfirm([o]))) return;
    var sid = o.site.id;
    upd(function (prev) {
      return _objectSpread(_objectSpread({}, prev), {}, {
        paySites: payApplyNoCredit(prev.paySites || [], [sid])
      });
    });
  };
  var applyFix = function applyFix(s) {
    var kept = fixKept;
    var cases = entrySitelessCalls(data.entries, kept);
    if (!cases.length) return;
    var plan = entrySitelessCallPlan(data.entries, s.id, data.paySites || [], kept);
    var outs = Object.keys(plan).map(function (k) {
      return plan[k];
    });
    var ncOut = outs.filter(isNoCredit),
      ncSum = ncOut.reduce(function (t, e) {
        return t + noCreditRVU(e);
      }, 0);
    var ds = cases.map(function (e) {
        return e.date;
      }).sort(),
      n = cases.length;
    var range = ds[0] === ds[n - 1] ? fmt(ds[0]) : fmt(ds[0]) + " - " + fmt(ds[n - 1]);
    // A site with a pending built-in credit offer still credits: say how to
    // take the offer first (credit is set when a case is written, so taking
    // it afterwards would not change these cases).
    var offer = fixOffers.filter(function (o) {
      return o.site.id === s.id;
    })[0];
    if (!confirm("Set the call site of " + n + " call case" + (n === 1 ? "" : "s") + " (" + range + ") to " + s.name + "?\n\n" + (ncOut.length ? (ncOut.length === n ? (n === 1 ? "It" : "They") + " will" : ncOut.length + " of them will") + " be logged with no wRVU credit - " + ncSum.toFixed(1) + " wRVU out of your totals." : (n === 1 ? "It keeps its" : "They keep their") + " wRVU credit." + (offer ? " " + s.name + " still credits call cases. For the built-in " + offer.def.name + " rule (no credit from " + fmt(CALL_NO_CREDIT_FROM) + "), tap Cancel, then \"No credit for " + s.name + "\" first." : "")) + "\n\nYou can Undo.")) return;
    var sid = s.id;
    // Undo puts back only cases still exactly as written here (`written`).
    var undo = {
      type: "restore",
      entries: cases,
      written: {},
      message: "Set " + n + " call case" + (n === 1 ? "" : "s") + " to " + s.name
    };
    upd(function (prev) {
      var p = entrySitelessCallPlan(prev.entries, sid, prev.paySites || [], kept);
      undo.written = p;
      return _objectSpread(_objectSpread({}, prev), {}, {
        entries: prev.entries.map(function (e) {
          return p[e.id] || e;
        })
      });
    });
    if (showUndo) showUndo(undo);
  };
  var filterRow = {
    display: "flex",
    flexWrap: "wrap",
    gap: 6,
    marginTop: 8
  };
  var filterChip = function filterChip(active) {
    return _objectSpread(_objectSpread({}, active ? S.catBtnActive : S.catBtn), {}, {
      padding: "6px 8px"
    });
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "rvu-readable",
    style: S.page
  }, /*#__PURE__*/React.createElement("div", {
    style: S.header
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "flex-start",
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("h1", {
    style: S.title
  }, "History"), /*#__PURE__*/React.createElement("p", {
    style: S.subtitle
  }, filteredCount === entries.length ? entries.length + " procedures" : filteredCount + " of " + entries.length + " procedures", ncF > 0 ? " (" + ncF + " no credit)" : "", "  ", tF.toFixed(1), " wRVUs", filteredCount < entries.length ? " (filtered)" : "")), filtered.length > 0 && /*#__PURE__*/React.createElement("button", {
    onClick: exportFiltered,
    style: {
      minWidth: 44,
      minHeight: 44,
      flexShrink: 0,
      padding: "6px 12px",
      borderRadius: 8,
      border: "1px solid rgba(var(--edge-success-rgb),0.3)",
      background: "var(--wash-success-subtle)",
      color: "var(--accent-green)",
      fontSize: 12,
      fontWeight: 600,
      cursor: "pointer",
      whiteSpace: "nowrap",
      marginTop: 4
    }
  }, "Export CSV"))), showFix && /*#__PURE__*/React.createElement("div", {
    style: _objectSpread(_objectSpread({}, S.card), {}, {
      border: "1px solid rgba(var(--edge-warning-rgb),0.4)",
      background: "var(--wash-warning-soft)"
    })
  }, /*#__PURE__*/React.createElement("div", {
    style: S.cardLabel
  }, "Call cases without a site"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: "var(--text-primary)",
      marginTop: 6,
      lineHeight: 1.5
    }
  }, fixCases.length + " call case" + (fixCases.length === 1 ? " dated " + fmt(CALL_NO_CREDIT_FROM) + " or later has" : "s dated " + fmt(CALL_NO_CREDIT_FROM) + " or later have") + " no call site (logged before Log asked for one), so " + (fixCases.length === 1 ? "it counts for wRVU credit. Pick its site below; tap Keep as is if it was at another hospital." : "they count for wRVU credit. Pick their site below; tap Keep as is for any that was at another hospital.")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 8
    }
  }, fixCases.slice().sort(function (a, b) {
    return a.date < b.date ? -1 : a.date > b.date ? 1 : 0;
  }).map(function (e) {
    return /*#__PURE__*/React.createElement("div", {
      key: e.id,
      style: {
        display: "flex",
        alignItems: "center",
        gap: 8,
        minHeight: 36,
        borderTop: "1px solid rgba(var(--edge-divider-rgb),0.3)"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        flex: 1,
        minWidth: 0,
        fontSize: 12,
        color: "var(--text-primary)",
        overflow: "hidden",
        textOverflow: "ellipsis",
        whiteSpace: "nowrap"
      }
    }, fmtShort(e.date) + " \xB7 " + e.cptCode + (e.encounterId ? " \xB7 " + e.encounterId : "")), /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        keepFixCase(e.id);
      },
      style: {
        minHeight: 36,
        padding: "0 10px",
        borderRadius: 8,
        border: "1px solid var(--border-default)",
        background: "transparent",
        color: "var(--text-muted)",
        fontSize: 11,
        cursor: "pointer",
        flexShrink: 0
      }
    }, "Keep as is"));
  })), fixOffers.map(function (o) {
    return /*#__PURE__*/React.createElement("div", {
      key: o.site.id,
      style: {
        marginTop: 8
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: "var(--text-primary)",
        lineHeight: 1.5
      }
    }, o.site.name + " still credits its call cases. The built-in " + o.def.name + " rule gives call cases from " + fmt(CALL_NO_CREDIT_FROM) + " no wRVU credit - apply it before picking the site below, so " + (fixCases.length === 1 ? "this case follows" : "these cases follow") + " it."), /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        applyFixOffer(o);
      },
      style: {
        marginTop: 6,
        minHeight: 44,
        padding: "0 14px",
        borderRadius: 8,
        border: "1px solid rgba(var(--edge-warning-rgb),0.4)",
        background: "transparent",
        color: "var(--accent-amber)",
        fontSize: 12,
        fontWeight: 600,
        cursor: "pointer"
      }
    }, "No credit for " + o.site.name));
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 6,
      flexWrap: "wrap",
      marginTop: 8
    }
  }, fixSites.map(function (s) {
    var offered = fixOffers.some(function (o) {
      return o.site.id === s.id;
    });
    var note = offered ? "still credits" : paySiteCreditNote(s, CALL_NO_CREDIT_FROM);
    return /*#__PURE__*/React.createElement("button", {
      key: s.id,
      onClick: function onClick() {
        applyFix(s);
      },
      style: siteChip(false)
    }, s.name, note ? /*#__PURE__*/React.createElement("span", {
      style: {
        fontWeight: 400,
        fontSize: 11
      }
    }, " - " + note) : null);
  })), /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      setFixHidden(true);
    },
    style: _objectSpread(_objectSpread({}, S.secondaryBtn), {}, {
      marginTop: 10,
      minHeight: 44
    })
  }, "Not now")), /*#__PURE__*/React.createElement("input", {
    type: "text",
    value: filter,
    onChange: function onChange(e) {
      return setFilter(e.target.value);
    },
    placeholder: "Search procedures, codes, notes...",
    autoCorrect: "off",
    autoCapitalize: "off",
    spellCheck: false,
    style: S.searchInput
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    role: "group",
    "aria-label": "Date range",
    style: filterRow
  }, [{
    id: "all",
    label: "All"
  }, {
    id: "today",
    label: "Today"
  }, {
    id: "week",
    label: "Week"
  }, {
    id: "month",
    label: "Month"
  }, {
    id: "lastMonth",
    label: "Last Mo"
  }, {
    id: "quarter",
    label: "Quarter"
  }, {
    id: "ytd",
    label: "YTD"
  }, {
    id: "custom",
    label: "Custom"
  }].map(function (r) {
    return /*#__PURE__*/React.createElement("button", {
      key: r.id,
      onClick: function onClick() {
        setDateRange(r.id);
      },
      style: filterChip(dateRange === r.id)
    }, r.label);
  })), dateRange === "custom" && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: 8,
      marginTop: 6
    }
  }, /*#__PURE__*/React.createElement("label", {
    style: _objectSpread(_objectSpread({}, S.fieldLabel), {}, {
      flex: "1 1 10.75rem",
      minWidth: 0,
      marginBottom: 0
    })
  }, "From", /*#__PURE__*/React.createElement("input", {
    type: "date",
    value: customStart,
    onChange: function onChange(e) {
      setCustomStart(e.target.value);
    },
    style: _objectSpread(_objectSpread({}, S.dateInput), {}, {
      display: "block",
      width: "100%",
      marginTop: 4,
      padding: "6px 8px",
      WebkitAppearance: "none",
      appearance: "none"
    })
  })), /*#__PURE__*/React.createElement("label", {
    style: _objectSpread(_objectSpread({}, S.fieldLabel), {}, {
      flex: "1 1 10.75rem",
      minWidth: 0,
      marginBottom: 0
    })
  }, "To", /*#__PURE__*/React.createElement("input", {
    type: "date",
    value: customEnd,
    onChange: function onChange(e) {
      setCustomEnd(e.target.value);
    },
    style: _objectSpread(_objectSpread({}, S.dateInput), {}, {
      display: "block",
      width: "100%",
      marginTop: 4,
      padding: "6px 8px",
      WebkitAppearance: "none",
      appearance: "none"
    })
  })))), /*#__PURE__*/React.createElement("div", {
    role: "group",
    "aria-label": "Procedure type",
    style: filterRow
  }, ["all", "private", "call"].concat(entries.some(isNoCredit) || showCallFilter === "nc" ? ["nc"] : []).map(function (t) {
    return /*#__PURE__*/React.createElement("button", {
      key: t,
      onClick: function onClick() {
        setShowCallFilter(t);
      },
      style: filterChip(showCallFilter === t)
    }, t === "all" ? "All Types" : t === "private" ? "Private" : t === "call" ? "Call" : "No credit");
  })), /*#__PURE__*/React.createElement("div", {
    role: "group",
    "aria-label": "Sort",
    style: filterRow
  }, ["date", "rvu", "code"].map(function (s) {
    return /*#__PURE__*/React.createElement("button", {
      key: s,
      onClick: function onClick() {
        return setSortBy(s);
      },
      style: filterChip(sortBy === s)
    }, "Sort: ", s === "rvu" ? "wRVU" : s);
  })), /*#__PURE__*/React.createElement("div", {
    role: "group",
    "aria-label": "Group",
    style: filterRow
  }, ["date", "category", "none"].map(function (g) {
    return /*#__PURE__*/React.createElement("button", {
      key: g,
      onClick: function onClick() {
        return setGroupBy(g);
      },
      style: filterChip(groupBy === g)
    }, "Group: ", g);
  })), (dateRange !== "all" || showCallFilter === "nc") && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 8,
      padding: "2px 10px",
      borderRadius: 8,
      background: "var(--wash-primary-soft)",
      border: "1px solid rgba(var(--edge-primary-rgb),0.15)",
      display: "flex",
      gap: 8,
      justifyContent: "space-between",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      minWidth: 0,
      overflowWrap: "anywhere",
      color: "var(--accent-sky)"
    }
  }, filteredCount, " procedures", ncF > 0 ? " (" + ncF + " no credit)" : "", " | ", tF.toFixed(1), " wRVUs | $", (tF * settings.ratePerRVU).toFixed(0)), /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      setDateRange("all");
      setShowCallFilter("all");
    },
    style: {
      minWidth: 44,
      minHeight: 44,
      flexShrink: 0,
      padding: "0 4px",
      fontSize: 12,
      color: "var(--text-dim)",
      background: "none",
      border: "none",
      cursor: "pointer",
      textDecoration: "underline"
    }
  }, "Clear filters")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 12,
      overflowWrap: "anywhere"
    }
  }, Object.keys(grouped).length === 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center",
      color: "var(--text-dim)",
      padding: 40
    }
  }, entries.length === 0 ? "No procedures logged yet" : "No procedures match your filters"), Object.entries(grouped).map(function (_ref5) {
    var _ref6 = _slicedToArray(_ref5, 2),
      group = _ref6[0],
      allItems = _ref6[1];
    var items = allItems.filter(function (e) {
      return visibleIds[e.id];
    });
    if (items.length === 0) return null;
    var encounters = groupBy === "date" ? buildEncounters(items) : null;
    var gNC = allItems.filter(isNoCredit).length;
    return /*#__PURE__*/React.createElement("div", {
      key: group,
      style: {
        marginBottom: 16
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: S.groupHeader
    }, groupBy === "date" ? fmt(group) : group, /*#__PURE__*/React.createElement("span", {
      style: {
        color: "var(--text-dim)",
        fontWeight: 400
      }
    }, "  ", allItems.reduce(function (s, e) {
      return s + creditedRVU(e);
    }, 0).toFixed(1), " wRVU  (", allItems.length, gNC > 0 ? ", " + gNC + " no credit" : "", ")", items.length < allItems.length ? " - showing " + items.length : "")), encounters ? encounters.map(function (enc, ei) {
      if (enc.type === "single") return renderProcRow(enc.entry, false);
      // The card's call tag names the site only when every procedure shares it.
      var encSite = enc.entries[0].isCall ? entrySiteLabel(enc.entries[0], data.paySites || []) : "";
      if (!enc.entries.every(function (x) {
        return (x.isCall ? entrySiteLabel(x, data.paySites || []) : "") === encSite;
      })) encSite = "";
      return /*#__PURE__*/React.createElement("div", {
        key: enc.patient + "-" + ei,
        style: {
          background: "var(--wash-primary-faint)",
          border: "1px solid rgba(var(--edge-primary-rgb),0.12)",
          borderRadius: 10,
          marginBottom: 6,
          overflow: "hidden"
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          padding: "8px 12px",
          display: "flex",
          flexWrap: "wrap",
          gap: 8,
          justifyContent: "space-between",
          alignItems: "center",
          borderBottom: "1px solid rgba(var(--edge-primary-rgb),0.1)"
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          display: "flex",
          flexWrap: "wrap",
          minWidth: 0,
          alignItems: "center",
          gap: 6
        }
      }, /*#__PURE__*/React.createElement("span", {
        style: {
          fontSize: 12,
          fontWeight: 700,
          color: "var(--accent-sky)"
        }
      }, enc.patient), /*#__PURE__*/React.createElement("span", {
        style: {
          fontSize: 10,
          color: "var(--text-dim)"
        }
      }, enc.entries.length, " procedures"), enc.ncCount > 0 && /*#__PURE__*/React.createElement("span", {
        style: S.ncTag
      }, enc.ncCount === enc.entries.length ? "no credit" : "mixed"), enc.entries[0].isCall && /*#__PURE__*/React.createElement("span", {
        style: {
          fontSize: 9,
          color: "var(--accent-violet)",
          background: "var(--tag-call-selected)",
          padding: "1px 5px",
          borderRadius: 3
        }
      }, "call" + (encSite ? " \xB7 " + encSite : ""))), /*#__PURE__*/React.createElement("div", {
        style: {
          textAlign: "right",
          display: "flex",
          marginLeft: "auto",
          minWidth: 0,
          alignItems: "center",
          gap: 8
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          minWidth: 0
        }
      }, /*#__PURE__*/React.createElement("span", {
        style: {
          fontSize: 14,
          fontFamily: "JetBrains Mono",
          color: "var(--text-primary)",
          fontWeight: 700
        }
      }, enc.totalRVU.toFixed(2)), /*#__PURE__*/React.createElement("span", {
        style: {
          fontSize: 10,
          color: "var(--accent-green)",
          fontFamily: "JetBrains Mono",
          marginLeft: 6
        }
      }, "$", (enc.totalRVU * settings.ratePerRVU).toFixed(0))), /*#__PURE__*/React.createElement("button", {
        onClick: function onClick() {
          startAdd(enc.entries[0]);
        },
        style: {
          minWidth: 44,
          minHeight: 44,
          flexShrink: 0,
          padding: "6px 10px",
          borderRadius: 6,
          border: "1px solid rgba(var(--edge-primary-rgb),0.35)",
          background: "transparent",
          color: "var(--accent-sky)",
          fontSize: 12,
          fontWeight: 700,
          cursor: "pointer",
          whiteSpace: "nowrap"
        }
      }, "+ Add"))), /*#__PURE__*/React.createElement("div", {
        style: {
          padding: "0 4px"
        }
      }, enc.entries.map(function (e) {
        return renderProcRow(e, true);
      })), enc.entries[0].notes && /*#__PURE__*/React.createElement("div", {
        style: {
          padding: "4px 12px 8px",
          fontSize: 11,
          color: "var(--text-dim)",
          fontStyle: "italic"
        }
      }, enc.entries[0].notes));
    }) : items.map(function (e) {
      return renderProcRow(e, false);
    }));
  }), filtered.length > visible.count && /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      setRowLimit(visible.count + ROWS_STEP);
    },
    style: _objectSpread(_objectSpread({}, S.secondaryBtn), {}, {
      width: "100%",
      minHeight: 44,
      marginBottom: 12
    })
  }, "Show more (" + (filtered.length - visible.count) + " remaining)")));
}
