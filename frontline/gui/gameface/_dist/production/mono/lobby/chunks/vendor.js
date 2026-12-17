import { r as e, t } from "./rolldown-runtime.js";
import {
  $i as n,
  Gi as r,
  Ji as o,
  Qi as i,
  Ui as s,
  Wi as a,
  Xi as u,
  Yi as l,
  Zi as c,
  aa as d,
  ca as h,
  da as f,
  di as p,
  ea as m,
  fi as g,
  fo as y,
  ia as b,
  la as v,
  na as w,
  oa as _,
  po as P,
  qi as O,
  ra as j,
  sa as x,
  si as S,
  ta as k,
  ua as A,
  ui as I,
} from "./lib.js";
var V = e(P());
if (!V.useState) throw new Error("mobx-react-lite requires React with Hooks support");
if (!g) throw new Error("mobx-react-lite@3 requires mobx at least version 6 to be available");
var M = e(y());
function E(e) {
  e();
}
function C(e) {
  return p(e);
}
var R,
  F,
  $ = (function () {
    function e(e) {
      var t = this;
      (Object.defineProperty(this, "finalize", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: e,
      }),
        Object.defineProperty(this, "registrations", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: new Map(),
        }),
        Object.defineProperty(this, "sweepTimeout", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: void 0,
        }),
        Object.defineProperty(this, "sweep", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: function (e) {
            (void 0 === e && (e = 1e4), clearTimeout(t.sweepTimeout), (t.sweepTimeout = void 0));
            var n = Date.now();
            (t.registrations.forEach(function (r, o) {
              n - r.registeredAt >= e && (t.finalize(r.value), t.registrations.delete(o));
            }),
              t.registrations.size > 0 && t.scheduleSweep());
          },
        }),
        Object.defineProperty(this, "finalizeAllImmediately", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: function () {
            t.sweep(0);
          },
        }));
    }
    return (
      Object.defineProperty(e.prototype, "register", {
        enumerable: !1,
        configurable: !0,
        writable: !0,
        value: function (e, t, n) {
          (this.registrations.set(n, { value: t, registeredAt: Date.now() }), this.scheduleSweep());
        },
      }),
      Object.defineProperty(e.prototype, "unregister", {
        enumerable: !1,
        configurable: !0,
        writable: !0,
        value: function (e) {
          this.registrations.delete(e);
        },
      }),
      Object.defineProperty(e.prototype, "scheduleSweep", {
        enumerable: !1,
        configurable: !0,
        writable: !0,
        value: function () {
          void 0 === this.sweepTimeout && (this.sweepTimeout = setTimeout(this.sweep, 1e4));
        },
      }),
      e
    );
  })(),
  T = new ("undefined" != typeof FinalizationRegistry ? FinalizationRegistry : $)(function (e) {
    var t;
    (null === (t = e.reaction) || void 0 === t || t.dispose(), (e.reaction = null));
  }),
  z = t((e) => {
    var t = P();
    var n =
        "function" == typeof Object.is
          ? Object.is
          : function (e, t) {
              return (e === t && (0 !== e || 1 / e == 1 / t)) || (e != e && t != t);
            },
      r = t.useState,
      o = t.useEffect,
      i = t.useLayoutEffect,
      s = t.useDebugValue;
    function a(e) {
      var t = e.getSnapshot;
      e = e.value;
      try {
        var r = t();
        return !n(e, r);
      } catch (o) {
        return !0;
      }
    }
    var u =
      "undefined" == typeof window ||
      void 0 === window.document ||
      void 0 === window.document.createElement
        ? function (e, t) {
            return t();
          }
        : function (e, t) {
            var n = t(),
              u = r({ inst: { value: n, getSnapshot: t } }),
              l = u[0].inst,
              c = u[1];
            return (
              i(
                function () {
                  ((l.value = n), (l.getSnapshot = t), a(l) && c({ inst: l }));
                },
                [e, n, t],
              ),
              o(
                function () {
                  return (
                    a(l) && c({ inst: l }),
                    e(function () {
                      a(l) && c({ inst: l });
                    })
                  );
                },
                [e],
              ),
              s(n),
              n
            );
          };
    e.useSyncExternalStore = void 0 !== t.useSyncExternalStore ? t.useSyncExternalStore : u;
  }),
  q = t((e, t) => {
    t.exports = z();
  })();
function N(e) {
  e.reaction = new S("observer".concat(e.name), function () {
    var t;
    ((e.stateVersion = Symbol()), null === (t = e.onStoreChange) || void 0 === t || t.call(e));
  });
}
function D(e, t) {
  void 0 === t && (t = "observed");
  var n = V.useRef(null);
  if (!n.current) {
    var r = {
      reaction: null,
      onStoreChange: null,
      stateVersion: Symbol(),
      name: t,
      subscribe: function (e) {
        return (
          T.unregister(r),
          (r.onStoreChange = e),
          r.reaction || (N(r), (r.stateVersion = Symbol())),
          function () {
            var e;
            ((r.onStoreChange = null),
              null === (e = r.reaction) || void 0 === e || e.dispose(),
              (r.reaction = null));
          }
        );
      },
      getSnapshot: function () {
        return r.stateVersion;
      },
    };
    n.current = r;
  }
  var o,
    i,
    s = n.current;
  if (
    (s.reaction || (N(s), T.register(n, s, s)),
    V.useDebugValue(s.reaction, C),
    (0, q.useSyncExternalStore)(s.subscribe, s.getSnapshot, s.getSnapshot),
    s.reaction.track(function () {
      try {
        o = e();
      } catch (Vr) {
        i = Vr;
      }
    }),
    i)
  )
    throw i;
  return o;
}
var B = "function" == typeof Symbol && Symbol.for,
  Q =
    null !==
      (F =
        null === (R = Object.getOwnPropertyDescriptor(function () {}, "name")) || void 0 === R
          ? void 0
          : R.configurable) &&
    void 0 !== F &&
    F,
  L = B
    ? Symbol.for("react.forward_ref")
    : "function" == typeof V.forwardRef &&
      (0, V.forwardRef)(function (e) {
        return null;
      }).$$typeof,
  U = B
    ? Symbol.for("react.memo")
    : "function" == typeof V.memo &&
      (0, V.memo)(function (e) {
        return null;
      }).$$typeof;
function K(e, t) {
  var n;
  if (U && e.$$typeof === U)
    throw new Error(
      "[mobx-react-lite] You are trying to use `observer` on a function component wrapped in either another `observer` or `React.memo`. The observer already applies 'React.memo' for you.",
    );
  var r = null !== (n = null == t ? void 0 : t.forwardRef) && void 0 !== n && n,
    o = e,
    i = e.displayName || e.name;
  if (L && e.$$typeof === L && ((r = !0), "function" != typeof (o = e.render)))
    throw new Error("[mobx-react-lite] `render` property of ForwardRef was not a function");
  var s,
    a,
    u = function (e, t) {
      return D(function () {
        return o(e, t);
      }, i);
    };
  return (
    (u.displayName = e.displayName),
    Q && Object.defineProperty(u, "name", { value: e.name, writable: !0, configurable: !0 }),
    e.contextTypes && (u.contextTypes = e.contextTypes),
    r && (u = (0, V.forwardRef)(u)),
    (u = (0, V.memo)(u)),
    (s = e),
    (a = u),
    Object.keys(s).forEach(function (e) {
      Z[e] || Object.defineProperty(a, e, Object.getOwnPropertyDescriptor(s, e));
    }),
    u
  );
}
var G,
  W,
  Z = { $$typeof: !0, render: !0, compare: !0, type: !0, displayName: !0 };
((W = M.unstable_batchedUpdates) || (W = E), I({ reactionScheduler: W }));
G = T.finalizeAllImmediately;
var X = t((e, t) => {
    !(function () {
      var e = {}.hasOwnProperty;
      function n() {
        for (var e = "", t = 0; t < arguments.length; t++) {
          var n = arguments[t];
          n && (e = o(e, r(n)));
        }
        return e;
      }
      function r(t) {
        if ("string" == typeof t || "number" == typeof t) return t;
        if ("object" != typeof t) return "";
        if (Array.isArray(t)) return n.apply(null, t);
        if (
          t.toString !== Object.prototype.toString &&
          !t.toString.toString().includes("[native code]")
        )
          return t.toString();
        var r = "";
        for (var i in t) e.call(t, i) && t[i] && (r = o(r, i));
        return r;
      }
      function o(e, t) {
        return t ? (e ? e + " " + t : e + t) : e;
      }
      void 0 !== t && t.exports
        ? ((n.default = n), (t.exports = n))
        : "function" == typeof define && "object" == typeof define.amd && define.amd
          ? define("classnames", [], function () {
              return n;
            })
          : (window.classNames = n);
    })();
  }),
  Y = fe(),
  J = (e) => le(e, Y),
  H = fe();
J.write = (e) => le(e, H);
var ee = fe();
J.onStart = (e) => le(e, ee);
var te = fe();
J.onFrame = (e) => le(e, te);
var ne = fe();
J.onFinish = (e) => le(e, ne);
var re = [];
J.setTimeout = (e, t) => {
  const n = J.now() + t,
    r = () => {
      const e = re.findIndex((e) => e.cancel == r);
      (~e && re.splice(e, 1), (ae -= ~e ? 1 : 0));
    },
    o = { time: n, handler: e, cancel: r };
  return (re.splice(oe(n), 0, o), (ae += 1), ce(), o);
};
var oe = (e) => ~(~re.findIndex((t) => t.time > e) || ~re.length);
((J.cancel = (e) => {
  (ee.delete(e), te.delete(e), ne.delete(e), Y.delete(e), H.delete(e));
}),
  (J.sync = (e) => {
    ((ue = !0), J.batchedUpdates(e), (ue = !1));
  }),
  (J.throttle = (e) => {
    let t;
    function n() {
      try {
        e(...t);
      } finally {
        t = null;
      }
    }
    function r(...e) {
      ((t = e), J.onStart(n));
    }
    return (
      (r.handler = e),
      (r.cancel = () => {
        (ee.delete(n), (t = null));
      }),
      r
    );
  }));
var ie = "undefined" != typeof window ? window.requestAnimationFrame : () => {};
((J.use = (e) => (ie = e)),
  (J.now = "undefined" != typeof performance ? () => performance.now() : Date.now),
  (J.batchedUpdates = (e) => e()),
  (J.catch = console.error),
  (J.frameLoop = "always"),
  (J.advance = () => {
    "demand" !== J.frameLoop
      ? console.warn(
          "Cannot call the manual advancement of rafz whilst frameLoop is not set as demand",
        )
      : he();
  }));
var se = -1,
  ae = 0,
  ue = !1;
function le(e, t) {
  ue ? (t.delete(e), e(0)) : (t.add(e), ce());
}
function ce() {
  se < 0 && ((se = 0), "demand" !== J.frameLoop && ie(de));
}
function de() {
  ~se && (ie(de), J.batchedUpdates(he));
}
function he() {
  const e = se;
  se = J.now();
  const t = oe(se);
  (t && (pe(re.splice(0, t), (e) => e.handler()), (ae -= t)),
    ae
      ? (ee.flush(), Y.flush(e ? Math.min(64, se - e) : 16.667), te.flush(), H.flush(), ne.flush())
      : (se = -1));
}
function fe() {
  let e = new Set(),
    t = e;
  return {
    add(n) {
      ((ae += t != e || e.has(n) ? 0 : 1), e.add(n));
    },
    delete: (n) => ((ae -= t == e && e.has(n) ? 1 : 0), e.delete(n)),
    flush(n) {
      t.size &&
        ((e = new Set()), (ae -= t.size), pe(t, (t) => t(n) && e.add(t)), (ae += e.size), (t = e));
    },
  };
}
function pe(e, t) {
  e.forEach((e) => {
    try {
      t(e);
    } catch (Vr) {
      J.catch(Vr);
    }
  });
}
var me = Object.defineProperty,
  ge = {};
function ye() {}
((e, t) => {
  for (var n in t) me(e, n, { get: t[n], enumerable: !0 });
})(ge, {
  assign: () => Me,
  colors: () => Ae,
  createStringInterpolator: () => je,
  skipAnimation: () => Ie,
  to: () => xe,
  willAdvance: () => Ve,
});
var be = {
  arr: Array.isArray,
  obj: (e) => !!e && "Object" === e.constructor.name,
  fun: (e) => "function" == typeof e,
  str: (e) => "string" == typeof e,
  num: (e) => "number" == typeof e,
  und: (e) => void 0 === e,
};
function ve(e, t) {
  if (be.arr(e)) {
    if (!be.arr(t) || e.length !== t.length) return !1;
    for (let n = 0; n < e.length; n++) if (e[n] !== t[n]) return !1;
    return !0;
  }
  return e === t;
}
var we = (e, t) => e.forEach(t);
function _e(e, t, n) {
  if (be.arr(e)) for (let r = 0; r < e.length; r++) t.call(n, e[r], `${r}`);
  else for (const r in e) e.hasOwnProperty(r) && t.call(n, e[r], r);
}
var Pe = (e) => (be.und(e) ? [] : be.arr(e) ? e : [e]);
function Oe(e, t) {
  if (e.size) {
    const n = Array.from(e);
    (e.clear(), we(n, t));
  }
}
var je,
  xe,
  Se = (e, ...t) => Oe(e, (e) => e(...t)),
  ke = () =>
    "undefined" == typeof window ||
    !window.navigator ||
    /ServerSideRendering|^Deno\//.test(window.navigator.userAgent),
  Ae = null,
  Ie = !1,
  Ve = ye,
  Me = (e) => {
    (e.to && (xe = e.to),
      e.now && (J.now = e.now),
      void 0 !== e.colors && (Ae = e.colors),
      null != e.skipAnimation && (Ie = e.skipAnimation),
      e.createStringInterpolator && (je = e.createStringInterpolator),
      e.requestAnimationFrame && J.use(e.requestAnimationFrame),
      e.batchedUpdates && (J.batchedUpdates = e.batchedUpdates),
      e.willAdvance && (Ve = e.willAdvance),
      e.frameLoop && (J.frameLoop = e.frameLoop));
  },
  Ee = new Set(),
  Ce = [],
  Re = [],
  Fe = 0,
  $e = {
    get idle() {
      return !Ee.size && !Ce.length;
    },
    start(e) {
      Fe > e.priority ? (Ee.add(e), J.onStart(Te)) : (ze(e), J(Ne));
    },
    advance: Ne,
    sort(e) {
      if (Fe) J.onFrame(() => $e.sort(e));
      else {
        const t = Ce.indexOf(e);
        ~t && (Ce.splice(t, 1), qe(e));
      }
    },
    clear() {
      ((Ce = []), Ee.clear());
    },
  };
function Te() {
  (Ee.forEach(ze), Ee.clear(), J(Ne));
}
function ze(e) {
  Ce.includes(e) || qe(e);
}
function qe(e) {
  Ce.splice(
    (function (e, t) {
      const n = e.findIndex(t);
      return n < 0 ? e.length : n;
    })(Ce, (t) => t.priority > e.priority),
    0,
    e,
  );
}
function Ne(e) {
  const t = Re;
  for (let n = 0; n < Ce.length; n++) {
    const r = Ce[n];
    ((Fe = r.priority), r.idle || (Ve(r), r.advance(e), r.idle || t.push(r)));
  }
  return ((Fe = 0), ((Re = Ce).length = 0), (Ce = t).length > 0);
}
var De = "[-+]?\\d*\\.?\\d+",
  Be = De + "%";
function Qe(...e) {
  return "\\(\\s*(" + e.join(")\\s*,\\s*(") + ")\\s*\\)";
}
var Le = new RegExp("rgb" + Qe(De, De, De)),
  Ue = new RegExp("rgba" + Qe(De, De, De, De)),
  Ke = new RegExp("hsl" + Qe(De, Be, Be)),
  Ge = new RegExp("hsla" + Qe(De, Be, Be, De)),
  We = /^#([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
  Ze = /^#([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
  Xe = /^#([0-9a-fA-F]{6})$/,
  Ye = /^#([0-9a-fA-F]{8})$/;
function Je(e, t, n) {
  return (
    n < 0 && (n += 1),
    n > 1 && (n -= 1),
    n < 1 / 6 ? e + 6 * (t - e) * n : n < 0.5 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e
  );
}
function He(e, t, n) {
  const r = n < 0.5 ? n * (1 + t) : n + t - n * t,
    o = 2 * n - r,
    i = Je(o, r, e + 1 / 3),
    s = Je(o, r, e),
    a = Je(o, r, e - 1 / 3);
  return (Math.round(255 * i) << 24) | (Math.round(255 * s) << 16) | (Math.round(255 * a) << 8);
}
function et(e) {
  const t = parseInt(e, 10);
  return t < 0 ? 0 : t > 255 ? 255 : t;
}
function tt(e) {
  return (((parseFloat(e) % 360) + 360) % 360) / 360;
}
function nt(e) {
  const t = parseFloat(e);
  return t < 0 ? 0 : t > 1 ? 255 : Math.round(255 * t);
}
function rt(e) {
  const t = parseFloat(e);
  return t < 0 ? 0 : t > 100 ? 1 : t / 100;
}
function ot(e) {
  let t = (function (e) {
    let t;
    return "number" == typeof e
      ? e >>> 0 === e && e >= 0 && e <= 4294967295
        ? e
        : null
      : (t = Xe.exec(e))
        ? parseInt(t[1] + "ff", 16) >>> 0
        : Ae && void 0 !== Ae[e]
          ? Ae[e]
          : (t = Le.exec(e))
            ? ((et(t[1]) << 24) | (et(t[2]) << 16) | (et(t[3]) << 8) | 255) >>> 0
            : (t = Ue.exec(e))
              ? ((et(t[1]) << 24) | (et(t[2]) << 16) | (et(t[3]) << 8) | nt(t[4])) >>> 0
              : (t = We.exec(e))
                ? parseInt(t[1] + t[1] + t[2] + t[2] + t[3] + t[3] + "ff", 16) >>> 0
                : (t = Ye.exec(e))
                  ? parseInt(t[1], 16) >>> 0
                  : (t = Ze.exec(e))
                    ? parseInt(t[1] + t[1] + t[2] + t[2] + t[3] + t[3] + t[4] + t[4], 16) >>> 0
                    : (t = Ke.exec(e))
                      ? (255 | He(tt(t[1]), rt(t[2]), rt(t[3]))) >>> 0
                      : (t = Ge.exec(e))
                        ? (He(tt(t[1]), rt(t[2]), rt(t[3])) | nt(t[4])) >>> 0
                        : null;
  })(e);
  return null === t
    ? e
    : ((t = t || 0),
      `rgba(${(4278190080 & t) >>> 24}, ${(16711680 & t) >>> 16}, ${(65280 & t) >>> 8}, ${(255 & t) / 255})`);
}
var it = (e, t, n) => {
  if (be.fun(e)) return e;
  if (be.arr(e)) return it({ range: e, output: t, extrapolate: n });
  if (be.str(e.output[0])) return je(e);
  const r = e,
    o = r.output,
    i = r.range || [0, 1],
    s = r.extrapolateLeft || r.extrapolate || "extend",
    a = r.extrapolateRight || r.extrapolate || "extend",
    u = r.easing || ((e) => e);
  return (e) => {
    const t = (function (e, t) {
      for (var n = 1; n < t.length - 1 && !(t[n] >= e); ++n);
      return n - 1;
    })(e, i);
    return (function (e, t, n, r, o, i, s, a, u) {
      let l = u ? u(e) : e;
      if (l < t) {
        if ("identity" === s) return l;
        "clamp" === s && (l = t);
      }
      if (l > n) {
        if ("identity" === a) return l;
        "clamp" === a && (l = n);
      }
      if (r === o) return r;
      if (t === n) return e <= t ? r : o;
      t === -1 / 0 ? (l = -l) : n === 1 / 0 ? (l -= t) : (l = (l - t) / (n - t));
      ((l = i(l)), r === -1 / 0 ? (l = -l) : o === 1 / 0 ? (l += r) : (l = l * (o - r) + r));
      return l;
    })(e, i[t], i[t + 1], o[t], o[t + 1], u, s, a, r.map);
  };
};
var st = 1.70158,
  at = 1.525 * st,
  ut = st + 1,
  lt = (2 * Math.PI) / 3,
  ct = (2 * Math.PI) / 4.5,
  dt = (e) => {
    const t = 7.5625,
      n = 2.75;
    return e < 1 / n
      ? t * e * e
      : e < 2 / n
        ? t * (e -= 1.5 / n) * e + 0.75
        : e < 2.5 / n
          ? t * (e -= 2.25 / n) * e + 0.9375
          : t * (e -= 2.625 / n) * e + 0.984375;
  },
  ht = {
    linear: (e) => e,
    easeInQuad: (e) => e * e,
    easeOutQuad: (e) => 1 - (1 - e) * (1 - e),
    easeInOutQuad: (e) => (e < 0.5 ? 2 * e * e : 1 - Math.pow(-2 * e + 2, 2) / 2),
    easeInCubic: (e) => e * e * e,
    easeOutCubic: (e) => 1 - Math.pow(1 - e, 3),
    easeInOutCubic: (e) => (e < 0.5 ? 4 * e * e * e : 1 - Math.pow(-2 * e + 2, 3) / 2),
    easeInQuart: (e) => e * e * e * e,
    easeOutQuart: (e) => 1 - Math.pow(1 - e, 4),
    easeInOutQuart: (e) => (e < 0.5 ? 8 * e * e * e * e : 1 - Math.pow(-2 * e + 2, 4) / 2),
    easeInQuint: (e) => e * e * e * e * e,
    easeOutQuint: (e) => 1 - Math.pow(1 - e, 5),
    easeInOutQuint: (e) => (e < 0.5 ? 16 * e * e * e * e * e : 1 - Math.pow(-2 * e + 2, 5) / 2),
    easeInSine: (e) => 1 - Math.cos((e * Math.PI) / 2),
    easeOutSine: (e) => Math.sin((e * Math.PI) / 2),
    easeInOutSine: (e) => -(Math.cos(Math.PI * e) - 1) / 2,
    easeInExpo: (e) => (0 === e ? 0 : Math.pow(2, 10 * e - 10)),
    easeOutExpo: (e) => (1 === e ? 1 : 1 - Math.pow(2, -10 * e)),
    easeInOutExpo: (e) =>
      0 === e
        ? 0
        : 1 === e
          ? 1
          : e < 0.5
            ? Math.pow(2, 20 * e - 10) / 2
            : (2 - Math.pow(2, -20 * e + 10)) / 2,
    easeInCirc: (e) => 1 - Math.sqrt(1 - Math.pow(e, 2)),
    easeOutCirc: (e) => Math.sqrt(1 - Math.pow(e - 1, 2)),
    easeInOutCirc: (e) =>
      e < 0.5
        ? (1 - Math.sqrt(1 - Math.pow(2 * e, 2))) / 2
        : (Math.sqrt(1 - Math.pow(-2 * e + 2, 2)) + 1) / 2,
    easeInBack: (e) => ut * e * e * e - st * e * e,
    easeOutBack: (e) => 1 + ut * Math.pow(e - 1, 3) + st * Math.pow(e - 1, 2),
    easeInOutBack: (e) =>
      e < 0.5
        ? (Math.pow(2 * e, 2) * (7.189819 * e - at)) / 2
        : (Math.pow(2 * e - 2, 2) * ((at + 1) * (2 * e - 2) + at) + 2) / 2,
    easeInElastic: (e) =>
      0 === e ? 0 : 1 === e ? 1 : -Math.pow(2, 10 * e - 10) * Math.sin((10 * e - 10.75) * lt),
    easeOutElastic: (e) =>
      0 === e ? 0 : 1 === e ? 1 : Math.pow(2, -10 * e) * Math.sin((10 * e - 0.75) * lt) + 1,
    easeInOutElastic: (e) =>
      0 === e
        ? 0
        : 1 === e
          ? 1
          : e < 0.5
            ? (-Math.pow(2, 20 * e - 10) * Math.sin((20 * e - 11.125) * ct)) / 2
            : (Math.pow(2, -20 * e + 10) * Math.sin((20 * e - 11.125) * ct)) / 2 + 1,
    easeInBounce: (e) => 1 - dt(1 - e),
    easeOutBounce: dt,
    easeInOutBounce: (e) => (e < 0.5 ? (1 - dt(1 - 2 * e)) / 2 : (1 + dt(2 * e - 1)) / 2),
    steps:
      (e, t = "end") =>
      (n) => {
        const r = (n = "end" === t ? Math.min(n, 0.999) : Math.max(n, 0.001)) * e;
        return ((e, t, n) => Math.min(Math.max(n, e), t))(
          0,
          1,
          ("end" === t ? Math.floor(r) : Math.ceil(r)) / e,
        );
      },
  },
  ft = Symbol.for("FluidValue.get"),
  pt = Symbol.for("FluidValue.observers"),
  mt = (e) => Boolean(e && e[ft]),
  gt = (e) => (e && e[ft] ? e[ft]() : e),
  yt = (e) => e[pt] || null;
function bt(e, t) {
  const n = e[pt];
  n &&
    n.forEach((e) => {
      !(function (e, t) {
        e.eventObserved ? e.eventObserved(t) : e(t);
      })(e, t);
    });
}
var vt = class {
    constructor(e) {
      if (!e && !(e = this.get)) throw Error("Unknown getter");
      wt(this, e);
    }
  },
  wt = (e, t) => jt(e, ft, t);
function _t(e, t) {
  if (e[ft]) {
    let n = e[pt];
    (n || jt(e, pt, (n = new Set())),
      n.has(t) || (n.add(t), e.observerAdded && e.observerAdded(n.size, t)));
  }
  return t;
}
function Pt(e, t) {
  const n = e[pt];
  if (n && n.has(t)) {
    const r = n.size - 1;
    (r ? n.delete(t) : (e[pt] = null), e.observerRemoved && e.observerRemoved(r, t));
  }
}
var Ot,
  jt = (e, t, n) => Object.defineProperty(e, t, { value: n, writable: !0, configurable: !0 }),
  xt = /[+\-]?(?:0|[1-9]\d*)(?:\.\d*)?(?:[eE][+\-]?\d+)?/g,
  St = /(#(?:[0-9a-f]{2}){2,4}|(#[0-9a-f]{3})|(rgb|hsl)a?\((-?\d+%?[,\s]+){2,3}\s*[\d\.]+%?\))/gi,
  kt = new RegExp(`(${xt.source})(%|[a-z]+)`, "i"),
  At = /rgba\(([0-9\.-]+), ([0-9\.-]+), ([0-9\.-]+), ([0-9\.-]+)\)/gi,
  It = /var\((--[a-zA-Z0-9-_]+),? ?([a-zA-Z0-9 ()%#.,-]+)?\)/,
  Vt = (e) => {
    const [t, n] = Mt(e);
    if (!t || ke()) return e;
    const r = window.getComputedStyle(document.documentElement).getPropertyValue(t);
    if (r) return r.trim();
    if (n && n.startsWith("--")) {
      const t = window.getComputedStyle(document.documentElement).getPropertyValue(n);
      return t || e;
    }
    return n && It.test(n) ? Vt(n) : n || e;
  },
  Mt = (e) => {
    const t = It.exec(e);
    if (!t) return [,];
    const [, n, r] = t;
    return [n, r];
  },
  Et = (e, t, n, r, o) => `rgba(${Math.round(t)}, ${Math.round(n)}, ${Math.round(r)}, ${o})`,
  Ct = (e) => {
    Ot || (Ot = Ae ? new RegExp(`(${Object.keys(Ae).join("|")})(?!\\w)`, "g") : /^\b$/);
    const t = e.output.map((e) => gt(e).replace(It, Vt).replace(St, ot).replace(Ot, ot)),
      n = t.map((e) => e.match(xt).map(Number)),
      r = n[0]
        .map((e, t) =>
          n.map((e) => {
            if (!(t in e)) throw Error('The arity of each "output" value must be equal');
            return e[t];
          }),
        )
        .map((t) => it({ ...e, output: t }));
    return (e) => {
      const n = !kt.test(t[0]) && t.find((e) => kt.test(e))?.replace(xt, "");
      let o = 0;
      return t[0].replace(xt, () => `${r[o++](e)}${n || ""}`).replace(At, Et);
    };
  },
  Rt = "react-spring: ",
  Ft = (e) => {
    const t = e;
    let n = !1;
    if ("function" != typeof t) throw new TypeError(`${Rt}once requires a function parameter`);
    return (...e) => {
      n || (t(...e), (n = !0));
    };
  },
  $t = Ft(console.warn);
var Tt = Ft(console.warn);
function zt(e) {
  return be.str(e) && ("#" == e[0] || /\d/.test(e) || (!ke() && It.test(e)) || e in (Ae || {}));
}
var qt = ke() ? V.useEffect : V.useLayoutEffect;
function Nt() {
  const e = (0, V.useState)()[1],
    t = (() => {
      const e = (0, V.useRef)(!1);
      return (
        qt(
          () => (
            (e.current = !0),
            () => {
              e.current = !1;
            }
          ),
          [],
        ),
        e
      );
    })();
  return () => {
    t.current && e(Math.random());
  };
}
var Dt = (e) => (0, V.useEffect)(e, Bt),
  Bt = [];
function Qt(e) {
  const t = (0, V.useRef)();
  return (
    (0, V.useEffect)(() => {
      t.current = e;
    }),
    t.current
  );
}
var Lt = Symbol.for("Animated:node"),
  Ut = (e) => e && e[Lt],
  Kt = (e, t) => {
    return (
      (n = e),
      (r = Lt),
      (o = t),
      Object.defineProperty(n, r, { value: o, writable: !0, configurable: !0 })
    );
    var n, r, o;
  },
  Gt = (e) => e && e[Lt] && e[Lt].getPayload(),
  Wt = class {
    constructor() {
      Kt(this, this);
    }
    getPayload() {
      return this.payload || [];
    }
  },
  Zt = class extends Wt {
    constructor(e) {
      (super(),
        (this._value = e),
        (this.done = !0),
        (this.durationProgress = 0),
        be.num(this._value) && (this.lastPosition = this._value));
    }
    static create(e) {
      return new Zt(e);
    }
    getPayload() {
      return [this];
    }
    getValue() {
      return this._value;
    }
    setValue(e, t) {
      return (
        be.num(e) &&
          ((this.lastPosition = e),
          t && ((e = Math.round(e / t) * t), this.done && (this.lastPosition = e))),
        this._value !== e && ((this._value = e), !0)
      );
    }
    reset() {
      const { done: e } = this;
      ((this.done = !1),
        be.num(this._value) &&
          ((this.elapsedTime = 0),
          (this.durationProgress = 0),
          (this.lastPosition = this._value),
          e && (this.lastVelocity = null),
          (this.v0 = null)));
    }
  },
  Xt = class extends Zt {
    constructor(e) {
      (super(0), (this._string = null), (this._toString = it({ output: [e, e] })));
    }
    static create(e) {
      return new Xt(e);
    }
    getValue() {
      const e = this._string;
      return null == e ? (this._string = this._toString(this._value)) : e;
    }
    setValue(e) {
      if (be.str(e)) {
        if (e == this._string) return !1;
        ((this._string = e), (this._value = 1));
      } else {
        if (!super.setValue(e)) return !1;
        this._string = null;
      }
      return !0;
    }
    reset(e) {
      (e && (this._toString = it({ output: [this.getValue(), e] })),
        (this._value = 0),
        super.reset());
    }
  },
  Yt = { dependencies: null },
  Jt = class extends Wt {
    constructor(e) {
      (super(), (this.source = e), this.setValue(e));
    }
    getValue(e) {
      const t = {};
      return (
        _e(this.source, (n, r) => {
          var o;
          (o = n) && o[Lt] === o
            ? (t[r] = n.getValue(e))
            : mt(n)
              ? (t[r] = gt(n))
              : e || (t[r] = n);
        }),
        t
      );
    }
    setValue(e) {
      ((this.source = e), (this.payload = this._makePayload(e)));
    }
    reset() {
      this.payload && we(this.payload, (e) => e.reset());
    }
    _makePayload(e) {
      if (e) {
        const t = new Set();
        return (_e(e, this._addToPayload, t), Array.from(t));
      }
    }
    _addToPayload(e) {
      Yt.dependencies && mt(e) && Yt.dependencies.add(e);
      const t = Gt(e);
      t && we(t, (e) => this.add(e));
    }
  },
  Ht = class extends Jt {
    constructor(e) {
      super(e);
    }
    static create(e) {
      return new Ht(e);
    }
    getValue() {
      return this.source.map((e) => e.getValue());
    }
    setValue(e) {
      const t = this.getPayload();
      return e.length == t.length
        ? t.map((t, n) => t.setValue(e[n])).some(Boolean)
        : (super.setValue(e.map(en)), !0);
    }
  };
function en(e) {
  return (zt(e) ? Xt : Zt).create(e);
}
function tn(e) {
  const t = Ut(e);
  return t ? t.constructor : be.arr(e) ? Ht : zt(e) ? Xt : Zt;
}
var nn = (e, t) => {
    const n = !be.fun(e) || (e.prototype && e.prototype.isReactComponent);
    return (0, V.forwardRef)((r, o) => {
      const i = (0, V.useRef)(null),
        s =
          n &&
          (0, V.useCallback)(
            (e) => {
              i.current = (function (e, t) {
                e && (be.fun(e) ? e(t) : (e.current = t));
                return t;
              })(o, e);
            },
            [o],
          ),
        [a, u] = (function (e, t) {
          const n = new Set();
          ((Yt.dependencies = n), e.style && (e = { ...e, style: t.createAnimatedStyle(e.style) }));
          return ((e = new Jt(e)), (Yt.dependencies = null), [e, n]);
        })(r, t),
        l = Nt(),
        c = () => {
          const e = i.current;
          (n && !e) || (!1 === (!!e && t.applyAnimatedValues(e, a.getValue(!0))) && l());
        },
        d = new rn(c, u),
        h = (0, V.useRef)();
      (qt(
        () => (
          (h.current = d),
          we(u, (e) => _t(e, d)),
          () => {
            h.current && (we(h.current.deps, (e) => Pt(e, h.current)), J.cancel(h.current.update));
          }
        ),
      ),
        (0, V.useEffect)(c, []),
        Dt(() => () => {
          const e = h.current;
          we(e.deps, (t) => Pt(t, e));
        }));
      const f = t.getComponentProps(a.getValue());
      return V.createElement(e, { ...f, ref: s });
    });
  },
  rn = class {
    constructor(e, t) {
      ((this.update = e), (this.deps = t));
    }
    eventObserved(e) {
      "change" == e.type && J.write(this.update);
    }
  };
var on = Symbol.for("AnimatedComponent"),
  sn = (e) =>
    be.str(e) ? e : e && be.str(e.displayName) ? e.displayName : (be.fun(e) && e.name) || null;
function an(e, ...t) {
  return be.fun(e) ? e(...t) : e;
}
var un = (e, t) => !0 === e || !!(t && e && (be.fun(e) ? e(t) : Pe(e).includes(t))),
  ln = (e, t) => (be.obj(e) ? t && e[t] : e),
  cn = (e, t) => (!0 === e.default ? e[t] : e.default ? e.default[t] : void 0),
  dn = (e) => e,
  hn = (e, t = dn) => {
    let n = fn;
    e.default && !0 !== e.default && ((e = e.default), (n = Object.keys(e)));
    const r = {};
    for (const o of n) {
      const n = t(e[o], o);
      be.und(n) || (r[o] = n);
    }
    return r;
  },
  fn = ["config", "onProps", "onStart", "onChange", "onPause", "onResume", "onRest"],
  pn = {
    config: 1,
    from: 1,
    to: 1,
    ref: 1,
    loop: 1,
    reset: 1,
    pause: 1,
    cancel: 1,
    reverse: 1,
    immediate: 1,
    default: 1,
    delay: 1,
    onProps: 1,
    onStart: 1,
    onChange: 1,
    onPause: 1,
    onResume: 1,
    onRest: 1,
    onResolve: 1,
    items: 1,
    trail: 1,
    sort: 1,
    expires: 1,
    initial: 1,
    enter: 1,
    update: 1,
    leave: 1,
    children: 1,
    onDestroyed: 1,
    keys: 1,
    callId: 1,
    parentId: 1,
  };
function mn(e) {
  const t = (function (e) {
    const t = {};
    let n = 0;
    if (
      (_e(e, (e, r) => {
        pn[r] || ((t[r] = e), n++);
      }),
      n)
    )
      return t;
  })(e);
  if (t) {
    const n = { to: t };
    return (_e(e, (e, r) => r in t || (n[r] = e)), n);
  }
  return { ...e };
}
function gn(e) {
  return (
    (e = gt(e)),
    be.arr(e)
      ? e.map(gn)
      : zt(e)
        ? ge.createStringInterpolator({ range: [0, 1], output: [e, e] })(1)
        : e
  );
}
function yn(e) {
  return be.fun(e) || (be.arr(e) && be.obj(e[0]));
}
var bn = { tension: 170, friction: 26, mass: 1, damping: 1, easing: ht.linear, clamp: !1 },
  vn = class {
    constructor() {
      ((this.velocity = 0), Object.assign(this, bn));
    }
  };
function wn(e, t) {
  if (be.und(t.decay)) {
    const n = !be.und(t.tension) || !be.und(t.friction);
    ((!n && be.und(t.frequency) && be.und(t.damping) && be.und(t.mass)) ||
      ((e.duration = void 0), (e.decay = void 0)),
      n && (e.frequency = void 0));
  } else e.duration = void 0;
}
var _n = [],
  Pn = class {
    constructor() {
      ((this.changed = !1),
        (this.values = _n),
        (this.toValues = null),
        (this.fromValues = _n),
        (this.config = new vn()),
        (this.immediate = !1));
    }
  };
function On(e, { key: t, props: n, defaultProps: r, state: o, actions: i }) {
  return new Promise((s, a) => {
    let u,
      l,
      c = un(n.cancel ?? r?.cancel, t);
    if (c) f();
    else {
      be.und(n.pause) || (o.paused = un(n.pause, t));
      let e = r?.pause;
      (!0 !== e && (e = o.paused || un(e, t)),
        (u = an(n.delay || 0, t)),
        e ? (o.resumeQueue.add(h), i.pause()) : (i.resume(), h()));
    }
    function d() {
      (o.resumeQueue.add(h), o.timeouts.delete(l), l.cancel(), (u = l.time - J.now()));
    }
    function h() {
      u > 0 && !ge.skipAnimation
        ? ((o.delayed = !0), (l = J.setTimeout(f, u)), o.pauseQueue.add(d), o.timeouts.add(l))
        : f();
    }
    function f() {
      (o.delayed && (o.delayed = !1),
        o.pauseQueue.delete(d),
        o.timeouts.delete(l),
        e <= (o.cancelId || 0) && (c = !0));
      try {
        i.start({ ...n, callId: e, cancel: c }, s);
      } catch (t) {
        a(t);
      }
    }
  });
}
var jn = (e, t) =>
    1 == t.length
      ? t[0]
      : t.some((e) => e.cancelled)
        ? kn(e.get())
        : t.every((e) => e.noop)
          ? xn(e.get())
          : Sn(
              e.get(),
              t.every((e) => e.finished),
            ),
  xn = (e) => ({ value: e, noop: !0, finished: !0, cancelled: !1 }),
  Sn = (e, t, n = !1) => ({ value: e, finished: t, cancelled: n }),
  kn = (e) => ({ value: e, cancelled: !0, finished: !1 });
function An(e, t, n, r) {
  const { callId: o, parentId: i, onRest: s } = t,
    { asyncTo: a, promise: u } = n;
  return i || e !== a || t.reset
    ? (n.promise = (async () => {
        ((n.asyncId = o), (n.asyncTo = e));
        const l = hn(t, (e, t) => ("onRest" === t ? void 0 : e));
        let c, d;
        const h = new Promise((e, t) => ((c = e), (d = t))),
          f = (e) => {
            const t = (o <= (n.cancelId || 0) && kn(r)) || (o !== n.asyncId && Sn(r, !1));
            if (t) throw ((e.result = t), d(e), e);
          },
          p = (e, t) => {
            const i = new Vn(),
              s = new Mn();
            return (async () => {
              if (ge.skipAnimation) throw (In(n), (s.result = Sn(r, !1)), d(s), s);
              f(i);
              const a = be.obj(e) ? { ...e } : { ...t, to: e };
              ((a.parentId = o),
                _e(l, (e, t) => {
                  be.und(a[t]) && (a[t] = e);
                }));
              const u = await r.start(a);
              return (
                f(i),
                n.paused &&
                  (await new Promise((e) => {
                    n.resumeQueue.add(e);
                  })),
                u
              );
            })();
          };
        let m;
        if (ge.skipAnimation) return (In(n), Sn(r, !1));
        try {
          let t;
          ((t = be.arr(e)
            ? (async (e) => {
                for (const t of e) await p(t);
              })(e)
            : Promise.resolve(e(p, r.stop.bind(r)))),
            await Promise.all([t.then(c), h]),
            (m = Sn(r.get(), !0, !1)));
        } catch (g) {
          if (g instanceof Vn) m = g.result;
          else {
            if (!(g instanceof Mn)) throw g;
            m = g.result;
          }
        } finally {
          o == n.asyncId &&
            ((n.asyncId = i), (n.asyncTo = i ? a : void 0), (n.promise = i ? u : void 0));
        }
        return (
          be.fun(s) &&
            J.batchedUpdates(() => {
              s(m, r, r.item);
            }),
          m
        );
      })())
    : u;
}
function In(e, t) {
  (Oe(e.timeouts, (e) => e.cancel()),
    e.pauseQueue.clear(),
    e.resumeQueue.clear(),
    (e.asyncId = e.asyncTo = e.promise = void 0),
    t && (e.cancelId = t));
}
var Vn = class extends Error {
    constructor() {
      super(
        "An async animation has been interrupted. You see this error because you forgot to use `await` or `.catch(...)` on its returned promise.",
      );
    }
  },
  Mn = class extends Error {
    constructor() {
      super("SkipAnimationSignal");
    }
  },
  En = (e) => e instanceof Rn,
  Cn = 1,
  Rn = class extends vt {
    constructor() {
      (super(...arguments), (this.id = Cn++), (this._priority = 0));
    }
    get priority() {
      return this._priority;
    }
    set priority(e) {
      this._priority != e && ((this._priority = e), this._onPriorityChange(e));
    }
    get() {
      const e = Ut(this);
      return e && e.getValue();
    }
    to(...e) {
      return ge.to(this, e);
    }
    interpolate(...e) {
      return (
        $t(`${Rt}The "interpolate" function is deprecated in v9 (use "to" instead)`),
        ge.to(this, e)
      );
    }
    toJSON() {
      return this.get();
    }
    observerAdded(e) {
      1 == e && this._attach();
    }
    observerRemoved(e) {
      0 == e && this._detach();
    }
    _attach() {}
    _detach() {}
    _onChange(e, t = !1) {
      bt(this, { type: "change", parent: this, value: e, idle: t });
    }
    _onPriorityChange(e) {
      (this.idle || $e.sort(this), bt(this, { type: "priority", parent: this, priority: e }));
    }
  },
  Fn = Symbol.for("SpringPhase"),
  $n = (e) => (1 & e[Fn]) > 0,
  Tn = (e) => (2 & e[Fn]) > 0,
  zn = (e) => (4 & e[Fn]) > 0,
  qn = (e, t) => (t ? (e[Fn] |= 3) : (e[Fn] &= -3)),
  Nn = (e, t) => (t ? (e[Fn] |= 4) : (e[Fn] &= -5)),
  Dn = class extends Rn {
    constructor(e, t) {
      if (
        (super(),
        (this.animation = new Pn()),
        (this.defaultProps = {}),
        (this._state = {
          paused: !1,
          delayed: !1,
          pauseQueue: new Set(),
          resumeQueue: new Set(),
          timeouts: new Set(),
        }),
        (this._pendingCalls = new Set()),
        (this._lastCallId = 0),
        (this._lastToId = 0),
        (this._memoizedDuration = 0),
        !be.und(e) || !be.und(t))
      ) {
        const n = be.obj(e) ? { ...e } : { ...t, from: e };
        (be.und(n.default) && (n.default = !0), this.start(n));
      }
    }
    get idle() {
      return !(Tn(this) || this._state.asyncTo) || zn(this);
    }
    get goal() {
      return gt(this.animation.to);
    }
    get velocity() {
      const e = Ut(this);
      return e instanceof Zt ? e.lastVelocity || 0 : e.getPayload().map((e) => e.lastVelocity || 0);
    }
    get hasAnimated() {
      return $n(this);
    }
    get isAnimating() {
      return Tn(this);
    }
    get isPaused() {
      return zn(this);
    }
    get isDelayed() {
      return this._state.delayed;
    }
    advance(e) {
      let t = !0,
        n = !1;
      const r = this.animation;
      let { toValues: o } = r;
      const { config: i } = r,
        s = Gt(r.to);
      (!s && mt(r.to) && (o = Pe(gt(r.to))),
        r.values.forEach((a, u) => {
          if (a.done) return;
          const l = a.constructor == Xt ? 1 : s ? s[u].lastPosition : o[u];
          let c = r.immediate,
            d = l;
          if (!c) {
            if (((d = a.lastPosition), i.tension <= 0)) return void (a.done = !0);
            let t = (a.elapsedTime += e);
            const n = r.fromValues[u],
              o = null != a.v0 ? a.v0 : (a.v0 = be.arr(i.velocity) ? i.velocity[u] : i.velocity);
            let s;
            const h = i.precision || (n == l ? 0.005 : Math.min(1, 0.001 * Math.abs(l - n)));
            if (be.und(i.duration))
              if (i.decay) {
                const e = !0 === i.decay ? 0.998 : i.decay,
                  r = Math.exp(-(1 - e) * t);
                ((d = n + (o / (1 - e)) * (1 - r)),
                  (c = Math.abs(a.lastPosition - d) <= h),
                  (s = o * r));
              } else {
                s = null == a.lastVelocity ? o : a.lastVelocity;
                const t = i.restVelocity || h / 10,
                  r = i.clamp ? 0 : i.bounce,
                  u = !be.und(r),
                  f = n == l ? a.v0 > 0 : n < l;
                let p,
                  m = !1;
                const g = 1,
                  y = Math.ceil(e / g);
                for (
                  let e = 0;
                  e < y && ((p = Math.abs(s) > t), p || ((c = Math.abs(l - d) <= h), !c));
                  ++e
                ) {
                  u && ((m = d == l || d > l == f), m && ((s = -s * r), (d = l)));
                  ((s += ((1e-6 * -i.tension * (d - l) + 0.001 * -i.friction * s) / i.mass) * g),
                    (d += s * g));
                }
              }
            else {
              let r = 1;
              (i.duration > 0 &&
                (this._memoizedDuration !== i.duration &&
                  ((this._memoizedDuration = i.duration),
                  a.durationProgress > 0 &&
                    ((a.elapsedTime = i.duration * a.durationProgress), (t = a.elapsedTime += e))),
                (r = (i.progress || 0) + t / this._memoizedDuration),
                (r = r > 1 ? 1 : r < 0 ? 0 : r),
                (a.durationProgress = r)),
                (d = n + i.easing(r) * (l - n)),
                (s = (d - a.lastPosition) / e),
                (c = 1 == r));
            }
            ((a.lastVelocity = s),
              Number.isNaN(d) && (console.warn("Got NaN while animating:", this), (c = !0)));
          }
          (s && !s[u].done && (c = !1),
            c ? (a.done = !0) : (t = !1),
            a.setValue(d, i.round) && (n = !0));
        }));
      const a = Ut(this),
        u = a.getValue();
      if (t) {
        const e = gt(r.to);
        ((u === e && !n) || i.decay
          ? n && i.decay && this._onChange(u)
          : (a.setValue(e), this._onChange(e)),
          this._stop());
      } else n && this._onChange(u);
    }
    set(e) {
      return (
        J.batchedUpdates(() => {
          (this._stop(), this._focus(e), this._set(e));
        }),
        this
      );
    }
    pause() {
      this._update({ pause: !0 });
    }
    resume() {
      this._update({ pause: !1 });
    }
    finish() {
      if (Tn(this)) {
        const { to: e, config: t } = this.animation;
        J.batchedUpdates(() => {
          (this._onStart(), t.decay || this._set(e, !1), this._stop());
        });
      }
      return this;
    }
    update(e) {
      return ((this.queue || (this.queue = [])).push(e), this);
    }
    start(e, t) {
      let n;
      return (
        be.und(e)
          ? ((n = this.queue || []), (this.queue = []))
          : (n = [be.obj(e) ? e : { ...t, to: e }]),
        Promise.all(n.map((e) => this._update(e))).then((e) => jn(this, e))
      );
    }
    stop(e) {
      const { to: t } = this.animation;
      return (
        this._focus(this.get()),
        In(this._state, e && this._lastCallId),
        J.batchedUpdates(() => this._stop(t, e)),
        this
      );
    }
    reset() {
      this._update({ reset: !0 });
    }
    eventObserved(e) {
      "change" == e.type ? this._start() : "priority" == e.type && (this.priority = e.priority + 1);
    }
    _prepareNode(e) {
      const t = this.key || "";
      let { to: n, from: r } = e;
      ((n = be.obj(n) ? n[t] : n),
        (null == n || yn(n)) && (n = void 0),
        (r = be.obj(r) ? r[t] : r),
        null == r && (r = void 0));
      const o = { to: n, from: r };
      return (
        $n(this) ||
          (e.reverse && ([n, r] = [r, n]),
          (r = gt(r)),
          be.und(r) ? Ut(this) || this._set(n) : this._set(r)),
        o
      );
    }
    _update({ ...e }, t) {
      const { key: n, defaultProps: r } = this;
      (e.default &&
        Object.assign(
          r,
          hn(e, (e, t) => (/^on/.test(t) ? ln(e, n) : e)),
        ),
        Wn(this, e, "onProps"),
        Zn(this, "onProps", e, this));
      const o = this._prepareNode(e);
      if (Object.isFrozen(this))
        throw Error(
          "Cannot animate a `SpringValue` object that is frozen. Did you forget to pass your component to `animated(...)` before animating its props?",
        );
      const i = this._state;
      return On(++this._lastCallId, {
        key: n,
        props: e,
        defaultProps: r,
        state: i,
        actions: {
          pause: () => {
            zn(this) ||
              (Nn(this, !0),
              Se(i.pauseQueue),
              Zn(this, "onPause", Sn(this, Bn(this, this.animation.to)), this));
          },
          resume: () => {
            zn(this) &&
              (Nn(this, !1),
              Tn(this) && this._resume(),
              Se(i.resumeQueue),
              Zn(this, "onResume", Sn(this, Bn(this, this.animation.to)), this));
          },
          start: this._merge.bind(this, o),
        },
      }).then((n) => {
        if (e.loop && n.finished && (!t || !n.noop)) {
          const t = Qn(e);
          if (t) return this._update(t, !0);
        }
        return n;
      });
    }
    _merge(e, t, n) {
      if (t.cancel) return (this.stop(!0), n(kn(this)));
      const r = !be.und(e.to),
        o = !be.und(e.from);
      if (r || o) {
        if (!(t.callId > this._lastToId)) return n(kn(this));
        this._lastToId = t.callId;
      }
      const { key: i, defaultProps: s, animation: a } = this,
        { to: u, from: l } = a;
      let { to: c = u, from: d = l } = e;
      (!o || r || (t.default && !be.und(c)) || (c = d), t.reverse && ([c, d] = [d, c]));
      const h = !ve(d, l);
      (h && (a.from = d), (d = gt(d)));
      const f = !ve(c, u);
      f && this._focus(c);
      const p = yn(t.to),
        { config: m } = a,
        { decay: g, velocity: y } = m;
      ((r || o) && (m.velocity = 0),
        t.config &&
          !p &&
          (function (e, t, n) {
            (n && (wn((n = { ...n }), t), (t = { ...n, ...t })), wn(e, t), Object.assign(e, t));
            for (const s in bn) null == e[s] && (e[s] = bn[s]);
            let { frequency: r, damping: o } = e;
            const { mass: i } = e;
            be.und(r) ||
              (r < 0.01 && (r = 0.01),
              o < 0 && (o = 0),
              (e.tension = Math.pow((2 * Math.PI) / r, 2) * i),
              (e.friction = (4 * Math.PI * o * i) / r));
          })(m, an(t.config, i), t.config !== s.config ? an(s.config, i) : void 0));
      let b = Ut(this);
      if (!b || be.und(c)) return n(Sn(this, !0));
      const v = be.und(t.reset) ? o && !t.default : !be.und(d) && un(t.reset, i),
        w = v ? d : this.get(),
        _ = gn(c),
        P = be.num(_) || be.arr(_) || zt(_),
        O = !p && (!P || un(s.immediate || t.immediate, i));
      if (f) {
        const e = tn(c);
        if (e !== b.constructor) {
          if (!O)
            throw Error(
              `Cannot animate between ${b.constructor.name} and ${e.name}, as the "to" prop suggests`,
            );
          b = this._set(_);
        }
      }
      const j = b.constructor;
      let x = mt(c),
        S = !1;
      if (!x) {
        const e = v || (!$n(this) && h);
        ((f || e) && ((S = ve(gn(w), _)), (x = !S)),
          ((ve(a.immediate, O) || O) && ve(m.decay, g) && ve(m.velocity, y)) || (x = !0));
      }
      if (
        (S && Tn(this) && (a.changed && !v ? (x = !0) : x || this._stop(u)),
        !p &&
          ((x || mt(u)) &&
            ((a.values = b.getPayload()), (a.toValues = mt(c) ? null : j == Xt ? [1] : Pe(_))),
          a.immediate != O && ((a.immediate = O), O || v || this._set(u)),
          x))
      ) {
        const { onRest: e } = a;
        we(Gn, (e) => Wn(this, t, e));
        const r = Sn(this, Bn(this, u));
        (Se(this._pendingCalls, r),
          this._pendingCalls.add(n),
          a.changed &&
            J.batchedUpdates(() => {
              ((a.changed = !v), e?.(r, this), v ? an(s.onRest, r) : a.onStart?.(r, this));
            }));
      }
      (v && this._set(w),
        p
          ? n(An(t.to, t, this._state, this))
          : x
            ? this._start()
            : Tn(this) && !f
              ? this._pendingCalls.add(n)
              : n(xn(w)));
    }
    _focus(e) {
      const t = this.animation;
      e !== t.to && (yt(this) && this._detach(), (t.to = e), yt(this) && this._attach());
    }
    _attach() {
      let e = 0;
      const { to: t } = this.animation;
      (mt(t) && (_t(t, this), En(t) && (e = t.priority + 1)), (this.priority = e));
    }
    _detach() {
      const { to: e } = this.animation;
      mt(e) && Pt(e, this);
    }
    _set(e, t = !0) {
      const n = gt(e);
      if (!be.und(n)) {
        const e = Ut(this);
        if (!e || !ve(n, e.getValue())) {
          const r = tn(n);
          (e && e.constructor == r ? e.setValue(n) : Kt(this, r.create(n)),
            e &&
              J.batchedUpdates(() => {
                this._onChange(n, t);
              }));
        }
      }
      return Ut(this);
    }
    _onStart() {
      const e = this.animation;
      e.changed || ((e.changed = !0), Zn(this, "onStart", Sn(this, Bn(this, e.to)), this));
    }
    _onChange(e, t) {
      (t || (this._onStart(), an(this.animation.onChange, e, this)),
        an(this.defaultProps.onChange, e, this),
        super._onChange(e, t));
    }
    _start() {
      const e = this.animation;
      (Ut(this).reset(gt(e.to)),
        e.immediate || (e.fromValues = e.values.map((e) => e.lastPosition)),
        Tn(this) || (qn(this, !0), zn(this) || this._resume()));
    }
    _resume() {
      ge.skipAnimation ? this.finish() : $e.start(this);
    }
    _stop(e, t) {
      if (Tn(this)) {
        qn(this, !1);
        const n = this.animation;
        (we(n.values, (e) => {
          e.done = !0;
        }),
          n.toValues && (n.onChange = n.onPause = n.onResume = void 0),
          bt(this, { type: "idle", parent: this }));
        const r = t ? kn(this.get()) : Sn(this.get(), Bn(this, e ?? n.to));
        (Se(this._pendingCalls, r), n.changed && ((n.changed = !1), Zn(this, "onRest", r, this)));
      }
    }
  };
function Bn(e, t) {
  const n = gn(t);
  return ve(gn(e.get()), n);
}
function Qn(e, t = e.loop, n = e.to) {
  const r = an(t);
  if (r) {
    const o = !0 !== r && mn(r),
      i = (o || e).reverse,
      s = !o || o.reset;
    return Ln({
      ...e,
      loop: t,
      default: !1,
      pause: void 0,
      to: !i || yn(n) ? n : void 0,
      from: s ? e.from : void 0,
      reset: s,
      ...o,
    });
  }
}
function Ln(e) {
  const { to: t, from: n } = (e = mn(e)),
    r = new Set();
  return (
    be.obj(t) && Kn(t, r),
    be.obj(n) && Kn(n, r),
    (e.keys = r.size ? Array.from(r) : null),
    e
  );
}
function Un(e) {
  const t = Ln(e);
  return (be.und(t.default) && (t.default = hn(t)), t);
}
function Kn(e, t) {
  _e(e, (e, n) => null != e && t.add(n));
}
var Gn = ["onStart", "onRest", "onChange", "onPause", "onResume"];
function Wn(e, t, n) {
  e.animation[n] = t[n] !== cn(t, n) ? ln(t[n], e.key) : void 0;
}
function Zn(e, t, ...n) {
  (e.animation[t]?.(...n), e.defaultProps[t]?.(...n));
}
var Xn = ["onStart", "onChange", "onRest"],
  Yn = 1,
  Jn = class {
    constructor(e, t) {
      ((this.id = Yn++),
        (this.springs = {}),
        (this.queue = []),
        (this._lastAsyncId = 0),
        (this._active = new Set()),
        (this._changed = new Set()),
        (this._started = !1),
        (this._state = {
          paused: !1,
          pauseQueue: new Set(),
          resumeQueue: new Set(),
          timeouts: new Set(),
        }),
        (this._events = { onStart: new Map(), onChange: new Map(), onRest: new Map() }),
        (this._onFrame = this._onFrame.bind(this)),
        t && (this._flush = t),
        e && this.start({ default: !0, ...e }));
    }
    get idle() {
      return (
        !this._state.asyncTo &&
        Object.values(this.springs).every((e) => e.idle && !e.isDelayed && !e.isPaused)
      );
    }
    get item() {
      return this._item;
    }
    set item(e) {
      this._item = e;
    }
    get() {
      const e = {};
      return (this.each((t, n) => (e[n] = t.get())), e);
    }
    set(e) {
      for (const t in e) {
        const n = e[t];
        be.und(n) || this.springs[t].set(n);
      }
    }
    update(e) {
      return (e && this.queue.push(Ln(e)), this);
    }
    start(e) {
      let { queue: t } = this;
      return (
        e ? (t = Pe(e).map(Ln)) : (this.queue = []),
        this._flush ? this._flush(this, t) : (ir(this, t), Hn(this, t))
      );
    }
    stop(e, t) {
      if ((e !== !!e && (t = e), t)) {
        const n = this.springs;
        we(Pe(t), (t) => n[t].stop(!!e));
      } else (In(this._state, this._lastAsyncId), this.each((t) => t.stop(!!e)));
      return this;
    }
    pause(e) {
      if (be.und(e)) this.start({ pause: !0 });
      else {
        const t = this.springs;
        we(Pe(e), (e) => t[e].pause());
      }
      return this;
    }
    resume(e) {
      if (be.und(e)) this.start({ pause: !1 });
      else {
        const t = this.springs;
        we(Pe(e), (e) => t[e].resume());
      }
      return this;
    }
    each(e) {
      _e(this.springs, e);
    }
    _onFrame() {
      const { onStart: e, onChange: t, onRest: n } = this._events,
        r = this._active.size > 0,
        o = this._changed.size > 0;
      ((r && !this._started) || (o && !this._started)) &&
        ((this._started = !0),
        Oe(e, ([e, t]) => {
          ((t.value = this.get()), e(t, this, this._item));
        }));
      const i = !r && this._started,
        s = o || (i && n.size) ? this.get() : null;
      (o &&
        t.size &&
        Oe(t, ([e, t]) => {
          ((t.value = s), e(t, this, this._item));
        }),
        i &&
          ((this._started = !1),
          Oe(n, ([e, t]) => {
            ((t.value = s), e(t, this, this._item));
          })));
    }
    eventObserved(e) {
      if ("change" == e.type) (this._changed.add(e.parent), e.idle || this._active.add(e.parent));
      else {
        if ("idle" != e.type) return;
        this._active.delete(e.parent);
      }
      J.onFrame(this._onFrame);
    }
  };
function Hn(e, t) {
  return Promise.all(t.map((t) => er(e, t))).then((t) => jn(e, t));
}
async function er(e, t, n) {
  const { keys: r, to: o, from: i, loop: s, onRest: a, onResolve: u } = t,
    l = be.obj(t.default) && t.default;
  (s && (t.loop = !1), !1 === o && (t.to = null), !1 === i && (t.from = null));
  const c = be.arr(o) || be.fun(o) ? o : void 0;
  c
    ? ((t.to = void 0), (t.onRest = void 0), l && (l.onRest = void 0))
    : we(Xn, (n) => {
        const r = t[n];
        if (be.fun(r)) {
          const o = e._events[n];
          ((t[n] = ({ finished: e, cancelled: t }) => {
            const n = o.get(r);
            n
              ? (e || (n.finished = !1), t && (n.cancelled = !0))
              : o.set(r, { value: null, finished: e || !1, cancelled: t || !1 });
          }),
            l && (l[n] = t[n]));
        }
      });
  const d = e._state;
  t.pause === !d.paused
    ? ((d.paused = t.pause), Se(t.pause ? d.pauseQueue : d.resumeQueue))
    : d.paused && (t.pause = !0);
  const h = (r || Object.keys(e.springs)).map((n) => e.springs[n].start(t)),
    f = !0 === t.cancel || !0 === cn(t, "cancel");
  ((c || (f && d.asyncId)) &&
    h.push(
      On(++e._lastAsyncId, {
        props: t,
        state: d,
        actions: {
          pause: ye,
          resume: ye,
          start(t, n) {
            f ? (In(d, e._lastAsyncId), n(kn(e))) : ((t.onRest = a), n(An(c, t, d, e)));
          },
        },
      }),
    ),
    d.paused &&
      (await new Promise((e) => {
        d.resumeQueue.add(e);
      })));
  const p = jn(e, await Promise.all(h));
  if (s && p.finished && (!n || !p.noop)) {
    const n = Qn(t, s, o);
    if (n) return (ir(e, [n]), er(e, n, !0));
  }
  return (u && J.batchedUpdates(() => u(p, e, e.item)), p);
}
function tr(e, t) {
  const n = { ...e.springs };
  return (
    t &&
      we(Pe(t), (e) => {
        (be.und(e.keys) && (e = Ln(e)),
          be.obj(e.to) || (e = { ...e, to: void 0 }),
          or(n, e, (e) => rr(e)));
      }),
    nr(e, n),
    n
  );
}
function nr(e, t) {
  _e(t, (t, n) => {
    e.springs[n] || ((e.springs[n] = t), _t(t, e));
  });
}
function rr(e, t) {
  const n = new Dn();
  return ((n.key = e), t && _t(n, t), n);
}
function or(e, t, n) {
  t.keys &&
    we(t.keys, (r) => {
      (e[r] || (e[r] = n(r)))._prepareNode(t);
    });
}
function ir(e, t) {
  we(t, (t) => {
    or(e.springs, t, (t) => rr(t, e));
  });
}
var sr,
  ar,
  ur = ({ children: e, ...t }) => {
    const n = (0, V.useContext)(lr),
      r = t.pause || !!n.pause,
      o = t.immediate || !!n.immediate;
    t = (function (e, t) {
      const [n] = (0, V.useState)(() => ({ inputs: t, result: e() })),
        r = (0, V.useRef)(),
        o = r.current;
      let i = o;
      return (
        i
          ? Boolean(
              t &&
              i.inputs &&
              (function (e, t) {
                if (e.length !== t.length) return !1;
                for (let n = 0; n < e.length; n++) if (e[n] !== t[n]) return !1;
                return !0;
              })(t, i.inputs),
            ) || (i = { inputs: t, result: e() })
          : (i = n),
        (0, V.useEffect)(() => {
          ((r.current = i), o == n && (n.inputs = n.result = void 0));
        }, [i]),
        i.result
      );
    })(() => ({ pause: r, immediate: o }), [r, o]);
    const { Provider: i } = lr;
    return V.createElement(i, { value: t }, e);
  },
  lr =
    ((sr = ur),
    (ar = {}),
    Object.assign(sr, V.createContext(ar)),
    (sr.Provider._context = sr),
    (sr.Consumer._context = sr),
    sr);
((ur.Provider = lr.Provider), (ur.Consumer = lr.Consumer));
var cr = () => {
  const e = [],
    t = function (t) {
      Tt(
        `${Rt}Directly calling start instead of using the api object is deprecated in v9 (use ".start" instead), this will be removed in later 0.X.0 versions`,
      );
      const r = [];
      return (
        we(e, (e, o) => {
          if (be.und(t)) r.push(e.start());
          else {
            const i = n(t, e, o);
            i && r.push(e.start(i));
          }
        }),
        r
      );
    };
  ((t.current = e),
    (t.add = function (t) {
      e.includes(t) || e.push(t);
    }),
    (t.delete = function (t) {
      const n = e.indexOf(t);
      ~n && e.splice(n, 1);
    }),
    (t.pause = function () {
      return (we(e, (e) => e.pause(...arguments)), this);
    }),
    (t.resume = function () {
      return (we(e, (e) => e.resume(...arguments)), this);
    }),
    (t.set = function (t) {
      we(e, (e, n) => {
        const r = be.fun(t) ? t(n, e) : t;
        r && e.set(r);
      });
    }),
    (t.start = function (t) {
      const n = [];
      return (
        we(e, (e, r) => {
          if (be.und(t)) n.push(e.start());
          else {
            const o = this._getProps(t, e, r);
            o && n.push(e.start(o));
          }
        }),
        n
      );
    }),
    (t.stop = function () {
      return (we(e, (e) => e.stop(...arguments)), this);
    }),
    (t.update = function (t) {
      return (we(e, (e, n) => e.update(this._getProps(t, e, n))), this);
    }));
  const n = function (e, t, n) {
    return be.fun(e) ? e(n, t) : e;
  };
  return ((t._getProps = n), t);
};
function dr(e, t) {
  const n = be.fun(e),
    [[r], o] = (function (e, t, n) {
      const r = be.fun(t) && t;
      r && !n && (n = []);
      const o = (0, V.useMemo)(() => (r || 3 == arguments.length ? cr() : void 0), []),
        i = (0, V.useRef)(0),
        s = Nt(),
        a = (0, V.useMemo)(
          () => ({
            ctrls: [],
            queue: [],
            flush(e, t) {
              const n = tr(e, t);
              return i.current > 0 && !a.queue.length && !Object.keys(n).some((t) => !e.springs[t])
                ? Hn(e, t)
                : new Promise((r) => {
                    (nr(e, n),
                      a.queue.push(() => {
                        r(Hn(e, t));
                      }),
                      s());
                  });
            },
          }),
          [],
        ),
        u = (0, V.useRef)([...a.ctrls]),
        l = [],
        c = Qt(e) || 0;
      function d(e, n) {
        for (let o = e; o < n; o++) {
          const e = u.current[o] || (u.current[o] = new Jn(null, a.flush)),
            n = r ? r(o, e) : t[o];
          n && (l[o] = Un(n));
        }
      }
      ((0, V.useMemo)(() => {
        (we(u.current.slice(e, c), (e) => {
          (!(function (e, t) {
            (e.ref?.delete(e), t?.delete(e));
          })(e, o),
            e.stop(!0));
        }),
          (u.current.length = e),
          d(c, e));
      }, [e]),
        (0, V.useMemo)(() => {
          d(0, Math.min(c, e));
        }, n));
      const h = u.current.map((e, t) => tr(e, l[t])),
        f = (0, V.useContext)(ur),
        p =
          f !== Qt(f) &&
          (function (e) {
            for (const t in e) return !0;
            return !1;
          })(f);
      (qt(() => {
        (i.current++, (a.ctrls = u.current));
        const { queue: e } = a;
        (e.length && ((a.queue = []), we(e, (e) => e())),
          we(u.current, (e, t) => {
            (o?.add(e), p && e.start({ default: f }));
            const n = l[t];
            n &&
              ((function (e, t) {
                t && e.ref !== t && (e.ref?.delete(e), t.add(e), (e.ref = t));
              })(e, n.ref),
              e.ref ? e.queue.push(n) : e.start(n));
          }));
      }),
        Dt(() => () => {
          we(a.ctrls, (e) => e.stop(!0));
        }));
      const m = h.map((e) => ({ ...e }));
      return o ? [m, o] : m;
    })(1, n ? e : [e], n ? t || [] : t);
  return n || 2 == arguments.length ? [r, o] : r;
}
var hr = class extends Rn {
  constructor(e, t) {
    (super(),
      (this.source = e),
      (this.idle = !0),
      (this._active = new Set()),
      (this.calc = it(...t)));
    const n = this._get(),
      r = tn(n);
    Kt(this, r.create(n));
  }
  advance(e) {
    const t = this._get();
    (ve(t, this.get()) || (Ut(this).setValue(t), this._onChange(t, this.idle)),
      !this.idle && pr(this._active) && mr(this));
  }
  _get() {
    const e = be.arr(this.source) ? this.source.map(gt) : Pe(gt(this.source));
    return this.calc(...e);
  }
  _start() {
    this.idle &&
      !pr(this._active) &&
      ((this.idle = !1),
      we(Gt(this), (e) => {
        e.done = !1;
      }),
      ge.skipAnimation ? (J.batchedUpdates(() => this.advance()), mr(this)) : $e.start(this));
  }
  _attach() {
    let e = 1;
    (we(Pe(this.source), (t) => {
      (mt(t) && _t(t, this),
        En(t) && (t.idle || this._active.add(t), (e = Math.max(e, t.priority + 1))));
    }),
      (this.priority = e),
      this._start());
  }
  _detach() {
    (we(Pe(this.source), (e) => {
      mt(e) && Pt(e, this);
    }),
      this._active.clear(),
      mr(this));
  }
  eventObserved(e) {
    "change" == e.type
      ? e.idle
        ? this.advance()
        : (this._active.add(e.parent), this._start())
      : "idle" == e.type
        ? this._active.delete(e.parent)
        : "priority" == e.type &&
          (this.priority = Pe(this.source).reduce(
            (e, t) => Math.max(e, (En(t) ? t.priority : 0) + 1),
            0,
          ));
  }
};
function fr(e) {
  return !1 !== e.idle;
}
function pr(e) {
  return !e.size || Array.from(e).every(fr);
}
function mr(e) {
  e.idle ||
    ((e.idle = !0),
    we(Gt(e), (e) => {
      e.done = !0;
    }),
    bt(e, { type: "idle", parent: e }));
}
ge.assign({ createStringInterpolator: Ct, to: (e, t) => new hr(e, t) });
$e.advance;
var gr = /^--/;
function yr(e, t) {
  return null == t || "boolean" == typeof t || "" === t
    ? ""
    : "number" != typeof t || 0 === t || gr.test(e) || (vr.hasOwnProperty(e) && vr[e])
      ? ("" + t).trim()
      : t + "px";
}
var br = {};
var vr = {
    animationIterationCount: !0,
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
    strokeWidth: !0,
  },
  wr = ["Webkit", "Ms", "Moz", "O"];
vr = Object.keys(vr).reduce(
  (e, t) => (
    wr.forEach((n) => (e[((e, t) => e + t.charAt(0).toUpperCase() + t.substring(1))(n, t)] = e[t])),
    e
  ),
  vr,
);
var _r = /^(matrix|translate|scale|rotate|skew)/,
  Pr = /^(translate)/,
  Or = /^(rotate|skew)/,
  jr = (e, t) => (be.num(e) && 0 !== e ? e + t : e),
  xr = (e, t) => (be.arr(e) ? e.every((e) => xr(e, t)) : be.num(e) ? e === t : parseFloat(e) === t),
  Sr = class extends Jt {
    constructor({ x: e, y: t, z: n, ...r }) {
      const o = [],
        i = [];
      ((e || t || n) &&
        (o.push([e || 0, t || 0, n || 0]),
        i.push((e) => [`translate3d(${e.map((e) => jr(e, "px")).join(",")})`, xr(e, 0)])),
        _e(r, (e, t) => {
          if ("transform" === t) (o.push([e || ""]), i.push((e) => [e, "" === e]));
          else if (_r.test(t)) {
            if ((delete r[t], be.und(e))) return;
            const n = Pr.test(t) ? "px" : Or.test(t) ? "deg" : "";
            (o.push(Pe(e)),
              i.push(
                "rotate3d" === t
                  ? ([e, t, r, o]) => [`rotate3d(${e},${t},${r},${jr(o, n)})`, xr(o, 0)]
                  : (e) => [
                      `${t}(${e.map((e) => jr(e, n)).join(",")})`,
                      xr(e, t.startsWith("scale") ? 1 : 0),
                    ],
              ));
          }
        }),
        o.length && (r.transform = new kr(o, i)),
        super(r));
    }
  },
  kr = class extends vt {
    constructor(e, t) {
      (super(), (this.inputs = e), (this.transforms = t), (this._value = null));
    }
    get() {
      return this._value || (this._value = this._get());
    }
    _get() {
      let e = "",
        t = !0;
      return (
        we(this.inputs, (n, r) => {
          const o = gt(n[0]),
            [i, s] = this.transforms[r](be.arr(o) ? o : n.map(gt));
          ((e += " " + i), (t = t && s));
        }),
        t ? "none" : e
      );
    }
    observerAdded(e) {
      1 == e && we(this.inputs, (e) => we(e, (e) => mt(e) && _t(e, this)));
    }
    observerRemoved(e) {
      0 == e && we(this.inputs, (e) => we(e, (e) => mt(e) && Pt(e, this)));
    }
    eventObserved(e) {
      ("change" == e.type && (this._value = null), bt(this, e));
    }
  };
ge.assign({
  batchedUpdates: M.unstable_batchedUpdates,
  createStringInterpolator: Ct,
  colors: {
    transparent: 0,
    aliceblue: 4042850303,
    antiquewhite: 4209760255,
    aqua: 16777215,
    aquamarine: 2147472639,
    azure: 4043309055,
    beige: 4126530815,
    bisque: 4293182719,
    black: 255,
    blanchedalmond: 4293643775,
    blue: 65535,
    blueviolet: 2318131967,
    brown: 2771004159,
    burlywood: 3736635391,
    burntsienna: 3934150143,
    cadetblue: 1604231423,
    chartreuse: 2147418367,
    chocolate: 3530104575,
    coral: 4286533887,
    cornflowerblue: 1687547391,
    cornsilk: 4294499583,
    crimson: 3692313855,
    cyan: 16777215,
    darkblue: 35839,
    darkcyan: 9145343,
    darkgoldenrod: 3095792639,
    darkgray: 2846468607,
    darkgreen: 6553855,
    darkgrey: 2846468607,
    darkkhaki: 3182914559,
    darkmagenta: 2332068863,
    darkolivegreen: 1433087999,
    darkorange: 4287365375,
    darkorchid: 2570243327,
    darkred: 2332033279,
    darksalmon: 3918953215,
    darkseagreen: 2411499519,
    darkslateblue: 1211993087,
    darkslategray: 793726975,
    darkslategrey: 793726975,
    darkturquoise: 13554175,
    darkviolet: 2483082239,
    deeppink: 4279538687,
    deepskyblue: 12582911,
    dimgray: 1768516095,
    dimgrey: 1768516095,
    dodgerblue: 512819199,
    firebrick: 2988581631,
    floralwhite: 4294635775,
    forestgreen: 579543807,
    fuchsia: 4278255615,
    gainsboro: 3705462015,
    ghostwhite: 4177068031,
    gold: 4292280575,
    goldenrod: 3668254975,
    gray: 2155905279,
    green: 8388863,
    greenyellow: 2919182335,
    grey: 2155905279,
    honeydew: 4043305215,
    hotpink: 4285117695,
    indianred: 3445382399,
    indigo: 1258324735,
    ivory: 4294963455,
    khaki: 4041641215,
    lavender: 3873897215,
    lavenderblush: 4293981695,
    lawngreen: 2096890111,
    lemonchiffon: 4294626815,
    lightblue: 2916673279,
    lightcoral: 4034953471,
    lightcyan: 3774873599,
    lightgoldenrodyellow: 4210742015,
    lightgray: 3553874943,
    lightgreen: 2431553791,
    lightgrey: 3553874943,
    lightpink: 4290167295,
    lightsalmon: 4288707327,
    lightseagreen: 548580095,
    lightskyblue: 2278488831,
    lightslategray: 2005441023,
    lightslategrey: 2005441023,
    lightsteelblue: 2965692159,
    lightyellow: 4294959359,
    lime: 16711935,
    limegreen: 852308735,
    linen: 4210091775,
    magenta: 4278255615,
    maroon: 2147483903,
    mediumaquamarine: 1724754687,
    mediumblue: 52735,
    mediumorchid: 3126187007,
    mediumpurple: 2473647103,
    mediumseagreen: 1018393087,
    mediumslateblue: 2070474495,
    mediumspringgreen: 16423679,
    mediumturquoise: 1221709055,
    mediumvioletred: 3340076543,
    midnightblue: 421097727,
    mintcream: 4127193855,
    mistyrose: 4293190143,
    moccasin: 4293178879,
    navajowhite: 4292783615,
    navy: 33023,
    oldlace: 4260751103,
    olive: 2155872511,
    olivedrab: 1804477439,
    orange: 4289003775,
    orangered: 4282712319,
    orchid: 3664828159,
    palegoldenrod: 4008225535,
    palegreen: 2566625535,
    paleturquoise: 2951671551,
    palevioletred: 3681588223,
    papayawhip: 4293907967,
    peachpuff: 4292524543,
    peru: 3448061951,
    pink: 4290825215,
    plum: 3718307327,
    powderblue: 2967529215,
    purple: 2147516671,
    rebeccapurple: 1714657791,
    red: 4278190335,
    rosybrown: 3163525119,
    royalblue: 1097458175,
    saddlebrown: 2336560127,
    salmon: 4202722047,
    sandybrown: 4104413439,
    seagreen: 780883967,
    seashell: 4294307583,
    sienna: 2689740287,
    silver: 3233857791,
    skyblue: 2278484991,
    slateblue: 1784335871,
    slategray: 1887473919,
    slategrey: 1887473919,
    snow: 4294638335,
    springgreen: 16744447,
    steelblue: 1182971135,
    tan: 3535047935,
    teal: 8421631,
    thistle: 3636451583,
    tomato: 4284696575,
    turquoise: 1088475391,
    violet: 4001558271,
    wheat: 4125012991,
    white: 4294967295,
    whitesmoke: 4126537215,
    yellow: 4294902015,
    yellowgreen: 2597139199,
  },
});
var Ar = ((
    e,
    {
      applyAnimatedValues: t = () => !1,
      createAnimatedStyle: n = (e) => new Jt(e),
      getComponentProps: r = (e) => e,
    } = {},
  ) => {
    const o = { applyAnimatedValues: t, createAnimatedStyle: n, getComponentProps: r },
      i = (e) => {
        const t = sn(e) || "Anonymous";
        return (
          ((e = be.str(e) ? i[e] || (i[e] = nn(e, o)) : e[on] || (e[on] = nn(e, o))).displayName =
            `Animated(${t})`),
          e
        );
      };
    return (
      _e(e, (t, n) => {
        (be.arr(e) && (n = sn(t)), (i[n] = i(t)));
      }),
      { animated: i }
    );
  })(
    [
      "a",
      "abbr",
      "address",
      "area",
      "article",
      "aside",
      "audio",
      "b",
      "base",
      "bdi",
      "bdo",
      "big",
      "blockquote",
      "body",
      "br",
      "button",
      "canvas",
      "caption",
      "cite",
      "code",
      "col",
      "colgroup",
      "data",
      "datalist",
      "dd",
      "del",
      "details",
      "dfn",
      "dialog",
      "div",
      "dl",
      "dt",
      "em",
      "embed",
      "fieldset",
      "figcaption",
      "figure",
      "footer",
      "form",
      "h1",
      "h2",
      "h3",
      "h4",
      "h5",
      "h6",
      "head",
      "header",
      "hgroup",
      "hr",
      "html",
      "i",
      "iframe",
      "img",
      "input",
      "ins",
      "kbd",
      "keygen",
      "label",
      "legend",
      "li",
      "link",
      "main",
      "map",
      "mark",
      "menu",
      "menuitem",
      "meta",
      "meter",
      "nav",
      "noscript",
      "object",
      "ol",
      "optgroup",
      "option",
      "output",
      "p",
      "param",
      "picture",
      "pre",
      "progress",
      "q",
      "rp",
      "rt",
      "ruby",
      "s",
      "samp",
      "script",
      "section",
      "select",
      "small",
      "source",
      "span",
      "strong",
      "style",
      "sub",
      "summary",
      "sup",
      "table",
      "tbody",
      "td",
      "textarea",
      "tfoot",
      "th",
      "thead",
      "time",
      "title",
      "tr",
      "track",
      "u",
      "ul",
      "var",
      "video",
      "wbr",
      "circle",
      "clipPath",
      "defs",
      "ellipse",
      "foreignObject",
      "g",
      "image",
      "line",
      "linearGradient",
      "mask",
      "path",
      "pattern",
      "polygon",
      "polyline",
      "radialGradient",
      "rect",
      "stop",
      "svg",
      "text",
      "tspan",
    ],
    {
      applyAnimatedValues: function (e, t) {
        if (!e.nodeType || !e.setAttribute) return !1;
        const n = "filter" === e.nodeName || (e.parentNode && "filter" === e.parentNode.nodeName),
          {
            className: r,
            style: o,
            children: i,
            scrollTop: s,
            scrollLeft: a,
            viewBox: u,
            ...l
          } = t,
          c = Object.values(l),
          d = Object.keys(l).map((t) =>
            n || e.hasAttribute(t)
              ? t
              : br[t] || (br[t] = t.replace(/([A-Z])/g, (e) => "-" + e.toLowerCase())),
          );
        void 0 !== i && (e.textContent = i);
        for (const h in o)
          if (o.hasOwnProperty(h)) {
            const t = yr(h, o[h]);
            gr.test(h) ? e.style.setProperty(h, t) : (e.style[h] = t);
          }
        (d.forEach((t, n) => {
          e.setAttribute(t, c[n]);
        }),
          void 0 !== r && (e.className = r),
          void 0 !== s && (e.scrollTop = s),
          void 0 !== a && (e.scrollLeft = a),
          void 0 !== u && e.setAttribute("viewBox", u));
      },
      createAnimatedStyle: (e) => new Sr(e),
      getComponentProps: ({ scrollTop: e, scrollLeft: t, ...n }) => n,
    },
  ).animated,
  Ir = Symbol.for("@ts-pattern/matcher"),
  Vr = Symbol.for("@ts-pattern/isVariadic"),
  Mr = "@ts-pattern/anonymous-select-key",
  Er = (e) => Boolean(e && "object" == typeof e),
  Cr = (e) => e && !!e[Ir],
  Rr = (e, t, n) => {
    if (Cr(e)) {
      const { matched: r, selections: o } = e[Ir]().match(t);
      return (r && o && Object.keys(o).forEach((e) => n(e, o[e])), r);
    }
    if (Er(e)) {
      if (!Er(t)) return !1;
      if (Array.isArray(e)) {
        if (!Array.isArray(t)) return !1;
        let r = [],
          o = [],
          i = [];
        for (const t of e.keys()) {
          const n = e[t];
          Cr(n) && n[Vr] ? i.push(n) : i.length ? o.push(n) : r.push(n);
        }
        if (i.length) {
          if (i.length > 1)
            throw new Error(
              "Pattern error: Using `...P.array(...)` several times in a single pattern is not allowed.",
            );
          if (t.length < r.length + o.length) return !1;
          const e = t.slice(0, r.length),
            s = 0 === o.length ? [] : t.slice(-o.length),
            a = t.slice(r.length, 0 === o.length ? 1 / 0 : -o.length);
          return (
            r.every((t, r) => Rr(t, e[r], n)) &&
            o.every((e, t) => Rr(e, s[t], n)) &&
            (0 === i.length || Rr(i[0], a, n))
          );
        }
        return e.length === t.length && e.every((e, r) => Rr(e, t[r], n));
      }
      return Reflect.ownKeys(e).every((r) => {
        const o = e[r];
        return (r in t || (Cr((i = o)) && "optional" === i[Ir]().matcherType)) && Rr(o, t[r], n);
        var i;
      });
    }
    return Object.is(t, e);
  },
  Fr = (e) => {
    var t, n, r;
    return Er(e)
      ? Cr(e)
        ? null != (t = null == (n = (r = e[Ir]()).getSelectionKeys) ? void 0 : n.call(r))
          ? t
          : []
        : Array.isArray(e)
          ? $r(e, Fr)
          : $r(Object.values(e), Fr)
      : [];
  },
  $r = (e, t) => e.reduce((e, n) => e.concat(t(n)), []);
function Tr(e) {
  return Object.assign(e, {
    optional: () => zr(e),
    and: (t) => qr(e, t),
    or: (t) => Nr(e, t),
    select: (t) => (void 0 === t ? Br(e) : Br(t, e)),
  });
}
function zr(e) {
  return Tr({
    [Ir]: () => ({
      match: (t) => {
        let n = {};
        const r = (e, t) => {
          n[e] = t;
        };
        return void 0 === t
          ? (Fr(e).forEach((e) => r(e, void 0)), { matched: !0, selections: n })
          : { matched: Rr(e, t, r), selections: n };
      },
      getSelectionKeys: () => Fr(e),
      matcherType: "optional",
    }),
  });
}
function qr(...e) {
  return Tr({
    [Ir]: () => ({
      match: (t) => {
        let n = {};
        const r = (e, t) => {
          n[e] = t;
        };
        return { matched: e.every((e) => Rr(e, t, r)), selections: n };
      },
      getSelectionKeys: () => $r(e, Fr),
      matcherType: "and",
    }),
  });
}
function Nr(...e) {
  return Tr({
    [Ir]: () => ({
      match: (t) => {
        let n = {};
        const r = (e, t) => {
          n[e] = t;
        };
        return (
          $r(e, Fr).forEach((e) => r(e, void 0)),
          { matched: e.some((e) => Rr(e, t, r)), selections: n }
        );
      },
      getSelectionKeys: () => $r(e, Fr),
      matcherType: "or",
    }),
  });
}
function Dr(e) {
  return { [Ir]: () => ({ match: (t) => ({ matched: Boolean(e(t)) }) }) };
}
function Br(...e) {
  const t = "string" == typeof e[0] ? e[0] : void 0,
    n = 2 === e.length ? e[1] : "string" == typeof e[0] ? void 0 : e[0];
  return Tr({
    [Ir]: () => ({
      match: (e) => {
        let r = { [null != t ? t : Mr]: e };
        return {
          matched:
            void 0 === n ||
            Rr(n, e, (e, t) => {
              r[e] = t;
            }),
          selections: r,
        };
      },
      getSelectionKeys: () => [null != t ? t : Mr].concat(void 0 === n ? [] : Fr(n)),
    }),
  });
}
function Qr(e) {
  return !0;
}
function Lr(e) {
  return "number" == typeof e;
}
function Ur(e) {
  return "string" == typeof e;
}
function Kr(e) {
  return "bigint" == typeof e;
}
(Tr(Dr(Qr)), Tr(Dr(Qr)));
var Gr = (e) =>
    Object.assign(Tr(e), {
      startsWith: (t) => {
        return Gr(qr(e, ((n = t), Dr((e) => Ur(e) && e.startsWith(n)))));
        var n;
      },
      endsWith: (t) => {
        return Gr(qr(e, ((n = t), Dr((e) => Ur(e) && e.endsWith(n)))));
        var n;
      },
      minLength: (t) => Gr(qr(e, ((e) => Dr((t) => Ur(t) && t.length >= e))(t))),
      length: (t) => Gr(qr(e, ((e) => Dr((t) => Ur(t) && t.length === e))(t))),
      maxLength: (t) => Gr(qr(e, ((e) => Dr((t) => Ur(t) && t.length <= e))(t))),
      includes: (t) => {
        return Gr(qr(e, ((n = t), Dr((e) => Ur(e) && e.includes(n)))));
        var n;
      },
      regex: (t) => {
        return Gr(qr(e, ((n = t), Dr((e) => Ur(e) && Boolean(e.match(n))))));
        var n;
      },
    }),
  Wr =
    (Gr(Dr(Ur)),
    (e) =>
      Object.assign(Tr(e), {
        between: (t, n) => Wr(qr(e, ((e, t) => Dr((n) => Lr(n) && e <= n && t >= n))(t, n))),
        lt: (t) => Wr(qr(e, ((e) => Dr((t) => Lr(t) && t < e))(t))),
        gt: (t) => Wr(qr(e, ((e) => Dr((t) => Lr(t) && t > e))(t))),
        lte: (t) => Wr(qr(e, ((e) => Dr((t) => Lr(t) && t <= e))(t))),
        gte: (t) => Wr(qr(e, ((e) => Dr((t) => Lr(t) && t >= e))(t))),
        int: () =>
          Wr(
            qr(
              e,
              Dr((e) => Lr(e) && Number.isInteger(e)),
            ),
          ),
        finite: () =>
          Wr(
            qr(
              e,
              Dr((e) => Lr(e) && Number.isFinite(e)),
            ),
          ),
        positive: () =>
          Wr(
            qr(
              e,
              Dr((e) => Lr(e) && e > 0),
            ),
          ),
        negative: () =>
          Wr(
            qr(
              e,
              Dr((e) => Lr(e) && e < 0),
            ),
          ),
      })),
  Zr =
    (Wr(Dr(Lr)),
    (e) =>
      Object.assign(Tr(e), {
        between: (t, n) => Zr(qr(e, ((e, t) => Dr((n) => Kr(n) && e <= n && t >= n))(t, n))),
        lt: (t) => Zr(qr(e, ((e) => Dr((t) => Kr(t) && t < e))(t))),
        gt: (t) => Zr(qr(e, ((e) => Dr((t) => Kr(t) && t > e))(t))),
        lte: (t) => Zr(qr(e, ((e) => Dr((t) => Kr(t) && t <= e))(t))),
        gte: (t) => Zr(qr(e, ((e) => Dr((t) => Kr(t) && t >= e))(t))),
        positive: () =>
          Zr(
            qr(
              e,
              Dr((e) => Kr(e) && e > 0),
            ),
          ),
        negative: () =>
          Zr(
            qr(
              e,
              Dr((e) => Kr(e) && e < 0),
            ),
          ),
      })),
  Xr =
    (Zr(Dr(Kr)),
    Tr(
      Dr(function (e) {
        return "boolean" == typeof e;
      }),
    ),
    Tr(
      Dr(function (e) {
        return "symbol" == typeof e;
      }),
    ),
    Tr(
      Dr(function (e) {
        return null == e;
      }),
    ),
    Tr(
      Dr(function (e) {
        return null != e;
      }),
    ),
    class extends Error {
      constructor(e) {
        let t;
        try {
          t = JSON.stringify(e);
        } catch (Mr) {
          t = e;
        }
        (super(`Pattern matching error: no pattern matches value ${t}`),
          (this.input = void 0),
          (this.input = e));
      }
    }),
  Yr = { matched: !1, value: void 0 };
function Jr(e) {
  return new Hr(e, Yr);
}
var Hr = class e {
  constructor(e, t) {
    ((this.input = void 0), (this.state = void 0), (this.input = e), (this.state = t));
  }
  with(...t) {
    if (this.state.matched) return this;
    const n = t[t.length - 1],
      r = [t[0]];
    let o;
    3 === t.length && "function" == typeof t[1]
      ? (o = t[1])
      : t.length > 2 && r.push(...t.slice(1, t.length - 1));
    let i = !1,
      s = {};
    const a = (e, t) => {
        ((i = !0), (s[e] = t));
      },
      u =
        !r.some((e) => Rr(e, this.input, a)) || (o && !Boolean(o(this.input)))
          ? Yr
          : { matched: !0, value: n(i ? (Mr in s ? s[Mr] : s) : this.input, this.input) };
    return new e(this.input, u);
  }
  when(t, n) {
    if (this.state.matched) return this;
    const r = Boolean(t(this.input));
    return new e(this.input, r ? { matched: !0, value: n(this.input, this.input) } : Yr);
  }
  otherwise(e) {
    return this.state.matched ? this.state.value : e(this.input);
  }
  exhaustive(e = eo) {
    return this.state.matched ? this.state.value : e(this.input);
  }
  run() {
    return this.exhaustive();
  }
  returnType() {
    return this;
  }
  narrow() {
    return this;
  }
};
function eo(e) {
  throw new Xr(e);
}
function to(e, t) {
  (void 0 === t && (t = "Illegal state"),
    e ||
      (function (e) {
        throw new Error("[mobx-utils] " + e);
      })(t));
}
var no = function (e) {
    return (
      e &&
      e !== Object.prototype &&
      Object.getOwnPropertyNames(e).concat(no(Object.getPrototypeOf(e)) || [])
    );
  },
  ro = function (e) {
    return (function (e) {
      var t = no(e);
      return t.filter(function (e, n) {
        return t.indexOf(e) === n;
      });
    })(e).filter(function (e) {
      return "constructor" !== e && !~e.indexOf("__");
    });
  },
  oo = "pending",
  io = "fulfilled",
  so = "rejected";
function ao(e) {
  switch (this.state) {
    case oo:
      return e.pending && e.pending(this.value);
    case so:
      return e.rejected && e.rejected(this.value);
    case io:
      return e.fulfilled ? e.fulfilled(this.value) : this.value;
  }
}
function uo(e, t) {
  if (
    (to(arguments.length <= 2, "fromPromise expects up to two arguments"),
    to(
      "function" == typeof e || ("object" == typeof e && e && "function" == typeof e.then),
      "Please pass a promise or function to fromPromise",
    ),
    !0 === e.isPromiseBasedObservable)
  )
    return e;
  "function" == typeof e && (e = new Promise(e));
  var n = e;
  return (
    e.then(
      r("observableFromPromise-resolve", function (e) {
        ((n.value = e), (n.state = io));
      }),
      r("observableFromPromise-reject", function (e) {
        ((n.value = e), (n.state = so));
      }),
    ),
    (n.isPromiseBasedObservable = !0),
    (n.case = ao),
    o(
      n,
      {
        value: !t || ("fulfilled" !== t.state && "pending" !== t.state) ? void 0 : t.value,
        state: oo,
      },
      {},
      { deep: !1 },
    ),
    n
  );
}
!(function (e) {
  ((e.reject = r("fromPromise.reject", function (t) {
    var n = e(Promise.reject(t));
    return ((n.state = so), (n.value = t), n);
  })),
    (e.resolve = r("fromPromise.resolve", function (t) {
      void 0 === t && (t = void 0);
      var n = e(Promise.resolve(t));
      return ((n.state = io), (n.value = t), n);
    })));
})(uo || (uo = {}));
var lo,
  co = function (e, t, n, r) {
    var o,
      i = arguments.length,
      s = i < 3 ? t : null === r ? (r = Object.getOwnPropertyDescriptor(t, n)) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate)
      s = Reflect.decorate(e, t, n, r);
    else
      for (var a = e.length - 1; a >= 0; a--)
        (o = e[a]) && (s = (i < 3 ? o(s) : i > 3 ? o(t, n, s) : o(t, n)) || s);
    return (i > 3 && s && Object.defineProperty(t, n, s), s);
  },
  ho =
    ((function () {
      function e(e, t) {
        var n = this;
        (Object.defineProperty(this, "current", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: void 0,
        }),
          Object.defineProperty(this, "subscription", {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: void 0,
          }),
          d(this),
          A(function () {
            ((n.current = t), (n.subscription = e.subscribe(n)));
          }));
      }
      (Object.defineProperty(e.prototype, "dispose", {
        enumerable: !1,
        configurable: !0,
        writable: !0,
        value: function () {
          this.subscription && this.subscription.unsubscribe();
        },
      }),
        Object.defineProperty(e.prototype, "next", {
          enumerable: !1,
          configurable: !0,
          writable: !0,
          value: function (e) {
            this.current = e;
          },
        }),
        Object.defineProperty(e.prototype, "complete", {
          enumerable: !1,
          configurable: !0,
          writable: !0,
          value: function () {
            this.dispose();
          },
        }),
        Object.defineProperty(e.prototype, "error", {
          enumerable: !1,
          configurable: !0,
          writable: !0,
          value: function (e) {
            ((this.current = e), this.dispose());
          },
        }),
        co([_.ref], e.prototype, "current", void 0),
        co([r.bound], e.prototype, "next", null),
        co([r.bound], e.prototype, "complete", null),
        co([r.bound], e.prototype, "error", null));
    })(),
    function () {
      return (
        (ho =
          Object.assign ||
          function (e) {
            for (var t, n = 1, r = arguments.length; n < r; n++)
              for (var o in (t = arguments[n]))
                Object.prototype.hasOwnProperty.call(t, o) && (e[o] = t[o]);
            return e;
          }),
        ho.apply(this, arguments)
      );
    }),
  fo = function (e, t, n, r) {
    var o,
      i = arguments.length,
      s = i < 3 ? t : null === r ? (r = Object.getOwnPropertyDescriptor(t, n)) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate)
      s = Reflect.decorate(e, t, n, r);
    else
      for (var a = e.length - 1; a >= 0; a--)
        (o = e[a]) && (s = (i < 3 ? o(s) : i > 3 ? o(t, n, s) : o(t, n)) || s);
    return (i > 3 && s && Object.defineProperty(t, n, s), s);
  },
  po = ["model", "reset", "submit", "isDirty", "isPropertyDirty", "resetProperty"],
  mo =
    ((function () {
      function e(e) {
        var t = this;
        (Object.defineProperty(this, "model", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: e,
        }),
          Object.defineProperty(this, "localValues", {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: _.map({}),
          }),
          Object.defineProperty(this, "localComputedValues", {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: _.map({}),
          }),
          Object.defineProperty(this, "isPropertyDirty", {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: function (e) {
              return t.localValues.has(e);
            },
          }),
          d(this),
          to(j(e), "createViewModel expects an observable object"));
        var o = ro(this);
        ro(e).forEach(function (i) {
          var a;
          if (!o.includes(i) && i !== s && "__mobxDidRunLazyInitializers" !== i) {
            if (
              (to(
                -1 === po.indexOf(i),
                "The propertyname " + i + " is reserved and cannot be used with viewModels",
              ),
              n(e, i))
            ) {
              var u = l(e, i),
                c = u.derivation.bind(t),
                d = null === (a = u.setter_) || void 0 === a ? void 0 : a.bind(t);
              t.localComputedValues.set(i, O(c, { set: d }));
            }
            var h = Object.getOwnPropertyDescriptor(e, i),
              f = h ? { enumerable: h.enumerable } : {};
            Object.defineProperty(
              t,
              i,
              ho(ho({}, f), {
                configurable: !0,
                get: function () {
                  return n(e, i)
                    ? t.localComputedValues.get(i).get()
                    : t.isPropertyDirty(i)
                      ? t.localValues.get(i)
                      : t.model[i];
                },
                set: r(function (r) {
                  n(e, i)
                    ? t.localComputedValues.get(i).set(r)
                    : r !== t.model[i]
                      ? t.localValues.set(i, r)
                      : t.localValues.delete(i);
                }),
              }),
            );
          }
        });
      }
      (Object.defineProperty(e.prototype, "isDirty", {
        get: function () {
          return this.localValues.size > 0;
        },
        enumerable: !1,
        configurable: !0,
      }),
        Object.defineProperty(e.prototype, "changedValues", {
          get: function () {
            return new Map(this.localValues);
          },
          enumerable: !1,
          configurable: !0,
        }),
        Object.defineProperty(e.prototype, "submit", {
          enumerable: !1,
          configurable: !0,
          writable: !0,
          value: function () {
            var e = this;
            (b(this.localValues).forEach(function (t) {
              var n = e.localValues.get(t),
                r = e.model[t];
              k(r) ? r.replace(n) : w(r) ? (r.clear(), r.merge(n)) : i(n) || (e.model[t] = n);
            }),
              this.localValues.clear());
          },
        }),
        Object.defineProperty(e.prototype, "reset", {
          enumerable: !1,
          configurable: !0,
          writable: !0,
          value: function () {
            this.localValues.clear();
          },
        }),
        Object.defineProperty(e.prototype, "resetProperty", {
          enumerable: !1,
          configurable: !0,
          writable: !0,
          value: function (e) {
            this.localValues.delete(e);
          },
        }),
        fo([O], e.prototype, "isDirty", null),
        fo([O], e.prototype, "changedValues", null),
        fo([r.bound], e.prototype, "submit", null),
        fo([r.bound], e.prototype, "reset", null),
        fo([r.bound], e.prototype, "resetProperty", null));
    })(),
    (lo = function (e, t) {
      return (
        (lo =
          Object.setPrototypeOf ||
          ({ __proto__: [] } instanceof Array &&
            function (e, t) {
              e.__proto__ = t;
            }) ||
          function (e, t) {
            for (var n in t) Object.prototype.hasOwnProperty.call(t, n) && (e[n] = t[n]);
          }),
        lo(e, t)
      );
    }),
    function (e, t) {
      function n() {
        this.constructor = e;
      }
      (lo(e, t),
        (e.prototype = null === t ? Object.create(t) : ((n.prototype = t.prototype), new n())));
    }),
  go =
    ((function (e) {
      function t(t, n, r) {
        var o = void 0 === r ? {} : r,
          i = o.name,
          s = void 0 === i ? "ogm" + ((1e3 * Math.random()) | 0) : i,
          a = o.keyToName,
          u =
            void 0 === a
              ? function (e) {
                  return "" + e;
                }
              : a,
          l = e.call(this) || this;
        (Object.defineProperty(l, "_base", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: void 0,
        }),
          Object.defineProperty(l, "_ogmInfoKey", {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: void 0,
          }),
          Object.defineProperty(l, "_groupBy", {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: void 0,
          }),
          Object.defineProperty(l, "_keyToName", {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: void 0,
          }),
          Object.defineProperty(l, "_disposeBaseObserver", {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: void 0,
          }),
          (l._keyToName = u),
          (l._groupBy = n),
          (l._ogmInfoKey = Symbol("ogmInfo" + s)),
          (l._base = t));
        for (var c = 0; c < t.length; c++) l._addItem(t[c]);
        return (
          (l._disposeBaseObserver = x(l._base, function (e) {
            if ("splice" === e.type)
              f(function () {
                for (var t = 0, n = e.removed; t < n.length; t++) {
                  var r = n[t];
                  l._removeItem(r);
                }
                for (var o = 0, i = e.added; o < i.length; o++) {
                  var s = i[o];
                  l._addItem(s);
                }
              });
            else {
              if ("update" !== e.type) throw new Error("illegal state");
              f(function () {
                (l._removeItem(e.oldValue), l._addItem(e.newValue));
              });
            }
          })),
          l
        );
      }
      (mo(t, e),
        Object.defineProperty(t.prototype, "clear", {
          enumerable: !1,
          configurable: !0,
          writable: !0,
          value: function () {
            throw new Error("not supported");
          },
        }),
        Object.defineProperty(t.prototype, "delete", {
          enumerable: !1,
          configurable: !0,
          writable: !0,
          value: function (e) {
            throw new Error("not supported");
          },
        }),
        Object.defineProperty(t.prototype, "set", {
          enumerable: !1,
          configurable: !0,
          writable: !0,
          value: function (e, t) {
            throw new Error("not supported");
          },
        }),
        Object.defineProperty(t.prototype, "dispose", {
          enumerable: !1,
          configurable: !0,
          writable: !0,
          value: function () {
            this._disposeBaseObserver();
            for (var e = 0; e < this._base.length; e++) {
              var t = this._base[e];
              (t[this._ogmInfoKey].reaction(), delete t[this._ogmInfoKey]);
            }
          },
        }),
        Object.defineProperty(t.prototype, "_getGroupArr", {
          enumerable: !1,
          configurable: !0,
          writable: !0,
          value: function (t) {
            var n = e.prototype.get.call(this, t);
            return (
              void 0 === n &&
                ((n = _([], { name: "GroupArray[" + this._keyToName(t) + "]", deep: !1 })),
                e.prototype.set.call(this, t, n)),
              n
            );
          },
        }),
        Object.defineProperty(t.prototype, "_removeFromGroupArr", {
          enumerable: !1,
          configurable: !0,
          writable: !0,
          value: function (t, n) {
            var r = e.prototype.get.call(this, t);
            1 === r.length
              ? e.prototype.delete.call(this, t)
              : (n === r.length - 1 ||
                  ((r[n] = r[r.length - 1]), (r[n][this._ogmInfoKey].groupArrIndex = n)),
                r.length--);
          },
        }),
        Object.defineProperty(t.prototype, "_addItem", {
          enumerable: !1,
          configurable: !0,
          writable: !0,
          value: function (e) {
            var t = this,
              n = this._groupBy(e),
              r = this._getGroupArr(n),
              o = {
                groupByValue: n,
                groupArrIndex: r.length,
                reaction: v(
                  function () {
                    return t._groupBy(e);
                  },
                  function (n, r) {
                    var o = e[t._ogmInfoKey];
                    t._removeFromGroupArr(o.groupByValue, o.groupArrIndex);
                    var i = t._getGroupArr(n),
                      s = i.length;
                    (i.push(e), (o.groupByValue = n), (o.groupArrIndex = s));
                  },
                ),
              };
            (Object.defineProperty(e, this._ogmInfoKey, {
              configurable: !0,
              enumerable: !1,
              value: o,
            }),
              r.push(e));
          },
        }),
        Object.defineProperty(t.prototype, "_removeItem", {
          enumerable: !1,
          configurable: !0,
          writable: !0,
          value: function (e) {
            var t = e[this._ogmInfoKey];
            (this._removeFromGroupArr(t.groupByValue, t.groupArrIndex),
              t.reaction(),
              delete e[this._ogmInfoKey]);
          },
        }));
    })(a),
    (function () {
      function e(e, t, n, r) {
        (Object.defineProperty(this, "base", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: e,
        }),
          Object.defineProperty(this, "args", {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: t,
          }),
          Object.defineProperty(this, "version", {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: n,
          }),
          Object.defineProperty(this, "versionChecker", {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: r,
          }),
          Object.defineProperty(this, "root", {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: void 0,
          }),
          Object.defineProperty(this, "closest", {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: void 0,
          }),
          Object.defineProperty(this, "closestIdx", {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: 0,
          }));
        for (
          var o = (this.closest = this.root = e), i = 0;
          i < this.args.length - 1 && (o = o.get(t[i]));
          i++
        )
          this.closest = o;
        this.closestIdx = i;
      }
      return (
        Object.defineProperty(e.prototype, "exists", {
          enumerable: !1,
          configurable: !0,
          writable: !0,
          value: function () {
            this.assertCurrentVersion();
            var e = this.args.length;
            return this.closestIdx >= e - 1 && this.closest.has(this.args[e - 1]);
          },
        }),
        Object.defineProperty(e.prototype, "get", {
          enumerable: !1,
          configurable: !0,
          writable: !0,
          value: function () {
            if ((this.assertCurrentVersion(), !this.exists()))
              throw new Error("Entry doesn't exist");
            return this.closest.get(this.args[this.args.length - 1]);
          },
        }),
        Object.defineProperty(e.prototype, "set", {
          enumerable: !1,
          configurable: !0,
          writable: !0,
          value: function (e) {
            this.assertCurrentVersion();
            for (var t = this.args.length, n = this.closest, r = this.closestIdx; r < t - 1; r++) {
              var o = new Map();
              (n.set(this.args[r], o), (n = o));
            }
            ((this.closestIdx = t - 1), (this.closest = n), n.set(this.args[t - 1], e));
          },
        }),
        Object.defineProperty(e.prototype, "delete", {
          enumerable: !1,
          configurable: !0,
          writable: !0,
          value: function () {
            if ((this.assertCurrentVersion(), !this.exists()))
              throw new Error("Entry doesn't exist");
            var e = this.args.length;
            this.closest.delete(this.args[e - 1]);
            for (var t = this.root, n = [t], r = 0; r < e - 1; r++)
              ((t = t.get(this.args[r])), n.push(t));
            for (r = n.length - 1; r > 0; r--) 0 === n[r].size && n[r - 1].delete(this.args[r - 1]);
          },
        }),
        Object.defineProperty(e.prototype, "assertCurrentVersion", {
          enumerable: !1,
          configurable: !0,
          writable: !0,
          value: function () {
            if (!this.versionChecker(this.version))
              throw new Error("Concurrent modification exception");
          },
        }),
        e
      );
    })()),
  yo = (function () {
    function e() {
      var e = this;
      (Object.defineProperty(this, "store", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: new Map(),
      }),
        Object.defineProperty(this, "argsLength", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: -1,
        }),
        Object.defineProperty(this, "currentVersion", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: 0,
        }),
        Object.defineProperty(this, "checkVersion", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: function (t) {
            return e.currentVersion === t;
          },
        }));
    }
    return (
      Object.defineProperty(e.prototype, "entry", {
        enumerable: !1,
        configurable: !0,
        writable: !0,
        value: function (e) {
          if (-1 === this.argsLength) this.argsLength = e.length;
          else if (this.argsLength !== e.length)
            throw new Error(
              "DeepMap should be used with functions with a consistent length, expected: " +
                this.argsLength +
                ", got: " +
                e.length,
            );
          return (
            this.currentVersion >= Number.MAX_SAFE_INTEGER && (this.currentVersion = 0),
            this.currentVersion++,
            new go(this.store, e, this.currentVersion, this.checkVersion)
          );
        },
      }),
      e
    );
  })(),
  bo = function () {
    return (
      (bo =
        Object.assign ||
        function (e) {
          for (var t, n = 1, r = arguments.length; n < r; n++)
            for (var o in (t = arguments[n]))
              Object.prototype.hasOwnProperty.call(t, o) && (e[o] = t[o]);
          return e;
        }),
      bo.apply(this, arguments)
    );
  },
  vo = function () {
    for (var e = 0, t = 0, n = arguments.length; t < n; t++) e += arguments[t].length;
    var r = Array(e),
      o = 0;
    for (t = 0; t < n; t++)
      for (var i = arguments[t], s = 0, a = i.length; s < a; s++, o++) r[o] = i[s];
    return r;
  };
function wo(e, t) {
  if ((void 0 === t && (t = !1), c(e))) throw new Error("computedFn shouldn't be used on actions");
  var n = !1,
    r = 0,
    o = "boolean" == typeof t ? { keepAlive: t } : t,
    i = new yo();
  return function () {
    for (var t, s = this, a = [], l = 0; l < arguments.length; l++) a[l] = arguments[l];
    var c,
      d = i.entry(a);
    if (d.exists()) return d.get().get();
    if (!o.keepAlive && !m()) {
      !n &&
        (null !== (t = o.requiresReaction) && void 0 !== t ? t : u().computedRequiresReaction) &&
        (console.warn(
          "Invoking a computedFn from outside a reactive context won't be memoized and is cleaned up immediately, unless keepAlive is set.",
        ),
        (n = !0));
      var f = e.apply(this, a);
      return (o.onCleanup && o.onCleanup.apply(o, vo([f], a)), f);
    }
    var p = O(
      function () {
        return (c = e.apply(s, a));
      },
      bo(bo({}, o), { name: "computedFn(" + (o.name || e.name) + "#" + ++r + ")" }),
    );
    return (
      d.set(p),
      o.keepAlive ||
        h(p, function () {
          (i.entry(a).delete(), o.onCleanup && o.onCleanup.apply(o, vo([c], a)), (c = void 0));
        }),
      p.get()
    );
  };
}
var _o = class extends Error {
    constructor(e) {
      (super(e),
        Object.defineProperty(this, "message", { enumerable: !1, value: e }),
        Object.defineProperty(this, "name", { enumerable: !1, value: this.constructor.name }),
        "captureStackTrace" in Error
          ? Error.captureStackTrace(this, this.constructor)
          : Object.defineProperty(this, "stack", {
              enumerable: !1,
              value: Error(e).stack,
              writable: !0,
              configurable: !0,
            }));
    }
  },
  Po = class extends _o {},
  Oo = class e extends Po {
    constructor(e, t, n, r) {
      super(`${e}: expected ${t} to be ${n}, but got ${r}.`);
    }
    static assert(t, n, r, o, i) {
      if (!t) throw new e(n, r, o, i);
      return t;
    }
  },
  jo = "PROXY",
  xo = "CLASSIC",
  So = "SINGLETON",
  ko = "TRANSIENT",
  Ao = "SCOPED";
function Io(e) {
  switch (e) {
    case "\r":
    case "\n":
    case " ":
      return !0;
  }
  return !1;
}
function Vo(e) {
  switch (e) {
    case "'":
    case '"':
    case "`":
      return !0;
  }
  return !1;
}
var Mo = /^[_$a-zA-Z\xA0-\uFFFF]$/,
  Eo = /^[?._$a-zA-Z0-9\xA0-\uFFFF]$/;
function Co(e) {
  return Mo.test(e);
}
function Ro(e) {
  return Eo.test(e);
}
function Fo(e) {
  const { next: t, done: n } = (function (e) {
      const t = e.length;
      let n = 0,
        r = "EOF",
        o = "",
        i = 0,
        s = 0,
        a = 0;
      return {
        next: function (e = 0) {
          return ((i = e), u(), f());
        },
        done: function () {
          return "EOF" === r;
        },
      };
      function u() {
        for (o = "", r = "EOF"; ;) {
          if (n >= t) return (r = "EOF");
          const o = e.charAt(n);
          if (Io(o)) n++;
          else
            switch (o) {
              case "(":
                return (n++, s++, (r = o));
              case ")":
                return (n++, a++, (r = o));
              case "*":
              case ",":
                return (n++, (r = o));
              case "=":
                return (n++, 1 & i || c(), (r = o));
              case "/": {
                n++;
                const t = e.charAt(n);
                ("/" === t && (d((e) => "\n" === e, !0), n++),
                  "*" === t &&
                    (d((t) => {
                      const r = e.charAt(n + 1);
                      return "*" === t && "/" === r;
                    }, !0),
                    n++));
                break;
              }
              default:
                if (Co(o)) return (l(), r);
                n++;
            }
        }
      }
      function l() {
        const t = e.charAt(n),
          i = ++n;
        for (; Ro(e.charAt(n));) n++;
        return (
          (o = "" + t + e.substring(i, n)),
          (r = "function" === o || "class" === o ? o : "ident"),
          "ident" !== r && (o = ""),
          o
        );
      }
      function c() {
        d((e) => {
          const t = s === a + 1;
          return !(("," !== e || !t) && ("(" === e ? (s++, 1) : ")" !== e || (a++, !t)));
        });
      }
      function d(t, r = !1) {
        for (; n < e.length;) {
          const o = e.charAt(n);
          if (t(o)) return;
          if (!r) {
            if (Io(o)) {
              n++;
              continue;
            }
            if (Vo(o)) {
              h();
              continue;
            }
          }
          n++;
        }
      }
      function h() {
        const t = e.charAt(n);
        for (n++; n < e.length;) {
          const r = e.charAt(n),
            o = e.charAt(n - 1);
          if (r === t && "\\" !== o) return void n++;
          ("`" === t &&
            "$" === e.charAt(n + 1) &&
            "{" === e.charAt(n + 2) &&
            ((n += 2), d((e) => "}" === e)),
            n++);
        }
      }
      function f() {
        return o ? { value: o, type: r } : { type: r };
      }
    })(e),
    r = [];
  let o = null;
  for (u(); !n();)
    switch (o.type) {
      case "class":
        if (!s()) return null;
        break;
      case "function": {
        const e = u();
        ("ident" !== e.type && "*" !== e.type) || u();
        break;
      }
      case "(":
        i();
        break;
      case ")":
        return r;
      case "ident": {
        const e = { name: o.value, optional: !1 };
        if ("async" === o.value) {
          const e = u();
          if (e && "=" !== e.type) break;
        }
        return (r.push(e), r);
      }
      default:
        throw l();
    }
  return r;
  function i() {
    let e = { name: "", optional: !1 };
    for (; !n();)
      switch ((u(), o.type)) {
        case "ident":
          e.name = o.value;
          break;
        case "=":
          e.optional = !0;
          break;
        case ",":
          (r.push(e), (e = { name: "", optional: !1 }));
          break;
        case ")":
          return void (e.name && r.push(e));
        default:
          throw l();
      }
  }
  function s() {
    for (; !n();) {
      if (a()) {
        if ((u(1), "(" !== o.type)) continue;
        return !0;
      }
      u(1);
    }
    return !1;
  }
  function a() {
    return "ident" === o.type && "constructor" === o.value;
  }
  function u(e = 0) {
    return ((o = t(e)), o);
  }
  function l() {
    return new SyntaxError(
      `Parsing parameter list, did not expect ${o.type} token${o.value ? ` (${o.value})` : ""}`,
    );
  }
}
var $o = Symbol("Awilix Resolver Config");
function To(e, t) {
  if ("function" != typeof e) throw new Oo("asFunction", "fn", "function", e);
  return (
    (t = (function (e, ...t) {
      return Object.assign({}, e, ...t);
    })({ lifetime: ko }, t, e[$o])),
    qo(zo({ resolve: Qo(e), ...t }))
  );
}
function zo(e) {
  function t(e) {
    return zo({ ...this, lifetime: e });
  }
  function n(e) {
    return zo({ ...this, injectionMode: e });
  }
  return Do(e, {
    setLifetime: t,
    inject: function (e) {
      return zo({ ...this, injector: e });
    },
    transient: No(t, ko),
    scoped: No(t, Ao),
    singleton: No(t, So),
    setInjectionMode: n,
    proxy: No(n, jo),
    classic: No(n, xo),
  });
}
function qo(e) {
  return Do(e, {
    disposer: function (e) {
      return qo({ ...this, dispose: e });
    },
  });
}
function No(e, t) {
  return function () {
    return e.call(this, t);
  };
}
function Do(e, t) {
  return { ...e, ...t };
}
function Bo(e, t) {
  const n = t(e),
    r = ((o = [...Reflect.ownKeys(e.cradle), ...Reflect.ownKeys(n)]), Array.from(new Set(o)));
  var o;
  return new Proxy(
    {},
    {
      get: (t, r) =>
        r === Symbol.iterator
          ? function* () {
              for (const t in e.cradle) yield t;
              for (const e in n) yield e;
            }
          : r in n
            ? n[r]
            : e.resolve(r),
      ownKeys: () => r,
      getOwnPropertyDescriptor(e, t) {
        if (r.indexOf(t) > -1) return { enumerable: !0, configurable: !0 };
      },
    },
  );
}
function Qo(e, t) {
  t || (t = e);
  const n = Lo(t);
  return function (t) {
    if ((this.injectionMode || t.options.injectionMode || jo) !== xo)
      return e(this.injector ? Bo(t, this.injector) : t.cradle);
    if (n.length > 0) {
      const r = this.injector
        ? (function (e, t) {
            return function (n, r) {
              return n in t ? t[n] : e.resolve(n, r);
            };
          })(t, this.injector(t))
        : t.resolve;
      return e(...n.map((e) => r(e.name, { allowUnregistered: e.optional })));
    }
    return e();
  };
}
function Lo(e) {
  const t = Fo(e.toString());
  if (!t) {
    const t = Object.getPrototypeOf(e);
    return "function" == typeof t && t !== Function.prototype ? Lo(t) : [];
  }
  return t;
}
export { dr as a, Ar as i, wo as n, X as o, Jr as r, K as s, To as t };
