function kf(i) {
  return i && i.__esModule && Object.prototype.hasOwnProperty.call(i, "default") ? i.default : i;
}
var ks = { exports: {} }, We = {};
var Ju;
function bf() {
  if (Ju) return We;
  Ju = 1;
  var i = /* @__PURE__ */ Symbol.for("react.element"), o = /* @__PURE__ */ Symbol.for("react.portal"), l = /* @__PURE__ */ Symbol.for("react.fragment"), s = /* @__PURE__ */ Symbol.for("react.strict_mode"), h = /* @__PURE__ */ Symbol.for("react.profiler"), d = /* @__PURE__ */ Symbol.for("react.provider"), g = /* @__PURE__ */ Symbol.for("react.context"), y = /* @__PURE__ */ Symbol.for("react.forward_ref"), m = /* @__PURE__ */ Symbol.for("react.suspense"), E = /* @__PURE__ */ Symbol.for("react.memo"), R = /* @__PURE__ */ Symbol.for("react.lazy"), S = Symbol.iterator;
  function O(b) {
    return b === null || typeof b != "object" ? null : (b = S && b[S] || b["@@iterator"], typeof b == "function" ? b : null);
  }
  var F = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, w = Object.assign, k = {};
  function T(b, M, ee) {
    this.props = b, this.context = M, this.refs = k, this.updater = ee || F;
  }
  T.prototype.isReactComponent = {}, T.prototype.setState = function(b, M) {
    if (typeof b != "object" && typeof b != "function" && b != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, b, M, "setState");
  }, T.prototype.forceUpdate = function(b) {
    this.updater.enqueueForceUpdate(this, b, "forceUpdate");
  };
  function C() {
  }
  C.prototype = T.prototype;
  function N(b, M, ee) {
    this.props = b, this.context = M, this.refs = k, this.updater = ee || F;
  }
  var U = N.prototype = new C();
  U.constructor = N, w(U, T.prototype), U.isPureReactComponent = !0;
  var P = Array.isArray, x = Object.prototype.hasOwnProperty, D = { current: null }, K = { key: !0, ref: !0, __self: !0, __source: !0 };
  function Z(b, M, ee) {
    var me, se = {}, Le = null, Se = null;
    if (M != null) for (me in M.ref !== void 0 && (Se = M.ref), M.key !== void 0 && (Le = "" + M.key), M) x.call(M, me) && !K.hasOwnProperty(me) && (se[me] = M[me]);
    var ce = arguments.length - 2;
    if (ce === 1) se.children = ee;
    else if (1 < ce) {
      for (var xe = Array(ce), Ee = 0; Ee < ce; Ee++) xe[Ee] = arguments[Ee + 2];
      se.children = xe;
    }
    if (b && b.defaultProps) for (me in ce = b.defaultProps, ce) se[me] === void 0 && (se[me] = ce[me]);
    return { $$typeof: i, type: b, key: Le, ref: Se, props: se, _owner: D.current };
  }
  function X(b, M) {
    return { $$typeof: i, type: b.type, key: M, ref: b.ref, props: b.props, _owner: b._owner };
  }
  function he(b) {
    return typeof b == "object" && b !== null && b.$$typeof === i;
  }
  function fe(b) {
    var M = { "=": "=0", ":": "=2" };
    return "$" + b.replace(/[=:]/g, function(ee) {
      return M[ee];
    });
  }
  var te = /\/+/g;
  function W(b, M) {
    return typeof b == "object" && b !== null && b.key != null ? fe("" + b.key) : M.toString(36);
  }
  function J(b, M, ee, me, se) {
    var Le = typeof b;
    (Le === "undefined" || Le === "boolean") && (b = null);
    var Se = !1;
    if (b === null) Se = !0;
    else switch (Le) {
      case "string":
      case "number":
        Se = !0;
        break;
      case "object":
        switch (b.$$typeof) {
          case i:
          case o:
            Se = !0;
        }
    }
    if (Se) return Se = b, se = se(Se), b = me === "" ? "." + W(Se, 0) : me, P(se) ? (ee = "", b != null && (ee = b.replace(te, "$&/") + "/"), J(se, M, ee, "", function(Ee) {
      return Ee;
    })) : se != null && (he(se) && (se = X(se, ee + (!se.key || Se && Se.key === se.key ? "" : ("" + se.key).replace(te, "$&/") + "/") + b)), M.push(se)), 1;
    if (Se = 0, me = me === "" ? "." : me + ":", P(b)) for (var ce = 0; ce < b.length; ce++) {
      Le = b[ce];
      var xe = me + W(Le, ce);
      Se += J(Le, M, ee, xe, se);
    }
    else if (xe = O(b), typeof xe == "function") for (b = xe.call(b), ce = 0; !(Le = b.next()).done; ) Le = Le.value, xe = me + W(Le, ce++), Se += J(Le, M, ee, xe, se);
    else if (Le === "object") throw M = String(b), Error("Objects are not valid as a React child (found: " + (M === "[object Object]" ? "object with keys {" + Object.keys(b).join(", ") + "}" : M) + "). If you meant to render a collection of children, use an array instead.");
    return Se;
  }
  function re(b, M, ee) {
    if (b == null) return b;
    var me = [], se = 0;
    return J(b, me, "", "", function(Le) {
      return M.call(ee, Le, se++);
    }), me;
  }
  function ne(b) {
    if (b._status === -1) {
      var M = b._result;
      M = M(), M.then(function(ee) {
        (b._status === 0 || b._status === -1) && (b._status = 1, b._result = ee);
      }, function(ee) {
        (b._status === 0 || b._status === -1) && (b._status = 2, b._result = ee);
      }), b._status === -1 && (b._status = 0, b._result = M);
    }
    if (b._status === 1) return b._result.default;
    throw b._result;
  }
  var j = { current: null }, v = { transition: null }, B = { ReactCurrentDispatcher: j, ReactCurrentBatchConfig: v, ReactCurrentOwner: D };
  function _() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return We.Children = { map: re, forEach: function(b, M, ee) {
    re(b, function() {
      M.apply(this, arguments);
    }, ee);
  }, count: function(b) {
    var M = 0;
    return re(b, function() {
      M++;
    }), M;
  }, toArray: function(b) {
    return re(b, function(M) {
      return M;
    }) || [];
  }, only: function(b) {
    if (!he(b)) throw Error("React.Children.only expected to receive a single React element child.");
    return b;
  } }, We.Component = T, We.Fragment = l, We.Profiler = h, We.PureComponent = N, We.StrictMode = s, We.Suspense = m, We.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = B, We.act = _, We.cloneElement = function(b, M, ee) {
    if (b == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + b + ".");
    var me = w({}, b.props), se = b.key, Le = b.ref, Se = b._owner;
    if (M != null) {
      if (M.ref !== void 0 && (Le = M.ref, Se = D.current), M.key !== void 0 && (se = "" + M.key), b.type && b.type.defaultProps) var ce = b.type.defaultProps;
      for (xe in M) x.call(M, xe) && !K.hasOwnProperty(xe) && (me[xe] = M[xe] === void 0 && ce !== void 0 ? ce[xe] : M[xe]);
    }
    var xe = arguments.length - 2;
    if (xe === 1) me.children = ee;
    else if (1 < xe) {
      ce = Array(xe);
      for (var Ee = 0; Ee < xe; Ee++) ce[Ee] = arguments[Ee + 2];
      me.children = ce;
    }
    return { $$typeof: i, type: b.type, key: se, ref: Le, props: me, _owner: Se };
  }, We.createContext = function(b) {
    return b = { $$typeof: g, _currentValue: b, _currentValue2: b, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, b.Provider = { $$typeof: d, _context: b }, b.Consumer = b;
  }, We.createElement = Z, We.createFactory = function(b) {
    var M = Z.bind(null, b);
    return M.type = b, M;
  }, We.createRef = function() {
    return { current: null };
  }, We.forwardRef = function(b) {
    return { $$typeof: y, render: b };
  }, We.isValidElement = he, We.lazy = function(b) {
    return { $$typeof: R, _payload: { _status: -1, _result: b }, _init: ne };
  }, We.memo = function(b, M) {
    return { $$typeof: E, type: b, compare: M === void 0 ? null : M };
  }, We.startTransition = function(b) {
    var M = v.transition;
    v.transition = {};
    try {
      b();
    } finally {
      v.transition = M;
    }
  }, We.unstable_act = _, We.useCallback = function(b, M) {
    return j.current.useCallback(b, M);
  }, We.useContext = function(b) {
    return j.current.useContext(b);
  }, We.useDebugValue = function() {
  }, We.useDeferredValue = function(b) {
    return j.current.useDeferredValue(b);
  }, We.useEffect = function(b, M) {
    return j.current.useEffect(b, M);
  }, We.useId = function() {
    return j.current.useId();
  }, We.useImperativeHandle = function(b, M, ee) {
    return j.current.useImperativeHandle(b, M, ee);
  }, We.useInsertionEffect = function(b, M) {
    return j.current.useInsertionEffect(b, M);
  }, We.useLayoutEffect = function(b, M) {
    return j.current.useLayoutEffect(b, M);
  }, We.useMemo = function(b, M) {
    return j.current.useMemo(b, M);
  }, We.useReducer = function(b, M, ee) {
    return j.current.useReducer(b, M, ee);
  }, We.useRef = function(b) {
    return j.current.useRef(b);
  }, We.useState = function(b) {
    return j.current.useState(b);
  }, We.useSyncExternalStore = function(b, M, ee) {
    return j.current.useSyncExternalStore(b, M, ee);
  }, We.useTransition = function() {
    return j.current.useTransition();
  }, We.version = "18.3.1", We;
}
var Qu;
function wd() {
  return Qu || (Qu = 1, ks.exports = bf()), ks.exports;
}
var De = wd();
const u = /* @__PURE__ */ kf(De);
function kd(i = {}) {
  let o = Object.freeze({
    ...i
  });
  const l = /* @__PURE__ */ new Set();
  let s = !1;
  function h(d) {
    if (s || Object.keys(d).length === Object.keys(o).length && Object.keys(d).every((g) => Object.is(d[g], o[g]))) return !1;
    o = Object.freeze({
      ...d
    });
    for (const g of [...l]) g();
    return !0;
  }
  return {
    getSnapshot: () => o,
    patch: (d) => h({
      ...o,
      ...d
    }),
    replace: h,
    subscribe(d) {
      return s ? () => {
      } : (l.add(d), () => l.delete(d));
    },
    dispose() {
      s = !0, l.clear();
    },
    get subscriberCount() {
      return l.size;
    }
  };
}
function Sf() {
  const i = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map();
  function l(s) {
    if (!o.has(s)) {
      const h = /* @__PURE__ */ new Map();
      o.set(s, new Proxy({}, {
        get(d, g) {
          if (!(typeof g != "string" || g === "then"))
            return h.has(g) || h.set(g, (...y) => i.get(s)?.[g]?.(...y)), h.get(g);
        }
      }));
    }
    return o.get(s);
  }
  return {
    actions: l,
    bind(s, h) {
      return i.set(s, h), () => {
        i.get(s) === h && i.delete(s);
      };
    },
    dispose() {
      i.clear();
    }
  };
}
const Po = Object.freeze({
  url: "",
  ttl: "",
  st: "",
  en: "",
  llrc: "",
  lq: "",
  lyricProvider: "auto",
  lyricSourceLabel: "",
  lyricSourceUrl: "",
  lyricCopyright: "",
  lyricSources: "[]",
  loff: "0",
  songKey: "0",
  saveToLibrary: !0,
  romajiLrc: "",
  lyricMode: "original",
  lrcEncoding: "auto",
  mcm: "",
  mcd: "",
  romajiOpen: !1,
  romajiAvailable: !1,
  romanizeBusy: !1,
  lyricsStatus: "",
  lyricsError: !1,
  lyricLoadStatus: "",
  saving: !1,
  importBusy: !1
}), Ef = /* @__PURE__ */ new Set(["url", "ttl", "st", "en", "llrc", "lq", "lyricProvider", "lyricSourceLabel", "lyricSourceUrl", "lyricCopyright", "lyricSources", "loff", "songKey", "saveToLibrary", "romajiLrc", "lyricMode", "mcm", "mcd"]);
function Tf() {
  const i = kd(Po);
  let o = 0;
  function l(s) {
    const h = i.getSnapshot(), d = {};
    for (const [g, y] of Object.entries(s))
      g in Po && (d[g] = typeof Po[g] == "boolean" ? !!y : String(y ?? ""), (g === "llrc" || g === "romajiLrc") && (d[g] = d[g].replace(/\r\n?/g, `
`)));
    return Object.keys(d).some((g) => Ef.has(g) && d[g] !== h[g]) && o++, i.patch(d);
  }
  return {
    ...i,
    patch: l,
    get: (s) => i.getSnapshot()[s],
    set(s, h) {
      return l({
        [s]: h
      }), h;
    },
    reset() {
      o++, i.replace({
        ...Po,
        saving: i.getSnapshot().saving
      });
    },
    get revision() {
      return o;
    }
  };
}
function Cf() {
  return {
    playerPanel: {
      playbackState: "ready",
      playbackLabel: "Ready when you are",
      now: "Nothing playing yet",
      time: "00:00 / 00:00",
      message: "",
      youtubeUrl: "",
      stageMode: "empty",
      stageTitle: "",
      stageNote: "",
      stageUrl: "",
      stageLinkLabel: "Open media",
      countdownVisible: !1,
      countdownTitle: "",
      countdownValue: "",
      countdownHint: "Press Play to start now",
      previewMessage: "Play a song to preview its lyrics.",
      language: "en"
    },
    obsSettings: {
      classic: !1,
      jizura: !0,
      motion: !1,
      centerFree: !1,
      shape: "wide",
      centerTitle: "",
      centerHint: "",
      randomTitle: "",
      songStyleEnabled: !1,
      songStyleSaved: !1,
      songStyleTitle: "",
      language: "en",
      obsUrl: "Connecting…"
    },
    editorView: {
      title: "Add a song",
      saveLabel: "Add to setlist",
      editing: !1
    },
    transpose: {
      key: 0,
      status: "",
      statusState: "",
      tabAudioActive: !1,
      tabAudioBusy: !1,
      open: !1
    },
    library: {
      songs: [],
      labels: {},
      playlists: [],
      activePlaylistId: "",
      busy: !1,
      status: "",
      error: !1
    },
    setlist: {
      songs: [],
      labels: {},
      formatTime: (i) => String(i),
      currentIndex: -1
    },
    playerControls: {
      play: "Play",
      pause: "Pause",
      resume: "Resume",
      stop: "Stop",
      previous: "Previous song",
      next: "Next song",
      keyLabel: "Key",
      lower: "Lower key",
      raise: "Raise key",
      originalKey: "Original key",
      volumeLabel: "Volume",
      paused: !1,
      volume: 100,
      key: 0,
      canPitch: !1
    },
    liveLyrics: {
      lines: [],
      active: -1,
      empty: {
        primary: "Your words will find their place here.",
        secondary: "Add lyrics to a song to follow along."
      },
      fontSize: 16,
      mode: "original",
      modeDisabled: !0,
      romajiAvailable: !1,
      modeStatus: "Play a song to choose lyrics",
      info: "",
      syncValue: "Sync: 0.0 s",
      syncColor: "",
      syncDisabled: !0,
      labels: {}
    },
    tour: {
      open: !1,
      language: "vi",
      languageLabel: "",
      eyebrow: "",
      title: "",
      body: "",
      progress: "",
      meter: 0,
      closeLabel: "",
      skipLabel: "",
      backLabel: "",
      nextLabel: "",
      backDisabled: !0
    },
    lyricSearch: {
      state: "",
      results: [],
      providers: [],
      statuses: []
    }
  };
}
function Lf(i = {}) {
  i = {
    ...Cf(),
    ...i
  };
  const l = Object.fromEntries(["library", "setlist", "lyricSearch", "playerPanel", "playerControls", "liveLyrics", "obsSettings", "editorView", "transpose", "tour", "outputValues"].map((m) => [m, kd(i[m])])), s = Sf(), h = Tf();
  l.outputValues.replace({
    cdn: "5",
    skip: !0,
    vol: "100",
    lfx: "jizura",
    lbgmode: "transparent",
    ltheme: "effect",
    lsz: "64",
    lcol: "#ffffff",
    lclassiccolor: "#2563eb",
    lmpart: "auto",
    lmenter: "auto",
    lmdens: "100",
    lfont: "0",
    lfc: "",
    lbold: !0,
    lcenter: !1,
    lshape: "auto",
    ...i.outputValues
  });
  const d = {
    get: (m) => l.outputValues.getSnapshot()[m],
    set(m, E) {
      return l.outputValues.patch({
        [m]: E
      }), E;
    },
    patch: l.outputValues.patch
  }, g = (m) => Object.freeze((Array.isArray(m) ? m : []).map((E) => Object.freeze({
    ...Object.fromEntries(["title", "artist", "url", "libraryId", "mc", "memo", "dur", "s", "e", "mediaDuration", "lrc"].map((R) => [R, E[R]]))
  })));
  return {
    stores: l,
    draft: h,
    controls: d,
    ui: {
      updateLibrary(m, E, R = {}) {
        l.library.replace({
          ...l.library.getSnapshot(),
          ...R,
          songs: g(m),
          labels: E,
          playlists: Object.freeze((R.playlists || l.library.getSnapshot().playlists || []).map((S) => Object.freeze({
            ...S,
            songIds: Object.freeze([...S.songIds])
          })))
        });
      },
      updateSetlist(m, E, R, S) {
        l.setlist.replace({
          songs: g(m),
          currentIndex: m.indexOf(E),
          labels: R,
          formatTime: S
        });
      },
      updateLyricSearchResults(m, E, R = {}) {
        l.lyricSearch.patch({
          ...R,
          state: m,
          results: Object.freeze(E.map((S) => Object.freeze({
            ...S
          })))
        });
      },
      updatePlayerPanelState: (m) => l.playerPanel.patch(m),
      updatePlayerControls: (m) => l.playerControls.patch(m),
      updateLiveLyrics: (m) => l.liveLyrics.patch({
        ...m,
        ...m.lines ? {
          lines: Object.freeze(m.lines.map((E) => Object.freeze({
            ...E
          })))
        } : {}
      }),
      updateOBSSettingsState: (m) => l.obsSettings.patch(m),
      updateSongEditorView: (m) => l.editorView.patch(m),
      updateTransposeState: (m) => l.transpose.patch(m),
      setTransposeOpen: (m) => l.transpose.patch({
        open: !!m
      }),
      updateTour: (m) => l.tour.patch(m)
    },
    commands: s,
    dispose() {
      s.dispose(), h.dispose(), Object.values(l).forEach((m) => m.dispose());
    }
  };
}
const q = Lf();
function Ko(i) {
  const o = q.stores[i];
  return De.useSyncExternalStore(o.subscribe, o.getSnapshot, o.getSnapshot);
}
function Mf() {
  const i = q.draft;
  return De.useSyncExternalStore(i.subscribe, i.getSnapshot, i.getSnapshot);
}
const bd = [
  ["System default", 'system-ui,"Segoe UI","Yu Gothic",sans-serif'],
  ["Arial", "Arial,sans-serif"],
  ["Georgia (serif)", "Georgia,serif"],
  ["Courier New", '"Courier New",monospace'],
  ["Impact", "Impact,sans-serif"],
  ["Comic Sans MS", '"Comic Sans MS",cursive'],
  ["Roboto · online", "Roboto", "Roboto:wght@400;800"],
  ["Montserrat · online", "Montserrat", "Montserrat:wght@400;800"],
  ["Be Vietnam Pro · online", '"Be Vietnam Pro"', "Be+Vietnam+Pro:wght@400;800"],
  ["Oswald · online", "Oswald", "Oswald:wght@400;700"],
  ["Playfair Display · online", '"Playfair Display"', "Playfair+Display:wght@400;800"],
  ["Pacifico · online", "Pacifico", "Pacifico"],
  ["Lobster · online", "Lobster", "Lobster"],
  ["Dancing Script · online", '"Dancing Script"', "Dancing+Script:wght@400;700"],
  ["Noto Sans JP · online", '"Noto Sans JP"', "Noto+Sans+JP:wght@400;800"]
], Fs = [
  { id: "basic", label: "Classic & basic", options: [
    ["jizura", "JIZURA Auto · full effects"],
    ["karaoke-classic", "Classic karaoke · two-line sweep"]
  ] },
  { id: "motion", label: "Manokara Motion · word-timed scenes", options: [
    ["motion-starlit", "Motion · Starlit KTV"],
    ["motion-golddust", "Motion · Gold dust stage"],
    ["motion-snowwave", "Motion · Snow wave"],
    ["motion-bubblewave", "Motion · Bubble wave"],
    ["motion-rainspark", "Motion · Rain sparkle"],
    ["motion-vertical", "Motion · Vertical ballad"],
    ["motion-flow", "Motion · Flow (streaming style)"],
    ["motion-fireflies", "Motion · Firefly night"],
    ["motion-embers", "Motion · Ember stage"],
    ["motion-sakura", "Motion · Sakura breeze"],
    ["motion-pop", "Motion · Word pop beat"],
    ["motion-kinetic", "Motion · Kinetic shuffle"],
    ["motion-neon", "Motion · Neon pulse"]
  ] },
  { id: "folia", label: "Folia Major · original visualizers", options: [
    ["folia-classic", "Folia · Luminous"],
    ["folia-cadenza", "Folia · Mindscape"],
    ["folia-partita", "Folia · Cloud Steps"],
    ["folia-fume", "Folia · Fume"],
    ["folia-tilt", "Folia · Tilt"],
    ["folia-claddagh", "Folia · Claddagh"],
    ["folia-monet", "Folia · Monet"],
    ["folia-diorama", "Folia · Diorama"],
    ["folia-pendolo", "Folia · Pendolo"],
    ["folia-sonnet", "Folia · Sonnet"],
    ["folia-tempera", "Folia · Tempera"],
    ["folia-lumiere", "Folia · Lumiere"]
  ] },
  { id: "text", label: "Text effects", options: [
    ["tempera", "Tempera · ink"],
    ["sonnet", "Sonnet · kinetic focus"],
    ["lumiere", "Lumiere · light reveal"],
    ["hanabi", "Hanabi · character burst"],
    ["clean", "Clean fade"],
    ["word-pop", "Word pop"],
    ["neon", "Neon sweep"],
    ["glitch", "Glitch hit"]
  ] }
], Nf = [["all", "All"], ["motion", "Motion"], ["folia", "Folia"], ["basic", "Classic"], ["text", "Text"]], xs = (i) => Fs.find((o) => o.options.some(([l]) => l === i))?.id || "motion", xf = (i) => i.replace(/^(Motion|Folia) · /, "");
function Pf({ value: i }) {
  return /* @__PURE__ */ u.createElement("span", { className: "fxg-thumb", "data-family": xs(i), "aria-hidden": "true" }, /* @__PURE__ */ u.createElement("img", { src: `./effect-thumbs/${i}.webp`, alt: "", width: "320", height: "180", loading: "lazy", decoding: "async", draggable: "false" }));
}
function Rf({ value: i, onPick: o, text: l = (s) => s }) {
  const [s, h] = De.useState(() => xs(i));
  De.useEffect(() => {
    h((g) => g === "all" ? g : xs(i));
  }, [i]);
  const d = Fs.filter((g) => s === "all" || g.id === s);
  return /* @__PURE__ */ u.createElement("div", { className: "fxg", role: "group", "aria-label": l("Effect previews") }, /* @__PURE__ */ u.createElement("div", { className: "fxg-filters", role: "toolbar", "aria-label": l("Effect family") }, Nf.map(([g, y]) => /* @__PURE__ */ u.createElement("button", { key: g, type: "button", className: "fxg-chip", "aria-pressed": s === g, onClick: () => h(g) }, l(y)))), d.map((g) => /* @__PURE__ */ u.createElement("section", { key: g.id, className: "fxg-group", "aria-label": l(g.label) }, s === "all" && /* @__PURE__ */ u.createElement("h4", { className: "fxg-heading" }, l(g.label)), /* @__PURE__ */ u.createElement("div", { className: "fxg-grid" }, g.options.map(([y, m]) => /* @__PURE__ */ u.createElement("button", { key: y, type: "button", className: "fxg-tile", "data-fx": y, "aria-pressed": i === y, title: l(m), onClick: () => o(y) }, /* @__PURE__ */ u.createElement(Pf, { value: y }), /* @__PURE__ */ u.createElement("span", { className: "fxg-name" }, xf(l(m)))))))));
}
u.createElement;
const Of = [
  ["auto", "Theme default"],
  ["none", "None"],
  ["starlight", "Starlight"],
  ["golddust", "Gold dust"],
  ["snow", "Snow"],
  ["bubbles", "Bubbles"],
  ["rain", "Slanted rain"],
  ["petals", "Petals"],
  ["fireflies", "Fireflies"],
  ["embers", "Embers"],
  ["notes", "Music notes"],
  ["confetti", "Confetti"],
  ["hearts", "Hearts"]
], If = [
  "enter/fade-up",
  "enter/blur-in",
  "enter/scale-in",
  "enter/elastic-rise",
  "enter/flip-x",
  "enter/depth-zoom",
  "enter/haze-scatter-spring",
  "enter/soar-swarm",
  "enter/swipe-scatter",
  "enter/glide-scatter",
  "enter/expand-scatter",
  "enter/drop-scatter-bounce-word",
  "enter/bloom-scatter",
  "enter/grow-spring",
  "enter/lift-spring",
  "enter/slide-bounce",
  "enter/swirl-scatter",
  "enter/tilt-in-spring",
  "enter/topple",
  "enter/spin-scatter",
  "enter/pivot-scatter",
  "enter/fold-in-scatter-bounce",
  "enter/rotate-y-in-deep",
  "enter/stretch-x-bounce",
  "enter/haze-outward",
  "enter/glide-outward",
  "enter/loom",
  "enter/soar-bounce",
  "enter/settle-scatter",
  "enter/flip-up-spring"
], Af = (i) => i.replace(/^enter\//, "").split("-").map((o) => o[0].toUpperCase() + o.slice(1)).join(" ");
function Bf({
  state: i
}) {
  const o = (l) => /* @__PURE__ */ u.createElement("svg", { className: "icon", "aria-hidden": "true" }, /* @__PURE__ */ u.createElement("use", { href: `./manokara-icons.svg#${l}` }));
  return /* @__PURE__ */ u.createElement("section", { className: "tabpanel", id: "panel-green", role: "region", "aria-label": "OBS output" }, "    ", /* @__PURE__ */ u.createElement("div", { className: "output-connect" }, "      ", /* @__PURE__ */ u.createElement("div", null, /* @__PURE__ */ u.createElement("h2", null, "Take your lyrics live."), /* @__PURE__ */ u.createElement("p", null, "Your own output for OBS or a second screen.")), "      ", /* @__PURE__ */ u.createElement("button", { className: "s", id: "lwin", type: "button", onClick: () => q.commands.actions("obs")?.openLyricsWindow() }, o("arrow-up-right"), "Open lyrics window"), "    "), "    ", /* @__PURE__ */ u.createElement("label", { className: "field" }, /* @__PURE__ */ u.createElement("span", null, "OBS Browser Source URL"), /* @__PURE__ */ u.createElement("div", { className: "obs-link" }, /* @__PURE__ */ u.createElement("input", { id: "obsurl", readOnly: !0, value: i.obsUrl, "aria-label": "OBS Browser Source URL" }), /* @__PURE__ */ u.createElement("button", { id: "copyobs", type: "button", onClick: () => q.commands.actions("obs")?.copyUrl() }, o("link"), "Copy link"))), "    ", /* @__PURE__ */ u.createElement("div", { className: "obs-note" }, /* @__PURE__ */ u.createElement("small", null, "Paste this into an OBS Browser Source. Keep it active."), /* @__PURE__ */ u.createElement("button", { className: "ghost", id: "rotateobs", type: "button", title: "Revoke the previous OBS link and create a new one", onClick: () => q.commands.actions("obs")?.rotateLink() }, "Replace link")), "    ", /* @__PURE__ */ u.createElement("button", { className: "s", id: "editLyricLayout", type: "button" }, "Edit lyric layout"), "    ", /* @__PURE__ */ u.createElement("div", { id: "obsLyricSettingsReactRoot" }), "  ");
}
function zf({
  state: i
}) {
  const o = (l) => window.ManokaraI18n?.text(l) || l;
  return /* @__PURE__ */ u.createElement("section", { className: "song-style-settings", "aria-label": o("Song animation settings") }, /* @__PURE__ */ u.createElement("label", { className: "inline-check" }, /* @__PURE__ */ u.createElement("input", { id: "rememberSongStyle", type: "checkbox", checked: i.songStyleSaved, disabled: !i.songStyleEnabled, onChange: (l) => q.commands.actions("obs")?.rememberSongStyle(l.target.checked) }), o("Save animation settings for this song")), /* @__PURE__ */ u.createElement("small", { id: "songStyleStatus", role: "status" }, o(i.songStyleEnabled ? i.songStyleSaved ? "Animation changes save automatically for this song." : "Using the shared animation settings." : "Select a song to save its animation settings.")), i.songStyleEnabled && /* @__PURE__ */ u.createElement("small", { className: "song-style-title", title: i.songStyleTitle }, i.songStyleTitle));
}
function Df({
  state: i
}) {
  const o = Ko("outputValues"), l = (d) => /* @__PURE__ */ u.createElement("svg", { className: "icon", "aria-hidden": "true" }, /* @__PURE__ */ u.createElement("use", { href: `./manokara-icons.svg#${d}` })), s = (d) => window.ManokaraI18n?.text(d) || d, h = (d) => q.commands.actions("obs")?.settingChanged(d.currentTarget.id);
  return /* @__PURE__ */ u.createElement(u.Fragment, null, " ", /* @__PURE__ */ u.createElement("section", { className: "section-divider", "aria-label": s("Lyric animation") }, "      ", /* @__PURE__ */ u.createElement("h3", null, "Lyric animation"), /* @__PURE__ */ u.createElement(zf, { state: i }), "      ", /* @__PURE__ */ u.createElement("div", { className: "settings-grid" }, "        ", /* @__PURE__ */ u.createElement("label", { className: "field wide" }, /* @__PURE__ */ u.createElement("span", null, "Visual style"), /* @__PURE__ */ u.createElement("select", { id: "lfx", value: o.lfx, onChange: (d) => {
    q.controls.set("lfx", d.currentTarget.value), h(d);
  } }, Fs.map((d) => d.id === "motion" || d.id === "folia" ? /* @__PURE__ */ u.createElement("optgroup", { key: d.id, label: s(d.label) }, d.options.map(([g, y]) => /* @__PURE__ */ u.createElement("option", { key: g, value: g }, s(y)))) : d.options.map(([g, y]) => /* @__PURE__ */ u.createElement("option", { key: g, value: g }, s(y)))))), /* @__PURE__ */ u.createElement("div", { className: "field wide fxg-field" }, /* @__PURE__ */ u.createElement(Rf, { value: o.lfx, text: s, onPick: (d) => {
    q.controls.set("lfx", d), q.commands.actions("obs")?.settingChanged("lfx");
  } })), "        ", /* @__PURE__ */ u.createElement("label", { className: "field" }, /* @__PURE__ */ u.createElement("span", null, "Background"), /* @__PURE__ */ u.createElement("select", { id: "lbgmode", value: o.lbgmode, onChange: (d) => {
    q.controls.set("lbgmode", d.currentTarget.value), h(d);
  } }, /* @__PURE__ */ u.createElement("option", { value: "transparent" }, "Transparent"), /* @__PURE__ */ u.createElement("option", { value: "green" }, "Green screen"))), "        ", /* @__PURE__ */ u.createElement("label", { className: "field" }, /* @__PURE__ */ u.createElement("span", null, "Color palette"), /* @__PURE__ */ u.createElement("select", { id: "ltheme", value: o.ltheme, onChange: (d) => {
    q.controls.set("ltheme", d.currentTarget.value), h(d);
  } }, /* @__PURE__ */ u.createElement("option", { value: "effect" }, "Effect palette"), /* @__PURE__ */ u.createElement("option", { value: "white" }, "White"), /* @__PURE__ */ u.createElement("option", { value: "cyan" }, "Ice cyan"), /* @__PURE__ */ u.createElement("option", { value: "rose" }, "Rose"), /* @__PURE__ */ u.createElement("option", { value: "amber" }, "Amber"), /* @__PURE__ */ u.createElement("option", { value: "violet" }, "Violet"), /* @__PURE__ */ u.createElement("option", { value: "mint" }, "Mint"))), "        ", /* @__PURE__ */ u.createElement("label", { className: "field" }, /* @__PURE__ */ u.createElement("span", null, "Text size"), /* @__PURE__ */ u.createElement("div", { className: "settings-inline" }, /* @__PURE__ */ u.createElement("input", { type: "range", id: "lsz", min: "24", max: "160", "aria-label": "Output text size", disabled: i.jizura, value: o.lsz, onChange: (d) => {
    q.controls.set("lsz", d.currentTarget.value), h(d);
  } }))), "        ", /* @__PURE__ */ u.createElement("label", { className: "field", hidden: i.classic }, /* @__PURE__ */ u.createElement("span", null, "Text color"), /* @__PURE__ */ u.createElement("input", { type: "color", id: "lcol", disabled: i.jizura, value: o.lcol, onChange: (d) => {
    q.controls.set("lcol", d.currentTarget.value), h(d);
  } })), "        ", /* @__PURE__ */ u.createElement("label", { id: "classicColorField", className: "field", hidden: !i.classic }, /* @__PURE__ */ u.createElement("span", null, "Sung highlight"), /* @__PURE__ */ u.createElement("input", { type: "color", id: "lclassiccolor", value: o.lclassiccolor, onChange: (d) => {
    q.controls.set("lclassiccolor", d.currentTarget.value), h(d);
  } })), "      "), "      ", /* @__PURE__ */ u.createElement("small", { id: "classicHint", hidden: !i.classic }, "Two alternating lines, white words and a sung highlight. Enhanced LRC follows word timestamps; regular LRC estimates the sweep. Choose Sung highlight or a color palette for the sweep (blue by default)."), "      ", /* @__PURE__ */ u.createElement("div", { id: "motionSettings", className: "settings-grid motion-settings", hidden: !i.motion }, "        ", /* @__PURE__ */ u.createElement("label", { className: "field" }, /* @__PURE__ */ u.createElement("span", null, s("Particles")), /* @__PURE__ */ u.createElement("select", { id: "lmpart", value: o.lmpart || "auto", onChange: (d) => {
    q.controls.set("lmpart", d.currentTarget.value), h(d);
  } }, Of.map(([d, g]) => /* @__PURE__ */ u.createElement("option", { key: d, value: d }, s(g))))), "        ", /* @__PURE__ */ u.createElement("label", { className: "field" }, /* @__PURE__ */ u.createElement("span", null, s("Particle density")), /* @__PURE__ */ u.createElement("div", { className: "settings-inline" }, /* @__PURE__ */ u.createElement("input", { type: "range", id: "lmdens", min: "0", max: "300", step: "10", "aria-label": s("Particle density"), value: o.lmdens ?? "100", onChange: (d) => {
    q.controls.set("lmdens", d.currentTarget.value), h(d);
  } }))), "        ", /* @__PURE__ */ u.createElement("label", { className: "field wide" }, /* @__PURE__ */ u.createElement("span", null, s("Line entrance")), /* @__PURE__ */ u.createElement("select", { id: "lmenter", value: o.lmenter || "auto", onChange: (d) => {
    q.controls.set("lmenter", d.currentTarget.value), h(d);
  } }, /* @__PURE__ */ u.createElement("option", { value: "auto" }, s("Theme default")), If.map((d) => /* @__PURE__ */ u.createElement("option", { key: d, value: d }, Af(d))))), "        ", /* @__PURE__ */ u.createElement("small", { className: "setting-help wide" }, s("Motion scenes follow word timing when the lyric has it (TTML, YRC, QRC, Enhanced LRC). Entrance presets come from the MIT @vysmo/text catalog.")), "      "), "      ", /* @__PURE__ */ u.createElement("div", { className: "row spaced" }, /* @__PURE__ */ u.createElement("button", { className: "s", id: "lrandom", type: "button", title: i.randomTitle, disabled: !i.jizura, onClick: () => q.commands.actions("obs")?.randomizeJizura() }, l("shuffle"), "Shuffle JIZURA style")), "      ", /* @__PURE__ */ u.createElement("div", { className: "output-reaction" }, /* @__PURE__ */ u.createElement("button", { className: "s", id: "audioReaction", type: "button" }, "Enable audio reaction"), /* @__PURE__ */ u.createElement("small", { id: "audioStatus" }, "Share the karaoke tab with tab audio enabled. No recording.")), "    "), "    ", /* @__PURE__ */ u.createElement("section", { className: "section-divider", "aria-label": "Output typography" }, "      ", /* @__PURE__ */ u.createElement("h3", null, "Type & layout"), "      ", /* @__PURE__ */ u.createElement("div", { className: "type-settings" }, "        ", /* @__PURE__ */ u.createElement("label", { className: "field" }, /* @__PURE__ */ u.createElement("span", null, "Font family"), /* @__PURE__ */ u.createElement("select", { id: "lfont", disabled: i.jizura, value: o.lfont, onChange: (d) => {
    q.controls.set("lfont", d.currentTarget.value), h(d);
  } }, bd.map(([d], g) => /* @__PURE__ */ u.createElement("option", { key: g, value: g }, s(d))))), "        ", /* @__PURE__ */ u.createElement("label", { className: "field" }, /* @__PURE__ */ u.createElement("span", null, "Custom font"), /* @__PURE__ */ u.createElement("input", { id: "lfc", maxLength: "120", placeholder: "An installed or Google font", disabled: i.jizura, value: o.lfc, onChange: (d) => {
    q.controls.set("lfc", d.currentTarget.value), h(d);
  } })), "        ", /* @__PURE__ */ u.createElement("label", { className: "inline-check" }, /* @__PURE__ */ u.createElement("input", { type: "checkbox", id: "lbold", disabled: i.jizura, checked: o.lbold, onChange: (d) => {
    q.controls.set("lbold", d.currentTarget.checked), h(d);
  } }), "Bold lyrics"), "      "), "      ", /* @__PURE__ */ u.createElement("small", { className: "setting-help" }, "Fonts marked “online” load from Google Fonts. Installed fonts work locally."), "      ", /* @__PURE__ */ u.createElement("div", { id: "centerRow" }, "        ", /* @__PURE__ */ u.createElement("div", { className: "layout-options" }, "          ", /* @__PURE__ */ u.createElement("div", { className: "row" }, "            ", /* @__PURE__ */ u.createElement("label", { className: "inline-check" }, /* @__PURE__ */ u.createElement("input", { type: "checkbox", id: "lcenter", checked: o.lcenter, onChange: (d) => {
    q.controls.set("lcenter", d.currentTarget.checked), h(d);
  } }), "Keep centre free"), "            ", /* @__PURE__ */ u.createElement("label", { className: "field" }, /* @__PURE__ */ u.createElement("span", null, "Output frame"), /* @__PURE__ */ u.createElement("select", { id: "lshape", value: o.lshape, onChange: (d) => {
    q.controls.set("lshape", d.currentTarget.value), h(d);
  } }, /* @__PURE__ */ u.createElement("option", { value: "auto" }, "Automatic"), /* @__PURE__ */ u.createElement("option", { value: "wide" }, "Landscape"), /* @__PURE__ */ u.createElement("option", { value: "tall" }, "Portrait"))), "          "), "          ", /* @__PURE__ */ u.createElement("div", { className: "cf-preview", id: "cfpreview", "data-shape": i.shape, style: {
    opacity: i.centerFree ? 1 : 0.42
  }, title: i.centerTitle }, /* @__PURE__ */ u.createElement("span", { className: "cf-free" }), /* @__PURE__ */ u.createElement("i", { className: "cf-line cf-a" }), /* @__PURE__ */ u.createElement("i", { className: "cf-line cf-b" })), "        "), "        ", /* @__PURE__ */ u.createElement("small", { id: "centerHint" }, i.centerHint), "      "), "    "), "  ");
}
const Ye = u.createElement;
function Ff({
  state: i
}) {
  const o = (s) => Ye("svg", {
    className: "icon",
    "aria-hidden": "true"
  }, Ye("use", {
    href: `./manokara-icons.svg#${s}`
  })), l = (s) => () => q.commands.actions("player")?.[s]?.();
  return Ye(u.Fragment, null, Ye("div", {
    className: "transport-buttons"
  }, Ye("button", {
    className: "ghost icon-button",
    id: "prev",
    type: "button",
    title: i.previous,
    "aria-label": i.previous,
    onClick: l("previous")
  }, o("skip-back")), Ye("button", {
    id: "play",
    type: "button",
    onClick: l("play")
  }, o("play"), Ye("span", null, i.play)), Ye("button", {
    className: "ghost",
    id: "pause",
    type: "button",
    onClick: l("pause")
  }, o(i.paused ? "play" : "pause"), Ye("span", null, i.paused ? i.resume : i.pause)), Ye("button", {
    className: "ghost icon-button",
    id: "next",
    type: "button",
    title: i.next,
    "aria-label": i.next,
    onClick: l("next")
  }, o("skip-forward")), Ye("button", {
    className: "ghost",
    id: "stop",
    type: "button",
    onClick: l("stop")
  }, o("stop"), Ye("span", null, i.stop))), Ye("div", {
    className: "key-control",
    "aria-label": i.keyLabel
  }, Ye("span", {
    className: "key-label"
  }, i.keyLabel), Ye("button", {
    className: "ghost",
    type: "button",
    "data-pitch-step": "-1",
    "aria-label": i.lower,
    disabled: !i.canPitch || i.key <= -12,
    onClick: () => q.commands.actions("player")?.stepKey(-1)
  }, "−"), Ye("output", {
    "data-pitch-value": ""
  }, i.key > 0 ? `+${i.key}` : String(i.key)), Ye("button", {
    className: "ghost",
    type: "button",
    "data-pitch-step": "1",
    "aria-label": i.raise,
    disabled: !i.canPitch || i.key >= 12,
    onClick: () => q.commands.actions("player")?.stepKey(1)
  }, "+"), Ye("button", {
    className: "ghost",
    type: "button",
    "data-pitch-reset": "",
    title: i.originalKey,
    "aria-label": i.originalKey,
    disabled: !i.canPitch || i.key === 0,
    onClick: l("resetKey")
  }, "↺")), Ye("label", {
    className: "volume-control"
  }, o("speaker-high"), Ye("input", {
    type: "range",
    id: "vol",
    min: 0,
    max: 100,
    value: i.volume,
    "aria-label": i.volumeLabel,
    onChange: (s) => q.commands.actions("player")?.setVolume(Number(s.target.value))
  })));
}
function jf({
  state: i,
  onClose: o = q.commands.actions("dialog").closeTranspose
}) {
  const l = (s) => window.ManokaraI18n?.text(s) || s;
  return Ye("div", {
    id: "transposeDialog",
    className: "modal-backdrop",
    hidden: !i.open,
    role: "presentation",
    onClick: (s) => {
      s.target === s.currentTarget && o();
    }
  }, Ye("section", {
    className: "modal-card",
    role: "dialog",
    "aria-modal": "true",
    "aria-labelledby": "transposeTitle"
  }, Ye("div", {
    className: "pitch-details"
  }, Ye("div", null, Ye("span", {
    className: "eyebrow"
  }, "Signalsmith Stretch"), Ye("h2", {
    id: "transposeTitle"
  }, l("Song key"))), Ye("p", null, l("Raise or lower the key without changing the speed. Each song remembers its own setting.")), Ye("div", {
    className: "key-control"
  }, Ye("button", {
    className: "s",
    type: "button",
    "aria-label": l("Lower key"),
    onClick: () => q.commands.actions("player")?.stepKey(-1)
  }, "−"), Ye("output", {
    "aria-live": "polite"
  }, i.key > 0 ? `+${i.key}` : String(i.key)), Ye("button", {
    className: "s",
    type: "button",
    "aria-label": l("Raise key"),
    onClick: () => q.commands.actions("player")?.stepKey(1)
  }, "+"), Ye("button", {
    className: "ghost",
    type: "button",
    onClick: () => q.commands.actions("player")?.resetKey()
  }, l("Original key"))), Ye("small", {
    id: "pitchStatus",
    "data-state": i.statusState,
    role: "status",
    "aria-live": "polite"
  }, i.status), Ye("div", {
    className: "row tab-audio-actions"
  }, Ye("button", {
    id: "startTabAudio",
    className: "s",
    type: "button",
    onClick: () => q.commands.actions("player")?.startTabAudio()
  }, l(i.tabAudioActive ? "Open audio window" : "Start Tab Audio")), Ye("button", {
    id: "stopTabAudio",
    className: "ghost",
    type: "button",
    disabled: !i.tabAudioActive && !i.tabAudioBusy,
    onClick: () => q.commands.actions("player")?.stopTabAudio()
  }, l("Stop Tab Audio"))), Ye("p", null, l("YouTube keeps its own player. Choose the Manokara tab and share tab audio in the audio window. Keep that window open while singing.")), Ye("small", null, l("Try small shifts first (±1–4 semitones). Large shifts can change the sound of a full mix. Lyrics compensate for the processor's audio delay.")), Ye("div", {
    className: "row"
  }, Ye("button", {
    className: "s",
    id: "transposeClose",
    type: "button",
    onClick: o
  }, l("Close"))))));
}
u.createElement;
function _f({
  message: i,
  text: o
}) {
  const l = De.useRef(null);
  De.useEffect(() => () => l.current?.(), []);
  const s = (h) => {
    l.current?.();
    try {
      l.current = h.currentTarget.contentWindow.ManokaraOutput?.disconnectPreview;
    } catch {
      l.current = null;
    }
  };
  return /* @__PURE__ */ u.createElement("div", { id: "stageLyricsPreview", className: "stage-lyric-preview", role: "region", "aria-label": o("Lyrics preview") }, /* @__PURE__ */ u.createElement("iframe", { id: "stageLyricsFrame", src: "./manokara-obs.html?preview=stage", title: o("Current song lyric preview"), allow: "autoplay", onLoad: s }), i && /* @__PURE__ */ u.createElement("div", { className: "stage-preview-message", role: "status" }, /* @__PURE__ */ u.createElement("svg", { className: "icon", "aria-hidden": "true" }, /* @__PURE__ */ u.createElement("use", { href: "./manokara-icons.svg#music-notes" })), /* @__PURE__ */ u.createElement("p", null, o(i))));
}
function Uf({
  state: i
}) {
  const o = Ko("outputValues"), [l, s] = De.useState("media"), [h, d] = De.useState(!0);
  De.useEffect(() => {
    const R = (S) => d(S.detail === "karaoke");
    return window.addEventListener("manokara:mainviewchange", R), () => window.removeEventListener("manokara:mainviewchange", R);
  }, []);
  const g = l === "lyrics", y = g && h, m = (R) => window.ManokaraI18n?.text(R) || R, E = (R) => /* @__PURE__ */ u.createElement("svg", { className: "icon", "aria-hidden": "true" }, /* @__PURE__ */ u.createElement("use", { href: "./manokara-icons.svg#" + R }));
  return /* @__PURE__ */ u.createElement("section", { className: "card", id: "player", "aria-label": "Karaoke player" }, /* @__PURE__ */ u.createElement("div", { className: "player-head" }, /* @__PURE__ */ u.createElement("span", { className: "eyebrow" }, "Your stage"), /* @__PURE__ */ u.createElement("div", { className: "stage-view-switch", role: "group", "aria-label": m("Stage view") }, /* @__PURE__ */ u.createElement("button", { id: "stageMediaButton", type: "button", "aria-pressed": !g, "aria-controls": "stageMediaRoot", onClick: () => s("media") }, "YouTube"), /* @__PURE__ */ u.createElement("button", { id: "stageLyricsButton", type: "button", "aria-pressed": g, "aria-controls": "stageLyricsPreview", onClick: () => s("lyrics") }, m("Lyrics preview"))), /* @__PURE__ */ u.createElement("span", { className: "playback-state", id: "playbackState", "data-state": i.playbackState }, i.playbackLabel)), /* @__PURE__ */ u.createElement("div", { id: "stage" }, /* @__PURE__ */ u.createElement("div", { id: "stageMediaRoot", inert: y ? "" : void 0, "aria-hidden": y || void 0 }), y && /* @__PURE__ */ u.createElement(_f, { message: i.previewMessage, text: m }), !y && i.stageMode === "empty" && /* @__PURE__ */ u.createElement("div", { className: "stage-empty" }, /* @__PURE__ */ u.createElement("div", { className: "stage-glyph" }, E("waveform")), /* @__PURE__ */ u.createElement("h2", null, m("Your next song starts here.")), /* @__PURE__ */ u.createElement("p", null, m("Add a karaoke link, find your lyrics,"), /* @__PURE__ */ u.createElement("br", null), m("and let your voice take the lead.")), /* @__PURE__ */ u.createElement("button", { className: "stage-add", type: "button", onClick: () => q.commands.actions("setlist")?.openEditor() }, E("plus"), m("Add your first song"))), !y && i.stageMode === "mc" && /* @__PURE__ */ u.createElement("div", { className: "stage-empty mc-stage" }, /* @__PURE__ */ u.createElement("div", { className: "stage-glyph" }, E("microphone-stage")), /* @__PURE__ */ u.createElement("h2", null, i.stageTitle), /* @__PURE__ */ u.createElement("p", null, i.stageNote)), !y && i.stageMode === "external" && /* @__PURE__ */ u.createElement("div", { className: "stage-empty" }, /* @__PURE__ */ u.createElement("div", { className: "stage-glyph" }, E("link")), /* @__PURE__ */ u.createElement("h2", null, i.stageTitle), /* @__PURE__ */ u.createElement("p", null, i.stageNote), /* @__PURE__ */ u.createElement("a", { className: "stage-add", href: i.stageUrl, target: "_blank", rel: "noopener" }, i.stageLinkLabel, " ", E("arrow-up-right"))), !y && i.countdownVisible && /* @__PURE__ */ u.createElement("div", { id: "ov" }, /* @__PURE__ */ u.createElement("b", null, i.countdownTitle), /* @__PURE__ */ u.createElement("span", null, i.countdownValue), /* @__PURE__ */ u.createElement("small", null, i.countdownHint))), /* @__PURE__ */ u.createElement("div", { className: "now-row" }, /* @__PURE__ */ u.createElement("b", { id: "now" }, i.now), /* @__PURE__ */ u.createElement("span", { className: "mu", id: "time" }, i.time), /* @__PURE__ */ u.createElement("a", { id: "yt", href: i.youtubeUrl || "#", target: "_blank", rel: "noopener", hidden: !i.youtubeUrl }, /* @__PURE__ */ u.createElement("span", null, "Open on YouTube"), E("arrow-up-right"))), /* @__PURE__ */ u.createElement("div", { className: "transport", id: "transportReactRoot" }), /* @__PURE__ */ u.createElement("div", { className: "player-options" }, /* @__PURE__ */ u.createElement("div", { className: "row" }, /* @__PURE__ */ u.createElement("label", { className: "inline-check" }, /* @__PURE__ */ u.createElement("input", { type: "checkbox", id: "skip", checked: o.skip, onChange: (R) => {
    q.controls.set("skip", R.currentTarget.checked);
  } }), "Skip unavailable songs"), /* @__PURE__ */ u.createElement("label", { className: "countdown-control" }, "Countdown", /* @__PURE__ */ u.createElement("input", { type: "number", id: "cdn", min: "0", max: "30", "aria-label": "Countdown seconds", value: o.cdn, onChange: (R) => {
    q.controls.set("cdn", R.currentTarget.value), q.commands.actions("obs")?.settingChanged("cdn");
  } }), "s")), /* @__PURE__ */ u.createElement("div", { id: "msg", role: "status", "aria-live": "polite" }, i.message)));
}
const La = Object.freeze([
  { id: "lrclib", label: "LRCLIB", enabled: !0 },
  { id: "netease", label: "NetEase", enabled: !0 },
  { id: "qq", label: "QQ Music · Better Lyrics", enabled: !0, reason: "cache_only" },
  { id: "zing", label: "Zing MP3", enabled: !0 },
  { id: "amll", label: "AMLL TTML", enabled: !0 },
  { id: "musixmatch", label: "Musixmatch", enabled: !1, reason: "needs_key" }
]), Kf = [{ id: "megalobiz", label: "Megalobiz" }], Xu = Object.freeze({
  ok: "Found lyrics",
  empty: "No lyrics found",
  partial: "Some results could not be loaded",
  stale: "Showing recent results while the source is temporarily unavailable",
  timeout: "Source took too long",
  limited: "Source rate limit reached",
  restricted: "Source requires verification",
  credentials: "API access needs attention",
  needs_key: "QQ needs a server Better Lyrics API key for uncached songs.",
  unavailable: "Source is temporarily unavailable",
  invalid: "Source returned an unreadable response"
});
function Zu(i) {
  return Array.isArray(i) ? La.map((o) => {
    const l = i.find((s) => s && s.id === o.id);
    return { ...o, enabled: l?.enabled === !0, reason: String(l?.reason || "") };
  }) : [];
}
const ed = /\[\d{1,3}:[0-5]\d(?:[.:]\d{1,3})?\]/g, Hf = (i) => i.split(/\r?\n/).some((o) => /^\s*\[\d/.test(o) && o.match(ed) && o.replace(ed, "").trim());
function Vf(i) {
  if (!Array.isArray(i)) throw Error("Invalid lyric search results.");
  return i.slice(0, 24).filter((o) => o && typeof o.trackName == "string" && typeof o.artistName == "string").map((o) => ({
    ...o,
    syncedLyrics: typeof o.syncedLyrics == "string" && Hf(o.syncedLyrics) ? o.syncedLyrics : null,
    plainLyrics: typeof o.plainLyrics == "string" ? o.plainLyrics : null,
    sources: Yi(o.sources)
  })).filter((o) => o.syncedLyrics || o.plainLyrics).sort((o, l) => +!!l.syncedLyrics - +!!o.syncedLyrics);
}
function $n(i) {
  try {
    const o = new URL(i);
    return (["lrclib.net", "music.163.com", "y.qq.com", "zingmp3.vn", "megalobiz.com", "www.megalobiz.com", "musixmatch.com", "www.musixmatch.com"].includes(o.hostname) || o.hostname === "github.com" && o.pathname.startsWith("/amll-dev/amll-ttml-db/")) && o.protocol === "https:" && !o.username && !o.password && (!o.port || o.port === "443") ? o.href : "";
  } catch {
    return "";
  }
}
function td(i = [], o = (l) => l) {
  if (!Array.isArray(i)) return "";
  const l = [];
  return (i.includes("auxiliary") || i.includes("background")) && l.push(o("TTML imports main lyrics. Supplied translations, romanization and backing vocals are omitted; you can create Romaji after importing.")), i.includes("overlap") && l.push(o("These lyrics have overlapping lines. Their timing is kept, but views with one active line may show only one part.")), i.includes("reserved_characters") && l.push(o("Literal brackets in lyric text use fullwidth characters to preserve the lyric timeline.")), i.includes("word_timing_unavailable") && l.push(o("Word timing could not be read. Line timing was loaded instead.")), l.join(" ");
}
function Yi(i) {
  if (typeof i == "string")
    try {
      i = JSON.parse(i);
    } catch {
      return [];
    }
  return Array.isArray(i) ? i.slice(0, 8).flatMap((o) => {
    const l = [...La, ...Kf].find((s) => s.id === o?.id);
    return l ? [{ id: l.id, label: l.label, url: $n(o.url) }] : [];
  }) : [];
}
const Ve = u.createElement, Yf = u.memo(function({
  state: o
}) {
  const {
    lines: l,
    active: s,
    empty: h,
    fontSize: d,
    mode: g,
    modeDisabled: y,
    romajiAvailable: m,
    modeStatus: E,
    info: R,
    source: S,
    syncValue: O,
    syncColor: F,
    syncDisabled: w,
    labels: k
  } = o, T = De.useRef(null), C = Yi(S?.sources), N = window.ManokaraI18n?.text("Lyrics source") || "Lyrics source", U = De.useRef([]);
  De.useLayoutEffect(() => {
    if (s < 0) return;
    const D = T.current, K = U.current[s];
    D && K && (D.scrollTop = K.offsetTop - D.clientHeight / 2 + K.clientHeight / 2);
  }, [l, s]);
  const P = (D) => Ve("svg", {
    className: "icon",
    "aria-hidden": "true"
  }, Ve("use", {
    href: `./manokara-icons.svg#${D}`
  })), x = (D) => () => q.commands.actions("lyrics")?.[D]?.();
  return Ve(u.Fragment, null, Ve("div", {
    className: "section-head lyrics-heading"
  }, Ve("div", {
    className: "section-title"
  }, Ve("h2", {
    id: "lyricsTitle"
  }, k.title)), Ve("div", {
    className: "row"
  }, Ve("button", {
    className: "ghost",
    id: "fm",
    type: "button",
    "aria-label": k.smaller,
    onClick: () => q.commands.actions("lyrics")?.font(-2)
  }, "A−"), Ve("button", {
    className: "ghost",
    id: "fp",
    type: "button",
    "aria-label": k.larger,
    onClick: () => q.commands.actions("lyrics")?.font(2)
  }, "A+"))), Ve("div", {
    className: "lyrics-mode-row"
  }, Ve("label", {
    htmlFor: "liveLyricMode"
  }, k.lyrics), Ve("select", {
    id: "liveLyricMode",
    "aria-label": k.chooseLyrics,
    value: g,
    disabled: y,
    onChange: (D) => q.commands.actions("lyrics")?.setMode(D.target.value)
  }, Ve("option", {
    value: "original"
  }, k.original), Ve("option", {
    value: "romaji",
    disabled: !m
  }, k.romaji), Ve("option", {
    value: "both",
    disabled: !m
  }, k.both)), Ve("small", {
    id: "liveLyricModeStatus",
    role: "status",
    "aria-live": "polite"
  }, E)), Ve("div", {
    id: "pan",
    ref: T,
    tabIndex: 0,
    "aria-label": k.currentLyrics,
    style: {
      "--ps": `${d}px`
    }
  }, h ? Ve("div", {
    className: "lyrics-empty"
  }, P("text-align-left"), Ve("span", null, h.primary, Ve("br"), h.secondary)) : l.map((D, K) => Ve("div", {
    key: `${K}:${D.t}:${D.x}`,
    className: `ln${K === s ? " cl" : ""}`,
    ref: (Z) => {
      U.current[K] = Z;
    },
    "aria-current": K === s ? "true" : void 0
  }, D.x ? D.x : P("music-notes"), D.romaji && Ve("span", {
    className: "romanized"
  }, D.romaji)))), S?.label ? Ve(
    "div",
    { className: "lyric-attribution live-lyric-source", "data-no-i18n": "" },
    N + ": ",
    C.length ? C.map((D, K) => Ve(
      u.Fragment,
      { key: `${D.id}-${K}` },
      K ? " · " : null,
      D.url ? Ve("a", { href: D.url, target: "_blank", rel: "noopener noreferrer" }, D.label + " ↗") : D.label
    )) : $n(S.url) ? Ve("a", { href: $n(S.url), target: "_blank", rel: "noopener noreferrer" }, S.label) : S.label,
    S.copyright ? Ve("small", null, S.copyright) : null
  ) : null, Ve("small", {
    id: "pinfo",
    className: "mu"
  }, R), Ve("div", {
    className: "lyrics-footer"
  }, Ve("div", {
    className: "sync-head"
  }, Ve("span", null, k.liveSync), Ve("b", {
    id: "offv",
    title: k.currentSync,
    style: {
      color: F
    }
  }, O)), Ve("div", {
    className: "sync-buttons"
  }, Ve("button", {
    className: "s",
    id: "lm",
    type: "button",
    disabled: w,
    onClick: () => q.commands.actions("lyrics")?.nudge(-0.5)
  }, "−0.5 s"), Ve("button", {
    className: "s",
    id: "lp",
    type: "button",
    disabled: w,
    onClick: () => q.commands.actions("lyrics")?.nudge(0.5)
  }, "+0.5 s"), Ve("button", {
    className: "ghost",
    id: "lz",
    type: "button",
    disabled: w,
    onClick: x("resetSync")
  }, k.reset)), Ve("small", {
    id: "offh"
  }, k.syncHelp), Ve("div", {
    className: "timing-action"
  }, Ve("button", {
    className: "ghost",
    id: "tap",
    type: "button",
    onClick: x("tap")
  }, P("clock"), k.setLineTime), Ve("kbd", null, "T"))));
});
u.createElement;
function $f({ state: i, results: o, statuses: l = [] }) {
  const s = (h) => window.ManokaraI18n?.text(h) || h;
  return /* @__PURE__ */ u.createElement("div", { className: "lyric-search-output", hidden: !i, "data-no-i18n": "" }, /* @__PURE__ */ u.createElement("ol", { id: "lres", "aria-label": s("Lyric search results") }, i === "results" ? o.length ? o.map((h, d) => /* @__PURE__ */ u.createElement("li", { key: `${h.title}-${d}` }, /* @__PURE__ */ u.createElement("button", { className: "lyric-result-button", type: "button", onClick: () => q.commands.actions("editor")?.selectLyric(d) }, /* @__PURE__ */ u.createElement("span", { className: "lyric-result-copy" }, /* @__PURE__ */ u.createElement("span", null, h.title), /* @__PURE__ */ u.createElement("small", { className: h.timed ? "lyric-result-timed" : "" }, h.kind)), /* @__PURE__ */ u.createElement("small", null, h.duration)), /* @__PURE__ */ u.createElement("div", { className: "lyric-result-sources" }, (h.sources || []).map((g, y) => /* @__PURE__ */ u.createElement(u.Fragment, { key: `${g.label}-${y}` }, y > 0 ? " · " : null, g.url ? /* @__PURE__ */ u.createElement("a", { href: g.url, target: "_blank", rel: "noopener noreferrer" }, g.label, " ↗") : g.label))))) : /* @__PURE__ */ u.createElement("li", { className: "search-message" }, s(l.length ? "No lyrics returned. Some sources could not be reached." : "No results.")) : i ? /* @__PURE__ */ u.createElement("li", { className: "search-message", role: "status" }, i) : null), l.length > 0 ? /* @__PURE__ */ u.createElement("div", { className: "lyric-source-notices", role: "status" }, l.map((h) => /* @__PURE__ */ u.createElement("small", { key: h.id }, h.label, ": ", h.message))) : null);
}
function qf({
  view: i
}) {
  const o = Mf(), l = Ko("lyricSearch"), s = l.providers?.length ? l.providers : La, h = Yi(o.lyricSources), d = (m) => window.ManokaraI18n?.text(m) || m, g = (m) => m.enabled ? m.reason === "cache_only" ? d("Cached songs only") : "" : d(m.reason === "needs_key" ? "Needs server API key" : "Disabled on server"), y = (m) => /* @__PURE__ */ u.createElement("svg", { className: "icon", "aria-hidden": "true" }, /* @__PURE__ */ u.createElement("use", { href: `./manokara-icons.svg#${m}` }));
  return /* @__PURE__ */ u.createElement(u.Fragment, null, "    ", /* @__PURE__ */ u.createElement("div", { className: "studio-dialog-head" }, "      ", /* @__PURE__ */ u.createElement("div", null, /* @__PURE__ */ u.createElement("span", { className: "eyebrow" }, "Manokara"), /* @__PURE__ */ u.createElement("h2", { id: "songDialogTitle" }, i.title)), "      ", /* @__PURE__ */ u.createElement("button", { className: "ghost icon-button", id: "closeSongEditor", type: "button", "aria-label": "Close song editor", onClick: () => document.getElementById("songEditorDialog")?.close() }, y("x")), "    "), "    ", /* @__PURE__ */ u.createElement("div", { id: "songEditorMount" }, "      ", /* @__PURE__ */ u.createElement("section", { className: "tabpanel", id: "panel-song", role: "region", "aria-labelledby": "songDialogTitle" }, "        ", /* @__PURE__ */ u.createElement("div", { className: "panel-intro" }, /* @__PURE__ */ u.createElement("div", null, /* @__PURE__ */ u.createElement("h2", { id: "ftitle" }, i.title), /* @__PURE__ */ u.createElement("p", null, "A karaoke link, a few lyrics, and you're ready."))), "        ", /* @__PURE__ */ u.createElement("div", { className: "field-grid" }, "          ", /* @__PURE__ */ u.createElement("label", { className: "field" }, /* @__PURE__ */ u.createElement("span", null, "Karaoke link"), /* @__PURE__ */ u.createElement("input", { id: "url", type: "url", placeholder: "Paste a YouTube or media URL", autoComplete: "off", value: o.url, onChange: (m) => {
    q.draft.set("url", m.currentTarget.value), q.commands.actions("editor")?.urlChanged();
  } })), "          ", /* @__PURE__ */ u.createElement("label", { className: "field" }, /* @__PURE__ */ u.createElement("span", null, "Song title"), /* @__PURE__ */ u.createElement("input", { id: "ttl", maxLength: "512", placeholder: "Fetched automatically", autoComplete: "off", value: o.ttl, onChange: (m) => {
    q.draft.set("ttl", m.currentTarget.value);
  } })), "        "), "        ", /* @__PURE__ */ u.createElement("div", { className: "clip-row" }, "          ", /* @__PURE__ */ u.createElement("label", { className: "field" }, /* @__PURE__ */ u.createElement("span", null, "Start at"), /* @__PURE__ */ u.createElement("input", { id: "st", placeholder: "00:00", inputMode: "decimal", value: o.st, onChange: (m) => {
    q.draft.set("st", m.currentTarget.value);
  } })), "          ", /* @__PURE__ */ u.createElement("label", { className: "field" }, /* @__PURE__ */ u.createElement("span", null, "End at"), /* @__PURE__ */ u.createElement("input", { id: "en", placeholder: "Full song", inputMode: "decimal", value: o.en, onChange: (m) => {
    q.draft.set("en", m.currentTarget.value);
  } })), "          ", /* @__PURE__ */ u.createElement("small", null, "Play the whole song or choose a section. End is optional."), "        "), "        ", /* @__PURE__ */ u.createElement("section", { className: "section-divider", "aria-label": "Song lyrics" }, "          ", /* @__PURE__ */ u.createElement("h3", null, "Bring the words along"), "          ", /* @__PURE__ */ u.createElement("div", { className: "search-row" }, /* @__PURE__ */ u.createElement(
    "input",
    {
      id: "lq",
      maxLength: "200",
      "aria-label": "Search lyrics by song or artist",
      placeholder: "Song or artist",
      value: o.lq,
      onKeyDown: (m) => {
        m.key === "Enter" && !m.nativeEvent.isComposing && (m.preventDefault(), q.commands.actions("editor")?.searchLyrics());
      },
      onChange: (m) => {
        q.draft.set("lq", m.currentTarget.value), q.commands.actions("editor")?.clearLyricSearch();
      }
    }
  ), /* @__PURE__ */ u.createElement("button", { className: "s", id: "lsearch", type: "button", "aria-busy": l.busy || !1, onClick: () => q.commands.actions("editor")?.searchLyrics() }, y("magnifying-glass"), "Find lyrics"), /* @__PURE__ */ u.createElement("button", { className: "text-link", id: "lyricsify", type: "button", title: "Search Lyricsify in a new browser tab" }, "Lyricsify", y("arrow-up-right"))), /* @__PURE__ */ u.createElement("div", { className: "lyric-source-controls", "data-no-i18n": "" }, /* @__PURE__ */ u.createElement("label", { htmlFor: "lyricProvider" }, d("Source"), /* @__PURE__ */ u.createElement("select", { id: "lyricProvider", value: o.lyricProvider, onChange: (m) => {
    q.draft.set("lyricProvider", m.currentTarget.value), q.commands.actions("editor")?.clearLyricSearch();
  } }, /* @__PURE__ */ u.createElement("option", { value: "auto" }, d("All sources")), s.map((m) => /* @__PURE__ */ u.createElement("option", { key: m.id, value: m.id, disabled: !m.enabled }, m.label, g(m) ? ` · ${g(m)}` : "")))), /* @__PURE__ */ u.createElement("small", null, d("Timed lyrics first, regardless of source."))), /* @__PURE__ */ u.createElement("p", { id: "lyricLoadStatus", className: "lyric-load-status", role: "status", "aria-live": "polite", hidden: !o.lyricLoadStatus }, o.lyricLoadStatus), /* @__PURE__ */ u.createElement("div", { id: "lyricSearchResultsReactRoot" }), o.lyricSourceLabel ? /* @__PURE__ */ u.createElement("p", { className: "lyric-attribution", "data-no-i18n": "" }, d("Lyrics source"), ": ", h.length ? h.map((m, E) => /* @__PURE__ */ u.createElement(u.Fragment, { key: `${m.id}-${E}` }, E ? " · " : null, m.url ? /* @__PURE__ */ u.createElement("a", { href: m.url, target: "_blank", rel: "noopener noreferrer" }, m.label, " ↗") : m.label)) : $n(o.lyricSourceUrl) ? /* @__PURE__ */ u.createElement("a", { href: $n(o.lyricSourceUrl), target: "_blank", rel: "noopener noreferrer" }, o.lyricSourceLabel, " ↗") : o.lyricSourceLabel, o.lyricCopyright ? /* @__PURE__ */ u.createElement("small", null, o.lyricCopyright) : null) : null, /* @__PURE__ */ u.createElement("div", { id: "lyricDraft" }, "            ", /* @__PURE__ */ u.createElement("div", { className: "editor-toolbar" }, "              ", /* @__PURE__ */ u.createElement("button", { className: "ghost", id: "importLrc", type: "button" }, y("upload-simple"), "Import LRC / TTML"), "              ", /* @__PURE__ */ u.createElement("input", { id: "lrcFile", type: "file", accept: ".lrc,.ttml", hidden: !0 }), "              ", /* @__PURE__ */ u.createElement("label", null, "Encoding", /* @__PURE__ */ u.createElement("select", { id: "lrcEncoding", value: o.lrcEncoding, onChange: (m) => {
    q.draft.set("lrcEncoding", m.currentTarget.value);
  } }, "                ", /* @__PURE__ */ u.createElement("option", { value: "auto" }, "Auto · UTF-8 / Shift_JIS"), /* @__PURE__ */ u.createElement("option", { value: "utf-8" }, "UTF-8"), /* @__PURE__ */ u.createElement("option", { value: "shift_jis" }, "Shift_JIS"), /* @__PURE__ */ u.createElement("option", { value: "utf-16le" }, "UTF-16LE"), "              ")), "            "), "            ", /* @__PURE__ */ u.createElement("textarea", { id: "llrc", "aria-label": "Original lyrics LRC", maxLength: "200000", placeholder: `[00:12.00] Your first line…
[00:16.50] Your next line…

Paste lyrics or drop an .lrc or .ttml file here.`, value: o.llrc, onChange: (m) => {
    q.draft.set("llrc", m.currentTarget.value), q.commands.actions("editor")?.lyricsChanged();
  } }), "            ", /* @__PURE__ */ u.createElement("div", { className: "romaji-row" }, "              ", /* @__PURE__ */ u.createElement("button", { className: "s", id: "romanize", type: "button", disabled: o.romanizeBusy || o.importBusy }, "Create Romaji"), "              ", /* @__PURE__ */ u.createElement("label", null, "Display", /* @__PURE__ */ u.createElement("select", { id: "lyricMode", value: o.lyricMode, onChange: (m) => {
    q.draft.set("lyricMode", m.currentTarget.value);
  } }, /* @__PURE__ */ u.createElement("option", { value: "original" }, "Original lyrics"), /* @__PURE__ */ u.createElement("option", { value: "romaji", disabled: !o.romajiAvailable }, "Romaji"), /* @__PURE__ */ u.createElement("option", { value: "both", disabled: !o.romajiAvailable }, "Original + Romaji"))), "            "), "            ", /* @__PURE__ */ u.createElement("details", { id: "romajiDetails", open: o.romajiOpen, onToggle: (m) => q.draft.set("romajiOpen", m.currentTarget.open) }, "              ", /* @__PURE__ */ u.createElement("summary", null, "Review / edit Romaji"), "              ", /* @__PURE__ */ u.createElement("small", null, "Edit readings only. Keep timestamps, metadata and blank lines unchanged. In dual mode, Romaji appears below the original words."), "              ", /* @__PURE__ */ u.createElement("textarea", { id: "romajiLrc", "aria-label": "Romaji lyrics LRC", maxLength: "200000", spellCheck: !1, value: o.romajiLrc, onChange: (m) => {
    q.draft.set("romajiLrc", m.currentTarget.value);
  } }), "              ", /* @__PURE__ */ u.createElement("button", { className: "s", id: "exportRomaji", type: "button" }, y("download-simple"), "Download Romaji LRC"), "            "), "            ", /* @__PURE__ */ u.createElement("small", { id: "lyricsStatus", role: "status", "aria-live": "polite", className: o.lyricsError ? "error" : "" }, o.lyricsStatus), "          "), "        "), "        ", /* @__PURE__ */ u.createElement("div", { className: "form-actions" }, "          ", /* @__PURE__ */ u.createElement("label", { className: "pitch-song-field" }, "Song key", /* @__PURE__ */ u.createElement("input", { id: "songKey", type: "number", min: "-12", max: "12", step: "1", "aria-label": "Saved song key in semitones", value: o.songKey, onChange: (m) => {
    q.draft.set("songKey", m.currentTarget.value);
  } })), "          ", /* @__PURE__ */ u.createElement("label", null, "Lyric offset", /* @__PURE__ */ u.createElement("input", { type: "number", id: "loff", step: "0.1", "aria-label": "Lyric offset in seconds", value: o.loff, onChange: (m) => {
    q.draft.set("loff", m.currentTarget.value);
  } }), "s"), "          ", /* @__PURE__ */ u.createElement("label", { className: "inline-check library-save-check" }, /* @__PURE__ */ u.createElement("input", { type: "checkbox", id: "saveToLibrary", checked: o.saveToLibrary, onChange: (m) => {
    q.draft.set("saveToLibrary", m.currentTarget.checked);
  } }), "Keep in My songs"), "          ", /* @__PURE__ */ u.createElement("div", { className: "row" }, /* @__PURE__ */ u.createElement("button", { className: "ghost", id: "cancel", type: "button", hidden: !i.editing, onClick: () => q.commands.actions("editor")?.cancel() }, "Cancel edit"), /* @__PURE__ */ u.createElement("button", { id: "add", type: "button", onClick: () => q.commands.actions("editor")?.save(), disabled: o.saving || o.importBusy }, y(i.editing ? "check" : "plus"), /* @__PURE__ */ u.createElement("span", null, i.saveLabel))), "        "), "        ", /* @__PURE__ */ u.createElement("details", { id: "mcDetails" }, "          ", /* @__PURE__ */ u.createElement("summary", null, "Add an MC break"), "          ", /* @__PURE__ */ u.createElement("div", { className: "row" }, /* @__PURE__ */ u.createElement("input", { id: "mcm", maxLength: "4096", placeholder: "Your note or announcement", "aria-label": "MC break note", value: o.mcm, onChange: (m) => {
    q.draft.set("mcm", m.currentTarget.value);
  } }), /* @__PURE__ */ u.createElement("input", { id: "mcd", placeholder: "00:30", "aria-label": "MC break duration", value: o.mcd, onChange: (m) => {
    q.draft.set("mcd", m.currentTarget.value);
  } }), /* @__PURE__ */ u.createElement("button", { className: "s", id: "addmc", type: "button", onClick: () => q.commands.actions("editor")?.addBreak() }, y("plus"), "Add break")), "        "), "      "), "    "), "  ");
}
const Sd = 80, Wf = 1e4, Ed = (i) => typeof i == "string" && i.length > 0 && i.length <= 256 && !/[\u0000-\u001f]/u.test(i);
function Ps(i) {
  const o = typeof i == "string" ? i.trim().replace(/\s+/gu, " ") : "";
  if (!o || o.length > Sd || /[\u0000-\u001f]/u.test(o))
    throw new Error("Name your playlist (1–80 characters).");
  return o;
}
function Ea(i) {
  if (!Array.isArray(i) || i.length > Wf || !i.every(Ed))
    throw new Error("Invalid playlist songs.");
  return [...new Set(i)];
}
function Ro(i) {
  if (!i || typeof i != "object" || Array.isArray(i) || !Ed(i.playlistId)) return !1;
  try {
    return Ps(i.name) === i.name && Ea(i.songIds).length === i.songIds.length && Number.isFinite(i.createdAt) && Number.isFinite(i.updatedAt);
  } catch {
    return !1;
  }
}
function Gf(i, o) {
  const l = new Map(o.map((s) => [s.libraryId, s]));
  return (i?.songIds || []).map((s) => l.get(s)).filter(Boolean);
}
const Vt = (i) => /* @__PURE__ */ u.createElement("svg", { className: "icon", "aria-hidden": "true" }, /* @__PURE__ */ u.createElement("use", { href: `./manokara-icons.svg#${i}` })), nd = (i) => String(i || "").normalize("NFD").replace(new RegExp("\\p{M}", "gu"), "").toLocaleLowerCase().replace(/đ/g, "d");
function Jf({ songs: i = [], playlists: o = [], activePlaylistId: l = "", busy: s = !1, status: h = "", error: d = !1, playlistsUnavailable: g = !1 }) {
  const y = (M) => window.ManokaraI18n?.text(M) || M, m = q.commands.actions("library"), [E, R] = De.useState(""), [S, O] = De.useState([]), [F, w] = De.useState(""), [k, T] = De.useState(null), [C, N] = De.useState(""), U = De.useRef(null), P = o.find((M) => M.playlistId === l), x = P ? Gf(P, i) : [...i].sort((M, ee) => String(M.title || M.url).localeCompare(String(ee.title || ee.url))), D = nd(E.trim()), K = x.filter((M) => !D || nd(`${M.title || ""} ${M.artist || ""}`).includes(D)), Z = new Set(x.map((M) => M.libraryId)), X = new Set(i.map((M) => M.libraryId)), he = new Map(x.map((M, ee) => [M.libraryId, ee])), fe = S.filter((M) => Z.has(M)), te = new Set(fe), W = K.length > 0 && K.every((M) => te.has(M.libraryId)), J = K.some((M) => te.has(M.libraryId)), re = o.some((M) => M.playlistId === F) ? F : "";
  De.useEffect(() => {
    R(""), O([]), T(null);
  }, [l]), De.useEffect(() => {
    k && (U.current?.focus(), U.current?.select());
  }, [k]);
  function ne(M, ee) {
    O((me) => ee ? [.../* @__PURE__ */ new Set([...me, M])] : me.filter((se) => se !== M));
  }
  function j(M) {
    const ee = new Set(K.map((me) => me.libraryId));
    O((me) => M ? [.../* @__PURE__ */ new Set([...me, ...ee])] : me.filter((se) => !ee.has(se)));
  }
  function v(M) {
    N(M === "rename" && P?.name || ""), T({ mode: M, id: P?.playlistId, songIds: M === "create" ? [...fe] : [] });
  }
  async function B(M) {
    if (M.preventDefault(), s || !C.trim() || !k) return;
    (k.mode === "rename" ? await m.renamePlaylist(k.id, C) : await m.createPlaylist(C, k.songIds)) && T(null);
  }
  async function _() {
    re && fe.length && await m.addToPlaylist(re, fe) && O([]);
  }
  async function b() {
    P && fe.length && await m.removeFromPlaylist(P.playlistId, fe) && O([]);
  }
  return /* @__PURE__ */ u.createElement("div", { className: "library-workspace", "data-no-i18n": "", "aria-busy": s }, /* @__PURE__ */ u.createElement("aside", { className: "library-sidebar", "aria-label": y("Playlists") }, /* @__PURE__ */ u.createElement("div", { className: "library-sidebar-head" }, /* @__PURE__ */ u.createElement("h3", null, y("Playlists"))), /* @__PURE__ */ u.createElement("button", { type: "button", className: "library-folder", "aria-pressed": !P, onClick: () => m.selectPlaylist(""), disabled: s }, Vt("music-notes"), /* @__PURE__ */ u.createElement("span", null, y("All songs")), /* @__PURE__ */ u.createElement("small", null, i.length)), /* @__PURE__ */ u.createElement("nav", { className: "library-folders", "aria-label": y("Your playlists") }, o.map((M) => /* @__PURE__ */ u.createElement(
    "button",
    {
      key: M.playlistId,
      type: "button",
      className: "library-folder",
      title: M.name,
      "aria-pressed": M.playlistId === l,
      disabled: s || g,
      onClick: () => m.selectPlaylist(M.playlistId)
    },
    Vt("playlist"),
    /* @__PURE__ */ u.createElement("span", null, M.name),
    /* @__PURE__ */ u.createElement("small", null, M.songIds.filter((ee) => X.has(ee)).length)
  )), !o.length && !g ? /* @__PURE__ */ u.createElement("p", { className: "library-sidebar-hint" }, y("Group songs by language, mood, or your next stream.")) : null), /* @__PURE__ */ u.createElement("button", { type: "button", className: "ghost library-create", onClick: () => v("create"), disabled: s || g }, Vt("plus"), y("New playlist"))), /* @__PURE__ */ u.createElement("section", { className: "library-main", "aria-label": P?.name || y("All songs") }, /* @__PURE__ */ u.createElement("div", { className: "library-heading" }, /* @__PURE__ */ u.createElement("div", { className: "library-heading-copy" }, /* @__PURE__ */ u.createElement("span", { className: "eyebrow" }, y(P ? "Playlist" : "My songs")), /* @__PURE__ */ u.createElement("h3", null, P?.name || y("All songs"), /* @__PURE__ */ u.createElement("small", null, x.length))), /* @__PURE__ */ u.createElement("div", { className: "library-heading-actions" }, P ? /* @__PURE__ */ u.createElement(u.Fragment, null, /* @__PURE__ */ u.createElement("button", { type: "button", className: "s", disabled: s || !x.length || g, onClick: () => m.addPlaylist(P.playlistId) }, Vt("plus"), y("Add playlist to setlist")), /* @__PURE__ */ u.createElement(
    "button",
    {
      type: "button",
      className: "ghost icon-button",
      disabled: s || g,
      onClick: () => v("rename"),
      "aria-label": y("Rename playlist"),
      title: y("Rename playlist")
    },
    Vt("pencil-simple")
  ), /* @__PURE__ */ u.createElement(
    "button",
    {
      type: "button",
      className: "ghost icon-button library-danger",
      disabled: s || g,
      onClick: () => m.deletePlaylist(P.playlistId),
      "aria-label": y("Delete playlist"),
      title: y("Delete playlist")
    },
    Vt("trash")
  )) : /* @__PURE__ */ u.createElement("small", { className: "mu" }, y("Select songs to add them to a playlist.")))), k ? /* @__PURE__ */ u.createElement("form", { className: "library-name-form", onSubmit: B, onKeyDown: (M) => {
    M.key === "Escape" && (M.preventDefault(), M.stopPropagation(), s || T(null));
  } }, /* @__PURE__ */ u.createElement("label", { className: "field", htmlFor: "libraryPlaylistName" }, /* @__PURE__ */ u.createElement("span", null, y(k.mode === "rename" ? "Rename playlist" : "New playlist")), /* @__PURE__ */ u.createElement(
    "input",
    {
      ref: U,
      id: "libraryPlaylistName",
      value: C,
      onChange: (M) => N(M.target.value),
      maxLength: Sd,
      required: !0,
      disabled: s,
      placeholder: y("e.g. Japanese songs, C-pop, Late-night mood")
    }
  )), /* @__PURE__ */ u.createElement("div", null, /* @__PURE__ */ u.createElement("button", { type: "submit", className: "s", disabled: s || !C.trim() }, y(k.mode === "rename" ? "Save" : "Create playlist")), /* @__PURE__ */ u.createElement("button", { type: "button", className: "ghost", disabled: s, onClick: () => T(null) }, y("Cancel"))), k.songIds.length ? /* @__PURE__ */ u.createElement("small", { className: "mu library-name-hint" }, k.songIds.length, " ", y("selected"), " · ", y("Selected songs will be added to this playlist.")) : null) : null, /* @__PURE__ */ u.createElement("label", { className: "field library-search", htmlFor: "librarySearch" }, /* @__PURE__ */ u.createElement("span", { className: "sr-only" }, y("Search my songs")), Vt("magnifying-glass"), /* @__PURE__ */ u.createElement("input", { id: "librarySearch", type: "search", placeholder: y("Song title or artist"), value: E, onChange: (M) => R(M.target.value) })), /* @__PURE__ */ u.createElement("div", { className: "library-selection" }, /* @__PURE__ */ u.createElement("label", { className: "library-select-all" }, /* @__PURE__ */ u.createElement(
    "input",
    {
      type: "checkbox",
      checked: W,
      disabled: s || !K.length,
      ref: (M) => {
        M && (M.indeterminate = J && !W);
      },
      onChange: (M) => j(M.target.checked),
      "aria-label": y("Select visible songs")
    }
  ), /* @__PURE__ */ u.createElement("span", null, fe.length ? `${fe.length} ${y("selected")}` : y("Select songs"))), /* @__PURE__ */ u.createElement("div", { className: "library-selection-actions" }, /* @__PURE__ */ u.createElement("select", { value: re, onChange: (M) => w(M.target.value), disabled: s || g || !o.length, "aria-label": y("Choose a playlist") }, /* @__PURE__ */ u.createElement("option", { value: "" }, y("Choose a playlist")), o.map((M) => /* @__PURE__ */ u.createElement("option", { key: M.playlistId, value: M.playlistId }, M.name))), /* @__PURE__ */ u.createElement("button", { type: "button", className: "ghost", disabled: s || g || !re || !fe.length, onClick: _ }, Vt("plus"), y("Add to playlist")), P && fe.length ? /* @__PURE__ */ u.createElement("button", { type: "button", className: "ghost", disabled: s || g, onClick: b }, y("Remove selected")) : null)), /* @__PURE__ */ u.createElement("div", { className: "library-notice" + (d ? " library-notice-error" : ""), role: "status", "aria-live": "polite" }, /* @__PURE__ */ u.createElement("span", null, h || (s ? y("Saving…") : "")), d ? /* @__PURE__ */ u.createElement("button", { type: "button", className: "ghost", disabled: s, onClick: () => m.refresh() }, y("Retry")) : null), K.length ? null : /* @__PURE__ */ u.createElement("div", { id: "libraryEmpty", className: "library-empty" }, Vt(P ? "playlist" : "music-notes"), /* @__PURE__ */ u.createElement("p", null, y(D ? "No matching songs." : P ? "This playlist is empty." : "Your library is empty. Save a song from the editor to keep it here.")), P && !D ? /* @__PURE__ */ u.createElement("button", { type: "button", className: "ghost", disabled: s, onClick: () => m.selectPlaylist("") }, y("Choose songs from My songs")) : null), /* @__PURE__ */ u.createElement("ol", { id: "libraryList", "aria-label": y("Saved songs"), "data-ids": JSON.stringify(K.map((M) => M.libraryId)), hidden: !K.length }, K.map((M) => {
    const ee = he.get(M.libraryId);
    return /* @__PURE__ */ u.createElement("li", { key: M.libraryId, className: te.has(M.libraryId) ? "library-song-selected" : "" }, /* @__PURE__ */ u.createElement("input", { type: "checkbox", "aria-label": `${y("Select song")}: ${M.title || M.url}`, checked: te.has(M.libraryId), disabled: s, onChange: (me) => ne(M.libraryId, me.target.checked) }), /* @__PURE__ */ u.createElement("div", { className: "library-song-info" }, /* @__PURE__ */ u.createElement("b", { title: M.title || M.url }, M.title || M.url), /* @__PURE__ */ u.createElement("small", null, P ? `${String(ee + 1).padStart(2, "0")} · ` : "", M.artist ? `${M.artist} · ` : "", y(M.lrc ? "Lyrics saved" : "No lyrics"))), /* @__PURE__ */ u.createElement("div", { className: "library-song-actions" }, /* @__PURE__ */ u.createElement("button", { className: "s", type: "button", disabled: s, onClick: () => m.add(M.libraryId) }, Vt("plus"), y("Add to setlist")), P ? /* @__PURE__ */ u.createElement(u.Fragment, null, /* @__PURE__ */ u.createElement("button", { className: "ghost icon-button", type: "button", disabled: s || g || ee === 0, onClick: () => m.movePlaylistSong(P.playlistId, M.libraryId, -1, x[ee - 1]?.libraryId), "aria-label": y("Move up"), title: y("Move up") }, Vt("arrow-up")), /* @__PURE__ */ u.createElement("button", { className: "ghost icon-button", type: "button", disabled: s || g || ee === x.length - 1, onClick: () => m.movePlaylistSong(P.playlistId, M.libraryId, 1, x[ee + 1]?.libraryId), "aria-label": y("Move down"), title: y("Move down") }, Vt("arrow-down")), /* @__PURE__ */ u.createElement("button", { className: "ghost icon-button", type: "button", disabled: s || g, onClick: () => m.removeFromPlaylist(P.playlistId, [M.libraryId]), "aria-label": y("Remove from playlist"), title: y("Remove from playlist") }, Vt("x"))) : /* @__PURE__ */ u.createElement("button", { className: "ghost icon-button library-danger", type: "button", disabled: s, onClick: () => m.remove(M.libraryId), "aria-label": y("Remove from My songs"), title: y("Remove from My songs") }, Vt("trash"))));
  }))));
}
function Qf() {
  return /* @__PURE__ */ u.createElement(u.Fragment, null, /* @__PURE__ */ u.createElement("div", { className: "studio-dialog-head" }, /* @__PURE__ */ u.createElement("div", null, /* @__PURE__ */ u.createElement("span", { className: "eyebrow" }, "Saved on this browser"), /* @__PURE__ */ u.createElement("h2", { id: "libraryTitle" }, "My songs")), /* @__PURE__ */ u.createElement("button", { className: "ghost icon-button", id: "closeLibrary", type: "button", "aria-label": "Close song library", onClick: () => document.getElementById("libraryDialog")?.close() }, Vt("x"))), /* @__PURE__ */ u.createElement("div", { className: "library-content" }, /* @__PURE__ */ u.createElement("div", { id: "libraryReactRoot" })));
}
const rt = u.createElement;
function Xf({
  songs: i,
  currentIndex: o,
  labels: l,
  formatTime: s
}) {
  const h = (d) => rt("svg", {
    className: "icon",
    "aria-hidden": "true"
  }, rt("use", {
    href: `./manokara-icons.svg#${d}`
  }));
  return rt(u.Fragment, null, rt("div", {
    className: "section-head setlist-head"
  }, rt("div", {
    className: "section-title"
  }, rt("h2", {
    id: "setlistTitle"
  }, l.setlist), rt("span", {
    className: "count",
    id: "setlistCount"
  }, i.length)), rt("button", {
    className: "ghost setlist-library",
    id: "openLibrary",
    type: "button",
    onClick: () => q.commands.actions("setlist")?.openLibrary(),
    "aria-haspopup": "dialog",
    "aria-controls": "libraryDialog"
  }, h("playlist"), rt("span", null, l.mySongs), rt("span", {
    className: "count",
    id: "libraryCount"
  }, l.libraryCount))), rt("button", {
    className: "s setlist-add",
    id: "openSongEditor",
    type: "button",
    onClick: () => q.commands.actions("setlist")?.openEditor(),
    title: l.addSong
  }, h("plus"), rt("span", null, l.addSong)), rt("div", {
    id: "setlistEmpty",
    className: "empty-setlist",
    hidden: i.length > 0
  }, rt("div", {
    className: "empty-icon"
  }, h("playlist")), rt("p", null, l.emptyTitle), rt("small", null, l.emptyHint)), rt("ol", {
    id: "list",
    "aria-label": l.listLabel
  }, i.map((d, g) => {
    const y = d.mc ? `${l.mcPrefix}${d.memo || l.announcement}` : d.title || d.url, m = d.mc ? d.dur : d.e != null ? d.e - (d.s || 0) : d.mediaDuration, E = d.mc ? l.mcBreak : l.kind(g, d), R = g === o, S = `${d.libraryId || d.url || d.memo || "song"}:${g}`, O = (F, w, k, T = !1) => rt("button", {
      key: F,
      className: "ghost",
      type: "button",
      "data-a": F,
      title: w,
      "aria-label": w,
      disabled: T
    }, h(k));
    return rt("li", {
      key: S,
      className: R ? "on" : "",
      "data-i": g,
      onClick: (F) => {
        const w = F.target.closest("[data-a]");
        w && q.commands.actions("setlist")?.song(g, w.dataset.a);
      }
    }, rt("span", {
      className: "song-number"
    }, String(g + 1).padStart(2, "0")), rt("button", {
      className: "t",
      type: "button",
      "data-a": "go",
      title: y,
      "aria-pressed": R
    }, rt("span", {
      className: "song-name"
    }, y)), rt("small", {
      className: "song-meta"
    }, [E, d.lrc ? l.lyricsReady : "", Number.isFinite(m) ? s(m) : ""].filter(Boolean).join(" · ")), rt("div", {
      className: "list-actions"
    }, [!d.mc && O("ed", l.edit, "pencil-simple"), O("up", l.moveUp, "arrow-up", g === 0), O("dn", l.moveDown, "arrow-down", g === i.length - 1), O("del", l.remove, "x")].filter(Boolean)));
  })), rt("div", {
    className: "setlist-footer"
  }, rt("button", {
    className: "ghost",
    id: "clr",
    type: "button",
    onClick: () => q.commands.actions("setlist")?.clear(),
    disabled: i.length === 0
  }, h("trash"), l.clear), rt("small", null, l.savedBrowser)));
}
var Oo = {}, bs = { exports: {} }, nn = {}, Ss = { exports: {} }, Es = {};
var rd;
function Zf() {
  return rd || (rd = 1, (function(i) {
    function o(v, B) {
      var _ = v.length;
      v.push(B);
      e: for (; 0 < _; ) {
        var b = _ - 1 >>> 1, M = v[b];
        if (0 < h(M, B)) v[b] = B, v[_] = M, _ = b;
        else break e;
      }
    }
    function l(v) {
      return v.length === 0 ? null : v[0];
    }
    function s(v) {
      if (v.length === 0) return null;
      var B = v[0], _ = v.pop();
      if (_ !== B) {
        v[0] = _;
        e: for (var b = 0, M = v.length, ee = M >>> 1; b < ee; ) {
          var me = 2 * (b + 1) - 1, se = v[me], Le = me + 1, Se = v[Le];
          if (0 > h(se, _)) Le < M && 0 > h(Se, se) ? (v[b] = Se, v[Le] = _, b = Le) : (v[b] = se, v[me] = _, b = me);
          else if (Le < M && 0 > h(Se, _)) v[b] = Se, v[Le] = _, b = Le;
          else break e;
        }
      }
      return B;
    }
    function h(v, B) {
      var _ = v.sortIndex - B.sortIndex;
      return _ !== 0 ? _ : v.id - B.id;
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var d = performance;
      i.unstable_now = function() {
        return d.now();
      };
    } else {
      var g = Date, y = g.now();
      i.unstable_now = function() {
        return g.now() - y;
      };
    }
    var m = [], E = [], R = 1, S = null, O = 3, F = !1, w = !1, k = !1, T = typeof setTimeout == "function" ? setTimeout : null, C = typeof clearTimeout == "function" ? clearTimeout : null, N = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function U(v) {
      for (var B = l(E); B !== null; ) {
        if (B.callback === null) s(E);
        else if (B.startTime <= v) s(E), B.sortIndex = B.expirationTime, o(m, B);
        else break;
        B = l(E);
      }
    }
    function P(v) {
      if (k = !1, U(v), !w) if (l(m) !== null) w = !0, ne(x);
      else {
        var B = l(E);
        B !== null && j(P, B.startTime - v);
      }
    }
    function x(v, B) {
      w = !1, k && (k = !1, C(Z), Z = -1), F = !0;
      var _ = O;
      try {
        for (U(B), S = l(m); S !== null && (!(S.expirationTime > B) || v && !fe()); ) {
          var b = S.callback;
          if (typeof b == "function") {
            S.callback = null, O = S.priorityLevel;
            var M = b(S.expirationTime <= B);
            B = i.unstable_now(), typeof M == "function" ? S.callback = M : S === l(m) && s(m), U(B);
          } else s(m);
          S = l(m);
        }
        if (S !== null) var ee = !0;
        else {
          var me = l(E);
          me !== null && j(P, me.startTime - B), ee = !1;
        }
        return ee;
      } finally {
        S = null, O = _, F = !1;
      }
    }
    var D = !1, K = null, Z = -1, X = 5, he = -1;
    function fe() {
      return !(i.unstable_now() - he < X);
    }
    function te() {
      if (K !== null) {
        var v = i.unstable_now();
        he = v;
        var B = !0;
        try {
          B = K(!0, v);
        } finally {
          B ? W() : (D = !1, K = null);
        }
      } else D = !1;
    }
    var W;
    if (typeof N == "function") W = function() {
      N(te);
    };
    else if (typeof MessageChannel < "u") {
      var J = new MessageChannel(), re = J.port2;
      J.port1.onmessage = te, W = function() {
        re.postMessage(null);
      };
    } else W = function() {
      T(te, 0);
    };
    function ne(v) {
      K = v, D || (D = !0, W());
    }
    function j(v, B) {
      Z = T(function() {
        v(i.unstable_now());
      }, B);
    }
    i.unstable_IdlePriority = 5, i.unstable_ImmediatePriority = 1, i.unstable_LowPriority = 4, i.unstable_NormalPriority = 3, i.unstable_Profiling = null, i.unstable_UserBlockingPriority = 2, i.unstable_cancelCallback = function(v) {
      v.callback = null;
    }, i.unstable_continueExecution = function() {
      w || F || (w = !0, ne(x));
    }, i.unstable_forceFrameRate = function(v) {
      0 > v || 125 < v ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : X = 0 < v ? Math.floor(1e3 / v) : 5;
    }, i.unstable_getCurrentPriorityLevel = function() {
      return O;
    }, i.unstable_getFirstCallbackNode = function() {
      return l(m);
    }, i.unstable_next = function(v) {
      switch (O) {
        case 1:
        case 2:
        case 3:
          var B = 3;
          break;
        default:
          B = O;
      }
      var _ = O;
      O = B;
      try {
        return v();
      } finally {
        O = _;
      }
    }, i.unstable_pauseExecution = function() {
    }, i.unstable_requestPaint = function() {
    }, i.unstable_runWithPriority = function(v, B) {
      switch (v) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          v = 3;
      }
      var _ = O;
      O = v;
      try {
        return B();
      } finally {
        O = _;
      }
    }, i.unstable_scheduleCallback = function(v, B, _) {
      var b = i.unstable_now();
      switch (typeof _ == "object" && _ !== null ? (_ = _.delay, _ = typeof _ == "number" && 0 < _ ? b + _ : b) : _ = b, v) {
        case 1:
          var M = -1;
          break;
        case 2:
          M = 250;
          break;
        case 5:
          M = 1073741823;
          break;
        case 4:
          M = 1e4;
          break;
        default:
          M = 5e3;
      }
      return M = _ + M, v = { id: R++, callback: B, priorityLevel: v, startTime: _, expirationTime: M, sortIndex: -1 }, _ > b ? (v.sortIndex = _, o(E, v), l(m) === null && v === l(E) && (k ? (C(Z), Z = -1) : k = !0, j(P, _ - b))) : (v.sortIndex = M, o(m, v), w || F || (w = !0, ne(x))), v;
    }, i.unstable_shouldYield = fe, i.unstable_wrapCallback = function(v) {
      var B = O;
      return function() {
        var _ = O;
        O = B;
        try {
          return v.apply(this, arguments);
        } finally {
          O = _;
        }
      };
    };
  })(Es)), Es;
}
var id;
function em() {
  return id || (id = 1, Ss.exports = Zf()), Ss.exports;
}
var ad;
function tm() {
  if (ad) return nn;
  ad = 1;
  var i = wd(), o = em();
  function l(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var s = /* @__PURE__ */ new Set(), h = {};
  function d(e, t) {
    g(e, t), g(e + "Capture", t);
  }
  function g(e, t) {
    for (h[e] = t, e = 0; e < t.length; e++) s.add(t[e]);
  }
  var y = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), m = Object.prototype.hasOwnProperty, E = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, R = {}, S = {};
  function O(e) {
    return m.call(S, e) ? !0 : m.call(R, e) ? !1 : E.test(e) ? S[e] = !0 : (R[e] = !0, !1);
  }
  function F(e, t, n, r) {
    if (n !== null && n.type === 0) return !1;
    switch (typeof t) {
      case "function":
      case "symbol":
        return !0;
      case "boolean":
        return r ? !1 : n !== null ? !n.acceptsBooleans : (e = e.toLowerCase().slice(0, 5), e !== "data-" && e !== "aria-");
      default:
        return !1;
    }
  }
  function w(e, t, n, r) {
    if (t === null || typeof t > "u" || F(e, t, n, r)) return !0;
    if (r) return !1;
    if (n !== null) switch (n.type) {
      case 3:
        return !t;
      case 4:
        return t === !1;
      case 5:
        return isNaN(t);
      case 6:
        return isNaN(t) || 1 > t;
    }
    return !1;
  }
  function k(e, t, n, r, a, c, p) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = a, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = c, this.removeEmptyString = p;
  }
  var T = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    T[e] = new k(e, 0, !1, e, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    T[t] = new k(t, 1, !1, e[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    T[e] = new k(e, 2, !1, e.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    T[e] = new k(e, 2, !1, e, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    T[e] = new k(e, 3, !1, e.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(e) {
    T[e] = new k(e, 3, !0, e, null, !1, !1);
  }), ["capture", "download"].forEach(function(e) {
    T[e] = new k(e, 4, !1, e, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(e) {
    T[e] = new k(e, 6, !1, e, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(e) {
    T[e] = new k(e, 5, !1, e.toLowerCase(), null, !1, !1);
  });
  var C = /[\-:]([a-z])/g;
  function N(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(
      C,
      N
    );
    T[t] = new k(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(C, N);
    T[t] = new k(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(C, N);
    T[t] = new k(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    T[e] = new k(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), T.xlinkHref = new k("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    T[e] = new k(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function U(e, t, n, r) {
    var a = T.hasOwnProperty(t) ? T[t] : null;
    (a !== null ? a.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (w(t, n, a, r) && (n = null), r || a === null ? O(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : a.mustUseProperty ? e[a.propertyName] = n === null ? a.type === 3 ? !1 : "" : n : (t = a.attributeName, r = a.attributeNamespace, n === null ? e.removeAttribute(t) : (a = a.type, n = a === 3 || a === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
  }
  var P = i.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, x = /* @__PURE__ */ Symbol.for("react.element"), D = /* @__PURE__ */ Symbol.for("react.portal"), K = /* @__PURE__ */ Symbol.for("react.fragment"), Z = /* @__PURE__ */ Symbol.for("react.strict_mode"), X = /* @__PURE__ */ Symbol.for("react.profiler"), he = /* @__PURE__ */ Symbol.for("react.provider"), fe = /* @__PURE__ */ Symbol.for("react.context"), te = /* @__PURE__ */ Symbol.for("react.forward_ref"), W = /* @__PURE__ */ Symbol.for("react.suspense"), J = /* @__PURE__ */ Symbol.for("react.suspense_list"), re = /* @__PURE__ */ Symbol.for("react.memo"), ne = /* @__PURE__ */ Symbol.for("react.lazy"), j = /* @__PURE__ */ Symbol.for("react.offscreen"), v = Symbol.iterator;
  function B(e) {
    return e === null || typeof e != "object" ? null : (e = v && e[v] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var _ = Object.assign, b;
  function M(e) {
    if (b === void 0) try {
      throw Error();
    } catch (n) {
      var t = n.stack.trim().match(/\n( *(at )?)/);
      b = t && t[1] || "";
    }
    return `
` + b + e;
  }
  var ee = !1;
  function me(e, t) {
    if (!e || ee) return "";
    ee = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      if (t) if (t = function() {
        throw Error();
      }, Object.defineProperty(t.prototype, "props", { set: function() {
        throw Error();
      } }), typeof Reflect == "object" && Reflect.construct) {
        try {
          Reflect.construct(t, []);
        } catch ($) {
          var r = $;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch ($) {
          r = $;
        }
        e.call(t.prototype);
      }
      else {
        try {
          throw Error();
        } catch ($) {
          r = $;
        }
        e();
      }
    } catch ($) {
      if ($ && r && typeof $.stack == "string") {
        for (var a = $.stack.split(`
`), c = r.stack.split(`
`), p = a.length - 1, L = c.length - 1; 1 <= p && 0 <= L && a[p] !== c[L]; ) L--;
        for (; 1 <= p && 0 <= L; p--, L--) if (a[p] !== c[L]) {
          if (p !== 1 || L !== 1)
            do
              if (p--, L--, 0 > L || a[p] !== c[L]) {
                var A = `
` + a[p].replace(" at new ", " at ");
                return e.displayName && A.includes("<anonymous>") && (A = A.replace("<anonymous>", e.displayName)), A;
              }
            while (1 <= p && 0 <= L);
          break;
        }
      }
    } finally {
      ee = !1, Error.prepareStackTrace = n;
    }
    return (e = e ? e.displayName || e.name : "") ? M(e) : "";
  }
  function se(e) {
    switch (e.tag) {
      case 5:
        return M(e.type);
      case 16:
        return M("Lazy");
      case 13:
        return M("Suspense");
      case 19:
        return M("SuspenseList");
      case 0:
      case 2:
      case 15:
        return e = me(e.type, !1), e;
      case 11:
        return e = me(e.type.render, !1), e;
      case 1:
        return e = me(e.type, !0), e;
      default:
        return "";
    }
  }
  function Le(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case K:
        return "Fragment";
      case D:
        return "Portal";
      case X:
        return "Profiler";
      case Z:
        return "StrictMode";
      case W:
        return "Suspense";
      case J:
        return "SuspenseList";
    }
    if (typeof e == "object") switch (e.$$typeof) {
      case fe:
        return (e.displayName || "Context") + ".Consumer";
      case he:
        return (e._context.displayName || "Context") + ".Provider";
      case te:
        var t = e.render;
        return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
      case re:
        return t = e.displayName || null, t !== null ? t : Le(e.type) || "Memo";
      case ne:
        t = e._payload, e = e._init;
        try {
          return Le(e(t));
        } catch {
        }
    }
    return null;
  }
  function Se(e) {
    var t = e.type;
    switch (e.tag) {
      case 24:
        return "Cache";
      case 9:
        return (t.displayName || "Context") + ".Consumer";
      case 10:
        return (t._context.displayName || "Context") + ".Provider";
      case 18:
        return "DehydratedFragment";
      case 11:
        return e = t.render, e = e.displayName || e.name || "", t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef");
      case 7:
        return "Fragment";
      case 5:
        return t;
      case 4:
        return "Portal";
      case 3:
        return "Root";
      case 6:
        return "Text";
      case 16:
        return Le(t);
      case 8:
        return t === Z ? "StrictMode" : "Mode";
      case 22:
        return "Offscreen";
      case 12:
        return "Profiler";
      case 21:
        return "Scope";
      case 13:
        return "Suspense";
      case 19:
        return "SuspenseList";
      case 25:
        return "TracingMarker";
      case 1:
      case 0:
      case 17:
      case 2:
      case 14:
      case 15:
        if (typeof t == "function") return t.displayName || t.name || null;
        if (typeof t == "string") return t;
    }
    return null;
  }
  function ce(e) {
    switch (typeof e) {
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function xe(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function Ee(e) {
    var t = xe(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
    if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
      var a = n.get, c = n.set;
      return Object.defineProperty(e, t, { configurable: !0, get: function() {
        return a.call(this);
      }, set: function(p) {
        r = "" + p, c.call(this, p);
      } }), Object.defineProperty(e, t, { enumerable: n.enumerable }), { getValue: function() {
        return r;
      }, setValue: function(p) {
        r = "" + p;
      }, stopTracking: function() {
        e._valueTracker = null, delete e[t];
      } };
    }
  }
  function be(e) {
    e._valueTracker || (e._valueTracker = Ee(e));
  }
  function Ge(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), r = "";
    return e && (r = xe(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1;
  }
  function V(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function ue(e, t) {
    var n = t.checked;
    return _({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
  }
  function pe(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
    n = ce(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function Be(e, t) {
    t = t.checked, t != null && U(e, "checked", t, !1);
  }
  function Ue(e, t) {
    Be(e, t);
    var n = ce(t.value), r = t.type;
    if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (r === "submit" || r === "reset") {
      e.removeAttribute("value");
      return;
    }
    t.hasOwnProperty("value") ? ke(e, t.type, n) : t.hasOwnProperty("defaultValue") && ke(e, t.type, ce(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
  }
  function Ie(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
      var r = t.type;
      if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
      t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
    }
    n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
  }
  function ke(e, t, n) {
    (t !== "number" || V(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
  }
  var ze = Array.isArray;
  function Re(e, t, n, r) {
    if (e = e.options, t) {
      t = {};
      for (var a = 0; a < n.length; a++) t["$" + n[a]] = !0;
      for (n = 0; n < e.length; n++) a = t.hasOwnProperty("$" + e[n].value), e[n].selected !== a && (e[n].selected = a), a && r && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + ce(n), t = null, a = 0; a < e.length; a++) {
        if (e[a].value === n) {
          e[a].selected = !0, r && (e[a].defaultSelected = !0);
          return;
        }
        t !== null || e[a].disabled || (t = e[a]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Ke(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(l(91));
    return _({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
  }
  function $e(e, t) {
    var n = t.value;
    if (n == null) {
      if (n = t.children, t = t.defaultValue, n != null) {
        if (t != null) throw Error(l(92));
        if (ze(n)) {
          if (1 < n.length) throw Error(l(93));
          n = n[0];
        }
        t = n;
      }
      t == null && (t = ""), n = t;
    }
    e._wrapperState = { initialValue: ce(n) };
  }
  function Xe(e, t) {
    var n = ce(t.value), r = ce(t.defaultValue);
    n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
  }
  function On(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
  }
  function hn(e) {
    switch (e) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function Yt(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? hn(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
  }
  var fr, Vr = (function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, a) {
      MSApp.execUnsafeLocalFunction(function() {
        return e(t, n, r, a);
      });
    } : e;
  })(function(e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
    else {
      for (fr = fr || document.createElement("div"), fr.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = fr.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
      for (; t.firstChild; ) e.appendChild(t.firstChild);
    }
  });
  function In(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var An = {
    animationIterationCount: !0,
    aspectRatio: !0,
    borderImageOutset: !0,
    borderImageSlice: !0,
    borderImageWidth: !0,
    boxFlex: !0,
    boxFlexGroup: !0,
    boxOrdinalGroup: !0,
    columnCount: !0,
    columns: !0,
    flex: !0,
    flexGrow: !0,
    flexPositive: !0,
    flexShrink: !0,
    flexNegative: !0,
    flexOrder: !0,
    gridArea: !0,
    gridRow: !0,
    gridRowEnd: !0,
    gridRowSpan: !0,
    gridRowStart: !0,
    gridColumn: !0,
    gridColumnEnd: !0,
    gridColumnSpan: !0,
    gridColumnStart: !0,
    fontWeight: !0,
    lineClamp: !0,
    lineHeight: !0,
    opacity: !0,
    order: !0,
    orphans: !0,
    tabSize: !0,
    widows: !0,
    zIndex: !0,
    zoom: !0,
    fillOpacity: !0,
    floodOpacity: !0,
    stopOpacity: !0,
    strokeDasharray: !0,
    strokeDashoffset: !0,
    strokeMiterlimit: !0,
    strokeOpacity: !0,
    strokeWidth: !0
  }, wi = ["Webkit", "ms", "Moz", "O"];
  Object.keys(An).forEach(function(e) {
    wi.forEach(function(t) {
      t = t + e.charAt(0).toUpperCase() + e.substring(1), An[t] = An[e];
    });
  });
  function mr(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || An.hasOwnProperty(e) && An[e] ? ("" + t).trim() : t + "px";
  }
  function Mt(e, t) {
    e = e.style;
    for (var n in t) if (t.hasOwnProperty(n)) {
      var r = n.indexOf("--") === 0, a = mr(n, t[n], r);
      n === "float" && (n = "cssFloat"), r ? e.setProperty(n, a) : e[n] = a;
    }
  }
  var $t = _({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function _t(e, t) {
    if (t) {
      if ($t[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(l(137, e));
      if (t.dangerouslySetInnerHTML != null) {
        if (t.children != null) throw Error(l(60));
        if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(l(61));
      }
      if (t.style != null && typeof t.style != "object") throw Error(l(62));
    }
  }
  function qn(e, t) {
    if (e.indexOf("-") === -1) return typeof t.is == "string";
    switch (e) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var Bn = null;
  function pr(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Ut = null, Sn = null, zn = null;
  function ae(e) {
    if (e = sa(e)) {
      if (typeof Ut != "function") throw Error(l(280));
      var t = e.stateNode;
      t && (t = Va(t), Ut(e.stateNode, e.type, t));
    }
  }
  function Ce(e) {
    Sn ? zn ? zn.push(e) : zn = [e] : Sn = e;
  }
  function ge() {
    if (Sn) {
      var e = Sn, t = zn;
      if (zn = Sn = null, ae(e), t) for (e = 0; e < t.length; e++) ae(t[e]);
    }
  }
  function Je(e, t) {
    return e(t);
  }
  function vt() {
  }
  var at = !1;
  function et(e, t, n) {
    if (at) return e(t, n);
    at = !0;
    try {
      return Je(e, t, n);
    } finally {
      at = !1, (Sn !== null || zn !== null) && (vt(), ge());
    }
  }
  function qe(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var r = Va(n);
    if (r === null) return null;
    n = r[t];
    e: switch (t) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (r = !r.disabled) || (e = e.type, r = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !r;
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (n && typeof n != "function") throw Error(l(231, t, typeof n));
    return n;
  }
  var ct = !1;
  if (y) try {
    var Wn = {};
    Object.defineProperty(Wn, "passive", { get: function() {
      ct = !0;
    } }), window.addEventListener("test", Wn, Wn), window.removeEventListener("test", Wn, Wn);
  } catch {
    ct = !1;
  }
  function qi(e, t, n, r, a, c, p, L, A) {
    var $ = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, $);
    } catch (oe) {
      this.onError(oe);
    }
  }
  var qt = !1, gr = null, Yr = !1, Gn = null, Vo = { onError: function(e) {
    qt = !0, gr = e;
  } };
  function Wi(e, t, n, r, a, c, p, L, A) {
    qt = !1, gr = null, qi.apply(Vo, arguments);
  }
  function rn(e, t, n, r, a, c, p, L, A) {
    if (Wi.apply(this, arguments), qt) {
      if (qt) {
        var $ = gr;
        qt = !1, gr = null;
      } else throw Error(l(198));
      Yr || (Yr = !0, Gn = $);
    }
  }
  function Wt(e) {
    var t = e, n = e;
    if (e.alternate) for (; t.return; ) t = t.return;
    else {
      e = t;
      do
        t = e, (t.flags & 4098) !== 0 && (n = t.return), e = t.return;
      while (e);
    }
    return t.tag === 3 ? n : null;
  }
  function Ma(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function Na(e) {
    if (Wt(e) !== e) throw Error(l(188));
  }
  function Yo(e) {
    var t = e.alternate;
    if (!t) {
      if (t = Wt(e), t === null) throw Error(l(188));
      return t !== e ? null : e;
    }
    for (var n = e, r = t; ; ) {
      var a = n.return;
      if (a === null) break;
      var c = a.alternate;
      if (c === null) {
        if (r = a.return, r !== null) {
          n = r;
          continue;
        }
        break;
      }
      if (a.child === c.child) {
        for (c = a.child; c; ) {
          if (c === n) return Na(a), e;
          if (c === r) return Na(a), t;
          c = c.sibling;
        }
        throw Error(l(188));
      }
      if (n.return !== r.return) n = a, r = c;
      else {
        for (var p = !1, L = a.child; L; ) {
          if (L === n) {
            p = !0, n = a, r = c;
            break;
          }
          if (L === r) {
            p = !0, r = a, n = c;
            break;
          }
          L = L.sibling;
        }
        if (!p) {
          for (L = c.child; L; ) {
            if (L === n) {
              p = !0, n = c, r = a;
              break;
            }
            if (L === r) {
              p = !0, r = c, n = a;
              break;
            }
            L = L.sibling;
          }
          if (!p) throw Error(l(189));
        }
      }
      if (n.alternate !== r) throw Error(l(190));
    }
    if (n.tag !== 3) throw Error(l(188));
    return n.stateNode.current === n ? e : t;
  }
  function xa(e) {
    return e = Yo(e), e !== null ? an(e) : null;
  }
  function an(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = an(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var yr = o.unstable_scheduleCallback, vr = o.unstable_cancelCallback, Jn = o.unstable_shouldYield, $o = o.unstable_requestPaint, ut = o.unstable_now, qo = o.unstable_getCurrentPriorityLevel, $r = o.unstable_ImmediatePriority, qr = o.unstable_UserBlockingPriority, Wr = o.unstable_NormalPriority, Pa = o.unstable_LowPriority, Ra = o.unstable_IdlePriority, Gr = null, Ot = null;
  function Oa(e) {
    if (Ot && typeof Ot.onCommitFiberRoot == "function") try {
      Ot.onCommitFiberRoot(Gr, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var on = Math.clz32 ? Math.clz32 : Jr, wr = Math.log, Ia = Math.LN2;
  function Jr(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (wr(e) / Ia | 0) | 0;
  }
  var Dn = 64, Qr = 4194304;
  function kr(e) {
    switch (e & -e) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e & 4194240;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return e & 130023424;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 1073741824;
      default:
        return e;
    }
  }
  function br(e, t) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var r = 0, a = e.suspendedLanes, c = e.pingedLanes, p = n & 268435455;
    if (p !== 0) {
      var L = p & ~a;
      L !== 0 ? r = kr(L) : (c &= p, c !== 0 && (r = kr(c)));
    } else p = n & ~a, p !== 0 ? r = kr(p) : c !== 0 && (r = kr(c));
    if (r === 0) return 0;
    if (t !== 0 && t !== r && (t & a) === 0 && (a = r & -r, c = t & -t, a >= c || a === 16 && (c & 4194240) !== 0)) return t;
    if ((r & 4) !== 0 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) n = 31 - on(t), a = 1 << n, r |= e[n], t &= ~a;
    return r;
  }
  function Qn(e, t) {
    switch (e) {
      case 1:
      case 2:
      case 4:
        return t + 250;
      case 8:
      case 16:
      case 32:
      case 64:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return -1;
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function Aa(e, t) {
    for (var n = e.suspendedLanes, r = e.pingedLanes, a = e.expirationTimes, c = e.pendingLanes; 0 < c; ) {
      var p = 31 - on(c), L = 1 << p, A = a[p];
      A === -1 ? ((L & n) === 0 || (L & r) !== 0) && (a[p] = Qn(L, t)) : A <= t && (e.expiredLanes |= L), c &= ~L;
    }
  }
  function Xr(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function Zr() {
    var e = Dn;
    return Dn <<= 1, (Dn & 4194240) === 0 && (Dn = 64), e;
  }
  function Gi(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function Fn(e, t, n) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - on(t), e[t] = n;
  }
  function Wo(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var r = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
      var a = 31 - on(n), c = 1 << a;
      t[a] = 0, r[a] = -1, e[a] = -1, n &= ~c;
    }
  }
  function Xn(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var r = 31 - on(n), a = 1 << r;
      a & t | e[r] & t && (e[r] |= t), n &= ~a;
    }
  }
  var tt = 0;
  function Ba(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var Nt, ei, ti, Sr, ki, bi = !1, Si = [], En = null, fn = null, It = null, Er = /* @__PURE__ */ new Map(), Gt = /* @__PURE__ */ new Map(), Jt = [], mn = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function At(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        En = null;
        break;
      case "dragenter":
      case "dragleave":
        fn = null;
        break;
      case "mouseover":
      case "mouseout":
        It = null;
        break;
      case "pointerover":
      case "pointerout":
        Er.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Gt.delete(t.pointerId);
    }
  }
  function ni(e, t, n, r, a, c) {
    return e === null || e.nativeEvent !== c ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: c, targetContainers: [a] }, t !== null && (t = sa(t), t !== null && ei(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, a !== null && t.indexOf(a) === -1 && t.push(a), e);
  }
  function Go(e, t, n, r, a) {
    switch (t) {
      case "focusin":
        return En = ni(En, e, t, n, r, a), !0;
      case "dragenter":
        return fn = ni(fn, e, t, n, r, a), !0;
      case "mouseover":
        return It = ni(It, e, t, n, r, a), !0;
      case "pointerover":
        var c = a.pointerId;
        return Er.set(c, ni(Er.get(c) || null, e, t, n, r, a)), !0;
      case "gotpointercapture":
        return c = a.pointerId, Gt.set(c, ni(Gt.get(c) || null, e, t, n, r, a)), !0;
    }
    return !1;
  }
  function Zn(e) {
    var t = ai(e.target);
    if (t !== null) {
      var n = Wt(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = Ma(n), t !== null) {
            e.blockedOn = t, ki(e.priority, function() {
              ti(n);
            });
            return;
          }
        } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function pn(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = Qi(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var r = new n.constructor(n.type, n);
        Bn = r, n.target.dispatchEvent(r), Bn = null;
      } else return t = sa(n), t !== null && ei(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function jn(e, t, n) {
    pn(e) && n.delete(t);
  }
  function Ji() {
    bi = !1, En !== null && pn(En) && (En = null), fn !== null && pn(fn) && (fn = null), It !== null && pn(It) && (It = null), Er.forEach(jn), Gt.forEach(jn);
  }
  function _n(e, t) {
    e.blockedOn === t && (e.blockedOn = null, bi || (bi = !0, o.unstable_scheduleCallback(o.unstable_NormalPriority, Ji)));
  }
  function Tr(e) {
    function t(a) {
      return _n(a, e);
    }
    if (0 < Si.length) {
      _n(Si[0], e);
      for (var n = 1; n < Si.length; n++) {
        var r = Si[n];
        r.blockedOn === e && (r.blockedOn = null);
      }
    }
    for (En !== null && _n(En, e), fn !== null && _n(fn, e), It !== null && _n(It, e), Er.forEach(t), Gt.forEach(t), n = 0; n < Jt.length; n++) r = Jt[n], r.blockedOn === e && (r.blockedOn = null);
    for (; 0 < Jt.length && (n = Jt[0], n.blockedOn === null); ) Zn(n), n.blockedOn === null && Jt.shift();
  }
  var er = P.ReactCurrentBatchConfig, tr = !0;
  function Jo(e, t, n, r) {
    var a = tt, c = er.transition;
    er.transition = null;
    try {
      tt = 1, Ei(e, t, n, r);
    } finally {
      tt = a, er.transition = c;
    }
  }
  function nr(e, t, n, r) {
    var a = tt, c = er.transition;
    er.transition = null;
    try {
      tt = 4, Ei(e, t, n, r);
    } finally {
      tt = a, er.transition = c;
    }
  }
  function Ei(e, t, n, r) {
    if (tr) {
      var a = Qi(e, t, n, r);
      if (a === null) ul(e, t, r, ri, n), At(e, r);
      else if (Go(a, e, t, n, r)) r.stopPropagation();
      else if (At(e, r), t & 4 && -1 < mn.indexOf(e)) {
        for (; a !== null; ) {
          var c = sa(a);
          if (c !== null && Nt(c), c = Qi(e, t, n, r), c === null && ul(e, t, r, ri, n), c === a) break;
          a = c;
        }
        a !== null && r.stopPropagation();
      } else ul(e, t, r, null, n);
    }
  }
  var ri = null;
  function Qi(e, t, n, r) {
    if (ri = null, e = pr(r), e = ai(e), e !== null) if (t = Wt(e), t === null) e = null;
    else if (n = t.tag, n === 13) {
      if (e = Ma(t), e !== null) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return ri = e, null;
  }
  function Xi(e) {
    switch (e) {
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "resize":
      case "seeked":
      case "submit":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 1;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "scroll":
      case "toggle":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 4;
      case "message":
        switch (qo()) {
          case $r:
            return 1;
          case qr:
            return 4;
          case Wr:
          case Pa:
            return 16;
          case Ra:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var Tn = null, Ti = null, f = null;
  function I() {
    if (f) return f;
    var e, t = Ti, n = t.length, r, a = "value" in Tn ? Tn.value : Tn.textContent, c = a.length;
    for (e = 0; e < n && t[e] === a[e]; e++) ;
    var p = n - e;
    for (r = 1; r <= p && t[n - r] === a[c - r]; r++) ;
    return f = a.slice(e, 1 < r ? 1 - r : void 0);
  }
  function G(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Q() {
    return !0;
  }
  function Pe() {
    return !1;
  }
  function we(e) {
    function t(n, r, a, c, p) {
      this._reactName = n, this._targetInst = a, this.type = r, this.nativeEvent = c, this.target = p, this.currentTarget = null;
      for (var L in e) e.hasOwnProperty(L) && (n = e[L], this[L] = n ? n(c) : c[L]);
      return this.isDefaultPrevented = (c.defaultPrevented != null ? c.defaultPrevented : c.returnValue === !1) ? Q : Pe, this.isPropagationStopped = Pe, this;
    }
    return _(t.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var n = this.nativeEvent;
      n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = Q);
    }, stopPropagation: function() {
      var n = this.nativeEvent;
      n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = Q);
    }, persist: function() {
    }, isPersistent: Q }), t;
  }
  var ye = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, Bt = we(ye), gt = _({}, ye, { view: 0, detail: 0 }), Cr = we(gt), ln, Lr, wt, ii = _({}, gt, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Zo, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== wt && (wt && e.type === "mousemove" ? (ln = e.screenX - wt.screenX, Lr = e.screenY - wt.screenY) : Lr = ln = 0, wt = e), ln);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : Lr;
  } }), za = we(ii), Qo = _({}, ii, { dataTransfer: 0 }), Wd = we(Qo), Gd = _({}, gt, { relatedTarget: 0 }), Xo = we(Gd), Jd = _({}, ye, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Qd = we(Jd), Xd = _({}, ye, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), Zd = we(Xd), eh = _({}, ye, { data: 0 }), _s = we(eh), th = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  }, nh = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  }, rh = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function ih(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = rh[e]) ? !!t[e] : !1;
  }
  function Zo() {
    return ih;
  }
  var ah = _({}, gt, { key: function(e) {
    if (e.key) {
      var t = th[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = G(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? nh[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Zo, charCode: function(e) {
    return e.type === "keypress" ? G(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? G(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), oh = we(ah), lh = _({}, ii, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Us = we(lh), sh = _({}, gt, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Zo }), ch = we(sh), uh = _({}, ye, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), dh = we(uh), hh = _({}, ii, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), fh = we(hh), mh = [9, 13, 27, 32], el = y && "CompositionEvent" in window, Zi = null;
  y && "documentMode" in document && (Zi = document.documentMode);
  var ph = y && "TextEvent" in window && !Zi, Ks = y && (!el || Zi && 8 < Zi && 11 >= Zi), Hs = " ", Vs = !1;
  function Ys(e, t) {
    switch (e) {
      case "keyup":
        return mh.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function $s(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Ci = !1;
  function gh(e, t) {
    switch (e) {
      case "compositionend":
        return $s(t);
      case "keypress":
        return t.which !== 32 ? null : (Vs = !0, Hs);
      case "textInput":
        return e = t.data, e === Hs && Vs ? null : e;
      default:
        return null;
    }
  }
  function yh(e, t) {
    if (Ci) return e === "compositionend" || !el && Ys(e, t) ? (e = I(), f = Ti = Tn = null, Ci = !1, e) : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
          if (t.char && 1 < t.char.length) return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return Ks && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var vh = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function qs(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!vh[e.type] : t === "textarea";
  }
  function Ws(e, t, n, r) {
    Ce(r), t = Ua(t, "onChange"), 0 < t.length && (n = new Bt("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
  }
  var ea = null, ta = null;
  function wh(e) {
    hc(e, 0);
  }
  function Da(e) {
    var t = Pi(e);
    if (Ge(t)) return e;
  }
  function kh(e, t) {
    if (e === "change") return t;
  }
  var Gs = !1;
  if (y) {
    var tl;
    if (y) {
      var nl = "oninput" in document;
      if (!nl) {
        var Js = document.createElement("div");
        Js.setAttribute("oninput", "return;"), nl = typeof Js.oninput == "function";
      }
      tl = nl;
    } else tl = !1;
    Gs = tl && (!document.documentMode || 9 < document.documentMode);
  }
  function Qs() {
    ea && (ea.detachEvent("onpropertychange", Xs), ta = ea = null);
  }
  function Xs(e) {
    if (e.propertyName === "value" && Da(ta)) {
      var t = [];
      Ws(t, ta, e, pr(e)), et(wh, t);
    }
  }
  function bh(e, t, n) {
    e === "focusin" ? (Qs(), ea = t, ta = n, ea.attachEvent("onpropertychange", Xs)) : e === "focusout" && Qs();
  }
  function Sh(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return Da(ta);
  }
  function Eh(e, t) {
    if (e === "click") return Da(t);
  }
  function Th(e, t) {
    if (e === "input" || e === "change") return Da(t);
  }
  function Ch(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var Cn = typeof Object.is == "function" ? Object.is : Ch;
  function na(e, t) {
    if (Cn(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var n = Object.keys(e), r = Object.keys(t);
    if (n.length !== r.length) return !1;
    for (r = 0; r < n.length; r++) {
      var a = n[r];
      if (!m.call(t, a) || !Cn(e[a], t[a])) return !1;
    }
    return !0;
  }
  function Zs(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function ec(e, t) {
    var n = Zs(e);
    e = 0;
    for (var r; n; ) {
      if (n.nodeType === 3) {
        if (r = e + n.textContent.length, e <= t && r >= t) return { node: n, offset: t - e };
        e = r;
      }
      e: {
        for (; n; ) {
          if (n.nextSibling) {
            n = n.nextSibling;
            break e;
          }
          n = n.parentNode;
        }
        n = void 0;
      }
      n = Zs(n);
    }
  }
  function tc(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? tc(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function nc() {
    for (var e = window, t = V(); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = V(e.document);
    }
    return t;
  }
  function rl(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  function Lh(e) {
    var t = nc(), n = e.focusedElem, r = e.selectionRange;
    if (t !== n && n && n.ownerDocument && tc(n.ownerDocument.documentElement, n)) {
      if (r !== null && rl(n)) {
        if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
        else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var a = n.textContent.length, c = Math.min(r.start, a);
          r = r.end === void 0 ? c : Math.min(r.end, a), !e.extend && c > r && (a = r, r = c, c = a), a = ec(n, c);
          var p = ec(
            n,
            r
          );
          a && p && (e.rangeCount !== 1 || e.anchorNode !== a.node || e.anchorOffset !== a.offset || e.focusNode !== p.node || e.focusOffset !== p.offset) && (t = t.createRange(), t.setStart(a.node, a.offset), e.removeAllRanges(), c > r ? (e.addRange(t), e.extend(p.node, p.offset)) : (t.setEnd(p.node, p.offset), e.addRange(t)));
        }
      }
      for (t = [], e = n; e = e.parentNode; ) e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
      for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
    }
  }
  var Mh = y && "documentMode" in document && 11 >= document.documentMode, Li = null, il = null, ra = null, al = !1;
  function rc(e, t, n) {
    var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    al || Li == null || Li !== V(r) || (r = Li, "selectionStart" in r && rl(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), ra && na(ra, r) || (ra = r, r = Ua(il, "onSelect"), 0 < r.length && (t = new Bt("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = Li)));
  }
  function Fa(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var Mi = { animationend: Fa("Animation", "AnimationEnd"), animationiteration: Fa("Animation", "AnimationIteration"), animationstart: Fa("Animation", "AnimationStart"), transitionend: Fa("Transition", "TransitionEnd") }, ol = {}, ic = {};
  y && (ic = document.createElement("div").style, "AnimationEvent" in window || (delete Mi.animationend.animation, delete Mi.animationiteration.animation, delete Mi.animationstart.animation), "TransitionEvent" in window || delete Mi.transitionend.transition);
  function ja(e) {
    if (ol[e]) return ol[e];
    if (!Mi[e]) return e;
    var t = Mi[e], n;
    for (n in t) if (t.hasOwnProperty(n) && n in ic) return ol[e] = t[n];
    return e;
  }
  var ac = ja("animationend"), oc = ja("animationiteration"), lc = ja("animationstart"), sc = ja("transitionend"), cc = /* @__PURE__ */ new Map(), uc = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function Mr(e, t) {
    cc.set(e, t), d(t, [e]);
  }
  for (var ll = 0; ll < uc.length; ll++) {
    var sl = uc[ll], Nh = sl.toLowerCase(), xh = sl[0].toUpperCase() + sl.slice(1);
    Mr(Nh, "on" + xh);
  }
  Mr(ac, "onAnimationEnd"), Mr(oc, "onAnimationIteration"), Mr(lc, "onAnimationStart"), Mr("dblclick", "onDoubleClick"), Mr("focusin", "onFocus"), Mr("focusout", "onBlur"), Mr(sc, "onTransitionEnd"), g("onMouseEnter", ["mouseout", "mouseover"]), g("onMouseLeave", ["mouseout", "mouseover"]), g("onPointerEnter", ["pointerout", "pointerover"]), g("onPointerLeave", ["pointerout", "pointerover"]), d("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), d("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), d("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), d("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), d("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), d("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var ia = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Ph = new Set("cancel close invalid load scroll toggle".split(" ").concat(ia));
  function dc(e, t, n) {
    var r = e.type || "unknown-event";
    e.currentTarget = n, rn(r, t, void 0, e), e.currentTarget = null;
  }
  function hc(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var r = e[n], a = r.event;
      r = r.listeners;
      e: {
        var c = void 0;
        if (t) for (var p = r.length - 1; 0 <= p; p--) {
          var L = r[p], A = L.instance, $ = L.currentTarget;
          if (L = L.listener, A !== c && a.isPropagationStopped()) break e;
          dc(a, L, $), c = A;
        }
        else for (p = 0; p < r.length; p++) {
          if (L = r[p], A = L.instance, $ = L.currentTarget, L = L.listener, A !== c && a.isPropagationStopped()) break e;
          dc(a, L, $), c = A;
        }
      }
    }
    if (Yr) throw e = Gn, Yr = !1, Gn = null, e;
  }
  function ot(e, t) {
    var n = t[gl];
    n === void 0 && (n = t[gl] = /* @__PURE__ */ new Set());
    var r = e + "__bubble";
    n.has(r) || (fc(t, e, 2, !1), n.add(r));
  }
  function cl(e, t, n) {
    var r = 0;
    t && (r |= 4), fc(n, e, r, t);
  }
  var _a = "_reactListening" + Math.random().toString(36).slice(2);
  function aa(e) {
    if (!e[_a]) {
      e[_a] = !0, s.forEach(function(n) {
        n !== "selectionchange" && (Ph.has(n) || cl(n, !1, e), cl(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[_a] || (t[_a] = !0, cl("selectionchange", !1, t));
    }
  }
  function fc(e, t, n, r) {
    switch (Xi(t)) {
      case 1:
        var a = Jo;
        break;
      case 4:
        a = nr;
        break;
      default:
        a = Ei;
    }
    n = a.bind(null, t, n, e), a = void 0, !ct || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (a = !0), r ? a !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: a }) : e.addEventListener(t, n, !0) : a !== void 0 ? e.addEventListener(t, n, { passive: a }) : e.addEventListener(t, n, !1);
  }
  function ul(e, t, n, r, a) {
    var c = r;
    if ((t & 1) === 0 && (t & 2) === 0 && r !== null) e: for (; ; ) {
      if (r === null) return;
      var p = r.tag;
      if (p === 3 || p === 4) {
        var L = r.stateNode.containerInfo;
        if (L === a || L.nodeType === 8 && L.parentNode === a) break;
        if (p === 4) for (p = r.return; p !== null; ) {
          var A = p.tag;
          if ((A === 3 || A === 4) && (A = p.stateNode.containerInfo, A === a || A.nodeType === 8 && A.parentNode === a)) return;
          p = p.return;
        }
        for (; L !== null; ) {
          if (p = ai(L), p === null) return;
          if (A = p.tag, A === 5 || A === 6) {
            r = c = p;
            continue e;
          }
          L = L.parentNode;
        }
      }
      r = r.return;
    }
    et(function() {
      var $ = c, oe = pr(n), le = [];
      e: {
        var ie = cc.get(e);
        if (ie !== void 0) {
          var Te = Bt, Ne = e;
          switch (e) {
            case "keypress":
              if (G(n) === 0) break e;
            case "keydown":
            case "keyup":
              Te = oh;
              break;
            case "focusin":
              Ne = "focus", Te = Xo;
              break;
            case "focusout":
              Ne = "blur", Te = Xo;
              break;
            case "beforeblur":
            case "afterblur":
              Te = Xo;
              break;
            case "click":
              if (n.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              Te = za;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              Te = Wd;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              Te = ch;
              break;
            case ac:
            case oc:
            case lc:
              Te = Qd;
              break;
            case sc:
              Te = dh;
              break;
            case "scroll":
              Te = Cr;
              break;
            case "wheel":
              Te = fh;
              break;
            case "copy":
            case "cut":
            case "paste":
              Te = Zd;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              Te = Us;
          }
          var Oe = (t & 4) !== 0, mt = !Oe && e === "scroll", H = Oe ? ie !== null ? ie + "Capture" : null : ie;
          Oe = [];
          for (var z = $, Y; z !== null; ) {
            Y = z;
            var de = Y.stateNode;
            if (Y.tag === 5 && de !== null && (Y = de, H !== null && (de = qe(z, H), de != null && Oe.push(oa(z, de, Y)))), mt) break;
            z = z.return;
          }
          0 < Oe.length && (ie = new Te(ie, Ne, null, n, oe), le.push({ event: ie, listeners: Oe }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (ie = e === "mouseover" || e === "pointerover", Te = e === "mouseout" || e === "pointerout", ie && n !== Bn && (Ne = n.relatedTarget || n.fromElement) && (ai(Ne) || Ne[rr])) break e;
          if ((Te || ie) && (ie = oe.window === oe ? oe : (ie = oe.ownerDocument) ? ie.defaultView || ie.parentWindow : window, Te ? (Ne = n.relatedTarget || n.toElement, Te = $, Ne = Ne ? ai(Ne) : null, Ne !== null && (mt = Wt(Ne), Ne !== mt || Ne.tag !== 5 && Ne.tag !== 6) && (Ne = null)) : (Te = null, Ne = $), Te !== Ne)) {
            if (Oe = za, de = "onMouseLeave", H = "onMouseEnter", z = "mouse", (e === "pointerout" || e === "pointerover") && (Oe = Us, de = "onPointerLeave", H = "onPointerEnter", z = "pointer"), mt = Te == null ? ie : Pi(Te), Y = Ne == null ? ie : Pi(Ne), ie = new Oe(de, z + "leave", Te, n, oe), ie.target = mt, ie.relatedTarget = Y, de = null, ai(oe) === $ && (Oe = new Oe(H, z + "enter", Ne, n, oe), Oe.target = Y, Oe.relatedTarget = mt, de = Oe), mt = de, Te && Ne) t: {
              for (Oe = Te, H = Ne, z = 0, Y = Oe; Y; Y = Ni(Y)) z++;
              for (Y = 0, de = H; de; de = Ni(de)) Y++;
              for (; 0 < z - Y; ) Oe = Ni(Oe), z--;
              for (; 0 < Y - z; ) H = Ni(H), Y--;
              for (; z--; ) {
                if (Oe === H || H !== null && Oe === H.alternate) break t;
                Oe = Ni(Oe), H = Ni(H);
              }
              Oe = null;
            }
            else Oe = null;
            Te !== null && mc(le, ie, Te, Oe, !1), Ne !== null && mt !== null && mc(le, mt, Ne, Oe, !0);
          }
        }
        e: {
          if (ie = $ ? Pi($) : window, Te = ie.nodeName && ie.nodeName.toLowerCase(), Te === "select" || Te === "input" && ie.type === "file") var Ae = kh;
          else if (qs(ie)) if (Gs) Ae = Th;
          else {
            Ae = Sh;
            var Fe = bh;
          }
          else (Te = ie.nodeName) && Te.toLowerCase() === "input" && (ie.type === "checkbox" || ie.type === "radio") && (Ae = Eh);
          if (Ae && (Ae = Ae(e, $))) {
            Ws(le, Ae, n, oe);
            break e;
          }
          Fe && Fe(e, ie, $), e === "focusout" && (Fe = ie._wrapperState) && Fe.controlled && ie.type === "number" && ke(ie, "number", ie.value);
        }
        switch (Fe = $ ? Pi($) : window, e) {
          case "focusin":
            (qs(Fe) || Fe.contentEditable === "true") && (Li = Fe, il = $, ra = null);
            break;
          case "focusout":
            ra = il = Li = null;
            break;
          case "mousedown":
            al = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            al = !1, rc(le, n, oe);
            break;
          case "selectionchange":
            if (Mh) break;
          case "keydown":
          case "keyup":
            rc(le, n, oe);
        }
        var je;
        if (el) e: {
          switch (e) {
            case "compositionstart":
              var _e = "onCompositionStart";
              break e;
            case "compositionend":
              _e = "onCompositionEnd";
              break e;
            case "compositionupdate":
              _e = "onCompositionUpdate";
              break e;
          }
          _e = void 0;
        }
        else Ci ? Ys(e, n) && (_e = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (_e = "onCompositionStart");
        _e && (Ks && n.locale !== "ko" && (Ci || _e !== "onCompositionStart" ? _e === "onCompositionEnd" && Ci && (je = I()) : (Tn = oe, Ti = "value" in Tn ? Tn.value : Tn.textContent, Ci = !0)), Fe = Ua($, _e), 0 < Fe.length && (_e = new _s(_e, e, null, n, oe), le.push({ event: _e, listeners: Fe }), je ? _e.data = je : (je = $s(n), je !== null && (_e.data = je)))), (je = ph ? gh(e, n) : yh(e, n)) && ($ = Ua($, "onBeforeInput"), 0 < $.length && (oe = new _s("onBeforeInput", "beforeinput", null, n, oe), le.push({ event: oe, listeners: $ }), oe.data = je));
      }
      hc(le, t);
    });
  }
  function oa(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function Ua(e, t) {
    for (var n = t + "Capture", r = []; e !== null; ) {
      var a = e, c = a.stateNode;
      a.tag === 5 && c !== null && (a = c, c = qe(e, n), c != null && r.unshift(oa(e, c, a)), c = qe(e, t), c != null && r.push(oa(e, c, a))), e = e.return;
    }
    return r;
  }
  function Ni(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function mc(e, t, n, r, a) {
    for (var c = t._reactName, p = []; n !== null && n !== r; ) {
      var L = n, A = L.alternate, $ = L.stateNode;
      if (A !== null && A === r) break;
      L.tag === 5 && $ !== null && (L = $, a ? (A = qe(n, c), A != null && p.unshift(oa(n, A, L))) : a || (A = qe(n, c), A != null && p.push(oa(n, A, L)))), n = n.return;
    }
    p.length !== 0 && e.push({ event: t, listeners: p });
  }
  var Rh = /\r\n?/g, Oh = /\u0000|\uFFFD/g;
  function pc(e) {
    return (typeof e == "string" ? e : "" + e).replace(Rh, `
`).replace(Oh, "");
  }
  function Ka(e, t, n) {
    if (t = pc(t), pc(e) !== t && n) throw Error(l(425));
  }
  function Ha() {
  }
  var dl = null, hl = null;
  function fl(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var ml = typeof setTimeout == "function" ? setTimeout : void 0, Ih = typeof clearTimeout == "function" ? clearTimeout : void 0, gc = typeof Promise == "function" ? Promise : void 0, Ah = typeof queueMicrotask == "function" ? queueMicrotask : typeof gc < "u" ? function(e) {
    return gc.resolve(null).then(e).catch(Bh);
  } : ml;
  function Bh(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function pl(e, t) {
    var n = t, r = 0;
    do {
      var a = n.nextSibling;
      if (e.removeChild(n), a && a.nodeType === 8) if (n = a.data, n === "/$") {
        if (r === 0) {
          e.removeChild(a), Tr(t);
          return;
        }
        r--;
      } else n !== "$" && n !== "$?" && n !== "$!" || r++;
      n = a;
    } while (n);
    Tr(t);
  }
  function Nr(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (t = e.data, t === "$" || t === "$!" || t === "$?") break;
        if (t === "/$") return null;
      }
    }
    return e;
  }
  function yc(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var n = e.data;
        if (n === "$" || n === "$!" || n === "$?") {
          if (t === 0) return e;
          t--;
        } else n === "/$" && t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  var xi = Math.random().toString(36).slice(2), Un = "__reactFiber$" + xi, la = "__reactProps$" + xi, rr = "__reactContainer$" + xi, gl = "__reactEvents$" + xi, zh = "__reactListeners$" + xi, Dh = "__reactHandles$" + xi;
  function ai(e) {
    var t = e[Un];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[rr] || n[Un]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = yc(e); e !== null; ) {
          if (n = e[Un]) return n;
          e = yc(e);
        }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function sa(e) {
    return e = e[Un] || e[rr], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
  }
  function Pi(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(l(33));
  }
  function Va(e) {
    return e[la] || null;
  }
  var yl = [], Ri = -1;
  function xr(e) {
    return { current: e };
  }
  function lt(e) {
    0 > Ri || (e.current = yl[Ri], yl[Ri] = null, Ri--);
  }
  function it(e, t) {
    Ri++, yl[Ri] = e.current, e.current = t;
  }
  var Pr = {}, zt = xr(Pr), Qt = xr(!1), oi = Pr;
  function Oi(e, t) {
    var n = e.type.contextTypes;
    if (!n) return Pr;
    var r = e.stateNode;
    if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
    var a = {}, c;
    for (c in n) a[c] = t[c];
    return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = a), a;
  }
  function Xt(e) {
    return e = e.childContextTypes, e != null;
  }
  function Ya() {
    lt(Qt), lt(zt);
  }
  function vc(e, t, n) {
    if (zt.current !== Pr) throw Error(l(168));
    it(zt, t), it(Qt, n);
  }
  function wc(e, t, n) {
    var r = e.stateNode;
    if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
    r = r.getChildContext();
    for (var a in r) if (!(a in t)) throw Error(l(108, Se(e) || "Unknown", a));
    return _({}, n, r);
  }
  function $a(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || Pr, oi = zt.current, it(zt, e), it(Qt, Qt.current), !0;
  }
  function kc(e, t, n) {
    var r = e.stateNode;
    if (!r) throw Error(l(169));
    n ? (e = wc(e, t, oi), r.__reactInternalMemoizedMergedChildContext = e, lt(Qt), lt(zt), it(zt, e)) : lt(Qt), it(Qt, n);
  }
  var ir = null, qa = !1, vl = !1;
  function bc(e) {
    ir === null ? ir = [e] : ir.push(e);
  }
  function Fh(e) {
    qa = !0, bc(e);
  }
  function Rr() {
    if (!vl && ir !== null) {
      vl = !0;
      var e = 0, t = tt;
      try {
        var n = ir;
        for (tt = 1; e < n.length; e++) {
          var r = n[e];
          do
            r = r(!0);
          while (r !== null);
        }
        ir = null, qa = !1;
      } catch (a) {
        throw ir !== null && (ir = ir.slice(e + 1)), yr($r, Rr), a;
      } finally {
        tt = t, vl = !1;
      }
    }
    return null;
  }
  var Ii = [], Ai = 0, Wa = null, Ga = 0, gn = [], yn = 0, li = null, ar = 1, or = "";
  function si(e, t) {
    Ii[Ai++] = Ga, Ii[Ai++] = Wa, Wa = e, Ga = t;
  }
  function Sc(e, t, n) {
    gn[yn++] = ar, gn[yn++] = or, gn[yn++] = li, li = e;
    var r = ar;
    e = or;
    var a = 32 - on(r) - 1;
    r &= ~(1 << a), n += 1;
    var c = 32 - on(t) + a;
    if (30 < c) {
      var p = a - a % 5;
      c = (r & (1 << p) - 1).toString(32), r >>= p, a -= p, ar = 1 << 32 - on(t) + a | n << a | r, or = c + e;
    } else ar = 1 << c | n << a | r, or = e;
  }
  function wl(e) {
    e.return !== null && (si(e, 1), Sc(e, 1, 0));
  }
  function kl(e) {
    for (; e === Wa; ) Wa = Ii[--Ai], Ii[Ai] = null, Ga = Ii[--Ai], Ii[Ai] = null;
    for (; e === li; ) li = gn[--yn], gn[yn] = null, or = gn[--yn], gn[yn] = null, ar = gn[--yn], gn[yn] = null;
  }
  var sn = null, cn = null, st = !1, Ln = null;
  function Ec(e, t) {
    var n = bn(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
  }
  function Tc(e, t) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, sn = e, cn = Nr(t.firstChild), !0) : !1;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, sn = e, cn = null, !0) : !1;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (n = li !== null ? { id: ar, overflow: or } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = bn(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, sn = e, cn = null, !0) : !1;
      default:
        return !1;
    }
  }
  function bl(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function Sl(e) {
    if (st) {
      var t = cn;
      if (t) {
        var n = t;
        if (!Tc(e, t)) {
          if (bl(e)) throw Error(l(418));
          t = Nr(n.nextSibling);
          var r = sn;
          t && Tc(e, t) ? Ec(r, n) : (e.flags = e.flags & -4097 | 2, st = !1, sn = e);
        }
      } else {
        if (bl(e)) throw Error(l(418));
        e.flags = e.flags & -4097 | 2, st = !1, sn = e;
      }
    }
  }
  function Cc(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    sn = e;
  }
  function Ja(e) {
    if (e !== sn) return !1;
    if (!st) return Cc(e), st = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !fl(e.type, e.memoizedProps)), t && (t = cn)) {
      if (bl(e)) throw Lc(), Error(l(418));
      for (; t; ) Ec(e, t), t = Nr(t.nextSibling);
    }
    if (Cc(e), e.tag === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(l(317));
      e: {
        for (e = e.nextSibling, t = 0; e; ) {
          if (e.nodeType === 8) {
            var n = e.data;
            if (n === "/$") {
              if (t === 0) {
                cn = Nr(e.nextSibling);
                break e;
              }
              t--;
            } else n !== "$" && n !== "$!" && n !== "$?" || t++;
          }
          e = e.nextSibling;
        }
        cn = null;
      }
    } else cn = sn ? Nr(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Lc() {
    for (var e = cn; e; ) e = Nr(e.nextSibling);
  }
  function Bi() {
    cn = sn = null, st = !1;
  }
  function El(e) {
    Ln === null ? Ln = [e] : Ln.push(e);
  }
  var jh = P.ReactCurrentBatchConfig;
  function ca(e, t, n) {
    if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
      if (n._owner) {
        if (n = n._owner, n) {
          if (n.tag !== 1) throw Error(l(309));
          var r = n.stateNode;
        }
        if (!r) throw Error(l(147, e));
        var a = r, c = "" + e;
        return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === c ? t.ref : (t = function(p) {
          var L = a.refs;
          p === null ? delete L[c] : L[c] = p;
        }, t._stringRef = c, t);
      }
      if (typeof e != "string") throw Error(l(284));
      if (!n._owner) throw Error(l(290, e));
    }
    return e;
  }
  function Qa(e, t) {
    throw e = Object.prototype.toString.call(t), Error(l(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
  }
  function Mc(e) {
    var t = e._init;
    return t(e._payload);
  }
  function Nc(e) {
    function t(H, z) {
      if (e) {
        var Y = H.deletions;
        Y === null ? (H.deletions = [z], H.flags |= 16) : Y.push(z);
      }
    }
    function n(H, z) {
      if (!e) return null;
      for (; z !== null; ) t(H, z), z = z.sibling;
      return null;
    }
    function r(H, z) {
      for (H = /* @__PURE__ */ new Map(); z !== null; ) z.key !== null ? H.set(z.key, z) : H.set(z.index, z), z = z.sibling;
      return H;
    }
    function a(H, z) {
      return H = jr(H, z), H.index = 0, H.sibling = null, H;
    }
    function c(H, z, Y) {
      return H.index = Y, e ? (Y = H.alternate, Y !== null ? (Y = Y.index, Y < z ? (H.flags |= 2, z) : Y) : (H.flags |= 2, z)) : (H.flags |= 1048576, z);
    }
    function p(H) {
      return e && H.alternate === null && (H.flags |= 2), H;
    }
    function L(H, z, Y, de) {
      return z === null || z.tag !== 6 ? (z = ms(Y, H.mode, de), z.return = H, z) : (z = a(z, Y), z.return = H, z);
    }
    function A(H, z, Y, de) {
      var Ae = Y.type;
      return Ae === K ? oe(H, z, Y.props.children, de, Y.key) : z !== null && (z.elementType === Ae || typeof Ae == "object" && Ae !== null && Ae.$$typeof === ne && Mc(Ae) === z.type) ? (de = a(z, Y.props), de.ref = ca(H, z, Y), de.return = H, de) : (de = So(Y.type, Y.key, Y.props, null, H.mode, de), de.ref = ca(H, z, Y), de.return = H, de);
    }
    function $(H, z, Y, de) {
      return z === null || z.tag !== 4 || z.stateNode.containerInfo !== Y.containerInfo || z.stateNode.implementation !== Y.implementation ? (z = ps(Y, H.mode, de), z.return = H, z) : (z = a(z, Y.children || []), z.return = H, z);
    }
    function oe(H, z, Y, de, Ae) {
      return z === null || z.tag !== 7 ? (z = gi(Y, H.mode, de, Ae), z.return = H, z) : (z = a(z, Y), z.return = H, z);
    }
    function le(H, z, Y) {
      if (typeof z == "string" && z !== "" || typeof z == "number") return z = ms("" + z, H.mode, Y), z.return = H, z;
      if (typeof z == "object" && z !== null) {
        switch (z.$$typeof) {
          case x:
            return Y = So(z.type, z.key, z.props, null, H.mode, Y), Y.ref = ca(H, null, z), Y.return = H, Y;
          case D:
            return z = ps(z, H.mode, Y), z.return = H, z;
          case ne:
            var de = z._init;
            return le(H, de(z._payload), Y);
        }
        if (ze(z) || B(z)) return z = gi(z, H.mode, Y, null), z.return = H, z;
        Qa(H, z);
      }
      return null;
    }
    function ie(H, z, Y, de) {
      var Ae = z !== null ? z.key : null;
      if (typeof Y == "string" && Y !== "" || typeof Y == "number") return Ae !== null ? null : L(H, z, "" + Y, de);
      if (typeof Y == "object" && Y !== null) {
        switch (Y.$$typeof) {
          case x:
            return Y.key === Ae ? A(H, z, Y, de) : null;
          case D:
            return Y.key === Ae ? $(H, z, Y, de) : null;
          case ne:
            return Ae = Y._init, ie(
              H,
              z,
              Ae(Y._payload),
              de
            );
        }
        if (ze(Y) || B(Y)) return Ae !== null ? null : oe(H, z, Y, de, null);
        Qa(H, Y);
      }
      return null;
    }
    function Te(H, z, Y, de, Ae) {
      if (typeof de == "string" && de !== "" || typeof de == "number") return H = H.get(Y) || null, L(z, H, "" + de, Ae);
      if (typeof de == "object" && de !== null) {
        switch (de.$$typeof) {
          case x:
            return H = H.get(de.key === null ? Y : de.key) || null, A(z, H, de, Ae);
          case D:
            return H = H.get(de.key === null ? Y : de.key) || null, $(z, H, de, Ae);
          case ne:
            var Fe = de._init;
            return Te(H, z, Y, Fe(de._payload), Ae);
        }
        if (ze(de) || B(de)) return H = H.get(Y) || null, oe(z, H, de, Ae, null);
        Qa(z, de);
      }
      return null;
    }
    function Ne(H, z, Y, de) {
      for (var Ae = null, Fe = null, je = z, _e = z = 0, Ct = null; je !== null && _e < Y.length; _e++) {
        je.index > _e ? (Ct = je, je = null) : Ct = je.sibling;
        var Ze = ie(H, je, Y[_e], de);
        if (Ze === null) {
          je === null && (je = Ct);
          break;
        }
        e && je && Ze.alternate === null && t(H, je), z = c(Ze, z, _e), Fe === null ? Ae = Ze : Fe.sibling = Ze, Fe = Ze, je = Ct;
      }
      if (_e === Y.length) return n(H, je), st && si(H, _e), Ae;
      if (je === null) {
        for (; _e < Y.length; _e++) je = le(H, Y[_e], de), je !== null && (z = c(je, z, _e), Fe === null ? Ae = je : Fe.sibling = je, Fe = je);
        return st && si(H, _e), Ae;
      }
      for (je = r(H, je); _e < Y.length; _e++) Ct = Te(je, H, _e, Y[_e], de), Ct !== null && (e && Ct.alternate !== null && je.delete(Ct.key === null ? _e : Ct.key), z = c(Ct, z, _e), Fe === null ? Ae = Ct : Fe.sibling = Ct, Fe = Ct);
      return e && je.forEach(function(_r) {
        return t(H, _r);
      }), st && si(H, _e), Ae;
    }
    function Oe(H, z, Y, de) {
      var Ae = B(Y);
      if (typeof Ae != "function") throw Error(l(150));
      if (Y = Ae.call(Y), Y == null) throw Error(l(151));
      for (var Fe = Ae = null, je = z, _e = z = 0, Ct = null, Ze = Y.next(); je !== null && !Ze.done; _e++, Ze = Y.next()) {
        je.index > _e ? (Ct = je, je = null) : Ct = je.sibling;
        var _r = ie(H, je, Ze.value, de);
        if (_r === null) {
          je === null && (je = Ct);
          break;
        }
        e && je && _r.alternate === null && t(H, je), z = c(_r, z, _e), Fe === null ? Ae = _r : Fe.sibling = _r, Fe = _r, je = Ct;
      }
      if (Ze.done) return n(
        H,
        je
      ), st && si(H, _e), Ae;
      if (je === null) {
        for (; !Ze.done; _e++, Ze = Y.next()) Ze = le(H, Ze.value, de), Ze !== null && (z = c(Ze, z, _e), Fe === null ? Ae = Ze : Fe.sibling = Ze, Fe = Ze);
        return st && si(H, _e), Ae;
      }
      for (je = r(H, je); !Ze.done; _e++, Ze = Y.next()) Ze = Te(je, H, _e, Ze.value, de), Ze !== null && (e && Ze.alternate !== null && je.delete(Ze.key === null ? _e : Ze.key), z = c(Ze, z, _e), Fe === null ? Ae = Ze : Fe.sibling = Ze, Fe = Ze);
      return e && je.forEach(function(wf) {
        return t(H, wf);
      }), st && si(H, _e), Ae;
    }
    function mt(H, z, Y, de) {
      if (typeof Y == "object" && Y !== null && Y.type === K && Y.key === null && (Y = Y.props.children), typeof Y == "object" && Y !== null) {
        switch (Y.$$typeof) {
          case x:
            e: {
              for (var Ae = Y.key, Fe = z; Fe !== null; ) {
                if (Fe.key === Ae) {
                  if (Ae = Y.type, Ae === K) {
                    if (Fe.tag === 7) {
                      n(H, Fe.sibling), z = a(Fe, Y.props.children), z.return = H, H = z;
                      break e;
                    }
                  } else if (Fe.elementType === Ae || typeof Ae == "object" && Ae !== null && Ae.$$typeof === ne && Mc(Ae) === Fe.type) {
                    n(H, Fe.sibling), z = a(Fe, Y.props), z.ref = ca(H, Fe, Y), z.return = H, H = z;
                    break e;
                  }
                  n(H, Fe);
                  break;
                } else t(H, Fe);
                Fe = Fe.sibling;
              }
              Y.type === K ? (z = gi(Y.props.children, H.mode, de, Y.key), z.return = H, H = z) : (de = So(Y.type, Y.key, Y.props, null, H.mode, de), de.ref = ca(H, z, Y), de.return = H, H = de);
            }
            return p(H);
          case D:
            e: {
              for (Fe = Y.key; z !== null; ) {
                if (z.key === Fe) if (z.tag === 4 && z.stateNode.containerInfo === Y.containerInfo && z.stateNode.implementation === Y.implementation) {
                  n(H, z.sibling), z = a(z, Y.children || []), z.return = H, H = z;
                  break e;
                } else {
                  n(H, z);
                  break;
                }
                else t(H, z);
                z = z.sibling;
              }
              z = ps(Y, H.mode, de), z.return = H, H = z;
            }
            return p(H);
          case ne:
            return Fe = Y._init, mt(H, z, Fe(Y._payload), de);
        }
        if (ze(Y)) return Ne(H, z, Y, de);
        if (B(Y)) return Oe(H, z, Y, de);
        Qa(H, Y);
      }
      return typeof Y == "string" && Y !== "" || typeof Y == "number" ? (Y = "" + Y, z !== null && z.tag === 6 ? (n(H, z.sibling), z = a(z, Y), z.return = H, H = z) : (n(H, z), z = ms(Y, H.mode, de), z.return = H, H = z), p(H)) : n(H, z);
    }
    return mt;
  }
  var zi = Nc(!0), xc = Nc(!1), Xa = xr(null), Za = null, Di = null, Tl = null;
  function Cl() {
    Tl = Di = Za = null;
  }
  function Ll(e) {
    var t = Xa.current;
    lt(Xa), e._currentValue = t;
  }
  function Ml(e, t, n) {
    for (; e !== null; ) {
      var r = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function Fi(e, t) {
    Za = e, Tl = Di = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (Zt = !0), e.firstContext = null);
  }
  function vn(e) {
    var t = e._currentValue;
    if (Tl !== e) if (e = { context: e, memoizedValue: t, next: null }, Di === null) {
      if (Za === null) throw Error(l(308));
      Di = e, Za.dependencies = { lanes: 0, firstContext: e };
    } else Di = Di.next = e;
    return t;
  }
  var ci = null;
  function Nl(e) {
    ci === null ? ci = [e] : ci.push(e);
  }
  function Pc(e, t, n, r) {
    var a = t.interleaved;
    return a === null ? (n.next = n, Nl(t)) : (n.next = a.next, a.next = n), t.interleaved = n, lr(e, r);
  }
  function lr(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
    return n.tag === 3 ? n.stateNode : null;
  }
  var Or = !1;
  function xl(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function Rc(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function sr(e, t) {
    return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function Ir(e, t, n) {
    var r = e.updateQueue;
    if (r === null) return null;
    if (r = r.shared, (Qe & 2) !== 0) {
      var a = r.pending;
      return a === null ? t.next = t : (t.next = a.next, a.next = t), r.pending = t, lr(e, n);
    }
    return a = r.interleaved, a === null ? (t.next = t, Nl(r)) : (t.next = a.next, a.next = t), r.interleaved = t, lr(e, n);
  }
  function eo(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, Xn(e, n);
    }
  }
  function Oc(e, t) {
    var n = e.updateQueue, r = e.alternate;
    if (r !== null && (r = r.updateQueue, n === r)) {
      var a = null, c = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var p = { eventTime: n.eventTime, lane: n.lane, tag: n.tag, payload: n.payload, callback: n.callback, next: null };
          c === null ? a = c = p : c = c.next = p, n = n.next;
        } while (n !== null);
        c === null ? a = c = t : c = c.next = t;
      } else a = c = t;
      n = { baseState: r.baseState, firstBaseUpdate: a, lastBaseUpdate: c, shared: r.shared, effects: r.effects }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  function to(e, t, n, r) {
    var a = e.updateQueue;
    Or = !1;
    var c = a.firstBaseUpdate, p = a.lastBaseUpdate, L = a.shared.pending;
    if (L !== null) {
      a.shared.pending = null;
      var A = L, $ = A.next;
      A.next = null, p === null ? c = $ : p.next = $, p = A;
      var oe = e.alternate;
      oe !== null && (oe = oe.updateQueue, L = oe.lastBaseUpdate, L !== p && (L === null ? oe.firstBaseUpdate = $ : L.next = $, oe.lastBaseUpdate = A));
    }
    if (c !== null) {
      var le = a.baseState;
      p = 0, oe = $ = A = null, L = c;
      do {
        var ie = L.lane, Te = L.eventTime;
        if ((r & ie) === ie) {
          oe !== null && (oe = oe.next = {
            eventTime: Te,
            lane: 0,
            tag: L.tag,
            payload: L.payload,
            callback: L.callback,
            next: null
          });
          e: {
            var Ne = e, Oe = L;
            switch (ie = t, Te = n, Oe.tag) {
              case 1:
                if (Ne = Oe.payload, typeof Ne == "function") {
                  le = Ne.call(Te, le, ie);
                  break e;
                }
                le = Ne;
                break e;
              case 3:
                Ne.flags = Ne.flags & -65537 | 128;
              case 0:
                if (Ne = Oe.payload, ie = typeof Ne == "function" ? Ne.call(Te, le, ie) : Ne, ie == null) break e;
                le = _({}, le, ie);
                break e;
              case 2:
                Or = !0;
            }
          }
          L.callback !== null && L.lane !== 0 && (e.flags |= 64, ie = a.effects, ie === null ? a.effects = [L] : ie.push(L));
        } else Te = { eventTime: Te, lane: ie, tag: L.tag, payload: L.payload, callback: L.callback, next: null }, oe === null ? ($ = oe = Te, A = le) : oe = oe.next = Te, p |= ie;
        if (L = L.next, L === null) {
          if (L = a.shared.pending, L === null) break;
          ie = L, L = ie.next, ie.next = null, a.lastBaseUpdate = ie, a.shared.pending = null;
        }
      } while (!0);
      if (oe === null && (A = le), a.baseState = A, a.firstBaseUpdate = $, a.lastBaseUpdate = oe, t = a.shared.interleaved, t !== null) {
        a = t;
        do
          p |= a.lane, a = a.next;
        while (a !== t);
      } else c === null && (a.shared.lanes = 0);
      hi |= p, e.lanes = p, e.memoizedState = le;
    }
  }
  function Ic(e, t, n) {
    if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
      var r = e[t], a = r.callback;
      if (a !== null) {
        if (r.callback = null, r = n, typeof a != "function") throw Error(l(191, a));
        a.call(r);
      }
    }
  }
  var ua = {}, Kn = xr(ua), da = xr(ua), ha = xr(ua);
  function ui(e) {
    if (e === ua) throw Error(l(174));
    return e;
  }
  function Pl(e, t) {
    switch (it(ha, t), it(da, e), it(Kn, ua), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : Yt(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = Yt(t, e);
    }
    lt(Kn), it(Kn, t);
  }
  function ji() {
    lt(Kn), lt(da), lt(ha);
  }
  function Ac(e) {
    ui(ha.current);
    var t = ui(Kn.current), n = Yt(t, e.type);
    t !== n && (it(da, e), it(Kn, n));
  }
  function Rl(e) {
    da.current === e && (lt(Kn), lt(da));
  }
  var dt = xr(0);
  function no(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var n = t.memoizedState;
        if (n !== null && (n = n.dehydrated, n === null || n.data === "$?" || n.data === "$!")) return t;
      } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        t.child.return = t, t = t.child;
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
    return null;
  }
  var Ol = [];
  function Il() {
    for (var e = 0; e < Ol.length; e++) Ol[e]._workInProgressVersionPrimary = null;
    Ol.length = 0;
  }
  var ro = P.ReactCurrentDispatcher, Al = P.ReactCurrentBatchConfig, di = 0, ht = null, kt = null, Et = null, io = !1, fa = !1, ma = 0, _h = 0;
  function Dt() {
    throw Error(l(321));
  }
  function Bl(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++) if (!Cn(e[n], t[n])) return !1;
    return !0;
  }
  function zl(e, t, n, r, a, c) {
    if (di = c, ht = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, ro.current = e === null || e.memoizedState === null ? Vh : Yh, e = n(r, a), fa) {
      c = 0;
      do {
        if (fa = !1, ma = 0, 25 <= c) throw Error(l(301));
        c += 1, Et = kt = null, t.updateQueue = null, ro.current = $h, e = n(r, a);
      } while (fa);
    }
    if (ro.current = lo, t = kt !== null && kt.next !== null, di = 0, Et = kt = ht = null, io = !1, t) throw Error(l(300));
    return e;
  }
  function Dl() {
    var e = ma !== 0;
    return ma = 0, e;
  }
  function Hn() {
    var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return Et === null ? ht.memoizedState = Et = e : Et = Et.next = e, Et;
  }
  function wn() {
    if (kt === null) {
      var e = ht.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = kt.next;
    var t = Et === null ? ht.memoizedState : Et.next;
    if (t !== null) Et = t, kt = e;
    else {
      if (e === null) throw Error(l(310));
      kt = e, e = { memoizedState: kt.memoizedState, baseState: kt.baseState, baseQueue: kt.baseQueue, queue: kt.queue, next: null }, Et === null ? ht.memoizedState = Et = e : Et = Et.next = e;
    }
    return Et;
  }
  function pa(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Fl(e) {
    var t = wn(), n = t.queue;
    if (n === null) throw Error(l(311));
    n.lastRenderedReducer = e;
    var r = kt, a = r.baseQueue, c = n.pending;
    if (c !== null) {
      if (a !== null) {
        var p = a.next;
        a.next = c.next, c.next = p;
      }
      r.baseQueue = a = c, n.pending = null;
    }
    if (a !== null) {
      c = a.next, r = r.baseState;
      var L = p = null, A = null, $ = c;
      do {
        var oe = $.lane;
        if ((di & oe) === oe) A !== null && (A = A.next = { lane: 0, action: $.action, hasEagerState: $.hasEagerState, eagerState: $.eagerState, next: null }), r = $.hasEagerState ? $.eagerState : e(r, $.action);
        else {
          var le = {
            lane: oe,
            action: $.action,
            hasEagerState: $.hasEagerState,
            eagerState: $.eagerState,
            next: null
          };
          A === null ? (L = A = le, p = r) : A = A.next = le, ht.lanes |= oe, hi |= oe;
        }
        $ = $.next;
      } while ($ !== null && $ !== c);
      A === null ? p = r : A.next = L, Cn(r, t.memoizedState) || (Zt = !0), t.memoizedState = r, t.baseState = p, t.baseQueue = A, n.lastRenderedState = r;
    }
    if (e = n.interleaved, e !== null) {
      a = e;
      do
        c = a.lane, ht.lanes |= c, hi |= c, a = a.next;
      while (a !== e);
    } else a === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch];
  }
  function jl(e) {
    var t = wn(), n = t.queue;
    if (n === null) throw Error(l(311));
    n.lastRenderedReducer = e;
    var r = n.dispatch, a = n.pending, c = t.memoizedState;
    if (a !== null) {
      n.pending = null;
      var p = a = a.next;
      do
        c = e(c, p.action), p = p.next;
      while (p !== a);
      Cn(c, t.memoizedState) || (Zt = !0), t.memoizedState = c, t.baseQueue === null && (t.baseState = c), n.lastRenderedState = c;
    }
    return [c, r];
  }
  function Bc() {
  }
  function zc(e, t) {
    var n = ht, r = wn(), a = t(), c = !Cn(r.memoizedState, a);
    if (c && (r.memoizedState = a, Zt = !0), r = r.queue, _l(jc.bind(null, n, r, e), [e]), r.getSnapshot !== t || c || Et !== null && Et.memoizedState.tag & 1) {
      if (n.flags |= 2048, ga(9, Fc.bind(null, n, r, a, t), void 0, null), Tt === null) throw Error(l(349));
      (di & 30) !== 0 || Dc(n, t, a);
    }
    return a;
  }
  function Dc(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = ht.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, ht.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function Fc(e, t, n, r) {
    t.value = n, t.getSnapshot = r, _c(t) && Uc(e);
  }
  function jc(e, t, n) {
    return n(function() {
      _c(t) && Uc(e);
    });
  }
  function _c(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !Cn(e, n);
    } catch {
      return !0;
    }
  }
  function Uc(e) {
    var t = lr(e, 1);
    t !== null && Pn(t, e, 1, -1);
  }
  function Kc(e) {
    var t = Hn();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: pa, lastRenderedState: e }, t.queue = e, e = e.dispatch = Hh.bind(null, ht, e), [t.memoizedState, e];
  }
  function ga(e, t, n, r) {
    return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = ht.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, ht.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
  }
  function Hc() {
    return wn().memoizedState;
  }
  function ao(e, t, n, r) {
    var a = Hn();
    ht.flags |= e, a.memoizedState = ga(1 | t, n, void 0, r === void 0 ? null : r);
  }
  function oo(e, t, n, r) {
    var a = wn();
    r = r === void 0 ? null : r;
    var c = void 0;
    if (kt !== null) {
      var p = kt.memoizedState;
      if (c = p.destroy, r !== null && Bl(r, p.deps)) {
        a.memoizedState = ga(t, n, c, r);
        return;
      }
    }
    ht.flags |= e, a.memoizedState = ga(1 | t, n, c, r);
  }
  function Vc(e, t) {
    return ao(8390656, 8, e, t);
  }
  function _l(e, t) {
    return oo(2048, 8, e, t);
  }
  function Yc(e, t) {
    return oo(4, 2, e, t);
  }
  function $c(e, t) {
    return oo(4, 4, e, t);
  }
  function qc(e, t) {
    if (typeof t == "function") return e = e(), t(e), function() {
      t(null);
    };
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function Wc(e, t, n) {
    return n = n != null ? n.concat([e]) : null, oo(4, 4, qc.bind(null, t, e), n);
  }
  function Ul() {
  }
  function Gc(e, t) {
    var n = wn();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && Bl(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
  }
  function Jc(e, t) {
    var n = wn();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && Bl(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
  }
  function Qc(e, t, n) {
    return (di & 21) === 0 ? (e.baseState && (e.baseState = !1, Zt = !0), e.memoizedState = n) : (Cn(n, t) || (n = Zr(), ht.lanes |= n, hi |= n, e.baseState = !0), t);
  }
  function Uh(e, t) {
    var n = tt;
    tt = n !== 0 && 4 > n ? n : 4, e(!0);
    var r = Al.transition;
    Al.transition = {};
    try {
      e(!1), t();
    } finally {
      tt = n, Al.transition = r;
    }
  }
  function Xc() {
    return wn().memoizedState;
  }
  function Kh(e, t, n) {
    var r = Dr(e);
    if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, Zc(e)) eu(t, n);
    else if (n = Pc(e, t, n, r), n !== null) {
      var a = Ht();
      Pn(n, e, r, a), tu(n, t, r);
    }
  }
  function Hh(e, t, n) {
    var r = Dr(e), a = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
    if (Zc(e)) eu(t, a);
    else {
      var c = e.alternate;
      if (e.lanes === 0 && (c === null || c.lanes === 0) && (c = t.lastRenderedReducer, c !== null)) try {
        var p = t.lastRenderedState, L = c(p, n);
        if (a.hasEagerState = !0, a.eagerState = L, Cn(L, p)) {
          var A = t.interleaved;
          A === null ? (a.next = a, Nl(t)) : (a.next = A.next, A.next = a), t.interleaved = a;
          return;
        }
      } catch {
      }
      n = Pc(e, t, a, r), n !== null && (a = Ht(), Pn(n, e, r, a), tu(n, t, r));
    }
  }
  function Zc(e) {
    var t = e.alternate;
    return e === ht || t !== null && t === ht;
  }
  function eu(e, t) {
    fa = io = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function tu(e, t, n) {
    if ((n & 4194240) !== 0) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, Xn(e, n);
    }
  }
  var lo = { readContext: vn, useCallback: Dt, useContext: Dt, useEffect: Dt, useImperativeHandle: Dt, useInsertionEffect: Dt, useLayoutEffect: Dt, useMemo: Dt, useReducer: Dt, useRef: Dt, useState: Dt, useDebugValue: Dt, useDeferredValue: Dt, useTransition: Dt, useMutableSource: Dt, useSyncExternalStore: Dt, useId: Dt, unstable_isNewReconciler: !1 }, Vh = { readContext: vn, useCallback: function(e, t) {
    return Hn().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: vn, useEffect: Vc, useImperativeHandle: function(e, t, n) {
    return n = n != null ? n.concat([e]) : null, ao(
      4194308,
      4,
      qc.bind(null, t, e),
      n
    );
  }, useLayoutEffect: function(e, t) {
    return ao(4194308, 4, e, t);
  }, useInsertionEffect: function(e, t) {
    return ao(4, 2, e, t);
  }, useMemo: function(e, t) {
    var n = Hn();
    return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
  }, useReducer: function(e, t, n) {
    var r = Hn();
    return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = Kh.bind(null, ht, e), [r.memoizedState, e];
  }, useRef: function(e) {
    var t = Hn();
    return e = { current: e }, t.memoizedState = e;
  }, useState: Kc, useDebugValue: Ul, useDeferredValue: function(e) {
    return Hn().memoizedState = e;
  }, useTransition: function() {
    var e = Kc(!1), t = e[0];
    return e = Uh.bind(null, e[1]), Hn().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, n) {
    var r = ht, a = Hn();
    if (st) {
      if (n === void 0) throw Error(l(407));
      n = n();
    } else {
      if (n = t(), Tt === null) throw Error(l(349));
      (di & 30) !== 0 || Dc(r, t, n);
    }
    a.memoizedState = n;
    var c = { value: n, getSnapshot: t };
    return a.queue = c, Vc(jc.bind(
      null,
      r,
      c,
      e
    ), [e]), r.flags |= 2048, ga(9, Fc.bind(null, r, c, n, t), void 0, null), n;
  }, useId: function() {
    var e = Hn(), t = Tt.identifierPrefix;
    if (st) {
      var n = or, r = ar;
      n = (r & ~(1 << 32 - on(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = ma++, 0 < n && (t += "H" + n.toString(32)), t += ":";
    } else n = _h++, t = ":" + t + "r" + n.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, Yh = {
    readContext: vn,
    useCallback: Gc,
    useContext: vn,
    useEffect: _l,
    useImperativeHandle: Wc,
    useInsertionEffect: Yc,
    useLayoutEffect: $c,
    useMemo: Jc,
    useReducer: Fl,
    useRef: Hc,
    useState: function() {
      return Fl(pa);
    },
    useDebugValue: Ul,
    useDeferredValue: function(e) {
      var t = wn();
      return Qc(t, kt.memoizedState, e);
    },
    useTransition: function() {
      var e = Fl(pa)[0], t = wn().memoizedState;
      return [e, t];
    },
    useMutableSource: Bc,
    useSyncExternalStore: zc,
    useId: Xc,
    unstable_isNewReconciler: !1
  }, $h = { readContext: vn, useCallback: Gc, useContext: vn, useEffect: _l, useImperativeHandle: Wc, useInsertionEffect: Yc, useLayoutEffect: $c, useMemo: Jc, useReducer: jl, useRef: Hc, useState: function() {
    return jl(pa);
  }, useDebugValue: Ul, useDeferredValue: function(e) {
    var t = wn();
    return kt === null ? t.memoizedState = e : Qc(t, kt.memoizedState, e);
  }, useTransition: function() {
    var e = jl(pa)[0], t = wn().memoizedState;
    return [e, t];
  }, useMutableSource: Bc, useSyncExternalStore: zc, useId: Xc, unstable_isNewReconciler: !1 };
  function Mn(e, t) {
    if (e && e.defaultProps) {
      t = _({}, t), e = e.defaultProps;
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function Kl(e, t, n, r) {
    t = e.memoizedState, n = n(r, t), n = n == null ? t : _({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var so = { isMounted: function(e) {
    return (e = e._reactInternals) ? Wt(e) === e : !1;
  }, enqueueSetState: function(e, t, n) {
    e = e._reactInternals;
    var r = Ht(), a = Dr(e), c = sr(r, a);
    c.payload = t, n != null && (c.callback = n), t = Ir(e, c, a), t !== null && (Pn(t, e, a, r), eo(t, e, a));
  }, enqueueReplaceState: function(e, t, n) {
    e = e._reactInternals;
    var r = Ht(), a = Dr(e), c = sr(r, a);
    c.tag = 1, c.payload = t, n != null && (c.callback = n), t = Ir(e, c, a), t !== null && (Pn(t, e, a, r), eo(t, e, a));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var n = Ht(), r = Dr(e), a = sr(n, r);
    a.tag = 2, t != null && (a.callback = t), t = Ir(e, a, r), t !== null && (Pn(t, e, r, n), eo(t, e, r));
  } };
  function nu(e, t, n, r, a, c, p) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, c, p) : t.prototype && t.prototype.isPureReactComponent ? !na(n, r) || !na(a, c) : !0;
  }
  function ru(e, t, n) {
    var r = !1, a = Pr, c = t.contextType;
    return typeof c == "object" && c !== null ? c = vn(c) : (a = Xt(t) ? oi : zt.current, r = t.contextTypes, c = (r = r != null) ? Oi(e, a) : Pr), t = new t(n, c), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = so, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = a, e.__reactInternalMemoizedMaskedChildContext = c), t;
  }
  function iu(e, t, n, r) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && so.enqueueReplaceState(t, t.state, null);
  }
  function Hl(e, t, n, r) {
    var a = e.stateNode;
    a.props = n, a.state = e.memoizedState, a.refs = {}, xl(e);
    var c = t.contextType;
    typeof c == "object" && c !== null ? a.context = vn(c) : (c = Xt(t) ? oi : zt.current, a.context = Oi(e, c)), a.state = e.memoizedState, c = t.getDerivedStateFromProps, typeof c == "function" && (Kl(e, t, c, n), a.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (t = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), t !== a.state && so.enqueueReplaceState(a, a.state, null), to(e, n, a, r), a.state = e.memoizedState), typeof a.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function _i(e, t) {
    try {
      var n = "", r = t;
      do
        n += se(r), r = r.return;
      while (r);
      var a = n;
    } catch (c) {
      a = `
Error generating stack: ` + c.message + `
` + c.stack;
    }
    return { value: e, source: t, stack: a, digest: null };
  }
  function Vl(e, t, n) {
    return { value: e, source: null, stack: n ?? null, digest: t ?? null };
  }
  function Yl(e, t) {
    try {
      console.error(t.value);
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  var qh = typeof WeakMap == "function" ? WeakMap : Map;
  function au(e, t, n) {
    n = sr(-1, n), n.tag = 3, n.payload = { element: null };
    var r = t.value;
    return n.callback = function() {
      go || (go = !0, os = r), Yl(e, t);
    }, n;
  }
  function ou(e, t, n) {
    n = sr(-1, n), n.tag = 3;
    var r = e.type.getDerivedStateFromError;
    if (typeof r == "function") {
      var a = t.value;
      n.payload = function() {
        return r(a);
      }, n.callback = function() {
        Yl(e, t);
      };
    }
    var c = e.stateNode;
    return c !== null && typeof c.componentDidCatch == "function" && (n.callback = function() {
      Yl(e, t), typeof r != "function" && (Br === null ? Br = /* @__PURE__ */ new Set([this]) : Br.add(this));
      var p = t.stack;
      this.componentDidCatch(t.value, { componentStack: p !== null ? p : "" });
    }), n;
  }
  function lu(e, t, n) {
    var r = e.pingCache;
    if (r === null) {
      r = e.pingCache = new qh();
      var a = /* @__PURE__ */ new Set();
      r.set(t, a);
    } else a = r.get(t), a === void 0 && (a = /* @__PURE__ */ new Set(), r.set(t, a));
    a.has(n) || (a.add(n), e = sf.bind(null, e, t, n), t.then(e, e));
  }
  function su(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function cu(e, t, n, r, a) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = sr(-1, 1), t.tag = 2, Ir(n, t, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = a, e);
  }
  var Wh = P.ReactCurrentOwner, Zt = !1;
  function Kt(e, t, n, r) {
    t.child = e === null ? xc(t, null, n, r) : zi(t, e.child, n, r);
  }
  function uu(e, t, n, r, a) {
    n = n.render;
    var c = t.ref;
    return Fi(t, a), r = zl(e, t, n, r, c, a), n = Dl(), e !== null && !Zt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~a, cr(e, t, a)) : (st && n && wl(t), t.flags |= 1, Kt(e, t, r, a), t.child);
  }
  function du(e, t, n, r, a) {
    if (e === null) {
      var c = n.type;
      return typeof c == "function" && !fs(c) && c.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = c, hu(e, t, c, r, a)) : (e = So(n.type, null, r, t, t.mode, a), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (c = e.child, (e.lanes & a) === 0) {
      var p = c.memoizedProps;
      if (n = n.compare, n = n !== null ? n : na, n(p, r) && e.ref === t.ref) return cr(e, t, a);
    }
    return t.flags |= 1, e = jr(c, r), e.ref = t.ref, e.return = t, t.child = e;
  }
  function hu(e, t, n, r, a) {
    if (e !== null) {
      var c = e.memoizedProps;
      if (na(c, r) && e.ref === t.ref) if (Zt = !1, t.pendingProps = r = c, (e.lanes & a) !== 0) (e.flags & 131072) !== 0 && (Zt = !0);
      else return t.lanes = e.lanes, cr(e, t, a);
    }
    return $l(e, t, n, r, a);
  }
  function fu(e, t, n) {
    var r = t.pendingProps, a = r.children, c = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, it(Ki, un), un |= n;
    else {
      if ((n & 1073741824) === 0) return e = c !== null ? c.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, it(Ki, un), un |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = c !== null ? c.baseLanes : n, it(Ki, un), un |= r;
    }
    else c !== null ? (r = c.baseLanes | n, t.memoizedState = null) : r = n, it(Ki, un), un |= r;
    return Kt(e, t, a, n), t.child;
  }
  function mu(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
  }
  function $l(e, t, n, r, a) {
    var c = Xt(n) ? oi : zt.current;
    return c = Oi(t, c), Fi(t, a), n = zl(e, t, n, r, c, a), r = Dl(), e !== null && !Zt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~a, cr(e, t, a)) : (st && r && wl(t), t.flags |= 1, Kt(e, t, n, a), t.child);
  }
  function pu(e, t, n, r, a) {
    if (Xt(n)) {
      var c = !0;
      $a(t);
    } else c = !1;
    if (Fi(t, a), t.stateNode === null) uo(e, t), ru(t, n, r), Hl(t, n, r, a), r = !0;
    else if (e === null) {
      var p = t.stateNode, L = t.memoizedProps;
      p.props = L;
      var A = p.context, $ = n.contextType;
      typeof $ == "object" && $ !== null ? $ = vn($) : ($ = Xt(n) ? oi : zt.current, $ = Oi(t, $));
      var oe = n.getDerivedStateFromProps, le = typeof oe == "function" || typeof p.getSnapshotBeforeUpdate == "function";
      le || typeof p.UNSAFE_componentWillReceiveProps != "function" && typeof p.componentWillReceiveProps != "function" || (L !== r || A !== $) && iu(t, p, r, $), Or = !1;
      var ie = t.memoizedState;
      p.state = ie, to(t, r, p, a), A = t.memoizedState, L !== r || ie !== A || Qt.current || Or ? (typeof oe == "function" && (Kl(t, n, oe, r), A = t.memoizedState), (L = Or || nu(t, n, L, r, ie, A, $)) ? (le || typeof p.UNSAFE_componentWillMount != "function" && typeof p.componentWillMount != "function" || (typeof p.componentWillMount == "function" && p.componentWillMount(), typeof p.UNSAFE_componentWillMount == "function" && p.UNSAFE_componentWillMount()), typeof p.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof p.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = A), p.props = r, p.state = A, p.context = $, r = L) : (typeof p.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
    } else {
      p = t.stateNode, Rc(e, t), L = t.memoizedProps, $ = t.type === t.elementType ? L : Mn(t.type, L), p.props = $, le = t.pendingProps, ie = p.context, A = n.contextType, typeof A == "object" && A !== null ? A = vn(A) : (A = Xt(n) ? oi : zt.current, A = Oi(t, A));
      var Te = n.getDerivedStateFromProps;
      (oe = typeof Te == "function" || typeof p.getSnapshotBeforeUpdate == "function") || typeof p.UNSAFE_componentWillReceiveProps != "function" && typeof p.componentWillReceiveProps != "function" || (L !== le || ie !== A) && iu(t, p, r, A), Or = !1, ie = t.memoizedState, p.state = ie, to(t, r, p, a);
      var Ne = t.memoizedState;
      L !== le || ie !== Ne || Qt.current || Or ? (typeof Te == "function" && (Kl(t, n, Te, r), Ne = t.memoizedState), ($ = Or || nu(t, n, $, r, ie, Ne, A) || !1) ? (oe || typeof p.UNSAFE_componentWillUpdate != "function" && typeof p.componentWillUpdate != "function" || (typeof p.componentWillUpdate == "function" && p.componentWillUpdate(r, Ne, A), typeof p.UNSAFE_componentWillUpdate == "function" && p.UNSAFE_componentWillUpdate(r, Ne, A)), typeof p.componentDidUpdate == "function" && (t.flags |= 4), typeof p.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof p.componentDidUpdate != "function" || L === e.memoizedProps && ie === e.memoizedState || (t.flags |= 4), typeof p.getSnapshotBeforeUpdate != "function" || L === e.memoizedProps && ie === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = Ne), p.props = r, p.state = Ne, p.context = A, r = $) : (typeof p.componentDidUpdate != "function" || L === e.memoizedProps && ie === e.memoizedState || (t.flags |= 4), typeof p.getSnapshotBeforeUpdate != "function" || L === e.memoizedProps && ie === e.memoizedState || (t.flags |= 1024), r = !1);
    }
    return ql(e, t, n, r, c, a);
  }
  function ql(e, t, n, r, a, c) {
    mu(e, t);
    var p = (t.flags & 128) !== 0;
    if (!r && !p) return a && kc(t, n, !1), cr(e, t, c);
    r = t.stateNode, Wh.current = t;
    var L = p && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return t.flags |= 1, e !== null && p ? (t.child = zi(t, e.child, null, c), t.child = zi(t, null, L, c)) : Kt(e, t, L, c), t.memoizedState = r.state, a && kc(t, n, !0), t.child;
  }
  function gu(e) {
    var t = e.stateNode;
    t.pendingContext ? vc(e, t.pendingContext, t.pendingContext !== t.context) : t.context && vc(e, t.context, !1), Pl(e, t.containerInfo);
  }
  function yu(e, t, n, r, a) {
    return Bi(), El(a), t.flags |= 256, Kt(e, t, n, r), t.child;
  }
  var Wl = { dehydrated: null, treeContext: null, retryLane: 0 };
  function Gl(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function vu(e, t, n) {
    var r = t.pendingProps, a = dt.current, c = !1, p = (t.flags & 128) !== 0, L;
    if ((L = p) || (L = e !== null && e.memoizedState === null ? !1 : (a & 2) !== 0), L ? (c = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (a |= 1), it(dt, a & 1), e === null)
      return Sl(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (p = r.children, e = r.fallback, c ? (r = t.mode, c = t.child, p = { mode: "hidden", children: p }, (r & 1) === 0 && c !== null ? (c.childLanes = 0, c.pendingProps = p) : c = Eo(p, r, 0, null), e = gi(e, r, n, null), c.return = t, e.return = t, c.sibling = e, t.child = c, t.child.memoizedState = Gl(n), t.memoizedState = Wl, e) : Jl(t, p));
    if (a = e.memoizedState, a !== null && (L = a.dehydrated, L !== null)) return Gh(e, t, p, r, L, a, n);
    if (c) {
      c = r.fallback, p = t.mode, a = e.child, L = a.sibling;
      var A = { mode: "hidden", children: r.children };
      return (p & 1) === 0 && t.child !== a ? (r = t.child, r.childLanes = 0, r.pendingProps = A, t.deletions = null) : (r = jr(a, A), r.subtreeFlags = a.subtreeFlags & 14680064), L !== null ? c = jr(L, c) : (c = gi(c, p, n, null), c.flags |= 2), c.return = t, r.return = t, r.sibling = c, t.child = r, r = c, c = t.child, p = e.child.memoizedState, p = p === null ? Gl(n) : { baseLanes: p.baseLanes | n, cachePool: null, transitions: p.transitions }, c.memoizedState = p, c.childLanes = e.childLanes & ~n, t.memoizedState = Wl, r;
    }
    return c = e.child, e = c.sibling, r = jr(c, { mode: "visible", children: r.children }), (t.mode & 1) === 0 && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
  }
  function Jl(e, t) {
    return t = Eo({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function co(e, t, n, r) {
    return r !== null && El(r), zi(t, e.child, null, n), e = Jl(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function Gh(e, t, n, r, a, c, p) {
    if (n)
      return t.flags & 256 ? (t.flags &= -257, r = Vl(Error(l(422))), co(e, t, p, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (c = r.fallback, a = t.mode, r = Eo({ mode: "visible", children: r.children }, a, 0, null), c = gi(c, a, p, null), c.flags |= 2, r.return = t, c.return = t, r.sibling = c, t.child = r, (t.mode & 1) !== 0 && zi(t, e.child, null, p), t.child.memoizedState = Gl(p), t.memoizedState = Wl, c);
    if ((t.mode & 1) === 0) return co(e, t, p, null);
    if (a.data === "$!") {
      if (r = a.nextSibling && a.nextSibling.dataset, r) var L = r.dgst;
      return r = L, c = Error(l(419)), r = Vl(c, r, void 0), co(e, t, p, r);
    }
    if (L = (p & e.childLanes) !== 0, Zt || L) {
      if (r = Tt, r !== null) {
        switch (p & -p) {
          case 4:
            a = 2;
            break;
          case 16:
            a = 8;
            break;
          case 64:
          case 128:
          case 256:
          case 512:
          case 1024:
          case 2048:
          case 4096:
          case 8192:
          case 16384:
          case 32768:
          case 65536:
          case 131072:
          case 262144:
          case 524288:
          case 1048576:
          case 2097152:
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
          case 67108864:
            a = 32;
            break;
          case 536870912:
            a = 268435456;
            break;
          default:
            a = 0;
        }
        a = (a & (r.suspendedLanes | p)) !== 0 ? 0 : a, a !== 0 && a !== c.retryLane && (c.retryLane = a, lr(e, a), Pn(r, e, a, -1));
      }
      return hs(), r = Vl(Error(l(421))), co(e, t, p, r);
    }
    return a.data === "$?" ? (t.flags |= 128, t.child = e.child, t = cf.bind(null, e), a._reactRetry = t, null) : (e = c.treeContext, cn = Nr(a.nextSibling), sn = t, st = !0, Ln = null, e !== null && (gn[yn++] = ar, gn[yn++] = or, gn[yn++] = li, ar = e.id, or = e.overflow, li = t), t = Jl(t, r.children), t.flags |= 4096, t);
  }
  function wu(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t), Ml(e.return, t, n);
  }
  function Ql(e, t, n, r, a) {
    var c = e.memoizedState;
    c === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: a } : (c.isBackwards = t, c.rendering = null, c.renderingStartTime = 0, c.last = r, c.tail = n, c.tailMode = a);
  }
  function ku(e, t, n) {
    var r = t.pendingProps, a = r.revealOrder, c = r.tail;
    if (Kt(e, t, r.children, n), r = dt.current, (r & 2) !== 0) r = r & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && wu(e, n, t);
        else if (e.tag === 19) wu(e, n, t);
        else if (e.child !== null) {
          e.child.return = e, e = e.child;
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) break e;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
      r &= 1;
    }
    if (it(dt, r), (t.mode & 1) === 0) t.memoizedState = null;
    else switch (a) {
      case "forwards":
        for (n = t.child, a = null; n !== null; ) e = n.alternate, e !== null && no(e) === null && (a = n), n = n.sibling;
        n = a, n === null ? (a = t.child, t.child = null) : (a = n.sibling, n.sibling = null), Ql(t, !1, a, n, c);
        break;
      case "backwards":
        for (n = null, a = t.child, t.child = null; a !== null; ) {
          if (e = a.alternate, e !== null && no(e) === null) {
            t.child = a;
            break;
          }
          e = a.sibling, a.sibling = n, n = a, a = e;
        }
        Ql(t, !0, n, null, c);
        break;
      case "together":
        Ql(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function uo(e, t) {
    (t.mode & 1) === 0 && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
  }
  function cr(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), hi |= t.lanes, (n & t.childLanes) === 0) return null;
    if (e !== null && t.child !== e.child) throw Error(l(153));
    if (t.child !== null) {
      for (e = t.child, n = jr(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = jr(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function Jh(e, t, n) {
    switch (t.tag) {
      case 3:
        gu(t), Bi();
        break;
      case 5:
        Ac(t);
        break;
      case 1:
        Xt(t.type) && $a(t);
        break;
      case 4:
        Pl(t, t.stateNode.containerInfo);
        break;
      case 10:
        var r = t.type._context, a = t.memoizedProps.value;
        it(Xa, r._currentValue), r._currentValue = a;
        break;
      case 13:
        if (r = t.memoizedState, r !== null)
          return r.dehydrated !== null ? (it(dt, dt.current & 1), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? vu(e, t, n) : (it(dt, dt.current & 1), e = cr(e, t, n), e !== null ? e.sibling : null);
        it(dt, dt.current & 1);
        break;
      case 19:
        if (r = (n & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (r) return ku(e, t, n);
          t.flags |= 128;
        }
        if (a = t.memoizedState, a !== null && (a.rendering = null, a.tail = null, a.lastEffect = null), it(dt, dt.current), r) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, fu(e, t, n);
    }
    return cr(e, t, n);
  }
  var bu, Xl, Su, Eu;
  bu = function(e, t) {
    for (var n = t.child; n !== null; ) {
      if (n.tag === 5 || n.tag === 6) e.appendChild(n.stateNode);
      else if (n.tag !== 4 && n.child !== null) {
        n.child.return = n, n = n.child;
        continue;
      }
      if (n === t) break;
      for (; n.sibling === null; ) {
        if (n.return === null || n.return === t) return;
        n = n.return;
      }
      n.sibling.return = n.return, n = n.sibling;
    }
  }, Xl = function() {
  }, Su = function(e, t, n, r) {
    var a = e.memoizedProps;
    if (a !== r) {
      e = t.stateNode, ui(Kn.current);
      var c = null;
      switch (n) {
        case "input":
          a = ue(e, a), r = ue(e, r), c = [];
          break;
        case "select":
          a = _({}, a, { value: void 0 }), r = _({}, r, { value: void 0 }), c = [];
          break;
        case "textarea":
          a = Ke(e, a), r = Ke(e, r), c = [];
          break;
        default:
          typeof a.onClick != "function" && typeof r.onClick == "function" && (e.onclick = Ha);
      }
      _t(n, r);
      var p;
      n = null;
      for ($ in a) if (!r.hasOwnProperty($) && a.hasOwnProperty($) && a[$] != null) if ($ === "style") {
        var L = a[$];
        for (p in L) L.hasOwnProperty(p) && (n || (n = {}), n[p] = "");
      } else $ !== "dangerouslySetInnerHTML" && $ !== "children" && $ !== "suppressContentEditableWarning" && $ !== "suppressHydrationWarning" && $ !== "autoFocus" && (h.hasOwnProperty($) ? c || (c = []) : (c = c || []).push($, null));
      for ($ in r) {
        var A = r[$];
        if (L = a?.[$], r.hasOwnProperty($) && A !== L && (A != null || L != null)) if ($ === "style") if (L) {
          for (p in L) !L.hasOwnProperty(p) || A && A.hasOwnProperty(p) || (n || (n = {}), n[p] = "");
          for (p in A) A.hasOwnProperty(p) && L[p] !== A[p] && (n || (n = {}), n[p] = A[p]);
        } else n || (c || (c = []), c.push(
          $,
          n
        )), n = A;
        else $ === "dangerouslySetInnerHTML" ? (A = A ? A.__html : void 0, L = L ? L.__html : void 0, A != null && L !== A && (c = c || []).push($, A)) : $ === "children" ? typeof A != "string" && typeof A != "number" || (c = c || []).push($, "" + A) : $ !== "suppressContentEditableWarning" && $ !== "suppressHydrationWarning" && (h.hasOwnProperty($) ? (A != null && $ === "onScroll" && ot("scroll", e), c || L === A || (c = [])) : (c = c || []).push($, A));
      }
      n && (c = c || []).push("style", n);
      var $ = c;
      (t.updateQueue = $) && (t.flags |= 4);
    }
  }, Eu = function(e, t, n, r) {
    n !== r && (t.flags |= 4);
  };
  function ya(e, t) {
    if (!st) switch (e.tailMode) {
      case "hidden":
        t = e.tail;
        for (var n = null; t !== null; ) t.alternate !== null && (n = t), t = t.sibling;
        n === null ? e.tail = null : n.sibling = null;
        break;
      case "collapsed":
        n = e.tail;
        for (var r = null; n !== null; ) n.alternate !== null && (r = n), n = n.sibling;
        r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
    }
  }
  function Ft(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
    if (t) for (var a = e.child; a !== null; ) n |= a.lanes | a.childLanes, r |= a.subtreeFlags & 14680064, r |= a.flags & 14680064, a.return = e, a = a.sibling;
    else for (a = e.child; a !== null; ) n |= a.lanes | a.childLanes, r |= a.subtreeFlags, r |= a.flags, a.return = e, a = a.sibling;
    return e.subtreeFlags |= r, e.childLanes = n, t;
  }
  function Qh(e, t, n) {
    var r = t.pendingProps;
    switch (kl(t), t.tag) {
      case 2:
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Ft(t), null;
      case 1:
        return Xt(t.type) && Ya(), Ft(t), null;
      case 3:
        return r = t.stateNode, ji(), lt(Qt), lt(zt), Il(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (Ja(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Ln !== null && (cs(Ln), Ln = null))), Xl(e, t), Ft(t), null;
      case 5:
        Rl(t);
        var a = ui(ha.current);
        if (n = t.type, e !== null && t.stateNode != null) Su(e, t, n, r, a), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!r) {
            if (t.stateNode === null) throw Error(l(166));
            return Ft(t), null;
          }
          if (e = ui(Kn.current), Ja(t)) {
            r = t.stateNode, n = t.type;
            var c = t.memoizedProps;
            switch (r[Un] = t, r[la] = c, e = (t.mode & 1) !== 0, n) {
              case "dialog":
                ot("cancel", r), ot("close", r);
                break;
              case "iframe":
              case "object":
              case "embed":
                ot("load", r);
                break;
              case "video":
              case "audio":
                for (a = 0; a < ia.length; a++) ot(ia[a], r);
                break;
              case "source":
                ot("error", r);
                break;
              case "img":
              case "image":
              case "link":
                ot(
                  "error",
                  r
                ), ot("load", r);
                break;
              case "details":
                ot("toggle", r);
                break;
              case "input":
                pe(r, c), ot("invalid", r);
                break;
              case "select":
                r._wrapperState = { wasMultiple: !!c.multiple }, ot("invalid", r);
                break;
              case "textarea":
                $e(r, c), ot("invalid", r);
            }
            _t(n, c), a = null;
            for (var p in c) if (c.hasOwnProperty(p)) {
              var L = c[p];
              p === "children" ? typeof L == "string" ? r.textContent !== L && (c.suppressHydrationWarning !== !0 && Ka(r.textContent, L, e), a = ["children", L]) : typeof L == "number" && r.textContent !== "" + L && (c.suppressHydrationWarning !== !0 && Ka(
                r.textContent,
                L,
                e
              ), a = ["children", "" + L]) : h.hasOwnProperty(p) && L != null && p === "onScroll" && ot("scroll", r);
            }
            switch (n) {
              case "input":
                be(r), Ie(r, c, !0);
                break;
              case "textarea":
                be(r), On(r);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof c.onClick == "function" && (r.onclick = Ha);
            }
            r = a, t.updateQueue = r, r !== null && (t.flags |= 4);
          } else {
            p = a.nodeType === 9 ? a : a.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = hn(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = p.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = p.createElement(n, { is: r.is }) : (e = p.createElement(n), n === "select" && (p = e, r.multiple ? p.multiple = !0 : r.size && (p.size = r.size))) : e = p.createElementNS(e, n), e[Un] = t, e[la] = r, bu(e, t, !1, !1), t.stateNode = e;
            e: {
              switch (p = qn(n, r), n) {
                case "dialog":
                  ot("cancel", e), ot("close", e), a = r;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  ot("load", e), a = r;
                  break;
                case "video":
                case "audio":
                  for (a = 0; a < ia.length; a++) ot(ia[a], e);
                  a = r;
                  break;
                case "source":
                  ot("error", e), a = r;
                  break;
                case "img":
                case "image":
                case "link":
                  ot(
                    "error",
                    e
                  ), ot("load", e), a = r;
                  break;
                case "details":
                  ot("toggle", e), a = r;
                  break;
                case "input":
                  pe(e, r), a = ue(e, r), ot("invalid", e);
                  break;
                case "option":
                  a = r;
                  break;
                case "select":
                  e._wrapperState = { wasMultiple: !!r.multiple }, a = _({}, r, { value: void 0 }), ot("invalid", e);
                  break;
                case "textarea":
                  $e(e, r), a = Ke(e, r), ot("invalid", e);
                  break;
                default:
                  a = r;
              }
              _t(n, a), L = a;
              for (c in L) if (L.hasOwnProperty(c)) {
                var A = L[c];
                c === "style" ? Mt(e, A) : c === "dangerouslySetInnerHTML" ? (A = A ? A.__html : void 0, A != null && Vr(e, A)) : c === "children" ? typeof A == "string" ? (n !== "textarea" || A !== "") && In(e, A) : typeof A == "number" && In(e, "" + A) : c !== "suppressContentEditableWarning" && c !== "suppressHydrationWarning" && c !== "autoFocus" && (h.hasOwnProperty(c) ? A != null && c === "onScroll" && ot("scroll", e) : A != null && U(e, c, A, p));
              }
              switch (n) {
                case "input":
                  be(e), Ie(e, r, !1);
                  break;
                case "textarea":
                  be(e), On(e);
                  break;
                case "option":
                  r.value != null && e.setAttribute("value", "" + ce(r.value));
                  break;
                case "select":
                  e.multiple = !!r.multiple, c = r.value, c != null ? Re(e, !!r.multiple, c, !1) : r.defaultValue != null && Re(
                    e,
                    !!r.multiple,
                    r.defaultValue,
                    !0
                  );
                  break;
                default:
                  typeof a.onClick == "function" && (e.onclick = Ha);
              }
              switch (n) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  r = !!r.autoFocus;
                  break e;
                case "img":
                  r = !0;
                  break e;
                default:
                  r = !1;
              }
            }
            r && (t.flags |= 4);
          }
          t.ref !== null && (t.flags |= 512, t.flags |= 2097152);
        }
        return Ft(t), null;
      case 6:
        if (e && t.stateNode != null) Eu(e, t, e.memoizedProps, r);
        else {
          if (typeof r != "string" && t.stateNode === null) throw Error(l(166));
          if (n = ui(ha.current), ui(Kn.current), Ja(t)) {
            if (r = t.stateNode, n = t.memoizedProps, r[Un] = t, (c = r.nodeValue !== n) && (e = sn, e !== null)) switch (e.tag) {
              case 3:
                Ka(r.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && Ka(r.nodeValue, n, (e.mode & 1) !== 0);
            }
            c && (t.flags |= 4);
          } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[Un] = t, t.stateNode = r;
        }
        return Ft(t), null;
      case 13:
        if (lt(dt), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (st && cn !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) Lc(), Bi(), t.flags |= 98560, c = !1;
          else if (c = Ja(t), r !== null && r.dehydrated !== null) {
            if (e === null) {
              if (!c) throw Error(l(318));
              if (c = t.memoizedState, c = c !== null ? c.dehydrated : null, !c) throw Error(l(317));
              c[Un] = t;
            } else Bi(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ft(t), c = !1;
          } else Ln !== null && (cs(Ln), Ln = null), c = !0;
          if (!c) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (dt.current & 1) !== 0 ? bt === 0 && (bt = 3) : hs())), t.updateQueue !== null && (t.flags |= 4), Ft(t), null);
      case 4:
        return ji(), Xl(e, t), e === null && aa(t.stateNode.containerInfo), Ft(t), null;
      case 10:
        return Ll(t.type._context), Ft(t), null;
      case 17:
        return Xt(t.type) && Ya(), Ft(t), null;
      case 19:
        if (lt(dt), c = t.memoizedState, c === null) return Ft(t), null;
        if (r = (t.flags & 128) !== 0, p = c.rendering, p === null) if (r) ya(c, !1);
        else {
          if (bt !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (p = no(e), p !== null) {
              for (t.flags |= 128, ya(c, !1), r = p.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) c = n, e = r, c.flags &= 14680066, p = c.alternate, p === null ? (c.childLanes = 0, c.lanes = e, c.child = null, c.subtreeFlags = 0, c.memoizedProps = null, c.memoizedState = null, c.updateQueue = null, c.dependencies = null, c.stateNode = null) : (c.childLanes = p.childLanes, c.lanes = p.lanes, c.child = p.child, c.subtreeFlags = 0, c.deletions = null, c.memoizedProps = p.memoizedProps, c.memoizedState = p.memoizedState, c.updateQueue = p.updateQueue, c.type = p.type, e = p.dependencies, c.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
              return it(dt, dt.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          c.tail !== null && ut() > Hi && (t.flags |= 128, r = !0, ya(c, !1), t.lanes = 4194304);
        }
        else {
          if (!r) if (e = no(p), e !== null) {
            if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), ya(c, !0), c.tail === null && c.tailMode === "hidden" && !p.alternate && !st) return Ft(t), null;
          } else 2 * ut() - c.renderingStartTime > Hi && n !== 1073741824 && (t.flags |= 128, r = !0, ya(c, !1), t.lanes = 4194304);
          c.isBackwards ? (p.sibling = t.child, t.child = p) : (n = c.last, n !== null ? n.sibling = p : t.child = p, c.last = p);
        }
        return c.tail !== null ? (t = c.tail, c.rendering = t, c.tail = t.sibling, c.renderingStartTime = ut(), t.sibling = null, n = dt.current, it(dt, r ? n & 1 | 2 : n & 1), t) : (Ft(t), null);
      case 22:
      case 23:
        return ds(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && (t.mode & 1) !== 0 ? (un & 1073741824) !== 0 && (Ft(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Ft(t), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(l(156, t.tag));
  }
  function Xh(e, t) {
    switch (kl(t), t.tag) {
      case 1:
        return Xt(t.type) && Ya(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return ji(), lt(Qt), lt(zt), Il(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return Rl(t), null;
      case 13:
        if (lt(dt), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(l(340));
          Bi();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return lt(dt), null;
      case 4:
        return ji(), null;
      case 10:
        return Ll(t.type._context), null;
      case 22:
      case 23:
        return ds(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var ho = !1, jt = !1, Zh = typeof WeakSet == "function" ? WeakSet : Set, Me = null;
  function Ui(e, t) {
    var n = e.ref;
    if (n !== null) if (typeof n == "function") try {
      n(null);
    } catch (r) {
      ft(e, t, r);
    }
    else n.current = null;
  }
  function Zl(e, t, n) {
    try {
      n();
    } catch (r) {
      ft(e, t, r);
    }
  }
  var Tu = !1;
  function ef(e, t) {
    if (dl = tr, e = nc(), rl(e)) {
      if ("selectionStart" in e) var n = { start: e.selectionStart, end: e.selectionEnd };
      else e: {
        n = (n = e.ownerDocument) && n.defaultView || window;
        var r = n.getSelection && n.getSelection();
        if (r && r.rangeCount !== 0) {
          n = r.anchorNode;
          var a = r.anchorOffset, c = r.focusNode;
          r = r.focusOffset;
          try {
            n.nodeType, c.nodeType;
          } catch {
            n = null;
            break e;
          }
          var p = 0, L = -1, A = -1, $ = 0, oe = 0, le = e, ie = null;
          t: for (; ; ) {
            for (var Te; le !== n || a !== 0 && le.nodeType !== 3 || (L = p + a), le !== c || r !== 0 && le.nodeType !== 3 || (A = p + r), le.nodeType === 3 && (p += le.nodeValue.length), (Te = le.firstChild) !== null; )
              ie = le, le = Te;
            for (; ; ) {
              if (le === e) break t;
              if (ie === n && ++$ === a && (L = p), ie === c && ++oe === r && (A = p), (Te = le.nextSibling) !== null) break;
              le = ie, ie = le.parentNode;
            }
            le = Te;
          }
          n = L === -1 || A === -1 ? null : { start: L, end: A };
        } else n = null;
      }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (hl = { focusedElem: e, selectionRange: n }, tr = !1, Me = t; Me !== null; ) if (t = Me, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, Me = e;
    else for (; Me !== null; ) {
      t = Me;
      try {
        var Ne = t.alternate;
        if ((t.flags & 1024) !== 0) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (Ne !== null) {
              var Oe = Ne.memoizedProps, mt = Ne.memoizedState, H = t.stateNode, z = H.getSnapshotBeforeUpdate(t.elementType === t.type ? Oe : Mn(t.type, Oe), mt);
              H.__reactInternalSnapshotBeforeUpdate = z;
            }
            break;
          case 3:
            var Y = t.stateNode.containerInfo;
            Y.nodeType === 1 ? Y.textContent = "" : Y.nodeType === 9 && Y.documentElement && Y.removeChild(Y.documentElement);
            break;
          case 5:
          case 6:
          case 4:
          case 17:
            break;
          default:
            throw Error(l(163));
        }
      } catch (de) {
        ft(t, t.return, de);
      }
      if (e = t.sibling, e !== null) {
        e.return = t.return, Me = e;
        break;
      }
      Me = t.return;
    }
    return Ne = Tu, Tu = !1, Ne;
  }
  function va(e, t, n) {
    var r = t.updateQueue;
    if (r = r !== null ? r.lastEffect : null, r !== null) {
      var a = r = r.next;
      do {
        if ((a.tag & e) === e) {
          var c = a.destroy;
          a.destroy = void 0, c !== void 0 && Zl(t, n, c);
        }
        a = a.next;
      } while (a !== r);
    }
  }
  function fo(e, t) {
    if (t = t.updateQueue, t = t !== null ? t.lastEffect : null, t !== null) {
      var n = t = t.next;
      do {
        if ((n.tag & e) === e) {
          var r = n.create;
          n.destroy = r();
        }
        n = n.next;
      } while (n !== t);
    }
  }
  function es(e) {
    var t = e.ref;
    if (t !== null) {
      var n = e.stateNode;
      e.tag, e = n, typeof t == "function" ? t(e) : t.current = e;
    }
  }
  function Cu(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, Cu(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[Un], delete t[la], delete t[gl], delete t[zh], delete t[Dh])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function Lu(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function Mu(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Lu(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function ts(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Ha));
    else if (r !== 4 && (e = e.child, e !== null)) for (ts(e, t, n), e = e.sibling; e !== null; ) ts(e, t, n), e = e.sibling;
  }
  function ns(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (r !== 4 && (e = e.child, e !== null)) for (ns(e, t, n), e = e.sibling; e !== null; ) ns(e, t, n), e = e.sibling;
  }
  var xt = null, Nn = !1;
  function Ar(e, t, n) {
    for (n = n.child; n !== null; ) Nu(e, t, n), n = n.sibling;
  }
  function Nu(e, t, n) {
    if (Ot && typeof Ot.onCommitFiberUnmount == "function") try {
      Ot.onCommitFiberUnmount(Gr, n);
    } catch {
    }
    switch (n.tag) {
      case 5:
        jt || Ui(n, t);
      case 6:
        var r = xt, a = Nn;
        xt = null, Ar(e, t, n), xt = r, Nn = a, xt !== null && (Nn ? (e = xt, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : xt.removeChild(n.stateNode));
        break;
      case 18:
        xt !== null && (Nn ? (e = xt, n = n.stateNode, e.nodeType === 8 ? pl(e.parentNode, n) : e.nodeType === 1 && pl(e, n), Tr(e)) : pl(xt, n.stateNode));
        break;
      case 4:
        r = xt, a = Nn, xt = n.stateNode.containerInfo, Nn = !0, Ar(e, t, n), xt = r, Nn = a;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!jt && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
          a = r = r.next;
          do {
            var c = a, p = c.destroy;
            c = c.tag, p !== void 0 && ((c & 2) !== 0 || (c & 4) !== 0) && Zl(n, t, p), a = a.next;
          } while (a !== r);
        }
        Ar(e, t, n);
        break;
      case 1:
        if (!jt && (Ui(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
          r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
        } catch (L) {
          ft(n, t, L);
        }
        Ar(e, t, n);
        break;
      case 21:
        Ar(e, t, n);
        break;
      case 22:
        n.mode & 1 ? (jt = (r = jt) || n.memoizedState !== null, Ar(e, t, n), jt = r) : Ar(e, t, n);
        break;
      default:
        Ar(e, t, n);
    }
  }
  function xu(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      n === null && (n = e.stateNode = new Zh()), t.forEach(function(r) {
        var a = uf.bind(null, e, r);
        n.has(r) || (n.add(r), r.then(a, a));
      });
    }
  }
  function xn(e, t) {
    var n = t.deletions;
    if (n !== null) for (var r = 0; r < n.length; r++) {
      var a = n[r];
      try {
        var c = e, p = t, L = p;
        e: for (; L !== null; ) {
          switch (L.tag) {
            case 5:
              xt = L.stateNode, Nn = !1;
              break e;
            case 3:
              xt = L.stateNode.containerInfo, Nn = !0;
              break e;
            case 4:
              xt = L.stateNode.containerInfo, Nn = !0;
              break e;
          }
          L = L.return;
        }
        if (xt === null) throw Error(l(160));
        Nu(c, p, a), xt = null, Nn = !1;
        var A = a.alternate;
        A !== null && (A.return = null), a.return = null;
      } catch ($) {
        ft(a, t, $);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) Pu(t, e), t = t.sibling;
  }
  function Pu(e, t) {
    var n = e.alternate, r = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (xn(t, e), Vn(e), r & 4) {
          try {
            va(3, e, e.return), fo(3, e);
          } catch (Oe) {
            ft(e, e.return, Oe);
          }
          try {
            va(5, e, e.return);
          } catch (Oe) {
            ft(e, e.return, Oe);
          }
        }
        break;
      case 1:
        xn(t, e), Vn(e), r & 512 && n !== null && Ui(n, n.return);
        break;
      case 5:
        if (xn(t, e), Vn(e), r & 512 && n !== null && Ui(n, n.return), e.flags & 32) {
          var a = e.stateNode;
          try {
            In(a, "");
          } catch (Oe) {
            ft(e, e.return, Oe);
          }
        }
        if (r & 4 && (a = e.stateNode, a != null)) {
          var c = e.memoizedProps, p = n !== null ? n.memoizedProps : c, L = e.type, A = e.updateQueue;
          if (e.updateQueue = null, A !== null) try {
            L === "input" && c.type === "radio" && c.name != null && Be(a, c), qn(L, p);
            var $ = qn(L, c);
            for (p = 0; p < A.length; p += 2) {
              var oe = A[p], le = A[p + 1];
              oe === "style" ? Mt(a, le) : oe === "dangerouslySetInnerHTML" ? Vr(a, le) : oe === "children" ? In(a, le) : U(a, oe, le, $);
            }
            switch (L) {
              case "input":
                Ue(a, c);
                break;
              case "textarea":
                Xe(a, c);
                break;
              case "select":
                var ie = a._wrapperState.wasMultiple;
                a._wrapperState.wasMultiple = !!c.multiple;
                var Te = c.value;
                Te != null ? Re(a, !!c.multiple, Te, !1) : ie !== !!c.multiple && (c.defaultValue != null ? Re(
                  a,
                  !!c.multiple,
                  c.defaultValue,
                  !0
                ) : Re(a, !!c.multiple, c.multiple ? [] : "", !1));
            }
            a[la] = c;
          } catch (Oe) {
            ft(e, e.return, Oe);
          }
        }
        break;
      case 6:
        if (xn(t, e), Vn(e), r & 4) {
          if (e.stateNode === null) throw Error(l(162));
          a = e.stateNode, c = e.memoizedProps;
          try {
            a.nodeValue = c;
          } catch (Oe) {
            ft(e, e.return, Oe);
          }
        }
        break;
      case 3:
        if (xn(t, e), Vn(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
          Tr(t.containerInfo);
        } catch (Oe) {
          ft(e, e.return, Oe);
        }
        break;
      case 4:
        xn(t, e), Vn(e);
        break;
      case 13:
        xn(t, e), Vn(e), a = e.child, a.flags & 8192 && (c = a.memoizedState !== null, a.stateNode.isHidden = c, !c || a.alternate !== null && a.alternate.memoizedState !== null || (as = ut())), r & 4 && xu(e);
        break;
      case 22:
        if (oe = n !== null && n.memoizedState !== null, e.mode & 1 ? (jt = ($ = jt) || oe, xn(t, e), jt = $) : xn(t, e), Vn(e), r & 8192) {
          if ($ = e.memoizedState !== null, (e.stateNode.isHidden = $) && !oe && (e.mode & 1) !== 0) for (Me = e, oe = e.child; oe !== null; ) {
            for (le = Me = oe; Me !== null; ) {
              switch (ie = Me, Te = ie.child, ie.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  va(4, ie, ie.return);
                  break;
                case 1:
                  Ui(ie, ie.return);
                  var Ne = ie.stateNode;
                  if (typeof Ne.componentWillUnmount == "function") {
                    r = ie, n = ie.return;
                    try {
                      t = r, Ne.props = t.memoizedProps, Ne.state = t.memoizedState, Ne.componentWillUnmount();
                    } catch (Oe) {
                      ft(r, n, Oe);
                    }
                  }
                  break;
                case 5:
                  Ui(ie, ie.return);
                  break;
                case 22:
                  if (ie.memoizedState !== null) {
                    Iu(le);
                    continue;
                  }
              }
              Te !== null ? (Te.return = ie, Me = Te) : Iu(le);
            }
            oe = oe.sibling;
          }
          e: for (oe = null, le = e; ; ) {
            if (le.tag === 5) {
              if (oe === null) {
                oe = le;
                try {
                  a = le.stateNode, $ ? (c = a.style, typeof c.setProperty == "function" ? c.setProperty("display", "none", "important") : c.display = "none") : (L = le.stateNode, A = le.memoizedProps.style, p = A != null && A.hasOwnProperty("display") ? A.display : null, L.style.display = mr("display", p));
                } catch (Oe) {
                  ft(e, e.return, Oe);
                }
              }
            } else if (le.tag === 6) {
              if (oe === null) try {
                le.stateNode.nodeValue = $ ? "" : le.memoizedProps;
              } catch (Oe) {
                ft(e, e.return, Oe);
              }
            } else if ((le.tag !== 22 && le.tag !== 23 || le.memoizedState === null || le === e) && le.child !== null) {
              le.child.return = le, le = le.child;
              continue;
            }
            if (le === e) break e;
            for (; le.sibling === null; ) {
              if (le.return === null || le.return === e) break e;
              oe === le && (oe = null), le = le.return;
            }
            oe === le && (oe = null), le.sibling.return = le.return, le = le.sibling;
          }
        }
        break;
      case 19:
        xn(t, e), Vn(e), r & 4 && xu(e);
        break;
      case 21:
        break;
      default:
        xn(
          t,
          e
        ), Vn(e);
    }
  }
  function Vn(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        e: {
          for (var n = e.return; n !== null; ) {
            if (Lu(n)) {
              var r = n;
              break e;
            }
            n = n.return;
          }
          throw Error(l(160));
        }
        switch (r.tag) {
          case 5:
            var a = r.stateNode;
            r.flags & 32 && (In(a, ""), r.flags &= -33);
            var c = Mu(e);
            ns(e, c, a);
            break;
          case 3:
          case 4:
            var p = r.stateNode.containerInfo, L = Mu(e);
            ts(e, L, p);
            break;
          default:
            throw Error(l(161));
        }
      } catch (A) {
        ft(e, e.return, A);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function tf(e, t, n) {
    Me = e, Ru(e);
  }
  function Ru(e, t, n) {
    for (var r = (e.mode & 1) !== 0; Me !== null; ) {
      var a = Me, c = a.child;
      if (a.tag === 22 && r) {
        var p = a.memoizedState !== null || ho;
        if (!p) {
          var L = a.alternate, A = L !== null && L.memoizedState !== null || jt;
          L = ho;
          var $ = jt;
          if (ho = p, (jt = A) && !$) for (Me = a; Me !== null; ) p = Me, A = p.child, p.tag === 22 && p.memoizedState !== null ? Au(a) : A !== null ? (A.return = p, Me = A) : Au(a);
          for (; c !== null; ) Me = c, Ru(c), c = c.sibling;
          Me = a, ho = L, jt = $;
        }
        Ou(e);
      } else (a.subtreeFlags & 8772) !== 0 && c !== null ? (c.return = a, Me = c) : Ou(e);
    }
  }
  function Ou(e) {
    for (; Me !== null; ) {
      var t = Me;
      if ((t.flags & 8772) !== 0) {
        var n = t.alternate;
        try {
          if ((t.flags & 8772) !== 0) switch (t.tag) {
            case 0:
            case 11:
            case 15:
              jt || fo(5, t);
              break;
            case 1:
              var r = t.stateNode;
              if (t.flags & 4 && !jt) if (n === null) r.componentDidMount();
              else {
                var a = t.elementType === t.type ? n.memoizedProps : Mn(t.type, n.memoizedProps);
                r.componentDidUpdate(a, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
              }
              var c = t.updateQueue;
              c !== null && Ic(t, c, r);
              break;
            case 3:
              var p = t.updateQueue;
              if (p !== null) {
                if (n = null, t.child !== null) switch (t.child.tag) {
                  case 5:
                    n = t.child.stateNode;
                    break;
                  case 1:
                    n = t.child.stateNode;
                }
                Ic(t, p, n);
              }
              break;
            case 5:
              var L = t.stateNode;
              if (n === null && t.flags & 4) {
                n = L;
                var A = t.memoizedProps;
                switch (t.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    A.autoFocus && n.focus();
                    break;
                  case "img":
                    A.src && (n.src = A.src);
                }
              }
              break;
            case 6:
              break;
            case 4:
              break;
            case 12:
              break;
            case 13:
              if (t.memoizedState === null) {
                var $ = t.alternate;
                if ($ !== null) {
                  var oe = $.memoizedState;
                  if (oe !== null) {
                    var le = oe.dehydrated;
                    le !== null && Tr(le);
                  }
                }
              }
              break;
            case 19:
            case 17:
            case 21:
            case 22:
            case 23:
            case 25:
              break;
            default:
              throw Error(l(163));
          }
          jt || t.flags & 512 && es(t);
        } catch (ie) {
          ft(t, t.return, ie);
        }
      }
      if (t === e) {
        Me = null;
        break;
      }
      if (n = t.sibling, n !== null) {
        n.return = t.return, Me = n;
        break;
      }
      Me = t.return;
    }
  }
  function Iu(e) {
    for (; Me !== null; ) {
      var t = Me;
      if (t === e) {
        Me = null;
        break;
      }
      var n = t.sibling;
      if (n !== null) {
        n.return = t.return, Me = n;
        break;
      }
      Me = t.return;
    }
  }
  function Au(e) {
    for (; Me !== null; ) {
      var t = Me;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var n = t.return;
            try {
              fo(4, t);
            } catch (A) {
              ft(t, n, A);
            }
            break;
          case 1:
            var r = t.stateNode;
            if (typeof r.componentDidMount == "function") {
              var a = t.return;
              try {
                r.componentDidMount();
              } catch (A) {
                ft(t, a, A);
              }
            }
            var c = t.return;
            try {
              es(t);
            } catch (A) {
              ft(t, c, A);
            }
            break;
          case 5:
            var p = t.return;
            try {
              es(t);
            } catch (A) {
              ft(t, p, A);
            }
        }
      } catch (A) {
        ft(t, t.return, A);
      }
      if (t === e) {
        Me = null;
        break;
      }
      var L = t.sibling;
      if (L !== null) {
        L.return = t.return, Me = L;
        break;
      }
      Me = t.return;
    }
  }
  var nf = Math.ceil, mo = P.ReactCurrentDispatcher, rs = P.ReactCurrentOwner, kn = P.ReactCurrentBatchConfig, Qe = 0, Tt = null, yt = null, Pt = 0, un = 0, Ki = xr(0), bt = 0, wa = null, hi = 0, po = 0, is = 0, ka = null, en = null, as = 0, Hi = 1 / 0, ur = null, go = !1, os = null, Br = null, yo = !1, zr = null, vo = 0, ba = 0, ls = null, wo = -1, ko = 0;
  function Ht() {
    return (Qe & 6) !== 0 ? ut() : wo !== -1 ? wo : wo = ut();
  }
  function Dr(e) {
    return (e.mode & 1) === 0 ? 1 : (Qe & 2) !== 0 && Pt !== 0 ? Pt & -Pt : jh.transition !== null ? (ko === 0 && (ko = Zr()), ko) : (e = tt, e !== 0 || (e = window.event, e = e === void 0 ? 16 : Xi(e.type)), e);
  }
  function Pn(e, t, n, r) {
    if (50 < ba) throw ba = 0, ls = null, Error(l(185));
    Fn(e, n, r), ((Qe & 2) === 0 || e !== Tt) && (e === Tt && ((Qe & 2) === 0 && (po |= n), bt === 4 && Fr(e, Pt)), tn(e, r), n === 1 && Qe === 0 && (t.mode & 1) === 0 && (Hi = ut() + 500, qa && Rr()));
  }
  function tn(e, t) {
    var n = e.callbackNode;
    Aa(e, t);
    var r = br(e, e === Tt ? Pt : 0);
    if (r === 0) n !== null && vr(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = r & -r, e.callbackPriority !== t) {
      if (n != null && vr(n), t === 1) e.tag === 0 ? Fh(zu.bind(null, e)) : bc(zu.bind(null, e)), Ah(function() {
        (Qe & 6) === 0 && Rr();
      }), n = null;
      else {
        switch (Ba(r)) {
          case 1:
            n = $r;
            break;
          case 4:
            n = qr;
            break;
          case 16:
            n = Wr;
            break;
          case 536870912:
            n = Ra;
            break;
          default:
            n = Wr;
        }
        n = Vu(n, Bu.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = n;
    }
  }
  function Bu(e, t) {
    if (wo = -1, ko = 0, (Qe & 6) !== 0) throw Error(l(327));
    var n = e.callbackNode;
    if (Vi() && e.callbackNode !== n) return null;
    var r = br(e, e === Tt ? Pt : 0);
    if (r === 0) return null;
    if ((r & 30) !== 0 || (r & e.expiredLanes) !== 0 || t) t = bo(e, r);
    else {
      t = r;
      var a = Qe;
      Qe |= 2;
      var c = Fu();
      (Tt !== e || Pt !== t) && (ur = null, Hi = ut() + 500, mi(e, t));
      do
        try {
          of();
          break;
        } catch (L) {
          Du(e, L);
        }
      while (!0);
      Cl(), mo.current = c, Qe = a, yt !== null ? t = 0 : (Tt = null, Pt = 0, t = bt);
    }
    if (t !== 0) {
      if (t === 2 && (a = Xr(e), a !== 0 && (r = a, t = ss(e, a))), t === 1) throw n = wa, mi(e, 0), Fr(e, r), tn(e, ut()), n;
      if (t === 6) Fr(e, r);
      else {
        if (a = e.current.alternate, (r & 30) === 0 && !rf(a) && (t = bo(e, r), t === 2 && (c = Xr(e), c !== 0 && (r = c, t = ss(e, c))), t === 1)) throw n = wa, mi(e, 0), Fr(e, r), tn(e, ut()), n;
        switch (e.finishedWork = a, e.finishedLanes = r, t) {
          case 0:
          case 1:
            throw Error(l(345));
          case 2:
            pi(e, en, ur);
            break;
          case 3:
            if (Fr(e, r), (r & 130023424) === r && (t = as + 500 - ut(), 10 < t)) {
              if (br(e, 0) !== 0) break;
              if (a = e.suspendedLanes, (a & r) !== r) {
                Ht(), e.pingedLanes |= e.suspendedLanes & a;
                break;
              }
              e.timeoutHandle = ml(pi.bind(null, e, en, ur), t);
              break;
            }
            pi(e, en, ur);
            break;
          case 4:
            if (Fr(e, r), (r & 4194240) === r) break;
            for (t = e.eventTimes, a = -1; 0 < r; ) {
              var p = 31 - on(r);
              c = 1 << p, p = t[p], p > a && (a = p), r &= ~c;
            }
            if (r = a, r = ut() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * nf(r / 1960)) - r, 10 < r) {
              e.timeoutHandle = ml(pi.bind(null, e, en, ur), r);
              break;
            }
            pi(e, en, ur);
            break;
          case 5:
            pi(e, en, ur);
            break;
          default:
            throw Error(l(329));
        }
      }
    }
    return tn(e, ut()), e.callbackNode === n ? Bu.bind(null, e) : null;
  }
  function ss(e, t) {
    var n = ka;
    return e.current.memoizedState.isDehydrated && (mi(e, t).flags |= 256), e = bo(e, t), e !== 2 && (t = en, en = n, t !== null && cs(t)), e;
  }
  function cs(e) {
    en === null ? en = e : en.push.apply(en, e);
  }
  function rf(e) {
    for (var t = e; ; ) {
      if (t.flags & 16384) {
        var n = t.updateQueue;
        if (n !== null && (n = n.stores, n !== null)) for (var r = 0; r < n.length; r++) {
          var a = n[r], c = a.getSnapshot;
          a = a.value;
          try {
            if (!Cn(c(), a)) return !1;
          } catch {
            return !1;
          }
        }
      }
      if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
      else {
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    }
    return !0;
  }
  function Fr(e, t) {
    for (t &= ~is, t &= ~po, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var n = 31 - on(t), r = 1 << n;
      e[n] = -1, t &= ~r;
    }
  }
  function zu(e) {
    if ((Qe & 6) !== 0) throw Error(l(327));
    Vi();
    var t = br(e, 0);
    if ((t & 1) === 0) return tn(e, ut()), null;
    var n = bo(e, t);
    if (e.tag !== 0 && n === 2) {
      var r = Xr(e);
      r !== 0 && (t = r, n = ss(e, r));
    }
    if (n === 1) throw n = wa, mi(e, 0), Fr(e, t), tn(e, ut()), n;
    if (n === 6) throw Error(l(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, pi(e, en, ur), tn(e, ut()), null;
  }
  function us(e, t) {
    var n = Qe;
    Qe |= 1;
    try {
      return e(t);
    } finally {
      Qe = n, Qe === 0 && (Hi = ut() + 500, qa && Rr());
    }
  }
  function fi(e) {
    zr !== null && zr.tag === 0 && (Qe & 6) === 0 && Vi();
    var t = Qe;
    Qe |= 1;
    var n = kn.transition, r = tt;
    try {
      if (kn.transition = null, tt = 1, e) return e();
    } finally {
      tt = r, kn.transition = n, Qe = t, (Qe & 6) === 0 && Rr();
    }
  }
  function ds() {
    un = Ki.current, lt(Ki);
  }
  function mi(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, Ih(n)), yt !== null) for (n = yt.return; n !== null; ) {
      var r = n;
      switch (kl(r), r.tag) {
        case 1:
          r = r.type.childContextTypes, r != null && Ya();
          break;
        case 3:
          ji(), lt(Qt), lt(zt), Il();
          break;
        case 5:
          Rl(r);
          break;
        case 4:
          ji();
          break;
        case 13:
          lt(dt);
          break;
        case 19:
          lt(dt);
          break;
        case 10:
          Ll(r.type._context);
          break;
        case 22:
        case 23:
          ds();
      }
      n = n.return;
    }
    if (Tt = e, yt = e = jr(e.current, null), Pt = un = t, bt = 0, wa = null, is = po = hi = 0, en = ka = null, ci !== null) {
      for (t = 0; t < ci.length; t++) if (n = ci[t], r = n.interleaved, r !== null) {
        n.interleaved = null;
        var a = r.next, c = n.pending;
        if (c !== null) {
          var p = c.next;
          c.next = a, r.next = p;
        }
        n.pending = r;
      }
      ci = null;
    }
    return e;
  }
  function Du(e, t) {
    do {
      var n = yt;
      try {
        if (Cl(), ro.current = lo, io) {
          for (var r = ht.memoizedState; r !== null; ) {
            var a = r.queue;
            a !== null && (a.pending = null), r = r.next;
          }
          io = !1;
        }
        if (di = 0, Et = kt = ht = null, fa = !1, ma = 0, rs.current = null, n === null || n.return === null) {
          bt = 1, wa = t, yt = null;
          break;
        }
        e: {
          var c = e, p = n.return, L = n, A = t;
          if (t = Pt, L.flags |= 32768, A !== null && typeof A == "object" && typeof A.then == "function") {
            var $ = A, oe = L, le = oe.tag;
            if ((oe.mode & 1) === 0 && (le === 0 || le === 11 || le === 15)) {
              var ie = oe.alternate;
              ie ? (oe.updateQueue = ie.updateQueue, oe.memoizedState = ie.memoizedState, oe.lanes = ie.lanes) : (oe.updateQueue = null, oe.memoizedState = null);
            }
            var Te = su(p);
            if (Te !== null) {
              Te.flags &= -257, cu(Te, p, L, c, t), Te.mode & 1 && lu(c, $, t), t = Te, A = $;
              var Ne = t.updateQueue;
              if (Ne === null) {
                var Oe = /* @__PURE__ */ new Set();
                Oe.add(A), t.updateQueue = Oe;
              } else Ne.add(A);
              break e;
            } else {
              if ((t & 1) === 0) {
                lu(c, $, t), hs();
                break e;
              }
              A = Error(l(426));
            }
          } else if (st && L.mode & 1) {
            var mt = su(p);
            if (mt !== null) {
              (mt.flags & 65536) === 0 && (mt.flags |= 256), cu(mt, p, L, c, t), El(_i(A, L));
              break e;
            }
          }
          c = A = _i(A, L), bt !== 4 && (bt = 2), ka === null ? ka = [c] : ka.push(c), c = p;
          do {
            switch (c.tag) {
              case 3:
                c.flags |= 65536, t &= -t, c.lanes |= t;
                var H = au(c, A, t);
                Oc(c, H);
                break e;
              case 1:
                L = A;
                var z = c.type, Y = c.stateNode;
                if ((c.flags & 128) === 0 && (typeof z.getDerivedStateFromError == "function" || Y !== null && typeof Y.componentDidCatch == "function" && (Br === null || !Br.has(Y)))) {
                  c.flags |= 65536, t &= -t, c.lanes |= t;
                  var de = ou(c, L, t);
                  Oc(c, de);
                  break e;
                }
            }
            c = c.return;
          } while (c !== null);
        }
        _u(n);
      } catch (Ae) {
        t = Ae, yt === n && n !== null && (yt = n = n.return);
        continue;
      }
      break;
    } while (!0);
  }
  function Fu() {
    var e = mo.current;
    return mo.current = lo, e === null ? lo : e;
  }
  function hs() {
    (bt === 0 || bt === 3 || bt === 2) && (bt = 4), Tt === null || (hi & 268435455) === 0 && (po & 268435455) === 0 || Fr(Tt, Pt);
  }
  function bo(e, t) {
    var n = Qe;
    Qe |= 2;
    var r = Fu();
    (Tt !== e || Pt !== t) && (ur = null, mi(e, t));
    do
      try {
        af();
        break;
      } catch (a) {
        Du(e, a);
      }
    while (!0);
    if (Cl(), Qe = n, mo.current = r, yt !== null) throw Error(l(261));
    return Tt = null, Pt = 0, bt;
  }
  function af() {
    for (; yt !== null; ) ju(yt);
  }
  function of() {
    for (; yt !== null && !Jn(); ) ju(yt);
  }
  function ju(e) {
    var t = Hu(e.alternate, e, un);
    e.memoizedProps = e.pendingProps, t === null ? _u(e) : yt = t, rs.current = null;
  }
  function _u(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (n = Qh(n, t, un), n !== null) {
          yt = n;
          return;
        }
      } else {
        if (n = Xh(n, t), n !== null) {
          n.flags &= 32767, yt = n;
          return;
        }
        if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
        else {
          bt = 6, yt = null;
          return;
        }
      }
      if (t = t.sibling, t !== null) {
        yt = t;
        return;
      }
      yt = t = e;
    } while (t !== null);
    bt === 0 && (bt = 5);
  }
  function pi(e, t, n) {
    var r = tt, a = kn.transition;
    try {
      kn.transition = null, tt = 1, lf(e, t, n, r);
    } finally {
      kn.transition = a, tt = r;
    }
    return null;
  }
  function lf(e, t, n, r) {
    do
      Vi();
    while (zr !== null);
    if ((Qe & 6) !== 0) throw Error(l(327));
    n = e.finishedWork;
    var a = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(l(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var c = n.lanes | n.childLanes;
    if (Wo(e, c), e === Tt && (yt = Tt = null, Pt = 0), (n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0 || yo || (yo = !0, Vu(Wr, function() {
      return Vi(), null;
    })), c = (n.flags & 15990) !== 0, (n.subtreeFlags & 15990) !== 0 || c) {
      c = kn.transition, kn.transition = null;
      var p = tt;
      tt = 1;
      var L = Qe;
      Qe |= 4, rs.current = null, ef(e, n), Pu(n, e), Lh(hl), tr = !!dl, hl = dl = null, e.current = n, tf(n), $o(), Qe = L, tt = p, kn.transition = c;
    } else e.current = n;
    if (yo && (yo = !1, zr = e, vo = a), c = e.pendingLanes, c === 0 && (Br = null), Oa(n.stateNode), tn(e, ut()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) a = t[n], r(a.value, { componentStack: a.stack, digest: a.digest });
    if (go) throw go = !1, e = os, os = null, e;
    return (vo & 1) !== 0 && e.tag !== 0 && Vi(), c = e.pendingLanes, (c & 1) !== 0 ? e === ls ? ba++ : (ba = 0, ls = e) : ba = 0, Rr(), null;
  }
  function Vi() {
    if (zr !== null) {
      var e = Ba(vo), t = kn.transition, n = tt;
      try {
        if (kn.transition = null, tt = 16 > e ? 16 : e, zr === null) var r = !1;
        else {
          if (e = zr, zr = null, vo = 0, (Qe & 6) !== 0) throw Error(l(331));
          var a = Qe;
          for (Qe |= 4, Me = e.current; Me !== null; ) {
            var c = Me, p = c.child;
            if ((Me.flags & 16) !== 0) {
              var L = c.deletions;
              if (L !== null) {
                for (var A = 0; A < L.length; A++) {
                  var $ = L[A];
                  for (Me = $; Me !== null; ) {
                    var oe = Me;
                    switch (oe.tag) {
                      case 0:
                      case 11:
                      case 15:
                        va(8, oe, c);
                    }
                    var le = oe.child;
                    if (le !== null) le.return = oe, Me = le;
                    else for (; Me !== null; ) {
                      oe = Me;
                      var ie = oe.sibling, Te = oe.return;
                      if (Cu(oe), oe === $) {
                        Me = null;
                        break;
                      }
                      if (ie !== null) {
                        ie.return = Te, Me = ie;
                        break;
                      }
                      Me = Te;
                    }
                  }
                }
                var Ne = c.alternate;
                if (Ne !== null) {
                  var Oe = Ne.child;
                  if (Oe !== null) {
                    Ne.child = null;
                    do {
                      var mt = Oe.sibling;
                      Oe.sibling = null, Oe = mt;
                    } while (Oe !== null);
                  }
                }
                Me = c;
              }
            }
            if ((c.subtreeFlags & 2064) !== 0 && p !== null) p.return = c, Me = p;
            else e: for (; Me !== null; ) {
              if (c = Me, (c.flags & 2048) !== 0) switch (c.tag) {
                case 0:
                case 11:
                case 15:
                  va(9, c, c.return);
              }
              var H = c.sibling;
              if (H !== null) {
                H.return = c.return, Me = H;
                break e;
              }
              Me = c.return;
            }
          }
          var z = e.current;
          for (Me = z; Me !== null; ) {
            p = Me;
            var Y = p.child;
            if ((p.subtreeFlags & 2064) !== 0 && Y !== null) Y.return = p, Me = Y;
            else e: for (p = z; Me !== null; ) {
              if (L = Me, (L.flags & 2048) !== 0) try {
                switch (L.tag) {
                  case 0:
                  case 11:
                  case 15:
                    fo(9, L);
                }
              } catch (Ae) {
                ft(L, L.return, Ae);
              }
              if (L === p) {
                Me = null;
                break e;
              }
              var de = L.sibling;
              if (de !== null) {
                de.return = L.return, Me = de;
                break e;
              }
              Me = L.return;
            }
          }
          if (Qe = a, Rr(), Ot && typeof Ot.onPostCommitFiberRoot == "function") try {
            Ot.onPostCommitFiberRoot(Gr, e);
          } catch {
          }
          r = !0;
        }
        return r;
      } finally {
        tt = n, kn.transition = t;
      }
    }
    return !1;
  }
  function Uu(e, t, n) {
    t = _i(n, t), t = au(e, t, 1), e = Ir(e, t, 1), t = Ht(), e !== null && (Fn(e, 1, t), tn(e, t));
  }
  function ft(e, t, n) {
    if (e.tag === 3) Uu(e, e, n);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        Uu(t, e, n);
        break;
      } else if (t.tag === 1) {
        var r = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (Br === null || !Br.has(r))) {
          e = _i(n, e), e = ou(t, e, 1), t = Ir(t, e, 1), e = Ht(), t !== null && (Fn(t, 1, e), tn(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function sf(e, t, n) {
    var r = e.pingCache;
    r !== null && r.delete(t), t = Ht(), e.pingedLanes |= e.suspendedLanes & n, Tt === e && (Pt & n) === n && (bt === 4 || bt === 3 && (Pt & 130023424) === Pt && 500 > ut() - as ? mi(e, 0) : is |= n), tn(e, t);
  }
  function Ku(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = Qr, Qr <<= 1, (Qr & 130023424) === 0 && (Qr = 4194304)));
    var n = Ht();
    e = lr(e, t), e !== null && (Fn(e, t, n), tn(e, n));
  }
  function cf(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), Ku(e, n);
  }
  function uf(e, t) {
    var n = 0;
    switch (e.tag) {
      case 13:
        var r = e.stateNode, a = e.memoizedState;
        a !== null && (n = a.retryLane);
        break;
      case 19:
        r = e.stateNode;
        break;
      default:
        throw Error(l(314));
    }
    r !== null && r.delete(t), Ku(e, n);
  }
  var Hu;
  Hu = function(e, t, n) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || Qt.current) Zt = !0;
    else {
      if ((e.lanes & n) === 0 && (t.flags & 128) === 0) return Zt = !1, Jh(e, t, n);
      Zt = (e.flags & 131072) !== 0;
    }
    else Zt = !1, st && (t.flags & 1048576) !== 0 && Sc(t, Ga, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var r = t.type;
        uo(e, t), e = t.pendingProps;
        var a = Oi(t, zt.current);
        Fi(t, n), a = zl(null, t, r, e, a, n);
        var c = Dl();
        return t.flags |= 1, typeof a == "object" && a !== null && typeof a.render == "function" && a.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, Xt(r) ? (c = !0, $a(t)) : c = !1, t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, xl(t), a.updater = so, t.stateNode = a, a._reactInternals = t, Hl(t, r, e, n), t = ql(null, t, r, !0, c, n)) : (t.tag = 0, st && c && wl(t), Kt(null, t, a, n), t = t.child), t;
      case 16:
        r = t.elementType;
        e: {
          switch (uo(e, t), e = t.pendingProps, a = r._init, r = a(r._payload), t.type = r, a = t.tag = hf(r), e = Mn(r, e), a) {
            case 0:
              t = $l(null, t, r, e, n);
              break e;
            case 1:
              t = pu(null, t, r, e, n);
              break e;
            case 11:
              t = uu(null, t, r, e, n);
              break e;
            case 14:
              t = du(null, t, r, Mn(r.type, e), n);
              break e;
          }
          throw Error(l(
            306,
            r,
            ""
          ));
        }
        return t;
      case 0:
        return r = t.type, a = t.pendingProps, a = t.elementType === r ? a : Mn(r, a), $l(e, t, r, a, n);
      case 1:
        return r = t.type, a = t.pendingProps, a = t.elementType === r ? a : Mn(r, a), pu(e, t, r, a, n);
      case 3:
        e: {
          if (gu(t), e === null) throw Error(l(387));
          r = t.pendingProps, c = t.memoizedState, a = c.element, Rc(e, t), to(t, r, null, n);
          var p = t.memoizedState;
          if (r = p.element, c.isDehydrated) if (c = { element: r, isDehydrated: !1, cache: p.cache, pendingSuspenseBoundaries: p.pendingSuspenseBoundaries, transitions: p.transitions }, t.updateQueue.baseState = c, t.memoizedState = c, t.flags & 256) {
            a = _i(Error(l(423)), t), t = yu(e, t, r, n, a);
            break e;
          } else if (r !== a) {
            a = _i(Error(l(424)), t), t = yu(e, t, r, n, a);
            break e;
          } else for (cn = Nr(t.stateNode.containerInfo.firstChild), sn = t, st = !0, Ln = null, n = xc(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
          else {
            if (Bi(), r === a) {
              t = cr(e, t, n);
              break e;
            }
            Kt(e, t, r, n);
          }
          t = t.child;
        }
        return t;
      case 5:
        return Ac(t), e === null && Sl(t), r = t.type, a = t.pendingProps, c = e !== null ? e.memoizedProps : null, p = a.children, fl(r, a) ? p = null : c !== null && fl(r, c) && (t.flags |= 32), mu(e, t), Kt(e, t, p, n), t.child;
      case 6:
        return e === null && Sl(t), null;
      case 13:
        return vu(e, t, n);
      case 4:
        return Pl(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = zi(t, null, r, n) : Kt(e, t, r, n), t.child;
      case 11:
        return r = t.type, a = t.pendingProps, a = t.elementType === r ? a : Mn(r, a), uu(e, t, r, a, n);
      case 7:
        return Kt(e, t, t.pendingProps, n), t.child;
      case 8:
        return Kt(e, t, t.pendingProps.children, n), t.child;
      case 12:
        return Kt(e, t, t.pendingProps.children, n), t.child;
      case 10:
        e: {
          if (r = t.type._context, a = t.pendingProps, c = t.memoizedProps, p = a.value, it(Xa, r._currentValue), r._currentValue = p, c !== null) if (Cn(c.value, p)) {
            if (c.children === a.children && !Qt.current) {
              t = cr(e, t, n);
              break e;
            }
          } else for (c = t.child, c !== null && (c.return = t); c !== null; ) {
            var L = c.dependencies;
            if (L !== null) {
              p = c.child;
              for (var A = L.firstContext; A !== null; ) {
                if (A.context === r) {
                  if (c.tag === 1) {
                    A = sr(-1, n & -n), A.tag = 2;
                    var $ = c.updateQueue;
                    if ($ !== null) {
                      $ = $.shared;
                      var oe = $.pending;
                      oe === null ? A.next = A : (A.next = oe.next, oe.next = A), $.pending = A;
                    }
                  }
                  c.lanes |= n, A = c.alternate, A !== null && (A.lanes |= n), Ml(
                    c.return,
                    n,
                    t
                  ), L.lanes |= n;
                  break;
                }
                A = A.next;
              }
            } else if (c.tag === 10) p = c.type === t.type ? null : c.child;
            else if (c.tag === 18) {
              if (p = c.return, p === null) throw Error(l(341));
              p.lanes |= n, L = p.alternate, L !== null && (L.lanes |= n), Ml(p, n, t), p = c.sibling;
            } else p = c.child;
            if (p !== null) p.return = c;
            else for (p = c; p !== null; ) {
              if (p === t) {
                p = null;
                break;
              }
              if (c = p.sibling, c !== null) {
                c.return = p.return, p = c;
                break;
              }
              p = p.return;
            }
            c = p;
          }
          Kt(e, t, a.children, n), t = t.child;
        }
        return t;
      case 9:
        return a = t.type, r = t.pendingProps.children, Fi(t, n), a = vn(a), r = r(a), t.flags |= 1, Kt(e, t, r, n), t.child;
      case 14:
        return r = t.type, a = Mn(r, t.pendingProps), a = Mn(r.type, a), du(e, t, r, a, n);
      case 15:
        return hu(e, t, t.type, t.pendingProps, n);
      case 17:
        return r = t.type, a = t.pendingProps, a = t.elementType === r ? a : Mn(r, a), uo(e, t), t.tag = 1, Xt(r) ? (e = !0, $a(t)) : e = !1, Fi(t, n), ru(t, r, a), Hl(t, r, a, n), ql(null, t, r, !0, e, n);
      case 19:
        return ku(e, t, n);
      case 22:
        return fu(e, t, n);
    }
    throw Error(l(156, t.tag));
  };
  function Vu(e, t) {
    return yr(e, t);
  }
  function df(e, t, n, r) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function bn(e, t, n, r) {
    return new df(e, t, n, r);
  }
  function fs(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function hf(e) {
    if (typeof e == "function") return fs(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === te) return 11;
      if (e === re) return 14;
    }
    return 2;
  }
  function jr(e, t) {
    var n = e.alternate;
    return n === null ? (n = bn(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
  }
  function So(e, t, n, r, a, c) {
    var p = 2;
    if (r = e, typeof e == "function") fs(e) && (p = 1);
    else if (typeof e == "string") p = 5;
    else e: switch (e) {
      case K:
        return gi(n.children, a, c, t);
      case Z:
        p = 8, a |= 8;
        break;
      case X:
        return e = bn(12, n, t, a | 2), e.elementType = X, e.lanes = c, e;
      case W:
        return e = bn(13, n, t, a), e.elementType = W, e.lanes = c, e;
      case J:
        return e = bn(19, n, t, a), e.elementType = J, e.lanes = c, e;
      case j:
        return Eo(n, a, c, t);
      default:
        if (typeof e == "object" && e !== null) switch (e.$$typeof) {
          case he:
            p = 10;
            break e;
          case fe:
            p = 9;
            break e;
          case te:
            p = 11;
            break e;
          case re:
            p = 14;
            break e;
          case ne:
            p = 16, r = null;
            break e;
        }
        throw Error(l(130, e == null ? e : typeof e, ""));
    }
    return t = bn(p, n, t, a), t.elementType = e, t.type = r, t.lanes = c, t;
  }
  function gi(e, t, n, r) {
    return e = bn(7, e, r, t), e.lanes = n, e;
  }
  function Eo(e, t, n, r) {
    return e = bn(22, e, r, t), e.elementType = j, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
  }
  function ms(e, t, n) {
    return e = bn(6, e, null, t), e.lanes = n, e;
  }
  function ps(e, t, n) {
    return t = bn(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function ff(e, t, n, r, a) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Gi(0), this.expirationTimes = Gi(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Gi(0), this.identifierPrefix = r, this.onRecoverableError = a, this.mutableSourceEagerHydrationData = null;
  }
  function gs(e, t, n, r, a, c, p, L, A) {
    return e = new ff(e, t, n, L, A), t === 1 ? (t = 1, c === !0 && (t |= 8)) : t = 0, c = bn(3, null, null, t), e.current = c, c.stateNode = e, c.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, xl(c), e;
  }
  function mf(e, t, n) {
    var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: D, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
  }
  function Yu(e) {
    if (!e) return Pr;
    e = e._reactInternals;
    e: {
      if (Wt(e) !== e || e.tag !== 1) throw Error(l(170));
      var t = e;
      do {
        switch (t.tag) {
          case 3:
            t = t.stateNode.context;
            break e;
          case 1:
            if (Xt(t.type)) {
              t = t.stateNode.__reactInternalMemoizedMergedChildContext;
              break e;
            }
        }
        t = t.return;
      } while (t !== null);
      throw Error(l(171));
    }
    if (e.tag === 1) {
      var n = e.type;
      if (Xt(n)) return wc(e, n, t);
    }
    return t;
  }
  function $u(e, t, n, r, a, c, p, L, A) {
    return e = gs(n, r, !0, e, a, c, p, L, A), e.context = Yu(null), n = e.current, r = Ht(), a = Dr(n), c = sr(r, a), c.callback = t ?? null, Ir(n, c, a), e.current.lanes = a, Fn(e, a, r), tn(e, r), e;
  }
  function To(e, t, n, r) {
    var a = t.current, c = Ht(), p = Dr(a);
    return n = Yu(n), t.context === null ? t.context = n : t.pendingContext = n, t = sr(c, p), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = Ir(a, t, p), e !== null && (Pn(e, a, p, c), eo(e, a, p)), p;
  }
  function Co(e) {
    return e = e.current, e.child ? (e.child.tag === 5, e.child.stateNode) : null;
  }
  function qu(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function ys(e, t) {
    qu(e, t), (e = e.alternate) && qu(e, t);
  }
  function pf() {
    return null;
  }
  var Wu = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function vs(e) {
    this._internalRoot = e;
  }
  Lo.prototype.render = vs.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(l(409));
    To(e, t, null, null);
  }, Lo.prototype.unmount = vs.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      fi(function() {
        To(null, e, null, null);
      }), t[rr] = null;
    }
  };
  function Lo(e) {
    this._internalRoot = e;
  }
  Lo.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Sr();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < Jt.length && t !== 0 && t < Jt[n].priority; n++) ;
      Jt.splice(n, 0, e), n === 0 && Zn(e);
    }
  };
  function ws(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function Mo(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function Gu() {
  }
  function gf(e, t, n, r, a) {
    if (a) {
      if (typeof r == "function") {
        var c = r;
        r = function() {
          var $ = Co(p);
          c.call($);
        };
      }
      var p = $u(t, r, e, 0, null, !1, !1, "", Gu);
      return e._reactRootContainer = p, e[rr] = p.current, aa(e.nodeType === 8 ? e.parentNode : e), fi(), p;
    }
    for (; a = e.lastChild; ) e.removeChild(a);
    if (typeof r == "function") {
      var L = r;
      r = function() {
        var $ = Co(A);
        L.call($);
      };
    }
    var A = gs(e, 0, !1, null, null, !1, !1, "", Gu);
    return e._reactRootContainer = A, e[rr] = A.current, aa(e.nodeType === 8 ? e.parentNode : e), fi(function() {
      To(t, A, n, r);
    }), A;
  }
  function No(e, t, n, r, a) {
    var c = n._reactRootContainer;
    if (c) {
      var p = c;
      if (typeof a == "function") {
        var L = a;
        a = function() {
          var A = Co(p);
          L.call(A);
        };
      }
      To(t, p, e, a);
    } else p = gf(n, t, e, a, r);
    return Co(p);
  }
  Nt = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = kr(t.pendingLanes);
          n !== 0 && (Xn(t, n | 1), tn(t, ut()), (Qe & 6) === 0 && (Hi = ut() + 500, Rr()));
        }
        break;
      case 13:
        fi(function() {
          var r = lr(e, 1);
          if (r !== null) {
            var a = Ht();
            Pn(r, e, 1, a);
          }
        }), ys(e, 1);
    }
  }, ei = function(e) {
    if (e.tag === 13) {
      var t = lr(e, 134217728);
      if (t !== null) {
        var n = Ht();
        Pn(t, e, 134217728, n);
      }
      ys(e, 134217728);
    }
  }, ti = function(e) {
    if (e.tag === 13) {
      var t = Dr(e), n = lr(e, t);
      if (n !== null) {
        var r = Ht();
        Pn(n, e, t, r);
      }
      ys(e, t);
    }
  }, Sr = function() {
    return tt;
  }, ki = function(e, t) {
    var n = tt;
    try {
      return tt = e, t();
    } finally {
      tt = n;
    }
  }, Ut = function(e, t, n) {
    switch (t) {
      case "input":
        if (Ue(e, n), t = n.name, n.type === "radio" && t != null) {
          for (n = e; n.parentNode; ) n = n.parentNode;
          for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
            var r = n[t];
            if (r !== e && r.form === e.form) {
              var a = Va(r);
              if (!a) throw Error(l(90));
              Ge(r), Ue(r, a);
            }
          }
        }
        break;
      case "textarea":
        Xe(e, n);
        break;
      case "select":
        t = n.value, t != null && Re(e, !!n.multiple, t, !1);
    }
  }, Je = us, vt = fi;
  var yf = { usingClientEntryPoint: !1, Events: [sa, Pi, Va, Ce, ge, us] }, Sa = { findFiberByHostInstance: ai, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, vf = { bundleType: Sa.bundleType, version: Sa.version, rendererPackageName: Sa.rendererPackageName, rendererConfig: Sa.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: P.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = xa(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: Sa.findFiberByHostInstance || pf, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var xo = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!xo.isDisabled && xo.supportsFiber) try {
      Gr = xo.inject(vf), Ot = xo;
    } catch {
    }
  }
  return nn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = yf, nn.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!ws(t)) throw Error(l(200));
    return mf(e, t, null, n);
  }, nn.createRoot = function(e, t) {
    if (!ws(e)) throw Error(l(299));
    var n = !1, r = "", a = Wu;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (a = t.onRecoverableError)), t = gs(e, 1, !1, null, null, n, !1, r, a), e[rr] = t.current, aa(e.nodeType === 8 ? e.parentNode : e), new vs(t);
  }, nn.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(l(188)) : (e = Object.keys(e).join(","), Error(l(268, e)));
    return e = xa(t), e = e === null ? null : e.stateNode, e;
  }, nn.flushSync = function(e) {
    return fi(e);
  }, nn.hydrate = function(e, t, n) {
    if (!Mo(t)) throw Error(l(200));
    return No(null, e, t, !0, n);
  }, nn.hydrateRoot = function(e, t, n) {
    if (!ws(e)) throw Error(l(405));
    var r = n != null && n.hydratedSources || null, a = !1, c = "", p = Wu;
    if (n != null && (n.unstable_strictMode === !0 && (a = !0), n.identifierPrefix !== void 0 && (c = n.identifierPrefix), n.onRecoverableError !== void 0 && (p = n.onRecoverableError)), t = $u(t, null, e, 1, n ?? null, a, !1, c, p), e[rr] = t.current, aa(e), r) for (e = 0; e < r.length; e++) n = r[e], a = n._getVersion, a = a(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, a] : t.mutableSourceEagerHydrationData.push(
      n,
      a
    );
    return new Lo(t);
  }, nn.render = function(e, t, n) {
    if (!Mo(t)) throw Error(l(200));
    return No(null, e, t, !1, n);
  }, nn.unmountComponentAtNode = function(e) {
    if (!Mo(e)) throw Error(l(40));
    return e._reactRootContainer ? (fi(function() {
      No(null, null, e, !1, function() {
        e._reactRootContainer = null, e[rr] = null;
      });
    }), !0) : !1;
  }, nn.unstable_batchedUpdates = us, nn.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
    if (!Mo(n)) throw Error(l(200));
    if (e == null || e._reactInternals === void 0) throw Error(l(38));
    return No(e, t, n, !1, r);
  }, nn.version = "18.3.1-next-f1338f8080-20240426", nn;
}
var od;
function Td() {
  if (od) return bs.exports;
  od = 1;
  function i() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i);
      } catch (o) {
        console.error(o);
      }
  }
  return i(), bs.exports = tm(), bs.exports;
}
var ld;
function nm() {
  if (ld) return Oo;
  ld = 1;
  var i = Td();
  return Oo.createRoot = i.createRoot, Oo.hydrateRoot = i.hydrateRoot, Oo;
}
var rm = nm();
const Do = /* @__PURE__ */ new Map();
function Lt(i, o, l) {
  if (!o) return;
  const s = Do.get(i);
  if (s?.element === o) return;
  s?.root.unmount();
  const h = rm.createRoot(o);
  Do.set(i, {
    element: o,
    root: h
  }), h.render(l);
}
function im() {
  for (const {
    root: i
  } of [...Do.values()].reverse()) i.unmount();
  Do.clear();
}
const Ur = (i) => !!i && typeof i == "object" && !Array.isArray(i), Cd = (i) => Ur(i) && (!!i.mc || typeof i.url == "string"), Ts = (i) => Ur(i) && typeof i.libraryId == "string" && typeof i.url == "string", Ta = (i) => Math.max(-12, Math.min(12, Math.round(Number(i) || 0))), Io = (i, o = 0) => Number.isFinite(Number(i)) ? Number(i) : o;
function am(i) {
  return Cd(i) ? {
    ...i,
    title: String(i.title || i.url || "").slice(0, 512),
    memo: String(i.memo || "").slice(0, 4096),
    lrc: String(i.lrc || ""),
    s: Math.max(0, Io(i.s)),
    e: i.e == null ? null : Io(i.e, null),
    off: Io(i.off),
    pitch: Ta(i.pitch),
    dur: i.dur == null ? null : Io(i.dur, null)
  } : null;
}
const om = (i) => Array.isArray(i) ? i.map(am).filter(Boolean) : [], lm = (i, o) => i === "_L" ? void 0 : o, Ld = (i) => JSON.stringify(i, lm), Rs = (i) => JSON.parse(Ld(i)), Os = Object.freeze(["lfont", "lfc", "lsz", "lcol", "lfx", "lshape", "lbgmode", "ltheme", "lclassiccolor", "lmpart", "lmenter", "lmdens"]), sm = Object.freeze([
  "motion-starlit",
  "motion-golddust",
  "motion-snowwave",
  "motion-bubblewave",
  "motion-rainspark",
  "motion-vertical",
  "motion-flow",
  "motion-fireflies",
  "motion-embers",
  "motion-sakura",
  "motion-pop",
  "motion-kinetic",
  "motion-neon"
]), cm = Object.freeze(["auto", "none", "starlight", "golddust", "snow", "bubbles", "rain", "petals", "fireflies", "embers", "notes", "confetti", "hearts"]), um = Object.freeze([
  "jizura",
  "karaoke-classic",
  "folia-classic",
  "folia-cadenza",
  "folia-partita",
  "folia-fume",
  "folia-tilt",
  "folia-claddagh",
  "folia-monet",
  "folia-diorama",
  "folia-pendolo",
  "folia-sonnet",
  "folia-tempera",
  "folia-lumiere",
  "tempera",
  "sonnet",
  "lumiere",
  "hanabi",
  "clean",
  "word-pop",
  "neon",
  "glitch",
  ...sm
]), sd = {
  lfx: um,
  lshape: ["auto", "wide", "tall"],
  lbgmode: ["transparent", "green"],
  ltheme: ["effect", "white", "cyan", "rose", "amber", "violet", "mint"],
  lmpart: cm
}, Is = Object.freeze({
  version: 1,
  lfont: "0",
  lfc: "",
  lsz: "64",
  lcol: "#ffffff",
  lfx: "jizura",
  lshape: "auto",
  lbgmode: "transparent",
  ltheme: "effect",
  lclassiccolor: "#2563eb",
  lmpart: "auto",
  lmenter: "auto",
  lmdens: "100",
  lbold: !0,
  centerFree: !1,
  themeSeed: 0
});
function Md(i, o = Is, { fontCount: l = 1 / 0 } = {}) {
  if (!Ur(i)) return null;
  const s = { ...Is, ...o, version: 1 };
  for (const h of Os) {
    let d = i[h];
    if (d != null)
      if (h === "lfx" && d === "folia-cappella" && (d = "folia-classic"), sd[h])
        sd[h].includes(String(d)) && (s[h] = String(d));
      else if (h === "lfont")
        /^\d+$/.test(String(d)) && Number(d) < l && (s[h] = String(Number(d)));
      else if (h === "lcol" || h === "lclassiccolor")
        /^#[a-f0-9]{6}$/i.test(d) && (s[h] = d);
      else if (h === "lmenter")
        /^(auto|enter\/[a-z0-9-]{1,40})$/.test(String(d)) && (s[h] = String(d));
      else if (h === "lmdens") {
        const g = Number(d);
        Number.isFinite(g) && (s[h] = String(Math.round(Math.max(0, Math.min(300, g)))));
      } else if (h === "lsz") {
        const g = Number(d);
        Number.isFinite(g) && (s[h] = String(Math.max(24, Math.min(160, g))));
      } else s[h] = String(d).slice(0, 120);
  }
  for (const h of ["lbold", "centerFree"]) typeof i[h] == "boolean" && (s[h] = i[h]);
  return Number.isFinite(Number(i.themeSeed)) && (s.themeSeed = Number(i.themeSeed) >>> 0), s;
}
function dm(i, o) {
  const l = Ur(i) ? i : {}, s = Md({ ...l, lfx: l.fxv ? l.lfx : "jizura" }, Is, o);
  return { ...l, ...s, cdn: l.cdn == null ? "5" : String(l.cdn), fxv: 1 };
}
const Yn = Object.freeze({
  setlist: "kpt2",
  outputSettings: "kpt_set",
  overlay: "manokaraOverlayV1",
  aspectLock: "manokaraOverlayAspectLock",
  theme: "manokaraTheme",
  language: "manokaraLanguage",
  preferKaraoke: "manokaraPreferKaraoke",
  recovery: "manokaraRecoveryV1"
});
function hm(i = () => globalThis.localStorage) {
  function o(g, y = null) {
    try {
      const m = i().getItem(g);
      return { value: m ?? y, status: m == null ? "missing" : "ok" };
    } catch (m) {
      return { value: y, status: "unavailable", error: m };
    }
  }
  function l(g, y, m = () => !0) {
    const E = o(g);
    if (E.status !== "ok") return { ...E, value: y };
    try {
      const R = JSON.parse(E.value);
      if (!m(R)) throw new Error("Invalid saved data");
      return { value: R, raw: E.value, status: "ok" };
    } catch (R) {
      return { value: y, raw: E.value, status: "invalid", error: R };
    }
  }
  function s(g, y) {
    try {
      return i().setItem(g, String(y)), { ok: !0 };
    } catch (m) {
      return { ok: !1, error: m };
    }
  }
  function h(g, y) {
    const m = l(Yn.recovery, { version: 1, entries: {} }, (R) => R?.version === 1 && R.entries && typeof R.entries == "object" && !Array.isArray(R.entries));
    if (m.status === "invalid" || m.status === "unavailable") throw m.error;
    if (m.value.entries[g]?.raw === y) return;
    const E = { version: 1, entries: { ...m.value.entries, [g]: { raw: y, savedAt: Date.now() } } };
    i().setItem(Yn.recovery, JSON.stringify(E));
  }
  function d(g, y, m = () => !0) {
    try {
      if (!m(y)) throw new Error("Invalid data to save");
      const E = Ld(y);
      if (E === void 0) throw new Error("Data is not serializable");
      const R = l(g, null, m);
      if (R.status === "unavailable") throw R.error;
      return R.status === "invalid" && h(g, R.raw), i().setItem(g, E), { ok: !0 };
    } catch (E) {
      return { ok: !1, error: E };
    }
  }
  return { readText: o, readJson: l, writeText: s, writeJson: d };
}
const dr = Object.freeze({ database: "manokara-library", version: 1, store: "songs", keyPath: "libraryId" });
function fm(i = () => globalThis.indexedDB) {
  let o = null, l = null, s = null, h = 0;
  function d() {
    if (o) return Promise.resolve(o);
    if (l) return l;
    const F = h, w = new Promise((T, C) => {
      let N, U = !1;
      const P = (x) => {
        U || (U = !0, C(x || new Error("Could not open song library")));
      };
      s = () => P(new Error("Song library closed"));
      try {
        const x = i();
        if (!x) throw new Error("IndexedDB unavailable");
        N = x.open(dr.database, dr.version);
      } catch (x) {
        P(x);
        return;
      }
      N.onupgradeneeded = () => {
        try {
          N.result.objectStoreNames.contains(dr.store) || N.result.createObjectStore(dr.store, { keyPath: dr.keyPath });
        } catch (x) {
          P(x), N.transaction?.abort();
        }
      }, N.onerror = () => P(N.error), N.onblocked = () => P(new Error("Song library is blocked by another page")), N.onsuccess = () => {
        const x = N.result;
        if (U || F !== h) {
          x.close();
          return;
        }
        U = !0, o = x, x.onversionchange = () => O(), x.onclose = () => {
          o === x && (o = null);
        }, T(x);
      };
    });
    l = w;
    const k = () => {
      l === w && (l = null, s = null);
    };
    return w.then(k, k), w;
  }
  async function g(F, w) {
    const k = await d();
    return new Promise((T, C) => {
      let N, U, P;
      try {
        N = k.transaction(dr.store, F), N.oncomplete = () => T(P), N.onabort = () => C(N.error || new Error("Song library transaction aborted")), N.onerror = () => C(N.error || new Error("Could not update song library")), U = w(N.objectStore(dr.store)), U.onsuccess = () => {
          P = U.result;
        }, U.onerror = () => C(U.error || new Error("Song library request failed"));
      } catch (x) {
        C(x);
        try {
          N?.abort();
        } catch {
        }
      }
    });
  }
  async function y() {
    return (await g("readonly", (F) => F.getAll()) || []).filter(Ts);
  }
  async function m(F) {
    return g("readonly", (w) => w.get(F));
  }
  async function E(F) {
    if (!Ts(F)) throw new Error("Invalid library song");
    const w = Rs(F);
    await g("readwrite", (k) => k.put(w));
  }
  async function R(F) {
    if (!Ts(F)) throw new Error("Invalid library song");
    const w = Rs(F), k = await d();
    return new Promise((T, C) => {
      let N, U = !1;
      try {
        N = k.transaction(dr.store, "readwrite"), N.oncomplete = () => T(U), N.onabort = () => C(N.error || new Error("Song library transaction aborted")), N.onerror = () => C(N.error || new Error("Could not import song"));
        const P = N.objectStore(dr.store), x = P.get(w.libraryId);
        x.onerror = () => C(x.error || new Error("Could not read song")), x.onsuccess = () => {
          if (x.result === void 0)
            try {
              P.put(w), U = !0;
            } catch (D) {
              C(D), N.abort();
            }
        };
      } catch (P) {
        C(P);
        try {
          N?.abort();
        } catch {
        }
      }
    });
  }
  async function S(F) {
    await g("readwrite", (w) => w.delete(F));
  }
  function O() {
    h++, s?.(), s = null, l = null, o?.close(), o = null;
  }
  return { ready: d, list: y, get: m, put: E, insertMissing: R, remove: S, close: O };
}
const yi = Object.freeze({ database: "manokara-playlists", version: 1, store: "playlists", keyPath: "playlistId" });
function mm(i = () => globalThis.indexedDB) {
  let o = null, l = null, s = null, h = 0;
  function d() {
    if (o) return Promise.resolve(o);
    if (l) return l;
    const C = h, N = new Promise((P, x) => {
      let D, K = !1;
      const Z = (X) => {
        K || (K = !0, x(X || new Error("Could not open playlists")));
      };
      s = () => Z(new Error("Playlists closed"));
      try {
        const X = i();
        if (!X) throw new Error("IndexedDB unavailable");
        D = X.open(yi.database, yi.version);
      } catch (X) {
        Z(X);
        return;
      }
      D.onupgradeneeded = () => {
        try {
          D.result.objectStoreNames.contains(yi.store) || D.result.createObjectStore(yi.store, { keyPath: yi.keyPath });
        } catch (X) {
          Z(X), D.transaction?.abort();
        }
      }, D.onerror = () => Z(D.error), D.onblocked = () => Z(new Error("Playlists are blocked by another page")), D.onsuccess = () => {
        const X = D.result;
        if (K || C !== h) {
          X.close();
          return;
        }
        K = !0, o = X, X.onversionchange = T, X.onclose = () => {
          o === X && (o = null);
        }, P(X);
      };
    });
    l = N;
    const U = () => {
      l === N && (l = null, s = null);
    };
    return N.then(U, U), N;
  }
  async function g(C, N) {
    const U = await d();
    return new Promise((P, x) => {
      let D, K;
      try {
        D = U.transaction(yi.store, C), D.oncomplete = () => P(K), D.onabort = () => x(D.error || new Error("Playlist transaction aborted")), D.onerror = () => x(D.error || new Error("Could not update playlists")), N(D.objectStore(yi.store), (Z) => {
          K = Z;
        }, (Z) => {
          x(Z);
          try {
            D.abort();
          } catch {
          }
        });
      } catch (Z) {
        x(Z);
        try {
          D?.abort();
        } catch {
        }
      }
    });
  }
  async function y() {
    return (await g("readonly", (N, U) => {
      const P = N.getAll();
      P.onsuccess = () => U(P.result);
    }) || []).filter(Ro).sort((N, U) => N.createdAt - U.createdAt || N.playlistId.localeCompare(U.playlistId));
  }
  async function m(C) {
    return g("readonly", (N, U, P) => {
      const x = N.get(C);
      x.onsuccess = () => Ro(x.result) ? U(x.result) : P(new Error("This playlist no longer exists."));
    });
  }
  async function E(C, N = []) {
    const U = Ps(C), P = Ea(N);
    let x;
    try {
      x = globalThis.crypto.randomUUID();
    } catch {
      x = Date.now().toString(36) + "-" + Math.random().toString(36).slice(2);
    }
    const D = { playlistId: x, name: U, songIds: P, createdAt: Date.now(), updatedAt: Date.now() };
    return g("readwrite", (K, Z) => {
      K.add(D), Z(D);
    });
  }
  async function R(C, N) {
    return g("readwrite", (U, P, x) => {
      const D = U.get(C);
      D.onsuccess = () => {
        try {
          if (!Ro(D.result)) throw new Error("This playlist no longer exists.");
          const K = { ...N(D.result), updatedAt: Date.now() };
          if (!Ro(K)) throw new Error("Invalid playlist songs.");
          U.put(K), P(K);
        } catch (K) {
          x(K);
        }
      };
    });
  }
  function S(C, N) {
    const U = Ps(N);
    return R(C, (P) => ({ ...P, name: U }));
  }
  function O(C, N) {
    const U = Ea(N);
    return R(C, (P) => ({ ...P, songIds: Ea([.../* @__PURE__ */ new Set([...P.songIds, ...U])]) }));
  }
  function F(C, N) {
    const U = new Set(Ea(N));
    return R(C, (P) => ({ ...P, songIds: P.songIds.filter((x) => !U.has(x)) }));
  }
  function w(C, N, U, P) {
    return U !== -1 && U !== 1 ? Promise.reject(new Error("Invalid playlist order.")) : R(C, (x) => {
      const D = [...x.songIds], K = D.indexOf(N), Z = P === void 0 ? K + U : D.indexOf(P);
      return K >= 0 && Z >= 0 && Z < D.length && (Z - K) * U > 0 && ([D[K], D[Z]] = [D[Z], D[K]]), { ...x, songIds: D };
    });
  }
  async function k(C) {
    await g("readwrite", (N) => {
      N.delete(C);
    });
  }
  function T() {
    h++, s?.(), s = null, l = null, o?.close(), o = null;
  }
  return { ready: d, list: y, get: m, create: E, rename: S, addSongs: O, removeSongs: F, moveSong: w, remove: k, close: T };
}
function pm({ getStorage: i, getIndexedDB: o } = {}) {
  const l = hm(i), s = /* @__PURE__ */ new Set(["aspectLock", "theme", "language", "preferKaraoke"]);
  return { setlist: {
    load() {
      const y = l.readJson(Yn.setlist, [], Array.isArray);
      return { ...y, value: om(y.value) };
    },
    save(y) {
      return l.writeJson(Yn.setlist, y, (m) => Array.isArray(m) && m.every(Cd));
    }
  }, preferences: {
    get(y, m = null) {
      return s.has(y) ? l.readText(Yn[y], m).value : m;
    },
    set(y, m) {
      return s.has(y) ? l.writeText(Yn[y], m) : { ok: !1, error: new Error("Unknown preference") };
    },
    loadOutput(y) {
      const m = l.readJson(Yn.outputSettings, {}, Ur);
      return { ...m, value: dm(m.value, y) };
    },
    saveOutput(y) {
      return l.writeJson(Yn.outputSettings, y, Ur);
    }
  }, layout: {
    load() {
      return l.readJson(Yn.overlay, null, Ur);
    },
    save(y) {
      return l.writeJson(Yn.overlay, y, Ur);
    }
  }, library: fm(o), playlists: mm(o), local: l };
}
const nt = pm();
(() => {
  const i = {
    Source: "Nguồn",
    "All sources": "Tất cả nguồn",
    "Needs server API key": "Cần API key trên máy chủ",
    "Cached songs only": "Chỉ bài đã có trong cache",
    "QQ needs a server Better Lyrics API key for uncached songs.": "Nguồn QQ cần máy chủ bổ sung API key Better Lyrics để tìm bài chưa có trong cache.",
    "Disabled on server": "Máy chủ chưa bật",
    "Timed lyrics first, regardless of source.": "Ưu tiên lời có timecode, từ bất kỳ nguồn nào.",
    "Lyrics source": "Nguồn lời",
    "Word-timed lyrics": "Lời có mốc thời gian từng chữ",
    "TTML file": "File TTML",
    "Import LRC / TTML": "Nhập LRC / TTML",
    "Drop an LRC or TTML file here, or paste lyrics. Romaji keeps the original timing.": "Thả file LRC hoặc TTML vào đây, hoặc dán lời. Romaji sẽ giữ nguyên mốc thời gian.",
    "Choose an .lrc or .ttml file.": "Chọn file .lrc hoặc .ttml nhé.",
    "Lyric file is too large (maximum 500 KB).": "File lời quá lớn, tối đa 500 KB nhé.",
    "Import one lyric file at a time.": "Mỗi lần bạn nhập một file lời thôi nhé.",
    "Reading TTML…": "Đang đọc TTML…",
    "Reading LRC…": "Đang đọc LRC…",
    "Wait for the lyric import to finish.": "Chờ nhập lời xong một chút nhé.",
    "TTML imported. Review the lyrics, then Add/Save.": "Đã nhập TTML. Bạn xem lại lời rồi thêm hoặc lưu bài nhé.",
    "TTML import took too long. Try again.": "Nhập TTML hơi lâu rồi, bạn thử lại nhé.",
    "Could not import TTML.": "Chưa nhập được TTML, bạn thử lại nhé.",
    "Restart the updated server to import TTML files.": "Khởi động lại máy chủ sau khi cập nhật để nhập file TTML nhé.",
    "Send a TTML document.": "Hãy chọn một file TTML nhé.",
    "Invalid characters in TTML document.": "File TTML có ký tự không hợp lệ.",
    "TTML file is too large (maximum 500 KB).": "File TTML quá lớn, tối đa 500 KB nhé.",
    "TTML with DTD or entity declarations is not supported.": "Chưa hỗ trợ file TTML có khai báo DTD hoặc entity.",
    "Could not read this TTML file. Check its XML format.": "Chưa đọc được file TTML này. Bạn kiểm tra lại định dạng XML nhé.",
    "Invalid or oversized TTML document.": "File TTML không hợp lệ hoặc chứa quá nhiều nội dung.",
    "TTML nesting is too deep.": "File TTML có cấu trúc lồng nhau quá sâu.",
    "Sequential TTML timing is not supported. Use absolute AMLL timestamps.": "Chưa hỗ trợ TTML dùng mốc tương đối nối tiếp. Bạn dùng file theo định dạng AMLL với mốc thời gian tuyệt đối nhé.",
    "TTML has no lyric body.": "Không tìm thấy phần nội dung lời trong file TTML.",
    "TTML contains too many lyric lines.": "File TTML có quá nhiều dòng lời.",
    "Invalid TTML timestamp.": "File TTML có mốc thời gian không hợp lệ.",
    "Unsupported TTML timing. Use clock time or seconds, not frames or ticks.": "Chưa hỗ trợ mốc TTML theo frame hoặc tick. Bạn dùng mốc phút:giây hoặc giây nhé.",
    "Each TTML lyric line needs valid start and end times.": "Mỗi dòng TTML cần có mốc bắt đầu và kết thúc hợp lệ.",
    "Word timestamps must stay within their TTML lyric line.": "Mốc từng chữ phải nằm trong khoảng thời gian của dòng TTML tương ứng.",
    "TTML words must be ordered by their start time.": "Các chữ trong TTML cần được xếp theo thứ tự mốc bắt đầu.",
    "No timed main lyrics found in this TTML file.": "File TTML này chưa có lời chính với mốc thời gian hợp lệ.",
    "Converted TTML exceeds the lyric size limit.": "Lời sau khi chuyển từ TTML vượt giới hạn lưu trữ.",
    "TTML imports main lyrics. Supplied translations, romanization and backing vocals are omitted; you can create Romaji after importing.": "TTML hiện lấy phần lời chính, chưa kèm bản dịch, phiên âm hay bè. Bạn vẫn có thể tạo Romaji sau khi nhập nhé.",
    "These lyrics have overlapping lines. Their timing is kept, but views with one active line may show only one part.": "Bản lời này có các câu hát chồng nhau. Mốc thời gian vẫn được giữ, nhưng kiểu hiển thị một dòng có thể chỉ hiện một phần.",
    "Literal brackets in lyric text use fullwidth characters to preserve the lyric timeline.": "Dấu ngoặc trong lời được đổi sang kiểu toàn chiều rộng để không bị nhầm với mốc thời gian.",
    "Word timing could not be read. Line timing was loaded instead.": "Chưa đọc được mốc từng chữ, nên đã dùng bản lời theo dòng nhé.",
    "Found lyrics": "Đã tìm được lời",
    "No lyrics found": "Chưa tìm thấy lời",
    "Some results could not be loaded": "Một số bản lời chưa tải được",
    "Showing recent results while the source is temporarily unavailable": "Đang dùng kết quả gần đây vì nguồn này tạm lỗi",
    "Source took too long": "Nguồn này phản hồi hơi lâu",
    "Source rate limit reached": "Nguồn này đang giới hạn lượt tìm, thử lại sau nhé",
    "Source requires verification": "Nguồn này đang yêu cầu xác minh truy cập",
    "API access needs attention": "Máy chủ cần kiểm tra lại quyền truy cập API",
    "Source is temporarily unavailable": "Tạm thời chưa kết nối được nguồn này",
    "Source returned an unreadable response": "Nguồn này trả dữ liệu chưa đọc được",
    "No lyrics returned. Some sources could not be reached.": "Chưa lấy được lời. Một số nguồn đang không truy cập được.",
    "Lyric search is temporarily unavailable.": "Tạm thời chưa tìm được lời, thử lại sau nhé.",
    "Lyric search is busy. Try again in a moment.": "Tìm lời đang hơi bận, chờ một chút nhé.",
    "This lyric provider is not enabled on the server.": "Máy chủ chưa bật nguồn lời này.",
    "Restart the updated server to enable multi-source lyric search.": "Khởi động lại máy chủ sau khi cập nhật để tìm lời từ nhiều nguồn nhé.",
    "Lyric search took too long. Try again.": "Tìm lời hơi lâu rồi, bạn thử lại nhé.",
    "Enter a song or artist name (1–200 characters).": "Nhập tên bài hoặc ca sĩ, từ 1 đến 200 ký tự nhé.",
    "No lyric sources are enabled on the server.": "Máy chủ chưa bật nguồn tìm lời nào.",
    "Song animation settings": "Setting animation của bài hát",
    "Save animation settings for this song": "Lưu setting animation cho bài này",
    "Animation changes save automatically for this song.": "Chỉnh hiệu ứng ở đây sẽ tự lưu cho bài này.",
    "Using the shared animation settings.": "Đang dùng setting animation chung.",
    "Select a song to save its animation settings.": "Chọn một bài trong danh sách để lưu setting animation riêng nhé.",
    "Animation settings saved for this song. Further changes save automatically.": "Đã lưu setting animation cho bài này. Chỉnh thêm sẽ tự lưu nhé.",
    "This song now uses the shared animation settings.": "Bài này đã trở lại dùng setting animation chung.",
    "Start Tab Audio": "Bật Tab Audio",
    "Stop Tab Audio": "Dừng Tab Audio",
    "Open audio window": "Mở cửa sổ âm thanh",
    "YouTube keeps its own player. Choose the Manokara tab and share tab audio in the audio window. Keep that window open while singing.": "YouTube vẫn dùng player gốc. Bạn chọn tab Manokara và bật chia sẻ âm thanh trong cửa sổ âm thanh. Giữ cửa sổ đó mở khi hát nhé.",
    "Start Tab Audio to apply the saved key. The player is using its original sound.": "Bật Tab Audio để dùng tông đã lưu nhé. Player hiện đang phát âm thanh gốc.",
    "Choose the Manokara tab and share tab audio in the audio window.": "Chọn tab Manokara rồi bật chia sẻ âm thanh trong cửa sổ âm thanh nhé.",
    "Tab Audio stopped. The player is using its original sound.": "Đã dừng Tab Audio. Player đang phát âm thanh gốc.",
    "Tab Audio needs an updated Chrome or Edge on HTTPS / localhost.": "Tab Audio cần Chrome hoặc Edge mới, mở qua HTTPS hoặc localhost nhé.",
    "Waiting for the browser audio picker…": "Đang chờ bạn chọn tab trong trình duyệt…",
    "Select the original Manokara tab, not a window, screen or another tab.": "Bạn chọn đúng tab Manokara đang phát nhạc nhé, đừng chọn cửa sổ, màn hình hay tab khác.",
    "Share tab audio to use Tab Audio.": "Bạn cần bật “Chia sẻ âm thanh của thẻ” để đổi tông nhé.",
    "This browser cannot silence the original tab audio. Tab Audio was stopped to avoid doubled sound.": "Trình duyệt chưa tắt được tiếng gốc của tab. Tab Audio đã dừng để tránh bị chồng hai lớp tiếng.",
    "Tab audio sharing was cancelled. The player keeps its original sound.": "Bạn đã hủy chia sẻ âm thanh. Player vẫn phát tiếng gốc nhé.",
    "Could not start Tab Audio. Try choosing the Manokara tab again.": "Chưa bật được Tab Audio. Bạn thử chọn lại tab Manokara nhé.",
    "The shared tab changed. Select Manokara again.": "Tab đang chia sẻ đã thay đổi. Bạn chọn lại Manokara nhé.",
    "Tab Audio processor stopped. The player is using its original sound.": "Bộ đổi tông vừa dừng. Player đang phát âm thanh gốc nhé.",
    "Manokara was closed. Tab Audio has stopped.": "Manokara đã đóng. Tab Audio cũng đã dừng.",
    "Reconnecting to Manokara…": "Đang nối lại với Manokara…",
    "Manokara did not reconnect. Select the tab again.": "Chưa nối lại được với Manokara. Bạn chọn tab lại nhé.",
    "Stage view": "Chế độ xem sân khấu",
    "Could not play the key-shifted audio.": "Chưa phát được âm thanh đổi tông. Bạn thử lại nhé.",
    "Key-shifted audio took too long to load.": "Âm thanh đổi tông tải hơi lâu. Bạn thử lại nhé.",
    "Key audio was interrupted. Continuing at the original key.": "Luồng âm thanh đổi tông bị ngắt. Nhạc tiếp tục ở tông gốc nhé.",
    "Lyrics preview": "Xem trước lời",
    "Current song lyric preview": "Xem trước lời của bài đang phát",
    "Play a song to preview its lyrics.": "Phát một bài để xem trước lời nhé.",
    "This song has no lyrics yet. Add lyrics in the song editor.": "Bài này chưa có lời. Bạn thêm lời trong phần soạn bài nhé.",
    "Auto-saved for this song": "Đã tự lưu cho bài này",
    "Too many requests. Try again shortly.": "Bạn vừa thử hơi nhiều lần. Chờ một chút rồi thử lại nhé.",
    "Too many video lookups. Try again shortly.": "Máy chủ đang lấy nhạc cho vài lượt phát khác. Chờ một chút nhé.",
    "YouTube stream lookup failed. Try again or open the video on YouTube.": "Chưa lấy được luồng nhạc YouTube. Thử lại sau hoặc mở video trên YouTube nhé.",
    "YouTube stream lookup failed or timed out.": "Lấy luồng nhạc YouTube bị lỗi hoặc chờ quá lâu. Thử lại sau nhé.",
    "YouTube blocked the server stream lookup. Embedded playback can still work; key shifting is unavailable for this source right now.": "YouTube đang chặn máy chủ lấy luồng nhạc. Trình phát nhúng có thể vẫn chạy, nhưng nguồn này hiện chưa đổi tông được.",
    "YouTube is limiting stream lookups. Wait a minute before trying again.": "YouTube đang hạn chế lấy luồng nhạc. Bạn chờ khoảng một phút rồi thử lại nhé.",
    'yt-dlp is outdated. Update the server environment with: python -m pip install -U "yt-dlp[default]".': 'yt-dlp trên máy chủ đã cũ. Cập nhật trong môi trường chạy server bằng: python -m pip install -U "yt-dlp[default]".',
    'YouTube needs an up-to-date JavaScript runtime and yt-dlp-ejs. Update "yt-dlp[default]" and use Node 22+ or Deno 2.3+.': 'YouTube cần bộ xử lý JavaScript và yt-dlp-ejs mới. Hãy cập nhật "yt-dlp[default]", dùng Node từ 22 hoặc Deno từ 2.3 nhé.',
    "This media link did not allow pitch processing. Playing the original key.": "Nguồn nhạc chưa cho phép đổi tông. App đang phát lại ở tông gốc nhé.",
    Key: "Tông",
    "Change song key": "Đổi tông bài hát",
    "Song key": "Tông bài hát",
    "Lower key": "Giảm tông",
    "Raise key": "Tăng tông",
    "Original key": "Tông gốc",
    "Saved song key in semitones": "Tông lưu cho bài hát (nửa cung)",
    "Raise or lower the key without changing the speed. Each song remembers its own setting.": "Tăng giảm tông mà vẫn giữ tốc độ nhạc. Mỗi bài sẽ nhớ tông bạn đã chọn.",
    "YouTube uses server playback when key shifting is on. The server needs yt-dlp, FFmpeg and Deno or Node. Media links need to allow audio processing.": "Khi đổi tông YouTube, app sẽ phát nhạc qua máy chủ. Máy chủ cần yt-dlp, FFmpeg và Deno hoặc Node. Với link media, nguồn nhạc cần cho phép xử lý âm thanh.",
    "Try small shifts first (±1–4 semitones). Large shifts can change the sound of a full mix. Lyrics compensate for the processor's audio delay.": "Bạn thử tăng giảm ít trước nhé (±1–4 nửa cung). Đổi quá nhiều có thể làm âm thanh biến dạng. Lời hát được bù độ trễ của bộ xử lý âm thanh.",
    "Play a song to change its key.": "Phát một bài để chỉnh tông nhé.",
    "Preparing key-shifted audio…": "Đang chuẩn bị nhạc đổi tông…",
    "Key applied. Saved for this song.": "Đã đổi tông và lưu cho bài hát này.",
    "Original key.": "Đang phát ở tông gốc.",
    "Media lookup timed out.": "Chưa tải được nguồn nhạc. Bạn thử lại nhé.",
    "Pitch needs Chrome or Edge on HTTPS / localhost.": "Đổi tông cần Chrome hoặc Edge, mở qua HTTPS hoặc localhost nhé.",
    "Pitch processor took too long to start. Try again.": "Bộ đổi tông khởi động hơi lâu. Bạn thử lại nhé.",
    "This media link needs CORS permission for pitch. Use a same-origin or CORS-enabled link.": "Link nhạc này chưa cho phép xử lý âm thanh. Hãy dùng link cùng máy chủ hoặc nguồn cho phép CORS nhé.",
    "Pitch processor stopped. Original key is playing; press a key button to retry.": "Bộ đổi tông vừa dừng. Nhạc đang phát ở tông gốc; bấm tăng hoặc giảm tông để thử lại nhé.",
    "This source cannot change key. Use YouTube or a media link.": "Nguồn này chưa đổi tông được. Hãy dùng YouTube hoặc link media nhé.",
    "YouTube key shifting needs server playback enabled (MANOKARA_YTDLP_ENABLED=1). See DEPLOY.md.": "Đổi tông YouTube cần bật phát qua máy chủ (MANOKARA_YTDLP_ENABLED=1). Xem hướng dẫn trong DEPLOY.md nhé.",
    "Find music on YouTube": "Tìm nhạc trên YouTube",
    "Find a song on YouTube…": "Tìm bài hát trên YouTube…",
    "Find a song on YouTube": "Tìm bài hát trên YouTube",
    "Prefer karaoke versions": "Ưu tiên phiên bản karaoke",
    "Search YouTube": "Tìm trên YouTube",
    "Close search results": "Đóng kết quả tìm kiếm",
    "YouTube search results": "Kết quả tìm trên YouTube",
    "↑ ↓ to choose · Enter to select": "↑ ↓ để chọn · Enter để dùng",
    "Search on YouTube": "Mở tìm trên YouTube",
    "Type a song or artist. Search starts after 2 characters.": "Gõ tên bài hoặc ca sĩ. Từ 2 ký tự là tự tìm; tên ngắn hơn thì bấm Enter nhé.",
    "Searching YouTube…": "Đang tìm trên YouTube…",
    "Choose a video to fill the song editor.": "Chọn một video để điền vào phần thêm bài hát.",
    "No matching videos. Try another name.": "Chưa tìm thấy video phù hợp. Thử tên khác nhé.",
    "Restart the updated server to enable YouTube search.": "Khởi động lại máy chủ sau khi cập nhật để dùng tìm kiếm YouTube nhé.",
    "YouTube search is temporarily unavailable. Try again or search on YouTube.": "Chưa tìm được trên YouTube lúc này. Thử lại hoặc bấm Mở tìm trên YouTube nhé.",
    "YouTube search took too long. Try again.": "YouTube trả lời hơi lâu. Thử lại nhé.",
    "Could not connect. Check your connection and try again.": "Chưa kết nối được. Kiểm tra mạng rồi thử lại nhé.",
    "YouTube search needs yt-dlp on the server. You can still search on YouTube.": "Máy chủ cần cài yt-dlp để tìm ngay trong app. Bạn vẫn có thể bấm Mở tìm trên YouTube nhé.",
    "YouTube search needs a working yt-dlp installation on the server.": "yt-dlp trên máy chủ chưa chạy được. Kiểm tra cài đặt rồi thử lại nhé.",
    "YouTube search is busy. Try again in a moment.": "Tìm kiếm YouTube đang bận. Chờ một chút rồi thử lại nhé.",
    "Enter a song or artist name (1–160 characters).": "Nhập tên bài hoặc ca sĩ, dài từ 1 đến 160 ký tự nhé.",
    "Too many requests. Try again shortly.": "Bạn tìm hơi nhanh rồi. Chờ một chút và thử lại nhé.",
    "Replace the current song draft with this video? Unsaved edits will be discarded.": "Đổi bài đang soạn sang video này nhé? Phần sửa chưa lưu sẽ bị bỏ.",
    "Video selected. Find lyrics if you like, then Add to setlist.": "Đã chọn video. Bạn có thể tìm thêm lời rồi bấm Thêm vào danh sách nhé.",
    "Manokara — your karaoke studio": "Manokara — góc hát của bạn",
    "Skip to studio": "Đi đến khu vực hát",
    "Connecting to OBS…": "Đang kết nối OBS…",
    "Connecting…": "Đang kết nối…",
    "Pitch and speed with Transpose": "Chỉnh tông và tốc độ bằng Transpose",
    "Switch between light and dark theme": "Đổi giao diện sáng / tối",
    "Switch color theme": "Đổi giao diện sáng / tối",
    Theme: "Giao diện",
    "Pitch, speed & loops": "Tông, tốc độ và phát lặp",
    "Make it your key.": "Hát ở tông hợp với bạn.",
    "Transpose is a browser extension for pitch, speed, and loops. Install it in the browser profile you use for Manokara.": "Transpose là tiện ích trình duyệt để chỉnh tông, tốc độ và phát lặp. Hãy cài vào trình duyệt bạn đang dùng để mở Manokara.",
    "Install Transpose using the button below.": "Bấm nút bên dưới để cài Transpose.",
    "Open Manokara in a browser window with the extension toolbar visible.": "Mở Manokara trong cửa sổ trình duyệt có thanh tiện ích.",
    "Play a song, then open Transpose from the toolbar.": "Phát một bài rồi mở Transpose trên thanh tiện ích.",
    "If the extension does not detect embedded video, allow access to Manokara and YouTube, then try its": "Nếu tiện ích chưa nhận ra video, hãy cho phép truy cập Manokara và YouTube, rồi thử chế độ",
    "mode. A new window uses your current browser profile.": "Cửa sổ mới sẽ dùng cùng hồ sơ trình duyệt của bạn.",
    "Install Transpose": "Cài Transpose",
    "Open Manokara window": "Mở cửa sổ Manokara",
    Close: "Đóng",
    "Open Manokara through its configured server URL.": "Hãy mở Manokara bằng địa chỉ máy chủ đã thiết lập.",
    "The lyric relay requires the Python server. See DEPLOY.md for setup.": "Đồng bộ lời cần máy chủ Python. Xem cách thiết lập trong DEPLOY.md.",
    Setlist: "Danh sách bài",
    "Add a song": "Thêm bài hát",
    "Every set starts somewhere.": "Bắt đầu với bài bạn thích nhé.",
    Original: "Lời gốc",
    Romaji: "Romaji",
    "Original + Romaji": "Lời gốc + Romaji",
    Lyrics: "Lời bài hát",
    "Choose lyrics for this song": "Chọn kiểu lời cho bài này",
    "Auto-saved per song": "Tự lưu theo từng bài",
    "Play a song to choose lyrics": "Phát một bài để chọn kiểu lời nhé.",
    "Lyrics options are unavailable during a break": "Không có tùy chọn lời trong khoảng nghỉ.",
    "Create Romaji in the song editor to enable it": "Tạo Romaji trong phần soạn bài để bật tùy chọn này nhé.",
    "My songs": "Kho bài hát",
    Playlists: "Playlist của bạn",
    "Your playlists": "Các playlist đã lưu",
    "All songs": "Tất cả bài hát",
    "New playlist": "Tạo playlist",
    "Create playlist": "Tạo playlist",
    "Rename playlist": "Đổi tên playlist",
    "Delete playlist": "Xóa playlist",
    "Choose a playlist": "Chọn playlist",
    "Add to playlist": "Thêm vào playlist",
    "Remove from playlist": "Bỏ khỏi playlist",
    "Add playlist to setlist": "Thêm cả playlist vào setlist",
    "Select songs": "Chọn bài hát",
    "Select song": "Chọn bài",
    "Select visible songs": "Chọn các bài đang hiển thị",
    selected: "bài đã chọn",
    "Remove selected": "Bỏ các bài đã chọn",
    "Choose songs from My songs": "Chọn bài từ Kho bài hát",
    "Select songs to add them to a playlist.": "Chọn bài rồi thêm vào playlist bạn muốn nhé.",
    "Selected songs will be added to this playlist.": "Các bài đã chọn sẽ được thêm vào playlist này.",
    "Group songs by language, mood, or your next stream.": "Gom nhạc theo ngôn ngữ, mood hay buổi stream sắp tới nhé.",
    "e.g. Japanese songs, C-pop, Late-night mood": "Ví dụ: Nhạc Nhật, Nhạc Trung, Mood đêm khuya",
    "Name your playlist (1–80 characters).": "Đặt tên playlist từ 1 đến 80 ký tự nhé.",
    "Playlist created.": "Đã tạo playlist.",
    "Playlist renamed.": "Đã đổi tên playlist.",
    "Playlist deleted. Your songs are still in My songs.": "Đã xóa playlist. Các bài vẫn được giữ trong Kho bài hát.",
    "Delete this playlist? Songs in My songs and the setlist will stay.": "Xóa playlist này nhé? Bài trong kho và setlist vẫn được giữ nguyên.",
    "Songs added to playlist.": "Đã thêm các bài vào playlist.",
    "Songs removed from playlist.": "Đã bỏ các bài đã chọn khỏi playlist.",
    "Playlist order saved.": "Đã lưu thứ tự bài trong playlist.",
    "Playlist added to setlist. Songs already there were skipped.": "Đã thêm playlist vào setlist. Các bài đã có sẵn sẽ không bị thêm trùng.",
    "These songs are already in the setlist, or are no longer in My songs.": "Các bài này đã có trong setlist hoặc đã được xóa khỏi Kho bài hát.",
    "This playlist is empty.": "Playlist này chưa có bài hát.",
    "This playlist no longer exists.": "Playlist này không còn nữa. Bạn tải lại kho bài hát nhé.",
    "Could not save the setlist. Nothing was added.": "Chưa lưu được setlist nên chưa thêm bài nào. Bạn thử lại nhé.",
    "Could not load My songs. Please try again.": "Chưa mở được Kho bài hát. Bạn thử lại nhé.",
    "Could not load playlists. Your saved songs are still available.": "Chưa tải được playlist. Các bài trong kho vẫn dùng được nhé.",
    "Changes saved, but My songs could not be refreshed. Try again.": "Đã lưu thay đổi nhưng chưa tải lại được kho. Bạn bấm thử lại nhé.",
    "Could not update My songs or playlists. Please try again.": "Chưa lưu được thay đổi trong kho hoặc playlist. Bạn thử lại nhé.",
    Retry: "Thử lại",
    Save: "Lưu",
    Cancel: "Hủy",
    "Saving…": "Đang lưu…",
    "Saved on this browser": "Lưu trên trình duyệt này",
    "Keep in My songs": "Lưu vào kho bài hát",
    "Search my songs": "Tìm trong kho bài hát",
    "Song title or artist": "Tên bài hoặc ca sĩ",
    "Your library is empty. Save a song from the editor to keep it here.": "Kho đang trống. Lưu bài từ phần soạn để giữ lại ở đây nhé.",
    "No matching songs.": "Không tìm thấy bài phù hợp.",
    "Lyrics saved": "Đã có lời",
    "No lyrics": "Chưa có lời",
    "Remove from My songs": "Xóa khỏi kho bài hát",
    Add: "Thêm",
    "This song is already in the setlist.": "Bài này đã có trong danh sách rồi.",
    "Added from My songs.": "Đã thêm bài từ kho vào danh sách.",
    "Remove this song from My songs? Copies already in a setlist will stay there.": "Xóa bài khỏi kho nhé? Bài đã nằm trong setlist vẫn được giữ nguyên.",
    "Removed from My songs. Setlist copies are unchanged.": "Đã xóa khỏi kho. Bài trong setlist vẫn được giữ nguyên.",
    "Could not update My songs. Please try again.": "Chưa cập nhật được kho bài hát. Thử lại nhé.",
    "Saved to setlist and My songs.": "Đã lưu vào setlist và kho bài hát.",
    "Saved to setlist. My songs could not be updated.": "Đã lưu vào setlist nhưng chưa cập nhật được kho bài hát.",
    "Saved to setlist.": "Đã lưu vào setlist.",
    "Add your first song, then make the evening yours.": "Thêm bài đầu tiên rồi hát theo cách của bạn.",
    "Songs in your setlist": "Các bài trong danh sách",
    "Clear setlist": "Xóa danh sách",
    "Saved in this browser": "Được lưu trên trình duyệt này",
    "Karaoke player": "Trình phát karaoke",
    "Your stage": "Sân khấu của bạn",
    "Ready when you are": "Sẵn sàng khi bạn muốn hát",
    "Your next song starts here.": "Bài hát tiếp theo bắt đầu ở đây.",
    "Add a karaoke link, find your lyrics,": "Dán link karaoke, tìm lời bài hát,",
    "and let your voice take the lead.": "rồi cất giọng thôi.",
    "Add your first song": "Thêm bài đầu tiên",
    "Nothing playing yet": "Chưa phát bài nào",
    "Open on YouTube": "Mở trên YouTube",
    "Previous song": "Bài trước",
    "Next song": "Bài tiếp",
    Play: "Phát",
    Pause: "Tạm dừng",
    Resume: "Tiếp tục",
    Stop: "Dừng",
    Volume: "Âm lượng",
    "Skip unavailable songs": "Bỏ qua bài không phát được",
    Countdown: "Đếm ngược",
    "Countdown seconds": "Số giây đếm ngược",
    "Song and output settings": "Cài đặt bài hát và đầu ra",
    "Studio tools": "Công cụ",
    "Song editor": "Soạn bài hát",
    "OBS output": "Đầu ra OBS",
    "More below": "Còn ở bên dưới",
    "A karaoke link, a few lyrics, and you're ready.": "Có link karaoke và lời bài hát là sẵn sàng rồi.",
    "Karaoke link": "Link karaoke",
    "Song title": "Tên bài hát",
    "Paste a YouTube or media URL": "Dán link YouTube hoặc file nhạc / video",
    "Fetched automatically": "Tự lấy từ link nếu có",
    "Start at": "Bắt đầu từ",
    "End at": "Kết thúc tại",
    "Full song": "Hết bài",
    "Play the whole song or choose a section. End is optional.": "Hát cả bài hoặc chọn một đoạn. Có thể để trống mốc kết thúc.",
    "Song lyrics": "Lời bài hát",
    "Bring the words along": "Thêm lời để hát cùng",
    "Search lyrics by song or artist": "Tìm lời theo tên bài hoặc ca sĩ",
    "Song or artist": "Tên bài hát hoặc ca sĩ",
    "Find lyrics": "Tìm lời",
    "Search Lyricsify in a new browser tab": "Tìm trên Lyricsify trong cửa sổ mới",
    "Lyric search results": "Kết quả tìm lời",
    "Timed lyrics loaded. Save the song to keep them.": "Đã tải lời có mốc thời gian. Lưu bài để giữ lại nhé.",
    "Plain lyrics loaded. Save the song to keep them.": "Đã tải lời chưa có mốc thời gian. Lưu bài để giữ lại nhé.",
    "Import LRC": "Nhập file LRC",
    Encoding: "Mã hóa",
    "Auto · UTF-8 / Shift_JIS": "Tự chọn · UTF-8 / Shift_JIS",
    "Original lyrics LRC": "Lời gốc dạng LRC",
    "[00:12.00] Your first line…\n[00:16.50] Your next line…\n\nPaste lyrics or drop an .lrc file here.": `[00:12.00] Câu hát đầu tiên…
[00:16.50] Câu hát tiếp theo…

Dán lời hoặc thả file .lrc vào đây.`,
    "[00:12.00] Your first line…\n[00:16.50] Your next line…\n\nPaste lyrics or drop an .lrc or .ttml file here.": `[00:12.00] Câu hát đầu tiên…
[00:16.50] Câu hát tiếp theo…

Dán lời hoặc thả file .lrc hay .ttml vào đây.`,
    "Create Romaji": "Tạo Romaji",
    Display: "Hiển thị",
    "Original lyrics": "Lời gốc",
    "Review / edit Romaji": "Xem và sửa Romaji",
    "Edit readings only. Keep timestamps, metadata and blank lines unchanged. In dual mode, Romaji appears below the original words.": "Bạn có thể sửa cách đọc, nhưng hãy giữ nguyên mốc thời gian, thông tin bài và dòng trống. Khi chọn cả hai, Romaji sẽ nằm dưới lời gốc.",
    "Romaji lyrics LRC": "Lời Romaji dạng LRC",
    "Download Romaji LRC": "Tải LRC Romaji",
    "Lyric offset": "Lệch thời gian lời",
    "Lyric offset in seconds": "Độ lệch lời tính bằng giây",
    "Cancel edit": "Hủy sửa",
    "Add to setlist": "Thêm vào danh sách",
    "Save changes": "Lưu thay đổi",
    "Edit song": "Sửa bài hát",
    "Add an MC break": "Thêm khoảng nghỉ / dẫn chuyện",
    "Your note or announcement": "Ghi chú hoặc lời dẫn của bạn",
    "MC break note": "Nội dung lời dẫn",
    "MC break duration": "Thời lượng nghỉ",
    "Add break": "Thêm khoảng nghỉ",
    "Take your lyrics live.": "Đưa lời bài hát lên màn hình.",
    "Your own output for OBS or a second screen.": "Dùng với OBS hoặc mở ở màn hình thứ hai.",
    "Open lyrics window": "Mở cửa sổ lời",
    "OBS Browser Source URL": "Link nguồn trình duyệt OBS",
    "Copy link": "Sao chép link",
    "Paste this into an OBS Browser Source. Keep it active.": "Dán vào nguồn Browser của OBS và giữ nguồn hoạt động.",
    "Revoke the previous OBS link and create a new one": "Vô hiệu hóa link OBS cũ và tạo link mới",
    "Replace link": "Đổi link",
    "Output appearance": "Giao diện đầu ra",
    "Lyric animation": "Chọn kiểu animation",
    "Visual style": "Hiệu ứng lời",
    "JIZURA Auto · full effects": "JIZURA tự động · đầy đủ hiệu ứng",
    "Folia Major · original visualizers": "Folia Major · hiệu ứng gốc",
    "Tempera · ink": "Tempera · nét mực",
    "Sonnet · kinetic focus": "Sonnet · chuyển động chữ",
    "Lumiere · light reveal": "Lumiere · ánh sáng",
    "Hanabi · character burst": "Hanabi · chữ bung nở",
    "Sung highlight": "Màu quét",
    "Classic karaoke · two-line sweep": "Karaoke cổ điển · quét màu hai dòng",
    "Manokara Motion · word-timed scenes": "Manokara Motion · cảnh chạy theo từng chữ",
    "Effect previews": "Xem trước hiệu ứng",
    "Effect family": "Nhóm hiệu ứng",
    All: "Tất cả",
    Motion: "Motion",
    Folia: "Folia",
    Classic: "Cổ điển",
    Text: "Chữ",
    "Classic & basic": "Cổ điển & cơ bản",
    "Text effects": "Hiệu ứng chữ",
    "Motion · Starlit KTV": "Motion · KTV ánh sao",
    "Motion · Gold dust stage": "Motion · Sân khấu kim tuyến",
    "Motion · Snow wave": "Motion · Sóng tuyết",
    "Motion · Bubble wave": "Motion · Sóng bong bóng",
    "Motion · Rain sparkle": "Motion · Mưa lấp lánh",
    "Motion · Vertical ballad": "Motion · Ballad chữ dọc",
    "Motion · Flow (streaming style)": "Motion · Cuộn lời (kiểu app nghe nhạc)",
    "Motion · Firefly night": "Motion · Đêm đom đóm",
    "Motion · Ember stage": "Motion · Sân khấu tàn lửa",
    "Motion · Sakura breeze": "Motion · Gió hoa anh đào",
    "Motion · Word pop beat": "Motion · Nảy chữ theo nhịp",
    "Motion · Kinetic shuffle": "Motion · Chuyển động ngẫu nhiên",
    "Motion · Neon pulse": "Motion · Neon nhịp đập",
    Particles: "Hiệu ứng hạt",
    "Particle density": "Mật độ hạt",
    "Line entrance": "Kiểu xuất hiện câu",
    "Theme default": "Theo theme",
    None: "Không",
    Starlight: "Ánh sao",
    "Gold dust": "Kim tuyến",
    Snow: "Tuyết",
    Bubbles: "Bong bóng",
    "Slanted rain": "Mưa xiên",
    Petals: "Cánh hoa",
    Fireflies: "Đom đóm",
    Embers: "Tàn lửa",
    "Music notes": "Nốt nhạc",
    Confetti: "Pháo giấy",
    Hearts: "Trái tim",
    "Motion scenes follow word timing when the lyric has it (TTML, YRC, QRC, Enhanced LRC). Entrance presets come from the MIT @vysmo/text catalog.": "Cảnh Motion chạy theo mốc từng chữ khi lyric có sẵn (TTML, YRC, QRC, Enhanced LRC). Kiểu xuất hiện lấy từ bộ preset @vysmo/text (MIT).",
    "Two alternating lines, white words and a sung highlight. Enhanced LRC follows word timestamps; regular LRC estimates the sweep. Choose Sung highlight or a color palette for the sweep (blue by default).": "Hai dòng lời thay nhau, chữ trắng và màu quét theo câu hát. LRC có mốc từng từ sẽ quét theo mốc đó; LRC thường sẽ ước lượng nhịp quét. Chọn Màu quét hoặc bảng màu để đổi màu chạy theo lời (mặc định là xanh dương).",
    "Clean fade": "Hiện / ẩn nhẹ nhàng",
    "Word pop": "Chữ bật lên",
    "Neon sweep": "Vệt sáng neon",
    "Glitch hit": "Nhiễu glitch",
    Background: "Nền",
    Transparent: "Trong suốt",
    "Green screen": "Phông xanh",
    "Color palette": "Bảng màu",
    "Effect palette": "Màu của hiệu ứng",
    White: "Trắng",
    "Ice cyan": "Xanh băng",
    Rose: "Hồng",
    Amber: "Vàng hổ phách",
    Violet: "Tím",
    Mint: "Xanh bạc hà",
    "Text size": "Cỡ chữ",
    "Output text size": "Cỡ chữ đầu ra",
    "Text color": "Màu chữ",
    "Shuffle JIZURA style": "Đổi ngẫu nhiên kiểu JIZURA",
    "Randomize JIZURA lyric motion": "Đổi ngẫu nhiên chuyển động lời JIZURA",
    "Enable audio reaction": "Bật phản ứng theo nhạc",
    "Stop audio reaction": "Tắt phản ứng theo nhạc",
    "Share the karaoke tab with tab audio enabled. No recording.": "Chia sẻ tab karaoke và bật âm thanh của tab. Không ghi âm.",
    "Folia reacts to the selected tab audio. Lyrics follow the LRC timecodes.": "Folia đang chuyển động theo nhạc của tab bạn chọn. Lời vẫn chạy theo mốc LRC.",
    "Use Chrome or Edge over HTTPS / localhost to share tab audio.": "Dùng Chrome hoặc Edge qua HTTPS / localhost để chia sẻ âm thanh tab.",
    "No tab audio selected. Choose the karaoke tab and enable Share tab audio.": "Chưa có âm thanh. Chọn tab karaoke và bật “Chia sẻ âm thanh của tab”.",
    "Audio sharing cancelled.": "Đã hủy chia sẻ âm thanh.",
    "Output typography": "Chữ trên đầu ra",
    "Type & layout": "Phông chữ và bố cục",
    "Font family": "Phông chữ",
    "Custom font": "Phông tự chọn",
    "An installed or Google font": "Tên phông đã cài hoặc phông Google",
    "Bold lyrics": "Chữ đậm",
    "Fonts marked “online” load from Google Fonts. Installed fonts work locally.": "Phông có chữ “online” được tải từ Google Fonts. Phông đã cài trên máy dùng được ngay.",
    "Keep centre free": "Chừa trống giữa khung",
    "Output frame": "Dáng khung",
    Automatic: "Tự động",
    Landscape: "Ngang",
    Portrait: "Dọc",
    "The outlined area stays clear for a character": "Vùng được đánh dấu dành cho nhân vật hoặc video",
    "Lyrics alternate around the open centre in supported effects.": "Với hiệu ứng hỗ trợ, lời sẽ luân phiên quanh vùng trống ở giữa.",
    "Live lyrics": "Lời đang hát",
    "Smaller lyric text": "Giảm cỡ chữ lời",
    "Larger lyric text": "Tăng cỡ chữ lời",
    "A little guidance, right on cue.": "Theo lời, bắt đúng nhịp.",
    "Current song lyrics": "Lời của bài đang phát",
    "Your words will find their place here.": "Lời bài hát sẽ hiện ở đây.",
    "Add lyrics to a song to follow along.": "Thêm lời vào bài để hát theo nhé.",
    "Live sync": "Chỉnh khớp lời",
    "Current live sync offset": "Độ lệch thời gian lời hiện tại",
    "Sync: ": "Khớp lời: ",
    Reset: "Đặt lại",
    "Nudge the words to match what you hear. + shows lines earlier; − shows them later.": "Chỉnh để lời khớp với nhạc bạn nghe. + cho lời hiện sớm hơn; − cho lời hiện muộn hơn.",
    "Set line time": "Gắn thời gian cho câu",
    "Sing your way. Your setlist, your room.": "Bài bạn chọn. Góc hát của bạn.",
    "Credits & licenses": "Nguồn và giấy phép",
    "Folia notices": "Thông tin Folia",
    "Folia source": "Mã nguồn Folia",
    "Integration source": "Mã nguồn tích hợp",
    "JIZURA license": "Giấy phép JIZURA",
    "Romaji notices": "Thông tin Romaji",
    "Interface fonts & icons": "Phông và biểu tượng giao diện",
    "Browser storage is full or unavailable. Changes remain in this window only.": "Trình duyệt không lưu được nữa. Thay đổi hiện chỉ còn trong cửa sổ này.",
    "Saved to My songs. The setlist could not be saved in this browser.": "Đã lưu vào Kho bài hát, nhưng trình duyệt chưa lưu được danh sách bài.",
    "Could not save the setlist. The song was kept in My songs.": "Chưa lưu được danh sách bài nên bài này vẫn được giữ trong Kho bài hát.",
    Ready: "Sẵn sàng",
    "Starting soon": "Sắp bắt đầu",
    Paused: "Đang tạm dừng",
    Playing: "Đang phát",
    "Playback was blocked. Press Play to start the media.": "Trình duyệt đang chặn tự phát. Bấm Phát để bắt đầu nhé.",
    "Press Play to start now": "Bấm Phát để bắt đầu ngay",
    "YouTube API could not load: Pause is unavailable and lyric timing is approximate.": "Không tải được API YouTube: chưa dùng được Tạm dừng và lời chỉ chạy theo thời gian ước tính.",
    " Open it on YouTube to check.": " Mở trên YouTube để kiểm tra nhé.",
    "Embedded playback is unavailable. Trying server playback…": "Không phát nhúng được. Đang thử phát qua máy chủ…",
    "Server playback is unavailable.": "Chưa phát được qua máy chủ.",
    "Invalid video stream.": "Luồng video không hợp lệ.",
    "Server video stream was interrupted.": "Luồng video từ máy chủ bị ngắt.",
    "Server video stream could not play. Try again.": "Chưa phát được video từ máy chủ. Thử lại nhé.",
    "Playing video through the server.": "Đang phát video qua máy chủ.",
    "Invalid video ID or URL.": "Mã video hoặc link chưa đúng.",
    "Video is unavailable, private, or has been removed.": "Video không khả dụng, đang riêng tư hoặc đã bị xóa.",
    "YouTube did not receive a referrer/client identity. Open Manokara from localhost or HTTPS, not file://.": "YouTube chưa nhận được thông tin nguồn truy cập. Hãy mở Manokara qua localhost hoặc HTTPS, thay vì file://.",
    "YouTube could not play this video.": "YouTube chưa phát được video này.",
    "Setlist finished. Ready for another song?": "Đã hết danh sách. Thêm bài nữa nhé?",
    "MC break": "Khoảng nghỉ",
    "MC break · ": "Khoảng nghỉ · ",
    Announcement: "Lời dẫn",
    "Take a moment between songs.": "Nghỉ một chút giữa các bài nhé.",
    "Could not load this media.": "Không tải được nhạc / video này.",
    "Open this link to play.": "Mở link này để phát.",
    "This media opens in a new tab. Your lyric clock is running here.": "Nhạc / video sẽ mở ở tab mới. Lời vẫn chạy theo đồng hồ tại đây.",
    "Open media ": "Mở nhạc / video ",
    "Starting in ": "Bắt đầu sau ",
    " · Lyrics ready": " · Có lời",
    Media: "Nhạc / video",
    "Move up": "Đưa lên",
    "Move song up": "Đưa bài lên",
    "Move down": "Đưa xuống",
    "Move song down": "Đưa bài xuống",
    "Remove from setlist": "Xóa khỏi danh sách",
    "Removed from the setlist. The current song keeps playing until it ends or you press Stop.": "Đã xóa khỏi danh sách. Bài đang hát vẫn phát đến hết hoặc khi bạn bấm Dừng.",
    "Paste a karaoke URL first.": "Dán link karaoke trước nhé.",
    "Use valid times (mm:ss or seconds); End must be after Start.": "Nhập thời gian dạng phút:giây hoặc số giây. Mốc kết thúc cần nằm sau mốc bắt đầu.",
    "Lyrics are too long for the relay (maximum 230 KB).": "Lời quá dài để đồng bộ (tối đa 230 KB).",
    "Combined output lyrics exceed 230 KB. Shorten the LRC or choose a single display language.": "Tổng lời đầu ra vượt 230 KB. Rút ngắn LRC hoặc chọn hiển thị một ngôn ngữ nhé.",
    "Saved.": "Đã lưu.",
    "Enter a positive MC duration (mm:ss or seconds).": "Nhập thời lượng nghỉ lớn hơn 0, dạng phút:giây hoặc số giây nhé.",
    "Remove all songs?": "Xóa tất cả bài trong danh sách?",
    "Setlist cleared. The current song keeps playing until it ends or you press Stop.": "Đã xóa danh sách. Bài đang hát vẫn phát đến hết hoặc khi bạn bấm Dừng.",
    "Searching…": "Đang tìm…",
    "Timed lyrics": "Lời có mốc thời gian",
    "Plain lyrics": "Lời chưa có thời gian",
    "No results.": "Chưa tìm thấy bài phù hợp.",
    "Search failed. Check your connection.": "Chưa tìm được lời. Kiểm tra kết nối rồi thử lại nhé.",
    "Synced lyrics picked. Press Add/Save to keep them.": "Đã chọn lời có thời gian. Bấm Thêm / Lưu để giữ lại nhé.",
    "Plain text only: it will scroll roughly evenly. During playback press T to time each line.": "Lời chưa có thời gian nên sẽ chạy theo nhịp ước tính. Khi phát nhạc, bấm T để gắn thời gian cho từng câu.",
    "Pause is not available for this link.": "Link này chưa hỗ trợ tạm dừng.",
    "Add a song first.": "Thêm một bài trước nhé.",
    "Stopped. Press Play to start again.": "Đã dừng. Bấm Phát để bắt đầu lại.",
    "Extension store opened. Install it in this browser.": "Đã mở cửa hàng tiện ích. Cài vào trình duyệt này nhé.",
    "Manokara opened in this browser profile.": "Đã mở Manokara trong cùng hồ sơ trình duyệt.",
    " (lyrics earlier)": " (lời sớm hơn)",
    " (lyrics later)": " (lời muộn hơn)",
    "System default": "Mặc định của máy",
    "Reroll the JIZURA lyric-motion style for the current song": "Chọn ngẫu nhiên một kiểu chuyển động JIZURA khác cho bài hiện tại",
    "Select JIZURA to randomize its lyric-motion style": "Chọn JIZURA để đổi ngẫu nhiên kiểu chuyển động lời",
    "JIZURA lyric-motion style randomized. Click again to reroll.": "Đã đổi kiểu chuyển động JIZURA. Bấm lần nữa để chọn kiểu khác nhé.",
    "The dotted area stays clear for a character.": "Vùng nét đứt được chừa trống cho nhân vật.",
    "Enable to keep the dotted centre area clear.": "Bật để chừa trống vùng nét đứt ở giữa.",
    "Monet keeps its original lyric-rail and portrait composition; alternating placement is not applied.": "Monet giữ bố cục gốc với dải lời và khung chân dung, nên không đổi lời sang hai bên.",
    "Pendolo renders its clockwork layout as one scene, so Keep centre free is skipped.": "Pendolo dựng cả bố cục đồng hồ thành một cảnh, nên không áp dụng chừa trống giữa khung.",
    "Claddagh already arranges lyrics around an open centre; its circular layout is preserved.": "Claddagh vốn xếp lời quanh vùng trống ở giữa, nên giữ nguyên bố cục vòng tròn.",
    "This effect combines lyrics and motion in one full-frame scene, so Keep centre free is skipped to preserve the full-frame effect.": "Hiệu ứng này ghép lời và chuyển động thành một cảnh toàn khung, nên giữ bố cục gốc thay vì chừa trống giữa khung.",
    "Lyrics alternate around the open centre; the Folia background and full-frame effects stay in place.": "Lời luân phiên quanh vùng trống ở giữa. Nền và hiệu ứng toàn khung của Folia vẫn giữ nguyên.",
    "Wait for the lyric relay to connect.": "Chờ kết nối đồng bộ lời một chút nhé.",
    "Popup blocked. Please allow popups.": "Trình duyệt đang chặn cửa sổ mới. Cho phép popup để mở lời nhé.",
    "Green-screen window opened. It shares the OBS effect output.": "Đã mở cửa sổ lời. Cửa sổ dùng cùng hiệu ứng với đầu ra OBS.",
    "OBS relay connected": "Đã kết nối OBS",
    "OBS relay active · another window controls lyrics": "OBS đã kết nối · cửa sổ khác đang điều khiển lời",
    "OBS relay unavailable on file:// · ": "Chưa kết nối OBS qua file:// · ",
    "open server version": "mở bản chạy trên máy chủ",
    "Lyric relay unavailable · check deployment": "Chưa đồng bộ được lời · kiểm tra máy chủ",
    "OBS relay unavailable · start the server": "Chưa kết nối OBS · hãy khởi động máy chủ",
    "OBS URL copied.": "Đã sao chép link OBS.",
    "Select and copy the OBS URL.": "Chọn và sao chép link OBS nhé.",
    "Previous OBS link revoked. Update your OBS Browser Source with this new URL.": "Link OBS cũ đã bị vô hiệu hóa. Dán link mới này vào nguồn Browser của OBS nhé.",
    "No lyrics for this song yet.": "Bài này chưa có lời.",
    "Find or import lyrics in the song editor.": "Tìm hoặc nhập lời trong mục Soạn bài hát nhé.",
    "Plain text: scrolling is approximate. Press T on each line to time it.": "Lời chưa có thời gian nên chỉ chạy ước tính. Bấm T ở từng câu để gắn thời gian.",
    "Play a song with lyrics first.": "Phát một bài có lời trước nhé.",
    "All lines already have times.": "Tất cả câu đã có mốc thời gian rồi.",
    "Drop an LRC file here, or paste lyrics. Romaji keeps the original timing.": "Thả file LRC hoặc dán lời vào đây. Romaji sẽ giữ nguyên thời gian của lời gốc.",
    "Romaji edited. Add/Save the song to keep your changes.": "Đã sửa Romaji. Bấm Thêm / Lưu để giữ thay đổi nhé.",
    "Display mode applies when you Add/Save this song.": "Chế độ hiển thị sẽ áp dụng khi bạn Thêm / Lưu bài này.",
    "Paste or import Japanese lyrics first.": "Dán hoặc nhập lời tiếng Nhật trước nhé.",
    "Lyrics exceed the 200,000-character limit.": "Lời vượt giới hạn 200.000 ký tự.",
    "No Japanese characters found in these lyrics.": "Chưa thấy chữ tiếng Nhật trong lời này.",
    "Romaji conversion is already running.": "Romaji đang được tạo, chờ một chút nhé.",
    "Loading the local Japanese dictionary…": "Đang tải từ điển tiếng Nhật…",
    "Conversion timed out. Check that the Japanese dictionary is deployed, then try again.": "Tạo Romaji mất quá lâu. Kiểm tra từ điển tiếng Nhật trên máy chủ rồi thử lại nhé.",
    "Could not load the Japanese converter. Restart the updated server and reload this page.": "Chưa tải được bộ chuyển tiếng Nhật. Khởi động lại máy chủ đã cập nhật rồi tải lại trang nhé.",
    "Romaji conversion failed: ": "Chưa tạo được Romaji: ",
    "Romaji unavailable: ": "Romaji chưa dùng được: ",
    "Romaji ready. Check names/readings, then Add/Save. All original LRC tags are preserved.": "Romaji đã sẵn sàng. Kiểm tra tên riêng và cách đọc rồi Thêm / Lưu nhé. Mọi thẻ LRC gốc được giữ nguyên.",
    "Create valid Romaji before downloading.": "Tạo bản Romaji hợp lệ rồi tải xuống nhé.",
    "Romaji LRC downloaded with the original timecodes. Add/Save to keep it in the setlist too.": "Đã tải LRC Romaji với thời gian gốc. Bấm Thêm / Lưu để giữ trong danh sách bài nữa nhé.",
    "Find the matching LRC on Lyricsify, then import its download or paste the copied lyrics.": "Tìm đúng bản LRC trên Lyricsify, rồi nhập file tải về hoặc dán lời đã sao chép.",
    "Choose a .lrc file.": "Chọn file .lrc nhé.",
    "LRC file is too large (maximum 500 KB).": "File LRC quá lớn (tối đa 500 KB).",
    "Invalid or oversized text. Check the file encoding.": "Nội dung không hợp lệ hoặc quá dài. Kiểm tra mã hóa của file nhé.",
    "Import failed: ": "Chưa nhập được file: ",
    "Import one LRC file at a time.": "Nhập từng file LRC một nhé.",
    "Saved Romaji loaded. You can edit its text; keep the LRC tags unchanged.": "Đã mở Romaji đã lưu. Bạn có thể sửa chữ, nhớ giữ nguyên các thẻ LRC nhé.",
    "Saved Romaji no longer matches this LRC. Create Romaji again.": "Romaji đã lưu không còn khớp với lời gốc. Tạo lại Romaji nhé.",
    "Create Romaji again after changing the original lyrics.": "Sau khi sửa lời gốc, hãy tạo lại Romaji nhé.",
    "Keep the same number of lines as the original LRC.": "Giữ số dòng giống LRC gốc nhé.",
    "Could not open browser session.": "Chưa mở được phiên sử dụng. Thử tải lại trang nhé.",
    "Could not open your browser session.": "Chưa mở được phiên sử dụng. Thử tải lại trang nhé.",
    "Could not open a room.": "Chưa tạo được phòng hát. Thử tải lại trang nhé.",
    "Room limit reached. Try again later.": "Máy chủ đang đầy phòng. Chủ máy chủ cần tăng giới hạn phòng rồi khởi động lại.",
    "Invalid host.": "Tên miền truy cập không khớp cấu hình máy chủ.",
    "Invalid origin.": "Nguồn truy cập không khớp cấu hình máy chủ.",
    "Failed to fetch": "Trình duyệt không kết nối được tới máy chủ.",
    "Network request failed.": "Trình duyệt không kết nối được tới máy chủ.",
    "Could not replace the OBS link.": "Chưa đổi được link OBS. Thử lại nhé.",
    "Edit lyric layout": "Chỉnh bố cục lời",
    "Main workspace": "Không gian làm việc",
    "Playlist and lyrics overlays": "Overlay playlist và lời hát",
    "Previous OBS links revoked. Update both lyrics and playlist Browser Sources with their new URLs.": "Đã thu hồi các link OBS cũ. Cập nhật link mới cho cả nguồn lời và playlist trong OBS nhé.",
    Help: "Hướng dẫn",
    "Open the guided tour": "Mở hướng dẫn từng bước",
    "Interface language": "Ngôn ngữ giao diện"
  };
  let o = /^vi\b/i.test(navigator.language || "") ? "vi" : "en";
  const l = nt.preferences.get("language");
  ["vi", "en"].includes(l) && (o = l);
  const s = [], h = document.title;
  function d(w) {
    if (w = String(w ?? ""), o === "en") return w;
    if (Object.hasOwn(i, w)) return i[w];
    const k = w.trim().replace(/\s+/g, " ");
    if (Object.hasOwn(i, k)) return w.replace(w.trim(), i[k]);
    let T = w.match(/^Creating Romaji… (\d+)%$/);
    if (T) return `Đang tạo Romaji… ${T[1]}%`;
    if (T = w.match(/^Imported (.+) \(([^)]+)\)\. Original timestamps and offset tags are retained\.$/), T) return `Đã nhập ${T[1]} (${T[2]}). Giữ nguyên thời gian và thẻ độ lệch gốc.`;
    if (T = w.match(/^Line (\d+): keep every timestamp and metadata tag unchanged\.$/), T) return `Dòng ${T[1]}: giữ nguyên mọi mốc thời gian và thẻ thông tin nhé.`;
    if (T = w.match(/^Line (\d+): keep blank lyric gaps unchanged\.$/), T) return `Dòng ${T[1]}: giữ nguyên khoảng trống giữa các câu nhé.`;
    if (T = w.match(/^Timed line (\d+)\.$/), T) return `Đã gắn thời gian cho câu ${T[1]}.`;
    const C = " Open it on YouTube to check.";
    if (w.endsWith(C)) return d(w.slice(0, -C.length)) + i[C];
    if (T = w.match(/^YouTube error ([^:]+): (.+)$/), T) return `Lỗi YouTube ${T[1]}: ${d(T[2])}`;
    for (const N of ["Romaji conversion failed: ", "Romaji unavailable: ", "Import failed: "])
      if (w.startsWith(N)) return i[N] + d(w.slice(N.length));
    return w;
  }
  const g = ["title", "aria-label", "placeholder", "label"];
  function y(w, k) {
    const T = document.createTreeWalker(w, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
    let C = w;
    do
      if (C.nodeType === 1) {
        if (C.matches("script,style,svg,[data-no-i18n]") || C.closest("script,style,svg,[data-no-i18n]")) continue;
        for (const N of g) if (C.hasAttribute(N)) {
          const U = C.getAttribute(N);
          Object.hasOwn(i, U) && k.push({
            node: C,
            attr: N,
            source: U
          });
        }
      } else if (C.nodeType === 3 && !C.parentElement?.closest("script,style,svg,[data-no-i18n]")) {
        const N = C.nodeValue, U = N.trim().replace(/\s+/g, " ");
        Object.hasOwn(i, U) && k.push({
          node: C,
          source: N
        });
      }
    while (C = T.nextNode());
  }
  function m(w, k = !1) {
    for (const {
      node: T,
      attr: C,
      source: N
    } of w)
      k && !T.isConnected || (C ? T.setAttribute(C, d(N)) : T.nodeValue = d(N));
  }
  function E(w) {
    if (o === "en") return w;
    const k = document.createElement("template");
    k.innerHTML = w;
    const T = [];
    return y(k.content, T), m(T), k.innerHTML;
  }
  function R(w) {
    return o === "en" ? w : w.replace(/\b(title|aria-label)="([^"]*)"/g, (k, T, C) => `${T}="${d(C).replace(/&/g, "&amp;").replace(/"/g, "&quot;")}"`).replace(/(^|>)([^<>]*)(?=<|$)/g, (k, T, C) => T + d(C));
  }
  function S() {
    document.documentElement.lang = o, document.title = d(h), m(s, !0);
    const w = document.querySelector("#language");
    w && (w.value = o);
  }
  function O() {
    const w = "#relayStatus,#playbackState,#now,#time,#msg,#offv,#centerHint,#audioStatus,#lyricsStatus,#lyricLoadStatus,#pitchStatus,#libraryCount,#libraryEmpty,#libraryList,#liveLyricModeStatus,[data-pitch-value],#ftitle,#songDialogTitle,#add,#pause,#stage,#pan,#lres,#list,#lrandom";
    document.querySelectorAll(w).forEach((k) => k.setAttribute("data-no-i18n", "")), y(document.body, s), document.querySelectorAll(w).forEach((k) => k.removeAttribute("data-no-i18n")), S();
  }
  function F(w) {
    !["vi", "en"].includes(w) || w === o || (o = w, nt.preferences.set("language", w), S(), window.dispatchEvent(new CustomEvent("manokara:languagechange")));
  }
  window.ManokaraI18n = {
    text: d,
    html: E,
    markup: R,
    init: O,
    setLanguage: F,
    get language() {
      return o;
    }
  };
})();
function Hr(i = globalThis, o = () => performance.now()) {
  const l = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Set(), h = /* @__PURE__ */ new Set(), d = new AbortController();
  let g = !1, y = !1;
  function m(C) {
    C.handle != null && i[C.kind === "interval" ? "clearInterval" : C.kind === "frame" ? "cancelAnimationFrame" : "clearTimeout"](C.handle), C.handle = null;
  }
  function E(C) {
    if (g || y || !l.has(C)) return;
    const N = () => {
      g || y || !l.has(C) || (C.kind !== "interval" && (l.delete(C), C.handle = null), C.callback());
    };
    C.kind === "interval" ? C.handle = i.setInterval(N, C.ms) : C.kind === "frame" ? C.handle = i.requestAnimationFrame(N) : (C.due = o() + C.remaining, C.handle = i.setTimeout(N, C.remaining));
  }
  function R(C, N, U = 0) {
    if (g) return () => {
    };
    const P = {
      kind: C,
      callback: N,
      ms: U,
      remaining: U,
      handle: null
    };
    return l.add(P), E(P), () => {
      m(P), l.delete(P);
    };
  }
  function S(C) {
    return g ? (C(), () => {
    }) : (s.add(C), () => {
      s.delete(C) && C();
    });
  }
  function O(C, N, U, P) {
    F(C, N, U, P);
    let x = !0;
    const D = (...X) => {
      x && !g && !y && U(...X);
    };
    C.addEventListener(N, D, P);
    const K = {
      target: C,
      type: N,
      callback: U,
      capture: typeof P == "boolean" ? P : !!P?.capture
    }, Z = S(() => {
      x = !1, C.removeEventListener(N, D, {
        capture: K.capture
      }), h.delete(K);
    });
    return K.remove = Z, g || h.add(K), Z;
  }
  function F(C, N, U, P) {
    const x = typeof P == "boolean" ? P : !!P?.capture;
    for (const D of h) D.target === C && D.type === N && D.callback === U && D.capture === x && D.remove();
  }
  function w() {
    if (!(g || y)) {
      y = !0;
      for (const C of l)
        C.kind === "timeout" && (C.remaining = Math.max(0, C.due - o())), m(C);
    }
  }
  function k() {
    if (!(g || !y)) {
      y = !1;
      for (const C of l) E(C);
    }
  }
  function T() {
    if (!g) {
      g = !0, d.abort();
      for (const C of l) m(C);
      l.clear();
      for (const C of s)
        try {
          C();
        } catch {
        }
      s.clear();
    }
  }
  return {
    interval: (C, N) => R("interval", C, N),
    timeout: (C, N) => R("timeout", C, N),
    frame: (C) => R("frame", C),
    own: S,
    listen: O,
    unlisten: F,
    suspend: w,
    resume: k,
    dispose: T,
    signal: d.signal,
    get disposed() {
      return g;
    },
    get suspended() {
      return y;
    },
    get timerCount() {
      return l.size;
    },
    get activeTimerCount() {
      return [...l].filter((C) => C.handle != null).length;
    },
    get cleanupCount() {
      return s.size;
    }
  };
}
(() => {
  const i = Hr(), o = [{
    target: "#setlistSide .section-head",
    en: ["Your evening, one song at a time", "Your songs live in this list. Click a song to play it; use its small buttons to edit, reorder or remove it. The list is saved in this browser."],
    vi: ["Danh sách bài của bạn", "Các bài bạn thêm nằm ở đây. Bấm vào một bài để phát; các nút nhỏ bên cạnh giúp sửa, đổi thứ tự hoặc xóa bài. Danh sách được lưu ngay trên trình duyệt này."]
  }, {
    target: ".header-search",
    en: ["Find a song without hunting for links", "Type a song or artist here. Karaoke prefers backing-track versions; switch it off for regular videos. Pick a result or use ↑/↓ and Enter to fill the song editor. Review the song and add lyrics before saving it to the setlist."],
    vi: ["Tìm bài ngay, khỏi đi sao chép link", "Gõ tên bài hoặc ca sĩ ở đây. Bật Karaoke để ưu tiên bản nhạc hát; tắt nếu muốn tìm video thường. Bấm kết quả hoặc dùng ↑/↓ và Enter để điền vào phần thêm bài. Xem lại bài, thêm lời nếu cần rồi lưu vào danh sách nhé."]
  }, {
    tab: "song",
    target: ".field-grid",
    en: ["Start with a karaoke link", "Paste a YouTube link or a direct audio/video URL. Manokara tries to fetch the title, and you can rename it whenever you like."],
    vi: ["Bắt đầu bằng một link karaoke", "Dán link YouTube hoặc link trực tiếp đến file nhạc / video. Manokara sẽ thử lấy tên bài giúp bạn; bạn cũng có thể đặt lại tên cho dễ nhớ."]
  }, {
    tab: "song",
    target: ".clip-row",
    en: ["Sing the whole song, or just your favourite part", "Start and End accept mm:ss or seconds. Leave End empty to play to the end. Lyric time zero corresponds to your chosen start point."],
    vi: ["Hát cả bài hoặc chọn đoạn bạn thích", "Mốc bắt đầu và kết thúc nhận dạng phút:giây hoặc số giây. Để trống kết thúc nếu muốn phát hết bài. Thời gian 0 của lời tương ứng với điểm bắt đầu bạn chọn."]
  }, {
    tab: "song",
    target: ".search-row",
    en: ["Find the right lyrics", "Search by song or artist, then choose a result below. Timed lyrics follow the music; plain lyrics need timing. If LRCLIB has no match, Lyricsify opens another place to look. Choose the same version as your karaoke audio."],
    vi: ["Tìm lời đúng bản bạn hát", "Gõ tên bài hoặc ca sĩ, rồi chọn kết quả bên dưới. Lời có mốc thời gian sẽ chạy theo nhạc; lời thường cần gắn thêm thời gian. Chưa có trên LRCLIB thì thử Lyricsify nhé. Nhớ chọn bản khớp với nhạc karaoke của bạn."]
  }, {
    tab: "song",
    target: "#llrc",
    en: ["Already have an LRC? Bring it along", "Paste your lyrics here, drop an .lrc file into this area, or use Import LRC above. Keep the [mm:ss.xx] timestamps: they tell every effect when each line should appear."],
    vi: ["Có file LRC rồi thì dùng luôn", "Dán lời vào đây, thả file .lrc vào vùng này hoặc bấm Nhập file LRC ở phía trên. Giữ các mốc [phút:giây] nhé — mọi hiệu ứng dựa vào chúng để biết lúc nào hiện từng câu."]
  }, {
    tab: "song",
    target: ".romaji-row",
    en: ["Japanese lyrics, easier to read", "Create Romaji adds Latin-letter readings without changing the original timecodes. Choose Original, Romaji or Japanese + Romaji. The first run needs to load a dictionary; review names and unusual readings before saving."],
    vi: ["Lời tiếng Nhật dễ đọc hơn", "Tạo Romaji giúp thêm cách đọc bằng chữ Latin và giữ nguyên mốc thời gian gốc. Bạn chọn lời gốc, Romaji hoặc cả hai đều được. Lần đầu cần tải từ điển một chút; nhớ xem lại tên riêng và cách đọc trước khi lưu nhé."]
  }, {
    tab: "song",
    target: ".form-actions",
    en: ["Save your song", "Add to setlist keeps the link and lyrics together. Song key saves a semitone shift for this song (0 is the original key). When editing, this button becomes Save changes. A positive lyric offset makes words appear earlier; a negative value makes them appear later."],
    vi: ["Lưu bài là sẵn sàng hát", "Bấm Thêm vào danh sách để lưu cả link và lời. Tông bài hát lưu số nửa cung cần tăng giảm riêng cho bài này (0 là tông gốc). Khi sửa bài, nút sẽ thành Lưu thay đổi. Độ lệch lời dương cho chữ hiện sớm hơn, âm cho chữ hiện muộn hơn."]
  }, {
    target: ".transport",
    en: ["Take the stage", "Play starts your set. Pause/Resume, previous, next and Stop are here, alongside volume. Below, Countdown gives you a moment before a song starts; set it to 0 to start straight away."],
    vi: ["Đến lúc cất giọng rồi", "Bấm Phát để bắt đầu. Tạm dừng / Tiếp tục, bài trước, bài tiếp, Dừng và âm lượng đều ở đây. Đếm ngược bên dưới cho bạn vài giây chuẩn bị; đặt 0 nếu muốn vào bài ngay."]
  }, {
    target: ".lyrics-footer",
    en: ["Make the words match what you hear", "Follow along in Live lyrics. If words are late, tap +0.5 s; if they are early, tap −0.5 s. Reset removes the offset. For plain lyrics, press T during playback to timestamp the next untimed line (outside text fields)."],
    vi: ["Chỉnh cho lời khớp với nhạc", "Theo dõi câu đang hát trong khung lời. Lời đến muộn thì bấm +0.5 s; đến sớm thì bấm −0.5 s. Đặt lại đưa độ lệch về 0. Với lời chưa có thời gian, bấm T khi đang phát để gắn mốc cho câu tiếp theo chưa được gắn; nhớ bấm ngoài ô nhập chữ nhé."]
  }, {
    tab: "song",
    target: "#mcDetails",
    details: "#mcDetails",
    en: ["Leave a little room between songs", "Add an MC break for a note, introduction or a breather. Set its duration, then Add break. It joins your setlist and advances to the next item when its time is up."],
    vi: ["Chừa một chút thời gian giữa các bài", "Thêm khoảng nghỉ để dẫn chuyện, giới thiệu bài hoặc lấy hơi. Nhập lời nhắc, thời lượng rồi bấm Thêm khoảng nghỉ. Mục này nằm trong danh sách và sẽ chuyển tiếp khi hết giờ."]
  }, {
    tab: "output",
    target: ".obs-link",
    en: ["Send the lyrics to OBS", "Copy this link into the URL field of an OBS Browser Source. Keep the source active: disable “Shutdown source when not visible”. Keep this controller open while playing. Open lyrics window above gives you the same output in a separate window."],
    vi: ["Đưa lời sang OBS", "Sao chép link này vào ô URL của nguồn Browser trong OBS. Giữ nguồn hoạt động: tắt “Shutdown source when not visible”. Khi hát, cứ để trang điều khiển này mở. Nút Mở cửa sổ lời phía trên sẽ cho bạn cùng đầu ra trong một cửa sổ riêng."]
  }, {
    tab: "output",
    target: ".settings-grid",
    en: ["Pick a look that suits your song", "Choose JIZURA, Folia or another lyric style. Transparent keeps the glow and particles intact in OBS without chroma key; Green screen is also available. Pick a palette if you want different colours."],
    vi: ["Chọn hiệu ứng hợp với bài", "Thử JIZURA, Folia hoặc các kiểu lời khác. Nền Trong suốt giữ được ánh sáng và hạt hiệu ứng trong OBS mà không cần lọc phông xanh. Bạn vẫn có thể chọn Phông xanh hoặc đổi bảng màu theo ý thích."]
  }, {
    tab: "output",
    target: ".output-reaction",
    en: ["Let supported Folia effects feel the music", "Enable audio reaction, select the karaoke browser tab and tick Share tab audio. Only audio levels are shared, with no recording. This adds motion to supported effects; lyric timing still comes from the LRC, not automatic beat detection."],
    vi: ["Cho Folia chuyển động theo nhạc", "Bật phản ứng theo nhạc, chọn tab karaoke rồi bật chia sẻ âm thanh của tab. Chỉ mức âm thanh được gửi đi, không ghi âm. Hiệu ứng hỗ trợ sẽ phản ứng theo nhạc; thời gian lời vẫn lấy từ LRC, chưa phải tự nhận nhịp để gắn thời gian."]
  }, {
    tab: "output",
    target: ".type-settings",
    en: ["Make the type your own", "Adjust the font, size and bold setting for styles that support them. JIZURA controls its own typography, so those fields are disabled there. Use Shuffle JIZURA style above to try another motion, without changing the song."],
    vi: ["Chỉnh chữ theo ý bạn", "Bạn có thể đổi phông, cỡ và chữ đậm với những kiểu có hỗ trợ. JIZURA tự quyết định kiểu chữ nên các ô này sẽ bị khóa khi chọn JIZURA. Muốn thử chuyển động khác, bấm Đổi ngẫu nhiên kiểu JIZURA ở phía trên — bài hát vẫn giữ nguyên."]
  }, {
    tab: "output",
    target: "#centerRow",
    en: ["Leave the middle for your character", "Keep centre free puts alternating lines at the sides on wide frames, or above/below on tall ones. Some Folia scenes keep their original layout; the note here explains the selected effect. Match the frame shape to your OBS canvas."],
    vi: ["Chừa chỗ ở giữa cho nhân vật", "Chừa trống giữa khung cho lời luân phiên hai bên khi khung ngang, hoặc trên / dưới khi khung dọc. Một số cảnh Folia giữ bố cục gốc; ghi chú ở đây sẽ nói rõ với hiệu ứng bạn đang chọn. Chọn dáng khung khớp với canvas OBS nhé."]
  }, {
    target: ".header-actions",
    en: ["You are ready — come back any time", "Change the language or light/dark theme here. Key opens the built-in pitch controls: −/+ shifts by one semitone, Original key resets it. Each song remembers its key, and playback speed stays unchanged. YouTube key shifting needs server playback. Tap ? to revisit the guide."],
    vi: ["Vậy là sẵn sàng rồi nhé", "Đổi ngôn ngữ hoặc giao diện sáng / tối ở đây. Nút Tông mở bộ chỉnh ngay trong app: −/+ đổi một nửa cung, Tông gốc để đặt lại. Mỗi bài nhớ tông riêng và tốc độ nhạc vẫn giữ nguyên. Đổi tông YouTube cần bật phát qua máy chủ. Khi cần xem lại, cứ bấm ? nhé."]
  }], l = [{
    overlay: "playlist",
    target: ".studio-targets",
    en: ["Two outputs, one editor", "Playlist overlay shows the current song, setlist and next song. Lyrics overlay arranges the animated words. Each has its own OBS link. Switching between them keeps the music playing."],
    vi: ["Hai đầu ra, chỉnh ở cùng một chỗ", "Overlay playlist hiện bài đang hát, danh sách bài và bài tiếp theo. Overlay lời dùng để canh khung chữ chạy. Mỗi phần có một link OBS riêng; bạn chuyển qua lại thì nhạc vẫn chạy nhé."]
  }, {
    overlay: "playlist",
    target: "#studioPresets",
    en: ["Choose a playlist design", "Try Glass, Paper, Minimal, Card, Vinyl or Signal. Each changes the layout and visual treatment. Choosing a preset replaces the playlist appearance; you can then customize it below."],
    vi: ["Chọn kiểu playlist bạn thích", "Thử Kính mờ, Trang giấy, Tối giản, Thẻ bài hát, Đĩa nhạc hoặc Thanh tín hiệu. Mỗi kiểu có bố cục và cách trình bày riêng. Chọn mẫu sẽ thay giao diện playlist hiện tại; sau đó bạn chỉnh tiếp ở bên dưới."]
  }, {
    overlay: "playlist",
    target: "#studioFrame",
    en: ["Match your OBS canvas", "Choose a landscape or portrait frame. The preview keeps this aspect ratio. Use the displayed width and height for both OBS Browser Sources. Changing the frame scales your existing blocks."],
    vi: ["Chọn khung khớp với OBS", "Chọn khung ngang hoặc dọc; phần xem trước sẽ giữ đúng tỉ lệ đó. Nhập cùng chiều rộng và chiều cao này cho hai nguồn Browser trong OBS. Đổi khung cũng sẽ co giãn các khối bạn đã đặt."]
  }, {
    overlay: "playlist",
    target: "#studioLayoutSection",
    en: ["Move each block, or keep them together", "Separate blocks lets you position the current song, list and next song independently. One unified panel keeps them aligned so you can move and resize the whole playlist together."],
    vi: ["Tách từng khối hoặc gom cho dễ canh", "Tách từng khối cho bạn đặt bài đang hát, danh sách và bài tiếp theo ở các vị trí riêng. Gom thành một bảng giữ chúng thẳng hàng để bạn kéo và đổi kích thước cả playlist cùng lúc."]
  }, {
    overlay: "playlist",
    target: "#studioBlockSection",
    en: ["Select the part you want to edit", "Choose Now Singing, Song List or Next On. The controls below apply to that section. Show this block lets you hide it; in unified mode, position and size apply to the whole panel."],
    vi: ["Chọn phần muốn chỉnh", "Bấm Bài đang hát, Danh sách bài hoặc Bài tiếp theo rồi chỉnh ở bên dưới. Bỏ chọn Hiện khối này nếu muốn ẩn phần đó. Khi gom thành một bảng, vị trí và kích thước sẽ áp dụng cho cả bảng."]
  }, {
    overlay: "playlist",
    target: "#studioGeometry",
    en: ["Position and resize without stretching", "X and Y set the position; Width and Height set the size. Keep aspect ratio links width and height when resizing. You can also drag in the preview, resize from any of four corners or four edges, or use arrow keys; Shift moves in larger steps. Top center and Bottom center place the block quickly."],
    vi: ["Canh vị trí, đổi kích thước cho vừa", "X và Y là vị trí; Rộng và Cao là kích thước. Bật Giữ tỉ lệ rộng/cao để phóng to, thu nhỏ mà không méo khung. Bạn cũng có thể kéo trong phần xem trước, kéo một trong 4 góc hoặc 4 cạnh để đổi cỡ, hoặc dùng phím mũi tên; giữ Shift để dịch nhanh hơn. Giữa trên và Giữa dưới giúp đặt khối nhanh vào hai vị trí đó."]
  }, {
    overlay: "playlist",
    target: "#blockTypography",
    en: ["Customize the headings and text", "Rename the selected heading, adjust text size and alignment, or toggle bold. These settings are for the playlist; lyric fonts and effects have their own controls in Lyrics overlay."],
    vi: ["Chỉnh tiêu đề và chữ", "Đổi tên tiêu đề đang chọn, cỡ chữ, căn trái / giữa / phải hoặc bật chữ đậm. Đây là phần chữ của playlist; font và hiệu ứng lời hát có bộ chỉnh riêng ở Overlay lời."]
  }, {
    overlay: "playlist",
    target: "#playlistAppearance",
    en: ["Colors and list content", "Adjust text, accent and panel colors, opacity, corners and font. List content can show the whole setlist, upcoming songs or sung history. Numbers, progress and Hide when idle are optional."],
    vi: ["Đổi màu và chọn nội dung danh sách", "Chỉnh màu chữ, màu nhấn, nền, độ đậm nền, bo góc và font. Danh sách có thể hiện cả setlist, các bài sắp hát hoặc những bài đã hát. Bạn cũng có thể bật số thứ tự, tiến trình và ẩn khi chưa phát bài."]
  }, {
    overlay: "playlist",
    target: "#studioAutoScrollField",
    en: ["Let viewers see the whole list", "Auto-scroll moves long lists down and back up. Set its speed and the pause at each end below. Short lists stay still. With scrolling off, Static list limit controls how many songs appear."],
    vi: ["Cho người xem thấy hết danh sách", "Bật tự cuộn để danh sách dài chạy xuống rồi quay lên. Chỉnh tốc độ và thời gian dừng ở mỗi đầu ngay bên dưới. Danh sách ngắn sẽ đứng yên; nếu tắt cuộn, Số bài khi tắt cuộn quyết định số bài được hiện."]
  }, {
    overlay: "playlist",
    target: ".studio-preview-toolbar",
    en: ["Preview before going live", "Sample data helps you arrange the overlay without starting a song; Live data uses your current setlist and playback. Checkerboard, dark, light and scene backgrounds are only preview aids. Both overlays shows playlist and lyrics together."],
    vi: ["Xem trước rồi hãy lên sóng", "Dữ liệu mẫu giúp canh overlay mà chưa cần phát bài; Bài đang phát lấy dữ liệu thật từ phiên hát. Nền caro, tối, sáng và mẫu livestream chỉ để dễ nhìn khi chỉnh. Bật Cả hai overlay để xem playlist và lời cùng nhau."]
  }, {
    overlay: "playlist",
    target: ".studio-history-tools",
    en: ["A closer look, and a way back", "View larger opens a bigger preview. Undo and Redo move through layout edits; Reset layout restores the selected output’s layout. Your changes are saved automatically in this browser."],
    vi: ["Xem rõ hơn, sửa nhầm thì quay lại", "Xem lớn mở khung xem trước rộng hơn. Hoàn tác và Làm lại giúp lùi / tiến qua các lần chỉnh bố cục; Đặt lại bố cục đưa đầu ra đang chọn về bố cục mặc định. Các chỉnh sửa được tự lưu trong trình duyệt này."]
  }, {
    overlay: "playlist",
    target: ".studio-link",
    en: ["Add the playlist to OBS", "Copy this link into a separate OBS Browser Source for the playlist. Match its dimensions to the frame above. Keep Manokara open while singing and disable “Shutdown source when not visible” in OBS."],
    vi: ["Đưa playlist vào OBS", "Sao chép link này vào một nguồn Browser riêng cho playlist. Đặt kích thước nguồn giống khung đã chọn phía trên. Khi hát, giữ Manokara mở và tắt “Shutdown source when not visible” trong OBS nhé."]
  }, {
    overlay: "lyrics",
    target: "#studioLyricSettings",
    en: ["Style your animated lyrics here", "Choose the effect, transparency, palette, font and size here, just as in Karaoke → OBS output. These are shared settings. Classic karaoke also has a Sung highlight color; Keep centre free leaves space for your character in supported styles."],
    vi: ["Chỉnh hiệu ứng lời ngay tại đây", "Chọn hiệu ứng, nền trong suốt, bảng màu, font và cỡ chữ giống phần Đầu ra OBS ở Karaoke. Hai nơi dùng chung một bộ setting. Karaoke cổ điển có thêm Màu quét; Chừa trống giữa khung giúp dành chỗ cho nhân vật với các kiểu có hỗ trợ."]
  }, {
    overlay: "lyrics",
    target: "#studioGeometry",
    en: ["Place the lyric viewport", "The eight text effects use a compact frame fitted to the longest lines in the song; manual geometry edits turn auto-fit off. Scene effects and Keep centre free retain the full lyric viewport. Move or resize from any corner or edge; Keep aspect ratio preserves its shape. Effect and lyric content are unchanged; for Classic karaoke, word-timed LRC gives a more accurate sweep than line-only LRC."],
    vi: ["Đặt khung lời vào đúng chỗ", "Tám hiệu ứng chữ dùng khung gọn ôm theo các câu dài nhất trong bài; chỉnh vị trí hoặc cỡ thủ công sẽ tắt tự ôm. Hiệu ứng dựng cảnh và Chừa trống giữa khung giữ vùng lời đầy đủ. Kéo mọi góc hoặc cạnh để đổi cỡ; Giữ tỉ lệ rộng/cao giúp khung không bị méo. Hiệu ứng và nội dung lời vẫn giữ nguyên; Karaoke cổ điển sẽ quét sát hơn nếu LRC có mốc từng từ thay vì chỉ từng câu."]
  }, {
    overlay: "lyrics",
    target: ".studio-link",
    en: ["The lyrics have their own OBS link", "This is now the lyrics link. Copy it into your lyric Browser Source, keeping the playlist as a second source. The saved viewport and appearance apply to the lyric output."],
    vi: ["Lời hát có link OBS riêng", "Link ở đây lúc này là link lời hát. Sao chép vào nguồn Browser dành cho lời; playlist vẫn là một nguồn riêng. Đầu ra lời sẽ dùng khung và giao diện bạn đã chỉnh."]
  }, {
    overlay: "lyrics",
    target: ".studio-export",
    en: ["Save a copy of your layout", "Export layout downloads a JSON file for backup or another browser; Import layout restores one. It contains the overlay layout, not your songs. To revisit this guide, open Overlay and press ?; Karaoke has its own tour."],
    vi: ["Giữ một bản bố cục để dùng lại", "Xuất bố cục tải file JSON để cất hoặc mang sang trình duyệt khác; Nhập bố cục mở lại file đó. File này lưu bố cục overlay, không kèm danh sách bài. Muốn xem lại hướng dẫn, vào Overlay rồi bấm ?; tab Karaoke có tour riêng nhé."]
  }], s = {
    en: {
      guide: "Getting started",
      overlayGuide: "Overlay guide",
      close: "Close guide",
      skip: "Skip guide",
      back: "Back",
      next: "Next",
      done: "Let’s sing",
      overlayDone: "Done",
      step: "Step",
      of: "of",
      language: "Guide language"
    },
    vi: {
      guide: "Làm quen với Manokara",
      overlayGuide: "Hướng dẫn chỉnh Overlay",
      close: "Đóng hướng dẫn",
      skip: "Bỏ qua",
      back: "Quay lại",
      next: "Tiếp",
      done: "Bắt đầu hát thôi",
      overlayDone: "Xong",
      step: "Bước",
      of: "/",
      language: "Ngôn ngữ hướng dẫn"
    }
  };
  let h = o, d, g, y, m, E = 0, R = !1, S, O = 0, F = 0;
  const w = (te) => document.querySelector(te);
  function k() {
    const te = window.visualViewport;
    return {
      left: te?.offsetLeft || 0,
      top: te?.offsetTop || 0,
      width: te?.width || innerWidth,
      height: te?.height || innerHeight
    };
  }
  function T(te, W) {
    const J = te.getBoundingClientRect();
    let re = Math.max(W.left + 6, J.left - 6), ne = Math.max(W.top + 6, J.top - 6), j = Math.min(W.left + W.width - 6, J.right + 6), v = Math.min(W.top + W.height - 6, J.bottom + 6);
    for (let B = te.parentElement; B && B !== document.body; B = B.parentElement) {
      const _ = getComputedStyle(B), b = B.getBoundingClientRect();
      /auto|scroll|hidden|clip/.test(_.overflowX) && (re = Math.max(re, b.left), j = Math.min(j, b.right)), /auto|scroll|hidden|clip/.test(_.overflowY) && (ne = Math.max(ne, b.top), v = Math.min(v, b.bottom));
    }
    return {
      left: re,
      top: ne,
      right: Math.max(re, j),
      bottom: Math.max(ne, v),
      width: Math.max(0, j - re),
      height: Math.max(0, v - ne)
    };
  }
  function C() {
    if (O = 0, !R) return;
    const te = w(h[E].target);
    if (!te) return;
    const W = k(), J = T(te, W), re = 16, ne = 12;
    d.style.setProperty("--tour-height", W.height + "px"), d.style.setProperty("--tour-width", W.width + "px"), g.style.width = Math.min(390, W.width - ne * 2) + "px", g.style.maxHeight = Math.max(140, Math.min(W.height - ne * 2, W.width <= 620 && W.height >= 500 ? W.height * 0.6 : W.height)) + "px";
    const j = g.getBoundingClientRect(), v = j.width, B = j.height;
    let _, b;
    if (W.width <= 620)
      _ = W.left + (W.width - v) / 2, b = W.top + W.height - B - ne;
    else {
      const me = [{
        x: J.right + re,
        y: J.top
      }, {
        x: J.left - v - re,
        y: J.top
      }, {
        x: J.left,
        y: J.bottom + re
      }, {
        x: J.left,
        y: J.top - B - re
      }], se = (ce) => Math.max(W.left + ne, Math.min(ce, W.left + W.width - v - ne)), Le = (ce) => Math.max(W.top + ne, Math.min(ce, W.top + W.height - B - ne));
      ({
        x: _,
        y: b
      } = me.map((ce) => {
        const xe = se(ce.x), Ee = Le(ce.y), be = Math.max(0, Math.min(xe + v, J.right) - Math.max(xe, J.left)) * Math.max(0, Math.min(Ee + B, J.bottom) - Math.max(Ee, J.top));
        return {
          x: xe,
          y: Ee,
          score: be + Math.abs(ce.x - xe) + Math.abs(ce.y - Ee)
        };
      }).sort((ce, xe) => ce.score - xe.score)[0]);
    }
    Object.assign(g.style, {
      left: _ + "px",
      top: b + "px"
    }), Object.assign(y.style, {
      left: J.left + "px",
      top: J.top + "px",
      width: J.width + "px",
      height: J.height + "px"
    });
    const M = d.querySelectorAll(".tour-mask"), ee = [{
      left: 0,
      top: 0,
      width: innerWidth,
      height: J.top
    }, {
      left: 0,
      top: J.bottom,
      width: innerWidth,
      height: Math.max(0, innerHeight - J.bottom)
    }, {
      left: 0,
      top: J.top,
      width: J.left,
      height: J.height
    }, {
      left: J.right,
      top: J.top,
      width: Math.max(0, innerWidth - J.right),
      height: J.height
    }];
    M.forEach((me, se) => {
      for (const [Le, Se] of Object.entries(ee[se])) me.style[Le] = Math.max(0, Se) + "px";
    });
  }
  function N() {
    R && !O && (O = i.frame(C));
  }
  function U() {
    R && (x(), N());
  }
  function P() {
    const te = ManokaraI18n.language, W = s[te], [J, re] = h[E][te];
    q.ui.updateTour({
      open: R,
      language: te,
      languageLabel: W.language,
      eyebrow: h === l ? W.overlayGuide : W.guide,
      title: J,
      body: re,
      progress: `${W.step} ${E + 1} ${W.of} ${h.length}`,
      meter: (E + 1) / h.length * 100,
      closeLabel: W.close,
      skipLabel: W.skip,
      backLabel: W.back,
      nextLabel: E === h.length - 1 ? h === l ? W.overlayDone : W.done : W.next,
      backDisabled: E === 0
    }), N();
  }
  function x() {
    const te = h[E], W = w("#tourReactRoot"), J = te.tab === "song" ? w("#songEditorDialog") : document.body;
    W.parentElement !== J && J.append(W), m.showMain?.(h === l ? "playlist" : "karaoke"), te.overlay && ManokaraStudio.view.target !== te.overlay && ManokaraStudio.showTarget(te.overlay), h === o && m.showTab(te.tab || "output"), te.details && (w(te.details).open = !0);
    const re = w(te.target);
    if (re) {
      for (let ne = re; ne && ne !== document.body; ne = ne.parentElement)
        ne.tagName === "DETAILS" && (ne.open = !0);
      re.scrollIntoView({
        block: "center",
        inline: "nearest",
        behavior: "instant"
      });
    }
  }
  function D(te) {
    E = Math.max(0, Math.min(te, h.length - 1));
    const W = ++F;
    P(), x(), i.frame(() => {
      if (!R || W !== F) return;
      C();
      const J = k(), re = w(h[E].target);
      if (!re) return;
      const ne = re.getBoundingClientRect(), j = g.getBoundingClientRect();
      if (J.width <= 620 && ne.bottom > j.top - 16) {
        let v = re.parentElement;
        for (; v && v !== document.body && !(v.scrollHeight > v.clientHeight && /auto|scroll/.test(getComputedStyle(v).overflowY)); ) v = v.parentElement;
        const B = ne.bottom - j.top + 24;
        v && v !== document.body ? v.scrollTop += B : window.scrollBy({
          top: B,
          behavior: "instant"
        }), C();
      }
      d.querySelector('[data-tour="next"]').focus({
        preventScroll: !0
      });
    });
  }
  function K(te) {
    if (R) {
      if (te.key === "Escape") {
        te.preventDefault(), te.stopImmediatePropagation(), he();
        return;
      }
      if (te.key === "Tab") {
        const W = [...g.querySelectorAll("button:not([disabled]),select")], J = W[0], re = W.at(-1);
        te.shiftKey && document.activeElement === J ? (te.preventDefault(), re.focus()) : !te.shiftKey && document.activeElement === re && (te.preventDefault(), J.focus());
        return;
      }
      te.target.tagName !== "SELECT" && (te.key === "ArrowRight" && (te.preventDefault(), Z()), te.key === "ArrowLeft" && (te.preventDefault(), D(E - 1)));
    }
  }
  function Z() {
    E === h.length - 1 ? he() : D(E + 1);
  }
  function X() {
    if (R) return;
    w("#transposeDialog").hidden || w("#transposeClose").click();
    const te = [...document.querySelectorAll(".app-header,.main-tabs,#grid,#playlistStudio,.app-footer")];
    S = {
      focus: document.activeElement,
      main: m.main?.() || "karaoke",
      overlay: ManokaraStudio.view,
      tab: w("#songEditorDialog").open ? "song" : "output",
      details: [...document.querySelectorAll("#grid details,#playlistStudio details,#songEditorDialog details")].map((W) => ({
        node: W,
        open: W.open
      })),
      scroll: [...document.querySelectorAll("main,main *,#playlistStudio,#playlistStudio *")].filter((W) => W.scrollHeight > W.clientHeight || W.scrollWidth > W.clientWidth).map((W) => ({
        node: W,
        top: W.scrollTop,
        left: W.scrollLeft
      })),
      x: scrollX,
      y: scrollY,
      background: te.map((W) => ({
        node: W,
        inert: W.inert
      }))
    }, h = S.main === "playlist" ? l : o, S.background.forEach(({
      node: W
    }) => W.inert = !0), R = !0, i.listen(document, "keydown", K, !0), i.listen(document, "scroll", N, !0), i.listen(window, "resize", U), window.visualViewport?.addEventListener("resize", U), window.visualViewport?.addEventListener("scroll", N), D(0);
  }
  function he() {
    if (!R) return;
    R = !1, F++, P(), typeof O == "function" && O(), O = 0, i.unlisten(document, "keydown", K, !0), i.unlisten(document, "scroll", N, !0), i.unlisten(window, "resize", U), window.visualViewport?.removeEventListener("resize", U), window.visualViewport?.removeEventListener("scroll", N), document.body.append(w("#tourReactRoot")), S.details.forEach(({
      node: W,
      open: J
    }) => W.open = J), m.showTab(S.tab), m.showMain?.(S.main), ManokaraStudio.restoreView(S.overlay), S.background.forEach(({
      node: W,
      inert: J
    }) => W.inert = J), S.scroll.forEach(({
      node: W,
      top: J,
      left: re
    }) => {
      W.scrollTop = J, W.scrollLeft = re;
    }), window.scrollTo({
      left: S.x,
      top: S.y,
      behavior: "instant"
    }), (S.focus?.isConnected ? S.focus : w("#help")).focus({
      preventScroll: !0
    });
  }
  function fe(te) {
    m = te, d = document.querySelector("#tourReactRoot .tour-overlay"), g = d.querySelector(".tour-card"), y = d.querySelector(".tour-spotlight"), q.commands.bind("tour", {
      close: he,
      back() {
        D(E - 1);
      },
      next: Z,
      setLanguage: ManokaraI18n.setLanguage
    }), window.ManokaraTourActions = q.commands.actions("tour"), i.listen(window, "manokara:languagechange", () => {
      R && P();
    });
  }
  window.ManokaraTour = {
    init: fe,
    open: X,
    close: he,
    get active() {
      return R;
    },
    dispose() {
      he(), i.dispose();
    }
  };
})();
(() => {
  function i(g, y = 180) {
    const m = [];
    let E = !1, R = 0;
    for (const O of String(g || "").split(/\r?\n/)) {
      const F = O.match(/\[offset:([+-]?\d+)\]/i);
      F && (R = Number(F[1]) / 1e3);
      const w = [...O.matchAll(/\[(\d+):(\d{2}(?:\.\d+)?)\]/g)], k = O.replace(/\[[^\]]*\]|<[^>]*>/g, "").trim(), T = [...O.matchAll(/<(\d+):(\d{2}(?:[.:]\d+)?)>/g)], C = O.match(/\[mk-end:(\d+):(\d{2}(?:\.\d+)?)\]/), N = C ? Number(C[1]) * 60 + Number(C[2]) : null, U = O.match(/\[mk-ends:([\d.,]+)\]/), P = U ? U[1].split(",").map(Number) : [];
      if (w.length) {
        E = !0;
        const x = Number(w[0][1]) * 60 + Number(w[0][2]);
        for (const D of w) {
          const K = Number(D[1]) * 60 + Number(D[2]), Z = { t: K, x: k }, X = K - x;
          N !== null && Number.isFinite(N) && N >= x && (Z.end = N + X), T.length && (Z.words = T.map((he, fe) => {
            const te = Number(he[1]) * 60 + Number(he[2].replace(":", ".")) + X, W = { t: te, x: O.slice(he.index + he[0].length, T[fe + 1]?.index).replace(/\[[^\]]*\]/g, "") }, J = P[fe] + X;
            return P.length === T.length && Number.isFinite(J) && J >= te && (Z.end == null || J <= Z.end + 1e-3) && (W.end = J), W;
          })), m.push(Z);
        }
      } else k && m.push({ t: null, x: k });
    }
    const S = Math.max(1, Number(y) || 180);
    return E ? m.forEach((O) => {
      O.t !== null && (O.t += R), O.end != null && (O.end += R), O.words?.forEach((F) => {
        F.t += R, F.end != null && (F.end += R);
      });
    }) : m.forEach((O, F) => {
      O.t = F * S / m.length;
    }), { all: m, timed: E, lines: m.filter((O) => O.t !== null).sort((O, F) => O.t - F.t) };
  }
  function o(g, y = 180) {
    const m = i(g, y).lines;
    let E = !1;
    return { lines: m.map((S, O) => {
      const F = Math.max(0, S.t), w = Math.max(F + 0.01, S.end ?? m[O + 1]?.t ?? (Number(y) || 180));
      let k;
      if (S.words?.length && S.words.map((T) => T.x).join("").trim() === S.x)
        E = !0, k = S.words.filter((T) => T.x).map((T) => {
          const C = S.words[S.words.indexOf(T) + 1], N = Math.max(F, Math.min(w, T.t));
          return { text: T.x, startTime: N, endTime: Math.max(N, Math.min(w, T.end ?? C?.t ?? w)) };
        });
      else {
        const T = S.x.match(/\s+|[^\s]+/gu) || [], C = (w - F) / Math.max(1, T.length);
        k = T.map((N, U) => ({ text: N, startTime: F + U * C, endTime: U === T.length - 1 ? w : F + (U + 1) * C }));
      }
      return { id: `manokara-${O}`, fullText: S.x, startTime: F, endTime: w, words: k };
    }), isWordByWord: E };
  }
  function l() {
    const g = [];
    return {
      record(y) {
        return Number.isFinite(y) && y >= 0 && y <= 4e3 && (g.push(y), g.length > 20 && g.shift()), this.oneWay();
      },
      oneWay() {
        if (!g.length) return 0;
        const y = [...g].sort((m, E) => m - E);
        return Math.min(2e3, y[Math.floor((y.length - 1) * 0.2)] / 2);
      }
    };
  }
  function s(g) {
    const y = String(g || "").trim();
    if (!y) return null;
    if (!/^\d+(?::\d{1,2})?(?:\.\d+)?$/.test(y)) return NaN;
    const m = y.split(":");
    return m.length === 2 && Number(m[1]) >= 60 ? NaN : m.length === 2 ? Number(m[0]) * 60 + Number(m[1]) : Number(y);
  }
  function h(g) {
    try {
      const y = new URL(g), m = y.hostname.toLowerCase().replace(/^www\./, ""), E = m === "youtu.be" ? y.pathname.slice(1).split("/")[0] : ["youtube.com", "m.youtube.com", "music.youtube.com", "youtube-nocookie.com"].includes(m) ? y.searchParams.get("v") || y.pathname.match(/^\/(?:shorts|embed|live)\/([^/]+)/)?.[1] : null;
      return /^[\w-]{11}$/.test(E || "") ? E : null;
    } catch {
      return null;
    }
  }
  function d() {
    let g = null, y = 0, m = 0;
    const E = () => performance.now(), R = (O) => Math.min(15, Math.max(0, O - y) / 1e3), S = (O, F) => Number(O.time || 0) + (O.playing && !O.paused ? R(F) + m * (1 - Math.exp(-R(F) / 1.5)) : 0);
    return {
      accept(O, F = E(), w = 0) {
        const k = { ...O }, T = Math.min(15e3, (Number.isFinite(k.stateAgeMs) ? Math.max(0, k.stateAgeMs) : 0) + Math.max(0, Math.min(2e3, Number(w) || 0))) / 1e3, C = Number(k.time) || 0;
        k.time = C + (k.playing && !k.paused ? T : 0), k.counting && !k.paused && (k.countdownRemaining = Math.max(0, Number(k.countdownRemaining || 0) - T)), k.sampledAt = Date.now();
        const N = g && g.title === k.title && g.lrc === k.lrc && g.writerId === k.writerId && g.timelineVersion === k.timelineVersion;
        let U = 0;
        if (N && !k.counting && !g.counting && g.playing && k.playing && !g.paused && !k.paused) {
          const P = S(g, F);
          Math.abs(P - k.time) <= 0.35 && (U = k.time - P, k.time = P);
        }
        return k.stateAgeMs >= 15e3 && (k.playing = !1), g = k, m = U, y = F, k;
      },
      time(O = E()) {
        return g ? S(g, O) : 0;
      },
      age(O = E()) {
        return g ? Math.max(0, O - y) + (Number(g.stateAgeMs) || 0) : 1 / 0;
      },
      countdown(O = E()) {
        return g ? Math.max(0, Number(g.countdownRemaining || 0) - (g.paused || g.stateAgeMs >= 15e3 ? 0 : R(O))) : 0;
      }
    };
  }
  globalThis.ManokaraCore = { parseLyrics: i, foliaLyrics: o, timeValue: s, youtubeId: h, createClock: d, createLatencyEstimator: l };
})();
(() => {
  const i = { audioPower: 0, audioBass: 0, audioLowMid: 0, audioMid: 0, audioVocal: 0, audioTreble: 0 };
  function o(l, s) {
    let h, d, g, y, m = !1, E = !1, R = 0, S = null;
    const O = l.onclick, F = [];
    let w = "Share the karaoke tab with tab audio enabled. No recording.";
    const k = () => {
      if (E) return;
      const N = (U) => globalThis.ManokaraI18n?.text(U) || U;
      l.textContent = N(m ? "Stop audio reaction" : "Enable audio reaction"), s.textContent = N(w);
    };
    window.addEventListener("manokara:languagechange", k);
    const T = () => {
      R++, S = null, l.disabled = !1, F.splice(0).forEach((N) => N()), m = !1, h?.getTracks().forEach((N) => N.stop()), d?.close().catch(() => {
      }), h = d = g = y = null, w = "Share the karaoke tab with tab audio enabled. No recording.", k();
    }, C = async () => {
      if (E) return;
      if (m) {
        T();
        return;
      }
      const N = ++R;
      S = N, l.disabled = !0;
      try {
        if (!navigator.mediaDevices?.getDisplayMedia) throw Error("Use Chrome or Edge over HTTPS / localhost to share tab audio.");
        const U = await navigator.mediaDevices.getDisplayMedia({ video: !0, audio: !0, preferCurrentTab: !0 });
        if (E || N !== R) {
          U.getTracks().forEach((x) => x.stop());
          return;
        }
        if (h = U, !h.getAudioTracks().length) throw Error("No tab audio selected. Choose the karaoke tab and enable Share tab audio.");
        const P = new AudioContext({ latencyHint: "interactive" });
        if (d = P, await P.resume(), E || N !== R) {
          P.close().catch(() => {
          });
          return;
        }
        g = d.createAnalyser(), g.fftSize = 2048, g.smoothingTimeConstant = 0.55, d.createMediaStreamSource(h).connect(g), y = new Uint8Array(g.frequencyBinCount), m = !0, h.getTracks().forEach((x) => {
          const D = () => {
            N === R && T();
          };
          x.addEventListener("ended", D, { once: !0 }), F.push(() => x.removeEventListener?.("ended", D));
        }), w = "Folia reacts to the selected tab audio. Lyrics follow the LRC timecodes.", k();
      } catch (U) {
        !E && N === R && (T(), w = U.message || "Audio sharing cancelled.", k());
      } finally {
        S === N && (S = null, l.disabled = !1);
      }
    };
    return l.onclick = C, window.addEventListener("pagehide", T, { once: !0 }), k(), {
      stop: T,
      dispose() {
        E || (E = !0, T(), window.removeEventListener?.("manokara:languagechange", k), window.removeEventListener?.("pagehide", T), l.onclick === C && (l.onclick = O));
      },
      sample() {
        if (!m || d?.state !== "running" || !g) return i;
        g.getByteFrequencyData(y);
        const N = (U, P) => {
          const x = Math.max(0, Math.floor(U * g.fftSize / d.sampleRate)), D = Math.min(y.length, Math.ceil(P * g.fftSize / d.sampleRate));
          let K = 0;
          for (let Z = x; Z < D; Z++) K += (y[Z] / 255) ** 2;
          return Math.min(1, Math.sqrt(K / Math.max(1, D - x)));
        };
        return { audioPower: N(30, 1e4), audioBass: N(30, 250), audioLowMid: N(250, 500), audioMid: N(500, 2e3), audioVocal: N(2e3, 4e3), audioTreble: N(4e3, 12e3) };
      }
    };
  }
  globalThis.ManokaraAudio = { create: o };
})();
(() => {
  const i = /[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}ー々〆ヵヶ]/u, o = /[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}ー々〆ヵヶ]+/gu, l = () => /\[[^\]\r\n]*\]|<\d{1,3}:\d{2}(?:[.:]\d+)?\s*>/g, s = (w) => String(w || "").split(/\r\n|\r|\n/);
  function h(w) {
    const k = [];
    let T = 0;
    for (const C of w.matchAll(l()))
      k.push({ text: w.slice(T, C.index), token: !1 }, { text: C[0], token: !0 }), T = C.index + C[0].length;
    return k.push({ text: w.slice(T), token: !1 }), k;
  }
  function d(w, k) {
    const T = s(w), C = s(k);
    if (T.length !== C.length) return "Keep the same number of lines as the original LRC.";
    for (let N = 0; N < T.length; N++) {
      const U = (x) => [...x.matchAll(l())].map((D) => D[0]), P = (x) => h(x).filter((D) => !D.token).map((D) => D.text).join("").trim();
      if (JSON.stringify(U(T[N])) !== JSON.stringify(U(C[N]))) return `Line ${N + 1}: keep every timestamp and metadata tag unchanged.`;
      if (!!P(T[N]) != !!P(C[N])) return `Line ${N + 1}: keep blank lyric gaps unchanged.`;
    }
    return "";
  }
  async function g(w, k, T = () => {
  }) {
    const C = String(w).split(/(\r\n|\r|\n)/), N = [];
    for (let x = 0; x < C.length; x++) {
      if (/^(?:\r\n|\r|\n)$/.test(C[x])) {
        N.push(C[x]);
        continue;
      }
      const D = [], K = h(C[x]);
      for (let Z = 0; Z < K.length; Z++) {
        const X = K[Z];
        if (X.token || !i.test(X.text)) {
          D.push(X.text);
          continue;
        }
        let he = 0;
        for (const fe of X.text.matchAll(o))
          D.push(X.text.slice(he, fe.index), await k(fe[0])), he = fe.index + fe[0].length;
        D.push(X.text.slice(he)), /^<\d/.test(K[Z + 1]?.text || "") && i.test(X.text.slice(-1)) && D.push(" ");
      }
      N.push(D.join("")), x % 20 === 0 && T(Math.round((x + 1) / C.length * 100));
    }
    const U = N.join(""), P = d(w, U);
    if (P) throw Error(P);
    return U;
  }
  const y = /* @__PURE__ */ new WeakMap();
  function m(w) {
    if (!w || typeof w != "object") return !1;
    const k = w.romaji;
    if (!k || k.source !== w.lrc || typeof k.lrc != "string" || k.lrc.length > 2e5) return !1;
    const T = y.get(w);
    if (T && T.source === w.lrc && T.result === k.lrc) return T.valid;
    const C = !d(w.lrc, k.lrc);
    return y.set(w, { source: w.lrc, result: k.lrc, valid: C }), C;
  }
  function E(w) {
    return m(w) && ["romaji", "both"].includes(w.lyricMode) ? w.lyricMode : "original";
  }
  function R(w) {
    return E(w) === "romaji" ? w.romaji.lrc : String(w?.lrc || "");
  }
  const S = (w) => E(w) === "both" ? w.romaji.lrc : "";
  function O(w) {
    const k = String(w).match(/^\s*\[ti:([^\]]+)\]/im)?.[1]?.trim() || "", T = String(w).match(/^\s*\[ar:([^\]]+)\]/im)?.[1]?.trim() || "", C = String(w).match(/^\s*\[length:\s*(\d+):(\d{2}(?:\.\d+)?)\s*\]/im), N = C && Number(C[2]) < 60 ? Number(C[1]) * 60 + Number(C[2]) : void 0;
    return { title: k, artist: T, duration: N };
  }
  const F = (w) => s(w).some((k) => h(k).some((T) => !T.token && i.test(T.text)));
  globalThis.ManokaraLyrics = { romanize: g, alignmentError: d, validRomaji: m, mode: E, displayLrc: R, secondaryLrc: S, fileMetadata: O, hasJapanese: F };
})();
(() => {
  const i = ManokaraLyrics, o = (s) => document.querySelector(s);
  function l({ imported: s = () => {
  }, changed: h = () => {
  }, convertTtml: d = null, draft: g = null } = {}) {
    const y = {
      llrc: { value: "llrc" },
      romajiLrc: { value: "romajiLrc" },
      lyricMode: { value: "lyricMode" },
      ttl: { value: "ttl" },
      lq: { value: "lq" },
      lrcEncoding: { value: "lrcEncoding" },
      romajiDetails: { open: "romajiOpen" },
      romanize: { disabled: "romanizeBusy" }
    };
    function m(v) {
      const B = o(v), _ = y[v.slice(1)];
      return !g || !_ ? B : new Proxy(B, {
        get(b, M) {
          if (_[M]) return g.get(_[M]);
          const ee = b[M];
          return typeof ee == "function" ? ee.bind(b) : ee;
        },
        set(b, M, ee) {
          return _[M] ? g.set(_[M], ee) : b[M] = ee, !0;
        }
      });
    }
    const E = [], R = /* @__PURE__ */ new Map();
    let S = !1;
    function O(v, B, _, b) {
      v.addEventListener(B, _, b), E.push(() => v.removeEventListener(B, _, b));
    }
    function F(v, B) {
      const _ = o(v), b = _.onclick;
      _.onclick = B, E.push(() => {
        _.onclick === B && (_.onclick = b);
      });
    }
    const w = m("#llrc"), k = m("#romajiLrc"), T = m("#lyricMode"), C = o("#lyricsStatus");
    let N = "", U = 0, P = null, x = null, D = 0, K = null, Z = "";
    const X = (v, B = !1) => {
      if (S) return;
      Z = v;
      const _ = globalThis.ManokaraI18n?.text(v) || v;
      g ? g.patch({ lyricsStatus: _, lyricsError: B }) : (C.textContent = _, C.classList.toggle("error", B));
    };
    O(window, "manokara:languagechange", () => X(Z, g ? g.get("lyricsError") : C.classList.contains("error")));
    function he() {
      const v = !!k.value && N === w.value && !i.alignmentError(w.value, k.value);
      if (g) g.set("romajiAvailable", v);
      else for (const B of T.options) B.disabled = B.value !== "original" && !v;
      return v;
    }
    function fe() {
      U++, x && W(), N = "", k.value = "", T.value = "original", m("#romajiDetails").open = !1, he(), X("Drop an LRC or TTML file here, or paste lyrics. Romaji keeps the original timing.");
    }
    function te() {
      D++, K?.abort(), K = null, g && g.set("importBusy", !1);
    }
    O(w, "input", (v) => {
      te(), g && g.set("llrc", v.target.value), fe(), h();
    }), O(k, "input", (v) => {
      g && g.set("romajiLrc", v.target.value);
      const B = i.alignmentError(w.value, k.value);
      he(), X(B || "Romaji edited. Add/Save the song to keep your changes.", !!B);
    }), O(T, "change", (v) => {
      g && g.set("lyricMode", v.target.value), he(), X("Display mode applies when you Add/Save this song.");
    });
    function W() {
      x && clearTimeout(x.timer), P && P.terminate(), P = null, x = null, m("#romanize").disabled = !1;
    }
    function J() {
      if (K) {
        X("Wait for the lyric import to finish.");
        return;
      }
      const v = w.value;
      if (!v.trim()) {
        X("Paste or import Japanese lyrics first.", !0);
        return;
      }
      if (v.length > 2e5) {
        X("Lyrics exceed the 200,000-character limit.", !0);
        return;
      }
      if (!i.hasJapanese(v)) {
        X("No Japanese characters found in these lyrics.", !0);
        return;
      }
      if (x) {
        X("Romaji conversion is already running.");
        return;
      }
      const B = ++U;
      m("#romanize").disabled = !0, X("Loading the local Japanese dictionary…");
      try {
        P ||= new Worker("./manokara-romaji-worker.js");
        const _ = setTimeout(() => {
          if (!x || x.id !== B) return;
          const b = B === U;
          W(), b && X("Conversion timed out. Check that the Japanese dictionary is deployed, then try again.", !0);
        }, 12e4);
        x = { id: B, timer: _ }, P.onerror = () => {
          if (!x || x.id !== B) return;
          clearTimeout(_);
          const b = B === U;
          W(), b && X("Could not load the Japanese converter. Restart the updated server and reload this page.", !0);
        }, P.onmessage = ({ data: b }) => {
          if (!x || b.id !== x.id) return;
          if (b.lrc === void 0 && !b.error) {
            B === U && X(b.loading ? "Loading the local Japanese dictionary…" : `Creating Romaji… ${b.progress}%`);
            return;
          }
          if (clearTimeout(_), x = null, m("#romanize").disabled = !1, B !== U || v !== w.value) return;
          if (b.error) {
            X("Romaji conversion failed: " + b.error, !0);
            return;
          }
          const M = i.alignmentError(v, b.lrc);
          if (M) {
            X(M, !0);
            return;
          }
          N = v, k.value = b.lrc, T.value = "romaji", m("#romajiDetails").open = !0, he(), X("Romaji ready. Check names/readings, then Add/Save. All original LRC tags are preserved.");
        }, P.postMessage({ id: B, source: v });
      } catch (_) {
        x && clearTimeout(x.timer), W(), X("Romaji unavailable: " + _.message, !0);
      }
    }
    F("#romanize", J), F("#exportRomaji", () => {
      if (!he()) {
        X(i.alignmentError(w.value, k.value) || "Create valid Romaji before downloading.", !0);
        return;
      }
      const v = (m("#ttl").value.trim() || "lyrics").replace(/[<>:"/\\|?*\u0000-\u001f]/g, "_").slice(0, 100), B = URL.createObjectURL(new Blob([k.value], { type: "text/plain;charset=utf-8" })), _ = document.createElement("a");
      _.href = B, _.download = v + ".romaji.lrc", document.body.appendChild(_), _.click(), _.remove(), R.set(B, setTimeout(() => {
        R.delete(B), URL.revokeObjectURL(B);
      }, 3e4)), X("Romaji LRC downloaded with the original timecodes. Add/Save to keep it in the setlist too.");
    }), F("#lyricsify", () => {
      const v = m("#lq").value.trim() || m("#ttl").value.trim(), B = new URL("https://www.lyricsify.com/" + (v ? "search" : "lrc"));
      v && B.searchParams.set("q", v), window.open(B.href, "_blank", "noopener"), X("Find the matching LRC on Lyricsify, then import its download or paste the copied lyrics.");
    });
    async function re(v) {
      if (!v) return;
      if (!/\.(lrc|ttml)$/i.test(v.name)) {
        X("Choose an .lrc or .ttml file.", !0);
        return;
      }
      const B = /\.ttml$/i.test(v.name);
      if (v.size > (B ? 5e5 : 512e3)) {
        X("Lyric file is too large (maximum 500 KB).", !0);
        return;
      }
      te(), x && W();
      const _ = D, b = U, M = w.value, ee = new AbortController();
      K = ee, g && g.set("importBusy", !0), X(B ? "Reading TTML…" : "Reading LRC…");
      const me = () => !S && _ === D && b === U && M === w.value && !ee.signal.aborted;
      try {
        const se = new Uint8Array(await v.arrayBuffer()), Le = m("#lrcEncoding").value;
        let Se, ce = Le;
        if (Le === "auto")
          if (se[0] === 255 && se[1] === 254)
            Se = new TextDecoder("utf-16le", { fatal: !0 }).decode(se), ce = "UTF-16LE";
          else if (se[0] === 254 && se[1] === 255)
            Se = new TextDecoder("utf-16be", { fatal: !0 }).decode(se), ce = "UTF-16BE";
          else try {
            Se = new TextDecoder("utf-8", { fatal: !0 }).decode(se), ce = "UTF-8";
          } catch {
            Se = new TextDecoder("shift_jis", { fatal: !0 }).decode(se), ce = "Shift_JIS";
          }
        else Se = new TextDecoder(Le, { fatal: !0 }).decode(se);
        if (Se.length > (B ? 5e5 : 2e5) || /\u0000/.test(Se)) throw Error("Invalid or oversized text. Check the file encoding.");
        if (!me()) return;
        let xe = null;
        if (B) {
          if (!d) throw Error("Restart the updated server to import TTML files.");
          if (xe = await d(Se, ee.signal), !me()) return;
          if (typeof xe?.syncedLyrics != "string" || xe.syncedLyrics.length > 2e5) throw Error("Could not read this TTML file. Check its XML format.");
          Se = xe.syncedLyrics;
        }
        w.value = Se, fe(), h();
        const Ee = i.fileMetadata(Se);
        s(Ee, v.name, xe), X(B ? "TTML imported. Review the lyrics, then Add/Save." : `Imported ${v.name} (${ce}). Original timestamps and offset tags are retained.`);
      } catch (se) {
        me() && X("Import failed: " + (se.name === "TimeoutError" ? "TTML import took too long. Try again." : se.message), !0);
      } finally {
        _ === D && (K = null, g && g.set("importBusy", !1));
      }
    }
    F("#importLrc", () => o("#lrcFile").click()), O(o("#lrcFile"), "change", (v) => {
      const B = v.target.files[0];
      v.target.value = "", re(B);
    });
    const ne = o("#lyricDraft");
    let j = 0;
    return O(ne, "dragenter", (v) => {
      [...v.dataTransfer.types].includes("Files") && (v.preventDefault(), j++, ne.classList.add("dragging"));
    }), O(ne, "dragover", (v) => {
      [...v.dataTransfer.types].includes("Files") && (v.preventDefault(), v.dataTransfer.dropEffect = "copy");
    }), O(ne, "dragleave", () => {
      --j <= 0 && (j = 0, ne.classList.remove("dragging"));
    }), O(ne, "drop", (v) => {
      if (v.dataTransfer.files.length) {
        if (v.preventDefault(), j = 0, ne.classList.remove("dragging"), v.dataTransfer.files.length !== 1) {
          X("Import one lyric file at a time.", !0);
          return;
        }
        re(v.dataTransfer.files[0]);
      }
    }), fe(), {
      reset() {
        te(), fe();
      },
      load(v) {
        te(), fe(), i.validRomaji(v) ? (N = w.value, k.value = v.romaji.lrc, T.value = i.mode(v), he(), m("#romajiDetails").open = T.value !== "original", X("Saved Romaji loaded. You can edit its text; keep the LRC tags unchanged.")) : v.romaji && X("Saved Romaji no longer matches this LRC. Create Romaji again.", !0);
      },
      read() {
        const v = he();
        if (T.value !== "original" && !v) throw Error(i.alignmentError(w.value, k.value) || "Create Romaji again after changing the original lyrics.");
        return { lyricMode: T.value, romaji: v ? { source: w.value, lrc: k.value } : void 0 };
      },
      // Search results replace the source, so a translation from the previous source is invalid.
      sourceReplaced() {
        te(), fe();
      },
      dispose() {
        if (!S) {
          te(), S = !0, U++, W(), E.splice(0).reverse().forEach((v) => v());
          for (const [v, B] of R)
            clearTimeout(B), URL.revokeObjectURL(v);
          R.clear();
        }
      }
    };
  }
  window.ManokaraLyricsEditor = { create: l };
})();
window.ManokaraSession = (() => {
  let i;
  const o = async (d, g, y = {}) => await fetch(d, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(g),
    credentials: "same-origin",
    signal: AbortSignal.timeout(8e3),
    ...y
  }), l = async () => {
    const d = new URL(location.href), g = await o("/__session", {});
    if (!g.ok) {
      const R = await g.json();
      throw new Error(R.error || "Could not open your browser session.");
    }
    let y = d.searchParams.get("room");
    try {
      y ||= localStorage.getItem("manokaraRelayRoom");
    } catch {
    }
    /^[a-f0-9]{32}$/.test(y || "") || (y = null);
    let m = await o("/__room", { room: y });
    if (m.status === 404) {
      let R;
      try {
        R = localStorage.getItem("manokaraRelayRoom");
      } catch {
      }
      R !== y && /^[a-f0-9]{32}$/.test(R || "") && (m = await o("/__room", { room: R })), m.status === 404 && (m = await o("/__room", { room: null }));
    }
    const E = await m.json();
    if (!m.ok) throw new Error(E.error || "Could not open a room.");
    i = E;
    try {
      localStorage.setItem("manokaraRelayRoom", i.room);
    } catch {
    }
    return d.searchParams.set("room", i.room), d.hash = "", history.replaceState(history.state, "", d), i;
  }, s = navigator.locks ? navigator.locks.request("manokara-room", l) : l();
  return s.catch(() => {
  }), { ready: s, api: o, obsUrl: (d, g = "lyrics") => {
    const y = new URL(g === "playlist" ? "/manokara-playlist.html" : "/manokara-obs.html", location.origin);
    return y.searchParams.set("room", i.room), d && y.searchParams.set("popup", "1"), y.hash = new URLSearchParams({ view: i.viewToken }).toString(), y.href;
  }, async rotate() {
    await s;
    const d = await o("/__room/rotate", { room: i.room }), g = await d.json();
    if (!d.ok) throw new Error(g.error || "Could not replace the OBS link.");
    i.viewToken = g.viewToken;
  } };
})();
const js = ["glass", "paper", "minimal", "card", "vinyl", "signal", "carousel", "poster", "tanzaku", "sticker", "ticket", "film", "nightglass", "pastel", "line"], zo = /* @__PURE__ */ new Set(["carousel", "tanzaku", "film"]), gm = ["none", "fade", "slide", "flip", "pop", "blur"], ym = ["none", "starlight", "golddust", "snow", "bubbles", "rain", "petals", "fireflies", "embers", "notes", "confetti", "hearts"], vm = ["off", "en", "vi", "ja"], wm = /* @__PURE__ */ new Set(["tempera", "sonnet", "lumiere", "hanabi", "clean", "word-pop", "neon", "glitch"]), Fo = (i) => wm.has(i?.effect) && !i.centerFree, Kr = (i) => JSON.parse(JSON.stringify(i)), dn = (i, o, l, s) => Number.isFinite(Number(i)) ? Math.min(s, Math.max(l, Number(i))) : o, Cs = (i, o) => /^#[\da-f]{6}$/i.test(i || "") ? i : o;
function Ho(i = "glass") {
  const o = (h, d, g, y, m, E) => ({ x: h, y: d, w: g, h: y, size: m, label: E, visible: !0, align: "left", bold: !1 }), l = {
    version: 1,
    width: 1920,
    height: 1080,
    lyric: { x: 0, y: 0, w: 1920, h: 1080, visible: !0 },
    lyricCompact: { x: 160, y: 800, w: 1600, h: 240, visible: !0, autoFit: !0 },
    playlist: {
      theme: js.includes(i) ? i : "glass",
      foreground: "#ffffff",
      accent: "#b9dcc7",
      background: "#15221d",
      opacity: 0.72,
      radius: 22,
      font: "system",
      limit: 8,
      listMode: "all",
      numbering: !0,
      progress: !0,
      hideIdle: !1,
      layout: "separate",
      group: { x: 88, y: 88, w: 640, h: 840, visible: !0 },
      autoScroll: !1,
      scrollSpeed: 24,
      scrollPause: 2,
      transition: "slide",
      particles: "none",
      particleDensity: 100,
      statusLabels: "off",
      blocks: { current: o(88, 88, 640, 280, 42, "Now Singing"), list: o(88, 384, 440, 528, 27, "Song List"), next: o(544, 384, 360, 208, 29, "Next On") }
    }
  }, s = l.playlist;
  return i === "paper" && (s.foreground = "#433c35", s.background = "#faf3df", s.accent = "#aa5139", s.opacity = 0.97, s.radius = 3, s.font = "serif", s.blocks = { current: o(96, 88, 580, 288, 42, "Now Singing"), list: o(96, 392, 580, 504, 28, "Song List"), next: o(700, 120, 320, 264, 30, "Next On") }), i === "minimal" && (s.opacity = 0, s.radius = 0, s.font = "geist", s.accent = "#e4f0ca", s.blocks = { current: o(96, 96, 760, 248, 52, "Now Singing"), list: o(96, 360, 560, 528, 30, "Song List"), next: o(96, 912, 760, 112, 28, "Next On") }), i === "card" && (s.accent = "#dfc3f9", s.background = "#211b32", s.radius = 28, s.opacity = 0.93, s.blocks = { current: o(96, 88, 460, 580, 38, "Now Singing"), list: o(580, 88, 460, 580, 27, "Song List"), next: o(96, 692, 460, 164, 29, "Next On") }), i === "vinyl" && (s.accent = "#efca92", s.background = "#29241f", s.opacity = 0.94, s.radius = 18, s.blocks = { current: o(96, 88, 940, 336, 42, "Now Singing"), list: o(96, 448, 520, 504, 27, "Song List"), next: o(640, 448, 396, 208, 30, "Next On") }), i === "signal" && (s.accent = "#8ee3dd", s.background = "#10282b", s.opacity = 0.92, s.radius = 16, s.blocks = { current: o(80, 836, 1100, 164, 38, "Now Singing"), list: o(80, 216, 560, 580, 28, "Song List"), next: o(1196, 836, 644, 164, 30, "Next On") }, s.blocks.list.visible = !1), i === "carousel" && (s.accent = "#7dd3fc", s.background = "#0f172a", s.opacity = 0.82, s.radius = 20, s.transition = "slide", s.blocks = { current: o(80, 812, 700, 196, 38, "Now Singing"), list: o(800, 812, 1040, 196, 26, "Song List"), next: o(1196, 600, 644, 180, 30, "Next On") }, s.blocks.next.visible = !1), i === "poster" && (s.foreground = "#fffaf0", s.accent = "#ff5a36", s.background = "#111111", s.opacity = 0.9, s.radius = 0, s.font = "geist", s.transition = "pop", s.blocks = { current: o(96, 96, 1100, 400, 76, "Now Singing"), list: o(96, 528, 620, 456, 28, "Song List"), next: o(740, 528, 456, 220, 32, "Next On") }, s.blocks.current.bold = !0), i === "tanzaku" && (s.foreground = "#2b2118", s.accent = "#b91c1c", s.background = "#f7f0e1", s.opacity = 0.96, s.radius = 6, s.font = "serif", s.transition = "fade", s.blocks = { current: o(1640, 60, 220, 960, 40, "Now Singing"), list: o(900, 60, 720, 700, 28, "Song List"), next: o(900, 780, 720, 240, 30, "Next On") }), i === "sticker" && (s.foreground = "#3b1d2f", s.accent = "#ff4f9a", s.background = "#ffe4f1", s.opacity = 1, s.radius = 28, s.transition = "pop", s.particles = "hearts", s.particleDensity = 60, s.blocks = { current: o(96, 96, 640, 260, 42, "Now Singing"), list: o(96, 392, 500, 540, 28, "Song List"), next: o(624, 404, 380, 210, 30, "Next On") }), i === "ticket" && (s.foreground = "#2d2a26", s.accent = "#c2410c", s.background = "#f6efe1", s.opacity = 0.98, s.radius = 14, s.font = "mono", s.transition = "flip", s.blocks = { current: o(96, 96, 720, 260, 40, "Now Singing"), list: o(96, 392, 540, 560, 26, "Song List"), next: o(660, 392, 380, 230, 28, "Next On") }), i === "film" && (s.foreground = "#f5f5f5", s.accent = "#facc15", s.background = "#141414", s.opacity = 0.94, s.radius = 6, s.transition = "slide", s.blocks = { current: o(80, 80, 760, 250, 40, "Now Singing"), list: o(80, 820, 1760, 200, 24, "Song List"), next: o(860, 80, 420, 250, 30, "Next On") }), i === "nightglass" && (s.foreground = "#eef2ff", s.accent = "#a5b4fc", s.background = "#0b1026", s.opacity = 0.62, s.radius = 26, s.transition = "blur", s.particles = "starlight", s.particleDensity = 70, s.blocks = { current: o(96, 88, 660, 300, 42, "Now Singing"), list: o(96, 410, 470, 520, 27, "Song List"), next: o(590, 410, 380, 210, 29, "Next On") }), i === "pastel" && (s.foreground = "#4a3f55", s.accent = "#c084fc", s.background = "#fdf2f8", s.opacity = 0.96, s.radius = 32, s.transition = "pop", s.blocks = { current: o(96, 88, 460, 560, 38, "Now Singing"), list: o(580, 88, 440, 560, 27, "Song List"), next: o(96, 672, 460, 180, 29, "Next On") }), i === "line" && (s.foreground = "#ffffff", s.accent = "#ffffff", s.background = "#000000", s.opacity = 0, s.radius = 0, s.font = "geist", s.transition = "fade", s.blocks = { current: o(96, 96, 760, 220, 44, "Now Singing"), list: o(96, 350, 520, 560, 28, "Song List"), next: o(640, 350, 380, 180, 30, "Next On") }), l;
}
function vi(i) {
  const o = Ho();
  let l = i;
  try {
    typeof l == "string" && (l = JSON.parse(l));
  } catch {
    l = null;
  }
  if (!l || typeof l != "object") return o;
  o.width = Math.round(dn(l.width, 1920, 320, 3840)), o.height = Math.round(dn(l.height, 1080, 240, 2160));
  function s(g, y) {
    g = g || {};
    const m = dn(g.w, Math.min(y.w, o.width), 32, o.width), E = dn(g.h, Math.min(y.h, o.height), 32, o.height);
    return { ...y, x: dn(g.x, Math.min(y.x, o.width - m), 0, o.width - m), y: dn(g.y, Math.min(y.y, o.height - E), 0, o.height - E), w: m, h: E, visible: g.visible !== !1 };
  }
  o.lyric = s(l.lyric, o.lyric), o.lyricCompact = { ...s(l.lyricCompact, o.lyricCompact), autoFit: l.lyricCompact?.autoFit !== !1 };
  const h = l.playlist || {}, d = o.playlist;
  d.theme = js.includes(h.theme) ? h.theme : "glass", d.foreground = Cs(h.foreground, d.foreground), d.accent = Cs(h.accent, d.accent), d.background = Cs(h.background, d.background), d.opacity = dn(h.opacity, d.opacity, 0, 1), d.radius = dn(h.radius, d.radius, 0, 80), d.font = ["system", "geist", "serif", "mono"].includes(h.font) ? h.font : "system", d.limit = Math.round(dn(h.limit, 8, 1, 20)), d.listMode = ["all", "upcoming", "history"].includes(h.listMode) ? h.listMode : "all", d.numbering = h.numbering !== !1, d.progress = h.progress !== !1, d.hideIdle = h.hideIdle === !0, d.layout = h.layout === "unified" ? "unified" : "separate", d.group = s(h.group, d.group), d.autoScroll = h.autoScroll === !0, d.scrollSpeed = dn(h.scrollSpeed, 24, 8, 80), d.scrollPause = dn(h.scrollPause, 2, 0, 10), d.transition = gm.includes(h.transition) ? h.transition : "slide", d.particles = ym.includes(h.particles) ? h.particles : "none", d.particleDensity = Math.round(dn(h.particleDensity, 100, 0, 300)), d.statusLabels = vm.includes(h.statusLabels) ? h.statusLabels : "off";
  for (const g of ["current", "list", "next"]) {
    const y = h.blocks?.[g] || {}, m = d.blocks[g];
    d.blocks[g] = { ...s(y, m), size: dn(y.size, m.size, 12, 96), label: String(y.label ?? m.label).slice(0, 80), align: ["left", "center", "right"].includes(y.align) ? y.align : "left", bold: y.bold === !0 };
  }
  return o;
}
const pt = Math.PI * 2, ve = (i, o) => i + Math.random() * (o - i), As = (i) => i[Math.floor(Math.random() * i.length)], km = { starlight: 70, golddust: 90, snow: 110, bubbles: 34, rain: 130, petals: 38, fireflies: 34, embers: 70, notes: 16, confetti: 60, hearts: 18 };
function cd(i) {
  const o = /^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})/i.exec(i || "");
  return o ? [parseInt(o[1], 16), parseInt(o[2], 16), parseInt(o[3], 16)] : [255, 255, 255];
}
const Rt = (i, o) => `rgba(${i[0]},${i[1]},${i[2]},${Math.max(0, Math.min(1, o)).toFixed(3)})`, ud = {
  starlight: {
    spawn: (i, o, l) => Object.assign(i, { x: ve(0, o), y: ve(0, l), r: ve(0.6, 2.2), phase: ve(0, pt), speed: ve(0.6, 1.8), vy: ve(-4, -1) }),
    step(i, o, l, s) {
      i.phase += o * i.speed, i.y += i.vy * o, i.y < -10 && (i.y = s + 10, i.x = ve(0, l));
    },
    draw(i, o, l) {
      const s = 0.35 + 0.65 * Math.max(0, Math.sin(o.phase));
      if (i.fillStyle = Rt(l.white, s), i.beginPath(), i.arc(o.x, o.y, o.r, 0, pt), i.fill(), o.r > 1.6 && s > 0.7) {
        i.strokeStyle = Rt(l.accent, s * 0.8), i.lineWidth = 0.8;
        const h = o.r * 4 * s;
        i.beginPath(), i.moveTo(o.x - h, o.y), i.lineTo(o.x + h, o.y), i.moveTo(o.x, o.y - h), i.lineTo(o.x, o.y + h), i.stroke();
      }
    }
  },
  golddust: {
    spawn: (i, o, l, s) => Object.assign(i, { x: ve(0, o), y: s ? ve(0, l) : ve(-40, -5), r: ve(0.8, 2.6), vy: ve(14, 42), vx: ve(-8, 8), phase: ve(0, pt), spin: ve(2, 6) }),
    step(i, o, l, s) {
      return i.phase += o * i.spin, i.y += i.vy * o, i.x += (i.vx + Math.sin(i.phase * 0.5) * 10) * o, i.y > s + 10;
    },
    draw(i, o, l) {
      const s = 0.4 + 0.6 * Math.abs(Math.sin(o.phase));
      i.fillStyle = Rt(l.gold, s), i.save(), i.translate(o.x, o.y), i.rotate(o.phase * 0.3), i.fillRect(-o.r, -o.r * 0.45, o.r * 2, o.r * 0.9), i.restore();
    }
  },
  snow: {
    spawn: (i, o, l, s) => Object.assign(i, { x: ve(0, o), y: s ? ve(0, l) : -10, r: ve(1.2, 4.2), vy: ve(18, 55), drift: ve(10, 30), phase: ve(0, pt) }),
    step(i, o, l, s) {
      return i.phase += o, i.y += i.vy * o * (i.r / 3), i.x += Math.sin(i.phase) * i.drift * o, i.y > s + 10;
    },
    draw(i, o, l) {
      i.fillStyle = Rt(l.white, 0.55 + o.r / 10), i.beginPath(), i.arc(o.x, o.y, o.r, 0, pt), i.fill();
    }
  },
  bubbles: {
    spawn: (i, o, l, s) => Object.assign(i, { x: ve(0, o), y: s ? ve(0, l) : l + 30, r: ve(6, 22), vy: ve(-55, -20), phase: ve(0, pt), wob: ve(8, 22) }),
    step(i, o, l, s, h) {
      return i.phase += o * 1.6, i.y += i.vy * o * (1 + h), i.x += Math.sin(i.phase) * i.wob * o, i.y < -40;
    },
    draw(i, o, l) {
      i.strokeStyle = Rt(l.accent, 0.55), i.lineWidth = 1.4, i.beginPath(), i.arc(o.x, o.y, o.r, 0, pt), i.stroke(), i.fillStyle = Rt(l.accent, 0.08), i.fill(), i.fillStyle = Rt(l.white, 0.65), i.beginPath(), i.arc(o.x - o.r * 0.35, o.y - o.r * 0.35, o.r * 0.18, 0, pt), i.fill();
    }
  },
  rain: {
    spawn: (i, o, l, s) => Object.assign(i, { x: ve(-l * 0.3, o), y: s ? ve(0, l) : ve(-60, -10), len: ve(12, 30), v: ve(520, 900) }),
    step(i, o, l, s) {
      return i.y += i.v * o, i.x += i.v * 0.28 * o, i.y > s + 30;
    },
    draw(i, o, l) {
      i.strokeStyle = Rt(l.accent, 0.35), i.lineWidth = 1.1, i.beginPath(), i.moveTo(o.x, o.y), i.lineTo(o.x - o.len * 0.28, o.y - o.len), i.stroke();
    }
  },
  petals: {
    spawn: (i, o, l, s) => Object.assign(i, { x: ve(-50, o), y: s ? ve(0, l) : -20, s: ve(5, 11), vy: ve(30, 70), vx: ve(20, 55), rot: ve(0, pt), vr: ve(-2, 2), flip: ve(0, pt) }),
    step(i, o, l, s) {
      return i.y += i.vy * o, i.x += (i.vx + Math.sin(i.flip) * 25) * o, i.rot += i.vr * o, i.flip += o * 2.2, i.y > s + 20 || i.x > l + 40;
    },
    draw(i, o, l) {
      i.save(), i.translate(o.x, o.y), i.rotate(o.rot), i.scale(1, Math.abs(Math.cos(o.flip)) * 0.8 + 0.2), i.fillStyle = Rt(l.accent, 0.85), i.beginPath(), i.moveTo(0, -o.s), i.bezierCurveTo(o.s, -o.s * 0.6, o.s * 0.7, o.s * 0.6, 0, o.s), i.bezierCurveTo(-o.s * 0.7, o.s * 0.6, -o.s, -o.s * 0.6, 0, -o.s), i.fill(), i.restore();
    }
  },
  fireflies: {
    spawn: (i, o, l) => Object.assign(i, { x: ve(0, o), y: ve(l * 0.2, l), r: ve(1.5, 3.2), a: ve(0, pt), v: ve(10, 28), phase: ve(0, pt), turn: ve(-1, 1) }),
    step(i, o, l, s) {
      i.a += i.turn * o + Math.sin(i.phase) * 0.6 * o, i.phase += o * 1.3, i.x += Math.cos(i.a) * i.v * o, i.y += Math.sin(i.a) * i.v * o, i.x < -20 && (i.x = l + 20), i.x > l + 20 && (i.x = -20), i.y < -20 && (i.y = s + 20), i.y > s + 20 && (i.y = -20);
    },
    draw(i, o, l) {
      const s = 0.25 + 0.75 * Math.max(0, Math.sin(o.phase * 1.7)), h = i.createRadialGradient(o.x, o.y, 0, o.x, o.y, o.r * 6);
      h.addColorStop(0, Rt(l.accent, s)), h.addColorStop(1, Rt(l.accent, 0)), i.fillStyle = h, i.beginPath(), i.arc(o.x, o.y, o.r * 6, 0, pt), i.fill();
    }
  },
  embers: {
    spawn: (i, o, l, s) => Object.assign(i, { x: ve(0, o), y: s ? ve(l * 0.3, l) : l + 10, r: ve(1, 3), vy: ve(-90, -35), vx: ve(-15, 15), life: ve(2, 5), age: 0, phase: ve(0, pt) }),
    step(i, o, l, s, h) {
      return i.age += o, i.phase += o * 4, i.y += i.vy * o * (1 + h * 1.5), i.x += (i.vx + Math.sin(i.phase) * 12) * o, i.age > i.life || i.y < -10;
    },
    draw(i, o, l) {
      const s = 1 - o.age / o.life;
      i.fillStyle = Rt(s > 0.5 ? l.fireHot : l.accent, s), i.beginPath(), i.arc(o.x, o.y, o.r * (0.5 + s * 0.5), 0, pt), i.fill();
    }
  },
  notes: {
    spawn: (i, o, l, s) => Object.assign(i, { x: ve(0, o), y: s ? ve(0, l) : l + 30, s: ve(16, 34), vy: ve(-45, -20), phase: ve(0, pt), glyph: As(["♪", "♫", "♩", "♬"]), rot: ve(-0.4, 0.4) }),
    step(i, o, l, s, h) {
      return i.phase += o * 1.4, i.y += i.vy * o * (1 + h), i.x += Math.sin(i.phase) * 18 * o, i.y < -40;
    },
    draw(i, o, l) {
      i.save(), i.translate(o.x, o.y), i.rotate(o.rot + Math.sin(o.phase) * 0.2), i.font = `700 ${o.s}px system-ui,sans-serif`, i.fillStyle = Rt(l.accent, 0.7), i.fillText(o.glyph, 0, 0), i.restore();
    }
  },
  confetti: {
    spawn: (i, o, l, s) => Object.assign(i, { x: ve(0, o), y: s ? ve(0, l) : -20, w: ve(5, 10), h: ve(8, 15), vy: ve(60, 140), vx: ve(-30, 30), rot: ve(0, pt), vr: ve(-6, 6), color: As(["accent", "gold", "pink", "white", "cyan"]) }),
    step(i, o, l, s) {
      return i.y += i.vy * o, i.x += i.vx * o, i.rot += i.vr * o, i.y > s + 20;
    },
    draw(i, o, l) {
      i.save(), i.translate(o.x, o.y), i.rotate(o.rot), i.scale(Math.cos(o.rot * 1.3), 1), i.fillStyle = Rt(l[o.color], 0.9), i.fillRect(-o.w / 2, -o.h / 2, o.w, o.h), i.restore();
    }
  },
  hearts: {
    spawn: (i, o, l, s) => Object.assign(i, { x: ve(0, o), y: s ? ve(0, l) : l + 30, s: ve(8, 18), vy: ve(-50, -22), phase: ve(0, pt) }),
    step(i, o, l, s) {
      return i.phase += o * 1.8, i.y += i.vy * o, i.x += Math.sin(i.phase) * 20 * o, i.y < -40;
    },
    draw(i, o, l) {
      const s = o.s * (1 + Math.sin(o.phase * 2) * 0.08);
      i.save(), i.translate(o.x, o.y), i.fillStyle = Rt(l.accent, 0.75), i.beginPath(), i.moveTo(0, s * 0.35), i.bezierCurveTo(s, -s * 0.3, s * 0.5, -s, 0, -s * 0.45), i.bezierCurveTo(-s * 0.5, -s, -s, -s * 0.3, 0, s * 0.35), i.fill(), i.restore();
    }
  }
};
function bm(i, o, l) {
  const s = [];
  for (let h = 0; h < l; h++) {
    const d = ve(0, pt), g = ve(80, 260);
    s.push({ x: ve(i.left, i.right), y: ve(i.top, i.bottom), vx: Math.cos(d) * g, vy: Math.sin(d) * g - 60, age: 0, life: ve(0.5, 1.1), r: ve(1.2, 3.2), kind: o, rot: ve(0, pt), color: As(["accent", "gold", "pink", "white", "cyan"]) });
  }
  return s;
}
function Sm(i) {
  const o = i.getContext("2d");
  let l = "none", s = 1, h = null, d = 0, g = [], y = [], m = 0, E = 0, R = 0, S = 0, O = 1, F = "";
  function w() {
    O = Math.min(1.5, globalThis.devicePixelRatio || 1), R = i.clientWidth || innerWidth, S = i.clientHeight || innerHeight, i.width = Math.round(R * O), i.height = Math.round(S * O), o.setTransform(O, 0, 0, O, 0, 0);
  }
  function k() {
    return l === "none" ? 0 : Math.round((km[l] || 40) * s * Math.max(0.35, Math.min(2, R * S / (1920 * 1080))));
  }
  function T(N) {
    m = 0;
    const U = Math.min(0.05, Math.max(0, (N - E) / 1e3));
    E = N, (i.clientWidth !== R || i.clientHeight !== S) && w(), o.clearRect(0, 0, R, S);
    const P = ud[l];
    if (P) {
      const x = k();
      for (; g.length < x; ) g.push(P.spawn({}, R, S, !0));
      g.length > x && (g.length = x);
      for (const D of g)
        P.step(D, U, R, S, d) && P.spawn(D, R, S, !1), P.draw(o, D, h);
    }
    if (y.length) {
      y = y.filter((x) => (x.age += U) < x.life);
      for (const x of y) {
        x.vy += 240 * U, x.x += x.vx * U, x.y += x.vy * U, x.rot += U * 8;
        const D = 1 - x.age / x.life;
        x.kind === "confetti" ? (o.save(), o.translate(x.x, x.y), o.rotate(x.rot), o.fillStyle = Rt(h[x.color], D), o.fillRect(-4, -6, 8, 12), o.restore()) : (o.fillStyle = Rt(x.color === "gold" ? h.gold : h.burst, D), o.beginPath(), o.arc(x.x, x.y, x.r * D + 0.4, 0, pt), o.fill());
      }
    }
    (P || y.length) && (m = requestAnimationFrame(T));
  }
  function C() {
    m || (E = performance.now(), m = requestAnimationFrame(T));
  }
  return {
    update(N = {}) {
      const U = ud[N.type] ? N.type : "none";
      U !== l && (l = U, g = []), s = Math.max(0, Math.min(3, Number.isFinite(N.density) ? N.density : 1)), d = Math.max(0, Math.min(1, Number(N.audio) || 0));
      const P = (N.accent || "") + "|" + (N.burstColor || "");
      (!h || P !== F) && (F = P, h = { accent: cd(N.accent || "#ffffff"), burst: cd(N.burstColor || N.accent || "#ffffff"), white: [255, 255, 255], gold: [251, 211, 120], pink: [249, 168, 212], cyan: [125, 211, 252], fireHot: [254, 240, 138] }), l !== "none" && s > 0 ? C() : y.length || (g = [], o.clearRect(0, 0, R, S));
    },
    burst(N, U) {
      !N || !U || !N.width || (y.push(...bm(N, U, U === "confetti" ? 36 : 24)), C());
    },
    destroy() {
      m && cancelAnimationFrame(m), m = 0, g = [], y = [];
    }
  };
}
const dd = {
  en: { playing: "Now singing", paused: "Paused", counting: "Next song soon", mc: "Chatting", ready: "Getting ready" },
  vi: { playing: "Đang hát", paused: "Tạm dừng", counting: "Sắp tới bài tiếp", mc: "Đang trò chuyện", ready: "Đang chuẩn bị" },
  ja: { playing: "歌唱中", paused: "一時停止", counting: "まもなく次の曲", mc: "トーク中", ready: "準備中" }
}, Em = {
  fade: [{ opacity: 0 }, { opacity: 1 }],
  slide: [{ opacity: 0, transform: "translateY(28%)" }, { opacity: 1, transform: "translateY(0)" }],
  flip: [{ opacity: 0, transform: "perspective(900px) rotateX(-75deg)", transformOrigin: "50% 0" }, { opacity: 1, transform: "perspective(900px) rotateX(0)", transformOrigin: "50% 0" }],
  pop: [{ opacity: 0, transform: "scale(.82)" }, { opacity: 1, transform: "scale(1.04)", offset: 0.7 }, { opacity: 1, transform: "scale(1)" }],
  blur: [{ opacity: 0, filter: "blur(14px)", transform: "scale(1.05)" }, { opacity: 1, filter: "blur(0)", transform: "scale(1)" }]
}, Bs = (i, o) => Object.assign(i.style, { left: o.x + "px", top: o.y + "px", width: o.w + "px", height: o.h + "px" });
let hd, zs = "", fd;
document.fonts?.addEventListener("loadingdone", () => {
  zs = "";
});
function Tm(i, o) {
  if (!Fo(o)) return i.lyric;
  const l = i.lyricCompact;
  if (!l.autoFit) return l;
  const [s, ...h] = String(o.googleFont || "").split(":"), d = h.join(":"), g = s && (!d || /^[\w;@_-]+$/.test(d)) ? "https://fonts.googleapis.com/css2?family=" + encodeURIComponent(s).replace(/%20/g, "+") + (d ? ":" + d : "") + "&display=swap" : "", y = document.getElementById("manokara-measure-font");
  if (g) {
    if (!y || y.getAttribute("href") !== g) {
      const O = y || document.createElement("link");
      O.id = "manokara-measure-font", O.rel = "stylesheet", O.href = g, y || document.head.append(O);
    }
  } else y?.remove();
  const m = Math.max(24, Math.min(160, Number(o.size) || 64)), E = JSON.stringify([i.width, i.height, o.lrc, o.romajiLrc, o.title, o.font, o.googleFont, o.bold, m]);
  if (E !== zs) {
    let D = function(fe, te) {
      O.font = w + " " + m * te + "px " + F;
      let W = 1, J = 0;
      for (const re of fe.split(/(\s+)/)) {
        const ne = O.measureText(re).width;
        J && J + ne > x && (W++, J = 0), ne > x ? (W += Math.ceil(ne / x) - 1, J = ne % x) : J += ne;
      }
      return W;
    };
    zs = E, hd ??= document.createElement("canvas");
    const O = hd.getContext("2d"), F = o.font || 'system-ui,"Yu Gothic",sans-serif', w = o.bold === !1 ? 400 : 800, k = ManokaraCore.parseLyrics(o.lrc || "", o.duration).lines.map((fe) => fe.x).filter(Boolean);
    k.length || k.push(o.title || "Your song, your stage");
    const T = ManokaraCore.parseLyrics(o.romajiLrc || "", o.duration).lines.map((fe) => fe.x).filter(Boolean), C = Math.ceil(m * 0.65), N = Math.max(80, i.width * 0.92 - C * 2);
    O.font = w + " " + m + "px " + F;
    const U = Math.max(...k.map((fe) => O.measureText(fe).width), ...T.map((fe) => O.measureText(fe).width * 0.48)), P = Math.min(i.width, Math.max(160, Math.min(N, U) + C * 2)), x = Math.max(1, P - C * 2), K = Math.max(...k.map((fe) => D(fe, 1))), Z = k.length > 1 ? Math.max(...k.map((fe) => D(fe, 0.55))) : 0, X = T.length ? Math.max(...T.map((fe) => D(fe, 0.48))) : 0, he = Math.min(i.height, Math.max(96, Math.ceil(C * 2 + m * 1.15 * (K + Z * 0.55 + X * 0.48) + m * 0.4 * ((Z ? 1 : 0) + (X ? 1 : 0)))));
    fd = { w: P, h: he };
  }
  const { w: R, h: S } = fd;
  return { ...l, w: R, h: S, x: Math.max(0, Math.min(i.width - R, l.x + (l.w - R) / 2)), y: Math.max(0, Math.min(i.height - S, l.y + l.h - S)) };
}
function Cm(i, o, l) {
  const s = Math.min(o.clientWidth / l.width, o.clientHeight / l.height) || 1;
  return Object.assign(i.style, { width: l.width + "px", height: l.height + "px", transform: "scale(" + s + ")", left: (o.clientWidth - l.width * s) / 2 + "px", top: (o.clientHeight - l.height * s) / 2 + "px" }), s;
}
const Lm = { system: 'system-ui,"Yu Gothic",sans-serif', geist: '"Geist Variable",system-ui,sans-serif', serif: 'Georgia,"Yu Mincho",serif', mono: '"Cascadia Code",Consolas,monospace' };
function Mm(i, o = {}) {
  const l = document.createElement("div");
  l.className = "playlist-output", i.appendChild(l);
  let s = null, h = null;
  o.particles !== !1 && (s = document.createElement("canvas"), s.className = "playlist-particles", s.setAttribute("aria-hidden", "true"), l.append(s), h = Sm(s));
  let d = null, g = null, y = null;
  const m = document.createElement("div");
  m.className = "playlist-group", l.append(m);
  const E = {};
  let R = "", S = "", O = "", F = Ho(), w = {}, k, T, C, N = !0, U, P = "";
  const x = matchMedia("(prefers-reduced-motion: reduce)");
  for (const re of ["current", "list", "next"]) {
    const ne = document.createElement("section");
    ne.className = "playlist-block", ne.dataset.block = re;
    const j = document.createElement("h2"), v = document.createElement("div");
    v.className = "playlist-content", ne.append(j, v), l.append(ne), E[re] = { node: ne, heading: j, content: v };
  }
  const D = (re, ne, j) => {
    const v = document.createElement(re);
    return v.textContent = ne, j && (v.className = j), v;
  }, K = document.createElement("div");
  K.className = "playlist-list-track", E.list.content.append(K);
  function Z(re) {
    const ne = re.playlist, j = ne.layout === "unified";
    if (l.dataset.layout = ne.layout, m.hidden = !j, j) {
      Object.assign(m.style, { left: ne.group.x + "px", top: ne.group.y + "px", width: "640px", height: "840px", transform: "scale(" + ne.group.w / 640 + "," + ne.group.h / 840 + ")" });
      const v = ["current", "list", "next"].filter((M) => ne.blocks[M].visible);
      let B = 0;
      const _ = { current: 280, next: 160 }, b = v.reduce((M, ee) => M + (_[ee] || 0), 0);
      for (const M of ["current", "list", "next"]) {
        const ee = E[M].node;
        ee.parentElement !== m && m.append(ee);
        const me = M === "list" ? 840 - b : M === "current" && !v.includes("list") ? 840 - (v.includes("next") ? 160 : 0) : _[M];
        Bs(ee, { x: 0, y: B, w: 640, h: v.length === 1 ? 840 : me }), ne.blocks[M].visible && (B += v.length === 1 ? 840 : me);
      }
    } else for (const [v, { node: B }] of Object.entries(E))
      B.parentElement !== l && l.append(B), Bs(B, ne.blocks[v]);
  }
  function X() {
    U?.cancel(), U = null, P = "", K.style.transform = "";
  }
  function he() {
    const { node: re, content: ne } = E.list;
    delete ne.dataset.scroll, ne.style.height = "", ne.style.fontSize = "";
    const j = [...K.querySelectorAll(".playlist-list-row")], v = j.find((_) => _.dataset.current === "true") || j[0];
    if (!v || !ne.clientWidth) {
      K.style.transform = "";
      return;
    }
    const B = Math.max(0, Math.min(K.scrollWidth - ne.clientWidth, v.offsetLeft + v.offsetWidth / 2 - ne.clientWidth / 2));
    K.style.transform = "translateX(" + (-B).toFixed(1) + "px)";
  }
  function fe() {
    const { node: re, heading: ne, content: j } = E.list;
    if (re.hidden) {
      N = !1;
      return;
    }
    if (!re.clientHeight) return;
    if (zo.has(F.playlist.theme)) {
      X(), he(), N = !1;
      return;
    }
    j.style.fontSize = "", j.style.height = "";
    const v = getComputedStyle(re), B = getComputedStyle(ne), _ = re.clientHeight - parseFloat(v.paddingTop) - parseFloat(v.paddingBottom) - ne.offsetHeight - parseFloat(B.marginBottom);
    if (F.playlist.autoScroll && !x.matches) {
      j.style.height = Math.max(0, _) + "px", j.dataset.scroll = "true";
      const b = Math.max(0, K.scrollHeight - Math.max(0, _));
      if (b > 1) {
        const M = F.playlist, ee = JSON.stringify([b, M.scrollSpeed, M.scrollPause]);
        if (ee !== P) {
          const me = U ? (U.currentTime || 0) / U.effect.getTiming().duration % 1 : 0;
          X(), P = ee;
          const se = b / M.scrollSpeed, Le = M.scrollPause, Se = 2 * (se + Le), ce = "translateY(-" + b + "px)";
          U = K.animate([{ transform: "translateY(0)", offset: 0 }, { transform: "translateY(0)", offset: Le / Se }, { transform: ce, offset: (Le + se) / Se }, { transform: ce, offset: (2 * Le + se) / Se }, { transform: "translateY(0)", offset: 1 }], { duration: Se * 1e3, iterations: 1 / 0, easing: "linear" }), U.currentTime = me * Se * 1e3;
        }
      } else X();
    } else {
      delete j.dataset.scroll, X();
      let b = parseFloat(getComputedStyle(re).fontSize);
      for (let M = 0; M < 2 && _ > 0 && j.scrollHeight > _ && b > 12; M++)
        b = Math.max(12, b * _ / j.scrollHeight * 0.97), j.style.fontSize = b + "px";
    }
    N = !1;
  }
  function te(re, ne) {
    F = vi(re), w = ne || {};
    const j = F.playlist, v = JSON.stringify(j);
    if (v !== R) {
      R = v, N = !0, l.dataset.theme = j.theme, l.dataset.rail = String(zo.has(j.theme)), l.dataset.transition = j.transition, h?.update({ type: x.matches ? "none" : j.particles, density: j.particleDensity / 100, accent: j.accent, burstColor: j.accent }), l.style.color = j.foreground, l.style.fontFamily = Lm[j.font], l.style.setProperty("--playlist-accent", j.accent), l.style.setProperty("--playlist-surface", j.background + Math.round(j.opacity * 255).toString(16).padStart(2, "0")), l.style.setProperty("--playlist-radius", j.radius + "px"), Z(F);
      for (const [be, { node: Ge, heading: V }] of Object.entries(E)) {
        const ue = j.blocks[be], pe = j.layout === "unified" ? Math.min(F.width / 1920, F.height / 1080) : 1;
        Ge.style.fontSize = ue.size / pe + "px", Ge.style.textAlign = ue.align, Ge.style.fontWeight = ue.bold ? "700" : "400", Ge.dataset.bold = String(ue.bold), V.textContent = ue.label;
      }
    }
    const B = !!w.now;
    l.hidden = j.hideIdle && !B || j.layout === "unified" && (!j.group.visible || !Object.values(j.blocks).some((be) => be.visible));
    for (const [be, { node: Ge }] of Object.entries(E)) Ge.hidden = !j.blocks[be].visible;
    l.dataset.playing = w.status === "playing" ? "true" : "false";
    const _ = { playing: "●", paused: "Ⅱ", counting: "…", mc: "MC", ready: "○" }[w.status] || "○";
    C && C.textContent !== _ && (C.textContent = _);
    const b = dd[j.statusLabels]?.[w.status] || "";
    l.dataset.status = w.status || "ready", d && d.textContent !== b && (d.textContent = b, d.hidden = !b);
    const M = zo.has(j.theme), ee = j.autoScroll && !x.matches && !M, me = JSON.stringify([w.now, w.next, w.videoId, w.currentIndex, w.nextIndex, w.songs, w.history, j.theme, j.progress, j.numbering, j.listMode, j.limit, ee, j.statusLabels]);
    if (me === S) {
      N && fe();
      return;
    }
    S = me, N = !0;
    const se = E.current.content;
    if (se.replaceChildren(), k = null, T = null, C = null, d = D("div", dd[j.statusLabels]?.[w.status] || "", "playlist-status-label"), d.hidden = !d.textContent, se.append(d), ["card", "vinyl", "signal", "carousel", "sticker", "nightglass", "film"].includes(j.theme)) {
      const be = document.createElement("div");
      be.className = "playlist-art";
      const Ge = D("div", "", "playlist-art-fallback");
      if (Ge.setAttribute("aria-hidden", "true"), Ge.append(D("span", "m", "playlist-art-monogram")), be.append(Ge), /^[\w-]{11}$/.test(w.videoId || "")) {
        const V = document.createElement("img");
        V.alt = "", V.referrerPolicy = "no-referrer", V.src = "https://i.ytimg.com/vi/" + w.videoId + "/mqdefault.jpg", V.addEventListener("error", () => V.remove(), { once: !0 }), be.append(V);
      }
      se.append(be);
    }
    if (se.append(D("div", w.now || "—", "playlist-song-title")), B && (C = D("small", _, "playlist-state"), se.append(C)), j.numbering && w.currentIndex >= 0 && se.append(D("small", String(w.currentIndex + 1).padStart(2, "0"), "playlist-position")), j.progress) {
      const be = D("div", "", "playlist-progress");
      k = D("i", ""), be.append(k), T = D("small", "", "playlist-time"), se.append(be, T);
    }
    let Le = Array.isArray(w.songs) ? w.songs : [];
    j.listMode === "upcoming" && (Le = Le.filter((be) => be.index >= w.nextIndex && w.nextIndex >= 0)), j.listMode === "history" && (Le = Array.isArray(w.history) ? w.history : []);
    let Se = 0;
    if (j.listMode === "all") {
      const be = Le.findIndex((Ge) => Ge.index === w.currentIndex);
      be >= j.limit && (Se = Math.floor(be / j.limit) * j.limit);
    }
    const ce = ee || M ? Le.slice(0, 120) : Le.slice(Se, Se + j.limit), xe = JSON.stringify([ce, j.numbering]);
    if (xe !== O) {
      O = xe, X(), K.replaceChildren();
      for (const be of ce) {
        const Ge = D("div", "", "playlist-list-row");
        Ge.dataset.index = String(be.index), j.numbering && Ge.append(D("span", String(be.index + 1).padStart(2, "0"), "playlist-index")), Ge.append(D("span", be.title, "playlist-list-title")), K.append(Ge);
      }
      K.childNodes.length || K.append(D("div", "—", "playlist-empty"));
    }
    for (const be of K.querySelectorAll(".playlist-list-row")) be.dataset.current = String(Number(be.dataset.index) === w.currentIndex && j.listMode !== "history");
    E.next.content.replaceChildren(D("div", w.next || "—", "playlist-song-title")), j.numbering && w.nextIndex >= 0 && E.next.content.append(D("span", String(w.nextIndex + 1).padStart(2, "0"), "playlist-next-number")), fe();
    const Ee = Em[j.transition];
    Ee && !x.matches && o.transitions !== !1 && (g !== null && w.now !== g && (se.animate(Ee, { duration: 620, easing: "cubic-bezier(.2,.8,.2,1)" }), h?.burst(E.current.node.getBoundingClientRect(), j.particles === "confetti" || j.theme === "sticker" || j.theme === "poster" ? "confetti" : "sparkle")), y !== null && w.next !== y && E.next.content.animate(Ee, { duration: 620, delay: 120, easing: "cubic-bezier(.2,.8,.2,1)", fill: "backwards" })), g = w.now ?? "", y = w.next ?? "";
  }
  function W(re, ne) {
    if (!k) return;
    const j = Math.max(0, Number(re) || 0), v = Math.max(0, Number(ne) || 0);
    k.style.transform = "scaleX(" + Math.min(1, v ? j / v : 0) + ")";
    const B = (b) => Math.floor(b / 60) + ":" + String(Math.floor(b % 60)).padStart(2, "0"), _ = B(j) + (v ? " / " + B(v) : "");
    T.textContent !== _ && (T.textContent = _);
  }
  const J = () => {
    S = "", N = !0, te(F, w);
  };
  return x.addEventListener("change", J), { root: l, nodes: E, render: te, tick: W, place: Z, destroy: () => {
    X(), h?.destroy(), x.removeEventListener("change", J), l.remove();
  } };
}
window.ManokaraOverlay = { themes: js, railThemes: zo, defaults: Ho, normalize: vi, clone: Kr, geometry: Bs, fit: Cm, createPlaylist: Mm, compactLyrics: Fo, lyricRect: Tm };
const hr = (i, o, l) => Math.min(l, Math.max(o, i)), jo = (i) => Number.isFinite(i) ? i : 0, Nm = Object.freeze(["nw", "n", "ne", "e", "se", "s", "sw", "w"]);
function md(i, o, l, s) {
  return {
    ...i,
    x: hr(i.x + jo(o), 0, s.width - i.w),
    y: hr(i.y + jo(l), 0, s.height - i.h)
  };
}
function pd(i, o, l, s, h, d) {
  if (!Nm.includes(o)) return { ...i };
  l = jo(l), s = jo(s);
  const { x: g, y, w: m, h: E } = i, R = o.includes("w"), S = o.includes("e"), O = o.includes("n"), F = o.includes("s");
  if (h) {
    const N = R ? -1 : S ? 1 : 0, U = O ? -1 : F ? 1 : 0, P = R ? g + m : S ? g : g + m / 2, x = O ? y + E : F ? y : y + E / 2, D = 1 + (N && U ? (N * l * m + U * s * E) / (m * m + E * E) : N ? N * l / m : U * s / E), K = R ? P : S ? d.width - P : 2 * Math.min(P, d.width - P), Z = O ? x : F ? d.height - x : 2 * Math.min(x, d.height - x), X = hr(D, Math.max(32 / m, 32 / E), Math.min(K / m, Z / E)), he = m * X, fe = E * X;
    return {
      ...i,
      x: R ? P - he : S ? P : P - he / 2,
      y: O ? x - fe : F ? x : x - fe / 2,
      w: he,
      h: fe
    };
  }
  const w = g + m, k = y + E, T = R ? hr(g + l, 0, w - 32) : g, C = O ? hr(y + s, 0, k - 32) : y;
  return {
    ...i,
    x: T,
    y: C,
    w: (S ? hr(w + l, T + 32, d.width) : w) - T,
    h: (F ? hr(k + s, C + 32, d.height) : k) - C
  };
}
function xm(i, o, l, s, h) {
  if (!["w", "h"].includes(o) || !Number.isFinite(l)) return { ...i };
  if (!s) return { ...i, [o]: hr(l, 32, o === "w" ? h.width - i.x : h.height - i.y) };
  const d = hr(
    l / i[o],
    Math.max(32 / i.w, 32 / i.h),
    Math.min((h.width - i.x) / i.w, (h.height - i.y) / i.h)
  );
  return { ...i, w: i.w * d, h: i.h * d };
}
function Nd(i, o, l) {
  const s = Kr(i), h = o / s.width, d = l / s.height;
  for (const g of [s.lyric, s.lyricCompact, s.playlist.group, ...Object.values(s.playlist.blocks)])
    g.x *= h, g.y *= d, g.w *= h, g.h *= d, g.size && (g.size *= Math.min(h, d));
  return s.width = o, s.height = l, vi(s);
}
function gd(i, o, l = !1) {
  const s = Kr(i), h = Nd(Ho(o), s.width, s.height).playlist;
  for (const d of ["layout", "autoScroll", "scrollSpeed", "scrollPause", "statusLabels"]) h[d] = s.playlist[d];
  return l || (h.group = Kr(s.playlist.group)), h.layout === "unified" && (h.blocks.list.visible = !0), s.playlist = h, vi(s);
}
function Pm(i = 30) {
  const o = [], l = [];
  function s(h, d) {
    h.push(d), h.length > i && h.shift();
  }
  return {
    record(h) {
      s(o, h), l.length = 0;
    },
    undo(h) {
      return o.length ? (s(l, h), o.pop()) : null;
    },
    redo(h) {
      return l.length ? (s(o, h), l.pop()) : null;
    },
    get canUndo() {
      return o.length > 0;
    },
    get canRedo() {
      return l.length > 0;
    }
  };
}
const Ls = /* @__PURE__ */ new Set(["x", "y", "w", "h"]), Rm = /* @__PURE__ */ new Set(["size", "label", "align", "bold", "visible"]), Om = /* @__PURE__ */ new Set([
  "foreground",
  "accent",
  "background",
  "opacity",
  "radius",
  "font",
  "limit",
  "listMode",
  "numbering",
  "progress",
  "hideIdle",
  "autoScroll",
  "scrollSpeed",
  "scrollPause",
  "transition",
  "particles",
  "particleDensity",
  "statusLabels"
]);
function Ca(i) {
  if (i && typeof i == "object" && !Object.isFrozen(i)) {
    Object.freeze(i);
    for (const o of Object.values(i)) Ca(o);
  }
  return i;
}
function Im({
  repository: i,
  preferences: o,
  getScene: l = () => ({}),
  measureLyrics: s = (g, y) => Fo(y) ? g.lyricCompact : g.lyric,
  platform: h = globalThis,
  now: d = () => performance.now()
} = {}) {
  const g = Hr(h, d), y = Pm(), m = /* @__PURE__ */ new Set();
  let E;
  try {
    E = i?.load().value;
  } catch {
  }
  let R = Ca(vi(E)), S = R, O = JSON.stringify(R), F = "playlist", w = "current", k = !0, T = null;
  try {
    k = o?.get("aspectLock") !== "false";
  } catch {
  }
  let C = !1, N = null, U, P;
  function x(v, B) {
    P = Object.freeze({
      document: R,
      target: F,
      selected: w,
      aspectLocked: k,
      serialized: O,
      dirty: C,
      saveError: N,
      canUndo: y.canUndo,
      canRedo: y.canRedo,
      dragging: !!T
    });
    for (const _ of m) _(P, { kind: v, ...B });
  }
  function D() {
    return F === "playlist" && R.playlist.layout === "unified";
  }
  function K() {
    return Fo(l());
  }
  function Z(v = R, B = K()) {
    return F === "lyrics" ? B ? v.lyricCompact : v.lyric : v.playlist.layout === "unified" ? v.playlist.group : v.playlist.blocks[w];
  }
  function X() {
    const v = F === "lyrics" ? s(R, l()) : Z();
    return Ca({ ...v });
  }
  function he() {
    return F === "lyrics" ? Z() : R.playlist.blocks[w];
  }
  function fe(v) {
    const B = Z(v);
    return F === "lyrics" && K() && Object.assign(B, X(), { autoFit: !1 }), B;
  }
  function te() {
    if (g.disposed) return !C;
    if (U?.(), U = null, !C) return !0;
    let v;
    try {
      v = i?.save(Kr(S));
    } catch (B) {
      v = { ok: !1, error: B };
    }
    return v?.ok ? (C = !1, N = null) : N = v?.error || new Error("Layout storage unavailable"), x("saved", { ok: !C }), !C;
  }
  function W(v, { record: B = !0, immediate: _ = !1 } = {}) {
    v = Ca(vi(v));
    const b = JSON.stringify(v);
    return R = v, b === O ? (x("view"), !1) : (B && y.record(O), S = R, O = b, C = !0, U?.(), U = g.timeout(te, 250), x("document"), _ && te(), !0);
  }
  function J() {
    return T ? (R = S, T = null, x("cancel"), !0) : !1;
  }
  function re(v, B) {
    if (g.disposed) return !1;
    J();
    const _ = Kr(R);
    return v(_), W(_, B);
  }
  function ne(v) {
    !v || g.disposed || (J(), F = v.target === "lyrics" ? "lyrics" : "playlist", w = F === "lyrics" ? "lyric" : ["current", "list", "next"].includes(v.selected) ? v.selected : "current", x("view"));
  }
  function j(v, B, _ = "") {
    return !Number.isFinite(v) || !Number.isFinite(B) ? !1 : re((b) => {
      const M = X(), ee = fe(b);
      Object.assign(ee, _ ? pd(M, _, v, B, k, b) : md(M, v, B, b)), F === "lyrics" && K() && (ee.autoFit = !1);
    });
  }
  return x("init"), {
    getSnapshot: () => P,
    subscribe(v) {
      return g.disposed ? () => {
      } : (m.add(v), () => m.delete(v));
    },
    get serialized() {
      return O;
    },
    get dragging() {
      return !!T;
    },
    unified: D,
    compact: K,
    displayRect: X,
    textRect: he,
    setTarget(v) {
      ne({ target: v, selected: w });
    },
    select(v) {
      g.disposed || !["current", "list", "next", "lyric", "group"].includes(v) || F === "lyrics" != (v === "lyric") && v !== "group" || (J(), v !== "group" && (w = v), x("view"));
    },
    restoreView: ne,
    setAspectLocked(v) {
      if (!g.disposed) {
        J(), k = !!v;
        try {
          o?.set("aspectLock", String(k));
        } catch {
        }
        x("view");
      }
    },
    setFrame(v) {
      const [B, _] = String(v).split("x").map(Number);
      return !Number.isFinite(B) || !Number.isFinite(_) || B < 320 || B > 3840 || _ < 240 || _ > 2160 ? !1 : re((b) => Object.assign(b, Nd(b, B, _)));
    },
    preset(v) {
      return re((B) => Object.assign(B, gd(B, v)));
    },
    reset() {
      return re((v) => {
        F !== "lyrics" ? Object.assign(v, gd(v, v.playlist.theme, !0)) : K() ? v.lyricCompact = {
          x: 0,
          y: v.height - Math.min(240, v.height),
          w: v.width,
          h: Math.min(240, v.height),
          visible: !0,
          autoFit: !0
        } : v.lyric = { x: 0, y: 0, w: v.width, h: v.height, visible: !0 };
      });
    },
    center(v) {
      return ["center", "top-center", "bottom-center"].includes(v) ? re((B) => {
        const _ = fe(B);
        _.x = (B.width - _.w) / 2, _.y = v === "top-center" ? 0 : v === "bottom-center" ? B.height - _.h : (B.height - _.h) / 2;
      }) : !1;
    },
    setLayout(v) {
      return re((B) => {
        if (B.playlist.layout = v, v === "unified") for (const _ of Object.values(B.playlist.blocks)) _.visible = !0;
      });
    },
    setAutoFit(v) {
      return re((B) => Object.assign(B.lyricCompact, X(), { autoFit: !!v }));
    },
    setField(v, B) {
      return !Ls.has(v) && !Rm.has(v) || (Ls.has(v) || v === "size") && !Number.isFinite(B) ? !1 : re((_) => {
        const b = Ls.has(v) ? fe(_) : F === "lyrics" ? Z(_) : _.playlist.blocks[w];
        v === "w" || v === "h" ? Object.assign(b, xm(b, v, B, k, _)) : b[v] = B;
      });
    },
    setAppearance(v, B) {
      return Om.has(v) ? re((_) => {
        _.playlist[v] = B;
      }) : !1;
    },
    importLayout(v) {
      if (!v || v.version !== 1 || !v.playlist || !v.lyric) throw new Error("Invalid overlay layout");
      return re((B) => Object.assign(B, vi(v)));
    },
    undo() {
      if (g.disposed) return !1;
      J();
      const v = y.undo(O);
      return v == null ? !1 : W(v, { record: !1, immediate: !0 });
    },
    redo() {
      if (g.disposed) return !1;
      J();
      const v = y.redo(O);
      return v == null ? !1 : W(v, { record: !1, immediate: !0 });
    },
    transform: j,
    beginGesture(v = "") {
      return g.disposed ? !1 : (J(), T = { rect: Kr(X()), direction: v, locked: k, compact: K() }, x("gesture"), !0);
    },
    moveGesture(v, B) {
      if (!T || g.disposed || !Number.isFinite(v) || !Number.isFinite(B)) return !1;
      if (T.compact !== K())
        return J(), !1;
      const _ = Kr(S);
      if (v || B) {
        const b = Z(_, T.compact);
        Object.assign(b, T.direction ? pd(T.rect, T.direction, v, B, T.locked, _) : md(T.rect, v, B, _)), F === "lyrics" && T.compact && (b.autoFit = !1);
      }
      return R = Ca(_), x("preview"), !0;
    },
    endGesture() {
      return !T || g.disposed ? !1 : T.compact !== K() ? (J(), !1) : (T = null, W(R, { immediate: !0 }));
    },
    cancelGesture: J,
    flush: te,
    dispose() {
      g.disposed || (J(), te(), g.dispose(), m.clear());
    }
  };
}
function Am({
  model: i,
  element: o,
  scale: l,
  focus: s = () => {
  },
  platform: h = globalThis,
  now: d = () => performance.now()
}) {
  const g = Hr(h, d);
  let y = null, m = null, E = null;
  function R() {
    E?.(), E = null, m = null;
  }
  function S() {
    const k = y?.pointer;
    y = null, R(), k != null && o.hasPointerCapture(k) && o.releasePointerCapture(k);
  }
  function O() {
    E?.(), E = null;
    const k = m;
    m = null, y && k && i.moveGesture((k.x - y.x) / y.scale, (k.y - y.y) / y.scale);
  }
  function F() {
    S(), i.cancelGesture();
  }
  const w = i.subscribe((k) => {
    y && !k.dragging && S();
  });
  return {
    get active() {
      return !!y;
    },
    start(k) {
      const T = k.target.closest("[data-hit]");
      if (!T || k.button !== 0 || g.disposed) return;
      const C = l();
      if (!(C > 0)) return;
      k.preventDefault(), F(), i.select(T.dataset.hit);
      const N = k.target.closest("[data-resize]")?.dataset.resize || "";
      if (i.beginGesture(N)) {
        y = { pointer: k.pointerId, x: k.clientX, y: k.clientY, scale: C };
        try {
          o.setPointerCapture(k.pointerId);
        } catch {
          F();
        }
      }
    },
    move(k) {
      !y || y.pointer !== k.pointerId || (m = { x: k.clientX, y: k.clientY }, E || (E = g.frame(O)));
    },
    end(k) {
      if (!(!y || y.pointer !== k.pointerId)) {
        if (k.type !== "pointerup") {
          F();
          return;
        }
        m = { x: k.clientX, y: k.clientY }, O(), S(), i.endGesture(), s();
      }
    },
    cancel: F,
    dispose() {
      F(), w(), g.dispose();
    }
  };
}
const Bm = (() => {
  const i = Hr(), o = ManokaraOverlay, l = Im({
    repository: nt.layout,
    preferences: nt.preferences,
    getScene: ee,
    measureLyrics: (V, ue) => o.lyricRect(V, ue)
  });
  let s = l.getSnapshot().document, h, d, g, y, m, E, R = 1, S = "playlist", O = "current", F = "sample", w = "karaoke", k = null, T;
  const C = /* @__PURE__ */ new Set(), N = [], U = [];
  let P = performance.now(), x = "", D, K, Z = l.getSnapshot().aspectLocked;
  const X = {
    "Overlay editor": "Chỉnh overlay",
    "Design your playlist and lyrics here. OBS follows your saved layout.": "Chỉnh playlist và khung lời ngay tại đây. OBS sẽ dùng bố cục bạn đã lưu.",
    "Playlist overlay": "Overlay playlist",
    "Lyrics overlay": "Overlay lời",
    Glass: "Kính mờ",
    Paper: "Trang giấy",
    Minimal: "Tối giản",
    Card: "Thẻ bài hát",
    Vinyl: "Đĩa nhạc",
    Signal: "Thanh tín hiệu",
    "Broadcast dashboard": "Bảng setlist kính mờ",
    "A paper setlist": "Setlist trên trang giấy",
    "Let the type speak": "Chữ lớn, nền thoáng",
    "Artwork in the spotlight": "Ảnh bìa làm điểm nhấn",
    "At the turntable": "Một góc bàn đĩa",
    "A compact lower third": "Thanh nhạc ở đáy khung",
    Carousel: "Băng chuyền",
    Poster: "Poster chữ lớn",
    Tanzaku: "Thẻ giấy dọc",
    Sticker: "Nhãn dán",
    Ticket: "Vé",
    Film: "Cuộn phim",
    Nightglass: "Kính đêm",
    Pastel: "Pastel",
    Line: "Nét trắng",
    "A sliding card rail": "Dải thẻ trượt ngang",
    "Big headline poster": "Tên bài cỡ lớn như poster",
    "Vertical paper strips": "Thẻ giấy chữ dọc",
    "Playful die-cut stickers": "Nhãn dán vui nhộn",
    "A ticket stub setlist": "Setlist dạng cuống vé",
    "Film strip frames": "Khung cuộn phim",
    "Frosted night glass": "Kính mờ ban đêm",
    "Soft pastel cards": "Thẻ màu pastel dịu",
    "Thin white lines": "Viền trắng mảnh",
    "Song change animation": "Hiệu ứng khi đổi bài",
    "No animation": "Không hiệu ứng",
    Fade: "Mờ dần",
    "Slide up": "Trượt lên",
    Flip: "Lật",
    Pop: "Bật nảy",
    "Blur focus": "Lấy nét",
    "Status label": "Nhãn trạng thái",
    Hidden: "Ẩn",
    Particles: "Hiệu ứng hạt",
    "Particle density (%)": "Mật độ hạt (%)",
    None: "Không",
    Starlight: "Ánh sao",
    "Gold dust": "Kim tuyến",
    Snow: "Tuyết",
    Bubbles: "Bong bóng",
    "Slanted rain": "Mưa xiên",
    Petals: "Cánh hoa",
    Fireflies: "Đom đóm",
    Embers: "Tàn lửa",
    "Music notes": "Nốt nhạc",
    Confetti: "Pháo giấy",
    Hearts: "Trái tim",
    "Particles cover the whole playlist frame. Status labels show singing, chatting or the next-song countdown.": "Hạt phủ toàn khung playlist. Nhãn trạng thái hiện đang hát, đang trò chuyện hoặc sắp tới bài tiếp.",
    "Output frame": "Khung đầu ra",
    "Canvas dimensions": "Kích thước khung hình",
    "Frame size": "Kích thước khung",
    "Landscape 1080p": "Khung ngang 1080p",
    "Landscape 720p": "Khung ngang 720p",
    Portrait: "Khung dọc",
    Layout: "Bố cục",
    "Panel structure": "Kiểu sắp xếp khối",
    "Choose what to edit": "Chọn khối để chỉnh",
    "Drag on preview or enter values": "Kéo ở phần xem trước hoặc nhập số",
    "Text style": "Kiểu chữ",
    "Colors and song list": "Màu sắc và danh sách bài",
    "Layout files": "Tệp bố cục",
    "Save or restore a layout": "Lưu hoặc khôi phục bố cục",
    "Layout mode": "Bố cục playlist",
    "Separate blocks": "Tách từng khối",
    "One unified panel": "Gom thành một bảng",
    "Whole playlist": "Bảng playlist",
    "Move and resize the whole panel. Select a section below to edit its text.": "Kéo và đổi kích thước cả bảng. Chọn từng phần bên dưới để chỉnh chữ.",
    "Auto-scroll song list": "Tự cuộn danh sách lên/xuống",
    "Scroll speed (px/s)": "Tốc độ cuộn (px/giây)",
    "Pause at each end (s)": "Dừng ở mỗi đầu (giây)",
    "Auto-scroll shows the whole list. Short lists stay still.": "Khi bật cuộn, toàn bộ danh sách sẽ xuất hiện lần lượt. Danh sách ngắn sẽ đứng yên.",
    "Static list limit": "Số bài khi tắt cuộn",
    Blocks: "Các khối",
    "Now Singing": "Bài đang hát",
    "Song List": "Danh sách bài",
    "Next On": "Bài tiếp theo",
    "Lyric viewport": "Vùng hiển thị lời",
    "Show this block": "Hiện khối này",
    "Position & size": "Vị trí và kích thước",
    Width: "Rộng",
    Height: "Cao",
    Typography: "Kiểu chữ",
    Heading: "Tiêu đề",
    "Text size": "Cỡ chữ",
    Alignment: "Căn chữ",
    Left: "Trái",
    Center: "Giữa",
    Right: "Phải",
    Bold: "Chữ đậm",
    Appearance: "Diện mạo",
    Text: "Chữ",
    Accent: "Màu nhấn",
    Panel: "Nền khối",
    "Panel opacity": "Độ đậm nền",
    "Corner radius": "Bo góc",
    Font: "Font",
    System: "Mặc định",
    Serif: "Có chân",
    Mono: "Đơn cách",
    "List content": "Nội dung danh sách",
    "Whole setlist": "Cả setlist",
    "Upcoming songs": "Bài sắp hát",
    "Sung history": "Các bài đã hát",
    "Visible songs": "Số bài hiển thị",
    "Show numbers": "Hiện số thứ tự",
    "Show progress": "Hiện tiến trình",
    "Hide when idle": "Ẩn khi chưa có bài đang hát",
    "Live preview": "Xem trước",
    "Sample data": "Dữ liệu mẫu",
    "Live data": "Bài đang phát",
    "Both overlays": "Cả hai overlay",
    Checkerboard: "Nền caro",
    Dark: "Nền tối",
    Light: "Nền sáng",
    "Scene guide": "Mẫu bố cục livestream",
    Undo: "Hoàn tác",
    Redo: "Làm lại",
    "Reset layout": "Đặt lại bố cục",
    "Center block": "Đặt giữa khung",
    "Copy OBS link": "Sao chép link OBS",
    "Open output": "Mở đầu ra",
    "Connecting…": "Đang kết nối…",
    "View larger": "Xem lớn",
    "Close preview": "Thu gọn",
    "Keep aspect ratio": "Giữ tỉ lệ rộng/cao",
    "No song is playing. Choose Sample data to arrange the lyrics.": "Chưa có bài đang phát. Chọn Dữ liệu mẫu để canh khung lời trước nhé.",
    "This song has no timed lyrics yet. Add LRC in Karaoke, or choose Sample data.": "Bài này chưa có lời LRC. Thêm lời ở Karaoke, hoặc chọn Dữ liệu mẫu để xem trước.",
    "This lyric block is hidden. Turn on Show this block to preview.": "Khung lời đang được ẩn. Bật Hiện khối này để xem trước nhé.",
    "Drag blocks to move; resize with handles. Arrow keys nudge or resize. Preview background is local; OBS remains transparent.": "Kéo khối để di chuyển, dùng tay nắm để đổi cỡ. Phím mũi tên giúp dịch hoặc đổi cỡ. Nền xem trước chỉ hiện trên trang này; OBS vẫn trong suốt.",
    "Top center": "Giữa trên",
    "Bottom center": "Giữa dưới",
    "Fit frame to lyrics": "Khung ôm sát lời",
    "Fits the longest lines in this song. Manual position or size edits turn this off.": "Khung ôm theo các câu dài nhất trong bài. Chỉnh vị trí hoặc kích thước thủ công sẽ tắt chế độ này.",
    "Text effects use a compact frame. Scene effects and Keep centre free use the full lyric viewport.": "Hiệu ứng chữ dùng khung gọn. Hiệu ứng dựng cảnh và Chừa trống giữa khung dùng vùng lời đầy đủ.",
    "Resize top left": "Kéo góc trên trái",
    "Resize top": "Kéo cạnh trên",
    "Resize top right": "Kéo góc trên phải",
    "Resize right": "Kéo cạnh phải",
    "Resize bottom right": "Kéo góc dưới phải",
    "Resize bottom": "Kéo cạnh dưới",
    "Resize bottom left": "Kéo góc dưới trái",
    "Resize left": "Kéo cạnh trái",
    "Changes saved in this browser.": "Đã lưu chỉnh sửa trong trình duyệt này.",
    "OBS link copied.": "Đã sao chép link OBS.",
    "Select and copy the link.": "Chọn rồi sao chép link nhé.",
    "Export layout": "Xuất bố cục",
    "Import layout": "Nhập bố cục",
    "Layout imported.": "Đã nhập bố cục.",
    "Could not import this layout.": "Chưa nhập được bố cục này.",
    "Playback keeps running when you switch tabs.": "Nhạc vẫn chạy khi bạn chuyển tab.",
    "Use these dimensions for both OBS Browser Sources. Keep this page open while singing.": "Dùng kích thước này cho cả hai nguồn Browser của OBS. Giữ trang mở khi hát.",
    "Lyrics effects and colors are set in Karaoke → OBS output.": "Chọn hiệu ứng và màu lời ở Karaoke → Đầu ra OBS.",
    "Lyrics appearance": "Giao diện lời hát",
    "Settings here are shared with Karaoke → OBS output.": "Chỉnh ở đây cũng cập nhật phần Đầu ra OBS trong Karaoke.",
    "Clear sung history": "Xóa lịch sử đã hát",
    "Clear the sung history for this session?": "Xóa lịch sử bài đã hát của phiên này?",
    "Preview only · no song is started": "Chỉ xem mẫu · không phát bài hát",
    "Storage unavailable. Layout remains in this window.": "Chưa lưu được vào trình duyệt. Bố cục vẫn được giữ trong cửa sổ này."
  }, he = (V) => ManokaraI18n.language === "vi" && X[V] || V, fe = (V) => Math.round(V * 1e3) / 1e3, te = {
    current: "Now Singing",
    list: "Song List",
    next: "Next On",
    lyric: "Lyric viewport",
    group: "Whole playlist"
  };
  function W(V) {
    !d || i.disposed || (d.querySelector("#studioStatus").textContent = he(V));
  }
  function J() {
    l.flush();
  }
  function re() {
    return l.unified();
  }
  function ne() {
    return l.compact();
  }
  function j() {
    return l.displayRect();
  }
  function v() {
    return l.textRect();
  }
  function B() {
    const V = w === "playlist" && S === "lyrics", ue = d.querySelector("#studioLyricControlHost");
    d.querySelector("#studioLyricSettings").hidden = !V;
    for (const {
      node: pe,
      marker: Be
    } of U)
      V ? pe.parentElement !== ue && ue.append(pe) : pe.parentNode !== Be.parentNode && Be.before(pe);
  }
  function _(V) {
    d && (T?.cancel(), w = V === "playlist" ? "playlist" : "karaoke", document.getElementById("grid").hidden = w !== "karaoke", document.getElementById("playlistStudio").hidden = w !== "playlist", window.dispatchEvent(new CustomEvent("manokara:mainviewchange", {
      detail: w
    })), B(), w === "karaoke" ? (D?.open && D.close(), E?.remove(), E = null, x = "") : Ee());
  }
  function b(V) {
    T?.cancel(), l.setTarget(V), window.dispatchEvent(new CustomEvent("manokara:overlaytargetchange", { detail: S }));
  }
  function M() {
    const V = (performance.now() - P) / 1e3 % 30, ue = ["I Really Want to Stay at Your House", "Open Arms", "夜に駆ける", "Một ngày bình yên", "Fly Me to the Moon", "Plastic Love", "Có em", "Pretender", "City of Stars", "Lemon", "Chúng ta của hiện tại", "Stay with Me"];
    return {
      ...k,
      ready: !0,
      title: ue[0],
      effect: k?.effect || "clean",
      lrc: k?.effect === "karaoke-classic" || String(k?.effect || "").startsWith("motion-") ? `[00:00.00]<00:00.00>Người <00:00.65>hỏi <00:01.20>anh <00:01.85>rằng <00:02.70>vì <00:03.35>sao <00:04.05>trời <00:04.85>lại <00:05.65>mưa<00:07.60>
[00:08.00]<00:08.00>Người <00:08.60>hỏi <00:09.20>vì <00:09.80>sao <00:10.40>mình <00:11.00>không <00:11.60>giữ <00:12.20>được <00:12.80>nhau <00:13.40>nữa<00:15.60>
[00:16.00]Một câu hát nối thêm một câu hát
[00:24.00]Cùng hát theo dòng lời của bạn
[00:28.00]` : `[00:00.00]Your song, your stage
[00:05.00]Let the words follow the music
[00:10.00]Một góc nhỏ cho lời hát
[00:15.00]君の歌を聞かせて
[00:20.00]Sing your way
[00:25.00]Your song, your stage`,
      romajiLrc: "",
      time: V,
      sampledAt: Date.now(),
      duration: 30,
      playing: !0,
      paused: !1,
      counting: !1,
      mc: !1,
      playlistTime: V,
      timelineVersion: 1,
      playlist: JSON.stringify({
        now: ue[0],
        next: ue[1],
        status: "playing",
        videoId: "",
        currentIndex: 0,
        nextIndex: 1,
        songs: ue.map((pe, Be) => ({
          title: pe,
          index: Be
        })),
        history: [{
          title: "Last song of the evening",
          index: 4
        }]
      })
    };
  }
  function ee() {
    return F === "sample" ? M() : k || {
      ready: !1
    };
  }
  function me() {
    if (!g) return;
    const V = y.parentElement, ue = V.clientWidth, pe = V.clientHeight;
    if (!ue || !pe) return;
    const Be = Math.min(ue / s.width, pe / s.height);
    y.style.width = s.width * Be + "px", y.style.height = s.height * Be + "px", y.style.aspectRatio = s.width + " / " + s.height, R = o.fit(g, y, s), g.style.setProperty("--studio-handle-scale", String(1 / R)), se();
  }
  function se() {
    for (const V of N) {
      const {
        host: ue,
        stage: pe,
        bounds: Be,
        crop: Ue
      } = V;
      if (!ue.clientWidth || !ue.clientHeight) continue;
      const Ie = (Ue ? Math.max : Math.min)((ue.clientWidth - 16) / Be.w, (ue.clientHeight - 12) / Be.h);
      Object.assign(pe.style, {
        transform: "scale(" + Ie + ")",
        left: (ue.clientWidth - Be.w * Ie) / 2 - Be.x * Ie + "px",
        top: (ue.clientHeight - Be.h * Ie) / 2 - Be.y * Ie + "px"
      });
    }
  }
  function Le() {
    for (const V of o.themes) {
      const ue = d.querySelector('[data-theme-preview="' + V + '"]'), pe = document.createElement("div");
      pe.className = "preset-canvas", ue.append(pe);
      const Be = o.defaults(V), Ue = o.createPlaylist(pe, { particles: !1, transitions: !1 });
      Ue.render(Be, {
        now: "Blue hour",
        next: "Fly Me to the Moon",
        currentIndex: 0,
        nextIndex: 1,
        status: "paused",
        songs: [{
          index: 0,
          title: "Blue hour"
        }, {
          index: 1,
          title: "Fly Me to the Moon"
        }, {
          index: 2,
          title: "夜に駆ける"
        }]
      }), Ue.tick(74, 210);
      for (const Ke of ["list", "next"]) Ue.nodes[Ke].node.hidden = !0;
      const Ie = [Be.playlist.blocks.current], ke = Math.min(...Ie.map((Ke) => Ke.x)), ze = Math.min(...Ie.map((Ke) => Ke.y)), Re = {
        x: ke,
        y: ze,
        w: Math.max(...Ie.map((Ke) => Ke.x + Ke.w)) - ke,
        h: Math.max(...Ie.map((Ke) => Ke.y + Ke.h)) - ze
      };
      V === "card" && (Re.x += 20, Re.y += 20, Re.w -= 40, Re.h = 280), N.push({
        host: ue,
        stage: pe,
        renderer: Ue,
        bounds: Re,
        crop: V === "card"
      });
    }
  }
  function Se() {
    if (D.open) {
      D.close();
      return;
    }
    const V = d.querySelector(".studio-preview-pane");
    D.append(V), D.showModal();
    const ue = V.querySelector('[data-action="expand"]'), pe = ue.querySelector("[data-studio-copy]");
    pe.dataset.studioCopy = "Close preview", pe.textContent = he("Close preview"), ue.setAttribute("aria-expanded", "true"), ue.focus(), me();
  }
  function ce(V) {
    if (V && !E ? (E = document.createElement("iframe"), E.className = "studio-lyric-preview", E.title = he("Lyrics overlay"), E.allow = "autoplay", E.src = "./manokara-lyrics-view.html?preview=1", g.insertBefore(E, g.firstChild)) : !V && E && (E.remove(), E = null, x = ""), E) {
      const ue = o.lyricRect(s, ee());
      o.geometry(E, ue), E.hidden = !ue.visible;
    }
  }
  function xe() {
    if (w !== "playlist") return;
    const V = ee();
    let ue = {};
    try {
      ue = JSON.parse(V.playlist || "{}");
    } catch {
    }
    m.render(s, ue), m.tick(V.playlistTime || 0, V.duration);
    const pe = d.querySelector("#studioEmpty");
    let Be = "";
    S === "lyrics" && (j().visible ? !V.counting && !V.mc && (V.ready === !1 || !V.title ? Be = "No song is playing. Choose Sample data to arrange the lyrics." : V.lrc?.trim() || (Be = "This song has no timed lyrics yet. Add LRC in Karaoke, or choose Sample data.")) : Be = "This lyric block is hidden. Turn on Show this block to preview.");
    const Ue = he(Be);
    if (pe.textContent !== Ue && (pe.textContent = Ue), pe.hidden = !Be, E) {
      const Ie = o.lyricRect(s, V);
      o.geometry(E, Ie), E.hidden = !Ie.visible;
      const ke = g.querySelector('[data-hit="lyric"]');
      if (ke && !T?.active && o.geometry(ke, Ie), S === "lyrics" && !T?.active) {
        for (const [Ke, $e] of [["x", "studioX"], ["y", "studioY"], ["w", "studioW"], ["h", "studioH"]]) {
          const Xe = d.querySelector("#" + $e);
          document.activeElement !== Xe && (Xe.value = fe(Ie[Ke]));
        }
        const Re = Ie.w / Ie.h;
        d.querySelector("#studioAspectRatio").textContent = Math.abs(Re - 16 / 9) < 1e-5 ? "16:9" : Math.abs(Re - 9 / 16) < 1e-5 ? "9:16" : Math.abs(Re - 1) < 1e-5 ? "1:1" : Re.toFixed(2) + ":1";
      }
      const ze = JSON.stringify([V.lrc, V.romajiLrc, V.effect, V.title, V.playing, V.paused, V.time, V.sampledAt, V.centerFree, V.colorTheme, V.themeSeed, V.foreground, V.size, V.font, V.bold]);
      if (ze !== x) {
        x = ze;
        for (const Re of C) Re(V);
      }
    }
  }
  function Ee() {
    if (!d) return;
    const V = s.playlist, ue = j(), pe = v();
    B(), d.querySelectorAll("[data-target]").forEach((Re) => Re.setAttribute("aria-pressed", String(Re.dataset.target === S))), d.querySelector("#studioLayoutSection").hidden = S === "lyrics", d.querySelector("#studioGroupNote").hidden = !re(), d.querySelector("#studioPresets").hidden = S === "lyrics", d.querySelector("#playlistAppearance").hidden = S === "lyrics", d.querySelector("#blockTypography").hidden = S === "lyrics", d.querySelector("#studioCompactSettings").hidden = S !== "lyrics", d.querySelector("#studioAutoFitField").hidden = !ne(), d.querySelector("#studioAutoFitNote").hidden = !ne(), d.querySelector("#studioAutoFit").checked = s.lyricCompact.autoFit;
    const Be = {
      studioX: fe(ue.x),
      studioY: fe(ue.y),
      studioW: fe(ue.w),
      studioH: fe(ue.h),
      studioSize: pe.size || 64,
      studioLabel: pe.label || "",
      studioAlign: pe.align || "left",
      studioFg: V.foreground,
      studioAccent: V.accent,
      studioBg: V.background,
      studioOpacity: V.opacity,
      studioRadius: V.radius,
      studioFont: V.font,
      studioLimit: V.limit,
      studioListMode: V.listMode,
      studioFrame: s.width + "x" + s.height,
      studioLayout: V.layout,
      studioScrollSpeed: V.scrollSpeed,
      studioScrollPause: V.scrollPause,
      studioTransition: V.transition,
      studioStatusLabels: V.statusLabels,
      studioParticles: V.particles,
      studioParticleDensity: V.particleDensity
    };
    for (const [Re, Ke] of Object.entries(Be)) {
      const $e = d.querySelector("#" + Re);
      document.activeElement !== $e && ($e.value = Ke);
    }
    d.querySelector("#studioVisible").checked = pe.visible, d.querySelector("#studioBold").checked = !!pe.bold, d.querySelector("#studioAutoScroll").checked = V.autoScroll, d.querySelector("#studioScrollSettings").hidden = !V.autoScroll, d.querySelector("#studioLimit").disabled = V.autoScroll, d.querySelector("#studioNumbering").checked = V.numbering, d.querySelector("#studioProgress").checked = V.progress, d.querySelector("#studioHideIdle").checked = V.hideIdle, d.querySelector("#studioAspectLock").checked = Z;
    const Ue = ue.w / ue.h;
    d.querySelector("#studioAspectRatio").textContent = Math.abs(Ue - 16 / 9) < 1e-5 ? "16:9" : Math.abs(Ue - 9 / 16) < 1e-5 ? "9:16" : Math.abs(Ue - 1) < 1e-5 ? "1:1" : Ue.toFixed(2) + ":1", d.querySelectorAll("[data-theme-preset]").forEach((Re) => Re.setAttribute("aria-pressed", String(Re.dataset.themePreset === V.theme))), d.querySelector('[data-action="undo"]').disabled = !l.getSnapshot().canUndo, d.querySelector('[data-action="redo"]').disabled = !l.getSnapshot().canRedo, m.root.style.display = S === "lyrics" && !d.querySelector("#studioBoth").checked ? "none" : "", g.querySelectorAll(".studio-hit").forEach((Re) => Re.remove());
    const Ie = S === "lyrics" ? ["lyric"] : re() ? ["group"] : ["current", "list", "next"];
    for (const Re of Ie) {
      const Ke = Re === "lyric" ? ue : Re === "group" ? V.group : V.blocks[Re];
      if (!Ke.visible) continue;
      const $e = document.createElement("div");
      $e.className = "studio-hit", $e.dataset.hit = Re, $e.tabIndex = 0, $e.setAttribute("role", "group"), $e.setAttribute("aria-label", he(te[Re])), $e.dataset.selected = String(Re === "group" || Re === O), o.geometry($e, Ke), $e.style.zIndex = "40";
      const Xe = document.createElement("span");
      if (Xe.className = "studio-hit-label", Xe.textContent = he(te[Re]), $e.append(Xe), Re === "group" || Re === O)
        for (const [On, hn] of Object.entries({
          nw: "top left",
          n: "top",
          ne: "top right",
          e: "right",
          se: "bottom right",
          s: "bottom",
          sw: "bottom left",
          w: "left"
        })) {
          const Yt = document.createElement("button");
          Yt.type = "button", Yt.className = "studio-resize", Yt.dataset.resize = On, Yt.setAttribute("aria-label", he("Resize " + hn)), $e.append(Yt);
        }
      g.append($e);
    }
    const ke = d.querySelector("#studioBoth").checked;
    ce(w === "playlist" && (S === "lyrics" || ke)), d.querySelector("#studioSourceSize").textContent = s.width + " × " + s.height;
    const ze = s.width / s.height;
    d.querySelector("#studioFrameBadge").textContent = s.width + " × " + s.height + " · " + (Math.abs(ze - 16 / 9) < 1e-3 ? "16:9" : Math.abs(ze - 9 / 16) < 1e-3 ? "9:16" : s.width + ":" + s.height), d.querySelector("#studioObsUrl").value = h.url(S === "lyrics" ? "lyrics" : "playlist") || he("Connecting…"), me(), xe(), window.dispatchEvent(new CustomEvent("manokara:studioviewchange", {
      detail: {
        target: S,
        selected: O
      }
    }));
  }
  function be() {
    const V = j(), ue = g.querySelector('[data-hit="' + (re() ? "group" : O) + '"]');
    ue && o.geometry(ue, V), O === "lyric" && E ? o.geometry(E, V) : re() ? m.place(s) : m.nodes[O] && o.geometry(m.nodes[O].node, V);
    for (const [pe, Be] of [["x", "studioX"], ["y", "studioY"], ["w", "studioW"], ["h", "studioH"]]) d.querySelector("#" + Be).value = fe(V[pe]);
  }
  function Ge(V) {
    if (d || i.disposed) return;
    h = V, d = document.getElementById("playlistStudio");
    const ue = document.getElementById("obsLyricSettingsReactRoot");
    if (ue) {
      const Ie = document.createComment("lyric-settings-home");
      ue.after(Ie), U.push({
        node: ue,
        marker: Ie
      });
    }
    g = d.querySelector("#studioCanvas"), y = d.querySelector("#studioPreview"), m = o.createPlaylist(g), Le(), T = Am({
      model: l,
      element: y,
      scale: () => R,
      focus: () => g.querySelector('[data-hit="' + (re() ? "group" : O) + '"]')?.focus({ preventScroll: !0 })
    }), i.own(l.subscribe((Ie, ke) => {
      ({ document: s, target: S, selected: O, aspectLocked: Z } = Ie), ke.kind === "saved" ? W(ke.ok ? "Changes saved in this browser." : "Storage unavailable. Layout remains in this window.") : ke.kind === "preview" ? be() : (Ee(), ke.kind === "document" && h.changed());
    })), D = document.createElement("dialog"), D.className = "studio-large-preview", D.setAttribute("aria-labelledby", "studioPreviewTitle"), d.append(D), i.listen(D, "close", () => {
      const Ie = D.querySelector(".studio-preview-pane");
      if (!Ie) return;
      d.querySelector(".studio-body").append(Ie);
      const ke = Ie.querySelector('[data-action="expand"]'), ze = ke.querySelector("[data-studio-copy]");
      ze.dataset.studioCopy = "View larger", ze.textContent = he("View larger"), ke.setAttribute("aria-expanded", "false"), me(), w === "playlist" && ke.focus({
        preventScroll: !0
      });
    }), window.ManokaraPreview = K = {
      getSnapshot: ee,
      subscribe(Ie) {
        return i.disposed ? () => {
        } : (C.add(Ie), Ie(ee()), () => C.delete(Ie));
      }
    }, i.listen(d, "click", async (Ie) => {
      const ke = Ie.target.closest("button");
      if (!ke) return;
      if (ke.dataset.target) {
        b(ke.dataset.target);
        return;
      }
      if (ke.dataset.select) {
        l.select(ke.dataset.select);
        return;
      }
      if (ke.dataset.themePreset) {
        l.preset(ke.dataset.themePreset);
        return;
      }
      const ze = ke.dataset.action;
      if (ze === "expand") {
        Se();
        return;
      }
      if (["center", "top-center", "bottom-center"].includes(ze) && l.center(ze), ze === "reset" && l.reset(), ze === "undo" && l.undo(), ze === "redo" && l.redo(), ze === "copy") {
        const Re = h.url(S === "lyrics" ? "lyrics" : "playlist");
        if (!Re) return;
        try {
          await navigator.clipboard.writeText(Re), W("OBS link copied.");
        } catch {
          if (!d || i.disposed) return;
          d.querySelector("#studioObsUrl").select(), W("Select and copy the link.");
        }
      }
      if (ze === "open") {
        const Re = h.url(S === "lyrics" ? "lyrics" : "playlist");
        if (Re) {
          const Ke = new URL(Re);
          Ke.searchParams.set("popup", "1"), window.open(Ke.href, "manokara-" + S, "width=1280,height=720");
        }
      }
      if (ze === "history" && confirm(he("Clear the sung history for this session?")) && (h.clearHistory(), xe()), ze === "export") {
        const Re = new Blob([JSON.stringify(s, null, 2)], {
          type: "application/json"
        }), Ke = URL.createObjectURL(Re), $e = document.createElement("a");
        $e.href = Ke, $e.download = "manokara-overlay.json", $e.click();
        const Xe = i.own(() => URL.revokeObjectURL(Ke));
        i.timeout(Xe, 1e3);
      }
      ze === "import" && d.querySelector("#studioImport").click();
    });
    const pe = {
      studioX: "x",
      studioY: "y",
      studioW: "w",
      studioH: "h",
      studioSize: "size",
      studioLabel: "label",
      studioAlign: "align",
      studioVisible: "visible",
      studioBold: "bold"
    }, Be = {
      studioFg: "foreground",
      studioAccent: "accent",
      studioBg: "background",
      studioOpacity: "opacity",
      studioRadius: "radius",
      studioFont: "font",
      studioLimit: "limit",
      studioListMode: "listMode",
      studioNumbering: "numbering",
      studioProgress: "progress",
      studioHideIdle: "hideIdle",
      studioAutoScroll: "autoScroll",
      studioScrollSpeed: "scrollSpeed",
      studioScrollPause: "scrollPause",
      studioTransition: "transition",
      studioStatusLabels: "statusLabels",
      studioParticles: "particles",
      studioParticleDensity: "particleDensity"
    };
    i.listen(d, "change", async (Ie) => {
      const ke = Ie.target;
      if (ke.id === "studioAutoFit") {
        l.setAutoFit(ke.checked);
        return;
      }
      if (ke.id === "studioLayout") {
        l.setLayout(ke.value);
        return;
      }
      if (ke.id === "studioFrame") {
        l.setFrame(ke.value);
        return;
      }
      if (ke.id === "studioData") {
        T.cancel(), F = ke.value, P = performance.now(), x = "", Ee();
        return;
      }
      if (ke.id === "studioBgView") {
        y.dataset.bg = ke.value;
        return;
      }
      if (ke.id === "studioBoth") {
        Ee();
        return;
      }
      if (ke.id === "studioAspectLock") {
        l.setAspectLocked(ke.checked);
        return;
      }
      if (ke.id === "studioImport") {
        try {
          const ze = ke.files?.[0];
          if (!ze) return;
          if (ze.size > 16e3) throw Error();
          const Re = JSON.parse(await ze.text());
          if (i.disposed) return;
          l.importLayout(Re), W("Layout imported.");
        } catch {
          W("Could not import this layout.");
        } finally {
          ke.value = "";
        }
        return;
      }
      if (pe[ke.id] || Be[ke.id]) {
        if (ke.type === "number" && (!ke.value || !ke.checkValidity())) {
          Ee();
          return;
        }
        const ze = ke.type === "checkbox" ? ke.checked : ke.type === "number" ? Number(ke.value) : ke.value;
        pe[ke.id] ? l.setField(pe[ke.id], ze) : l.setAppearance(Be[ke.id], ze), ["studioX", "studioY", "studioW", "studioH"].includes(ke.id) && (ke.value = fe(j()[pe[ke.id]]));
      }
    }), i.listen(y, "pointerdown", T.start), i.listen(y, "pointermove", T.move), i.listen(y, "pointerup", T.end), i.listen(y, "pointercancel", T.end), i.listen(y, "lostpointercapture", T.end), i.listen(y, "keydown", (Ie) => {
      const ke = Ie.target.closest("[data-hit]");
      if (!ke || !["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(Ie.key)) return;
      Ie.preventDefault(), l.select(ke.dataset.hit);
      const ze = Ie.shiftKey ? 10 : 1, Re = {
        ArrowLeft: -ze,
        ArrowRight: ze
      }[Ie.key] || 0, Ke = {
        ArrowUp: -ze,
        ArrowDown: ze
      }[Ie.key] || 0, $e = Ie.target.closest("[data-resize]")?.dataset.resize;
      l.transform(Re, Ke, $e);
      const Xe = g.querySelector('[data-hit="' + (re() ? "group" : O) + '"]');
      ($e ? Xe?.querySelector('[data-resize="' + $e + '"]') : Xe)?.focus({
        preventScroll: !0
      });
    });
    const Ue = new ResizeObserver(me);
    Ue.observe(y.parentElement), i.own(() => Ue.disconnect()), i.listen(window, "pagehide", () => {
      T.cancel(), J();
    }), i.listen(window, "manokara:languagechange", Ee), i.listen(document.getElementById("editLyricLayout"), "click", () => {
      _("playlist"), b("lyrics");
    }), Ee(), i.interval(() => {
      F === "sample" && xe();
    }, 100);
  }
  return {
    init: Ge,
    showMain: _,
    showTarget: b,
    text: he,
    get main() {
      return w;
    },
    get view() {
      return {
        target: S,
        selected: O
      };
    },
    restoreView(V) {
      T?.cancel(), l.restoreView(V);
    },
    get serialized() {
      return l.serialized;
    },
    feed(V) {
      const ue = ne();
      k = V, ue !== ne() && T?.cancel(), d && w === "playlist" && !document.getElementById("playlistStudio")?.hidden && (ue !== ne() ? Ee() : F === "live" && xe());
    },
    refresh: Ee,
    dispose() {
      if (!i.disposed) {
        T?.dispose(), l.dispose(), i.dispose(), C.clear(), window.ManokaraPreview === K && delete window.ManokaraPreview, m?.destroy();
        for (const V of N)
          V.renderer.destroy(), V.stage.remove();
        N.length = 0, E?.remove(), E = null, D?.open && D.close(), D?.remove(), d = null;
      }
    }
  };
})();
window.ManokaraStudio = Bm;
var Ao = Td();
function zm(i = () => performance.now()) {
  let o = 0, l = null, s = 0, h = null, d = 0, g = 1;
  const y = () => o + (l == null ? 0 : Math.max(0, i() - l) / 1e3), m = () => Math.max(0, s - (h == null ? 0 : Math.max(0, i() - h) / 1e3));
  return {
    reset() {
      o = 0, l = null, s = 0, h = null, d++, g++;
    },
    start(E = 0) {
      o = Number(E) || 0, l = i();
    },
    pause() {
      o = y(), l = null, s = m(), h = null;
    },
    resume({ fallback: E = !0, countdown: R = !1 } = {}) {
      E && l == null && (l = i()), R && h == null && (h = i());
    },
    countdown(E) {
      s = Math.max(0, Number(E) || 0), h = i();
    },
    finishCountdown() {
      s = 0, h = null;
    },
    elapsed: y,
    remaining: m,
    seek() {
      d++, g++;
    },
    lyricsChanged() {
      g++;
    },
    get running() {
      return l != null;
    },
    get audioVersion() {
      return d;
    },
    get timelineVersion() {
      return g;
    }
  };
}
function Dm(i, { delay: o = 0, rate: l = 1 } = {}) {
  return Math.max(0, (Number(i) || 0) - Math.max(0, Number(o) || 0) * Math.max(0.01, Number(l) || 1));
}
function Fm(i, o, l = 0.8) {
  if (!i) return !1;
  const s = i.playing ? Math.max(0, o.now - i.now) / 1e3 * i.rate : 0;
  return Math.abs(o.position - i.position - s) > l;
}
function jm({
  youtube: i,
  mediaAdapter: o,
  pitchFactory: l,
  captureFactory: s,
  lookup: h,
  youtubeId: d,
  origin: g,
  options: y = () => ({}),
  output: m = {},
  callbacks: E = {},
  platform: R = globalThis,
  now: S = () => performance.now()
}) {
  const O = Hr(R, S), F = zm(S);
  let w = Hr(R, S), k = null, T = "", C = !1, N = null, U = null, P = null, x = null, D = 0, K = null, Z = !1, X = 0, he = !1, fe = null, te = !1, W = 0, J = "Play a song to change its key.", re = "", ne = !1, j = 0, v = null, B = !1, _ = !1, b = !1, M = null, ee = null;
  const me = /* @__PURE__ */ new Set(), se = (ae) => m.text?.(ae) ?? ae, Le = (ae) => m.format?.(ae) ?? String(ae), Se = (ae) => {
    !O.disposed && !O.suspended && m.message?.(ae);
  }, ce = (ae) => !O.disposed && ae === X, xe = (ae, Ce) => ce(ae) && Ce === W && !O.suspended, Ee = l.create((ae) => {
    O.disposed || (k && !k.mc && (k.pitch = 0, E.persist?.(k), E.render?.()), J = ae, pe("error"));
  }), be = s({
    getState: () => ({
      key: k && !k.mc ? Ta(k.pitch) : 0,
      title: k?.title || "",
      language: y().language || "en",
      enabled: !!k && !k.mc && !C && (T === "yt" ? Z : T === "media" ? !!x : !!d(k.url)),
      sequence: X,
      version: F.audioVersion
    }),
    onStatus(ae) {
      O.disposed || (ae.active && Ee.element && Ee.set(0).catch(() => {
      }), (ne !== ae.active || Math.abs(j - ae.delay) > 5e-3) && F.lyricsChanged(), ne = ae.active, j = ae.delay, J = ae.active ? k?.pitch ? "Key applied. Saved for this song." : "Original key." : ae.message || "Tab Audio stopped. The player is using its original sound.", pe(ae.error ? "error" : ""), ae.message && Se(J));
    }
  });
  function Ge() {
    if (!B || O.disposed || O.suspended) return;
    const ae = ue();
    E.changed?.(ae);
    for (const Ce of me) Ce(ae);
  }
  function V() {
    try {
      return T === "yt" ? Number(K?.getPlaybackRate?.()) || 1 : T === "media" && x?.playbackRate || 1;
    } catch {
      return 1;
    }
  }
  function ue() {
    return Object.freeze({
      mode: T,
      counting: C,
      paused: he,
      duration: P,
      ready: Z,
      lookupPending: !!fe,
      pitchBusy: te,
      pitchMessage: J,
      pitchStatusState: re,
      countdownRemaining: C ? F.remaining() : 0,
      position: Mt(),
      audiblePosition: $t(),
      playing: Ke(),
      sequence: X,
      timelineVersion: F.timelineVersion,
      audioVersion: F.audioVersion,
      captureActive: be.active,
      captureBusy: be.busy,
      captureDelay: be.delay,
      started: B,
      disposed: O.disposed,
      suspended: O.suspended,
      timers: w.timerCount,
      activeTimers: w.activeTimerCount,
      listeners: w.cleanupCount
    });
  }
  function pe(ae = null) {
    ae !== null && (re = ae), Ge(), be.sync();
  }
  function Be() {
    Ge(), be.sync();
  }
  function Ue(ae) {
    C && he !== ae && (ae ? F.pause() : F.resume({
      fallback: !1,
      countdown: !0
    })), he = ae, Be();
  }
  function Ie() {
    m.countdown?.({
      visible: !!C && !!k,
      title: k?.title || "",
      remaining: C ? F.remaining() : 0
    });
  }
  function ke(ae) {
    !O.disposed && !O.suspended && m.time?.(ae);
  }
  function ze() {
    _ || O.disposed || O.suspended || (_ = !0, E.advance?.());
  }
  function Re() {
    X++, F.reset(), w.dispose(), w = Hr(R, S), be.silence(), v = null, Ee.detach(), W++, te = !1, fe?.abort(), fe = null, i.destroy(K), K = null, Z = !1, o.release(x), x = null, D = 0, k = null, T = "", C = !1, N = null, M = ee = null, U = null, P = null, he = !1, _ = !1, o.clear(), m.time?.("00:00 / 00:00"), m.stage?.({
      youtubeUrl: "",
      stageMode: "empty",
      stageTitle: "",
      stageNote: "",
      stageUrl: "",
      countdownVisible: !1,
      countdownTitle: "",
      countdownValue: ""
    });
  }
  function Ke() {
    if (!k || k.mc || C || he) return !1;
    if (T === "media") return !!x && !x.paused && !x.ended && x.readyState >= 2;
    if (T === "yt")
      try {
        return Z && K.getPlayerState() === 1;
      } catch {
        return !1;
      }
    return F.running;
  }
  async function $e() {
    const ae = x, Ce = X;
    if (!(!ae || te || O.suspended))
      try {
        Ee.element === ae && await Ee.resume(), ce(Ce) && x === ae && !O.suspended && await ae.play();
      } catch (ge) {
        ce(Ce) && x === ae && !O.suspended && (Ue(!0), ge.name === "NotAllowedError" ? Se("Playback was blocked. Press Play to start the media.") : ge.name !== "AbortError" && hn("Server video stream could not play. Try again.", Ce));
      }
  }
  function Xe(ae) {
    if (!(!ce(ae) || !C)) {
      if (C = !1, Ue(!1), N?.(), N = null, F.finishCountdown(), Ie(), U) {
        const Ce = U;
        U = null, On(Ce[0], Ce[1]);
        return;
      }
      x ? $e() : T === "yt" && K && Z && K.playVideo();
    }
  }
  function On(ae, Ce) {
    if (T = "clk", C) {
      U = [ae, Ce];
      return;
    }
    m.stage({
      stageMode: "media"
    }), i.fallback(ae, Ce), F.start(), (he || O.suspended) && F.pause(), Se("YouTube API could not load: Pause is unavailable and lyric timing is approximate.");
  }
  function hn(ae, Ce) {
    ce(Ce) && (Se(ae + " Open it on YouTube to check."), Yt(Ce));
  }
  function Yt(ae) {
    !y().skip || M || !ce(ae) || (M = w.timeout(() => {
      M = null, ce(ae) && ze();
    }, 1500));
  }
  async function fr(ae, Ce, ge) {
    if (!ce(ge) || fe) return;
    const Je = new AbortController(), vt = w.timeout(() => Je.abort(new Error("Media lookup timed out.")), 55e3);
    fe = Je;
    let at = null;
    pe(), Se("Embedded playback is unavailable. Trying server playback…");
    try {
      if (!ce(ge)) return;
      const et = await h(ae, AbortSignal.any([Je.signal, w.signal]));
      if (!ce(ge)) return;
      E.title?.(Ce, et.title);
      const qe = new URL(et.url, g);
      if (qe.origin !== g || qe.pathname !== "/__youtube/media") throw Error("Invalid video stream.");
      qe.searchParams.set("start", String(Ce.s || 0));
      const ct = o.create(qe.href, {
        volume: y().volume
      });
      if (Ce.mediaDuration = Math.max(0, et.duration - (Ce.s || 0)), P = Ce.e != null ? Ce.e - (Ce.s || 0) : Ce.mediaDuration, D = 0, K) {
        try {
          K.destroy();
        } catch {
        }
        K = null;
      }
      if (Z = !1, m.stage({
        stageMode: "media"
      }), o.mount(ct), x = ct, T = "media", w.listen(ct, "play", () => {
        ce(ge) && Ue(!1);
      }), w.listen(ct, "pause", () => {
        ce(ge) && !C && Ue(!0);
      }), w.listen(ct, "seeked", () => {
        ce(ge) && (F.seek(), Ee.flush(), Be());
      }), w.listen(ct, "ended", () => {
        ce(ge) && (Mt() + 3 < Ce.mediaDuration && (Ce.e == null || Mt() + 3 < P) ? hn("Server video stream was interrupted.", ge) : Vr(ge));
      }), w.listen(ct, "error", () => hn("Server video stream could not play. Try again.", ge)), Ce.pitch && !be.active && !O.suspended && (at = ++W, te = !0, pe(), await Ee.attach(ct, Ce.pitch, () => xe(ge, at) && x === ct && !be.active), !xe(ge, at)) || !ce(ge)) return;
      be.active && Ee.element === ct && await Ee.set(0), te = !1, ct.controls = !0, J = Ce.pitch ? "Key applied. Saved for this song." : "Original key.", be.sync(), pe(""), F.lyricsChanged(), Ie(), Se("Playing video through the server."), !C && !he && $e();
    } catch (et) {
      ce(ge) && !w.signal.aborted && (at === null || xe(ge, at)) && hn(et.message, ge);
    } finally {
      vt(), fe === Je && (fe = null), ce(ge) && (at === null || at === W) && (te = !1, pe(re));
    }
  }
  function Vr(ae) {
    ee?.(), ee = w.timeout(() => {
      ee = null, ce(ae) && x?.ended && ze();
    }, Math.ceil((be.active ? be.delay : Ee.delay) * 1e3));
  }
  async function In(ae, Ce, ge) {
    if (!ce(ge) || O.suspended) return;
    const Je = ++W;
    if (!Ce.pitch || be.active) {
      be.sync(), !C && !he && $e();
      return;
    }
    te = !0, ae.controls = !1, J = "Preparing key-shifted audio…", pe();
    try {
      if (await Ee.attach(ae, Ce.pitch, () => xe(ge, Je) && x === ae && !be.active), !xe(ge, Je)) return;
      be.active && Ee.element === ae && await Ee.set(0), J = "Key applied. Saved for this song.", pe("");
    } catch (vt) {
      if (!xe(ge, Je)) return;
      Ce.pitch = 0, E.persist?.(k), J = vt.message, Se(J), pe("error");
    } finally {
      xe(ge, Je) && (ae.controls = !0, te = !1, pe(re), !C && !he && $e());
    }
  }
  function An() {
    O.disposed || O.suspended || (Ee.element && Ee.set(0), be.open());
  }
  async function wi(ae) {
    const Ce = k, ge = X;
    if (!Ce || Ce.mc || te || fe || O.suspended || O.disposed) return;
    const Je = Ta(ae);
    if (Je === Ta(Ce.pitch)) return;
    const vt = Ta(Ce.pitch);
    if (Ce.pitch = Je, E.persist?.(k), E.render?.(), E.keyChanged?.(Je), be.active) {
      be.sync(), J = Je ? "Key applied. Saved for this song." : "Original key.", pe("");
      return;
    }
    if (T === "yt" || T === "clk" && d(Ce.url)) {
      if (!Je) {
        J = "Original key.", pe("");
        return;
      }
      An();
      return;
    }
    if (!x) {
      Ce.pitch = vt, E.persist?.(k), J = "This source cannot change key. Use YouTube or a media link.", pe("error");
      return;
    }
    te = !0;
    const at = ++W;
    J = "Preparing key-shifted audio…", pe();
    try {
      if (Ee.element !== x ? Je && await Ee.attach(x, Je, () => xe(ge, at) && k === Ce && !be.active) : await Ee.set(Je), !xe(ge, at)) return;
      be.active && Ee.element && await Ee.set(0), F.lyricsChanged(), J = Je ? "Key applied. Saved for this song." : "Original key.", pe("");
    } catch (et) {
      if (!xe(ge, at)) return;
      Ce.pitch = Ee.key, E.persist?.(k), J = et.message, pe("error"), Se(J);
    } finally {
      xe(ge, at) && (te = !1, E.render?.(), pe(re));
    }
  }
  function mr(ae, Ce, ge) {
    m.stage({
      stageMode: "media"
    });
    const Je = i.mount();
    i.ready(w.signal).then((vt) => {
      if (!ce(ge)) return;
      if (!vt) {
        On(ae, Ce);
        return;
      }
      const at = {
        origin: g,
        autoplay: C || he ? 0 : 1,
        start: Math.floor(Ce.s || 0),
        playsinline: 1,
        rel: 0
      };
      Ce.e != null && (at.end = Math.ceil(Ce.e)), K = i.create(Je, {
        videoId: ae,
        playerVars: at,
        events: {
          onReady: (et) => {
            if (!ce(ge)) return;
            Z = !0;
            const qe = et.target.getDuration();
            qe > 0 && (Ce.mediaDuration = Math.max(0, qe - (Ce.s || 0)), P = Ce.e != null ? Ce.e - (Ce.s || 0) : Ce.mediaDuration), be.sync(), J = Ce.pitch ? be.active ? "Key applied. Saved for this song." : "Start Tab Audio to apply the saved key. The player is using its original sound." : "Original key.", pe(""), et.target.setVolume(y().volume), !C && !he && !O.suspended && et.target.playVideo();
          },
          onStateChange: (et) => {
            if (!(!ce(ge) || C)) {
              if (O.suspended) {
                et.data === 1 && et.target?.pauseVideo();
                return;
              }
              et.data === 0 ? be.active ? (ee?.(), ee = w.timeout(() => {
                ee = null, ce(ge) && K?.getPlayerState() === 0 && ze();
              }, Math.ceil(be.delay * 1e3))) : ze() : et.data === 1 ? (E.claim?.(), Ue(!1)) : et.data === 2 && Ue(!0);
            }
          },
          onError: (et) => {
            if (!ce(ge)) return;
            const qe = Number(et?.data);
            if ([5, 101, 150].includes(qe)) {
              fr(ae, Ce, ge);
              return;
            }
            const ct = {
              2: "Invalid video ID or URL.",
              100: "Video is unavailable, private, or has been removed.",
              153: "YouTube did not receive a referrer/client identity. Open Manokara from localhost or HTTPS, not file://."
            }[qe] || "YouTube could not play this video.";
            hn(`YouTube error ${qe || "unknown"}: ${ct}`, ge);
          }
        }
      });
    }).catch(() => {
      ce(ge) && On(ae, Ce);
    });
  }
  function Mt() {
    const ae = k;
    if (!ae || C) return 0;
    if (T === "media") return x ? x.currentTime - D : 0;
    if (T === "yt") {
      if (!K || !Z) return 0;
      try {
        return K.getCurrentTime() - (ae.s || 0);
      } catch {
        return 0;
      }
    }
    return F.elapsed();
  }
  function $t() {
    return Dm(Mt(), {
      rate: V(),
      delay: be.active ? be.delay : T === "media" ? Ee.delay : 0
    });
  }
  function _t() {
    if (!(!k || O.disposed || O.suspended)) {
      if (E.claim?.(), C) {
        Ue(!he);
        return;
      }
      if (T === "media")
        x && (x.paused ? $e() : x.pause());
      else if (T === "yt") {
        if (!Z) return;
        const ae = K.getPlayerState();
        ae === 1 || ae === 3 ? K.pauseVideo() : K.playVideo();
      } else T === "clk" ? F.running ? (F.pause(), Ue(!0)) : (F.resume(), Ue(!1)) : Se("Pause is not available for this link.");
    }
  }
  function qn(ae, {
    countdown: Ce = 0
  } = {}) {
    if (O.disposed || O.suspended || !ae) return !1;
    Bn(), Re(), k = ae, J = ae?.pitch ? "Preparing key-shifted audio…" : "Original key.", pe("");
    const ge = ae, Je = X, vt = ge.mc ? null : d(ge.url), at = !ge.mc && !vt && /\.(mp4|mp3|wav|ogg|m4a|aac|flac)(\?|$)/i.test(ge.url), et = vt || at ? Math.max(0, Math.min(30, Math.floor(Number(Ce) || 0))) : 0;
    if (et > 0 && (C = !0, F.countdown(et)), P = ge.mc ? ge.dur : ge.e != null ? ge.e - (ge.s || 0) : null, ge.mc)
      T = "clk", F.start(), m.stage?.({
        stageMode: "mc",
        stageTitle: se("MC break"),
        stageNote: ge.memo || se("Take a moment between songs.")
      });
    else if (vt)
      T = "yt", m.stage?.({
        stageMode: "media",
        youtubeUrl: "https://www.youtube.com/watch?v=" + vt + "&t=" + Math.floor(ge.s || 0)
      }), mr(vt, ge, Je);
    else if (at) {
      T = "media", D = ge.s || 0, m.stage?.({
        stageMode: "media"
      });
      const qe = o.create(ge.url, {
        volume: y().volume,
        crossOrigin: !!ge.pitch && !be.active && new URL(ge.url).origin !== g
      });
      x = qe, w.listen(qe, "loadedmetadata", () => {
        ge.mediaDuration = Number.isFinite(qe.duration) ? Math.max(0, qe.duration - (ge.s || 0)) : void 0, qe.currentTime = ge.s || 0, P == null && ge.mediaDuration != null && (P = ge.mediaDuration);
      }), w.listen(qe, "seeked", () => {
        F.seek(), Ee.flush(), Be();
      }), w.listen(qe, "ended", () => Vr(Je)), w.listen(qe, "play", () => {
        Ee.element === qe && Ee.resume().catch(() => {
        }), Ue(!1);
      }), w.listen(qe, "pause", () => {
        C || Ue(!0);
      }), w.listen(qe, "error", () => {
        if (ge.pitch && qe.crossOrigin === "anonymous" && (ge.pitch = 0, E.persist?.(ge), E.replay?.(ge))) {
          Se("This media link did not allow pitch processing. Playing the original key.");
          return;
        }
        Se("Could not load this media."), Yt(Je);
      }), o.mount(qe), In(qe, ge, Je);
    } else
      T = "clk", F.start(), m.stage?.({
        stageMode: "external",
        stageTitle: se("Open this link to play."),
        stageNote: se("This media opens in a new tab. Your lyric clock is running here."),
        stageUrl: ge.url,
        stageLinkLabel: se("Open media")
      });
    return C && (Ie(), ke(se("Starting in ") + et + " s"), N = w.interval(() => {
      if (F.remaining() <= 0) {
        Xe(Je);
        return;
      }
      Ie(), ke(se("Starting in ") + Math.ceil(F.remaining()) + " s");
    }, 100)), w.interval(() => {
      if (T === "yt" && Z) {
        const qe = {
          now: S(),
          position: Mt(),
          playing: Ke(),
          rate: V()
        };
        if (Fm(v, qe) && F.seek(), v = qe, P == null) {
          let ct = 0;
          try {
            ct = K.getDuration();
          } catch {
          }
          ct > 0 && (ge.mediaDuration = Math.max(0, ct - (ge.s || 0)), P = ge.e != null ? ge.e - (ge.s || 0) : ge.mediaDuration);
        }
      }
      if (Be(), !C) {
        if (P != null && !he && $t() >= P) {
          ze();
          return;
        }
        ke(Le(Mt()) + " / " + (P != null ? Le(P) : "--:--"));
      }
    }, 250), Ge(), !0;
  }
  function Bn() {
    B || O.disposed || (B = !0, Ge());
  }
  function pr() {
    O.disposed || (Re(), J = "Play a song to change its key.", pe(""));
  }
  function Ut() {
    if (!(O.disposed || O.suspended)) {
      b = !!k && !he, (C || T === "clk") && F.pause(), he = !!k, v = null, W++, te = !1, w.suspend(), O.suspend(), be.suspend?.(), Ee.suspend?.();
      try {
        x?.pause(), Z && K?.pauseVideo();
      } catch {
      }
    }
  }
  function Sn() {
    O.disposed || !O.suspended || (O.resume(), w.resume(), be.resume?.(), b && k && (C || (he = !1), C ? Ue(!1) : T === "clk" ? (F.resume(), Ue(!1)) : T === "media" && x ? (x.readyState >= 1 && x.currentTime < D && (x.currentTime = D), P == null && Number.isFinite(x.duration) && (k.mediaDuration = Math.max(0, x.duration - D), P = k.mediaDuration), he = !1, In(x, k, X)) : T === "yt" && Z && K.playVideo()), b = !1, Ge());
  }
  function zn({
    preserveCapture: ae = !1
  } = {}) {
    O.disposed || (Re(), w.dispose(), O.dispose(), B = !1, be.dispose({
      preserveCapture: ae
    }), Ee.dispose?.(), me.clear());
  }
  return {
    start: Bn,
    load: qn,
    stop: pr,
    suspend: Ut,
    resume: Sn,
    dispose: zn,
    changeKey: wi,
    startTabAudio: An,
    play() {
      !k || O.disposed || O.suspended || (C ? Xe(X) : he && _t());
    },
    togglePause: _t,
    stopTabAudio: () => be.stop(),
    setVolume(ae) {
      O.disposed || (x && (x.volume = Math.max(0, Math.min(100, Number(ae) || 0)) / 100), K && Z && K.setVolume(ae), Ge());
    },
    refreshSongTiming() {
      k && (P = k.mc ? k.dur : k.e != null ? k.e - (k.s || 0) : k.mediaDuration ?? null, F.lyricsChanged(), Ge());
    },
    invalidateLyrics() {
      O.disposed || F.lyricsChanged();
    },
    elapsed: Mt,
    audibleElapsed: $t,
    mediaPlaying: Ke,
    getSnapshot: ue,
    subscribe(ae) {
      return O.disposed ? () => {
      } : (me.add(ae), ae(ue()), () => me.delete(ae));
    },
    get state() {
      return ue();
    },
    get appliedKey() {
      return Ee.key;
    }
  };
}
const Ms = /* @__PURE__ */ new WeakMap();
function _m({ window: i = globalThis.window, document: o = i.document, root: l }) {
  function s(d) {
    if (d?.aborted) return Promise.resolve(!1);
    if (i.YT?.Player) return Promise.resolve(!0);
    let g = Ms.get(i);
    if (!g) {
      const y = i.onYouTubeIframeAPIReady, m = /* @__PURE__ */ new Set();
      let E, R = !1, S, O = !1;
      const F = (T) => {
        if (!O) {
          O = !0, g.result = T, i.clearTimeout(S), i.onYouTubeIframeAPIReady === w && (i.onYouTubeIframeAPIReady = y), !T && R && E?.remove(), E?.removeEventListener("error", k), Ms.delete(i);
          for (const C of [...m]) C(T);
          m.clear();
        }
      }, w = () => {
        try {
          y?.();
        } finally {
          F(!!i.YT?.Player);
        }
      }, k = () => F(!1);
      g = { listeners: m, finish: F }, Ms.set(i, g), i.onYouTubeIframeAPIReady = w, E = o.getElementById("ytapi"), E || (R = !0, E = o.createElement("script"), E.id = "ytapi", E.src = "https://www.youtube.com/iframe_api"), E.addEventListener("error", k, { once: !0 }), S = i.setTimeout(() => F(!1), 8e3), R && o.head.append(E);
    }
    return g.result !== void 0 ? Promise.resolve(g.result) : new Promise((y) => {
      let m = !1;
      const E = (S) => {
        m || (m = !0, d?.removeEventListener("abort", R), g.listeners.delete(E), y(S));
      }, R = () => {
        E(!1), g.listeners.size || g.finish(!1);
      };
      g.listeners.add(E), d?.addEventListener("abort", R, { once: !0 }), d?.aborted && R();
    });
  }
  function h() {
    const d = o.createElement("div");
    return d.id = "ytp", l().replaceChildren(d), d;
  }
  return {
    ready: s,
    mount: h,
    create: (d, g) => new i.YT.Player(d, { width: "100%", height: "100%", ...g }),
    destroy(d) {
      try {
        d?.destroy();
      } catch {
      }
    },
    fallback(d, g) {
      const y = o.createElement("iframe");
      y.referrerPolicy = "strict-origin-when-cross-origin", y.allow = "autoplay; encrypted-media; picture-in-picture", y.allowFullscreen = !0;
      const m = new URL("https://www.youtube.com/embed/" + d);
      m.searchParams.set("autoplay", "1"), m.searchParams.set("start", String(Math.floor(g.s || 0))), g.e != null && m.searchParams.set("end", String(Math.ceil(g.e))), y.src = m.href, l().replaceChildren(y);
    }
  };
}
function Um({ document: i = globalThis.document, root: o }) {
  return {
    create(l, { volume: s = 100, crossOrigin: h = !1 } = {}) {
      const d = i.createElement("video");
      return h && (d.crossOrigin = "anonymous"), d.src = l, d.controls = !0, d.playsInline = !0, d.autoplay = !1, d.volume = Math.max(0, Math.min(100, Number(s) || 0)) / 100, d;
    },
    mount: (l) => o().replaceChildren(l),
    clear: () => o().replaceChildren(),
    release(l) {
      if (l)
        try {
          l.pause(), l.removeAttribute("src"), l.load();
        } catch {
        }
    }
  };
}
const Bo = /* @__PURE__ */ new Set();
let Ns = null, yd = 0;
const $i = {
  get active() {
    return Bo.size > 0;
  },
  getSnapshot() {
    return Ns ? { ...Ns, stateAgeMs: Math.max(0, performance.now() - yd) } : { ready: !1 };
  },
  subscribe(i) {
    return Bo.add(i), i($i.getSnapshot()), () => Bo.delete(i);
  },
  feed(i) {
    Ns = i, yd = performance.now();
    for (const o of Bo) o($i.getSnapshot());
  }
};
globalThis.ManokaraStagePreview = {
  getSnapshot: () => $i.getSnapshot(),
  subscribe: (i) => $i.subscribe(i)
};
function Km({ getState: i, onStatus: o }) {
  let l;
  try {
    l = sessionStorage.getItem("manokaraTabAudioChannel"), (performance.getEntriesByType("navigation")[0]?.type !== "reload" || !/^[a-f0-9-]{36}$/.test(l || "")) && (l = crypto.randomUUID(), sessionStorage.setItem("manokaraTabAudioChannel", l));
  } catch {
    l = crypto.randomUUID();
  }
  let s = null, h = !1, d = !1, g = 0, y = "", m = !1, E = !1;
  const R = () => isSecureContext && !!navigator.mediaDevices?.setCaptureHandleConfig;
  function S() {
    if (!R()) return !1;
    try {
      return navigator.mediaDevices.setCaptureHandleConfig({ handle: l, exposeOrigin: !0, permittedOrigins: [location.origin] }), !0;
    } catch {
      return !1;
    }
  }
  S();
  function O(K = "", Z = !1) {
    o({ active: h, busy: d, delay: g, message: K, error: Z, open: !!s && !s.closed });
  }
  function F(K, Z) {
    !s || s.closed || s.postMessage({ type: K, channel: l, state: Z }, location.origin);
  }
  function w(K = !1) {
    if (m || E || !s || s.closed) return;
    const Z = i(), X = JSON.stringify(Z);
    (K || y !== X) && (y = X, F("manokara:tab-audio-state", Z));
  }
  function k() {
    if (E || m) return !1;
    if (!S())
      return O("Tab Audio needs an updated Chrome or Edge on HTTPS / localhost.", !0), !1;
    if (!s || s.closed) {
      const K = new URL("./manokara-tab-audio.html", location.href);
      K.hash = new URLSearchParams({ channel: l, lang: i().language }).toString(), s = window.open(K.href, "manokara-tab-audio-" + l, "popup,width=480,height=640"), y = "";
    } else s.focus();
    return s ? (O(h ? "" : "Choose the Manokara tab and share tab audio in the audio window."), w(!0), !0) : (O("Popup blocked. Please allow popups.", !0), !1);
  }
  function T(K) {
    if (m || K.origin !== location.origin || K.data?.channel !== l) return;
    const Z = K.data;
    if (!s && Z.type === "manokara:tab-audio-hello")
      try {
        if (K.source?.opener !== window || K.source.location.pathname !== "/manokara-tab-audio.html") return;
        s = K.source, y = "";
      } catch {
        return;
      }
    if (K.source === s) {
      if (Z.type === "manokara:tab-audio-hello") {
        w(!0);
        return;
      }
      Z.type === "manokara:tab-audio-status" && (h = Z.active === !0, d = Z.busy === !0, g = h ? Math.max(0, Math.min(3, Number(Z.delay) || 0)) : 0, O(typeof Z.message == "string" ? Z.message.slice(0, 240) : "", Z.error === !0));
    }
  }
  window.addEventListener("message", T);
  const C = () => {
    s?.closed && (s = null, y = "", h = d = !1, g = 0, O("Tab Audio stopped. The player is using its original sound."));
  };
  let N = setInterval(C, 1e3);
  function U() {
    m || (F("manokara:tab-audio-suspend"), m = !0, clearInterval(N), N = null, window.removeEventListener("message", T));
  }
  function P({ preserveCapture: K = !1 } = {}) {
    if (!E) {
      if (!K) {
        F("manokara:tab-audio-stop");
        try {
          s?.close();
        } catch {
        }
      }
      U(), E = !0, h = d = !1, g = 0, window.removeEventListener("pagehide", U), window.removeEventListener("pageshow", D);
    }
  }
  function x() {
    E || !m || (m = !1, y = "", S(), window.addEventListener("message", T), N == null && (N = setInterval(C, 1e3)), w(!0));
  }
  function D(K) {
    K.persisted && x();
  }
  return window.addEventListener("pagehide", U), window.addEventListener("pageshow", D), {
    open: k,
    sync: w,
    dispose: P,
    suspend: U,
    resume: x,
    stop() {
      F("manokara:tab-audio-stop");
    },
    silence() {
      F("manokara:tab-audio-state", { ...i(), key: 0, enabled: !1 }), y = "";
    },
    get active() {
      return h;
    },
    get busy() {
      return d;
    },
    get delay() {
      return g;
    }
  };
}
const vd = /* @__PURE__ */ new Set([
  "writerId",
  "time",
  "playlistTime",
  "sampledAt",
  "playing",
  "paused",
  "counting",
  "countdownRemaining",
  "uploadDelayMs",
  "audioPower",
  "audioBass",
  "audioLowMid",
  "audioMid",
  "audioVocal",
  "audioTreble"
]);
function Hm(i, o) {
  const l = Object.keys(i);
  return !!o && l.length === Object.keys(o).length && l.every((h) => Object.hasOwn(o, h) && (vd.has(h) || Object.is(i[h], o[h]))) ? { partial: !0, packet: Object.fromEntries(l.filter((h) => h === "writerId" || vd.has(h) && !Object.is(i[h], o[h])).map((h) => [h, i[h]])) } : { partial: !1, packet: i };
}
function Vm() {
  if (window.ManokaraController?.active) return window.ManokaraController;
  const i = ManokaraI18n.text, o = ManokaraI18n.markup, l = (f) => document.querySelector(f), s = Hr(), {
    draft: h,
    controls: d
  } = q;
  function g(f) {
    window.ManokaraStudio?.showMain("karaoke"), f === "song" && !l("#songEditorDialog").open && l("#songEditorDialog").showModal(), f !== "song" && l("#songEditorDialog").open && l("#songEditorDialog").close();
  }
  function y() {
    w >= 0 && !confirm(i("Discard the current song edits and start a new song?")) || (w >= 0 && Wt(), g("song"), l("#panel-song").scrollTop = 0, l("#url").focus());
  }
  s.listen(l("#songEditorDialog"), "click", (f) => {
    f.target === l("#songEditorDialog") && l("#songEditorDialog").close();
  }), s.listen(l("#libraryDialog"), "click", (f) => {
    f.target === l("#libraryDialog") && l("#libraryDialog").close();
  }), s.listen(l("#songEditorDialog"), "close", () => s.frame(() => {
    const f = document.activeElement;
    !window.ManokaraTour?.active && (f === document.body || l("#songEditorDialog").contains(f)) && l("#openSongEditor")?.focus({
      preventScroll: !0
    });
  }));
  const m = (f) => (f = Math.max(0, Math.round(f)), String(Math.floor(f / 60)).padStart(2, "0") + ":" + String(f % 60).padStart(2, "0")), E = ManokaraCore.timeValue;
  let R = [], S = null, O = 0, F = -1, w = -1, k = [], T = "", C = {}, N = La.map((f) => ({ ...f })), U;
  const P = jm({
    youtube: _m({
      root: () => l("#stageMediaRoot")
    }),
    mediaAdapter: Um({
      root: () => l("#stageMediaRoot")
    }),
    pitchFactory: ManokaraPitch,
    captureFactory: Km,
    origin: location.origin,
    youtubeId: (f) => ae(f),
    options: () => ({
      volume: Number(d.get("vol") ?? 100),
      skip: d.get("skip"),
      language: ManokaraI18n.language
    }),
    async lookup(f, I) {
      if (await $t, I.aborted) throw new DOMException("Cancelled", "AbortError");
      return ManokaraPitch.lookup(ManokaraSession.api, _t("/__youtube"), f, {
        signal: I
      });
    },
    output: {
      text: i,
      format: m,
      message: (f) => j(f),
      stage: (f) => {
        s.disposed || q.ui.updatePlayerPanelState(f);
      },
      time: (f) => fe(f),
      countdown: K
    },
    callbacks: {
      changed: (f) => qi(f),
      persist: () => re(),
      render: () => rn(),
      keyChanged: (f) => {
        w >= 0 && R[w] === S && h.set("songKey", f);
      },
      title: Je,
      claim: Ut,
      advance: () => qt(qe()),
      replay: (f) => {
        const I = R.indexOf(f);
        return I < 0 ? !1 : (qt(I), !0);
      }
    }
  }), x = () => P.mediaPlaying(), D = () => P.audibleElapsed();
  function K({
    visible: f,
    title: I,
    remaining: G
  }) {
    q.ui.updatePlayerPanelState({
      countdownVisible: f,
      countdownTitle: f ? I : "",
      countdownValue: f ? String(Math.max(1, Math.ceil(G))) : "",
      countdownHint: i("Press Play to start now")
    });
  }
  function Z(f = P.getSnapshot()) {
    const I = S && !S.mc ? ManokaraPitch.clamp(S.pitch) : 0;
    return {
      play: i("Play"),
      pause: i("Pause"),
      resume: i("Resume"),
      stop: i("Stop"),
      previous: i("Previous song"),
      next: i("Next song"),
      keyLabel: i("Key"),
      lower: i("Lower key"),
      raise: i("Raise key"),
      originalKey: i("Original key"),
      volumeLabel: i("Volume"),
      paused: f.paused,
      volume: Number(d.get("vol") ?? 100),
      key: I,
      canPitch: !!S && !S.mc && !f.pitchBusy && !f.lookupPending && (f.mode !== "yt" || f.ready)
    };
  }
  function X(f) {
    q.ui.updatePlayerControls(Z(f));
  }
  const he = (f) => q.ui.updatePlayerPanelState({
    now: String(f ?? "")
  }), fe = (f) => q.ui.updatePlayerPanelState({
    time: String(f ?? "")
  });
  function te(f = P.getSnapshot()) {
    q.ui.updateTransposeState({
      key: S && !S.mc ? ManokaraPitch.clamp(S.pitch) : 0,
      status: i(f.pitchMessage),
      statusState: f.pitchStatusState,
      tabAudioActive: f.captureActive,
      tabAudioBusy: f.captureBusy
    }), X(f);
  }
  let W = "";
  const J = /* @__PURE__ */ new Map();
  R = nt.setlist.load().value;
  const re = () => nt.setlist.save(R).ok ? !0 : (j("Browser storage is full or unavailable. Changes remain in this window only."), !1);
  let ne = "";
  const j = (f) => {
    ne = f || "", q.ui.updatePlayerPanelState({
      message: i(ne)
    });
  }, v = ManokaraLyricsEditor.create({
    draft: h,
    imported(f, I, G) {
      h.patch({ lyricSourceLabel: "", lyricSourceUrl: "", lyricCopyright: "", lyricSources: "[]", lyricLoadStatus: "" }), G && h.patch({ lyricSourceLabel: "TTML file", lyricCopyright: G.copyright || "", lyricLoadStatus: td(G.warnings, i) }), Zn = f.duration, !h.get("ttl") && f.title && h.set("ttl", f.title.slice(0, 512)), h.get("lq") || h.set("lq", [f.title, f.artist].filter(Boolean).join(" "));
    },
    changed() {
      Zn = void 0;
    },
    async convertTtml(f, I) {
      if (await $t, s.disposed || I.aborted) throw new DOMException("Cancelled", "AbortError");
      const G = await window.ManokaraSession.api(_t("/__lyrics/import-ttml"), { ttml: f }, {
        signal: AbortSignal.any([s.signal, I, AbortSignal.timeout(15e3)])
      });
      if (G.status === 404) throw Error("Restart the updated server to import TTML files.");
      const Q = await G.json();
      if (!G.ok) throw Error(Q.error || "Could not import TTML.");
      return Q;
    }
  });
  s.own(() => v.dispose());
  let B = [], _ = [], b = "", M = !1, ee = !1, me = !1, se = "", Le = !1, Se = 0, ce = null;
  try {
    ce = new BroadcastChannel("manokara-library-v1"), s.listen(ce, "message", (f) => {
      f.data === "changed" && pe();
    }), s.own(() => {
      ce?.close(), ce = null;
    });
  } catch {
  }
  s.listen(window, "focus", () => {
    l("#libraryDialog").open && pe();
  });
  function xe() {
    try {
      ce?.postMessage("changed");
    } catch {
    }
  }
  const Ee = () => {
    try {
      return crypto.randomUUID();
    } catch {
      return Date.now().toString(36) + "-" + Math.random().toString(36).slice(2);
    }
  }, be = () => nt.library.list(), Ge = async (f) => {
    await nt.library.put(f), xe();
  }, V = async (f) => {
    await nt.library.remove(f), xe();
  };
  function ue() {
    const f = {
      search: i("Search my songs"),
      placeholder: i("Song title or artist"),
      noMatches: i("No matching songs."),
      empty: i("Your library is empty. Save a song from the editor to keep it here."),
      listLabel: i("Saved songs"),
      lyricsSaved: i("Lyrics saved"),
      noLyrics: i("No lyrics"),
      add: i("Add"),
      remove: i("Remove from My songs")
    };
    q.ui.updateLibrary(B, f, {
      playlists: _,
      activePlaylistId: b,
      busy: me,
      playlistsUnavailable: ee,
      error: Le || M || ee,
      status: i(se || (M ? "Could not load My songs. Please try again." : ee ? "Could not load playlists. Your saved songs are still available." : ""))
    }), Wi();
  }
  async function pe() {
    if (s.disposed) return;
    const f = ++Se, [I, G] = await Promise.allSettled([be(), nt.playlists.list()]);
    return s.disposed || f !== Se ? !1 : (M = I.status !== "fulfilled", ee = G.status !== "fulfilled", M || (B = I.value), ee || (_ = G.value, b && !_.some((Q) => Q.playlistId === b) && (b = "")), ue(), !M && !ee);
  }
  async function Be(f, I = "") {
    if (s.disposed || me) return !1;
    me = !0, se = "", Le = !1, ue();
    try {
      const G = await f();
      if (xe(), s.disposed) return !1;
      const Q = await pe();
      return s.disposed ? !1 : (se = Q ? typeof G == "string" ? G : I : "Changes saved, but My songs could not be refreshed. Try again.", Le = !Q, se && j(se), !0);
    } catch (G) {
      return s.disposed || (se = [
        "Name your playlist (1–80 characters).",
        "This playlist no longer exists.",
        "Could not save the setlist. Nothing was added.",
        "Could not save the setlist. The song was kept in My songs."
      ].includes(G.message) ? G.message : "Could not update My songs or playlists. Please try again.", Le = !0, j(se)), !1;
    } finally {
      me = !1, s.disposed || ue();
    }
  }
  function Ue(f = "") {
    me || (b = _.some((I) => I.playlistId === f) ? f : "", se = "", Le = !1, ue());
  }
  function Ie(f, I = []) {
    return Be(async () => {
      const G = new Set((await be()).map((Pe) => Pe.libraryId));
      b = (await nt.playlists.create(f, I.filter((Pe) => G.has(Pe)))).playlistId;
    }, "Playlist created.");
  }
  function ke(f, I) {
    return Be(() => nt.playlists.rename(f, I), "Playlist renamed.");
  }
  function ze(f) {
    return me || !_.some((I) => I.playlistId === f) || !confirm(i("Delete this playlist? Songs in My songs and the setlist will stay.")) ? !1 : Be(async () => {
      await nt.playlists.remove(f), b === f && (b = "");
    }, "Playlist deleted. Your songs are still in My songs.");
  }
  function Re(f, I) {
    const G = new Set(I);
    return Be(async () => {
      const Q = new Set((await be()).map((we) => we.libraryId)), Pe = [...G].filter((we) => Q.has(we));
      if (!Pe.length) throw new Error("No saved songs selected");
      await nt.playlists.addSongs(f, Pe);
    }, "Songs added to playlist.");
  }
  function Ke(f, I) {
    return Be(() => nt.playlists.removeSongs(f, I), "Songs removed from playlist.");
  }
  function $e(f, I, G, Q) {
    return Be(() => nt.playlists.moveSong(f, I, G, Q), "Playlist order saved.");
  }
  async function Xe(f, I) {
    const G = new Map((await be()).map((ye) => [ye.libraryId, ye]));
    if (s.disposed) return;
    const Q = new Set(R.map((ye) => ye.libraryId)), Pe = [...new Set(f)].filter((ye) => G.has(ye) && !Q.has(ye)).map((ye) => ({ ...Rs(G.get(ye)), librarySync: !0 }));
    if (!Pe.length) return "These songs are already in the setlist, or are no longer in My songs.";
    const we = [...R, ...Pe];
    if (!nt.setlist.save(we).ok) throw new Error("Could not save the setlist. Nothing was added.");
    return R = we, rn(), I;
  }
  function On(f) {
    return Be(async () => {
      const I = await nt.playlists.get(f);
      return I.songIds.length ? Xe(I.songIds, "Playlist added to setlist. Songs already there were skipped.") : "This playlist is empty.";
    });
  }
  async function hn() {
    try {
      const f = new Set((await be()).map((Q) => Q.libraryId));
      if (s.disposed) return;
      const I = R.filter((Q) => !Q.mc && Q.librarySync !== !1);
      let G = !1;
      for (const Q of I)
        Q.libraryId || (Q.libraryId = Ee(), G = !0);
      if (G && !re()) {
        await pe();
        return;
      }
      for (const Q of I) {
        if (s.disposed) return;
        f.has(Q.libraryId) || (await nt.library.insertMissing(Q), f.add(Q.libraryId));
      }
      await pe();
    } catch {
      M = !0, Wi();
    }
  }
  async function Yt() {
    se = "", Le = !1, await pe(), !s.disposed && (l("#libraryDialog").open || l("#libraryDialog").showModal(), l("#librarySearch").focus());
  }
  async function fr(f) {
    return Be(() => Xe([f], "Added from My songs."));
  }
  async function Vr(f) {
    const I = B.find((G) => G.libraryId === f);
    return !I || me || !confirm(i("Remove this song from My songs? Copies already in a setlist will stay there.")) ? !1 : Be(async () => {
      const G = R.map((Q) => {
        if (Q.libraryId !== f) return Q;
        const Pe = {
          ...Q,
          librarySync: !1
        };
        return delete Pe.libraryId, Pe;
      });
      if (!nt.setlist.save(G).ok)
        throw new Error("Could not save the setlist. The song was kept in My songs.");
      try {
        await V(I.libraryId);
        for (const Q of /* @__PURE__ */ new Set([...R, S])) Q?.libraryId === I.libraryId && (delete Q.libraryId, Q.librarySync = !1);
        return re(), "Removed from My songs. Setlist copies are unchanged.";
      } catch (Q) {
        throw re(), Q;
      }
    });
  }
  function In() {
    confirm(i("Remove all songs?")) && (R = [], O = 0, F = -1, Wt(), re(), rn(), S && j("Setlist cleared. The current song keeps playing until it ends or you press Stop."));
  }
  function An(f, I) {
    if (!Number.isInteger(f) || f < 0 || f >= R.length) return;
    if (I === "go") {
      qt(f);
      return;
    }
    if (I === "ed") {
      Jn(), T = "", k = [], an(), g("song"), w = f, W = "";
      const ye = R[f];
      q.ui.updateSongEditorView({
        title: i("Edit song"),
        saveLabel: i("Save changes"),
        editing: !0
      }), h.set("saveToLibrary", ye.librarySync !== !1), h.set("url", ye.url), h.set("ttl", ye.title), h.set("st", ye.s ? m(ye.s) : ""), h.set("en", ye.e != null ? m(ye.e) : ""), h.set("llrc", ye.lrc || ""), h.patch({ lyricSourceLabel: ye.lyricSource?.label || "", lyricSourceUrl: $n(ye.lyricSource?.url), lyricCopyright: ye.lyricSource?.copyright || "", lyricSources: JSON.stringify(Yi(ye.lyricSource?.sources)) }), U = ye.mediaDuration ? ye.mediaDuration + (ye.s || 0) : void 0, h.set("lyricLoadStatus", ""), h.set("loff", ye.off || 0), h.set("songKey", ManokaraPitch.clamp(ye.pitch)), h.set("lq", ye.title), v.load(ye), l("#ftitle").scrollIntoView({
        block: "nearest"
      });
      return;
    }
    if (!["del", "up", "dn"].includes(I)) return;
    const G = w >= 0 ? R[w] : null, Q = S, Pe = Q ? R.indexOf(Q) : -1, we = Pe >= 0 ? Pe : O;
    if (I === "del") R.splice(f, 1);
    else {
      const ye = I === "up" ? f - 1 : f + 1;
      ye >= 0 && ye < R.length && ([R[f], R[ye]] = [R[ye], R[f]]);
    }
    if (G) {
      const ye = R.indexOf(G);
      ye < 0 ? Wt() : w = ye;
    }
    if (Q) {
      const ye = R.indexOf(Q);
      ye >= 0 ? O = ye : Pe >= 0 ? (O = we, j("Removed from the setlist. The current song keeps playing until it ends or you press Stop.")) : I === "del" && f < O && O--;
    }
    re(), rn();
  }
  s.own(q.commands.bind("setlist", {
    openLibrary: Yt,
    openEditor: y,
    clear: In,
    song: An
  })), window.ManokaraSetlistActions = q.commands.actions("setlist"), s.own(q.commands.bind("library", {
    add: fr,
    remove: Vr,
    selectPlaylist: Ue,
    createPlaylist: Ie,
    renamePlaylist: ke,
    deletePlaylist: ze,
    addToPlaylist: Re,
    removeFromPlaylist: Ke,
    movePlaylistSong: $e,
    addPlaylist: On,
    refresh() {
      return me ? !1 : (se = "", Le = !1, pe());
    }
  })), window.ManokaraLibraryActions = q.commands.actions("library"), hn();
  const wi = (() => {
    try {
      return crypto.randomUUID();
    } catch {
      return Date.now().toString(36) + "-" + Math.random().toString(36).slice(2);
    }
  })();
  let mr = "", Mt = !1;
  const $t = window.ManokaraSession.ready.then((f) => (mr = f.room, Mt = !0, q.ui.updateOBSSettingsState({
    obsUrl: window.ManokaraSession.obsUrl(!1)
  }), window.ManokaraStudio?.refresh(), f)), _t = (f) => {
    const I = new URL(f, location.href);
    return I.searchParams.set("room", mr), I.href;
  };
  async function qn(f) {
    try {
      return await $t, s.disposed && f !== "release" ? void 0 : await window.ManokaraSession.api(_t("/__lyric-owner"), {
        writerId: wi,
        action: f
      }, {
        keepalive: f === "release",
        ...f === "release" ? {} : {
          signal: s.signal
        }
      });
    } catch {
      return;
    }
  }
  let Bn = !1, pr = -1 / 0;
  function Ut() {
    s.disposed || s.suspended || Bn || performance.now() - pr < 750 || (pr = performance.now(), Bn = !0, qn("claim").then((f) => {
      s.disposed || s.suspended || f?.ok && (Nt = null, At());
    }).finally(() => {
      Bn = !1;
    }));
  }
  s.listen(document, "pointerdown", (f) => {
    !ManokaraTour.active && !f.target.closest("#help") && Ut();
  }, !0), s.listen(document, "keydown", (f) => {
    !ManokaraTour.active && !f.target.closest("#help") && Ut();
  }, !0), location.protocol === "file:" && (l("#warn").hidden = !1);
  function Sn(f) {
    return f.e != null ? Math.max(0, f.e - (f.s || 0)) : f.mediaDuration || f.ldur || 180;
  }
  function zn(f) {
    const I = Sn(f), G = ManokaraLyrics.displayLrc(f), Q = ManokaraLyrics.secondaryLrc(f), Pe = G + "|" + Q + "|" + I;
    if (f._L && f._L.k === Pe) return f._L.a;
    const we = ManokaraCore.parseLyrics(G, I);
    if (Q) {
      const ye = ManokaraCore.parseLyrics(Q, I).all;
      we.all.forEach((Bt, gt) => Bt.romaji = ye[gt]?.x !== Bt.x && ye[gt]?.x || "");
    }
    return f._L = {
      k: Pe,
      a: we.lines,
      all: we.all,
      timed: we.timed
    }, we.lines;
  }
  const ae = ManokaraCore.youtubeId, Ce = (f) => typeof f == "string" ? f.replace(/[\x00-\x1f\x7f]/g, " ").trim().slice(0, 512) : "";
  function ge(f) {
    return !f.mc && (!f.title || f.title.trim() === f.url.trim());
  }
  function Je(f, I) {
    s.disposed || (I = Ce(I), !(!I || !ge(f)) && (f.title = I, R.includes(f) && (re(), rn()), S === f && (he(I), K({
      visible: P.state.counting,
      title: S.title,
      remaining: P.state.countdownRemaining
    }))));
  }
  function vt(f) {
    const I = ae(f);
    if (!I) return Promise.resolve("");
    const G = J.get(I);
    if (G && G.expires > Date.now()) return G.promise;
    const Q = (async () => {
      try {
        const we = await fetch("https://www.youtube.com/oembed?format=json&url=" + encodeURIComponent("https://www.youtube.com/watch?v=" + I), {
          signal: AbortSignal.any([s.signal, AbortSignal.timeout(4e3)])
        });
        if (we.ok) {
          const ye = Ce((await we.json()).title);
          if (ye) return ye;
        }
      } catch {
      }
      await $t;
      const Pe = await window.ManokaraSession.api(_t("/__youtube/title"), {
        videoId: I
      }, {
        signal: AbortSignal.any([s.signal, AbortSignal.timeout(55e3)])
      });
      return Pe.ok ? Ce((await Pe.json()).title) : "";
    })().catch(() => "");
    for (J.delete(I), J.set(I, {
      promise: Q,
      expires: Date.now() + 9e5
    }); J.size > 64; ) J.delete(J.keys().next().value);
    return Q.then((Pe) => {
      !Pe && J.get(I)?.promise === Q && J.delete(I);
    }), Q;
  }
  function at(f) {
    if (ge(f)) {
      const I = f.url;
      vt(I).then((G) => {
        f.url === I && Je(f, G);
      });
    }
  }
  const et = () => S ? R.indexOf(S) : -1, qe = () => {
    if (!S) return 0;
    const f = et();
    return f >= 0 ? f + 1 : O;
  }, ct = () => {
    if (!S) return 0;
    const f = et();
    return Math.max(0, (f >= 0 ? f : O) - 1);
  }, Wn = () => Math.max(0, Math.min(30, Math.floor(+d.get("cdn")) || 0));
  function qi(f = P.getSnapshot()) {
    const I = S ? f.counting ? "countdown" : f.paused ? "paused" : f.playing ? "playing" : "ready" : "ready";
    q.ui.updatePlayerPanelState({
      playbackState: I,
      previewMessage: S ? !f.counting && !S.mc && !S.lrc?.trim() ? "This song has no lyrics yet. Add lyrics in the song editor." : "" : "Play a song to preview its lyrics.",
      playbackLabel: {
        ready: i(S ? "Ready" : "Ready when you are"),
        countdown: i("Starting soon"),
        paused: i("Paused"),
        playing: i("Playing")
      }[I]
    }), te(f);
  }
  function qt(f) {
    if (!s.disposed) {
      if (Ut(), pn = "", f < 0 || f >= R.length) {
        if (P.stop(), S) {
          const I = et();
          F = I >= 0 ? I : O;
        }
        f >= R.length && (F = -1), S = null, Zr(null), he(i("Nothing playing yet")), rn(), nr(), qi(), f >= R.length && j("Setlist finished. Ready for another song?");
        return;
      }
      S = R[f], O = F = f, Zr(S), rn(), j(""), he(S.mc ? i("MC break") : S.title), at(S), P.load(S, {
        countdown: Wn()
      }), nr();
    }
  }
  function gr() {
    return {
      title: i("Live lyrics"),
      smaller: i("Smaller lyric text"),
      larger: i("Larger lyric text"),
      lyrics: i("Lyrics"),
      chooseLyrics: i("Choose lyrics for this song"),
      original: i("Original"),
      romaji: i("Romaji"),
      both: i("Original + Romaji"),
      currentLyrics: i("Current song lyrics"),
      liveSync: i("Live sync"),
      currentSync: i("Current live sync offset"),
      reset: i("Reset"),
      syncHelp: i("Nudge the words to match what you hear. + shows lines earlier; − shows them later."),
      setLineTime: i("Set line time")
    };
  }
  function Yr(f) {
    q.ui.updateLiveLyrics(f);
  }
  function Gn(f = "") {
    const I = !!S && !S.mc && ManokaraLyrics.validRomaji(S), G = I ? ManokaraLyrics.mode(S) : "original", Q = f || (S ? S.mc ? "Lyrics options are unavailable during a break" : I ? "Auto-saved for this song" : "Create Romaji in the song editor to enable it" : "Play a song to choose lyrics");
    Yr({
      mode: G,
      modeDisabled: !S || !!S.mc,
      romajiAvailable: I,
      modeStatus: i(Q),
      labels: gr()
    });
  }
  function Vo(f) {
    const I = S;
    if (!I || I.mc || f !== "original" && !ManokaraLyrics.validRomaji(I)) {
      Gn();
      return;
    }
    I.lyricMode = f, w >= 0 && R[w] === I && h.set("lyricMode", f), re(), Gn(), pn = "", jn = -2, nr(), At(), I.libraryId && I.librarySync !== !1 && Ge(I).then(pe).catch(() => Gn("Saved to setlist; My songs could not be updated"));
  }
  function Wi() {
    const f = {
      listLabel: i("Songs in your setlist"),
      mcBreak: i("MC break"),
      mcPrefix: i("MC break · "),
      announcement: i("Announcement"),
      lyricsReady: i(" · Lyrics ready").replace(/^\s*[·•]\s*/, ""),
      edit: i("Edit song"),
      moveUp: i("Move song up"),
      moveDown: i("Move song down"),
      remove: i("Remove from setlist"),
      setlist: i("Setlist"),
      mySongs: i("My songs"),
      libraryCount: M ? "!" : B.length,
      addSong: i("Add a song"),
      emptyTitle: i("Every set starts somewhere."),
      emptyHint: i("Add your first song, then make the evening yours."),
      clear: i("Clear setlist"),
      savedBrowser: i("Saved in this browser"),
      kind: (I, G) => ae(G.url) ? "YouTube" : i("Media")
    };
    q.ui.updateSetlist(R, S, f, m);
  }
  function rn() {
    Gr(), te(), Gn(), Wi();
  }
  function Wt() {
    Jn(), T = "", k = [], an(), w = -1, q.ui.updateSongEditorView({
      title: i("Add a song"),
      saveLabel: i("Add to setlist"),
      editing: !1
    }), Zn = void 0, U = void 0, W = "", h.reset(), v.reset(), h.set("loff", 0), h.set("songKey", 0), h.set("saveToLibrary", !0), h.set("lyricLoadStatus", ""), l("#songEditorDialog").open && l("#songEditorDialog").close();
  }
  function Ma() {
    h.set("lyricLoadStatus", "");
  }
  async function Na() {
    if (s.disposed || h.get("saving") || h.get("importBusy")) return;
    const f = h.get("url").trim();
    if (!/^https?:\/\//.test(f)) {
      j("Paste a karaoke URL first.");
      return;
    }
    const I = E(h.get("st")), G = E(h.get("en"));
    if (Number.isNaN(I) || Number.isNaN(G) || G != null && G <= (I || 0)) {
      j("Use valid times (mm:ss or seconds); End must be after Start.");
      return;
    }
    if (new TextEncoder().encode(JSON.stringify(h.get("llrc"))).length > 23e4) {
      j("Lyrics are too long for the relay (maximum 230 KB).");
      return;
    }
    let Q;
    try {
      Q = v.read();
    } catch (gt) {
      j(gt.message);
      return;
    }
    const Pe = w >= 0 ? R[w] : null, we = {
      title: (h.get("ttl").trim() || f).slice(0, 512),
      url: f,
      s: I || 0,
      e: G,
      lrc: h.get("llrc"),
      lyricSource: h.get("lyricSourceLabel") ? {
        label: h.get("lyricSourceLabel"),
        url: $n(h.get("lyricSourceUrl")),
        copyright: h.get("lyricCopyright"),
        sources: Yi(h.get("lyricSources"))
      } : null,
      ...Q,
      ldur: Zn ?? (Pe ? Pe.ldur : void 0),
      off: +h.get("loff") || 0,
      pitch: ManokaraPitch.clamp(h.get("songKey")),
      ...Pe?.lyricStyle ? {
        lyricStyle: Aa(Pe.lyricStyle)
      } : {},
      ...Pe?.libraryId ? {
        libraryId: Pe.libraryId
      } : {}
    };
    if (new TextEncoder().encode(JSON.stringify({
      lrc: ManokaraLyrics.displayLrc(we),
      romajiLrc: ManokaraLyrics.secondaryLrc(we)
    })).length > 23e4) {
      j("Combined output lyrics exceed 230 KB. Shorten the LRC or choose a single display language.");
      return;
    }
    h.set("saving", !0);
    const Bt = h.revision;
    try {
      let gt = we;
      if (w >= 0) {
        const wt = R[w], ii = wt.pitch !== we.pitch, za = wt === S && (wt.url !== we.url || wt.s !== we.s || wt.e !== we.e);
        if (Object.assign(wt, we), gt = wt, delete wt._L, wt === S) {
          if (Zr(wt), P.refreshSongTiming(), he(we.title), za || ii && P.state.pitchBusy) qt(w);
          else if (ii) {
            const Qo = wt.pitch;
            wt.pitch = ManokaraPitch.clamp(P.appliedKey), P.changeKey(Qo);
          }
        }
      } else R.push(we);
      const Cr = h.get("saveToLibrary");
      gt.librarySync = Cr, Cr && !gt.libraryId && (gt.libraryId = Ee());
      const ln = re();
      rn();
      let Lr = !1;
      if (Cr)
        try {
          await Ge(gt), Lr = !0, await pe();
        } catch {
          Lr = !1;
        }
      !s.disposed && h.revision === Bt && Wt(), j(ln ? Cr ? Lr ? "Saved to setlist and My songs." : "Saved to setlist. My songs could not be updated." : "Saved to setlist." : Lr ? "Saved to My songs. The setlist could not be saved in this browser." : "Browser storage is full or unavailable. Changes remain in this window only."), at(gt);
    } finally {
      h.set("saving", !1);
    }
  }
  function Yo() {
    const f = E(h.get("mcd"));
    if (!Number.isFinite(f) || f <= 0) {
      j("Enter a positive MC duration (mm:ss or seconds).");
      return;
    }
    R.push({
      mc: 1,
      memo: h.get("mcm"),
      dur: f
    }), h.patch({
      mcm: "",
      mcd: ""
    }), re(), rn();
  }
  async function xa() {
    U = void 0;
    const f = h.revision, I = h.get("url").trim(), G = h.get("ttl"), Q = h.get("lq");
    if (!ae(I) || G.trim() && G.trim() !== I && G !== W) return;
    const Pe = await vt(I);
    s.disposed || f !== h.revision || !Pe || h.get("url").trim() !== I || h.get("ttl") !== G && h.get("ttl").trim() || (h.set("ttl", W = Pe), (!h.get("lq") || h.get("lq") === Q) && h.set("lq", Pe.replace(/\s*[\(\[【].*$/, "")));
  }
  function an() {
    const f = T === "results" ? k.map((Q) => ({
      title: (Q.trackName + " — " + Q.artistName).slice(0, 700),
      kind: i(Q.wordTimed ? "Word-timed lyrics" : Q.syncedLyrics ? "Timed lyrics" : "Plain lyrics") + (["ttml", "yrc", "qrc"].includes(Q.format) ? " · " + Q.format.toUpperCase() : ""),
      timed: !!Q.syncedLyrics,
      sources: Q.sources.map((Pe) => ({ label: Pe.label, url: $n(Pe.url) })),
      duration: Q.duration ? m(Q.duration) : "—"
    })) : [], I = T === "results" ? "results" : T ? i(T) : "", G = T === "results" ? Object.entries(C).filter(([, Q]) => !["ok", "empty"].includes(Q)).map(([Q, Pe]) => ({
      id: Q,
      label: La.find((we) => we.id === Q)?.label || Q,
      message: i(Xu[Pe] || Xu.unavailable)
    })) : [];
    q.ui.updateLyricSearchResults(I, f, { providers: N, statuses: G, busy: T === "Searching…" });
  }
  let yr = null, vr = 0;
  function Jn() {
    vr++, yr?.abort(), yr = null;
  }
  s.own(Jn), $t.then(async () => {
    const f = await window.ManokaraSession.api(_t("/__lyrics/providers"), {}, {
      signal: AbortSignal.any([s.signal, AbortSignal.timeout(8e3)])
    });
    if (!f.ok) return;
    const I = await f.json();
    s.disposed || !Array.isArray(I.providers) || (N = Zu(I.providers), h.get("lyricProvider") !== "auto" && !N.some((G) => G.id === h.get("lyricProvider") && G.enabled) && h.set("lyricProvider", "auto"), an());
  }).catch(() => {
  });
  function $o() {
    Jn(), T = "", k = [], C = {}, an();
  }
  async function ut() {
    const f = h.get("lq").trim() || h.get("ttl").trim();
    if (!f) return;
    if (f.length > 200) {
      Jn(), T = "Enter a song or artist name (1–200 characters).", k = [], an();
      return;
    }
    Jn();
    const I = yr = new AbortController(), G = vr, Q = h.get("lyricProvider"), Pe = s.timeout(() => I.abort(), 16e3);
    h.set("lyricLoadStatus", ""), T = "Searching…", k = [], C = {}, an();
    try {
      if (await $t, s.disposed || G !== vr) return;
      if (I.signal.aborted) throw new DOMException("Timed out", "AbortError");
      const we = await window.ManokaraSession.api(_t("/__lyrics/search"), {
        query: f,
        provider: Q,
        duration: U > 0 ? U : null
      }, {
        signal: AbortSignal.any([s.signal, I.signal])
      }), ye = await we.json();
      if (s.disposed || G !== vr || f !== (h.get("lq").trim() || h.get("ttl").trim()) || Q !== h.get("lyricProvider")) return;
      if (!we.ok) throw Error(we.status === 404 ? "Restart the updated server to enable multi-source lyric search." : ye.error || "Lyric search is temporarily unavailable.");
      k = Vf(ye.results), Array.isArray(ye.providers) && (N = Zu(ye.providers)), C = ye.statuses && typeof ye.statuses == "object" ? ye.statuses : {}, T = N.some((Bt) => Bt.enabled) ? "results" : "No lyric sources are enabled on the server.", an();
    } catch (we) {
      if (s.disposed || G !== vr) return;
      T = I.signal.aborted ? "Lyric search took too long. Try again." : we.message || "Search failed. Check your connection.", an();
    } finally {
      Pe(), yr === I && (yr = null);
    }
  }
  function qo(f) {
    const I = k[f];
    if (!I) return;
    Jn(), h.set("llrc", I.syncedLyrics || I.plainLyrics || ""), h.patch({
      lyricSourceLabel: I.sources.map((Q) => Q.label).join(" · "),
      lyricSourceUrl: $n(I.sources.find((Q) => $n(Q.url))?.url),
      lyricCopyright: I.copyright || "",
      lyricSources: JSON.stringify(Yi(I.sources))
    }), v.sourceReplaced(), Zn = I.duration;
    const G = !!I.syncedLyrics;
    h.set("lyricLoadStatus", [i(G ? "Timed lyrics loaded. Save the song to keep them." : "Plain lyrics loaded. Save the song to keep them."), td(I.warnings, i)].filter(Boolean).join(" ")), T = "", k = [], an(), j(G ? "Synced lyrics picked. Press Add/Save to keep them." : "Plain text only: it will scroll roughly evenly. During playback press T to time each line.");
  }
  s.own(q.commands.bind("editor", {
    searchLyrics: ut,
    clearLyricSearch: $o,
    selectLyric: qo,
    save: Na,
    cancel: Wt,
    addBreak: Yo,
    urlChanged: xa,
    lyricsChanged: Ma
  })), window.ManokaraSongEditorActions = q.commands.actions("editor"), s.own(q.commands.bind("player", {
    play() {
      if (S) {
        P.play();
        return;
      }
      if (!R.length) {
        j("Add a song first.");
        return;
      }
      qt(F >= 0 && F < R.length ? F : 0);
    },
    pause: () => P.togglePause(),
    stop() {
      qt(-1), j("Stopped. Press Play to start again.");
    },
    next() {
      qt(qe());
    },
    previous() {
      qt(ct());
    },
    stepKey(f) {
      P.changeKey((S?.pitch || 0) + f);
    },
    resetKey() {
      P.changeKey(0);
    },
    startTabAudio: () => P.startTabAudio(),
    stopTabAudio: () => P.stopTabAudio(),
    setVolume(f) {
      d.set("vol", String(f)), P.setVolume(f), X();
    }
  })), window.ManokaraPlayerActions = q.commands.actions("player"), X();
  const $r = nt.preferences.get("theme");
  ($r === "light" || $r === "dark") && (document.documentElement.dataset.theme = $r);
  const qr = l("#transposeDialog"), Wr = [...document.querySelectorAll(".app-header,.main-tabs,#grid,#playlistStudio,.app-footer")];
  function Pa() {
    q.ui.setTransposeOpen(!1), Wr.forEach((f) => f.inert = !1), l("#transpose").focus();
  }
  function Ra() {
    q.ui.setTransposeOpen(!0), Wr.forEach((f) => f.inert = !0), s.frame(() => l("#transposeClose").focus());
  }
  s.own(q.commands.bind("dialog", {
    openTranspose: Ra,
    closeTranspose: Pa
  })), window.ManokaraDialogActions = q.commands.actions("dialog"), s.listen(qr, "keydown", (f) => {
    if (f.key !== "Tab") return;
    const I = [...qr.querySelectorAll("button:not([disabled]),a[href]")], G = I[0], Q = I.at(-1);
    f.shiftKey && document.activeElement === G ? (f.preventDefault(), Q.focus()) : !f.shiftKey && document.activeElement === Q && (f.preventDefault(), G.focus());
  }), s.listen(document, "keydown", (f) => {
    f.key === "Escape" && !qr.hidden && (f.preventDefault(), Pa());
  });
  function Gr() {
    const f = S, I = f && !f.mc ? Math.round((f.off || 0) * 10) / 10 : 0;
    Yr({
      syncValue: i("Sync: ") + (I > 0 ? "+" : I < 0 ? "−" : "") + Math.abs(I).toFixed(1) + " s" + (I > 0 ? i(" (lyrics earlier)") : I < 0 ? i(" (lyrics later)") : ""),
      syncColor: I ? "var(--ac)" : "",
      syncDisabled: !f || !!f.mc,
      labels: gr()
    });
  }
  function Ot(f) {
    const I = re();
    return f.libraryId && f.librarySync !== !1 && Ge(f).then(async () => {
      await pe(), I || j("Saved to My songs. The setlist could not be saved in this browser.");
    }).catch(() => j(I ? "Saved to setlist; My songs could not be updated" : "Browser storage is full or unavailable. Changes remain in this window only.")), I;
  }
  function Oa(f) {
    const I = S;
    !I || I.mc || Number.isFinite(f) && (Ut(), I.off = Math.round(f * 1e3) / 1e3, P.invalidateLyrics(), w >= 0 && R[w] === I && h.set("loff", I.off), Gr(), nr(), Ot(I), mn(), Gt(), At());
  }
  const on = (f) => {
    S && Number.isFinite(f) && Oa((Number(S.off) || 0) + f);
  }, wr = bd.map((f, I) => I === 0 ? [i(f[0]), ...f.slice(1)] : f), Ia = ["cdn", ...Os], Jr = nt.preferences.loadOutput({
    fontCount: wr.length
  }).value;
  let Dn = Number(Jr.themeSeed) >>> 0;
  d.patch({ ...Object.fromEntries(Ia.filter((f) => Jr[f] != null).map((f) => [f, Jr[f]])), lbold: Jr.lbold ?? !0, lcenter: !!Jr.centerFree });
  const Qr = () => {
    const f = br();
    S && !S.mc && S.lyricStyle ? (S.lyricStyle = f, Ot(S)) : Qn = f;
    const I = {};
    Ia.forEach((G) => I[G] = G === "cdn" ? d.get("cdn") : Qn[G]), I.lbold = Qn.lbold, I.centerFree = Qn.centerFree, I.themeSeed = Qn.themeSeed, I.fxv = 1, nt.preferences.saveOutput(I).ok || j("Browser storage is full or unavailable. Changes remain in this window only."), Xr();
  }, kr = Os;
  function br() {
    const f = {
      version: 1,
      lbold: d.get("lbold"),
      centerFree: d.get("lcenter"),
      themeSeed: Dn
    };
    return kr.forEach((I) => f[I] = d.get(I)), f;
  }
  let Qn = br();
  function Aa(f) {
    return Md(f, Qn, {
      fontCount: wr.length
    });
  }
  function Xr() {
    q.ui.updateOBSSettingsState({
      songStyleEnabled: !!S && !S.mc,
      songStyleSaved: !!S && !S.mc && !!S.lyricStyle,
      songStyleTitle: S && !S.mc ? S.title : ""
    });
  }
  function Zr(f) {
    const I = Aa(f?.lyricStyle) || Qn;
    f?.lyricStyle?.lfx === "folia-cappella" && (f.lyricStyle = I, Ot(f)), d.patch({ ...Object.fromEntries(kr.map((G) => [G, I[G]])), lbold: I.lbold, lcenter: I.centerFree }), Dn = I.themeSeed, Fn(), Xn(), Xr();
  }
  function Gi(f) {
    const I = S;
    !I || I.mc || (Ut(), f ? I.lyricStyle = br() : (delete I.lyricStyle, Zr(null)), Ot(I), Xr(), mn(), Gt(), At(), j(f ? "Animation settings saved for this song. Further changes save automatically." : "This song now uses the shared animation settings."));
  }
  function Fn() {
    const f = d.get("lfx"), I = f === "karaoke-classic", G = f === "jizura", Q = String(f).startsWith("motion-");
    q.ui.updateOBSSettingsState({
      classic: I,
      jizura: G,
      motion: Q,
      randomTitle: i(G ? "Reroll the JIZURA lyric-motion style for the current song" : "Select JIZURA to randomize its lyric-motion style"),
      language: ManokaraI18n.language
    });
  }
  function Wo() {
    if (d.get("lfx") !== "jizura") return;
    Ut();
    const f = new Uint32Array(1);
    try {
      crypto.getRandomValues(f), Dn = f[0];
    } catch {
      Dn = (Date.now() ^ Math.floor(Math.random() * 4294967295)) >>> 0;
    }
    Qr(), mn(), Gt(), At(), j("JIZURA lyric-motion style randomized. Click again to reroll.");
  }
  function Xn() {
    let f = d.get("lshape");
    f === "auto" && (f = innerHeight > innerWidth * 1.1 ? "tall" : "wide");
    const I = d.get("lfx");
    let G;
    I === "folia-monet" ? G = "Monet keeps its original lyric-rail and portrait composition; alternating placement is not applied." : I === "folia-pendolo" ? G = "Pendolo renders its clockwork layout as one scene, so Keep centre free is skipped." : I === "folia-claddagh" ? G = "Claddagh already arranges lyrics around an open centre; its circular layout is preserved." : ["folia-fume", "folia-sonnet", "folia-tempera", "folia-lumiere", "folia-diorama"].includes(I) ? G = "This effect combines lyrics and motion in one full-frame scene, so Keep centre free is skipped to preserve the full-frame effect." : G = "Lyrics alternate around the open centre; the Folia background and full-frame effects stay in place.";
    const Q = d.get("lcenter");
    q.ui.updateOBSSettingsState({
      centerFree: Q,
      shape: f,
      centerTitle: i(Q ? "The dotted area stays clear for a character." : "Enable to keep the dotted centre area clear."),
      centerHint: i(G),
      language: ManokaraI18n.language
    });
  }
  Xn();
  function tt(f) {
    Ut(), f === "lclassiccolor" && d.set("ltheme", "effect"), Qr(), f === "lfx" && Fn(), ["lcenter", "lshape", "lfx"].includes(f) && Xn(), mn(), Gt(), At();
  }
  s.listen(window, "resize", Xn), Fn();
  function Ba() {
    if (!Mt) {
      j("Wait for the lyric relay to connect.");
      return;
    }
    const f = window.open(window.ManokaraSession.obsUrl(!0), "kpt-lyrics", "width=1280,height=720");
    j(f ? "Green-screen window opened. It shares the OBS effect output." : "Popup blocked. Please allow popups.");
  }
  let Nt = null, ei = !1, ti = null;
  const Sr = [];
  let ki = null, bi = 0;
  function Si() {
    const f = S, I = x(), G = et(), Q = S ? qe() : F >= 0 ? F + 1 : 0;
    f || (ki = null), I && f && !f.mc && ki !== f && (ki = f, Sr.push({
      song: f,
      title: String(f.title).slice(0, 160),
      index: bi++
    }), Sr.length > 120 && Sr.shift());
    const Pe = Math.max(0, Math.floor(Math.max(0, G) / 120) * 120);
    return JSON.stringify({
      now: f ? f.mc ? i("MC break") : String(f.title).slice(0, 160) : "",
      next: R[Q] ? R[Q].mc ? i("MC break") : String(R[Q].title).slice(0, 160) : "",
      videoId: f && !f.mc && ae(f.url) || "",
      currentIndex: G,
      nextIndex: Q < R.length ? Q : -1,
      status: f ? P.state.counting ? "counting" : P.state.paused ? "paused" : f.mc ? "mc" : I ? "playing" : "ready" : "ready",
      songs: R.slice(Pe, Pe + 120).map((we, ye) => ({
        title: String(we.mc ? i("MC break") : we.title).slice(0, 160),
        index: ye + Pe
      })),
      history: Sr.filter((we) => we.song !== f).map(({
        title: we,
        index: ye
      }) => ({
        title: we,
        index: ye
      }))
    });
  }
  const En = ManokaraCore.createLatencyEstimator(), fn = ManokaraAudio.create(l("#audioReaction"), l("#audioStatus"));
  let It = null, Er = "";
  function Gt() {
    const f = $i.active ? mn() : null;
    if (!(!Mt || Nt !== !0))
      try {
        const I = new URL(window.ManokaraSession.obsUrl(!1)).hash.slice(1), G = "manokara-live-" + mr + "-" + new URLSearchParams(I).get("view");
        G !== Er && (It?.close(), It = new BroadcastChannel(G), Er = G), It.postMessage({
          snapshot: f || mn(),
          sentAt: Date.now()
        });
      } catch {
      }
  }
  s.interval(Gt, 100);
  function Jt(f, I = !0, G = "") {
    const Q = l("#relayStatus");
    Q && (Q.dataset.state = f ? I ? "connected" : "inactive" : "error", f ? Q.textContent = i(I ? "OBS relay connected" : "OBS relay active · another window controls lyrics") : location.protocol === "file:" ? Q.innerHTML = o('OBS relay unavailable on file:// · <a href="http://localhost:8000/manokara.html">open server version</a>') : location.protocol === "https:" ? Q.textContent = i("Lyric relay unavailable · check deployment") + (G ? " · " + String(i(String(G))).replace(/[\r\n\x00-\x1f]/g, " ").slice(0, 120) : "") : Q.textContent = i("OBS relay unavailable · start the server"));
  }
  function mn() {
    const f = S, I = d.get("lfc").trim().replace(/["<>]/g, ""), G = I ? '"' + I + '"' : (wr[+d.get("lfont")] || wr[0])[1], Q = P.state.countdownRemaining, Pe = wr[+d.get("lfont")] || wr[0], we = d.get("lfx"), ye = we === "jizura" ? "" : I || Pe[2] || "", Bt = x(), gt = !P.state.counting && f && !f.mc ? D() : 0, Cr = gt + (f && !f.mc && !P.state.counting && f.off || 0), ln = {
      writerId: wi,
      ready: !0,
      title: f && !f.mc ? f.title : "",
      lrc: f && !f.mc ? ManokaraLyrics.displayLrc(f) : "",
      romajiLrc: f && !f.mc ? ManokaraLyrics.secondaryLrc(f) : "",
      time: Cr,
      sampledAt: Date.now(),
      timelineVersion: P.state.timelineVersion,
      playing: Bt,
      paused: !!P.state.paused,
      counting: !!P.state.counting,
      countdownRemaining: Q,
      duration: f && !f.mc ? Sn(f) : 0,
      mc: !!(f && f.mc),
      memo: f && f.mc && f.memo || "",
      size: +d.get("lsz") || 64,
      foreground: we === "karaoke-classic" ? d.get("lclassiccolor") : d.get("lcol"),
      themeSeed: Dn,
      background: d.get("lbgmode") === "green" ? "#00ff00" : "transparent",
      transparent: d.get("lbgmode") !== "green",
      bold: d.get("lbold"),
      font: G,
      googleFont: ye,
      effect: we,
      centerFree: d.get("lcenter"),
      centerShape: d.get("lshape"),
      colorTheme: d.get("ltheme"),
      motionParticles: d.get("lmpart") || "auto",
      motionEnter: d.get("lmenter") || "auto",
      motionDensity: Math.max(0, Math.min(300, Number(d.get("lmdens")) || 0))
    };
    return ln.overlay = window.ManokaraStudio.serialized, ln.playlist = Si(), ln.playlistTime = Math.max(0, gt), Object.assign(ln, Bt ? fn.sample() : {
      audioPower: 0,
      audioBass: 0,
      audioLowMid: 0,
      audioMid: 0,
      audioVocal: 0,
      audioTreble: 0
    }), window.ManokaraStudio.feed(ln), $i.feed(ln), ln;
  }
  async function At() {
    if (!(s.disposed || s.suspended) && !(ei || !Mt || Nt === "inactive")) {
      ei = !0;
      try {
        const f = mn();
        f.uploadDelayMs = En.oneWay();
        const I = performance.now(), { partial: G, packet: Q } = Hm(f, ti), Pe = new URL(_t("/__lyric-state"));
        G && Pe.searchParams.set("patch", "1");
        const we = await window.ManokaraSession.api(Pe, Q, {
          signal: s.signal
        });
        if (we.status === 428) {
          ti = null;
          return;
        }
        if (we.status === 409) {
          Nt !== "inactive" && Jt(!0, !1), Nt = "inactive";
          return;
        }
        if (!we.ok) {
          const ye = await we.json().catch(() => ({}));
          throw Error(ye.error || "Relay returned HTTP " + we.status + ".");
        }
        await we.json(), ti = f, En.record(performance.now() - I), Nt !== !0 && Jt(!0), Nt = !0;
      } catch (f) {
        if (s.disposed) return;
        Nt !== !1 && Jt(!1, !0, f.message || "Network request failed."), Nt = !1;
      } finally {
        ei = !1;
      }
    }
  }
  async function ni() {
    try {
      await navigator.clipboard.writeText(q.stores.obsSettings.getSnapshot().obsUrl), j("OBS URL copied.");
    } catch {
      if (s.disposed) return;
      l("#obsurl")?.select(), j("Select and copy the OBS URL.");
    }
  }
  async function Go() {
    try {
      await window.ManokaraSession.rotate(), q.ui.updateOBSSettingsState({
        obsUrl: window.ManokaraSession.obsUrl(!1)
      }), window.ManokaraStudio.refresh(), j("Previous OBS links revoked. Update both lyrics and playlist Browser Sources with their new URLs.");
    } catch (f) {
      j(f.message);
    }
  }
  s.own(q.commands.bind("obs", {
    settingChanged: tt,
    rememberSongStyle: Gi,
    randomizeJizura: Wo,
    openLyricsWindow: Ba,
    copyUrl: ni,
    rotateLink: Go
  })), window.ManokaraObsActions = q.commands.actions("obs"), s.interval(At, 200), $t.then(() => At()).catch((f) => {
    s.disposed || s.suspended || (Jt(!1, !0, f.message), j(f.message));
  }), s.interval(() => {
    Nt === !0 && qn("renew");
  }, 5e3);
  var Zn;
  let pn = "", jn = -2, Ji = 16, _n = [], Tr = {
    primary: "Your words will find their place here.",
    secondary: "Add lyrics to a song to follow along."
  }, er = "";
  function tr(f, I, G = null, Q = "") {
    _n = Array.isArray(f) ? f : [], Tr = G, er = Q;
    const Pe = {
      lines: _n,
      active: I,
      empty: G,
      info: Q,
      source: S && !S.mc && S.lyricSource || null,
      fontSize: Ji,
      labels: gr()
    };
    q.ui.updateLiveLyrics(Pe);
  }
  function Jo(f) {
    Ji = Math.min(40, Math.max(11, Ji + f)), tr(_n, jn, Tr, er);
  }
  function nr() {
    const f = S;
    if (!f || f.mc || !f.lrc) {
      const ye = !!f && !f.mc, Bt = ye ? "empty:no-lyrics" : "empty:no-song";
      pn !== Bt && (pn = Bt, jn = -1, tr([], -1, {
        primary: i(ye ? "No lyrics for this song yet." : "Your words will find their place here."),
        secondary: i(ye ? "Find or import lyrics in the song editor." : "Add lyrics to a song to follow along.")
      }));
      return;
    }
    const I = zn(f), G = f._L.k;
    G !== pn && (pn = G, jn = -2);
    const Q = P.state.counting ? -1 : D() + (f.off || 0);
    let Pe = null;
    for (const ye of I)
      if (ye.t <= Q) Pe = ye;
      else break;
    const we = Pe ? f._L.all.indexOf(Pe) : -1;
    we !== jn && (jn = we, tr(f._L.all, we, null, f._L.timed ? "" : i("Plain text: scrolling is approximate. Press T on each line to time it.")));
  }
  s.interval(nr, 150);
  function Ei() {
    const f = S;
    if (!f || f.mc || !f.lrc) {
      j("Play a song with lyrics first.");
      return;
    }
    const I = f.lrc.split(/\r?\n/), G = I.findIndex((ye) => ye.replace(/\[[^\]]*\]/g, "").trim() && !/^\s*\[\d+:\d{2}/.test(ye));
    if (G < 0) {
      j("All lines already have times.");
      return;
    }
    const Q = Math.max(0, D() + (f.off || 0)), Pe = "[" + String(Math.floor(Q / 60)).padStart(2, "0") + ":" + (Q % 60).toFixed(2).padStart(5, "0") + "]", we = ManokaraLyrics.validRomaji(f) ? f.romaji.lrc.split(/\r?\n/) : null;
    I[G] = Pe + I[G].trim(), f.lrc = I.join(`
`), we && (we[G] = Pe + we[G].trim(), f.romaji = {
      source: f.lrc,
      lrc: we.join(`
`)
    }), P.invalidateLyrics(), Ot(f), nr(), mn(), Gt(), At(), j("Timed line " + (G + 1) + ".");
  }
  s.own(q.commands.bind("lyrics", {
    setMode: Vo,
    font: Jo,
    nudge: on,
    resetSync() {
      Oa(0);
    },
    tap: Ei
  })), window.ManokaraLyricsActions = q.commands.actions("lyrics"), s.listen(document, "keydown", (f) => {
    ManokaraTour.active || !qr.hidden || /^(INPUT|TEXTAREA|SELECT|BUTTON)$/.test(f.target.tagName) || f.ctrlKey || f.metaKey || f.altKey || (f.key === "t" || f.key === "T") && Ei();
  });
  function ri() {
    q.ui.updatePlayerPanelState({
      language: ManokaraI18n.language
    }), rn(), qi(), te(), Fn(), Xn(), Gn(), an(), ue(), te(), q.ui.updateSongEditorView({
      title: i(w >= 0 ? "Edit song" : "Add a song"),
      saveLabel: i(w >= 0 ? "Save changes" : "Add to setlist"),
      editing: w >= 0
    }), S ? S.mc ? (q.ui.updatePlayerPanelState({
      stageMode: "mc",
      stageTitle: i("MC break"),
      stageNote: S.memo || i("Take a moment between songs.")
    }), he(i("MC break"))) : !ae(S.url) && !/\.(mp4|mp3|wav|ogg|m4a|aac|flac)(\?|$)/i.test(S.url) && q.ui.updatePlayerPanelState({
      stageMode: "external",
      stageTitle: i("Open this link to play."),
      stageNote: i("This media opens in a new tab. Your lyric clock is running here."),
      stageUrl: S.url,
      stageLinkLabel: i("Open media")
    }) : (q.ui.updatePlayerPanelState({
      stageMode: "empty",
      stageTitle: "",
      stageNote: "",
      stageUrl: ""
    }), he(i("Nothing playing yet"))), !S || S.mc || !S.lrc ? (pn = "", nr()) : S._L && tr(_n, jn, null, S._L.timed ? "" : i("Plain text: scrolling is approximate. Press T on each line to time it.")), P.state.counting && (K({
      visible: !0,
      title: S.title,
      remaining: P.state.countdownRemaining
    }), fe(i("Starting in ") + Math.ceil(P.state.countdownRemaining) + " s")), Nt !== null ? Jt(Nt === !0 || Nt === "inactive", Nt !== "inactive") : l("#relayStatus").textContent = i("Connecting to OBS…"), Mt || q.ui.updateOBSSettingsState({
      obsUrl: i("Connecting…")
    }), j(ne);
  }
  s.listen(window, "manokara:languagechange", () => {
    rn(), ue(), X();
  }), ManokaraI18n.init(), ManokaraStudio.init({
    changed: () => At(),
    url: (f) => Mt ? ManokaraSession.obsUrl(!1, f) : "",
    clearHistory() {
      Sr.length = 0, bi = 0, At();
    }
  }), s.listen(window, "manokara:languagechange", ri), ri(), ManokaraTour.init({
    showTab: g,
    showMain: ManokaraStudio.showMain,
    main: () => ManokaraStudio.main
  }), s.own(q.commands.bind("youtubeSearch", {
    search: async ({
      query: f,
      karaoke: I,
      signal: G
    }) => (await $t, window.ManokaraSession.api(_t("/__youtube/search"), {
      query: f,
      karaoke: I
    }, {
      signal: G
    }))
  })), window.ManokaraYoutubeSearchService = q.commands.actions("youtubeSearch").search;
  function Qi(f) {
    const I = l("#panel-song");
    return ae(h.get("url").trim()) === f.id ? (g("song"), I.scrollTop = 0, l(".field-grid").scrollIntoView({
      block: "nearest",
      behavior: "instant"
    }), l("#ttl").focus({
      preventScroll: !0
    }), !0) : (w >= 0 || ["url", "ttl", "st", "en", "llrc", "romajiLrc"].some((Q) => h.get(Q).trim())) && !confirm(i("Replace the current song draft with this video? Unsaved edits will be discarded.")) ? !1 : (Wt(), h.set("url", "https://www.youtube.com/watch?v=" + f.id), h.set("ttl", f.title), h.set("lq", f.title.replace(/\s*[\(\[【].*$/, "")), Zn = f.duration ?? void 0, U = f.duration ?? void 0, g("song"), I.scrollTop = 0, l(".field-grid").scrollIntoView({
      block: "nearest",
      behavior: "instant"
    }), l("#ttl").focus({
      preventScroll: !0
    }), j("Video selected. Find lyrics if you like, then Add to setlist."), !0);
  }
  s.own(q.commands.bind("youtube", {
    choose: Qi
  })), window.ManokaraYoutubeActions = q.commands.actions("youtube");
  function Xi({
    navigation: f = !1
  } = {}) {
    s.disposed || (qn("release"), P.dispose({
      preserveCapture: f
    }), s.dispose(), It?.close(), It = null, nt.library.close(), nt.playlists.close(), fn.dispose?.(), window.removeEventListener("pagehide", Tn), window.removeEventListener("pageshow", Ti));
  }
  function Tn(f) {
    f.persisted ? (P.suspend(), fn.stop?.(), mn(), Gt(), At(), s.suspend(), It?.close(), It = null) : Xi({
      navigation: !0
    });
  }
  function Ti(f) {
    !f.persisted || s.disposed || (s.resume(), l("#libraryDialog").open && pe(), P.resume(), ti = null, Ut(), mn(), Gt(), At());
  }
  return window.addEventListener("pagehide", Tn), window.addEventListener("pageshow", Ti), window.ManokaraController = {
    dispose: Xi,
    start: () => P.start(),
    get active() {
      return !s.disposed;
    },
    getSnapshot: () => P.getSnapshot(),
    diagnostics: () => ({
      timers: s.timerCount,
      activeTimers: s.activeTimerCount,
      listeners: s.cleanupCount,
      playback: P.getSnapshot()
    })
  }, P.start(), window.ManokaraController;
}
const He = u.createElement;
function Ym({
  results: i,
  active: o,
  onSelect: l
}) {
  const s = (h) => {
    if (!Number.isFinite(h) || h <= 0) return "";
    const d = Math.floor(h), g = Math.floor(d / 3600), y = Math.floor(d / 60) % 60, m = d % 60;
    return `${g ? `${g}:` : ""}${g ? String(y).padStart(2, "0") : y}:${String(m).padStart(2, "0")}`;
  };
  return He(u.Fragment, null, i.map((h, d) => {
    const g = s(h.duration);
    return He("div", {
      key: h.id,
      className: "youtube-result",
      id: `youtube-result-${d}`,
      tabIndex: -1,
      role: "option",
      "aria-selected": d === o,
      "aria-label": h.title + (h.channel ? ` — ${h.channel}` : "") + (g ? ` · ${g}` : ""),
      onMouseDown: (y) => {
        y.button === 0 && y.preventDefault();
      },
      onClick: () => l(d)
    }, He("div", {
      className: "youtube-thumbnail"
    }, He("img", {
      src: `https://i.ytimg.com/vi/${h.id}/mqdefault.jpg`,
      alt: "",
      loading: "lazy",
      decoding: "async",
      referrerPolicy: "no-referrer"
    }), g && He("span", null, g)), He("div", {
      className: "youtube-result-copy"
    }, He("strong", null, h.title), He("small", null, h.channel || "YouTube")), He("span", {
      className: "youtube-select",
      "aria-hidden": "true"
    }, "↗"));
  }));
}
function $m() {
  const [i, o] = De.useState(""), [l, s] = De.useState(() => nt.preferences.get("preferKaraoke") !== "false"), [h, d] = De.useState(!1), [g, y] = De.useState([]), [m, E] = De.useState(-1), [R, S] = De.useState("idle"), [O, F] = De.useState(""), [w, k] = De.useState(!1), [T, C] = De.useState(480), [N, U] = De.useState(() => window.ManokaraI18n?.language || "en"), P = De.useRef(null), x = De.useRef(null), D = De.useRef(null), K = De.useRef(null), Z = De.useRef(0), X = De.useRef(null), he = De.useRef(0), fe = De.useRef(""), te = De.useRef(""), W = De.useRef(!1), J = De.useRef(null), re = De.useRef(null), ne = De.useRef(/* @__PURE__ */ new Map()), j = (V) => window.ManokaraI18n?.text(V) || V, v = i.trim().replace(/\s+/g, " "), B = `${v}|${l}`;
  function _() {
    const V = D.current;
    if (!V || !h) return;
    const ue = V.getBoundingClientRect().top;
    C(Math.max(120, Math.min(480, innerHeight - ue - 12)));
  }
  function b() {
    clearTimeout(Z.current), he.current++, X.current?.abort(), X.current = null, fe.current = "";
  }
  function M() {
    b(), d(!1), E(-1), R === "loading" && S("idle");
  }
  J.current = M, re.current = _;
  function ee(V) {
    b(), o(V), y([]), E(-1), te.current = "", S("idle"), F(""), d(!0);
  }
  async function me(V = v, ue = l) {
    if (W.current) return;
    const pe = V.trim().replace(/\s+/g, " "), Be = `${pe}|${ue}`;
    if (!pe) {
      d(!0), S("idle");
      return;
    }
    if (fe.current === Be) {
      d(!0);
      return;
    }
    b();
    const Ue = he.current;
    y([]), E(-1), te.current = "", F("");
    const Ie = ne.current.get(Be);
    if (Ie && Ie.expires > Date.now()) {
      y(Ie.results), te.current = Be, S(Ie.results.length ? "results" : "empty"), d(!0);
      return;
    }
    const ke = new AbortController();
    X.current = ke, fe.current = Be, S("loading"), d(!0);
    try {
      const ze = q.commands.actions("youtubeSearch").search;
      if (!ze) throw new Error("YouTube search is not ready yet.");
      const Re = await ze({
        query: pe,
        karaoke: ue,
        signal: ke.signal
      }), Ke = await Re.json();
      if (Ue !== he.current || ke.signal.aborted) return;
      if (!Re.ok) throw Error(Re.status === 404 ? "Restart the updated server to enable YouTube search." : Ke.error || "YouTube search is temporarily unavailable. Try again or search on YouTube.");
      if (!Array.isArray(Ke.results)) throw Error("YouTube search is temporarily unavailable. Try again or search on YouTube.");
      const $e = Ke.results.filter((Xe) => Xe && typeof Xe.id == "string" && /^[A-Za-z0-9_-]{11}$/.test(Xe.id) && typeof Xe.title == "string").slice(0, 8).map((Xe) => ({
        id: Xe.id,
        title: Xe.title.slice(0, 512),
        channel: typeof Xe.channel == "string" ? Xe.channel.slice(0, 160) : "",
        duration: typeof Xe.duration == "number" ? Xe.duration : null
      }));
      for (ne.current.delete(Be), ne.current.set(Be, {
        results: $e,
        expires: Date.now() + 12e4
      }); ne.current.size > 30; ) ne.current.delete(ne.current.keys().next().value);
      te.current = Be, y($e), S($e.length ? "results" : "empty");
    } catch (ze) {
      if (Ue !== he.current || ke.signal.aborted) return;
      S("error"), F(ze.name === "TimeoutError" ? "YouTube search took too long. Try again." : ze.name === "TypeError" ? "Could not connect. Check your connection and try again." : ze.message || "YouTube search is temporarily unavailable. Try again or search on YouTube."), y([]), E(-1);
    } finally {
      Ue === he.current && (X.current = null, fe.current = "");
    }
  }
  function se(V) {
    const ue = g[V];
    ue && (q.commands.actions("youtube")?.choose(ue) !== !1 ? M() : x.current?.focus({
      preventScroll: !0
    }));
  }
  function Le(V) {
    if (!g.length) return;
    const ue = (V + g.length) % g.length;
    E(ue), requestAnimationFrame(() => K.current?.querySelector(`#youtube-result-${ue}`)?.scrollIntoView({
      block: "nearest",
      inline: "nearest"
    }));
  }
  function Se(V) {
    W.current || V.isComposing || (V.key === "Escape" && h ? (V.preventDefault(), V.stopPropagation(), M()) : V.key === "ArrowDown" || V.key === "ArrowUp" ? (V.preventDefault(), d(!0), g.length ? Le(m < 0 ? V.key === "ArrowDown" ? 0 : g.length - 1 : m + (V.key === "ArrowDown" ? 1 : -1)) : v.length >= 2 && me()) : V.key === "Enter" && h && m >= 0 && (V.preventDefault(), se(m)));
  }
  De.useEffect(() => {
    if (!(!h || w || v.length < 2 || te.current === B || R === "loading"))
      return Z.current = setTimeout(() => me(v, l), 850), () => clearTimeout(Z.current);
  }, [h, v, l, R, w]), De.useEffect(() => {
    const V = () => U(window.ManokaraI18n?.language || "en"), ue = (Be) => {
      P.current?.contains(Be.target) || J.current?.();
    }, pe = () => re.current?.();
    return window.addEventListener("manokara:languagechange", V), window.addEventListener("resize", pe), document.addEventListener("pointerdown", ue, !0), () => {
      window.removeEventListener("manokara:languagechange", V), window.removeEventListener("resize", pe), document.removeEventListener("pointerdown", ue, !0), b();
    };
  }, []), De.useLayoutEffect(() => {
    h && _();
  }, [h, N]);
  const ce = {
    idle: "Type a song or artist. Search starts after 2 characters.",
    loading: "Searching YouTube…",
    results: "Choose a video to fill the song editor.",
    empty: "No matching videos. Try another name."
  }, xe = j(R === "error" ? O : ce[R] || ce.idle), Ee = v || "karaoke", be = l && !/karaoke|カラオケ/i.test(Ee) ? `${Ee} karaoke` : Ee, Ge = `https://www.youtube.com/results?search_query=${encodeURIComponent(be)}`;
  return /* @__PURE__ */ u.createElement("div", { className: "header-search", ref: P, role: "search", "aria-label": j("Find music on YouTube") }, /* @__PURE__ */ u.createElement("form", { id: "musicSearchForm", className: "music-search-form", onSubmit: (V) => {
    V.preventDefault(), me();
  } }, /* @__PURE__ */ u.createElement("svg", { className: "icon", "aria-hidden": "true" }, /* @__PURE__ */ u.createElement("use", { href: "./manokara-icons.svg#magnifying-glass" })), /* @__PURE__ */ u.createElement("input", { ref: x, id: "musicSearch", type: "search", maxLength: 160, placeholder: j("Find a song on YouTube…"), "aria-label": j("Find a song on YouTube"), role: "combobox", "aria-autocomplete": "list", "aria-expanded": h, "aria-activedescendant": m >= 0 ? `youtube-result-${m}` : void 0, "aria-controls": "youtubeResults", autoComplete: "off", spellCheck: !1, value: i, onChange: (V) => ee(V.target.value), onFocus: () => d(!0), onKeyDown: Se, onCompositionStart: () => {
    W.current = !0, k(!0), b();
  }, onCompositionEnd: (V) => {
    W.current = !1, k(!1), ee(V.currentTarget.value);
  } }), /* @__PURE__ */ u.createElement("label", { className: "karaoke-search-toggle", title: j("Prefer karaoke versions") }, /* @__PURE__ */ u.createElement("input", { type: "checkbox", checked: l, onChange: (V) => {
    const ue = V.target.checked;
    s(ue), nt.preferences.set("preferKaraoke", String(ue)), ee(i), x.current?.focus({
      preventScroll: !0
    });
  } }), /* @__PURE__ */ u.createElement("span", null, j("Karaoke"))), /* @__PURE__ */ u.createElement("button", { className: "ghost icon-button", type: "submit", "aria-label": j("Search YouTube"), title: j("Search YouTube") }, /* @__PURE__ */ u.createElement("svg", { className: "icon", "aria-hidden": "true" }, /* @__PURE__ */ u.createElement("use", { href: "./manokara-icons.svg#caret-right" })))), /* @__PURE__ */ u.createElement("div", { ref: D, id: "musicSearchMenu", className: "music-search-menu", hidden: !h, style: {
    maxHeight: T
  }, onBlurCapture: () => setTimeout(() => {
    P.current?.contains(document.activeElement) || M();
  }, 0) }, /* @__PURE__ */ u.createElement("div", { className: "music-search-heading" }, /* @__PURE__ */ u.createElement("span", { id: "musicSearchStatus", role: "status", "aria-live": "polite" }, xe), /* @__PURE__ */ u.createElement("button", { className: "ghost icon-button", type: "button", "aria-label": j("Close search results"), title: j("Close search results"), onClick: () => {
    x.current?.focus({
      preventScroll: !0
    }), M();
  } }, /* @__PURE__ */ u.createElement("svg", { className: "icon", "aria-hidden": "true" }, /* @__PURE__ */ u.createElement("use", { href: "./manokara-icons.svg#x" })))), /* @__PURE__ */ u.createElement("div", { ref: K, id: "youtubeResults", className: "youtube-results", role: "listbox", "aria-label": j("YouTube search results"), "aria-busy": R === "loading" }, /* @__PURE__ */ u.createElement(Ym, { results: g, active: m, onSelect: se })), /* @__PURE__ */ u.createElement("div", { className: "music-search-footer" }, /* @__PURE__ */ u.createElement("small", null, "↑ ↓ ", j("to choose"), " · Enter ", j("to select")), /* @__PURE__ */ u.createElement("a", { href: Ge, target: "_blank", rel: "noopener noreferrer" }, j("Search on YouTube"), /* @__PURE__ */ u.createElement("svg", { className: "icon", "aria-hidden": "true" }, /* @__PURE__ */ u.createElement("use", { href: "./manokara-icons.svg#arrow-up-right" }))))));
}
function qm({
  state: i
}) {
  const o = (l) => () => q.commands.actions("tour")?.[l]?.();
  return /* @__PURE__ */ u.createElement("div", { className: "tour-overlay", hidden: !i.open }, /* @__PURE__ */ u.createElement("div", { className: "tour-mask" }), /* @__PURE__ */ u.createElement("div", { className: "tour-mask" }), /* @__PURE__ */ u.createElement("div", { className: "tour-mask" }), /* @__PURE__ */ u.createElement("div", { className: "tour-mask" }), /* @__PURE__ */ u.createElement("div", { className: "tour-spotlight", "aria-hidden": "true" }), /* @__PURE__ */ u.createElement("section", { className: "tour-card", role: "dialog", "aria-modal": "true", "aria-labelledby": "tourTitle", "aria-describedby": "tourBody" }, /* @__PURE__ */ u.createElement("div", { className: "tour-top" }, /* @__PURE__ */ u.createElement("span", { className: "tour-eyebrow" }, i.eyebrow), /* @__PURE__ */ u.createElement("select", { value: i.language, "aria-label": i.languageLabel, onChange: (l) => q.commands.actions("tour")?.setLanguage(l.target.value) }, /* @__PURE__ */ u.createElement("option", { value: "vi" }, "Tiếng Việt"), /* @__PURE__ */ u.createElement("option", { value: "en" }, "English")), /* @__PURE__ */ u.createElement("button", { className: "ghost tour-close", type: "button", "data-tour": "close", "aria-label": i.closeLabel, title: i.closeLabel, onClick: o("close") }, "×")), /* @__PURE__ */ u.createElement("p", { className: "tour-progress", "aria-live": "polite" }, i.progress), /* @__PURE__ */ u.createElement("h2", { id: "tourTitle" }, i.title), /* @__PURE__ */ u.createElement("p", { id: "tourBody" }, i.body), /* @__PURE__ */ u.createElement("div", { className: "tour-track", "aria-hidden": "true" }, /* @__PURE__ */ u.createElement("div", { className: "tour-meter", style: {
    width: `${i.meter}%`
  } })), /* @__PURE__ */ u.createElement("div", { className: "tour-actions" }, /* @__PURE__ */ u.createElement("button", { className: "ghost", type: "button", "data-tour": "skip", onClick: o("close") }, i.skipLabel), /* @__PURE__ */ u.createElement("div", null, /* @__PURE__ */ u.createElement("button", { className: "s", type: "button", "data-tour": "back", disabled: i.backDisabled, onClick: o("back") }, i.backLabel), /* @__PURE__ */ u.createElement("button", { type: "button", "data-tour": "next", onClick: o("next") }, i.nextLabel)))));
}
function Wm() {
  const [i, o] = De.useState(() => window.ManokaraI18n?.language || "en"), l = (s) => He("svg", {
    className: "icon",
    "aria-hidden": "true"
  }, He("use", {
    href: `./manokara-icons.svg#${s}`
  }));
  return De.useEffect(() => {
    const s = () => o(window.ManokaraI18n?.language || "en");
    return window.addEventListener("manokara:languagechange", s), () => window.removeEventListener("manokara:languagechange", s);
  }, []), He("div", {
    className: "app-header-react-grid"
  }, He("div", {
    className: "brand"
  }, He("div", {
    className: "brand-mark"
  }, l("cactus")), He("h1", null, "manokara")), He($m), He("div", {
    className: "header-actions"
  }, He("label", {
    className: "language-control"
  }, He("select", {
    id: "language",
    "aria-label": "Interface language",
    value: i,
    onChange: (s) => window.ManokaraI18n?.setLanguage(s.target.value)
  }, He("option", {
    value: "vi"
  }, "Tiếng Việt"), He("option", {
    value: "en"
  }, "English"))), He("button", {
    className: "s",
    id: "help",
    type: "button",
    title: "Open the guided tour",
    "aria-haspopup": "dialog",
    onClick: () => window.ManokaraTour?.open()
  }, He("span", {
    className: "help-symbol",
    "aria-hidden": "true"
  }, "?"), He("span", null, "Help")), He("div", {
    className: "connection"
  }, l("broadcast"), He("span", {
    id: "relayStatus",
    role: "status"
  }, "Connecting to OBS…")), He("button", {
    className: "s",
    id: "transpose",
    type: "button",
    title: "Change song key",
    onClick: () => q.commands.actions("dialog")?.openTranspose()
  }, l("sliders-horizontal"), He("span", null, "Key")), He("button", {
    className: "s",
    id: "theme",
    type: "button",
    title: "Switch between light and dark theme",
    "aria-label": "Switch color theme",
    onClick: () => {
      const s = document.documentElement, h = s.dataset.theme || (matchMedia("(prefers-color-scheme:dark)").matches ? "dark" : "light");
      s.dataset.theme = h === "dark" ? "light" : "dark", nt.preferences.set("theme", s.dataset.theme);
    }
  }, l("circle-half"), He("span", null, "Theme"))));
}
function Gm() {
  const [i, o] = De.useState(() => window.ManokaraI18n?.language || "en");
  De.useEffect(() => {
    const s = () => o(window.ManokaraI18n?.language || "en");
    return window.addEventListener("manokara:languagechange", s), () => window.removeEventListener("manokara:languagechange", s);
  }, []);
  const l = (s) => window.ManokaraI18n?.text(s) || s;
  return /* @__PURE__ */ u.createElement(u.Fragment, null, /* @__PURE__ */ u.createElement("span", { lang: i }, l("Sing your way. Your setlist, your room.")), /* @__PURE__ */ u.createElement("details", { lang: i }, /* @__PURE__ */ u.createElement("summary", null, l("Credits & licenses"), /* @__PURE__ */ u.createElement("svg", { className: "icon", "aria-hidden": "true" }, /* @__PURE__ */ u.createElement("use", { href: "./manokara-icons.svg#caret-right" }))), /* @__PURE__ */ u.createElement("div", { className: "credits-links" }, /* @__PURE__ */ u.createElement("a", { href: "/sources/FOLIA-MAJOR-NOTICE.txt" }, l("Folia notices")), /* @__PURE__ */ u.createElement("a", { href: "/sources/FOLIA-MAJOR-SOURCE.zip" }, l("Folia source")), /* @__PURE__ */ u.createElement("a", { href: "/sources/FOLIA-INTEGRATION-SOURCE/manokara-folia.tsx" }, l("Integration source")), /* @__PURE__ */ u.createElement("a", { href: "/sources/JIZURA-LICENSE.txt" }, l("JIZURA license")), /* @__PURE__ */ u.createElement("a", { href: "/romaji-assets/NOTICES.txt" }, l("Romaji notices")), /* @__PURE__ */ u.createElement("a", { href: "/ui-assets/NOTICES.txt" }, l("Interface fonts & icons")))));
}
function Jm() {
  return /* @__PURE__ */ u.createElement("main", { id: "grid", tabIndex: -1, role: "tabpanel", "aria-labelledby": "main-karaoke" }, /* @__PURE__ */ u.createElement("aside", { className: "card", id: "setlistSide", "aria-labelledby": "setlistTitle" }), /* @__PURE__ */ u.createElement("div", { id: "maincol" }, /* @__PURE__ */ u.createElement("div", { id: "playerReactRoot" })), /* @__PURE__ */ u.createElement("section", { className: "card", id: "workspace", "aria-label": "OBS output settings" }, /* @__PURE__ */ u.createElement("div", { id: "obsSettingsReactRoot" })), /* @__PURE__ */ u.createElement("aside", { className: "card", id: "side", "aria-labelledby": "lyricsTitle" }));
}
function Qm() {
  const [i, o] = De.useState(() => window.ManokaraStudio?.view || {
    target: "playlist",
    selected: "current"
  });
  De.useLayoutEffect(() => {
    const m = (E) => o(E.detail || window.ManokaraStudio?.view || {
      target: "playlist",
      selected: "current"
    });
    return window.addEventListener("manokara:studioviewchange", m), () => window.removeEventListener("manokara:studioviewchange", m);
  }, []);
  const l = (m) => window.ManokaraStudio?.text?.(m) || window.ManokaraI18n?.text(m) || m, s = (m) => /* @__PURE__ */ u.createElement("span", { "data-studio-copy": m }, l(m)), h = (m, E) => /* @__PURE__ */ u.createElement("option", { key: m, value: m, "data-studio-copy": E }, l(E)), d = (m, E, R = "text", S = {}) => /* @__PURE__ */ u.createElement("label", { className: "field", key: E }, /* @__PURE__ */ u.createElement("span", { "data-studio-copy": m }, l(m)), /* @__PURE__ */ u.createElement("input", { id: E, type: R, ...S })), g = {
    glass: "Broadcast dashboard",
    paper: "A paper setlist",
    minimal: "Let the type speak",
    card: "Artwork in the spotlight",
    vinyl: "At the turntable",
    signal: "A compact lower third",
    carousel: "A sliding card rail",
    poster: "Big headline poster",
    tanzaku: "Vertical paper strips",
    sticker: "Playful die-cut stickers",
    ticket: "A ticket stub setlist",
    film: "Film strip frames",
    nightglass: "Frosted night glass",
    pastel: "Soft pastel cards",
    line: "Thin white lines"
  }, y = window.ManokaraOverlay?.themes || ["glass", "paper", "minimal", "card", "vinyl", "signal"];
  return /* @__PURE__ */ u.createElement("div", { className: "studio-react-shell" }, /* @__PURE__ */ u.createElement("div", { id: "studioPresets", className: "studio-presets", role: "group", "aria-label": "Playlist presets" }, y.map((m) => /* @__PURE__ */ u.createElement("button", { key: m, className: "studio-preset", "data-theme-preset": m }, /* @__PURE__ */ u.createElement("span", { className: `preset-art ${m}`, "data-theme-preview": m, "aria-hidden": "true" }), /* @__PURE__ */ u.createElement("span", { className: "preset-name", "data-studio-copy": m[0].toUpperCase() + m.slice(1) }, l(m[0].toUpperCase() + m.slice(1))), /* @__PURE__ */ u.createElement("small", { className: "preset-description", "data-studio-copy": g[m] }, l(g[m]))))), /* @__PURE__ */ u.createElement("div", { className: "studio-body" }, /* @__PURE__ */ u.createElement("section", { className: "card studio-preview-pane", "aria-labelledby": "studioPreviewTitle" }, /* @__PURE__ */ u.createElement("div", { className: "studio-preview-toolbar" }, /* @__PURE__ */ u.createElement("h3", { id: "studioPreviewTitle" }, s("Live preview")), /* @__PURE__ */ u.createElement("div", { className: "row" }, /* @__PURE__ */ u.createElement("select", { id: "studioData", "aria-label": "Preview data" }, h("sample", "Sample data"), h("live", "Live data")), /* @__PURE__ */ u.createElement("select", { id: "studioBgView", "aria-label": "Preview background" }, h("checker", "Checkerboard"), h("dark", "Dark"), h("light", "Light"), h("scene", "Scene guide")), /* @__PURE__ */ u.createElement("label", { className: "inline-check" }, /* @__PURE__ */ u.createElement("input", { id: "studioBoth", type: "checkbox" }), s("Both overlays"))), /* @__PURE__ */ u.createElement("div", { className: "studio-history-tools" }, /* @__PURE__ */ u.createElement("button", { className: "s", "data-action": "expand", "aria-haspopup": "dialog", "aria-expanded": "false" }, s("View larger")), /* @__PURE__ */ u.createElement("button", { className: "s", "data-action": "undo" }, s("Undo")), /* @__PURE__ */ u.createElement("button", { className: "s", "data-action": "redo" }, s("Redo")), /* @__PURE__ */ u.createElement("button", { className: "ghost", "data-action": "reset" }, s("Reset layout")))), /* @__PURE__ */ u.createElement("div", { className: "studio-preview-space" }, /* @__PURE__ */ u.createElement("div", { id: "studioPreview", className: "studio-preview", "data-bg": "checker" }, /* @__PURE__ */ u.createElement("div", { id: "studioCanvas" }), /* @__PURE__ */ u.createElement("div", { id: "studioEmpty", className: "studio-empty", role: "status", hidden: !0 })), /* @__PURE__ */ u.createElement("span", { id: "studioFrameBadge", className: "studio-frame-badge" })), /* @__PURE__ */ u.createElement("small", { className: "studio-source-note" }, s("Drag blocks to move; resize with handles. Arrow keys nudge or resize. Preview background is local; OBS remains transparent.")), /* @__PURE__ */ u.createElement("div", { className: "studio-link" }, /* @__PURE__ */ u.createElement("input", { id: "studioObsUrl", readOnly: !0, "aria-label": "Overlay OBS URL" }), /* @__PURE__ */ u.createElement("button", { "data-action": "copy" }, s("Copy OBS link")), /* @__PURE__ */ u.createElement("button", { className: "s", "data-action": "open" }, s("Open output"))), /* @__PURE__ */ u.createElement("small", { className: "studio-source-note" }, /* @__PURE__ */ u.createElement("b", { id: "studioSourceSize" }), " · ", s("Use these dimensions for both OBS Browser Sources. Keep this page open while singing.")), /* @__PURE__ */ u.createElement("div", { id: "studioStatus", className: "studio-status", role: "status" })), /* @__PURE__ */ u.createElement("aside", { className: "card studio-controls", "aria-label": "Overlay settings" }, /* @__PURE__ */ u.createElement("details", { className: "studio-section studio-accordion", open: !0 }, /* @__PURE__ */ u.createElement("summary", null, /* @__PURE__ */ u.createElement("span", null, s("Output frame")), /* @__PURE__ */ u.createElement("small", null, s("Canvas dimensions"))), /* @__PURE__ */ u.createElement("label", { className: "field" }, s("Frame size"), /* @__PURE__ */ u.createElement("select", { id: "studioFrame" }, h("1920x1080", "Landscape 1080p"), h("1280x720", "Landscape 720p"), h("1080x1920", "Portrait")))), /* @__PURE__ */ u.createElement("details", { id: "studioLyricSettings", className: "studio-section studio-accordion", hidden: !0 }, /* @__PURE__ */ u.createElement("summary", null, /* @__PURE__ */ u.createElement("span", null, s("Lyrics appearance")), /* @__PURE__ */ u.createElement("small", null, s("Settings here are shared with Karaoke → OBS output."))), /* @__PURE__ */ u.createElement("div", { id: "studioLyricControlHost" })), /* @__PURE__ */ u.createElement("details", { id: "studioLayoutSection", className: "studio-section studio-accordion" }, /* @__PURE__ */ u.createElement("summary", null, /* @__PURE__ */ u.createElement("span", null, s("Layout")), /* @__PURE__ */ u.createElement("small", null, s("Panel structure"))), /* @__PURE__ */ u.createElement("label", { className: "field" }, s("Layout mode"), /* @__PURE__ */ u.createElement("select", { id: "studioLayout" }, h("separate", "Separate blocks"), h("unified", "One unified panel"))), /* @__PURE__ */ u.createElement("small", { id: "studioGroupNote" }, s("Move and resize the whole panel. Select a section below to edit its text."))), /* @__PURE__ */ u.createElement("details", { id: "studioBlockSection", className: "studio-section studio-accordion", open: !0 }, /* @__PURE__ */ u.createElement("summary", null, /* @__PURE__ */ u.createElement("span", null, s("Blocks")), /* @__PURE__ */ u.createElement("small", null, s("Choose what to edit"))), /* @__PURE__ */ u.createElement("div", { id: "studioBlocks", className: `studio-blocks${i.target === "lyrics" ? " studio-blocks-single" : ""}`, role: "group", "aria-label": l("Blocks") }, (i.target === "lyrics" ? ["lyric"] : ["current", "list", "next"]).map((m) => {
    const E = {
      current: "Now Singing",
      list: "Song List",
      next: "Next On",
      lyric: "Lyric viewport"
    };
    return /* @__PURE__ */ u.createElement("button", { key: m, className: "s", type: "button", "data-select": m, "aria-pressed": i.selected === m }, l(E[m]));
  })), /* @__PURE__ */ u.createElement("label", { className: "inline-check" }, /* @__PURE__ */ u.createElement("input", { id: "studioVisible", type: "checkbox" }), s("Show this block"))), /* @__PURE__ */ u.createElement("details", { id: "studioGeometry", className: "studio-section studio-accordion", open: !0 }, /* @__PURE__ */ u.createElement("summary", null, /* @__PURE__ */ u.createElement("span", null, s("Position & size")), /* @__PURE__ */ u.createElement("small", null, s("Drag on preview or enter values"))), /* @__PURE__ */ u.createElement("div", { className: "studio-fields" }, d("X", "studioX", "number", {
    min: "0",
    step: "any"
  }), d("Y", "studioY", "number", {
    min: "0",
    step: "any"
  }), d("Width", "studioW", "number", {
    min: "32",
    step: "any"
  }), d("Height", "studioH", "number", {
    min: "32",
    step: "any"
  })), /* @__PURE__ */ u.createElement("label", { className: "inline-check studio-aspect-lock" }, /* @__PURE__ */ u.createElement("input", { id: "studioAspectLock", type: "checkbox" }), s("Keep aspect ratio"), /* @__PURE__ */ u.createElement("small", { id: "studioAspectRatio" })), /* @__PURE__ */ u.createElement("div", { className: "studio-position-actions" }, /* @__PURE__ */ u.createElement("button", { className: "s", "data-action": "top-center" }, s("Top center")), /* @__PURE__ */ u.createElement("button", { className: "s", "data-action": "center" }, s("Center block")), /* @__PURE__ */ u.createElement("button", { className: "s", "data-action": "bottom-center" }, s("Bottom center"))), /* @__PURE__ */ u.createElement("div", { id: "studioCompactSettings" }, /* @__PURE__ */ u.createElement("label", { id: "studioAutoFitField", className: "inline-check" }, /* @__PURE__ */ u.createElement("input", { id: "studioAutoFit", type: "checkbox" }), s("Fit frame to lyrics")), /* @__PURE__ */ u.createElement("small", { id: "studioAutoFitNote" }, s("Fits the longest lines in this song. Manual position or size edits turn this off.")), /* @__PURE__ */ u.createElement("small", null, s("Text effects use a compact frame. Scene effects and Keep centre free use the full lyric viewport.")))), /* @__PURE__ */ u.createElement("details", { id: "blockTypography", className: "studio-section studio-accordion" }, /* @__PURE__ */ u.createElement("summary", null, /* @__PURE__ */ u.createElement("span", null, s("Typography")), /* @__PURE__ */ u.createElement("small", null, s("Text style"))), d("Heading", "studioLabel", "text", {
    maxLength: 80
  }), /* @__PURE__ */ u.createElement("div", { className: "studio-fields" }, d("Text size", "studioSize", "number", {
    min: 12,
    max: 96
  }), /* @__PURE__ */ u.createElement("label", { className: "field" }, s("Alignment"), /* @__PURE__ */ u.createElement("select", { id: "studioAlign" }, h("left", "Left"), h("center", "Center"), h("right", "Right")))), /* @__PURE__ */ u.createElement("label", { className: "inline-check" }, /* @__PURE__ */ u.createElement("input", { id: "studioBold", type: "checkbox" }), s("Bold"))), /* @__PURE__ */ u.createElement("details", { id: "playlistAppearance", className: "studio-section studio-accordion" }, /* @__PURE__ */ u.createElement("summary", null, /* @__PURE__ */ u.createElement("span", null, s("Appearance")), /* @__PURE__ */ u.createElement("small", null, s("Colors and song list"))), /* @__PURE__ */ u.createElement("div", { className: "studio-fields" }, d("Text", "studioFg", "color"), d("Accent", "studioAccent", "color"), d("Panel", "studioBg", "color"), d("Panel opacity", "studioOpacity", "number", {
    min: 0,
    max: 1,
    step: 0.05
  }), d("Corner radius", "studioRadius", "number", {
    min: 0,
    max: 80
  }), /* @__PURE__ */ u.createElement("label", { className: "field" }, s("Font"), /* @__PURE__ */ u.createElement("select", { id: "studioFont" }, h("system", "System"), h("geist", "Geist"), h("serif", "Serif"), h("mono", "Mono")))), /* @__PURE__ */ u.createElement("label", { className: "field" }, s("List content"), /* @__PURE__ */ u.createElement("select", { id: "studioListMode" }, h("all", "Whole setlist"), h("upcoming", "Upcoming songs"), h("history", "Sung history"))), d("Static list limit", "studioLimit", "number", {
    min: 1,
    max: 20
  }), /* @__PURE__ */ u.createElement("label", { id: "studioAutoScrollField", className: "inline-check" }, /* @__PURE__ */ u.createElement("input", { id: "studioAutoScroll", type: "checkbox" }), s("Auto-scroll song list")), /* @__PURE__ */ u.createElement("div", { id: "studioScrollSettings" }, /* @__PURE__ */ u.createElement("div", { className: "studio-fields" }, d("Scroll speed (px/s)", "studioScrollSpeed", "number", {
    min: 8,
    max: 80,
    step: 1
  }), d("Pause at each end (s)", "studioScrollPause", "number", {
    min: 0,
    max: 10,
    step: 0.5
  })), /* @__PURE__ */ u.createElement("small", null, s("Auto-scroll shows the whole list. Short lists stay still."))), /* @__PURE__ */ u.createElement("label", { className: "inline-check" }, /* @__PURE__ */ u.createElement("input", { id: "studioNumbering", type: "checkbox" }), s("Show numbers")), /* @__PURE__ */ u.createElement("label", { className: "inline-check" }, /* @__PURE__ */ u.createElement("input", { id: "studioProgress", type: "checkbox" }), s("Show progress")), /* @__PURE__ */ u.createElement("label", { className: "inline-check" }, /* @__PURE__ */ u.createElement("input", { id: "studioHideIdle", type: "checkbox" }), s("Hide when idle")), /* @__PURE__ */ u.createElement("div", { className: "studio-fields studio-motion-fields" }, /* @__PURE__ */ u.createElement("label", { className: "field" }, s("Song change animation"), /* @__PURE__ */ u.createElement("select", { id: "studioTransition" }, h("none", "No animation"), h("fade", "Fade"), h("slide", "Slide up"), h("flip", "Flip"), h("pop", "Pop"), h("blur", "Blur focus"))), /* @__PURE__ */ u.createElement("label", { className: "field" }, s("Status label"), /* @__PURE__ */ u.createElement("select", { id: "studioStatusLabels" }, h("off", "Hidden"), h("en", "English"), h("vi", "Tiếng Việt"), h("ja", "日本語"))), /* @__PURE__ */ u.createElement("label", { className: "field" }, s("Particles"), /* @__PURE__ */ u.createElement("select", { id: "studioParticles" }, h("none", "None"), h("starlight", "Starlight"), h("golddust", "Gold dust"), h("snow", "Snow"), h("bubbles", "Bubbles"), h("rain", "Slanted rain"), h("petals", "Petals"), h("fireflies", "Fireflies"), h("embers", "Embers"), h("notes", "Music notes"), h("confetti", "Confetti"), h("hearts", "Hearts"))), d("Particle density (%)", "studioParticleDensity", "number", {
    min: 0,
    max: 300,
    step: 10
  })), /* @__PURE__ */ u.createElement("small", null, s("Particles cover the whole playlist frame. Status labels show singing, chatting or the next-song countdown.")), /* @__PURE__ */ u.createElement("button", { className: "ghost", "data-action": "history" }, s("Clear sung history"))), /* @__PURE__ */ u.createElement("details", { className: "studio-section studio-accordion studio-export" }, /* @__PURE__ */ u.createElement("summary", null, /* @__PURE__ */ u.createElement("span", null, s("Layout files")), /* @__PURE__ */ u.createElement("small", null, s("Save or restore a layout"))), /* @__PURE__ */ u.createElement("button", { className: "s", "data-action": "export" }, s("Export layout")), /* @__PURE__ */ u.createElement("button", { className: "s", "data-action": "import" }, s("Import layout")), /* @__PURE__ */ u.createElement("input", { id: "studioImport", type: "file", accept: ".json,application/json", hidden: !0 })))));
}
function Xm() {
  return /* @__PURE__ */ u.createElement(Qm, null);
}
function Zm() {
  const [i, o] = De.useState(() => window.ManokaraStudio?.view?.target || "playlist"), [l, s] = De.useState(() => window.ManokaraI18n?.language || "en"), h = l === "vi" ? {
    eyebrow: "CHỈNH OVERLAY",
    title: "Playlist & Lyric Overlay",
    description: "Chọn giao diện, kéo các khối trên phần xem trước rồi sao chép link vào OBS.",
    playlist: "Playlist",
    lyrics: "Lời bài hát",
    tabs: "Loại overlay"
  } : {
    eyebrow: "OVERLAY STUDIO",
    title: "Playlist & Lyric Overlay",
    description: "Choose a style, arrange blocks in the preview, then copy the OBS link.",
    playlist: "Playlist",
    lyrics: "Lyrics",
    tabs: "Overlay type"
  };
  u.useEffect(() => {
    const y = (E) => o(E.detail === "lyrics" ? "lyrics" : "playlist"), m = () => s(window.ManokaraI18n?.language || "en");
    return window.addEventListener("manokara:overlaytargetchange", y), window.addEventListener("manokara:languagechange", m), () => {
      window.removeEventListener("manokara:overlaytargetchange", y), window.removeEventListener("manokara:languagechange", m);
    };
  }, []);
  const d = (y) => window.ManokaraStudio?.showTarget(y), g = (y) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(y.key)) return;
    y.preventDefault();
    const m = y.key === "Home" || y.key === "ArrowLeft" && i === "lyrics" ? "playlist" : y.key === "End" || y.key === "ArrowRight" && i === "playlist" ? "lyrics" : i;
    d(m), y.currentTarget.querySelector(`[data-overlay-tab="${m}"]`)?.focus();
  };
  return He("div", {
    className: "studio-heading"
  }, He("div", {
    className: "studio-heading-copy"
  }, He("span", {
    className: "eyebrow"
  }, h.eyebrow), He("h1", null, h.title), He("p", null, h.description)), He("div", {
    className: "studio-targets",
    role: "tablist",
    "aria-label": h.tabs,
    onKeyDown: g
  }, He("button", {
    className: "s",
    type: "button",
    role: "tab",
    "data-overlay-tab": "playlist",
    "aria-selected": i === "playlist",
    tabIndex: i === "playlist" ? 0 : -1,
    onClick: () => d("playlist")
  }, h.playlist), He("button", {
    className: "s",
    type: "button",
    role: "tab",
    "data-overlay-tab": "lyrics",
    "aria-selected": i === "lyrics",
    tabIndex: i === "lyrics" ? 0 : -1,
    onClick: () => d("lyrics")
  }, h.lyrics)));
}
function ep() {
  const [i, o] = De.useState(() => window.ManokaraStudio?.main || "karaoke"), [l, s] = De.useState(() => window.ManokaraI18n?.language || "en"), h = l === "vi" ? {
    karaoke: "Karaoke",
    overlay: "Overlay",
    name: "Không gian làm việc chính"
  } : {
    karaoke: "Karaoke",
    overlay: "Overlay",
    name: "Main workspace"
  };
  u.useEffect(() => {
    const y = (E) => o(E.detail === "playlist" ? "playlist" : "karaoke"), m = () => s(window.ManokaraI18n?.language || "en");
    return window.addEventListener("manokara:mainviewchange", y), window.addEventListener("manokara:languagechange", m), () => {
      window.removeEventListener("manokara:mainviewchange", y), window.removeEventListener("manokara:languagechange", m);
    };
  }, []);
  const d = (y) => window.ManokaraStudio?.showMain(y), g = (y) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(y.key)) return;
    y.preventDefault();
    const m = y.key === "Home" || y.key === "ArrowLeft" && i === "playlist" ? "karaoke" : y.key === "End" || y.key === "ArrowRight" && i === "karaoke" ? "playlist" : i;
    d(m), y.currentTarget.querySelector(`[data-main-tab="${m}"]`)?.focus();
  };
  return He("div", {
    className: "main-tabs-control",
    role: "tablist",
    "aria-label": h.name,
    onKeyDown: g
  }, He("button", {
    id: "main-karaoke",
    type: "button",
    role: "tab",
    "data-main-tab": "karaoke",
    "aria-controls": "grid",
    "aria-selected": i === "karaoke",
    tabIndex: i === "karaoke" ? 0 : -1,
    onClick: () => d("karaoke")
  }, h.karaoke), He("button", {
    id: "main-playlist",
    type: "button",
    role: "tab",
    "data-main-tab": "playlist",
    "aria-controls": "playlistStudio",
    "aria-selected": i === "playlist",
    tabIndex: i === "playlist" ? 0 : -1,
    title: "Playlist and lyrics overlays",
    onClick: () => d("playlist")
  }, h.overlay));
}
const St = u.createElement;
function Rn({
  name: i,
  component: o,
  shape: l
}) {
  const s = Ko(i);
  return St(o, l === "state" ? {
    state: s
  } : l === "view" ? {
    view: s
  } : s);
}
const tp = q.ui.updatePlayerPanelState, np = q.ui.updateOBSSettingsState, rp = q.ui.updateSongEditorView, ip = q.ui.setTransposeOpen, ap = q.ui.updateTransposeState, op = q.ui.updateLibrary;
function xd(i) {
  Lt("mountLibrary", i, St(Rn, {
    name: "library",
    component: Jf,
    shape: "spread"
  }));
}
function Pd(i) {
  Lt("mountStudioHeader", i, St(Zm));
}
function Rd(i) {
  Lt("mountMainTabs", i, St(ep));
}
const lp = q.ui.updateSetlist;
function Od(i) {
  Lt("mountSetlist", i, St(Rn, {
    name: "setlist",
    component: Xf,
    shape: "spread"
  }));
}
const sp = q.ui.updateLyricSearchResults;
function Id(i) {
  Lt("mountLyricSearchResults", i, St(Rn, {
    name: "lyricSearch",
    component: $f,
    shape: "spread"
  }));
}
const cp = q.ui.updatePlayerControls;
function Ad(i) {
  Lt("mountPlayerControls", i, St(Rn, {
    name: "playerControls",
    component: Ff,
    shape: "state"
  }));
}
function Bd(i) {
  Lt("mountPlayerPanel", i, St(Rn, {
    name: "playerPanel",
    component: Uf,
    shape: "state"
  }));
}
const up = q.ui.updateLiveLyrics;
function zd(i) {
  Lt("mountLiveLyrics", i, St(Rn, {
    name: "liveLyrics",
    component: Yf,
    shape: "state"
  }));
}
function Dd(i) {
  Lt("mountOBSSettings", i, St(Rn, {
    name: "obsSettings",
    component: Bf,
    shape: "state"
  }));
}
function dp(i) {
  Lt("mountOBSAppearance", i, St(Rn, {
    name: "obsSettings",
    component: Df,
    shape: "state"
  }));
}
function Fd(i) {
  Lt("mountSongEditor", i, St(Rn, {
    name: "editorView",
    component: qf,
    shape: "view"
  }));
}
function jd(i) {
  Lt("mountLibraryDialog", i, St(Qf));
}
function _d(i) {
  Lt("mountTransposeDialog", i, St(Rn, {
    name: "transpose",
    component: jf,
    shape: "state"
  }));
}
function Ud(i) {
  Lt("mountAppFooter", i, St(Gm));
}
const hp = q.ui.updateTour;
function Kd(i) {
  Lt("mountTour", i, St(Rn, {
    name: "tour",
    component: qm,
    shape: "state"
  }));
}
function Hd(i) {
  Lt("mountAppHeader", i, St(Wm));
}
function Vd(i) {
  Lt("mountKaraokeWorkspace", i, St(Jm));
}
function Yd(i) {
  Lt("mountOverlayStudio", i, St(Xm));
}
window.ManokaraReactUI = {
  mountAppFooter: Ud,
  mountLibrary: xd,
  updateLibrary: op,
  mountStudioHeader: Pd,
  mountOverlayStudio: Yd,
  mountMainTabs: Rd,
  mountKaraokeWorkspace: Vd,
  mountSetlist: Od,
  updateSetlist: lp,
  mountLyricSearchResults: Id,
  updateLyricSearchResults: sp,
  mountPlayerPanel: Bd,
  updatePlayerPanelState: tp,
  mountPlayerControls: Ad,
  updatePlayerControls: cp,
  mountLiveLyrics: zd,
  updateLiveLyrics: up,
  mountOBSSettings: Dd,
  updateOBSSettingsState: np,
  mountSongEditor: Fd,
  updateSongEditorView: rp,
  mountLibraryDialog: jd,
  mountTransposeDialog: _d,
  mountAppHeader: Hd,
  mountTour: Kd,
  updateTour: hp,
  setTransposeOpen: ip,
  updateTransposeState: ap
};
let Ds = !1, _o = !1;
const Uo = () => {
  Ds || _o || (Ds = !0, Ao.flushSync(() => {
    Hd(document.getElementById("appHeaderReactRoot")), Ud(document.getElementById("appFooterReactRoot")), _d(document.getElementById("transposeDialogReactRoot")), Kd(document.getElementById("tourReactRoot")), Vd(document.getElementById("karaokeReactRoot"));
  }), Ao.flushSync(() => {
    jd(document.getElementById("libraryDialogReactRoot")), Od(document.getElementById("setlistSide")), Bd(document.getElementById("playerReactRoot")), zd(document.getElementById("side")), Dd(document.getElementById("obsSettingsReactRoot")), Fd(document.getElementById("songEditorReactRoot")), Rd(document.getElementById("mainTabsReactRoot")), Yd(document.getElementById("studioReactLayoutRoot"));
  }), Ao.flushSync(() => {
    dp(document.getElementById("obsLyricSettingsReactRoot")), xd(document.getElementById("libraryReactRoot")), Ad(document.getElementById("transportReactRoot")), Id(document.getElementById("lyricSearchResultsReactRoot"));
  }), Vm(), Ao.flushSync(() => {
    Pd(document.getElementById("studioReactHeader"));
  }));
};
function $d({
  navigation: i = !1
} = {}) {
  _o || (_o = !0, window.ManokaraTour?.dispose(), window.ManokaraStudio?.dispose(), window.ManokaraController?.dispose({
    navigation: i
  }), im(), q.dispose(), window.removeEventListener("pagehide", qd), document.removeEventListener("DOMContentLoaded", Uo));
}
function qd(i) {
  i.persisted || $d({
    navigation: !0
  });
}
window.addEventListener("pagehide", qd);
window.ManokaraApp = {
  start: Uo,
  dispose: $d,
  diagnostics: () => ({
    mounted: Ds,
    disposed: _o,
    subscriptions: Object.fromEntries(Object.entries(q.stores).map(([i, o]) => [i, o.subscriberCount])),
    draftSubscriptions: q.draft.subscriberCount
  })
};
document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", Uo, {
  once: !0
}) : Uo();
export {
  xd as mountLibrary,
  op as updateLibrary
};
