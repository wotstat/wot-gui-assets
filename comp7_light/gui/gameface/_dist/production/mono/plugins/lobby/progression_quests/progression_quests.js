var e,
  t,
  a = Object.create,
  r = Object.defineProperty,
  n = Object.getOwnPropertyDescriptor,
  s = Object.getOwnPropertyNames,
  o = Object.getPrototypeOf,
  i = Object.prototype.hasOwnProperty,
  l = (e, t) => () => (e && (t = e((e = 0))), t),
  d = (e, t) => () => (t || (e((t = { exports: {} }).exports, t), (e = null)), t.exports),
  c = (e, t, l) => (
    (l = null != e ? a(o(e)) : {}),
    ((e, t, a, o) => {
      if ((t && "object" == typeof t) || "function" == typeof t)
        for (var l, d = s(t), c = 0, u = d.length; c < u; c++)
          ((l = d[c]),
            i.call(e, l) ||
              l === a ||
              r(e, l, {
                get: ((e) => t[e]).bind(null, l),
                enumerable: !(o = n(t, l)) || o.enumerable,
              }));
      return e;
    })(!t && e && e.__esModule ? l : r(l, "default", { value: e, enumerable: !0 }), e)
  ),
  u = /* @__PURE__ */ d((e, t) => {
    t.exports = globalThis.module_externals.awilix;
  }),
  p = l(() => {
    ((e = u()), (t = (0, e.createContainer)()));
  });
function f(e, t) {
  return e && e.length > 0 ? `${e}.${t}` : t;
}
var _ = l(() => {});
function h(e, t) {
  switch (t) {
    case "error":
      console.error(e);
      break;
    case "warn":
      console.warn(e);
      break;
    case "info":
      console.info(e);
      break;
    case "debug":
      console.debug(e);
      break;
    default:
      console.warn("Unknown severity log type:", t);
  }
}
var m,
  g = l(() => {});
var b,
  v,
  w,
  y,
  x,
  I,
  A,
  T,
  E = l(() => {
    (_(),
      g(),
      (m = class {
        root;
        prefix;
        constructor(e = window.R.images, t) {
          ((this.root = e), (this.prefix = t));
        }
        read(e) {
          return this.readOr(e, () => {});
        }
        readOr(e, t, a = "silent") {
          const r = e.startsWith("R.images") ? e : f(this.prefix, e),
            n = (function (e, t) {
              const a = t.split(".");
              if (window.R && window.R.images) {
                const t = a[a.length - 1];
                if (!t) return;
                const r = a.slice(0, -1).reduce((e, t) => {
                  if ("object" == typeof e?.[t]) return e[t];
                }, e);
                if (!r) return;
                return "function" == typeof r[t] ? r[t]() : void 0;
              }
              throw new Error("R class with images field is not defined");
            })(e.startsWith("R.images") ? window : this.root, r);
          return void 0 === n ? ("silent" !== a && h(`Resource not found: ${r}`, a), t()) : n;
        }
        readOrEmpty(e, t = "warn") {
          return this.readOr(e, () => "", t);
        }
        readOrThrow(e) {
          const t = this.read(e);
          if (void 0 === t) throw new Error(`Resource not found: ${this.prefix} ${e}`);
          return t;
        }
        has(e) {
          return void 0 !== this.read(e);
        }
      }));
  }),
  C = l(() => {
    b = /* @__PURE__ */ (function (e) {
      return (
        (e.DayMonthNumeric = "dayMonthNumeric"),
        (e.DayMonthFull = "dayMonthFull"),
        (e.DayMonthFullTime = "dayMonthFullTime"),
        (e.DayMonthAbbreviated = "dayMonthAbbreviated"),
        (e.DayMonthAbbreviatedTime = "dayMonthAbbreviatedTime"),
        (e.ShortDate = "shortDate"),
        (e.ShortTime = "ShortTime"),
        (e.ShortDateTime = "ShortDateTime"),
        (e.FullDate = "fullDate"),
        (e.FullTime = "fullTime"),
        (e.FullDateTime = "fullDateTime"),
        e
      );
    })({});
  });
function P(e) {
  return e in v;
}
function k(e, t) {
  return window.formatters.getNumberFormat(t, v[e]);
}
function S(e) {
  return e in w;
}
function M(e, t, a = 2) {
  return window.formatters.getRealFormat(t, w[e], a);
}
function N(e, t, a = !0) {
  return window.regionalDateTime.getRegionalDateTime(t, e, a);
}
function O(e, t, a = !0) {
  return window.regionalDateTime.getRegionalDateTime(t, e, a);
}
function D(e) {
  const t = /* @__PURE__ */ new Date(1e3 * e);
  return {
    year: t.getFullYear(),
    month: t.getMonth() + 1,
    hours: t.getHours(),
    minutes: t.getMinutes(),
    seconds: t.getSeconds(),
  };
}
function B(e, a) {
  const r = (function (e, t) {
      const a = e.year === t.year;
      var r, n;
      return [
        "datetime_formats",
        "dateRange",
        "dateWithYear",
        a ? "sameYear" : "differentYear",
        a && e.month === t.month ? "sameMonth" : "differentMonth",
        ((n = t),
        (r = e).hours === n.hours && r.minutes === n.minutes && r.seconds === n.seconds
          ? "sameTime"
          : "differentTime"),
      ].join(".");
    })(D(e), D(a)),
    n = t.resolve("strings");
  return {
    start: window.regionalDateTime.getFormattedDateTime(e, n.readOrEmpty(`${r}.start`), !0),
    end: window.regionalDateTime.getFormattedDateTime(a, n.readOrEmpty(`${r}.end`), !0),
  };
}
var j,
  U,
  F = l(() => {
    (C(),
      p(),
      (v = { integral: 0, gold: 1 }),
      (w = { fractional: 0, woZeroDigits: 1 }),
      (y = Object.keys(v)),
      (x = Object.keys(w)),
      (I = { full: b.FullTime, short: b.ShortTime }),
      (A = Object.keys(I)),
      (T = {
        isNumberFormat: P,
        formatNumber: k,
        numberFormats: y,
        isRealFormat: S,
        formatReal: M,
        realFormats: x,
        formatDateTime: N,
        dateTimeFormats: b,
        formatTime: O,
        timeFormats: A,
        formatRange: B,
        toUpperCase: (e) => window.systemLocale.toUpperCase(e),
        toLowerCase: (e) => window.systemLocale.toLowerCase(e),
      }));
  }),
  $ = l(() => {
    (g(),
      (j = class {
        play(e) {
          const t = window.R.sounds[e];
          "function" == typeof t
            ? engine.call("PlaySound", t.apply(window.R.sounds))
            : h(`Sound not found: ${e}`, "warn");
        }
      }));
  });
function L(e, t, a) {
  const r = e.split("."),
    n = r[r.length - 1];
  if (!n) return;
  const s = r.slice(0, -1).reduce((e, t) => {
    if ("object" == typeof e?.[t]) return e[t];
  }, a);
  return s && "function" == typeof s[n] ? (t ? s[n](t) : s[n]()) : void 0;
}
var H,
  z = l(() => {
    (_(),
      g(),
      (U = class {
        root;
        prefix;
        constructor(e = window.R.strings, t) {
          ((this.root = e), (this.prefix = t));
        }
        read(e) {
          return this.readOr(e, () => {});
        }
        readOr(e, t, a = "silent") {
          const r = e.startsWith("R.strings") ? e : f(this.prefix, e),
            n = L(r, void 0, e.startsWith("R.strings") ? window : this.root);
          return void 0 === n ? ("silent" !== a && h(`Resource not found: ${r}`, a), t()) : n;
        }
        readOrEmpty(e, t = "warn") {
          return this.readOr(e, () => "", t);
        }
        readOrThrow(e) {
          const t = e.startsWith("R.strings") ? e : f(this.prefix, e),
            a = L(t, void 0, e.startsWith("R.strings") ? window : this.root);
          if (void 0 === a) throw new Error(`Resource not found: ${t}`);
          return a;
        }
        plural(e, t) {
          return this.pluralOr(e, t, () => {});
        }
        pluralOr(e, t, a, r = "silent") {
          const n = e.startsWith("R.strings") ? e : f(this.prefix, e),
            s = L(n, t, e.startsWith("R.strings") ? window : this.root);
          return void 0 === s ? ("silent" !== r && h(`Resource not found: ${n}`, r), a()) : s;
        }
        pluralOrEmpty(e, t, a = "warn") {
          return this.pluralOr(e, t, () => "", a);
        }
      }));
  });
var Q,
  V,
  q,
  G = l(() => {
    (_(),
      g(),
      (H = class {
        root;
        prefix;
        constructor(e = window.R.videos, t) {
          ((this.root = e), (this.prefix = t));
        }
        read(e) {
          return this.readOr(e, () => {});
        }
        readOr(e, t, a = "silent") {
          const r = e.startsWith("R.videos") ? e : f(this.prefix, e),
            n = (function (e, t) {
              const a = t.split(".");
              if (window.R && window.R.videos) {
                const t = a[a.length - 1];
                if (!t) return;
                const r = a.slice(0, -1).reduce((e, t) => {
                  if ("object" == typeof e?.[t]) return e[t];
                }, e);
                if (!r) return;
                return "function" == typeof r[t] ? r[t]() : void 0;
              }
              throw new Error("R class with videos field is not defined");
            })(e.startsWith("R.videos") ? window : this.root, r);
          return void 0 === n ? ("silent" !== a && h(`Resource not found: ${e}`, a), t()) : n;
        }
        readOrEmpty(e, t = "warn") {
          return this.readOr(e, () => "", t);
        }
        readOrThrow(e) {
          const t = this.read(e);
          if (void 0 === t) throw new Error(`Resource not found: ${e}`);
          return t;
        }
        has(e) {
          return void 0 !== this.read(e);
        }
      }));
  }),
  W = l(() => {
    ((Q = class {
      read(e) {
        return e(window.R.views);
      }
    }),
      (V = class {
        read(e) {
          return e(window.R.aliases);
        }
      }));
  }),
  Y = l(() => {
    ((q = u()),
      p(),
      E(),
      F(),
      $(),
      z(),
      G(),
      W(),
      t.register({
        strings: (0, q.asFunction)(() => new U()).singleton(),
        images: (0, q.asFunction)(() => new m(window.R.images.gui.maps.icons)).singleton(),
        atlases: (0, q.asFunction)(() => new m(window.R.atlases)).singleton(),
        videos: (0, q.asFunction)(() => new H(window.R.videos)).singleton(),
        views: (0, q.asClass)(Q).singleton(),
        aliases: (0, q.asClass)(V).singleton(),
        sounds: (0, q.asClass)(j).singleton(),
        langCode: (0, q.asValue)(R.strings.settings.LANGUAGE_CODE()),
        intl: (0, q.asValue)(T),
      }));
  });
var X,
  Z,
  K,
  J,
  ee = l(() => {
    Y();
  }),
  te = l(() => {
    p();
  }),
  ae = l(() => {
    te();
  }),
  re = l(() => {
    ((X = "overview"), (Z = "teamScore"), (K = "missionProgress"), (J = "financialReport"));
  });
function ne(e) {
  var t,
    a,
    r = "";
  if ("string" == typeof e || "number" == typeof e) r += e;
  else if ("object" == typeof e)
    if (Array.isArray(e)) {
      var n = e.length;
      for (t = 0; t < n; t++) e[t] && (a = ne(e[t])) && (r && (r += " "), (r += a));
    } else for (a in e) e[a] && (r && (r += " "), (r += a));
  return r;
}
function se() {
  for (var e, t, a = 0, r = "", n = arguments.length; a < n; a++)
    (e = arguments[a]) && (t = ne(e)) && (r && (r += " "), (r += t));
  return r;
}
var oe,
  ie = l(() => {});
function le(e, t, a) {
  return 3 * t * (1 - e) ** 2 * e + 3 * a * (1 - e) * e ** 2 + e ** 3;
}
function de(e, t, a) {
  return 9 * t * (1 - e) ** 2 + 6 * (a - t) * (1 - e) * e + 3 * (1 - a) * e ** 2;
}
var ce = l(() => {
  oe = {
    linear: (e) => e,
    easeInQuad: (e) => e * e,
    easeOutQuad: (e) => e * (2 - e),
    easeInOutQuad: (e) => (e < 0.5 ? 2 * e * e : (4 - 2 * e) * e - 1),
    easeInCubic: (e) => e * e * e,
    easeOutCubic: (e) => --e * e * e + 1,
    easeInOutCubic: (e) => (e < 0.5 ? 4 * e * e * e : (e - 1) * (2 * e - 2) * (2 * e - 2) + 1),
    easeInQuart: (e) => e * e * e * e,
    easeOutQuart: (e) => 1 - --e * e * e * e,
    easeInOutQuart: (e) => (e < 0.5 ? 8 * e * e * e * e : 1 - 8 * --e * e * e * e),
    easeInQuint: (e) => e * e * e * e * e,
    easeOutQuint: (e) => 1 + --e * e * e * e * e,
    easeInOutQuint: (e) => (e < 0.5 ? 16 * e * e * e * e * e : 1 + 16 * --e * e * e * e * e),
    easeInCirc: (e) => 1 - Math.sqrt(1 - Math.pow(e, 2)),
    easeOutCirc: (e) => Math.sqrt(1 - Math.pow(e - 1, 2)),
    easeInOutSine: (e) => (1 - Math.cos(Math.PI * e)) / 2,
    easeInOutCirc(e) {
      const t = Math.sqrt,
        a = Math.pow;
      return e < 0.5 ? (1 - t(1 - a(2 * e, 2))) / 2 : (t(1 - a(-2 * e + 2, 2)) + 1) / 2;
    },
    reverseEaseInOutCirc: (e) => 1 - oe.easeInOutCirc(1 - e),
    easeOutBack: (e) => 1 + 2.70158 * Math.pow(e - 1, 3) + 1.70158 * Math.pow(e - 1, 2),
    bezier: (e, t, a, r) => (n) =>
      (1 - n) * (1 - n) * (1 - n) * e +
      3 * (1 - n) * (1 - n) * n * t +
      3 * (1 - n) * n * n * a +
      n * n * n * r,
    cubicBezier: (e, t, a, r) => (n) => {
      const s = (function (e, t, a, r = 1e-5) {
        let n = e;
        for (let s = 0; s < 8; s++) {
          const s = le(n, t, a) - e;
          if (Math.abs(s) < r) return n;
          const o = de(n, t, a);
          if (Math.abs(o) < r) break;
          n -= s / o;
        }
        return n;
      })(n, e, a);
      return 3 * t * (1 - s) ** 2 * s + 3 * r * (1 - s) * s ** 2 + s ** 3;
    },
  };
});
function ue(e) {
  return function (t, a) {
    switch (arguments.length) {
      case 1:
        return function (a) {
          return e(t, a);
        };
      case 2:
        return e(t, a);
    }
  };
}
var pe,
  fe,
  _e = l(() => {});
function he(e) {
  return { [pe]: pe, value: e, unit: "millis" };
}
function me(e) {
  return (0, fe[e.unit])(e.value);
}
var ge = l(() => {
    (_e(),
      (pe = Symbol("Duration")),
      he(0),
      (fe = {
        millis: (e) => e,
        seconds: (e) => 1e3 * e,
        minutes: (e) => 1e3 * e * 60,
        hours: (e) => 1e3 * e * 60 * 60,
        days: (e) => 1e3 * e * 60 * 60 * 24,
        weeks: (e) => 1e3 * e * 60 * 60 * 24 * 7,
      }),
      ue(function (e, t) {
        return he(me(e) + me(t));
      }),
      ue(function (e, t) {
        return he(me(e) - me(t));
      }),
      ue(function (e, t) {
        return he(me(e) * t);
      }),
      ue(function (e, t) {
        return he(me(e) / t);
      }),
      ue(function (e, t) {
        return me(e) - me(t);
      }),
      ue(function (e, t) {
        return me(e) === me(t);
      }),
      ue(function (e, t) {
        return me(e) > me(t);
      }),
      ue(function (e, t) {
        return me(e) >= me(t);
      }),
      ue(function (e, t) {
        return me(e) < me(t);
      }),
      ue(function (e, t) {
        return me(e) <= me(t);
      }));
  }),
  be = l(() => {
    ge();
  }),
  ve = l(() => {
    (ge(), be());
  }),
  we = l(() => {
    ve();
  }),
  ye = l(() => {
    we();
  });
var xe = l(() => {}),
  Ie = l(() => {
    Date.now() / 1e3;
  });
function Re(e) {
  return e
    ? (function (e) {
        return window.systemLocale.toUpperCase(e);
      })(e.charAt(0)) + e.slice(1)
    : "";
}
var Ae,
  Te = l(() => {
    xe();
  }),
  Ee = l(() => {
    (Ie(), (Ae = { start: "start", end: "end" }));
  }),
  Ce = l(() => {
    (xe(), Ee());
  });
function Pe(e) {
  return (t) => (
    engine.on(e, t),
    () => {
      engine.off(e, t);
    }
  );
}
var ke = l(() => {});
function Se(e) {
  viewEnv.setTrackMouseOnStage(e);
}
var Me,
  Ne = l(() => {});
function Oe() {
  const e = { listeners: 0, enabled: !0, initialized: !1 };
  function t() {
    e.enabled && Se(!1);
  }
  function a() {
    e.enabled && Se(!0);
  }
  function r() {
    e.enabled
      ? e.listeners < 1
        ? ((e.initialized = !1),
          document.body.removeEventListener("mouseenter", t),
          document.body.removeEventListener("mouseleave", a),
          Se(!1))
        : e.initialized ||
          ((e.initialized = !0),
          document.body.addEventListener("mouseenter", t),
          document.body.addEventListener("mouseleave", a))
      : Se(!1);
  }
  return {
    ...["down", "up", "move"].reduce(
      (t, a) => (
        (t[a] = (function (t) {
          return (a) => {
            e.listeners += 1;
            const n = `mouse${t}`,
              s = Me[t]((e) => a([e, "outside"]));
            function o(e) {
              a([e, "inside"]);
            }
            return (
              window.addEventListener(n, o),
              r(),
              () => {
                (s(), window.removeEventListener(n, o), (e.listeners -= 1), r());
              }
            );
          };
        })(a)),
        t
      ),
      {},
    ),
    disable() {
      ((e.enabled = !1), r());
    },
    enable() {
      ((e.enabled = !0), r());
    },
    enableOutside() {
      e.enabled && Se(!0);
    },
    disableOutside() {
      e.enabled && Se(!1);
    },
  };
}
var De = l(() => {
  (ke(),
    Ne(),
    Pe("clientResized"),
    Pe("self.onScaleUpdated"),
    Pe("clientMinimized"),
    (Me = { down: Pe("mousedown"), up: Pe("mouseup"), move: Pe("mousemove") }),
    Oe());
});
function Be(e) {
  engine.call("PlaySound", e);
}
var je,
  Ue,
  Fe,
  $e,
  Le,
  He,
  ze,
  Qe,
  Ve,
  qe,
  Ge,
  We,
  Ye = l(() => {
    De();
  }),
  Xe = l(() => {
    (Ye(),
      (je = { highlight: "highlight", click: "play", yes1: "yes1" }),
      (Ue = Object.keys(je).reduce((e, t) => ((e[t] = () => Be(je[t])), e), {})),
      (Fe = { ...Ue, sound: Be }));
  }),
  Ze = l(() => {
    (() => {
      let e = 0;
      return () => ++e;
    })();
  }),
  Ke = l(() => {
    $e = { notReady: 0, ready: 1, showing: 2, shown: 3, hiding: 4, hidden: 5 };
  }),
  Je = l(() => {
    (ke(),
      (Le = () => {
        const e = /* @__PURE__ */ new Set(),
          t = (t, a) => {
            for (const r of e.values())
              if (r(t)) {
                a.value = !1;
                break;
              }
          };
        return (a) => (
          e.add(a),
          1 === e.size && (viewEnv.setHitTestEnabled(!0), engine.on("self.onHitTest", t)),
          () => {
            (e.delete(a),
              0 === e.size && (viewEnv.setHitTestEnabled(!1), engine.off("self.onHitTest", t)));
          }
        );
      }),
      (He = {
        onTextureFrozen: Pe("self.onTextureFrozen"),
        onTextureReady: Pe("self.onTextureReady"),
        onDomBuilt: Pe("self.onDomBuilt"),
        onLoaded: Pe("self.onLoaded"),
        onHitTest: Le(),
        onDisplayChanged: Pe("self.onShowingStatusChanged"),
        onFocusUpdated: Pe("self.onFocusChanged"),
        onExternalPaddingsUpdated: Pe("self.onPaddingsUpdated"),
        children: {
          onAdded: Pe("children.onAdded"),
          onLoaded: Pe("children.onLoaded"),
          onRemoved: Pe("children.onRemoved"),
          onAttached: Pe("children.onAttached"),
          onTextureReady: Pe("children.onTextureReady"),
          onRequestPosition: Pe("children.requestPosition"),
        },
      }));
  });
function et(e) {
  switch (typeof e) {
    case "number":
      return { number: e };
    case "boolean":
      return { bool: e };
    case "undefined":
      return;
    case "string":
      return { string: e };
    default:
      return void (null !== e && console.warn("Unsupported argument type", typeof e));
  }
}
var tt,
  at,
  rt = l(() => {
    ((ze = {
      undefined: 0,
      tooltip: 1,
      popover: 2,
      contextMenu: 4,
      move: 16,
      close: 32,
      minimize: 64,
    }),
      (Qe = (e) => {
        const t = [];
        for (const [a, r] of Object.entries(e)) {
          const e = et(r);
          void 0 !== e && t.push({ __Type: "GFValueProxy", name: a, ...e });
        }
        return t;
      }),
      (Ve = (e, t) => {
        const a = "GFViewEventProxy";
        if (void 0 !== t) {
          const { args: r, ...n } = t;
          return void 0 !== r
            ? viewEnv.handleViewEvent({ __Type: a, type: e, ...n, arguments: Qe(r) })
            : viewEnv.handleViewEvent({ __Type: a, type: e, ...n });
        }
        return viewEnv.handleViewEvent({ __Type: a, type: e });
      }),
      (qe = /* @__PURE__ */ new Map()),
      (Ge = /* @__PURE__ */ new Map()),
      (We = {
        close(e) {
          Ve("popover" === e ? ze.popover : ze.close);
        },
        closeView() {
          Ve(ze.close);
        },
        minimize() {
          Ve(ze.minimize);
        },
        move(e) {
          Ve(ze.move, { isMouseEvent: !0, on: e });
        },
        popover: {
          open({
            contentID: e,
            decoratorID: t = 0,
            targetID: a,
            direction: r,
            boundingBox: n,
            args: s,
          }) {
            var o;
            Ve(ze.popover, {
              contentID: e,
              decoratorID: t,
              targetID: a,
              direction: r,
              bbox:
                ((o = n),
                { __Type: "GFBoundingBox", x: o.x, y: o.y, width: o.width, height: o.height }),
              on: !0,
              isMouseEvent: !0,
              args: s,
            });
          },
          close() {
            Ve(ze.popover, { on: !1 });
          },
        },
        tooltip: {
          open(e, t, a = 0, r) {
            (Ve(ze.tooltip, {
              contentID: t,
              decoratorID: a,
              targetID: e,
              isMouseEvent: !0,
              on: !0,
              args: r,
            }),
              qe.set(`${e}-${t}`, { targetID: e, contentID: t }));
          },
          hide(e, t, a = 0) {
            (Ve(ze.tooltip, { contentID: t, decoratorID: a, targetID: e, on: !1 }),
              qe.delete(`${e}-${t}`));
          },
          hideAll() {
            const e = Array.from(qe.values());
            for (const t of e) this.hide(t.targetID, t.contentID);
          },
        },
        contextMenu: {
          open(e, t, a = 0, r) {
            (Ve(ze.contextMenu, {
              contentID: t,
              decoratorID: a,
              targetID: e,
              isMouseEvent: !0,
              on: !0,
              args: r,
            }),
              Ge.set(`${e}-${t}`, { targetID: e, contentID: t }));
          },
          hide(e, t, a = 0) {
            (Ve(ze.contextMenu, {
              contentID: t,
              decoratorID: a,
              targetID: e,
              on: !1,
              isMouseEvent: !1,
            }),
              Ge.delete(`${e}-${t}`));
          },
          hideAll() {
            const e = Array.from(Ge.values());
            for (const t of e) this.hide(t.targetID, t.contentID);
          },
        },
      }));
  });
function nt(e) {
  e.forEach((e) => {
    const t = at.get(e);
    t && t.forEach((e) => e(tt.added));
  });
}
function st(e) {
  e.forEach((e) => {
    const t = at.get(e);
    t && t.forEach((e) => e(tt.removed));
  });
}
var ot = l(() => {
  ((tt = { added: { type: "added" }, removed: { type: "removed" } }),
    (at = /* @__PURE__ */ new Map()),
    (() => {
      let e = !1;
      return function () {
        if (e && 0 === at.size)
          return (
            engine.off("subViews.onAdded", nt),
            engine.off("subViews.onRemoved", st),
            void (e = !1)
          );
        !1 === e &&
          at.size > 0 &&
          (engine.on("subViews.onAdded", nt), engine.on("subViews.onRemoved", st), (e = !0));
      };
    })());
});
var it,
  lt = l(() => {
    (Ye(),
      Ze(),
      Ke(),
      Je(),
      rt(),
      ot(),
      Object.keys($e).reduce(
        (e, t) => ((e[t] = () => viewEnv.getShowingStatus() === $e[t]), e),
        {},
      ));
  });
function dt(e) {
  const t = { callbacks: /* @__PURE__ */ new Map(), callbackId: void 0 };
  function a(e, ...a) {
    const r = t.callbacks.get(e);
    if (r) for (let t = 0; t < r.length; t++) r[t](...a);
  }
  return function (r, n) {
    void 0 === t.callbackId && (t.callbackId = engine.on(e, a));
    const s = (function (e) {
      const a = t.callbacks.get(e);
      if (a) return a;
      const r = [];
      return (t.callbacks.set(e, r), r);
    })(r);
    return (
      -1 === s.indexOf(n) && s.push(n),
      () =>
        (function (r, n) {
          const s = t.callbacks.get(r);
          if (!s) return console.warn(`Can't unsubscribe ${r} because no subscribers was found`);
          const o = s.indexOf(n);
          if (o < 0)
            return console.warn(`Can't unsubscribe ${String(r)} because callback was not found`);
          (s.splice(o, 1),
            0 === s.length && t.callbacks.delete(r),
            0 === t.callbacks.size &&
              void 0 !== t.callbackId &&
              (engine.off(e, a), (t.callbackId = void 0)));
        })(r, n)
    );
  };
}
var ct = l(() => {
    (window.sharedLayout,
      {
        nodeAdded: dt(
          (it = {
            NodeAdded: "layoutNodeAdded",
            NodeUpdated: "layoutNodeUpdated",
            NodeRemoved: "layoutNodeRemoved",
          }).NodeAdded,
        ),
        nodeUpdated: dt(it.NodeUpdated),
        nodeRemoved: dt(it.NodeRemoved),
      });
  }),
  ut = l(() => {
    (ye(), Ce(), Ye(), Xe(), lt(), ct());
  }),
  pt = l(() => {
    (ut(), ct());
  });
var ft,
  _t,
  ht = l(() => {}),
  mt = l(() => {
    ft = class {
      listeners = /* @__PURE__ */ new Set();
      on(e) {
        return (this.listeners.add(e), () => this.off(e));
      }
      off(e) {
        this.listeners.delete(e);
      }
      emit(e) {
        this.listeners.forEach((t) => t(e));
      }
    };
  });
function gt(
  { initializer: e = !0, rootId: t = 0, getRoot: a = _t, context: r = "model" } = {},
  { name: n = "DataLayer" } = {},
) {
  const s = /* @__PURE__ */ new Map(),
    o = { subscribersNotified: new ft() },
    i = engine.whenReady.then(() => {
      function e(e, t, a) {
        (a.forEach((a) => {
          const r = s.get(a);
          void 0 !== r && r(e, t);
        }),
          o.subscribersNotified.emit());
      }
      const t = [];
      return (
        engine.on("viewEnv.onDataChanged", e),
        t.push(() => engine.off("viewEnv.onDataChanged", e)),
        () => {
          t.forEach((e) => e());
        }
      );
    });
  function l() {
    try {
      const e = a(t);
      return r.split(".").reduce((e, t) => e[t], e);
    } catch (e) {
      throw new Error(`Failure get root of ${n}. Root id: ${t}. Context: ${r}`);
    }
  }
  const d = (e) => {
    const a = l();
    if ("string" != typeof e || 0 === e.length) return a;
    try {
      return e.split(".").reduce((e, t) => {
        if (!(t in e)) throw new Error(`Key "${t}" doesn't exists in part of model`);
        const a = e[t];
        return "function" == typeof a ? a.bind(e) : a;
      }, a);
    } catch (s) {
      throw new Error(`Failure readByPath in ${n}. Root id: ${t}. Context: ${r}:\n${s}\n`);
    }
  };
  function c(e) {
    viewEnv.removeDataChangedCallback(e, t)
      ? s.delete(e)
      : console.error("Can't remove callback by id:", e);
  }
  return {
    subscribe: (a, n) => {
      const o = (function (e, t, a) {
        return viewEnv.addDataChangedCallback(e, t, a);
      })("string" == typeof n ? `${r}.${n}` : r, t, !0);
      return (s.set(o, a), e && a(d(n), []), o);
    },
    readByPath: d,
    readSafeByPath: (e) => {
      const t = l();
      return "string" != typeof e || 0 === e.length
        ? t
        : e.split(".").reduce((e, t) => {
            const a = e?.[t];
            return "function" == typeof a ? a.bind(e) : a;
          }, t);
    },
    createCallback: (e, t) => {
      const a = d(t);
      return (...t) => {
        a(e(...t));
      };
    },
    createCallbackNoArgs: (e) => {
      const t = d(e);
      return () => {
        t();
      };
    },
    dispose: function () {
      if (0 === t || window.subViews.ids().includes(t)) for (const e of s.keys()) c(e);
      i.then((e) => e());
    },
    unsubscribe: c,
    events: o,
  };
}
var bt = l(() => {
  (pt(), mt(), (_t = (e) => (0 === e ? window : window.subViews.get(e))));
});
function vt(e, t) {
  return t
    ? (function (e, t) {
        if (!t) return e;
        const a = (function (e) {
          return e.startsWith("model") ? e.split(".").slice(1).join(".") : e;
        })(t);
        return e ? (0 === a.length ? e : `${a}.${e}`) : a;
      })(e, t.context)
    : e;
}
var wt,
  yt,
  xt,
  It = l(() => {
    mt();
  }),
  Rt = l(() => {
    (bt(), It());
  }),
  At = l(() => {});
function Tt(e, { shallow: t = !0, depth: a = 0, maxDepth: r = 32 } = {}) {
  const n = e,
    s = typeof e;
  if (a > r) throw new Error(`Too deeply nested to copy. Max is ${r}.`);
  if (wt.has(s)) return n;
  if ("function" === s) return;
  if (null === n) return n;
  const o = { depth: a + 1, maxDepth: r };
  if (Array.isArray(n)) return n.map((e) => Tt(e, o));
  if ("object" === s) {
    const r = n.constructor?.name ?? "UNKNOWN";
    if ("CoherentArrayProxy" === r) return e.map((e) => Tt(e.value, o));
    if ("Dict" === r) return;
    if ("UNKNOWN" === r) return;
    if (r.includes(":ViewModel:") || "Object" === r) {
      if (t && 0 === a) {
        const e = {};
        for (const t in n) {
          const a = n[t];
          yt.has(typeof a) && (e[t] = a);
        }
        return e;
      }
      {
        const e = {};
        for (const t in n) {
          const a = n[t],
            r = a?.constructor?.name ?? "UNKNOWN";
          xt.has(r) || "function" == typeof a || (e[t] = Tt(a, o));
        }
        return e;
      }
    }
    const s = {};
    for (const e of Object.keys(n)) "function" != typeof n[e] && (s[e] = Tt(n[e], o));
    return s;
  }
  return (console.error("Incorrect value to clone model", n), n);
}
var Et = l(() => {
    ((wt = new Set(["number", "string", "boolean", "bigint", "undefined"])),
      (yt = new Set(["number", "string", "boolean", "bigint"])),
      (xt = new Set(["Dict"])));
  }),
  Ct = l(() => {}),
  Pt = l(() => {}),
  kt = l(() => {}),
  St = l(() => {}),
  Mt = l(() => {}),
  Nt = l(() => {}),
  Ot = l(() => {
    (Ct(), Pt(), kt(), St(), Mt(), Nt());
  });
var Dt = l(() => {});
function Bt() {}
function jt(e) {
  return e;
}
function Ut() {
  return !1;
}
function Ft() {
  throw new Error("Unreachable absurd brach");
}
var $t,
  Lt = l(() => {});
function Ht(e, t, a, r) {
  return (e.addEventListener(t, a, r), () => e.removeEventListener(t, a, r));
}
var zt = l(() => {
  $t = class {
    _disposes = /* @__PURE__ */ new Set();
    add(e) {
      return (this._disposes.add(e), this);
    }
    remove(e) {
      return (this._disposes.delete(e), this);
    }
    dispose = () => {
      for (const e of this._disposes) e();
    };
  };
});
var Qt = l(() => {
  Lt();
});
var Vt = l(() => {});
var qt,
  Gt,
  Wt = l(() => {
    ("symbol" != typeof Symbol.dispose &&
      Object.defineProperty(Symbol, "dispose", { value: Symbol.for("dispose") }),
      "symbol" != typeof Symbol.asyncDispose &&
        Object.defineProperty(Symbol, "asyncDispose", { value: Symbol.for("asyncDispose") }));
  }),
  Yt = l(() => {
    !(function () {
      if (!self.fetch) {
        ((o.prototype.append = function (e, t) {
          ((e = n(e)), (t = s(t)));
          var a = this.map[e];
          (a || ((a = []), (this.map[e] = a)), a.push(t));
        }),
          (o.prototype.delete = function (e) {
            delete this.map[n(e)];
          }),
          (o.prototype.get = function (e) {
            var t = this.map[n(e)];
            return t ? t[0] : null;
          }),
          (o.prototype.getAll = function (e) {
            return this.map[n(e)] || [];
          }),
          (o.prototype.has = function (e) {
            return this.map.hasOwnProperty(n(e));
          }),
          (o.prototype.set = function (e, t) {
            this.map[n(e)] = [s(t)];
          }),
          (o.prototype.forEach = function (e) {
            var t = this;
            Object.getOwnPropertyNames(this.map).forEach(function (a) {
              e(a, t.map[a]);
            });
          }));
        var e =
            "FileReader" in self &&
            "Blob" in self &&
            (function () {
              try {
                return (new Blob(), !0);
              } catch (e) {
                return !1;
              }
            })(),
          t = "FormData" in self,
          a = ["DELETE", "GET", "HEAD", "OPTIONS", "POST", "PUT"],
          r = !(
            "undefined" == typeof window ||
            !window.ActiveXObject ||
            (window.XMLHttpRequest && new XMLHttpRequest().dispatchEvent)
          );
        (c.call(u.prototype),
          c.call(_.prototype),
          (self.Headers = o),
          (self.Request = u),
          (self.Response = _),
          (self.fetch = function (t, a) {
            var n;
            return (
              (n = u.prototype.isPrototypeOf(t) && !a ? t : new u(t, a)),
              new fetch.Promise(function (t, a) {
                var s = (function () {
                  return r && !/^(get|post|head|put|delete|options)$/i.test(this.method)
                    ? ((this.usingActiveXhr = !0), new ActiveXObject("Microsoft.XMLHTTP"))
                    : new XMLHttpRequest();
                })();
                function o() {
                  if (4 === s.readyState) {
                    var e = 1223 === s.status ? 204 : s.status;
                    if (e < 100 || e > 599)
                      a(/* @__PURE__ */ new TypeError("Network request failed"));
                    else {
                      var r = {
                        status: e,
                        statusText: s.statusText,
                        headers: f(s),
                        url:
                          "responseURL" in s
                            ? s.responseURL
                            : /^X-Request-URL:/m.test(s.getAllResponseHeaders())
                              ? s.getResponseHeader("X-Request-URL")
                              : void 0,
                      };
                      t(new _("response" in s ? s.response : s.responseText, r));
                    }
                  }
                }
                ("cors" === n.credentials && (s.withCredentials = !0),
                  (s.onreadystatechange = o),
                  self.usingActiveXhr ||
                    ((s.onload = o),
                    (s.onerror = function () {
                      a(/* @__PURE__ */ new TypeError("Network request failed"));
                    })),
                  s.open(n.method, n.url, !0),
                  "responseType" in s && e && (s.responseType = "blob"),
                  n.headers.forEach(function (e, t) {
                    t.forEach(function (t) {
                      s.setRequestHeader(e, t);
                    });
                  }),
                  s.send(void 0 === n._bodyInit ? null : n._bodyInit));
              })
            );
          }),
          (fetch.Promise = self.Promise),
          (self.fetch.polyfill = !0));
      }
      function n(e) {
        if (("string" != typeof e && (e = e.toString()), /[^a-z0-9\-#$%&'*+.\^_`|~]/i.test(e)))
          throw new TypeError("Invalid character in header field name");
        return e.toLowerCase();
      }
      function s(e) {
        return ("string" != typeof e && (e = e.toString()), e);
      }
      function o(e) {
        this.map = {};
        var t = this;
        e instanceof o
          ? e.forEach(function (e, a) {
              a.forEach(function (a) {
                t.append(e, a);
              });
            })
          : e &&
            Object.getOwnPropertyNames(e).forEach(function (a) {
              t.append(a, e[a]);
            });
      }
      function i(e) {
        if (e.bodyUsed) return fetch.Promise.reject(/* @__PURE__ */ new TypeError("Already read"));
        e.bodyUsed = !0;
      }
      function l(e) {
        return new fetch.Promise(function (t, a) {
          ((e.onload = function () {
            t(e.result);
          }),
            (e.onerror = function () {
              a(e.error);
            }));
        });
      }
      function d(e) {
        var t = new FileReader();
        return (t.readAsArrayBuffer(e), l(t));
      }
      function c() {
        return (
          (this.bodyUsed = !1),
          (this._initBody = function (a) {
            if (((this._bodyInit = a), "string" == typeof a)) this._bodyText = a;
            else if (e && Blob.prototype.isPrototypeOf(a)) this._bodyBlob = a;
            else if (t && FormData.prototype.isPrototypeOf(a)) this._bodyFormData = a;
            else {
              if (a) throw new Error("unsupported BodyInit type");
              this._bodyText = "";
            }
          }),
          e
            ? ((this.blob = function () {
                var e = i(this);
                if (e) return e;
                if (this._bodyBlob) return fetch.Promise.resolve(this._bodyBlob);
                if (this._bodyFormData) throw new Error("could not read FormData body as blob");
                return fetch.Promise.resolve(new Blob([this._bodyText]));
              }),
              (this.arrayBuffer = function () {
                return this.blob().then(d);
              }),
              (this.text = function () {
                var e,
                  t,
                  a = i(this);
                if (a) return a;
                if (this._bodyBlob)
                  return ((e = this._bodyBlob), (t = new FileReader()).readAsText(e), l(t));
                if (this._bodyFormData) throw new Error("could not read FormData body as text");
                return fetch.Promise.resolve(this._bodyText);
              }))
            : (this.text = function () {
                var e = i(this);
                return e || fetch.Promise.resolve(this._bodyText);
              }),
          t &&
            (this.formData = function () {
              return this.text().then(p);
            }),
          (this.json = function () {
            return this.text().then(function (e) {
              return JSON.parse(e);
            });
          }),
          this
        );
      }
      function u(e, t) {
        var r, n;
        if (
          ((t = t || {}),
          (this.url = e),
          (this.credentials = t.credentials || "omit"),
          (this.headers = new o(t.headers)),
          (this.method =
            ((r = t.method || "GET"), (n = r.toUpperCase()), a.indexOf(n) > -1 ? n : r)),
          (this.mode = t.mode || null),
          (this.referrer = null),
          ("GET" === this.method || "HEAD" === this.method) && t.body)
        )
          throw new TypeError("Body not allowed for GET or HEAD requests");
        this._initBody(t.body);
      }
      function p(e) {
        var t = new FormData();
        return (
          e
            .trim()
            .split("&")
            .forEach(function (e) {
              if (e) {
                var a = e.split("="),
                  r = a.shift().replace(/\+/g, " "),
                  n = a.join("=").replace(/\+/g, " ");
                t.append(decodeURIComponent(r), decodeURIComponent(n));
              }
            }),
          t
        );
      }
      function f(e) {
        var t = new o();
        return (
          e
            .getAllResponseHeaders()
            .trim()
            .split("\n")
            .forEach(function (e) {
              var a = e.trim().split(":"),
                r = a.shift().trim(),
                n = a.join(":").trim();
              t.append(r, n);
            }),
          t
        );
      }
      function _(e, t) {
        (t || (t = {}),
          this._initBody(e),
          (this.type = "default"),
          (this.url = null),
          (this.status = t.status),
          (this.ok = this.status >= 200 && this.status < 300),
          (this.statusText = t.statusText),
          (this.headers = t.headers instanceof o ? t.headers : new o(t.headers)),
          (this.url = t.url || ""));
      }
    })();
  }),
  Xt = l(() => {
    (Yt(), (qt = fetch));
  });
function Zt(e, t) {
  return e.reduce((e, a) => ({ ...e, [`${t}_${a}`.toUpperCase()]: `${t}${a}` }), {});
}
var Kt,
  Jt = l(() => {
    var e;
    ((Gt = {
      NONE: "NONE",
      ...((e = [
        "Escape",
        "Enter",
        "Space",
        "Delete",
        "Backspace",
        "Tab",
        "Home",
        "Slash",
        "Backslash",
        "Period",
        "Comma",
        "Quote",
        "Semicolon",
        "Insert",
        "End",
        "Minus",
      ]),
      e.reduce((e, t) => ({ ...e, [`${t}`.toUpperCase()]: t }), {})),
      ...Zt(
        [
          "A",
          "B",
          "C",
          "D",
          "E",
          "F",
          "G",
          "H",
          "I",
          "J",
          "K",
          "L",
          "M",
          "N",
          "O",
          "P",
          "Q",
          "R",
          "S",
          "T",
          "U",
          "V",
          "W",
          "X",
          "Y",
          "Z",
        ],
        "Key",
      ),
      ...Zt(["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"], "Digit"),
      ...Zt(["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"], "NumPad"),
      ...Zt(["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"], "F"),
      ...Zt(["Multiply", "Divide", "Add", "Subtract", "Decimal"], "Numpad"),
      ...Zt(["Left", "Right", "Up", "Down"], "Arrow"),
      ...Zt(["Up", "Down"], "Page"),
      ...Zt(["Left", "Right"], "Bracket"),
    }),
      new Set(Object.values(Gt)));
  }),
  ea = l(() => {}),
  ta = l(() => {});
function aa(e, t) {
  if (!(t >= e.length)) return Array.isArray(e) ? e[t] : e[t]?.value;
}
function ra(e, t) {
  return Array.isArray(e) ? e.map(t) : e.map((e, a, r) => t(e?.value, a, r));
}
function na(e, t, a) {
  const r = [];
  for (let n = 0; n < e.length; n++) {
    const s = Kt(e, n);
    t(s, n, e) && r.push(a(s, n, e));
  }
  return r;
}
function sa(e) {
  const t = [];
  return (
    (function (e, t) {
      for (let a = 0; a < e.length; a++) t(Kt(e, a), a, e);
    })(e, (e) => {
      !1 !== e && null != e && t.push(e);
    }),
    t
  );
}
var oa = l(() => {
    Kt = aa;
  }),
  ia = l(() => {
    oa();
  }),
  la = /* @__PURE__ */ d((e, t) => {
    t.exports = globalThis.module_externals.mobx;
  }),
  da = l(() => {
    la();
  }),
  ca = l(() => {}),
  ua = l(() => {}),
  pa = l(() => {}),
  fa = l(() => {}),
  _a = l(() => {}),
  ha = l(() => {}),
  ma = l(() => {}),
  ga = l(() => {}),
  ba = l(() => {});
function va(e, t) {
  e || console.error(t || "Assertion failed");
}
var wa = l(() => {
  va.log = function (e, t) {
    e || console.error(t || "Assertion failed");
  };
});
function ya(e, t, a) {
  return "function" == typeof t
    ? xa(0, e, t)
    : (va(void 0 !== a, "fn must be defined"), xa(e, t, a));
}
function xa(e, t, a) {
  const r = new Array(t - e);
  for (let n = e; n < t; n++) r[n] = a(n);
  return r;
}
var Ia,
  Ra,
  Aa = l(() => {
    wa();
  }),
  Ta = l(() => {}),
  Ea = l(() => {}),
  Ca = l(() => {}),
  Pa = l(() => {}),
  ka = l(() => {}),
  Sa = l(() => {}),
  Ma = l(() => {}),
  Na = l(() => {}),
  Oa = l(() => {}),
  Da = l(() => {
    (ae(), ["ko", "no"].includes(t.resolve("langCode")));
  }),
  Ba = l(() => {}),
  ja = l(() => {}),
  Ua = l(() => {}),
  Fa = l(() => {}),
  $a = l(() => {}),
  La = l(() => {}),
  Ha = l(() => {});
function za(e) {
  const t = [],
    a = e
      .replace(/&nbsp;/g, " ")
      .replace(/ /g, " ")
      .matchAll(
        /[(（《「]*["'][^'"]*["'][。，:;：；—！!？?》」•%)、]*|.*?(?=[(（《「]*["'])|.*/gsu,
      );
  for (const [r] of a) {
    const e = r.matchAll(
      /[(（《「“‘'"]*[\u4E00-\u9FFF\u3400-\u4DBF%][。，:;：；—！!？?》」•%)、’”'"]*|[(（《「“‘'"]*[a-zA-Z0-9-.,]+[。，:;：；—！!？?》」•%)、’”'"]*|\xa0|[^\u4E00-\u9FFF\u3400-\u4DBF\s]/gu,
    );
    for (const [a] of e) t.push(a);
  }
  return t;
}
function Qa(e) {
  const t = [],
    a = e
      .replace(/&nbsp;/g, " ")
      .matchAll(
        /[【「(（『《]?[\u4E00-\u9FFF\u3040-\u309F\u30A0-\u30FF%](?:[。!?、…・ー—–!%?）)】」》』]+)?|[「【(（『《]?\d+(?:,\d{3})*(?:\s*[a-zA-Z\u3040-\u30FF/%]+)?(?:[。，、:;：；!?）)】」》・%)、]+)?|[「【(（『《]?[a-zA-Z0-9]+(?:[-/][a-zA-Z0-9]+)*(?:\s*[。!?、…・ー—–!?》】」）)』]+)?|\u00A0|[^\s]/gu,
      );
  for (const [r] of a) t.push(r);
  return t;
}
function Va(e) {
  const t = [],
    a = e
      .replace(/&nbsp;/g, " ")
      .matchAll(
        /\s+|\u00A0|[【「(（『《]?[\uAC00-\uD7AF\u1100-\u11FF\u3130-\u318F%](?:[。!?、…・ー—–!%?）)】」》『]+)?|[「【(（『《]?\d+(?:,\d{3})*(?:\s*[a-zA-Z\uAC00-\uD7AF\u1100-\u11FF\u3130-\u318F/%]+)?(?:[。，、:;：；!?）)】」》・%)、]+)?|[「【(（『《]?[a-zA-Z0-9]+(?:[-/][a-zA-Z0-9]+)*(?:\s*[。!?、…・ー—–!?》】」）)』]+)?|[^\s]/gu,
      );
  for (const [r] of a) t.push(r);
  return t;
}
function qa(e) {
  const t = [],
    a = e
      .replace(/&nbsp;/g, " ")
      .matchAll(
        /[【「(（『"《]?[\u0E00-\u0E7F%](?:[\u0E31\u0E34-\u0E3A\u0E47-\u0E4E。!?,.:、…・/ー—–!%+?）)】」"》』]+)?|[「【(（『《"]?\d+(?:,\d{3})*(?:-\d+(?:,\d{3})*)?(?:\s*[a-zA-Z\u0E00-\u0E7F/%]+)?(?:[。.,，、:;：；!?）)】」"》・%)、]+)?|[「【(（『《"]?[a-zA-Z0-9]+(?:[-/][a-zA-Z0-9]+)*(?:\s*[。!?、…・ー—–!?"》】」）)』]+)?|[\u00A0 ]|[^\s]/gu,
      );
  for (const [r] of a)
    /^\s+$/.test(r)
      ? t.length
        ? (t[t.length - 1] += r)
        : t.push(r)
      : 1 === t.length && t[0]?.startsWith("  ")
        ? (t[0] = " " + r)
        : t.push(r);
  return t;
}
function Ga(e) {
  return e.split(" ");
}
var Wa,
  Ya = l(() => {
    ((Ia = { zh_cn: za, zh_sg: za, zh_tw: za, ja: Qa, ko: Va, th: qa }),
      (Ra = new Set(["zh_cn", "zh_sg", "zh_tw", "ja", "ko", "th"])));
  }),
  Xa = l(() => {}),
  Za = l(() => {
    (ie(),
      ce(),
      Rt(),
      At(),
      Et(),
      Ot(),
      Dt(),
      pt(),
      Lt(),
      zt(),
      Qt(),
      Vt(),
      Wt(),
      Xt(),
      Jt(),
      ia(),
      da(),
      ta(),
      ca(),
      ua(),
      pa(),
      fa(),
      _a(),
      ha(),
      ma(),
      ea(),
      ga(),
      ba(),
      Aa(),
      wa(),
      mt(),
      we(),
      Ta(),
      Ea(),
      Ca(),
      Pa(),
      ka(),
      Sa(),
      ht(),
      Ma(),
      Na(),
      Oa(),
      Da(),
      Te(),
      Ie(),
      Ba(),
      ja(),
      Ua(),
      Fa(),
      $a(),
      La(),
      Ha(),
      Ya(),
      Xa());
  });
function Ka() {
  return Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 9);
}
var Ja,
  er,
  tr,
  ar,
  rr = l(() => {
    (re(),
      Za(),
      (Wa = { overview: X, teamsStatistics: Z, progression: K, financialReport: J }),
      Object.values(Wa));
  }),
  nr = /* @__PURE__ */ d((e, t) => {
    t.exports = globalThis.module_externals.React;
  }),
  sr = /* @__PURE__ */ d((e, t) => {
    t.exports = globalThis.module_externals.wg.mediaWrapper;
  }),
  or = /* @__PURE__ */ d((e, t) => {
    t.exports = globalThis.module_externals.jsxRuntime;
  });
function ir(e) {
  const a = e;
  return (0, Ja.forwardRef)(function (e, r) {
    const n = e,
      s = (0, er.useAdaptive)(n, n.adaptive),
      { path: o, ...i } = s,
      l = s.images ?? t.resolve("images"),
      d = { ...i, ref: r };
    {
      const e = o ? l.readOr(o, ar, "warn") : void 0;
      return e
        ? /* @__PURE__ */ /* @__PURE__ */ (0, tr.jsx)(a, { ...d, src: e })
        : /* @__PURE__ */ /* @__PURE__ */ (0, tr.jsx)(a, { ...d, unknown: !0 });
    }
  });
}
var lr,
  dr,
  cr,
  ur,
  pr,
  fr,
  _r = l(() => {
    (ae(), (Ja = /* @__PURE__ */ c(nr(), 1)), (er = sr()), (tr = or()), (ar = () => {}));
  }),
  hr = l(() => {
    ((lr = /* @__PURE__ */ c(nr(), 1)),
      _r(),
      (dr = or()),
      (cr = {
        background:
          "linear-gradient(45deg, #ccc 25%, transparent 25%),\nlinear-gradient(-45deg, #ccc 25%, transparent 25%),\nlinear-gradient(45deg, transparent 75%, #ccc 75%),\nlinear-gradient(-45deg, transparent 75%, #ccc 75%)",
        backgroundSize: "20rem 20rem",
        backgroundPosition: "0 0, 0 10rem, 10rem -10rem, -10rem 0rem",
        backgroundColor: "#000",
      }),
      (0, lr.forwardRef)(function (e, t) {
        if (!e.src) {
          const {
            repeat: a,
            fit: r,
            position: n,
            width: s,
            src: o,
            height: i,
            unselectable: l,
            unknownStyle: d = cr,
            ...c
          } = e; /* @__PURE__ */ /* @__PURE__ */
          return (0, dr.jsx)("div", {
            ...c,
            ref: t,
            style: { width: e.width, height: e.height, ...d, ...e.style },
          });
        }
        const {
          repeat: a,
          fit: r,
          position: n,
          width: s,
          height: o,
          unknownStyle: i,
          unselectable: l,
          ...d
        } = e; /* @__PURE__ */ /* @__PURE__ */
        return (0, dr.jsx)("div", {
          ...d,
          ref: t,
          style: {
            backgroundImage: `url(${e.src})`,
            backgroundRepeat: a ?? "no-repeat",
            backgroundSize: r ?? "contain",
            backgroundPosition: n ?? "center center",
            width: "number" == typeof s ? `${s}rem` : s,
            height: "number" == typeof o ? `${o}rem` : o,
            ...d.style,
          },
        });
      }),
      (ur = ir(
        (0, lr.forwardRef)(function (e, t) {
          if (e.unknown) {
            const {
              repeat: a,
              fit: r,
              position: n,
              width: s,
              src: o,
              height: i,
              unselectable: l,
              unknown: d,
              unknownStyle: c = cr,
              ...u
            } = e; /* @__PURE__ */ /* @__PURE__ */
            return (0, dr.jsx)("div", {
              ...u,
              ref: t,
              style: { width: e.width, height: e.height, ...c, ...e.style },
            });
          }
          const {
            repeat: a,
            fit: r,
            position: n,
            width: s,
            height: o,
            unknownStyle: i,
            unknown: l,
            unselectable: d,
            ...c
          } = e; /* @__PURE__ */ /* @__PURE__ */
          return (0, dr.jsx)("div", {
            ...c,
            ref: t,
            style: {
              backgroundImage: `url(${e.src})`,
              backgroundRepeat: a ?? "no-repeat",
              backgroundSize: r ?? "contain",
              backgroundPosition: n ?? "center center",
              width: "number" == typeof s ? `${s}rem` : s,
              height: "number" == typeof o ? `${o}rem` : o,
              ...c.style,
            },
          });
        }),
      )),
      ir(
        (0, lr.forwardRef)(function (e, t) {
          const {
            width: a,
            height: r,
            src: n,
            unselectable: s,
            unknown: o,
            unknownStyle: i = cr,
            ...l
          } = e;
          return e.unknown
            ? /* @__PURE__ */ /* @__PURE__ */ (0, dr.jsx)("div", {
                ...l,
                style: { width: e.width, height: e.height, ...i },
              })
            : /* @__PURE__ */ /* @__PURE__ */ (0, dr.jsx)("img", {
                ...l,
                ref: t,
                src: n,
                width: a,
                height: r,
              });
        }),
      ));
  }),
  mr = l(() => {
    pr = {
      base: "Divider_80a19f4b",
      fadeIn: "Divider_fadeIn_76b1f722",
      fadeInThreeQuarters: "Divider_fadeInThreeQuarters_76b1f722",
      fadeInHalf: "Divider_fadeInHalf_76b1f722",
      fadeOut: "Divider_fadeOut_76b1f722",
      fadeInWithScale: "Divider_fadeInWithScale_76b1f722",
      slideUp: "Divider_slideUp_76b1f722",
      scale: "Divider_scale_76b1f722",
      raysAppearance: "Divider_raysAppearance_76b1f722",
      rotate: "Divider_rotate_76b1f722",
      "reverse-rotate": "Divider_reverse-rotate_76b1f722",
      glowAppearance: "Divider_glowAppearance_76b1f722",
      highlightAppearance: "Divider_highlightAppearance_76b1f722",
      blink: "Divider_blink_76b1f722",
      slideUpIn: "Divider_slideUpIn_76b1f722",
    };
  });
function gr({ classNames: e }) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, fr.jsx)("div", {
    className: se(pr.base, e?.base),
    children: /* @__PURE__ */ /* @__PURE__ */ (0, fr.jsx)(ur, {
      className: e?.image,
      width: "100%",
      height: "100%",
      path: "post_battle.row_divider",
      fit: "cover",
    }),
  });
}
var br = l(() => {
  (hr(), Za(), mr(), (fr = or()));
});
function vr(e) {
  return () => {
    Fe.sound(e);
  };
}
var wr,
  yr,
  xr,
  Ir,
  Rr = l(() => {
    (Za(), Ar());
  }),
  Ar = l(() => {
    (Rr(),
      (wr = {
        click: vr("play"),
        "hot-key": vr("play"),
        "mouse-enter": vr("highlight"),
        increaseAmount: vr("gui_hangar_progressbar_pointer_drag"),
        decreaseAmount: vr("gui_hangar_progressbar_pointer_drag"),
        increaseAmountRoll: vr("gui_hangar_progressbar_pointer_drag"),
        decreaseAmountRoll: vr("gui_hangar_progressbar_pointer_drag"),
        close: vr("cancelcloseno"),
        "show-context-menu": vr("tabb"),
        progressSimple: vr("gui_hangar_progressbar_simple"),
        increaseDelta: vr("gui_hangar_progressbar_delta_increase"),
        decreaseDelta: vr("gui_hangar_progressbar_delta_decrease"),
        increaseDeltaMax: vr("gui_hangar_progressbar_delta_max"),
        pointerGrab: vr("gui_hangar_progressbar_pointer_grab"),
        pointerDrag: vr("gui_hangar_progressbar_pointer_drag"),
      }));
  });
function Tr({ severity: e, overrides: t, silent: a = !1, children: r }) {
  const n = (0, yr.useMemo)(() => ({ ...wr, ...t }), [t]),
    s = (0, yr.useMemo)(
      () => ({
        play: function (t, r) {
          if (a) return;
          const s = n[t];
          if (!s) return (void 0 !== e && h(`There is no sound for event: ${t}`, e), void Be(t));
          s(r);
        },
        settings: { plays: n, severity: e, silent: a },
      }),
      [n, e, a],
    ); /* @__PURE__ */ /* @__PURE__ */
  return (0, xr.jsx)(Ir.Provider, { value: s, children: r });
}
function Er() {
  const e = (0, yr.useContext)(Ir);
  if (!e) throw new Error("hook useSounds must be used within SoundsProvider");
  return e;
}
var Cr,
  Pr,
  kr,
  Sr,
  Mr,
  Nr,
  Or = l(() => {
    (g(),
      (yr = /* @__PURE__ */ c(nr())),
      Za(),
      Ar(),
      (xr = or()),
      (Ir = (0, yr.createContext)(null)));
  }),
  Dr = l(() => {
    (Or(), Rr(), Ar());
  }),
  Br = l(() => {
    ((Cr = (e, t) => {
      e && ("function" == typeof e ? e(t) : (e.current = t));
    }),
      (Pr = (e) => (t) => {
        e.forEach((e) => Cr(e, t));
      }));
  }),
  jr = l(() => {
    /* @__PURE__ */ c(nr(), 1);
  }),
  Ur = l(() => {
    /* @__PURE__ */ (c(nr(), 1), Za());
  }),
  Fr = l(() => {
    ((kr = /* @__PURE__ */ c(nr(), 1)),
      (Sr = (e) => {
        const t = (0, kr.useRef)(void 0);
        return (
          (0, kr.useEffect)(() => {
            t.current = e;
          }, [e]),
          t.current
        );
      }));
  }),
  $r = l(() => {
    /* @__PURE__ */ (c(nr(), 1), Za());
  }),
  Lr = l(() => {
    /* @__PURE__ */ c(nr(), 1);
  });
function Hr(e) {
  const t = (0, Mr.useRef)(e);
  return (
    (0, Mr.useLayoutEffect)(() => {
      t.current = e;
    }),
    (0, Mr.useCallback)((...e) => (0, t.current)(...e), Nr)
  );
}
var zr,
  Qr = l(() => {
    ((Mr = /* @__PURE__ */ c(nr(), 1)), (Nr = []));
  }),
  Vr = l(() => {
    /* @__PURE__ */ (c(nr(), 1), Qr());
  }),
  qr = l(() => {
    /* @__PURE__ */ (c(nr(), 1), Za(), Vr());
  }),
  Gr = l(() => {
    /* @__PURE__ */ c(nr(), 1);
  }),
  Wr = l(() => {
    /* @__PURE__ */ c(nr(), 1);
  }),
  Yr = l(() => {
    /* @__PURE__ */ c(nr(), 1);
  });
function Xr(e) {
  (0, zr.useEffect)(() => e, []);
}
var Zr,
  Kr,
  Jr,
  en,
  tn,
  an,
  rn,
  nn,
  sn,
  on,
  ln,
  dn,
  cn,
  un = l(() => {
    zr = /* @__PURE__ */ c(nr(), 1);
  }),
  pn = l(() => {
    /* @__PURE__ */ (c(nr(), 1), un());
  }),
  fn = l(() => {
    /* @__PURE__ */ (c(nr(), 1), Qr());
  }),
  _n = l(() => {
    /* @__PURE__ */ c(nr(), 1);
  }),
  hn = l(() => {
    Za();
  }),
  mn = l(() => {
    ((Zr = /* @__PURE__ */ c(nr(), 1)), Za(), md(), hn(), or(), (0, Zr.createContext)(void 0));
  }),
  gn = l(() => {
    mn();
  }),
  bn = l(() => {
    /* @__PURE__ */ (c(nr(), 1), Za(), gn());
  }),
  vn = l(() => {
    /* @__PURE__ */ c(nr(), 1);
  }),
  wn = l(() => {
    /* @__PURE__ */ c(nr(), 1);
  });
function yn(e, t) {
  cn ? (t.delete(e), e(0)) : (t.add(e), xn());
}
function xn() {
  ln < 0 && ((ln = 0), "demand" !== Jr.frameLoop && on(In));
}
function In() {
  ~ln && (on(In), Jr.batchedUpdates(Rn));
}
function Rn() {
  const e = ln;
  ln = Jr.now();
  const t = sn(ln);
  (t && (Tn(nn.splice(0, t), (e) => e.handler()), (dn -= t)),
    dn
      ? (tn.flush(),
        Kr.flush(e ? Math.min(64, ln - e) : 16.667),
        an.flush(),
        en.flush(),
        rn.flush())
      : (ln = -1));
}
function An() {
  let e = /* @__PURE__ */ new Set(),
    t = e;
  return {
    add(a) {
      ((dn += t != e || e.has(a) ? 0 : 1), e.add(a));
    },
    delete: (a) => ((dn -= t == e && e.has(a) ? 1 : 0), e.delete(a)),
    flush(a) {
      t.size &&
        ((e = /* @__PURE__ */ new Set()),
        (dn -= t.size),
        Tn(t, (t) => t(a) && e.add(t)),
        (dn += e.size),
        (t = e));
    },
  };
}
function Tn(e, t) {
  e.forEach((e) => {
    try {
      t(e);
    } catch (a) {
      Jr.catch(a);
    }
  });
}
var En,
  Cn,
  Pn,
  kn,
  Sn,
  Mn,
  Nn,
  On,
  Dn,
  Bn,
  jn,
  Un,
  Fn,
  $n,
  Ln,
  Hn,
  zn,
  Qn,
  Vn,
  qn,
  Gn,
  Wn,
  Yn,
  Xn,
  Zn,
  Kn,
  Jn,
  es,
  ts,
  as,
  rs,
  ns,
  ss,
  os,
  is,
  ls,
  ds,
  cs,
  us,
  ps,
  fs,
  _s,
  hs,
  ms,
  gs,
  bs,
  vs,
  ws,
  ys,
  xs,
  Is,
  Rs,
  As,
  Ts,
  Es,
  Cs,
  Ps,
  ks,
  Ss,
  Ms,
  Ns,
  Os,
  Ds,
  Bs,
  js,
  Us,
  Fs,
  $s,
  Ls,
  Hs,
  zs,
  Qs,
  Vs = l(() => {
    ((Kr = An()),
      (Jr = (e) => yn(e, Kr)),
      (en = An()),
      (Jr.write = (e) => yn(e, en)),
      (tn = An()),
      (Jr.onStart = (e) => yn(e, tn)),
      (an = An()),
      (Jr.onFrame = (e) => yn(e, an)),
      (rn = An()),
      (Jr.onFinish = (e) => yn(e, rn)),
      (nn = []),
      (Jr.setTimeout = (e, t) => {
        const a = Jr.now() + t,
          r = () => {
            const e = nn.findIndex((e) => e.cancel == r);
            (~e && nn.splice(e, 1), (dn -= ~e ? 1 : 0));
          },
          n = { time: a, handler: e, cancel: r };
        return (nn.splice(sn(a), 0, n), (dn += 1), xn(), n);
      }),
      (sn = (e) => ~(~nn.findIndex((t) => t.time > e) || ~nn.length)),
      (Jr.cancel = (e) => {
        (tn.delete(e), an.delete(e), rn.delete(e), Kr.delete(e), en.delete(e));
      }),
      (Jr.sync = (e) => {
        ((cn = !0), Jr.batchedUpdates(e), (cn = !1));
      }),
      (Jr.throttle = (e) => {
        let t;
        function a() {
          try {
            e(...t);
          } finally {
            t = null;
          }
        }
        function r(...e) {
          ((t = e), Jr.onStart(a));
        }
        return (
          (r.handler = e),
          (r.cancel = () => {
            (tn.delete(a), (t = null));
          }),
          r
        );
      }),
      (on = "undefined" != typeof window ? window.requestAnimationFrame : () => {}),
      (Jr.use = (e) => (on = e)),
      (Jr.now = "undefined" != typeof performance ? () => performance.now() : Date.now),
      (Jr.batchedUpdates = (e) => e()),
      (Jr.catch = console.error),
      (Jr.frameLoop = "always"),
      (Jr.advance = () => {
        "demand" !== Jr.frameLoop
          ? console.warn(
              "Cannot call the manual advancement of rafz whilst frameLoop is not set as demand",
            )
          : Rn();
      }),
      (ln = -1),
      (dn = 0),
      (cn = !1));
  });
function qs() {}
function Gs(e, t) {
  if (Bn.arr(e)) {
    if (!Bn.arr(t) || e.length !== t.length) return !1;
    for (let a = 0; a < e.length; a++) if (e[a] !== t[a]) return !1;
    return !0;
  }
  return e === t;
}
function Ws(e, t, a) {
  if (Bn.arr(e)) for (let r = 0; r < e.length; r++) t.call(a, e[r], `${r}`);
  else for (const r in e) e.hasOwnProperty(r) && t.call(a, e[r], r);
}
function Ys(e, t) {
  if (e.size) {
    const a = Array.from(e);
    (e.clear(), jn(a, t));
  }
}
function Xs() {
  (Gn.forEach(Zs), Gn.clear(), Jr(Js));
}
function Zs(e) {
  Wn.includes(e) || Ks(e);
}
function Ks(e) {
  Wn.splice(
    (function (e, t) {
      const a = e.findIndex(t);
      return a < 0 ? e.length : a;
    })(Wn, (t) => t.priority > e.priority),
    0,
    e,
  );
}
function Js(e) {
  const t = Yn;
  for (let a = 0; a < Wn.length; a++) {
    const r = Wn[a];
    ((Xn = r.priority), r.idle || (Vn(r), r.advance(e), r.idle || t.push(r)));
  }
  return ((Xn = 0), ((Yn = Wn).length = 0), (Wn = t).length > 0);
}
function eo(...e) {
  return "\\(\\s*(" + e.join(")\\s*,\\s*(") + ")\\s*\\)";
}
function to(e, t, a) {
  return (
    a < 0 && (a += 1),
    a > 1 && (a -= 1),
    a < 1 / 6 ? e + 6 * (t - e) * a : a < 0.5 ? t : a < 2 / 3 ? e + (t - e) * (2 / 3 - a) * 6 : e
  );
}
function ao(e, t, a) {
  const r = a < 0.5 ? a * (1 + t) : a + t - a * t,
    n = 2 * a - r,
    s = to(n, r, e + 1 / 3),
    o = to(n, r, e),
    i = to(n, r, e - 1 / 3);
  return (Math.round(255 * s) << 24) | (Math.round(255 * o) << 16) | (Math.round(255 * i) << 8);
}
function ro(e) {
  const t = parseInt(e, 10);
  return t < 0 ? 0 : t > 255 ? 255 : t;
}
function no(e) {
  return (((parseFloat(e) % 360) + 360) % 360) / 360;
}
function so(e) {
  const t = parseFloat(e);
  return t < 0 ? 0 : t > 1 ? 255 : Math.round(255 * t);
}
function oo(e) {
  const t = parseFloat(e);
  return t < 0 ? 0 : t > 100 ? 1 : t / 100;
}
function io(e) {
  let t = (function (e) {
    let t;
    return "number" == typeof e
      ? e >>> 0 === e && e >= 0 && e <= 4294967295
        ? e
        : null
      : (t = ls.exec(e))
        ? parseInt(t[1] + "ff", 16) >>> 0
        : zn && void 0 !== zn[e]
          ? zn[e]
          : (t = as.exec(e))
            ? ((ro(t[1]) << 24) | (ro(t[2]) << 16) | (ro(t[3]) << 8) | 255) >>> 0
            : (t = rs.exec(e))
              ? ((ro(t[1]) << 24) | (ro(t[2]) << 16) | (ro(t[3]) << 8) | so(t[4])) >>> 0
              : (t = os.exec(e))
                ? parseInt(t[1] + t[1] + t[2] + t[2] + t[3] + t[3] + "ff", 16) >>> 0
                : (t = ds.exec(e))
                  ? parseInt(t[1], 16) >>> 0
                  : (t = is.exec(e))
                    ? parseInt(t[1] + t[1] + t[2] + t[2] + t[3] + t[3] + t[4] + t[4], 16) >>> 0
                    : (t = ns.exec(e))
                      ? (255 | ao(no(t[1]), oo(t[2]), oo(t[3]))) >>> 0
                      : (t = ss.exec(e))
                        ? (ao(no(t[1]), oo(t[2]), oo(t[3])) | so(t[4])) >>> 0
                        : null;
  })(e);
  return null === t
    ? e
    : ((t = t || 0),
      `rgba(${(4278190080 & t) >>> 24}, ${(16711680 & t) >>> 16}, ${(65280 & t) >>> 8}, ${(255 & t) / 255})`);
}
function lo(e, t) {
  const a = e[ws];
  a &&
    a.forEach((e) => {
      !(function (e, t) {
        e.eventObserved ? e.eventObserved(t) : e(t);
      })(e, t);
    });
}
function co(e, t) {
  if (e[vs]) {
    let a = e[ws];
    (a || Ts(e, ws, (a = /* @__PURE__ */ new Set())),
      a.has(t) || (a.add(t), e.observerAdded && e.observerAdded(a.size, t)));
  }
  return t;
}
function uo(e, t) {
  const a = e[ws];
  if (a && a.has(t)) {
    const r = a.size - 1;
    (r ? a.delete(t) : (e[ws] = null), e.observerRemoved && e.observerRemoved(r, t));
  }
}
function po(e) {
  return Bn.str(e) && ("#" == e[0] || /\d/.test(e) || (!$n() && Ss.test(e)) || e in (zn || {}));
}
function fo() {
  const e = (0, En.useState)()[1],
    t = Hs();
  return () => {
    t.current && e(Math.random());
  };
}
function _o(e) {
  const t = (0, Mn.useRef)();
  return (
    (0, Mn.useEffect)(() => {
      t.current = e;
    }),
    t.current
  );
}
var ho,
  mo,
  go,
  bo,
  vo,
  wo,
  yo,
  xo,
  Io,
  Ro,
  Ao,
  To,
  Eo,
  Co,
  Po,
  ko,
  So,
  Mo,
  No = l(() => {
    (Vs(),
      /* @__PURE__ */ c(nr(), 1),
      (En = /* @__PURE__ */ c(nr(), 1)),
      (Cn = /* @__PURE__ */ c(nr(), 1)),
      (Pn = /* @__PURE__ */ c(nr(), 1)),
      (kn = /* @__PURE__ */ c(nr(), 1)),
      (Sn = /* @__PURE__ */ c(nr(), 1)),
      (Mn = /* @__PURE__ */ c(nr(), 1)),
      /* @__PURE__ */ c(nr(), 1),
      (Nn = Object.defineProperty),
      ((e, t) => {
        for (var a in t) Nn(e, a, { get: t[a], enumerable: !0 });
      })((On = {}), {
        assign: () => qn,
        colors: () => zn,
        createStringInterpolator: () => Ln,
        skipAnimation: () => Qn,
        to: () => Hn,
        willAdvance: () => Vn,
      }),
      (Dn = (e, t, a) => Object.defineProperty(e, t, { value: a, writable: !0, configurable: !0 })),
      (Bn = {
        arr: Array.isArray,
        obj: (e) => !!e && "Object" === e.constructor.name,
        fun: (e) => "function" == typeof e,
        str: (e) => "string" == typeof e,
        num: (e) => "number" == typeof e,
        und: (e) => void 0 === e,
      }),
      (jn = (e, t) => e.forEach(t)),
      (Un = (e) => (Bn.und(e) ? [] : Bn.arr(e) ? e : [e])),
      (Fn = (e, ...t) => Ys(e, (e) => e(...t))),
      ($n = () =>
        "undefined" == typeof window ||
        !window.navigator ||
        /ServerSideRendering|^Deno\//.test(window.navigator.userAgent)),
      (zn = null),
      (Qn = !1),
      (Vn = qs),
      (qn = (e) => {
        (e.to && (Hn = e.to),
          e.now && (Jr.now = e.now),
          void 0 !== e.colors && (zn = e.colors),
          null != e.skipAnimation && (Qn = e.skipAnimation),
          e.createStringInterpolator && (Ln = e.createStringInterpolator),
          e.requestAnimationFrame && Jr.use(e.requestAnimationFrame),
          e.batchedUpdates && (Jr.batchedUpdates = e.batchedUpdates),
          e.willAdvance && (Vn = e.willAdvance),
          e.frameLoop && (Jr.frameLoop = e.frameLoop));
      }),
      (Gn = /* @__PURE__ */ new Set()),
      (Wn = []),
      (Yn = []),
      (Xn = 0),
      (Zn = {
        get idle() {
          return !Gn.size && !Wn.length;
        },
        start(e) {
          Xn > e.priority ? (Gn.add(e), Jr.onStart(Xs)) : (Zs(e), Jr(Js));
        },
        advance: Js,
        sort(e) {
          if (Xn) Jr.onFrame(() => Zn.sort(e));
          else {
            const t = Wn.indexOf(e);
            ~t && (Wn.splice(t, 1), Ks(e));
          }
        },
        clear() {
          ((Wn = []), Gn.clear());
        },
      }),
      (Kn = (e, t, a) => Math.min(Math.max(a, e), t)),
      (Jn = {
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
      }),
      (ts = (es = "[-+]?\\d*\\.?\\d+") + "%"),
      (as = new RegExp("rgb" + eo(es, es, es))),
      (rs = new RegExp("rgba" + eo(es, es, es, es))),
      (ns = new RegExp("hsl" + eo(es, ts, ts))),
      (ss = new RegExp("hsla" + eo(es, ts, ts, es))),
      (os = /^#([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/),
      (is = /^#([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/),
      (ls = /^#([0-9a-fA-F]{6})$/),
      (ds = /^#([0-9a-fA-F]{8})$/),
      (cs = (e, t, a) => {
        if (Bn.fun(e)) return e;
        if (Bn.arr(e)) return cs({ range: e, output: t, extrapolate: a });
        if (Bn.str(e.output[0])) return Ln(e);
        const r = e,
          n = r.output,
          s = r.range || [0, 1],
          o = r.extrapolateLeft || r.extrapolate || "extend",
          i = r.extrapolateRight || r.extrapolate || "extend",
          l = r.easing || ((e) => e);
        return (e) => {
          const t = (function (e, t) {
            for (var a = 1; a < t.length - 1 && !(t[a] >= e); ++a);
            return a - 1;
          })(e, s);
          return (function (e, t, a, r, n, s, o, i, l) {
            let d = l ? l(e) : e;
            if (d < t) {
              if ("identity" === o) return d;
              "clamp" === o && (d = t);
            }
            if (d > a) {
              if ("identity" === i) return d;
              "clamp" === i && (d = a);
            }
            return r === n
              ? r
              : t === a
                ? e <= t
                  ? r
                  : n
                : (t === -1 / 0 ? (d = -d) : a === 1 / 0 ? (d -= t) : (d = (d - t) / (a - t)),
                  (d = s(d)),
                  r === -1 / 0 ? (d = -d) : n === 1 / 0 ? (d += r) : (d = d * (n - r) + r),
                  d);
          })(e, s[t], s[t + 1], n[t], n[t + 1], l, o, i, r.map);
        };
      }),
      (us =
        (e, t = "end") =>
        (a) => {
          const r = (a = "end" === t ? Math.min(a, 0.999) : Math.max(a, 0.001)) * e;
          return Kn(0, 1, ("end" === t ? Math.floor(r) : Math.ceil(r)) / e);
        }),
      (fs = 1.525 * (ps = 1.70158)),
      (_s = ps + 1),
      (hs = (2 * Math.PI) / 3),
      (ms = (2 * Math.PI) / 4.5),
      (bs = {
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
        easeInBack: (e) => _s * e * e * e - ps * e * e,
        easeOutBack: (e) => 1 + _s * Math.pow(e - 1, 3) + ps * Math.pow(e - 1, 2),
        easeInOutBack: (e) =>
          e < 0.5
            ? (Math.pow(2 * e, 2) * (7.189819 * e - fs)) / 2
            : (Math.pow(2 * e - 2, 2) * ((fs + 1) * (2 * e - 2) + fs) + 2) / 2,
        easeInElastic: (e) =>
          0 === e ? 0 : 1 === e ? 1 : -Math.pow(2, 10 * e - 10) * Math.sin((10 * e - 10.75) * hs),
        easeOutElastic: (e) =>
          0 === e ? 0 : 1 === e ? 1 : Math.pow(2, -10 * e) * Math.sin((10 * e - 0.75) * hs) + 1,
        easeInOutElastic: (e) =>
          0 === e
            ? 0
            : 1 === e
              ? 1
              : e < 0.5
                ? (-Math.pow(2, 20 * e - 10) * Math.sin((20 * e - 11.125) * ms)) / 2
                : (Math.pow(2, -20 * e + 10) * Math.sin((20 * e - 11.125) * ms)) / 2 + 1,
        easeInBounce: (e) => 1 - gs(1 - e),
        easeOutBounce: (gs = (e) => {
          const t = 7.5625,
            a = 2.75;
          return e < 1 / a
            ? t * e * e
            : e < 2 / a
              ? t * (e -= 1.5 / a) * e + 0.75
              : e < 2.5 / a
                ? t * (e -= 2.25 / a) * e + 0.9375
                : t * (e -= 2.625 / a) * e + 0.984375;
        }),
        easeInOutBounce: (e) => (e < 0.5 ? (1 - gs(1 - 2 * e)) / 2 : (1 + gs(2 * e - 1)) / 2),
        steps: us,
      }),
      (vs = Symbol.for("FluidValue.get")),
      (ws = Symbol.for("FluidValue.observers")),
      (ys = (e) => Boolean(e && e[vs])),
      (xs = (e) => (e && e[vs] ? e[vs]() : e)),
      (Is = (e) => e[ws] || null),
      (Rs = class {
        constructor(e) {
          if (!e && !(e = this.get)) throw Error("Unknown getter");
          As(this, e);
        }
      }),
      (As = (e, t) => Ts(e, vs, t)),
      (Ts = (e, t, a) => Object.defineProperty(e, t, { value: a, writable: !0, configurable: !0 })),
      (Es = /[+\-]?(?:0|[1-9]\d*)(?:\.\d*)?(?:[eE][+\-]?\d+)?/g),
      (Cs =
        /(#(?:[0-9a-f]{2}){2,4}|(#[0-9a-f]{3})|(rgb|hsl)a?\((-?\d+%?[,\s]+){2,3}\s*[\d\.]+%?\))/gi),
      (Ps = new RegExp(`(${Es.source})(%|[a-z]+)`, "i")),
      (ks = /rgba\(([0-9\.-]+), ([0-9\.-]+), ([0-9\.-]+), ([0-9\.-]+)\)/gi),
      (Ss = /var\((--[a-zA-Z0-9-_]+),? ?([a-zA-Z0-9 ()%#.,-]+)?\)/),
      (Ms = (e) => {
        const [t, a] = Ns(e);
        if (!t || $n()) return e;
        const r = window.getComputedStyle(document.documentElement).getPropertyValue(t);
        if (r) return r.trim();
        if (a && a.startsWith("--")) {
          const t = window.getComputedStyle(document.documentElement).getPropertyValue(a);
          return t || e;
        }
        return a && Ss.test(a) ? Ms(a) : a || e;
      }),
      (Ns = (e) => {
        const t = Ss.exec(e);
        if (!t) return [,];
        const [, a, r] = t;
        return [a, r];
      }),
      (Ds = (e, t, a, r, n) => `rgba(${Math.round(t)}, ${Math.round(a)}, ${Math.round(r)}, ${n})`),
      (Bs = (e) => {
        Os || (Os = zn ? new RegExp(`(${Object.keys(zn).join("|")})(?!\\w)`, "g") : /^\b$/);
        const t = e.output.map((e) => xs(e).replace(Ss, Ms).replace(Cs, io).replace(Os, io)),
          a = t.map((e) => e.match(Es).map(Number)),
          r = a[0]
            .map((e, t) =>
              a.map((e) => {
                if (!(t in e)) throw Error('The arity of each "output" value must be equal');
                return e[t];
              }),
            )
            .map((t) => cs({ ...e, output: t }));
        return (e) => {
          const a = !Ps.test(t[0]) && t.find((e) => Ps.test(e))?.replace(Es, "");
          let n = 0;
          return t[0].replace(Es, () => `${r[n++](e)}${a || ""}`).replace(ks, Ds);
        };
      }),
      (js = "react-spring: "),
      (Fs = (Us = (e) => {
        const t = e;
        let a = !1;
        if ("function" != typeof t) throw new TypeError(`${js}once requires a function parameter`);
        return (...e) => {
          a || (t(...e), (a = !0));
        };
      })(console.warn)),
      ($s = Us(console.warn)),
      (Ls = $n() ? Pn.useEffect : Pn.useLayoutEffect),
      (Hs = () => {
        const e = (0, Cn.useRef)(!1);
        return (
          Ls(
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
      }),
      (zs = (e) => (0, Sn.useEffect)(e, Qs)),
      (Qs = []));
  });
function Oo(e) {
  return (po(e) ? Ro : Io).create(e);
}
function Do(e) {
  const t = vo(e);
  return t ? t.constructor : Bn.arr(e) ? Eo : po(e) ? Ro : Io;
}
var Bo,
  jo,
  Uo,
  Fo,
  $o,
  Lo,
  Ho,
  zo,
  Qo,
  Vo,
  qo,
  Go,
  Wo,
  Yo,
  Xo,
  Zo,
  Ko,
  Jo,
  ei,
  ti,
  ai,
  ri,
  ni,
  si,
  oi,
  ii,
  li,
  di,
  ci,
  ui,
  pi,
  fi,
  _i,
  hi,
  mi,
  gi,
  bi,
  vi,
  wi,
  yi,
  xi,
  Ii,
  Ri,
  Ai,
  Ti = l(() => {
    (No(),
      (ho = /* @__PURE__ */ c(nr(), 1)),
      (mo = /* @__PURE__ */ c(nr(), 1)),
      (go = Symbol.for("Animated:node")),
      (bo = (e) => !!e && e[go] === e),
      (vo = (e) => e && e[go]),
      (wo = (e, t) => Dn(e, go, t)),
      (yo = (e) => e && e[go] && e[go].getPayload()),
      (xo = class {
        constructor() {
          wo(this, this);
        }
        getPayload() {
          return this.payload || [];
        }
      }),
      (Io = class extends xo {
        constructor(e) {
          (super(),
            (this._value = e),
            (this.done = !0),
            (this.durationProgress = 0),
            Bn.num(this._value) && (this.lastPosition = this._value));
        }
        static create(e) {
          return new Io(e);
        }
        getPayload() {
          return [this];
        }
        getValue() {
          return this._value;
        }
        setValue(e, t) {
          return (
            Bn.num(e) &&
              ((this.lastPosition = e),
              t && ((e = Math.round(e / t) * t), this.done && (this.lastPosition = e))),
            this._value !== e && ((this._value = e), !0)
          );
        }
        reset() {
          const { done: e } = this;
          ((this.done = !1),
            Bn.num(this._value) &&
              ((this.elapsedTime = 0),
              (this.durationProgress = 0),
              (this.lastPosition = this._value),
              e && (this.lastVelocity = null),
              (this.v0 = null)));
        }
      }),
      (Ro = class extends Io {
        constructor(e) {
          (super(0), (this._string = null), (this._toString = cs({ output: [e, e] })));
        }
        static create(e) {
          return new Ro(e);
        }
        getValue() {
          const e = this._string;
          return null == e ? (this._string = this._toString(this._value)) : e;
        }
        setValue(e) {
          if (Bn.str(e)) {
            if (e == this._string) return !1;
            ((this._string = e), (this._value = 1));
          } else {
            if (!super.setValue(e)) return !1;
            this._string = null;
          }
          return !0;
        }
        reset(e) {
          (e && (this._toString = cs({ output: [this.getValue(), e] })),
            (this._value = 0),
            super.reset());
        }
      }),
      (Ao = { dependencies: null }),
      (To = class extends xo {
        constructor(e) {
          (super(), (this.source = e), this.setValue(e));
        }
        getValue(e) {
          const t = {};
          return (
            Ws(this.source, (a, r) => {
              bo(a) ? (t[r] = a.getValue(e)) : ys(a) ? (t[r] = xs(a)) : e || (t[r] = a);
            }),
            t
          );
        }
        setValue(e) {
          ((this.source = e), (this.payload = this._makePayload(e)));
        }
        reset() {
          this.payload && jn(this.payload, (e) => e.reset());
        }
        _makePayload(e) {
          if (e) {
            const t = /* @__PURE__ */ new Set();
            return (Ws(e, this._addToPayload, t), Array.from(t));
          }
        }
        _addToPayload(e) {
          Ao.dependencies && ys(e) && Ao.dependencies.add(e);
          const t = yo(e);
          t && jn(t, (e) => this.add(e));
        }
      }),
      (Eo = class extends To {
        constructor(e) {
          super(e);
        }
        static create(e) {
          return new Eo(e);
        }
        getValue() {
          return this.source.map((e) => e.getValue());
        }
        setValue(e) {
          const t = this.getPayload();
          return e.length == t.length
            ? t.map((t, a) => t.setValue(e[a])).some(Boolean)
            : (super.setValue(e.map(Oo)), !0);
        }
      }),
      (Co = (e, t) => {
        const a = !Bn.fun(e) || (e.prototype && e.prototype.isReactComponent);
        return (0, mo.forwardRef)((r, n) => {
          const s = (0, mo.useRef)(null),
            o =
              a &&
              (0, mo.useCallback)(
                (e) => {
                  s.current = (function (e, t) {
                    return (e && (Bn.fun(e) ? e(t) : (e.current = t)), t);
                  })(n, e);
                },
                [n],
              ),
            [i, l] = (function (e, t) {
              const a = /* @__PURE__ */ new Set();
              return (
                (Ao.dependencies = a),
                e.style && (e = { ...e, style: t.createAnimatedStyle(e.style) }),
                (e = new To(e)),
                (Ao.dependencies = null),
                [e, a]
              );
            })(r, t),
            d = fo(),
            c = () => {
              const e = s.current;
              (a && !e) || (!1 === (!!e && t.applyAnimatedValues(e, i.getValue(!0))) && d());
            },
            u = new Po(c, l),
            p = (0, mo.useRef)();
          (Ls(
            () => (
              (p.current = u),
              jn(l, (e) => co(e, u)),
              () => {
                p.current &&
                  (jn(p.current.deps, (e) => uo(e, p.current)), Jr.cancel(p.current.update));
              }
            ),
          ),
            (0, mo.useEffect)(c, []),
            zs(() => () => {
              const e = p.current;
              jn(e.deps, (t) => uo(t, e));
            }));
          const f = t.getComponentProps(i.getValue()); /* @__PURE__ */
          return ho.createElement(e, { ...f, ref: o });
        });
      }),
      (Po = class {
        constructor(e, t) {
          ((this.update = e), (this.deps = t));
        }
        eventObserved(e) {
          "change" == e.type && Jr.write(this.update);
        }
      }),
      (ko = Symbol.for("AnimatedComponent")),
      (So = (
        e,
        {
          applyAnimatedValues: t = () => !1,
          createAnimatedStyle: a = (e) => new To(e),
          getComponentProps: r = (e) => e,
        } = {},
      ) => {
        const n = { applyAnimatedValues: t, createAnimatedStyle: a, getComponentProps: r },
          s = (e) => {
            const t = Mo(e) || "Anonymous";
            return (
              ((e = Bn.str(e)
                ? s[e] || (s[e] = Co(e, n))
                : e[ko] || (e[ko] = Co(e, n))).displayName = `Animated(${t})`),
              e
            );
          };
        return (
          Ws(e, (t, a) => {
            (Bn.arr(e) && (a = Mo(t)), (s[a] = s(t)));
          }),
          { animated: s }
        );
      }),
      (Mo = (e) =>
        Bn.str(e)
          ? e
          : e && Bn.str(e.displayName)
            ? e.displayName
            : (Bn.fun(e) && e.name) || null));
  }),
  Ei = l(() => {});
function Ci(e, ...t) {
  return Bn.fun(e) ? e(...t) : e;
}
function Pi(e) {
  const t = (function (e) {
    const t = {};
    let a = 0;
    if (
      (Ws(e, (e, r) => {
        Wo[r] || ((t[r] = e), a++);
      }),
      a)
    )
      return t;
  })(e);
  if (t) {
    const a = { to: t };
    return (Ws(e, (e, r) => r in t || (a[r] = e)), a);
  }
  return { ...e };
}
function ki(e) {
  return (
    (e = xs(e)),
    Bn.arr(e)
      ? e.map(ki)
      : po(e)
        ? On.createStringInterpolator({ range: [0, 1], output: [e, e] })(1)
        : e
  );
}
function Si(e) {
  for (const t in e) return !0;
  return !1;
}
function Mi(e) {
  return Bn.fun(e) || (Bn.arr(e) && Bn.obj(e[0]));
}
function Ni(e, t) {
  (e.ref?.delete(e), t?.delete(e));
}
function Oi(e, t) {
  t && e.ref !== t && (e.ref?.delete(e), t.add(e), (e.ref = t));
}
function Di(e, t) {
  if (Bn.und(t.decay)) {
    const a = !Bn.und(t.tension) || !Bn.und(t.friction);
    ((!a && Bn.und(t.frequency) && Bn.und(t.damping) && Bn.und(t.mass)) ||
      ((e.duration = void 0), (e.decay = void 0)),
      a && (e.frequency = void 0));
  } else e.duration = void 0;
}
function Bi(e, { key: t, props: a, defaultProps: r, state: n, actions: s }) {
  return new Promise((o, i) => {
    let l,
      d,
      c = Ho(a.cancel ?? r?.cancel, t);
    if (c) f();
    else {
      Bn.und(a.pause) || (n.paused = Ho(a.pause, t));
      let e = r?.pause;
      (!0 !== e && (e = n.paused || Ho(e, t)),
        (l = Ci(a.delay || 0, t)),
        e ? (n.resumeQueue.add(p), s.pause()) : (s.resume(), p()));
    }
    function u() {
      (n.resumeQueue.add(p), n.timeouts.delete(d), d.cancel(), (l = d.time - Jr.now()));
    }
    function p() {
      l > 0 && !On.skipAnimation
        ? ((n.delayed = !0), (d = Jr.setTimeout(f, l)), n.pauseQueue.add(u), n.timeouts.add(d))
        : f();
    }
    function f() {
      (n.delayed && (n.delayed = !1),
        n.pauseQueue.delete(u),
        n.timeouts.delete(d),
        e <= (n.cancelId || 0) && (c = !0));
      try {
        s.start({ ...a, callId: e, cancel: c }, o);
      } catch (t) {
        i(t);
      }
    }
  });
}
function ji(e, t, a, r) {
  const { callId: n, parentId: s, onRest: o } = t,
    { asyncTo: i, promise: l } = a;
  return s || e !== i || t.reset
    ? (a.promise = (async () => {
        ((a.asyncId = n), (a.asyncTo = e));
        const d = qo(t, (e, t) => ("onRest" === t ? void 0 : e));
        let c, u;
        const p = new Promise((e, t) => ((c = e), (u = t))),
          f = (e) => {
            const t = (n <= (a.cancelId || 0) && ai(r)) || (n !== a.asyncId && ti(r, !1));
            if (t) throw ((e.result = t), u(e), e);
          },
          _ = (e, t) => {
            const s = new ri(),
              o = new ni();
            return (async () => {
              if (On.skipAnimation) throw (Ui(a), (o.result = ti(r, !1)), u(o), o);
              f(s);
              const i = Bn.obj(e) ? { ...e } : { ...t, to: e };
              ((i.parentId = n),
                Ws(d, (e, t) => {
                  Bn.und(i[t]) && (i[t] = e);
                }));
              const l = await r.start(i);
              return (
                f(s),
                a.paused &&
                  (await new Promise((e) => {
                    a.resumeQueue.add(e);
                  })),
                l
              );
            })();
          };
        let h;
        if (On.skipAnimation) return (Ui(a), ti(r, !1));
        try {
          let t;
          ((t = Bn.arr(e)
            ? (async (e) => {
                for (const t of e) await _(t);
              })(e)
            : Promise.resolve(e(_, r.stop.bind(r)))),
            await Promise.all([t.then(c), p]),
            (h = ti(r.get(), !0, !1)));
        } catch (m) {
          if (m instanceof ri) h = m.result;
          else {
            if (!(m instanceof ni)) throw m;
            h = m.result;
          }
        } finally {
          n == a.asyncId &&
            ((a.asyncId = s), (a.asyncTo = s ? i : void 0), (a.promise = s ? l : void 0));
        }
        return (
          Bn.fun(o) &&
            Jr.batchedUpdates(() => {
              o(h, r, r.item);
            }),
          h
        );
      })())
    : l;
}
function Ui(e, t) {
  (Ys(e.timeouts, (e) => e.cancel()),
    e.pauseQueue.clear(),
    e.resumeQueue.clear(),
    (e.asyncId = e.asyncTo = e.promise = void 0),
    t && (e.cancelId = t));
}
function Fi(e, t) {
  const a = ki(t);
  return Gs(ki(e.get()), a);
}
function $i(e, t = e.loop, a = e.to) {
  const r = Ci(t);
  if (r) {
    const n = !0 !== r && Pi(r),
      s = (n || e).reverse,
      o = !n || n.reset;
    return Li({
      ...e,
      loop: t,
      default: !1,
      pause: void 0,
      to: !s || Mi(a) ? a : void 0,
      from: o ? e.from : void 0,
      reset: o,
      ...n,
    });
  }
}
function Li(e) {
  const { to: t, from: a } = (e = Pi(e)),
    r = /* @__PURE__ */ new Set();
  return (
    Bn.obj(t) && zi(t, r),
    Bn.obj(a) && zi(a, r),
    (e.keys = r.size ? Array.from(r) : null),
    e
  );
}
function Hi(e) {
  const t = Li(e);
  return (Bn.und(t.default) && (t.default = qo(t)), t);
}
function zi(e, t) {
  Ws(e, (e, a) => null != e && t.add(a));
}
function Qi(e, t, a) {
  e.animation[a] = t[a] !== Qo(t, a) ? zo(t[a], e.key) : void 0;
}
function Vi(e, t, ...a) {
  (e.animation[t]?.(...a), e.defaultProps[t]?.(...a));
}
function qi(e, t) {
  return Promise.all(t.map((t) => Gi(e, t))).then((t) => Jo(e, t));
}
async function Gi(e, t, a) {
  const { keys: r, to: n, from: s, loop: o, onRest: i, onResolve: l } = t,
    d = Bn.obj(t.default) && t.default;
  (o && (t.loop = !1), !1 === n && (t.to = null), !1 === s && (t.from = null));
  const c = Bn.arr(n) || Bn.fun(n) ? n : void 0;
  c
    ? ((t.to = void 0), (t.onRest = void 0), d && (d.onRest = void 0))
    : jn(mi, (a) => {
        const r = t[a];
        if (Bn.fun(r)) {
          const n = e._events[a];
          ((t[a] = ({ finished: e, cancelled: t }) => {
            const a = n.get(r);
            a
              ? (e || (a.finished = !1), t && (a.cancelled = !0))
              : n.set(r, { value: null, finished: e || !1, cancelled: t || !1 });
          }),
            d && (d[a] = t[a]));
        }
      });
  const u = e._state;
  t.pause === !u.paused
    ? ((u.paused = t.pause), Fn(t.pause ? u.pauseQueue : u.resumeQueue))
    : u.paused && (t.pause = !0);
  const p = (r || Object.keys(e.springs)).map((a) => e.springs[a].start(t)),
    f = !0 === t.cancel || !0 === Qo(t, "cancel");
  ((c || (f && u.asyncId)) &&
    p.push(
      Bi(++e._lastAsyncId, {
        props: t,
        state: u,
        actions: {
          pause: qs,
          resume: qs,
          start(t, a) {
            f ? (Ui(u, e._lastAsyncId), a(ai(e))) : ((t.onRest = i), a(ji(c, t, u, e)));
          },
        },
      }),
    ),
    u.paused &&
      (await new Promise((e) => {
        u.resumeQueue.add(e);
      })));
  const _ = Jo(e, await Promise.all(p));
  if (o && _.finished && (!a || !_.noop)) {
    const a = $i(t, o, n);
    if (a) return (Ki(e, [a]), Gi(e, a, !0));
  }
  return (l && Jr.batchedUpdates(() => l(_, e, e.item)), _);
}
function Wi(e, t) {
  const a = { ...e.springs };
  return (
    t &&
      jn(Un(t), (e) => {
        (Bn.und(e.keys) && (e = Li(e)),
          Bn.obj(e.to) || (e = { ...e, to: void 0 }),
          Zi(a, e, (e) => Xi(e)));
      }),
    Yi(e, a),
    a
  );
}
function Yi(e, t) {
  Ws(t, (t, a) => {
    e.springs[a] || ((e.springs[a] = t), co(t, e));
  });
}
function Xi(e, t) {
  const a = new _i();
  return ((a.key = e), t && co(a, t), a);
}
function Zi(e, t, a) {
  t.keys &&
    jn(t.keys, (r) => {
      (e[r] || (e[r] = a(r)))._prepareNode(t);
    });
}
function Ki(e, t) {
  jn(t, (t) => {
    Zi(e.springs, t, (t) => Xi(t, e));
  });
}
function Ji(e, t) {
  const a = Bn.fun(e),
    [[r], n] = (function (e, t, a) {
      const r = Bn.fun(t) && t;
      r && !a && (a = []);
      const n = (0, Bo.useMemo)(() => (r || 3 == arguments.length ? yi() : void 0), []),
        s = (0, Bo.useRef)(0),
        o = fo(),
        i = (0, Bo.useMemo)(
          () => ({
            ctrls: [],
            queue: [],
            flush(e, t) {
              const a = Wi(e, t);
              return s.current > 0 && !i.queue.length && !Object.keys(a).some((t) => !e.springs[t])
                ? qi(e, t)
                : new Promise((r) => {
                    (Yi(e, a),
                      i.queue.push(() => {
                        r(qi(e, t));
                      }),
                      o());
                  });
            },
          }),
          [],
        ),
        l = (0, Bo.useRef)([...i.ctrls]),
        d = [],
        c = _o(e) || 0;
      function u(e, a) {
        for (let n = e; n < a; n++) {
          const e = l.current[n] || (l.current[n] = new bi(null, i.flush)),
            a = r ? r(n, e) : t[n];
          a && (d[n] = Hi(a));
        }
      }
      ((0, Bo.useMemo)(() => {
        (jn(l.current.slice(e, c), (e) => {
          (Ni(e, n), e.stop(!0));
        }),
          (l.current.length = e),
          u(c, e));
      }, [e]),
        (0, Bo.useMemo)(() => {
          u(0, Math.min(c, e));
        }, a));
      const p = l.current.map((e, t) => Wi(e, d[t])),
        f = (0, Bo.useContext)(vi),
        _ = f !== _o(f) && Si(f);
      (Ls(() => {
        (s.current++, (i.ctrls = l.current));
        const { queue: e } = i;
        (e.length && ((i.queue = []), jn(e, (e) => e())),
          jn(l.current, (e, t) => {
            (n?.add(e), _ && e.start({ default: f }));
            const a = d[t];
            a && (Oi(e, a.ref), e.ref ? e.queue.push(a) : e.start(a));
          }));
      }),
        zs(() => () => {
          jn(i.ctrls, (e) => e.stop(!0));
        }));
      const h = p.map((e) => ({ ...e }));
      return n ? [h, n] : h;
    })(1, a ? e : [e], a ? t || [] : t);
  return a || 2 == arguments.length ? [r, n] : r;
}
function el(e, t, a) {
  const r = Bn.fun(t) && t,
    {
      reset: n,
      sort: s,
      trail: o = 0,
      expires: i = !0,
      exitBeforeEnter: l = !1,
      onDestroyed: d,
      ref: c,
      config: u,
    } = r ? r() : t,
    p = (0, Lo.useMemo)(() => (r || 3 == arguments.length ? yi() : void 0), []),
    f = Un(e),
    _ = [],
    h = (0, Lo.useRef)(null),
    m = n ? null : h.current;
  (Ls(() => {
    h.current = _;
  }),
    zs(
      () => (
        jn(_, (e) => {
          (p?.add(e.ctrl), (e.ctrl.ref = p));
        }),
        () => {
          jn(h.current, (e) => {
            (e.expired && clearTimeout(e.expirationId), Ni(e.ctrl, p), e.ctrl.stop(!0));
          });
        }
      ),
    ));
  const g = (function (e, { key: t, keys: a = t }, r) {
      if (null === a) {
        const t = /* @__PURE__ */ new Set();
        return e.map((e) => {
          const a = r && r.find((a) => a.item === e && "leave" !== a.phase && !t.has(a));
          return a ? (t.add(a), a.key) : Ri++;
        });
      }
      return Bn.und(a) ? e : Bn.fun(a) ? e.map(a) : Un(a);
    })(f, r ? r() : t, m),
    b = (n && h.current) || [];
  Ls(() =>
    jn(b, ({ ctrl: e, item: t, key: a }) => {
      (Ni(e, p), Ci(d, t, a));
    }),
  );
  const v = [];
  if (
    (m &&
      jn(m, (e, t) => {
        e.expired
          ? (clearTimeout(e.expirationId), b.push(e))
          : ~(t = v[t] = g.indexOf(e.key)) && (_[t] = e);
      }),
    jn(f, (e, t) => {
      _[t] ||
        ((_[t] = { key: g[t], item: e, phase: "mount", ctrl: new bi() }), (_[t].ctrl.item = e));
    }),
    v.length)
  ) {
    let e = -1;
    const { leave: a } = r ? r() : t;
    jn(v, (t, r) => {
      const n = m[r];
      ~t ? ((e = _.indexOf(n)), (_[e] = { ...n, item: f[t] })) : a && _.splice(++e, 0, n);
    });
  }
  Bn.fun(s) && _.sort((e, t) => s(e.item, t.item));
  let w = -o;
  const y = fo(),
    x = qo(t),
    I = /* @__PURE__ */ new Map(),
    R = (0, Lo.useRef)(/* @__PURE__ */ new Map()),
    A = (0, Lo.useRef)(!1);
  jn(_, (e, a) => {
    const n = e.key,
      s = e.phase,
      d = r ? r() : t;
    let p, f;
    const _ = Ci(d.delay || 0, n);
    if ("mount" == s) ((p = d.enter), (f = "enter"));
    else {
      const e = g.indexOf(n) < 0;
      if ("leave" != s)
        if (e) ((p = d.leave), (f = "leave"));
        else {
          if (!(p = d.update)) return;
          f = "update";
        }
      else {
        if (e) return;
        ((p = d.enter), (f = "enter"));
      }
    }
    if (((p = Ci(p, e.item, a)), (p = Bn.obj(p) ? Pi(p) : { to: p }), !p.config)) {
      const t = u || x.config;
      p.config = Ci(t, e.item, a, f);
    }
    w += o;
    const b = { ...x, delay: _ + w, ref: c, immediate: d.immediate, reset: !1, ...p };
    if ("enter" == f && Bn.und(b.from)) {
      const n = r ? r() : t;
      b.from = Ci(Bn.und(n.initial) || m ? n.from : n.initial, e.item, a);
    }
    const { onResolve: v } = b;
    b.onResolve = (e) => {
      Ci(v, e);
      const t = h.current,
        a = t.find((e) => e.key === n);
      if (a && (!e.cancelled || "update" == a.phase) && a.ctrl.idle) {
        const e = t.every((e) => e.ctrl.idle);
        if ("leave" == a.phase) {
          const t = Ci(i, a.item);
          if (!1 !== t) {
            const r = !0 === t ? 0 : t;
            if (((a.expired = !0), !e && r > 0))
              return void (r <= 2147483647 && (a.expirationId = setTimeout(y, r)));
          }
        }
        e && t.some((e) => e.expired) && (R.current.delete(a), l && (A.current = !0), y());
      }
    };
    const T = Wi(e.ctrl, b);
    "leave" === f && l
      ? R.current.set(e, { phase: f, springs: T, payload: b })
      : I.set(e, { phase: f, springs: T, payload: b });
  });
  const T = (0, Lo.useContext)(vi),
    E = T !== _o(T) && Si(T);
  (Ls(() => {
    E &&
      jn(_, (e) => {
        e.ctrl.start({ default: T });
      });
  }, [T]),
    jn(I, (e, t) => {
      if (R.current.size) {
        const e = _.findIndex((e) => e.key === t.key);
        _.splice(e, 1);
      }
    }),
    Ls(
      () => {
        jn(R.current.size ? R.current : I, ({ phase: e, payload: t }, a) => {
          const { ctrl: r } = a;
          ((a.phase = e),
            p?.add(r),
            E && "enter" == e && r.start({ default: T }),
            t &&
              (Oi(r, t.ref),
              (!r.ref && !p) || A.current
                ? (r.start(t), A.current && (A.current = !1))
                : r.update(t)));
        });
      },
      n ? void 0 : a,
    ));
  const C = (e) =>
    /* @__PURE__ */ $o.createElement(
      $o.Fragment,
      null,
      _.map((t, a) => {
        const { springs: r } = I.get(t) || t.ctrl,
          n = e({ ...r }, t.item, t, a);
        return n && n.type
          ? /* @__PURE__ */ $o.createElement(n.type, {
              ...n.props,
              key: Bn.str(t.key) || Bn.num(t.key) ? t.key : t.ctrl.id,
              ref: n.ref,
            })
          : n;
      }),
    );
  return p ? [C, p] : C;
}
function tl(e) {
  return !1 !== e.idle;
}
function al(e) {
  return !e.size || Array.from(e).every(tl);
}
function rl(e) {
  e.idle ||
    ((e.idle = !0),
    jn(yo(e), (e) => {
      e.done = !0;
    }),
    lo(e, { type: "idle", parent: e }));
}
var nl,
  sl,
  ol,
  il,
  ll,
  dl,
  cl,
  ul,
  pl,
  fl,
  _l,
  hl,
  ml,
  gl,
  bl,
  vl = l(() => {
    var e, t;
    (No(),
      (Bo = /* @__PURE__ */ c(nr(), 1)),
      Ti(),
      (jo = /* @__PURE__ */ c(nr(), 1)),
      (Uo = /* @__PURE__ */ c(nr(), 1)),
      (Fo = /* @__PURE__ */ c(nr(), 1)),
      ($o = /* @__PURE__ */ c(nr(), 1)),
      (Lo = /* @__PURE__ */ c(nr(), 1)),
      /* @__PURE__ */ c(nr(), 1),
      Ei(),
      (Ho = (e, t) => !0 === e || !!(t && e && (Bn.fun(e) ? e(t) : Un(e).includes(t)))),
      (zo = (e, t) => (Bn.obj(e) ? t && e[t] : e)),
      (Qo = (e, t) => (!0 === e.default ? e[t] : e.default ? e.default[t] : void 0)),
      (Vo = (e) => e),
      (qo = (e, t = Vo) => {
        let a = Go;
        e.default && !0 !== e.default && ((e = e.default), (a = Object.keys(e)));
        const r = {};
        for (const n of a) {
          const a = t(e[n], n);
          Bn.und(a) || (r[n] = a);
        }
        return r;
      }),
      (Go = ["config", "onProps", "onStart", "onChange", "onPause", "onResume", "onRest"]),
      (Wo = {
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
      }),
      (Yo = {
        ...{
          default: { tension: 170, friction: 26 },
          gentle: { tension: 120, friction: 14 },
          wobbly: { tension: 180, friction: 12 },
          stiff: { tension: 210, friction: 20 },
          slow: { tension: 280, friction: 60 },
          molasses: { tension: 280, friction: 120 },
        }.default,
        mass: 1,
        damping: 1,
        easing: bs.linear,
        clamp: !1,
      }),
      (Xo = class {
        constructor() {
          ((this.velocity = 0), Object.assign(this, Yo));
        }
      }),
      (Zo = []),
      (Ko = class {
        constructor() {
          ((this.changed = !1),
            (this.values = Zo),
            (this.toValues = null),
            (this.fromValues = Zo),
            (this.config = new Xo()),
            (this.immediate = !1));
        }
      }),
      (Jo = (e, t) =>
        1 == t.length
          ? t[0]
          : t.some((e) => e.cancelled)
            ? ai(e.get())
            : t.every((e) => e.noop)
              ? ei(e.get())
              : ti(
                  e.get(),
                  t.every((e) => e.finished),
                )),
      (ei = (e) => ({ value: e, noop: !0, finished: !0, cancelled: !1 })),
      (ti = (e, t, a = !1) => ({ value: e, finished: t, cancelled: a })),
      (ai = (e) => ({ value: e, cancelled: !0, finished: !1 })),
      (ri = class extends Error {
        constructor() {
          super(
            "An async animation has been interrupted. You see this error because you forgot to use `await` or `.catch(...)` on its returned promise.",
          );
        }
      }),
      (ni = class extends Error {
        constructor() {
          super("SkipAnimationSignal");
        }
      }),
      (si = (e) => e instanceof ii),
      (oi = 1),
      (ii = class extends Rs {
        constructor() {
          (super(...arguments), (this.id = oi++), (this._priority = 0));
        }
        get priority() {
          return this._priority;
        }
        set priority(e) {
          this._priority != e && ((this._priority = e), this._onPriorityChange(e));
        }
        get() {
          const e = vo(this);
          return e && e.getValue();
        }
        to(...e) {
          return On.to(this, e);
        }
        interpolate(...e) {
          return (
            Fs(`${js}The "interpolate" function is deprecated in v9 (use "to" instead)`),
            On.to(this, e)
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
          lo(this, { type: "change", parent: this, value: e, idle: t });
        }
        _onPriorityChange(e) {
          (this.idle || Zn.sort(this), lo(this, { type: "priority", parent: this, priority: e }));
        }
      }),
      (li = Symbol.for("SpringPhase")),
      (di = (e) => (1 & e[li]) > 0),
      (ci = (e) => (2 & e[li]) > 0),
      (ui = (e) => (4 & e[li]) > 0),
      (pi = (e, t) => (t ? (e[li] |= 3) : (e[li] &= -3))),
      (fi = (e, t) => (t ? (e[li] |= 4) : (e[li] &= -5))),
      (_i = class extends ii {
        constructor(e, t) {
          if (
            (super(),
            (this.animation = new Ko()),
            (this.defaultProps = {}),
            (this._state = {
              paused: !1,
              delayed: !1,
              pauseQueue: /* @__PURE__ */ new Set(),
              resumeQueue: /* @__PURE__ */ new Set(),
              timeouts: /* @__PURE__ */ new Set(),
            }),
            (this._pendingCalls = /* @__PURE__ */ new Set()),
            (this._lastCallId = 0),
            (this._lastToId = 0),
            (this._memoizedDuration = 0),
            !Bn.und(e) || !Bn.und(t))
          ) {
            const a = Bn.obj(e) ? { ...e } : { ...t, from: e };
            (Bn.und(a.default) && (a.default = !0), this.start(a));
          }
        }
        get idle() {
          return !(ci(this) || this._state.asyncTo) || ui(this);
        }
        get goal() {
          return xs(this.animation.to);
        }
        get velocity() {
          const e = vo(this);
          return e instanceof Io
            ? e.lastVelocity || 0
            : e.getPayload().map((e) => e.lastVelocity || 0);
        }
        get hasAnimated() {
          return di(this);
        }
        get isAnimating() {
          return ci(this);
        }
        get isPaused() {
          return ui(this);
        }
        get isDelayed() {
          return this._state.delayed;
        }
        advance(e) {
          let t = !0,
            a = !1;
          const r = this.animation;
          let { toValues: n } = r;
          const { config: s } = r,
            o = yo(r.to);
          (!o && ys(r.to) && (n = Un(xs(r.to))),
            r.values.forEach((i, l) => {
              if (i.done) return;
              const d = i.constructor == Ro ? 1 : o ? o[l].lastPosition : n[l];
              let c = r.immediate,
                u = d;
              if (!c) {
                if (((u = i.lastPosition), s.tension <= 0)) return void (i.done = !0);
                let t = (i.elapsedTime += e);
                const a = r.fromValues[l],
                  n =
                    null != i.v0 ? i.v0 : (i.v0 = Bn.arr(s.velocity) ? s.velocity[l] : s.velocity);
                let o;
                const p = s.precision || (a == d ? 0.005 : Math.min(1, 0.001 * Math.abs(d - a)));
                if (Bn.und(s.duration))
                  if (s.decay) {
                    const e = !0 === s.decay ? 0.998 : s.decay,
                      r = Math.exp(-(1 - e) * t);
                    ((u = a + (n / (1 - e)) * (1 - r)),
                      (c = Math.abs(i.lastPosition - u) <= p),
                      (o = n * r));
                  } else {
                    o = null == i.lastVelocity ? n : i.lastVelocity;
                    const t = s.restVelocity || p / 10,
                      r = s.clamp ? 0 : s.bounce,
                      l = !Bn.und(r),
                      f = a == d ? i.v0 > 0 : a < d;
                    let _,
                      h = !1;
                    const m = 1,
                      g = Math.ceil(e / m);
                    for (
                      let e = 0;
                      e < g && ((_ = Math.abs(o) > t), _ || ((c = Math.abs(d - u) <= p), !c));
                      ++e
                    ) {
                      l && ((h = u == d || u > d == f), h && ((o = -o * r), (u = d)));
                      ((o +=
                        ((1e-6 * -s.tension * (u - d) + 0.001 * -s.friction * o) / s.mass) * m),
                        (u += o * m));
                    }
                  }
                else {
                  let r = 1;
                  (s.duration > 0 &&
                    (this._memoizedDuration !== s.duration &&
                      ((this._memoizedDuration = s.duration),
                      i.durationProgress > 0 &&
                        ((i.elapsedTime = s.duration * i.durationProgress),
                        (t = i.elapsedTime += e))),
                    (r = (s.progress || 0) + t / this._memoizedDuration),
                    (r = r > 1 ? 1 : r < 0 ? 0 : r),
                    (i.durationProgress = r)),
                    (u = a + s.easing(r) * (d - a)),
                    (o = (u - i.lastPosition) / e),
                    (c = 1 == r));
                }
                ((i.lastVelocity = o),
                  Number.isNaN(u) && (console.warn("Got NaN while animating:", this), (c = !0)));
              }
              (o && !o[l].done && (c = !1),
                c ? (i.done = !0) : (t = !1),
                i.setValue(u, s.round) && (a = !0));
            }));
          const i = vo(this),
            l = i.getValue();
          if (t) {
            const e = xs(r.to);
            ((l === e && !a) || s.decay
              ? a && s.decay && this._onChange(l)
              : (i.setValue(e), this._onChange(e)),
              this._stop());
          } else a && this._onChange(l);
        }
        set(e) {
          return (
            Jr.batchedUpdates(() => {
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
          if (ci(this)) {
            const { to: e, config: t } = this.animation;
            Jr.batchedUpdates(() => {
              (this._onStart(), t.decay || this._set(e, !1), this._stop());
            });
          }
          return this;
        }
        update(e) {
          return ((this.queue || (this.queue = [])).push(e), this);
        }
        start(e, t) {
          let a;
          return (
            Bn.und(e)
              ? ((a = this.queue || []), (this.queue = []))
              : (a = [Bn.obj(e) ? e : { ...t, to: e }]),
            Promise.all(a.map((e) => this._update(e))).then((e) => Jo(this, e))
          );
        }
        stop(e) {
          const { to: t } = this.animation;
          return (
            this._focus(this.get()),
            Ui(this._state, e && this._lastCallId),
            Jr.batchedUpdates(() => this._stop(t, e)),
            this
          );
        }
        reset() {
          this._update({ reset: !0 });
        }
        eventObserved(e) {
          "change" == e.type
            ? this._start()
            : "priority" == e.type && (this.priority = e.priority + 1);
        }
        _prepareNode(e) {
          const t = this.key || "";
          let { to: a, from: r } = e;
          ((a = Bn.obj(a) ? a[t] : a),
            (null == a || Mi(a)) && (a = void 0),
            (r = Bn.obj(r) ? r[t] : r),
            null == r && (r = void 0));
          const n = { to: a, from: r };
          return (
            di(this) ||
              (e.reverse && ([a, r] = [r, a]),
              (r = xs(r)),
              Bn.und(r) ? vo(this) || this._set(a) : this._set(r)),
            n
          );
        }
        _update({ ...e }, t) {
          const { key: a, defaultProps: r } = this;
          (e.default &&
            Object.assign(
              r,
              qo(e, (e, t) => (/^on/.test(t) ? zo(e, a) : e)),
            ),
            Qi(this, e, "onProps"),
            Vi(this, "onProps", e, this));
          const n = this._prepareNode(e);
          if (Object.isFrozen(this))
            throw Error(
              "Cannot animate a `SpringValue` object that is frozen. Did you forget to pass your component to `animated(...)` before animating its props?",
            );
          const s = this._state;
          return Bi(++this._lastCallId, {
            key: a,
            props: e,
            defaultProps: r,
            state: s,
            actions: {
              pause: () => {
                ui(this) ||
                  (fi(this, !0),
                  Fn(s.pauseQueue),
                  Vi(this, "onPause", ti(this, Fi(this, this.animation.to)), this));
              },
              resume: () => {
                ui(this) &&
                  (fi(this, !1),
                  ci(this) && this._resume(),
                  Fn(s.resumeQueue),
                  Vi(this, "onResume", ti(this, Fi(this, this.animation.to)), this));
              },
              start: this._merge.bind(this, n),
            },
          }).then((a) => {
            if (e.loop && a.finished && (!t || !a.noop)) {
              const t = $i(e);
              if (t) return this._update(t, !0);
            }
            return a;
          });
        }
        _merge(e, t, a) {
          if (t.cancel) return (this.stop(!0), a(ai(this)));
          const r = !Bn.und(e.to),
            n = !Bn.und(e.from);
          if (r || n) {
            if (!(t.callId > this._lastToId)) return a(ai(this));
            this._lastToId = t.callId;
          }
          const { key: s, defaultProps: o, animation: i } = this,
            { to: l, from: d } = i;
          let { to: c = l, from: u = d } = e;
          (!n || r || (t.default && !Bn.und(c)) || (c = u), t.reverse && ([c, u] = [u, c]));
          const p = !Gs(u, d);
          (p && (i.from = u), (u = xs(u)));
          const f = !Gs(c, l);
          f && this._focus(c);
          const _ = Mi(t.to),
            { config: h } = i,
            { decay: m, velocity: g } = h;
          ((r || n) && (h.velocity = 0),
            t.config &&
              !_ &&
              (function (e, t, a) {
                (a && (Di((a = { ...a }), t), (t = { ...a, ...t })), Di(e, t), Object.assign(e, t));
                for (const o in Yo) null == e[o] && (e[o] = Yo[o]);
                let { frequency: r, damping: n } = e;
                const { mass: s } = e;
                Bn.und(r) ||
                  (r < 0.01 && (r = 0.01),
                  n < 0 && (n = 0),
                  (e.tension = Math.pow((2 * Math.PI) / r, 2) * s),
                  (e.friction = (4 * Math.PI * n * s) / r));
              })(h, Ci(t.config, s), t.config !== o.config ? Ci(o.config, s) : void 0));
          let b = vo(this);
          if (!b || Bn.und(c)) return a(ti(this, !0));
          const v = Bn.und(t.reset) ? n && !t.default : !Bn.und(u) && Ho(t.reset, s),
            w = v ? u : this.get(),
            y = ki(c),
            x = Bn.num(y) || Bn.arr(y) || po(y),
            I = !_ && (!x || Ho(o.immediate || t.immediate, s));
          if (f) {
            const e = Do(c);
            if (e !== b.constructor) {
              if (!I)
                throw Error(
                  `Cannot animate between ${b.constructor.name} and ${e.name}, as the "to" prop suggests`,
                );
              b = this._set(y);
            }
          }
          const R = b.constructor;
          let A = ys(c),
            T = !1;
          if (!A) {
            const e = v || (!di(this) && p);
            ((f || e) && ((T = Gs(ki(w), y)), (A = !T)),
              ((Gs(i.immediate, I) || I) && Gs(h.decay, m) && Gs(h.velocity, g)) || (A = !0));
          }
          if (
            (T && ci(this) && (i.changed && !v ? (A = !0) : A || this._stop(l)),
            !_ &&
              ((A || ys(l)) &&
                ((i.values = b.getPayload()), (i.toValues = ys(c) ? null : R == Ro ? [1] : Un(y))),
              i.immediate != I && ((i.immediate = I), I || v || this._set(l)),
              A))
          ) {
            const { onRest: e } = i;
            jn(hi, (e) => Qi(this, t, e));
            const r = ti(this, Fi(this, l));
            (Fn(this._pendingCalls, r),
              this._pendingCalls.add(a),
              i.changed &&
                Jr.batchedUpdates(() => {
                  ((i.changed = !v), e?.(r, this), v ? Ci(o.onRest, r) : i.onStart?.(r, this));
                }));
          }
          (v && this._set(w),
            _
              ? a(ji(t.to, t, this._state, this))
              : A
                ? this._start()
                : ci(this) && !f
                  ? this._pendingCalls.add(a)
                  : a(ei(w)));
        }
        _focus(e) {
          const t = this.animation;
          e !== t.to && (Is(this) && this._detach(), (t.to = e), Is(this) && this._attach());
        }
        _attach() {
          let e = 0;
          const { to: t } = this.animation;
          (ys(t) && (co(t, this), si(t) && (e = t.priority + 1)), (this.priority = e));
        }
        _detach() {
          const { to: e } = this.animation;
          ys(e) && uo(e, this);
        }
        _set(e, t = !0) {
          const a = xs(e);
          if (!Bn.und(a)) {
            const e = vo(this);
            if (!e || !Gs(a, e.getValue())) {
              const r = Do(a);
              (e && e.constructor == r ? e.setValue(a) : wo(this, r.create(a)),
                e &&
                  Jr.batchedUpdates(() => {
                    this._onChange(a, t);
                  }));
            }
          }
          return vo(this);
        }
        _onStart() {
          const e = this.animation;
          e.changed || ((e.changed = !0), Vi(this, "onStart", ti(this, Fi(this, e.to)), this));
        }
        _onChange(e, t) {
          (t || (this._onStart(), Ci(this.animation.onChange, e, this)),
            Ci(this.defaultProps.onChange, e, this),
            super._onChange(e, t));
        }
        _start() {
          const e = this.animation;
          (vo(this).reset(xs(e.to)),
            e.immediate || (e.fromValues = e.values.map((e) => e.lastPosition)),
            ci(this) || (pi(this, !0), ui(this) || this._resume()));
        }
        _resume() {
          On.skipAnimation ? this.finish() : Zn.start(this);
        }
        _stop(e, t) {
          if (ci(this)) {
            pi(this, !1);
            const a = this.animation;
            (jn(a.values, (e) => {
              e.done = !0;
            }),
              a.toValues && (a.onChange = a.onPause = a.onResume = void 0),
              lo(this, { type: "idle", parent: this }));
            const r = t ? ai(this.get()) : ti(this.get(), Fi(this, e ?? a.to));
            (Fn(this._pendingCalls, r),
              a.changed && ((a.changed = !1), Vi(this, "onRest", r, this)));
          }
        }
      }),
      (hi = ["onStart", "onRest", "onChange", "onPause", "onResume"]),
      (mi = ["onStart", "onChange", "onRest"]),
      (gi = 1),
      (bi = class {
        constructor(e, t) {
          ((this.id = gi++),
            (this.springs = {}),
            (this.queue = []),
            (this._lastAsyncId = 0),
            (this._active = /* @__PURE__ */ new Set()),
            (this._changed = /* @__PURE__ */ new Set()),
            (this._started = !1),
            (this._state = {
              paused: !1,
              pauseQueue: /* @__PURE__ */ new Set(),
              resumeQueue: /* @__PURE__ */ new Set(),
              timeouts: /* @__PURE__ */ new Set(),
            }),
            (this._events = {
              onStart: /* @__PURE__ */ new Map(),
              onChange: /* @__PURE__ */ new Map(),
              onRest: /* @__PURE__ */ new Map(),
            }),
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
          return (this.each((t, a) => (e[a] = t.get())), e);
        }
        set(e) {
          for (const t in e) {
            const a = e[t];
            Bn.und(a) || this.springs[t].set(a);
          }
        }
        update(e) {
          return (e && this.queue.push(Li(e)), this);
        }
        start(e) {
          let { queue: t } = this;
          return (
            e ? (t = Un(e).map(Li)) : (this.queue = []),
            this._flush ? this._flush(this, t) : (Ki(this, t), qi(this, t))
          );
        }
        stop(e, t) {
          if ((e !== !!e && (t = e), t)) {
            const a = this.springs;
            jn(Un(t), (t) => a[t].stop(!!e));
          } else (Ui(this._state, this._lastAsyncId), this.each((t) => t.stop(!!e)));
          return this;
        }
        pause(e) {
          if (Bn.und(e)) this.start({ pause: !0 });
          else {
            const t = this.springs;
            jn(Un(e), (e) => t[e].pause());
          }
          return this;
        }
        resume(e) {
          if (Bn.und(e)) this.start({ pause: !1 });
          else {
            const t = this.springs;
            jn(Un(e), (e) => t[e].resume());
          }
          return this;
        }
        each(e) {
          Ws(this.springs, e);
        }
        _onFrame() {
          const { onStart: e, onChange: t, onRest: a } = this._events,
            r = this._active.size > 0,
            n = this._changed.size > 0;
          ((r && !this._started) || (n && !this._started)) &&
            ((this._started = !0),
            Ys(e, ([e, t]) => {
              ((t.value = this.get()), e(t, this, this._item));
            }));
          const s = !r && this._started,
            o = n || (s && a.size) ? this.get() : null;
          (n &&
            t.size &&
            Ys(t, ([e, t]) => {
              ((t.value = o), e(t, this, this._item));
            }),
            s &&
              ((this._started = !1),
              Ys(a, ([e, t]) => {
                ((t.value = o), e(t, this, this._item));
              })));
        }
        eventObserved(e) {
          if ("change" == e.type)
            (this._changed.add(e.parent), e.idle || this._active.add(e.parent));
          else {
            if ("idle" != e.type) return;
            this._active.delete(e.parent);
          }
          Jr.onFrame(this._onFrame);
        }
      }),
      (e = vi =
        ({ children: e, ...t }) => {
          const a = (0, Uo.useContext)(wi),
            r = t.pause || !!a.pause,
            n = t.immediate || !!a.immediate;
          t = (function (e, t) {
            const [a] = (0, kn.useState)(() => ({ inputs: t, result: e() })),
              r = (0, kn.useRef)(),
              n = r.current;
            let s = n;
            return (
              s
                ? Boolean(
                    t &&
                    s.inputs &&
                    (function (e, t) {
                      if (e.length !== t.length) return !1;
                      for (let a = 0; a < e.length; a++) if (e[a] !== t[a]) return !1;
                      return !0;
                    })(t, s.inputs),
                  ) || (s = { inputs: t, result: e() })
                : (s = a),
              (0, kn.useEffect)(() => {
                ((r.current = s), n == a && (a.inputs = a.result = void 0));
              }, [s]),
              s.result
            );
          })(() => ({ pause: r, immediate: n }), [r, n]);
          const { Provider: s } = wi; /* @__PURE__ */
          return jo.createElement(s, { value: t }, e);
        }),
      (t = {}),
      Object.assign(e, jo.createContext(t)),
      (e.Provider._context = e),
      (e.Consumer._context = e),
      (wi = e),
      (vi.Provider = wi.Provider),
      (vi.Consumer = wi.Consumer),
      (yi = () => {
        const e = [],
          t = function (t) {
            $s(
              `${js}Directly calling start instead of using the api object is deprecated in v9 (use ".start" instead), this will be removed in later 0.X.0 versions`,
            );
            const r = [];
            return (
              jn(e, (e, n) => {
                if (Bn.und(t)) r.push(e.start());
                else {
                  const s = a(t, e, n);
                  s && r.push(e.start(s));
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
            const a = e.indexOf(t);
            ~a && e.splice(a, 1);
          }),
          (t.pause = function () {
            return (jn(e, (e) => e.pause(...arguments)), this);
          }),
          (t.resume = function () {
            return (jn(e, (e) => e.resume(...arguments)), this);
          }),
          (t.set = function (t) {
            jn(e, (e, a) => {
              const r = Bn.fun(t) ? t(a, e) : t;
              r && e.set(r);
            });
          }),
          (t.start = function (t) {
            const a = [];
            return (
              jn(e, (e, r) => {
                if (Bn.und(t)) a.push(e.start());
                else {
                  const n = this._getProps(t, e, r);
                  n && a.push(e.start(n));
                }
              }),
              a
            );
          }),
          (t.stop = function () {
            return (jn(e, (e) => e.stop(...arguments)), this);
          }),
          (t.update = function (t) {
            return (jn(e, (e, a) => e.update(this._getProps(t, e, a))), this);
          }));
        const a = function (e, t, a) {
          return Bn.fun(e) ? e(a, t) : e;
        };
        return ((t._getProps = a), t);
      }),
      (xi = () => yi()),
      (Ii = () => (0, Fo.useState)(xi)[0]),
      (Ri = 1),
      (Ai = class extends ii {
        constructor(e, t) {
          (super(),
            (this.source = e),
            (this.idle = !0),
            (this._active = /* @__PURE__ */ new Set()),
            (this.calc = cs(...t)));
          const a = this._get(),
            r = Do(a);
          wo(this, r.create(a));
        }
        advance(e) {
          const t = this._get();
          (Gs(t, this.get()) || (vo(this).setValue(t), this._onChange(t, this.idle)),
            !this.idle && al(this._active) && rl(this));
        }
        _get() {
          const e = Bn.arr(this.source) ? this.source.map(xs) : Un(xs(this.source));
          return this.calc(...e);
        }
        _start() {
          this.idle &&
            !al(this._active) &&
            ((this.idle = !1),
            jn(yo(this), (e) => {
              e.done = !1;
            }),
            On.skipAnimation
              ? (Jr.batchedUpdates(() => this.advance()), rl(this))
              : Zn.start(this));
        }
        _attach() {
          let e = 1;
          (jn(Un(this.source), (t) => {
            (ys(t) && co(t, this),
              si(t) && (t.idle || this._active.add(t), (e = Math.max(e, t.priority + 1))));
          }),
            (this.priority = e),
            this._start());
        }
        _detach() {
          (jn(Un(this.source), (e) => {
            ys(e) && uo(e, this);
          }),
            this._active.clear(),
            rl(this));
        }
        eventObserved(e) {
          "change" == e.type
            ? e.idle
              ? this.advance()
              : (this._active.add(e.parent), this._start())
            : "idle" == e.type
              ? this._active.delete(e.parent)
              : "priority" == e.type &&
                (this.priority = Un(this.source).reduce(
                  (e, t) => Math.max(e, (si(t) ? t.priority : 0) + 1),
                  0,
                ));
        }
      }),
      On.assign({ createStringInterpolator: Bs, to: (e, t) => new Ai(e, t) }),
      Zn.advance);
  }),
  wl = /* @__PURE__ */ d((e, t) => {
    t.exports = globalThis.module_externals.ReactDOM;
  });
function yl(e, t) {
  return null == t || "boolean" == typeof t || "" === t
    ? ""
    : "number" != typeof t || 0 === t || sl.test(e) || (il.hasOwnProperty(e) && il[e])
      ? ("" + t).trim()
      : t + "px";
}
function xl(e, t) {
  if (!e.nodeType || !e.setAttribute) return !1;
  const a = "filter" === e.nodeName || (e.parentNode && "filter" === e.parentNode.nodeName),
    { className: r, style: n, children: s, scrollTop: o, scrollLeft: i, viewBox: l, ...d } = t,
    c = Object.values(d),
    u = Object.keys(d).map((t) =>
      a || e.hasAttribute(t)
        ? t
        : ol[t] || (ol[t] = t.replace(/([A-Z])/g, (e) => "-" + e.toLowerCase())),
    );
  void 0 !== s && (e.textContent = s);
  for (const p in n)
    if (n.hasOwnProperty(p)) {
      const t = yl(p, n[p]);
      sl.test(p) ? e.style.setProperty(p, t) : (e.style[p] = t);
    }
  (u.forEach((t, a) => {
    e.setAttribute(t, c[a]);
  }),
    void 0 !== r && (e.className = r),
    void 0 !== o && (e.scrollTop = o),
    void 0 !== i && (e.scrollLeft = i),
    void 0 !== l && e.setAttribute("viewBox", l));
}
var Il,
  Rl,
  Al = l(() => {
    (vl(),
      (nl = wl()),
      No(),
      Ti(),
      vl(),
      (sl = /^--/),
      (ol = {}),
      (il = {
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
      }),
      (ll = (e, t) => e + t.charAt(0).toUpperCase() + t.substring(1)),
      (dl = ["Webkit", "Ms", "Moz", "O"]),
      (il = Object.keys(il).reduce((e, t) => (dl.forEach((a) => (e[ll(a, t)] = e[t])), e), il)),
      (cl = /^(matrix|translate|scale|rotate|skew)/),
      (ul = /^(translate)/),
      (pl = /^(rotate|skew)/),
      (fl = (e, t) => (Bn.num(e) && 0 !== e ? e + t : e)),
      (_l = (e, t) =>
        Bn.arr(e) ? e.every((e) => _l(e, t)) : Bn.num(e) ? e === t : parseFloat(e) === t),
      (hl = class extends To {
        constructor({ x: e, y: t, z: a, ...r }) {
          const n = [],
            s = [];
          ((e || t || a) &&
            (n.push([e || 0, t || 0, a || 0]),
            s.push((e) => [`translate3d(${e.map((e) => fl(e, "px")).join(",")})`, _l(e, 0)])),
            Ws(r, (e, t) => {
              if ("transform" === t) (n.push([e || ""]), s.push((e) => [e, "" === e]));
              else if (cl.test(t)) {
                if ((delete r[t], Bn.und(e))) return;
                const a = ul.test(t) ? "px" : pl.test(t) ? "deg" : "";
                (n.push(Un(e)),
                  s.push(
                    "rotate3d" === t
                      ? ([e, t, r, n]) => [`rotate3d(${e},${t},${r},${fl(n, a)})`, _l(n, 0)]
                      : (e) => [
                          `${t}(${e.map((e) => fl(e, a)).join(",")})`,
                          _l(e, t.startsWith("scale") ? 1 : 0),
                        ],
                  ));
              }
            }),
            n.length && (r.transform = new ml(n, s)),
            super(r));
        }
      }),
      (ml = class extends Rs {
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
            jn(this.inputs, (a, r) => {
              const n = xs(a[0]),
                [s, o] = this.transforms[r](Bn.arr(n) ? n : a.map(xs));
              ((e += " " + s), (t = t && o));
            }),
            t ? "none" : e
          );
        }
        observerAdded(e) {
          1 == e && jn(this.inputs, (e) => jn(e, (e) => ys(e) && co(e, this)));
        }
        observerRemoved(e) {
          0 == e && jn(this.inputs, (e) => jn(e, (e) => ys(e) && uo(e, this)));
        }
        eventObserved(e) {
          ("change" == e.type && (this._value = null), lo(this, e));
        }
      }),
      (gl = [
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
      ]),
      On.assign({
        batchedUpdates: nl.unstable_batchedUpdates,
        createStringInterpolator: Bs,
        colors: Jn,
      }),
      (bl = So(gl, {
        applyAnimatedValues: xl,
        createAnimatedStyle: (e) => new hl(e),
        getComponentProps: ({ scrollTop: e, scrollLeft: t, ...a }) => a,
      }).animated));
  }),
  Tl = l(() => {
    (Al(), /* @__PURE__ */ c(nr(), 1), Za());
  }),
  El = l(() => {
    /* @__PURE__ */ c(nr(), 1);
  }),
  Cl = l(() => {
    /* @__PURE__ */ (c(nr(), 1), Za());
  }),
  Pl = l(() => {
    /* @__PURE__ */ c(nr(), 1);
  }),
  kl = l(() => {
    /* @__PURE__ */ (c(nr(), 1), Za());
  });
function Sl() {
  const e = (0, Il.useRef)(Rl);
  return (
    Xr(() => {
      window.cancelAnimationFrame(e.current);
    }),
    (0, Il.useMemo)(
      () => ({
        run: (t) => {
          (window.cancelAnimationFrame(e.current),
            (e.current = window.requestAnimationFrame(() => {
              e.current = window.requestAnimationFrame(() => {
                ((e.current = Rl), t());
              });
            })));
        },
        clear: () => {
          (window.cancelAnimationFrame(e.current), (e.current = Rl));
        },
        get isRunning() {
          return e.current !== Rl;
        },
      }),
      [],
    )
  );
}
var Ml,
  Nl,
  Ol,
  Dl,
  Bl = l(() => {
    ((Il = /* @__PURE__ */ c(nr(), 1)), un(), (Rl = 0));
  }),
  jl = l(() => {
    /* @__PURE__ */ c(nr(), 1);
  }),
  Ul = l(() => {
    /* @__PURE__ */ (c(nr(), 1), un());
  }),
  Fl = l(() => {
    /* @__PURE__ */ c(nr(), 1);
  }),
  $l = l(() => {
    /* @__PURE__ */ (c(nr(), 1), Za());
  }),
  Ll = l(() => {
    /* @__PURE__ */ c(nr(), 1);
  }),
  Hl = l(() => {
    /* @__PURE__ */ c(nr(), 1);
  }),
  zl = l(() => {
    /* @__PURE__ */ (c(nr(), 1), Za());
  }),
  Ql = l(() => {
    /* @__PURE__ */ (c(nr(), 1), Za());
  }),
  Vl = l(() => {
    /* @__PURE__ */ (c(nr(), 1), Qr());
  }),
  ql = l(() => {
    (Za(), Pl());
  }),
  Gl = l(() => {
    (ae(), /* @__PURE__ */ c(nr(), 1), Za());
  }),
  Wl = l(() => {
    (Al(), /* @__PURE__ */ c(nr(), 1));
  });
function Yl({
  resId: e = Ol,
  contentId: t,
  decoratorId: a,
  disabled: r,
  args: n,
  showDelay: s = 400,
}) {
  const o = (0, Ml.useRef)({ status: Dl.idle, resId: e, timeoutId: 0 }),
    [i, l] = (0, Ml.useMemo)(() => {
      let i = null;
      function l() {
        r ||
          ("display" === o.current.status &&
            (We.tooltip.hide(e, t, a), (o.current.status = Dl.idle)),
          (o.current.status = Dl.await),
          window.clearTimeout(o.current.timeoutId),
          (o.current.timeoutId = window.setTimeout(d, s)));
      }
      function d() {
        ((o.current.status = Dl.display), We.tooltip.open(e, t, a, n), i && Nl.set(i, u));
      }
      function c() {
        if (
          (window.clearTimeout(o.current.timeoutId),
          o.current.status === Dl.display && We.tooltip.hide(e, t, a),
          (o.current.status = Dl.idle),
          i)
        ) {
          Nl.delete(i);
          let e = i.parentElement;
          for (; e && !Nl.has(e);) e = e.parentElement;
          (e && Nl.get(e).show(), (i = null));
        }
      }
      const u = {
        hide: c,
        show: d,
        rerun: function () {
          o.current.status !== Dl.idle && (r ? u.hide() : l());
        },
      };
      return [
        u,
        {
          onMouseEnter: (e) => {
            ((i = e?.currentTarget), l());
          },
          onMouseLeave: r ? Bt : c,
          onClick: r ? Bt : c,
        },
      ];
    }, [n, t, a, r, e, s]);
  return (
    (0, Ml.useEffect)(() => {
      i.rerun();
    }, [i]),
    Xr(Hr(i.hide)),
    l
  );
}
function Xl({ alert: e, body: a, header: r, note: n, hasHtmlContent: s, disabled: o }) {
  const i = t.resolve("views");
  return Yl({
    disabled: o,
    contentId: i.read((e) =>
      s
        ? e.common.tooltip_window.simple_tooltip_content.SimpleTooltipHtmlContent("resId")
        : e.common.tooltip_window.simple_tooltip_content.SimpleTooltipContent("resId"),
    ),
    decoratorId: i.read((e) => e.common.tooltip_window.tooltip_window.TooltipWindow("resId")),
    args: (0, Ml.useMemo)(() => ({ body: a, header: r, note: n, alert: e }), [e, a, r, n]),
  });
}
var Zl,
  Kl,
  Jl,
  ed,
  td,
  ad,
  rd,
  nd,
  sd,
  od = l(() => {
    (ae(),
      (Ml = /* @__PURE__ */ c(nr(), 1)),
      Za(),
      Qr(),
      un(),
      (Nl = /* @__PURE__ */ new WeakMap()),
      (Ol = 0),
      (Dl = { await: "await", idle: "idle", display: "display" }));
  }),
  id = l(() => {
    ae();
  }),
  ld = l(() => {
    (ae(), /* @__PURE__ */ c(nr(), 1), Dr(), Za());
  }),
  dd = l(() => {
    /* @__PURE__ */ c(nr(), 1);
  }),
  cd = l(() => {
    /* @__PURE__ */ c(nr(), 1);
  }),
  ud = l(() => {
    /* @__PURE__ */ (c(nr(), 1), Za());
  }),
  pd = l(() => {
    /* @__PURE__ */ (c(nr(), 1), $r());
  }),
  fd = l(() => {
    /* @__PURE__ */ (c(nr(), 1), Za(), Qr(), kl());
  }),
  _d = l(() => {
    Yr();
  }),
  hd = l(() => {
    /* @__PURE__ */ c(nr(), 1);
  }),
  md = l(() => {
    (jr(),
      Ur(),
      Fr(),
      $r(),
      Lr(),
      qr(),
      Gr(),
      Wr(),
      Qr(),
      Yr(),
      pn(),
      fn(),
      _n(),
      bn(),
      vn(),
      wn(),
      un(),
      Tl(),
      El(),
      Cl(),
      Pl(),
      Vr(),
      kl(),
      Bl(),
      jl(),
      Ul(),
      Fl(),
      $l(),
      Ll(),
      Hl(),
      zl(),
      Ql(),
      Vl(),
      ql(),
      Gl(),
      Wl(),
      od(),
      id(),
      ld(),
      dd(),
      cd(),
      ud(),
      pd(),
      fd(),
      _d(),
      hd());
  }),
  gd = l(() => {
    Zl = {
      base: "TruncateText_dcb41d92",
      fadeIn: "TruncateText_fadeIn_54cac51a",
      fadeInThreeQuarters: "TruncateText_fadeInThreeQuarters_54cac51a",
      fadeInHalf: "TruncateText_fadeInHalf_54cac51a",
      fadeOut: "TruncateText_fadeOut_54cac51a",
      fadeInWithScale: "TruncateText_fadeInWithScale_54cac51a",
      slideUp: "TruncateText_slideUp_54cac51a",
      scale: "TruncateText_scale_54cac51a",
      raysAppearance: "TruncateText_raysAppearance_54cac51a",
      rotate: "TruncateText_rotate_54cac51a",
      "reverse-rotate": "TruncateText_reverse-rotate_54cac51a",
      glowAppearance: "TruncateText_glowAppearance_54cac51a",
      highlightAppearance: "TruncateText_highlightAppearance_54cac51a",
      blink: "TruncateText_blink_54cac51a",
      slideUpIn: "TruncateText_slideUpIn_54cac51a",
    };
  }),
  bd = l(() => {
    ((Kl = /* @__PURE__ */ c(nr(), 1)),
      Za(),
      Br(),
      md(),
      gd(),
      (Jl = or()),
      (ed = (0, Kl.forwardRef)(function (
        {
          text: e,
          tooltipParams: t,
          className: a,
          onMouseEnter: r,
          onMouseLeave: n,
          onClick: s,
          ...o
        },
        i,
      ) {
        const l = Xl({ header: t?.header, body: t?.body || e }),
          d = (0, Kl.useRef)(null); /* @__PURE__ */ /* @__PURE__ */
        return (0, Jl.jsx)("div", {
          ...o,
          ref: Pr([i, d]),
          className: se(Zl.base, a),
          onMouseEnter: function (e) {
            (r?.(e),
              d.current &&
                d.current.scrollWidth - Math.ceil(d.current.getBoundingClientRect().width) > 0 &&
                l.onMouseEnter(e));
          },
          onMouseLeave: function (e) {
            (n?.(e), l.onMouseLeave());
          },
          onClick: function (e) {
            (s?.(e), l.onClick());
          },
          children: e,
        });
      })));
  }),
  vd = l(() => {
    bd();
  }),
  wd = l(() => {
    (ie(),
      (td = (e) => ("boolean" == typeof e ? `${e}` : 0 === e ? "0" : e)),
      (ad = se),
      (rd = (e, t) => (a) => {
        var r;
        if (null == (null == t ? void 0 : t.variants))
          return ad(e, null == a ? void 0 : a.class, null == a ? void 0 : a.className);
        const { variants: n, defaultVariants: s } = t,
          o = Object.keys(n).map((e) => {
            const t = null == a ? void 0 : a[e],
              r = null == s ? void 0 : s[e];
            if (null === t) return null;
            const o = td(t) || td(r);
            return n[e][o];
          }),
          i =
            a &&
            Object.entries(a).reduce((e, t) => {
              let [a, r] = t;
              return (void 0 === r || (e[a] = r), e);
            }, {});
        return ad(
          e,
          o,
          null == t || null === (r = t.compoundVariants) || void 0 === r
            ? void 0
            : r.reduce((e, t) => {
                let { class: a, className: r, ...n } = t;
                return Object.entries(n).every((e) => {
                  let [t, a] = e;
                  return Array.isArray(a) ? a.includes({ ...s, ...i }[t]) : { ...s, ...i }[t] === a;
                })
                  ? [...e, a, r]
                  : e;
              }, []),
          null == a ? void 0 : a.class,
          null == a ? void 0 : a.className,
        );
      }));
  });
function yd(e, t, a) {
  const r = "object" == typeof t && "cva" in t ? t.cva?.variants : a?.variants,
    n = r ? Object.keys(r) : [];
  if ("object" == typeof t) {
    const a = t,
      r = rd(a.className, a.cva),
      s = a.element,
      o = (0, nd.forwardRef)(function (e, t) {
        return (0, nd.createElement)(s, {
          ...("function" == typeof s ? e : xd(n, e)),
          ref: t,
          className: r(e),
        });
      });
    return ((o.displayName = e), a.cva && (o.cva = a.cva), o);
  }
  const s = rd(t, a),
    o = (0, nd.forwardRef)(function (t, a) {
      /* @__PURE__ */ /* @__PURE__ */
      return (0, sd.jsx)("div", { "data-name": e, ...xd(n, t), ref: a, className: s(t) });
    });
  return ((o.displayName = e), a && (o.cva = a), o);
}
function xd(e, t) {
  if (0 === e.length) return t;
  const a = { ...t };
  for (const r of e) delete a[r];
  return a;
}
var Id,
  Rd,
  Ad,
  Td,
  Ed,
  Cd,
  Pd,
  kd,
  Sd,
  Md,
  Nd,
  Od,
  Dd,
  Bd = l(() => {
    (wd(), (nd = /* @__PURE__ */ c(nr(), 1)), (sd = or()));
  }),
  jd = l(() => {
    ((Id = la()),
      Za(),
      (Rd = { deep: !1, equals: Ut }),
      (Ad = { cloneItem: !0 }),
      (Td = { shallow: !1 }),
      (Ed = class {
        options;
        _data;
        _keys;
        get keys() {
          return this._keys;
        }
        get size() {
          return this._keys.size;
        }
        get length() {
          return this._keys.size;
        }
        constructor(e, t = Ad) {
          this.options = t;
          const a = {},
            r = e.keys();
          for (let n = 0; n < r.length; n++) {
            const t = r[n];
            a[t] = Id.observable.box(this.takeItem(e, t), Rd);
          }
          ((this._keys = Id.observable.set(new Set(r))), (this._data = Id.observable.box(a, Rd)));
        }
        update(e, t) {
          const a = this._data.get();
          for (let r = 0; r < t.length; r++) {
            const n = t[r],
              s = this.takeItem(e, n);
            n in a
              ? null === s
                ? (delete a[n], this._keys.delete(n), this.set(a))
                : a[n].set(s)
              : null !== s && ((a[n] = Id.observable.box(s, Rd)), this._keys.add(n), this.set(a));
          }
        }
        entries() {
          return Object.entries(this._data.get());
        }
        values() {
          return Object.values(this._data.get());
        }
        get(e) {
          const t = this.untrackedData()[e];
          if (t) return t.get();
          this._data.get();
        }
        unsafeGet(e) {
          const t = this.get(e);
          if (void 0 === t) throw new Error(`Can't resolve ${e} in DLDict`);
          return t;
        }
        mapKeys(e) {
          const t = [];
          for (const a of this.keys.values()) t.push(e(a));
          return t;
        }
        map(e) {
          const t = [],
            a = this._data.get();
          for (const r of this.keys.values()) t.push(e(a[r].get(), r));
          return t;
        }
        reduce(e, t) {
          let a = t;
          const r = this._data.get();
          for (const n of this.keys.values()) a = e(a, r[n].get(), n);
          return a;
        }
        takeItem(e, t) {
          const a = e.get(t);
          return this.options.cloneItem ? Tt(a, Td) : a;
        }
        set = (0, Id.action)((e) => {
          this._data.set(e);
        });
        untrackedData() {
          return (0, Id.untracked)(() => this._data.get());
        }
      }));
  }),
  Ud = l(() => {
    ((Cd = /* @__PURE__ */ c(nr(), 1)),
      Za(),
      or(),
      (Pd = (0, Cd.createContext)({ mode: "real" })),
      (kd = () => (0, Cd.useContext)(Pd)));
  });
function Fd(e, t, a) {
  const r = [];
  e.events.subscribersNotified.on(
    (0, Sd.action)(() => {
      for (const e of r) e();
      r.splice(0, r.length);
    }),
  );
  const n = (n, s, o = Od) => {
      const i = Sd.observable.box(n(a(s)), o);
      return ("real" === t && e.subscribe((e) => r.push(() => i.set(n(e))), s), i);
    },
    s = (n, s) => {
      const o = new Ed(a(n), s);
      return ("real" === t && e.subscribe((e, t) => r.push(() => o.update(e, t)), n), o);
    },
    o = (n, s) => {
      const o = Sd.observable.box(a(n) ?? s, Od);
      return ("real" === t && e.subscribe((e) => r.push(() => o.set(e)), n), o);
    };
  return {
    dict: s,
    dictRef: (e, t) => s(e, { cloneItem: !1, ...t }),
    arrayClone: (e) => n(Tt, e),
    array: o,
    object: o,
    transform: n,
    primitives: (n, s) => {
      const o = a(s);
      if (Array.isArray(n)) {
        const a = n.reduce((e, t) => ((e[t] = Sd.observable.box(o[t], {})), e), {});
        return (
          "real" === t &&
            e.subscribe((e) => {
              r.push(() =>
                n.forEach((t) => {
                  a[t].set(e[t]);
                }),
              );
            }, s),
          a
        );
      }
      {
        const a = Object.entries(n),
          i = a.reduce((e, [t, a]) => ((e[a] = Sd.observable.box(o[t], {})), e), {});
        return (
          "real" === t &&
            e.subscribe((e) => {
              r.push(() =>
                a.forEach(([t, a]) => {
                  i[a].set(e[t]);
                }),
              );
            }, s),
          i
        );
      }
    },
  };
}
var $d,
  Ld,
  Hd,
  zd,
  Qd,
  Vd,
  qd,
  Gd,
  Wd,
  Yd,
  Xd,
  Zd,
  Kd,
  Jd,
  ec,
  tc,
  ac,
  rc,
  nc,
  sc,
  oc,
  ic,
  lc,
  dc,
  cc,
  uc,
  pc,
  fc,
  _c,
  hc,
  mc,
  gc,
  bc,
  vc,
  wc,
  yc,
  xc,
  Ic = l(() => {
    ((Sd = la()),
      (Md = /* @__PURE__ */ c(nr(), 1)),
      Za(),
      md(),
      jd(),
      Ud(),
      (Nd = or()),
      Ud(),
      (Od = { equals: Ut, deep: !1 }),
      (Dd =
        (e = "DataLayerProvider") =>
        (t, a, r) => {
          const n = (0, Md.createContext)(null);
          function s(s) {
            const { mode: o, options: i, children: l, mocks: d } = s,
              c = kd(),
              u = o ?? c.mode,
              p = d ?? c.mocks,
              f = (0, Md.useRef)([]),
              _ = r?.useRequires?.(),
              h = Hr((n, o, i) => {
                const l =
                    "real" !== n && i
                      ? (function (e, t) {
                          return {
                            subscribe: () => 0,
                            readSafeByPath: e,
                            readByPath: e,
                            createCallback: (a, r) => {
                              const n = e(vt(r, t));
                              return (...e) => {
                                n(a(...e));
                              };
                            },
                            createCallbackNoArgs: (a) => {
                              const r = e(vt(a, t));
                              return () => {
                                r();
                              };
                            },
                            dispose: () => {},
                            unsubscribe: () => {},
                            events: { subscribersNotified: new ft() },
                          };
                        })(i.getter, o)
                      : gt(o, { name: e }),
                  d = (e) => ("mocks" === n ? i?.getter(e, o) : l.readByPath(e)),
                  c = (e) => f.current.push(e),
                  u = "initial" in s && { initial: r?.initial?.(s.initial) },
                  p = t({
                    ...u,
                    mode: n,
                    readByPath: d,
                    requires: _,
                    externalModel: l,
                    observableModel: Fd(l, n, d),
                    cleanup: c,
                  }),
                  h = { ...u, mode: n, model: p, externalModel: l, cleanup: c, requires: _ },
                  m = "mocks" === n && i?.controls ? i.controls(h) : {};
                return {
                  model: p,
                  controls: { ...a?.(h), ...m },
                  externalModel: l,
                  mode: n,
                  rootId: o?.rootId ?? 0,
                };
              }),
              m = (0, Md.useRef)(!1),
              [g, b] = (0, Md.useState)(u);
            (0, Md.useEffect)(() => {
              b(u);
            }, [u]);
            const [v, w] = (0, Md.useState)(() => h(g, i, p));
            return (
              (0, Md.useEffect)(() => {
                m.current ? w(h(g, i, p)) : (m.current = !0);
              }, [h, p, g, i?.context, i?.initializer, i?.getRoot, i?.rootId]),
              (0, Md.useEffect)(
                () => () => {
                  (v.externalModel.dispose(), f.current.forEach((e) => e()));
                },
                [v],
              ),
              /* @__PURE__ */ /* @__PURE__ */ (0, Nd.jsx)(n.Provider, { value: v, children: l })
            );
          }
          return (
            (s.displayName = e),
            [
              s,
              function () {
                const e = (0, Md.useContext)(n);
                if (!e) throw new Error(`hook useModel must be used within a ${s.displayName}.`);
                return e;
              },
              { Context: n },
            ]
          );
        }));
  }),
  Rc = l(() => {
    (Al(), /* @__PURE__ */ c(nr(), 1), or());
  }),
  Ac = l(() => {
    Rc();
  }),
  Tc = /* @__PURE__ */ d((e, t) => {
    t.exports = globalThis.module_externals.mobxUtils;
  }),
  Ec = l(() => {
    (($d = la()),
      (Ld = Tc()),
      Za(),
      (Hd = {
        model: (e, t) => (0, Ld.computedFn)(e, { equals: Ut, ...t }),
        primitive: Ld.computedFn,
        shallow: (e, t) => (0, Ld.computedFn)(e, { equals: $d.comparer.shallow, ...t }),
        structural: (e, t) => (0, Ld.computedFn)(e, { equals: $d.comparer.structural, ...t }),
      }));
  }),
  Cc = l(() => {
    ((zd = /* @__PURE__ */ c(nr(), 1)),
      Za(),
      Br(),
      (Qd = or()),
      (0, zd.forwardRef)(function (e, t) {
        const a = (0, zd.useRef)(null);
        return (
          (0, zd.useEffect)(() => {
            const e = a.current;
            if (null !== e)
              return He.onHitTest((t) => {
                const a = e.getBoundingClientRect();
                return a.left <= t.x && t.x <= a.right && a.top <= t.y && t.y <= a.bottom;
              });
          }, []),
          /* @__PURE__ */ /* @__PURE__ */ (0, Qd.jsx)("div", { ...e, ref: Pr([t, a]) })
        );
      }));
  }),
  Pc = l(() => {
    /* @__PURE__ */ (c(nr(), 1), or());
  }),
  kc = l(() => {
    (Ic(), md(), Ac(), Ec(), Cc(), gn(), Br(), Pc());
  }),
  Sc = l(() => {
    ((Vd = { primary: "primary", secondary: "secondary", custom: "custom" }),
      (qd = { extraSmall: "extraSmall", small: "small", medium: "medium", large: "large" }));
  }),
  Mc = l(() => {
    Gd = {
      base: "HeadlessButton_df8536fc",
      fadeIn: "HeadlessButton_fadeIn_6a626904",
      fadeInThreeQuarters: "HeadlessButton_fadeInThreeQuarters_6a626904",
      fadeInHalf: "HeadlessButton_fadeInHalf_6a626904",
      fadeOut: "HeadlessButton_fadeOut_6a626904",
      fadeInWithScale: "HeadlessButton_fadeInWithScale_6a626904",
      slideUp: "HeadlessButton_slideUp_6a626904",
      scale: "HeadlessButton_scale_6a626904",
      raysAppearance: "HeadlessButton_raysAppearance_6a626904",
      rotate: "HeadlessButton_rotate_6a626904",
      "reverse-rotate": "HeadlessButton_reverse-rotate_6a626904",
      glowAppearance: "HeadlessButton_glowAppearance_6a626904",
      highlightAppearance: "HeadlessButton_highlightAppearance_6a626904",
      blink: "HeadlessButton_blink_6a626904",
      slideUpIn: "HeadlessButton_slideUpIn_6a626904",
    };
  }),
  Nc = l(() => {
    ((Wd = /* @__PURE__ */ c(nr())),
      Bd(),
      Dr(),
      Mc(),
      (Yd = or()),
      (Xd = yd("Button", { element: "button", className: Gd.base })),
      (Zd = (0, Wd.forwardRef)(function (
        {
          children: e,
          onClick: t,
          onMouseEnter: a,
          soundTarget: r,
          disabled: n = !1,
          silent: s = !1,
          ...o
        },
        i,
      ) {
        const l = Er(); /* @__PURE__ */ /* @__PURE__ */
        return (0, Yd.jsx)(Xd, {
          ...o,
          ref: i,
          onMouseEnter: function (e) {
            (n || s || l.play("mouse-enter", { target: r || "Button", original: e }), a?.(e));
          },
          onClick: function (e) {
            n || (s || l.play("click", { target: r || "Button", original: e }), t?.(e));
          },
          children: e,
        });
      })));
  }),
  Oc = l(() => {
    Kd = {
      background: "Button_background_98ebcfb8",
      border: "Button_border_7e6390d7",
      overlay: "Button_overlay_174632c8",
      base: "Button_70871946",
      base__enabled: "Button_base__enabled_96634d40",
      base__disabled: "Button_base__disabled_b713e04a",
      "base__size-extraSmall": "Button_base__size-extraSmall_d0cdb5ed",
      "base__size-small": "Button_base__size-small_fc7095a4",
      "base__size-medium": "Button_base__size-medium_814d61f0",
      "base__size-large": "Button_base__size-large_83da852e",
      "base__theme-primary": "Button_base__theme-primary_8ba55469",
      "base__theme-secondary": "Button_base__theme-secondary_3fa4afc",
      content: "Button_content_298de63f",
      content__fontAligned: "Button_content__fontAligned_66115778",
      fadeIn: "Button_fadeIn_6bcdc8c",
      fadeInThreeQuarters: "Button_fadeInThreeQuarters_6bcdc8c",
      fadeInHalf: "Button_fadeInHalf_6bcdc8c",
      fadeOut: "Button_fadeOut_6bcdc8c",
      fadeInWithScale: "Button_fadeInWithScale_6bcdc8c",
      slideUp: "Button_slideUp_6bcdc8c",
      scale: "Button_scale_6bcdc8c",
      raysAppearance: "Button_raysAppearance_6bcdc8c",
      rotate: "Button_rotate_6bcdc8c",
      "reverse-rotate": "Button_reverse-rotate_6bcdc8c",
      glowAppearance: "Button_glowAppearance_6bcdc8c",
      highlightAppearance: "Button_highlightAppearance_6bcdc8c",
      blink: "Button_blink_6bcdc8c",
      slideUpIn: "Button_slideUpIn_6bcdc8c",
    };
  }),
  Dc = l(() => {
    ((Jd = /* @__PURE__ */ c(nr())),
      Za(),
      Sc(),
      Nc(),
      Oc(),
      (ec = or()),
      (tc = (0, Jd.forwardRef)(function (
        {
          children: e,
          size: t = qd.large,
          theme: a = Vd.primary,
          disabled: r = !1,
          silent: n = !1,
          autoAlignContent: s = !0,
          classNames: o,
          className: i,
          ...l
        },
        d,
      ) {
        /* @__PURE__ */ /* @__PURE__ */
        return (0, ec.jsxs)(Zd, {
          ...l,
          ref: d,
          silent: n,
          disabled: r,
          className: se(
            Kd.base,
            Kd[`base__size-${t}`],
            Kd[`base__theme-${a}`],
            r ? Kd.base__disabled : Kd.base__enabled,
            i,
            o?.base,
          ),
          onClick: function (e) {
            r || l.onClick?.(e);
          },
          children: [
            /* @__PURE__ */
            /* @__PURE__ */ (0, ec.jsx)("div", { className: se(Kd.background, o?.background) }),
            /* @__PURE__ */
            /* @__PURE__ */ (0, ec.jsx)("div", { className: se(Kd.border, o?.border) }),
            /* @__PURE__ */
            /* @__PURE__ */ (0, ec.jsx)("div", { className: se(Kd.overlay, o?.overlay) }),
            /* @__PURE__ */
            /* @__PURE__ */ (0, ec.jsx)("div", {
              className: se(Kd.content, s && Kd.content__fontAligned, o?.content),
              children: e,
            }),
          ],
        });
      })),
      (tc.themes = Vd),
      (tc.sizes = qd));
  }),
  Bc = l(() => {
    Dc();
  }),
  jc = l(() => {
    ac = {
      base: "Action_6c7b0c76",
      icon: "Action_icon_7d5aed3b",
      fadeIn: "Action_fadeIn_7e7ad9ed",
      fadeInThreeQuarters: "Action_fadeInThreeQuarters_7e7ad9ed",
      fadeInHalf: "Action_fadeInHalf_7e7ad9ed",
      fadeOut: "Action_fadeOut_7e7ad9ed",
      fadeInWithScale: "Action_fadeInWithScale_7e7ad9ed",
      slideUp: "Action_slideUp_7e7ad9ed",
      scale: "Action_scale_7e7ad9ed",
      raysAppearance: "Action_raysAppearance_7e7ad9ed",
      rotate: "Action_rotate_7e7ad9ed",
      "reverse-rotate": "Action_reverse-rotate_7e7ad9ed",
      glowAppearance: "Action_glowAppearance_7e7ad9ed",
      highlightAppearance: "Action_highlightAppearance_7e7ad9ed",
      blink: "Action_blink_7e7ad9ed",
      slideUpIn: "Action_slideUpIn_7e7ad9ed",
    };
  }),
  Uc = l(() => {
    ((rc = /* @__PURE__ */ c(nr())),
      kc(),
      hr(),
      Bc(),
      Za(),
      jc(),
      (nc = or()),
      (sc = (0, rc.forwardRef)(function (
        { className: e, theme: t = tc.themes.secondary, tooltipParams: a, ...r },
        n,
      ) {
        const s = Xl({
          alert: a?.alert,
          header: a?.header,
          body: a?.body,
          note: a?.note,
        }); /* @__PURE__ */ /* @__PURE__ */
        return (0, nc.jsx)(tc, {
          ...r,
          ref: n,
          onClick: (e) => {
            (r.onClick(e), a && s.onClick());
          },
          onMouseEnter: (e) => {
            (r.onMouseEnter?.(e), a && s.onMouseEnter(e));
          },
          onMouseLeave: (e) => {
            (r.onMouseLeave?.(e), a && s.onMouseLeave());
          },
          autoAlignContent: !1,
          theme: t,
          className: se(ac.base, e),
          children: /* @__PURE__ */ /* @__PURE__ */ (0, nc.jsx)(ur, {
            width: 10,
            height: 20,
            path: "post_battle.progression.arrow",
            className: ac.icon,
          }),
        });
      })));
  }),
  Fc = l(() => {
    oc = {
      background: "Header_background_91826dd5",
      mask: "Header_mask_afb9c38d",
      border: "Header_border_c6b1d37f",
      base: "Header_1c2ee301",
      fadeIn: "Header_fadeIn_65f475ba",
      fadeInThreeQuarters: "Header_fadeInThreeQuarters_65f475ba",
      fadeInHalf: "Header_fadeInHalf_65f475ba",
      fadeOut: "Header_fadeOut_65f475ba",
      fadeInWithScale: "Header_fadeInWithScale_65f475ba",
      slideUp: "Header_slideUp_65f475ba",
      scale: "Header_scale_65f475ba",
      raysAppearance: "Header_raysAppearance_65f475ba",
      rotate: "Header_rotate_65f475ba",
      "reverse-rotate": "Header_reverse-rotate_65f475ba",
      glowAppearance: "Header_glowAppearance_65f475ba",
      highlightAppearance: "Header_highlightAppearance_65f475ba",
      blink: "Header_blink_65f475ba",
      slideUpIn: "Header_slideUpIn_65f475ba",
    };
  }),
  $c = l(() => {
    ((ic = /* @__PURE__ */ c(nr())),
      Bd(),
      Za(),
      Fc(),
      (lc = or()),
      (dc = yd("CardHeader", oc.base)),
      (cc = (0, ic.forwardRef)(function ({ classNames: e, className: t, ...a }, r) {
        /* @__PURE__ */ /* @__PURE__ */
        return (0, lc.jsxs)(dc, {
          ...a,
          className: se(e?.base, t),
          ref: r,
          children: [
            /* @__PURE__ */
            /* @__PURE__ */ (0, lc.jsx)("div", { className: se(oc.background, e?.background) }),
            /* @__PURE__ */
            /* @__PURE__ */ (0, lc.jsx)("div", { className: se(oc.mask, e?.mask) }),
            /* @__PURE__ */
            /* @__PURE__ */ (0, lc.jsx)("div", { className: se(oc.border, e?.border) }),
            a.children,
          ],
        });
      })));
  }),
  Lc = l(() => {
    uc = {
      base: "Title_e5ecf295",
      fadeIn: "Title_fadeIn_2e63cf3",
      fadeInThreeQuarters: "Title_fadeInThreeQuarters_2e63cf3",
      fadeInHalf: "Title_fadeInHalf_2e63cf3",
      fadeOut: "Title_fadeOut_2e63cf3",
      fadeInWithScale: "Title_fadeInWithScale_2e63cf3",
      slideUp: "Title_slideUp_2e63cf3",
      scale: "Title_scale_2e63cf3",
      raysAppearance: "Title_raysAppearance_2e63cf3",
      rotate: "Title_rotate_2e63cf3",
      "reverse-rotate": "Title_reverse-rotate_2e63cf3",
      glowAppearance: "Title_glowAppearance_2e63cf3",
      highlightAppearance: "Title_highlightAppearance_2e63cf3",
      blink: "Title_blink_2e63cf3",
      slideUpIn: "Title_slideUpIn_2e63cf3",
    };
  }),
  Hc = l(() => {
    ((pc = /* @__PURE__ */ c(nr())),
      Bd(),
      Lc(),
      (fc = or()),
      (_c = yd("CardTitle", uc.base)),
      (hc = (0, pc.forwardRef)(function (e, t) {
        /* @__PURE__ */ /* @__PURE__ */
        return (0, fc.jsx)(_c, { ...e, ref: t, children: e.children });
      })));
  }),
  zc = l(() => {
    mc = {
      base: "Card_3f55e450",
      content: "Card_content_f7ddaa4a",
      fadeIn: "Card_fadeIn_f4c22d1c",
      fadeInThreeQuarters: "Card_fadeInThreeQuarters_f4c22d1c",
      fadeInHalf: "Card_fadeInHalf_f4c22d1c",
      fadeOut: "Card_fadeOut_f4c22d1c",
      fadeInWithScale: "Card_fadeInWithScale_f4c22d1c",
      slideUp: "Card_slideUp_f4c22d1c",
      scale: "Card_scale_f4c22d1c",
      raysAppearance: "Card_raysAppearance_f4c22d1c",
      rotate: "Card_rotate_f4c22d1c",
      "reverse-rotate": "Card_reverse-rotate_f4c22d1c",
      glowAppearance: "Card_glowAppearance_f4c22d1c",
      highlightAppearance: "Card_highlightAppearance_f4c22d1c",
      blink: "Card_blink_f4c22d1c",
      slideUpIn: "Card_slideUpIn_f4c22d1c",
    };
  }),
  Qc = l(() => {
    ((gc = /* @__PURE__ */ c(nr())),
      Bd(),
      Uc(),
      $c(),
      Hc(),
      zc(),
      (bc = or()),
      (vc = yd("Card", mc.base)),
      (wc = yd("CardContent", mc.content)),
      ((yc = (0, gc.forwardRef)(function (e, t) {
        /* @__PURE__ */ /* @__PURE__ */
        return (0, bc.jsx)(vc, { ...e, ref: t, children: e.children });
      })).Header = cc),
      (yc.Content = wc),
      (yc.Action = sc),
      (yc.Title = hc));
  });
function Vc(e, t) {
  const a = [],
    r = [];
  let n = "",
    s = !1,
    o = "",
    i = 0;
  for (let l = 0; l < e.length; l++) {
    const d = e[l];
    if (d === t.start[0] && e.slice(l, l + t.start.length) === t.start)
      (n &&
        (r.length > 0
          ? r[r.length - 1].node.children.push({ type: xc.Text, value: n })
          : a.push({ type: xc.Text, value: n }),
        (n = "")),
        (s = !0),
        (l += t.start.length - 1));
    else if (d === t.end[0] && e.slice(l, l + t.end.length) === t.end) {
      ((s = !1), (l += t.end.length - 1));
      const e = o.trim();
      if (e.startsWith("@")) {
        const t = e.slice(1).trim(),
          n = { type: xc.Tag, attrs: t.split("|"), instanceId: ++i, children: [] };
        (r.length > 0 ? r[r.length - 1].node.children.push(n) : a.push(n),
          r.push({ node: n, startIndex: a.length }));
      } else if ("/" === e) r.length > 0 && r.pop();
      else {
        const t = { type: xc.Var, instanceId: ++i, name: e };
        r.length > 0 ? r[r.length - 1].node.children.push(t) : a.push(t);
      }
      o = "";
    } else s ? (o += d) : (n += d);
  }
  return (
    n &&
      (r.length
        ? r[r.length - 1].node.children.push({ type: xc.Text, value: n })
        : a.push({ type: xc.Text, value: n })),
    a
  );
}
var qc,
  Gc,
  Wc,
  Yc,
  Xc,
  Zc,
  Kc,
  Jc,
  eu = l(() => {
    xc = { Text: 1, Tag: 2, Var: 3 };
  }),
  tu = l(() => {
    qc = {
      COLORS:
        "blackReal, whiteReal, white, whiteOrange, whiteSpanish, par, parSecondary, parTertiary, infoRed, red, redDark, yellow, orange, cream, brown, greenBright, green, greenDark, blueBooster, blueTeamkiller, cred, gold, bond, prom",
      base: "FormatText_db904f12",
      base__fullSize: "FormatText_base__fullSize_a514958e",
      nowrap: "FormatText_nowrap_ff69eca3",
      fadeIn: "FormatText_fadeIn_d6a0698c",
      fadeInThreeQuarters: "FormatText_fadeInThreeQuarters_d6a0698c",
      fadeInHalf: "FormatText_fadeInHalf_d6a0698c",
      fadeOut: "FormatText_fadeOut_d6a0698c",
      fadeInWithScale: "FormatText_fadeInWithScale_d6a0698c",
      slideUp: "FormatText_slideUp_d6a0698c",
      scale: "FormatText_scale_d6a0698c",
      raysAppearance: "FormatText_raysAppearance_d6a0698c",
      rotate: "FormatText_rotate_d6a0698c",
      "reverse-rotate": "FormatText_reverse-rotate_d6a0698c",
      glowAppearance: "FormatText_glowAppearance_d6a0698c",
      highlightAppearance: "FormatText_highlightAppearance_d6a0698c",
      blink: "FormatText_blink_d6a0698c",
      slideUpIn: "FormatText_slideUpIn_d6a0698c",
    };
  });
function au() {
  return ++Xc;
}
function ru(e) {
  const a = t.resolve("langCode");
  return (function (e, t, a) {
    return Ra.has(t)
      ? e.map(a)
      : e.map((e, t, r) => (t === r.length - 1 ? a(e, t, r) : a(`${e} `, t, r)));
  })(
    (function (e, t) {
      return (Ia[t] ?? Ga)(e);
    })(e, a),
    a,
    (e, t) => e && /* @__PURE__ */ /* @__PURE__ */ (0, Wc.jsx)("span", { children: e }, `${e}${t}`),
  );
}
function nu(e) {
  return Array.isArray(e)
    ? (function (e) {
        const t = [];
        for (let a = 0; a < e.length; a++) {
          const r = e[a],
            n = e[a + 1];
          if ("string" != typeof n || !Zc.test(n)) {
            t.push(nu(r));
            continue;
          }
          const s = ru(n.slice(1));
          (t.push(
            /* @__PURE__ */ /* @__PURE__ */ (0, Wc.jsxs)(
              Gc.Fragment,
              {
                children: [
                  /* @__PURE__ */ /* @__PURE__ */ (0, Wc.jsxs)("span", {
                    className: qc.nowrap,
                    children: [nu(r), n[0]],
                  }),
                  s,
                ],
              },
              au(),
            ),
          ),
            (a += 1));
        }
        return t;
      })(e)
    : "string" == typeof e
      ? /* @__PURE__ */ /* @__PURE__ */ (0, Wc.jsx)(Gc.Fragment, { children: ru(e) }, au())
      : e;
}
function su(e, ...t) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, Wc.jsx)(
    "span",
    {
      style: t.reduce((a, r) => {
        if (Array.isArray(r)) {
          const [e, t] = r;
          return ((a[e] = t), a);
        }
        return (console.warn(`Invalid argument ${r} in ${e}: ${t}`), a);
      }, {}),
      children: e,
    },
    au(),
  );
}
function ou(e, ...t) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, Wc.jsx)(
    "span",
    { className: t.filter((e) => "string" == typeof e && e.length > 0).join(" "), children: e },
    au(),
  );
}
function iu(e, t) {
  const a = au();
  return Yc.has(String(t))
    ? /* @__PURE__ */ /* @__PURE__ */ (0, Wc.jsx)(
        "span",
        { className: `FormatText_colorLegacy__${t}`, children: e },
        a,
      )
    : /* @__PURE__ */ /* @__PURE__ */ (0, Wc.jsx)(
        "span",
        { style: { color: `#${t}` }, children: e },
        a,
      );
}
function lu(e, t, a, r) {
  const n = a.map((t) => {
      if ("string" != typeof t) return t;
      const a = t.trim();
      if (a.startsWith("(") && a.endsWith(")")) {
        const [t, ...n] = a.slice(1, -1).split(" ");
        return t ? lu(e, t, n, r) : e;
      }
      return a.startsWith("'") && a.endsWith("'") ? a.slice(1, -1) : a;
    }),
    s = r[t];
  return s ? s(e, ...n) : (console.error(`Function ${t} is not registered`), e);
}
function du(e, t, a) {
  return e.reduce((e, t) => {
    const [r, ...n] = (function (e) {
      const t = [];
      let a = "",
        r = !1,
        n = !1,
        s = "";
      for (let o = 0; o < e.length; o++) {
        const i = e[o];
        ("'" !== i && '"' !== i) || n || r
          ? i === s && n
            ? ((n = !1), (a += i))
            : "(" !== i || n
              ? ")" === i && r && !n
                ? ((r = !1), (a += i))
                : " " !== i || r || n
                  ? (a += i)
                  : a && (t.push(a), (a = ""))
              : ((r = !0), (a += i))
          : ((n = !0), (s = i), (a += i));
      }
      return (a && t.push(a), t);
    })(t.trim());
    return r ? lu(e, r, n, a) : e;
  }, t);
}
function cu(e) {
  return !((e >= "a" && e <= "z") || (e >= "A" && e <= "Z") || (e >= "0" && e <= "9") || "_" === e);
}
function uu(e, t) {
  for (let a = 0; a < e.length; a++)
    if ("$" === e[a]) {
      let r = a + 1;
      for (; r < e.length && !cu(e[r]);) r++;
      const n = e.slice(a + 1, r),
        s = t[n];
      if (s) return uu(e.replace(`$${n}`, String(s)), t);
    }
  return e;
}
function pu(e, t) {
  const a = [];
  for (let r = 0; r < e.length; r++) a[r] = uu(e[r], t);
  return a;
}
function fu(e, t, a = {}, r = !0) {
  r && (Xc = 0);
  const n = [];
  function s(e) {
    if (Jc.includes(typeof e)) {
      const t = n.at(-1);
      if ("string" == typeof t) return void (n[n.length - 1] = t + e);
    }
    n.push(e);
  }
  for (const o of e)
    if (o.type === xc.Text) s(o.value);
    else if (o.type === xc.Var)
      null === a[o.name] || Jc.includes(typeof a[o.name])
        ? s(a[o.name] ?? `{{${o.name}}}`)
        : n.push(
            /* @__PURE__ */ /* @__PURE__ */ (0, Wc.jsx)(
              Gc.Fragment,
              { children: a[o.name] },
              `var-${o.name}-${o.instanceId}`,
            ),
          );
    else if (o.type === xc.Tag) {
      const e = fu(o.children, t, a, !1),
        r = du(pu(o.attrs, a), e, t);
      n.push(r);
    }
  return n;
}
var _u = l(() => {
  (ae(),
    (Gc = /* @__PURE__ */ c(nr(), 1)),
    Za(),
    eu(),
    tu(),
    (Wc = or()),
    (Yc = new Set(qc.COLORS?.split(", ") ?? [])),
    (Xc = 0),
    (Zc =
      /^[*"'ー.,、。，:;：；！？》」•%)(!?\u0EAF\u0E3B\u0E3F\u0E31\u0E32\u0E33\u0E47-\u0E4F\u0E5A-\u0E5F\u0E00-\u0E7F\u3000-\u303F\uFF00-\uFFEF\]]/u),
    (Kc = {
      class: ou,
      colorLegacy: iu,
      bold: (e) => ["fontWeight", "bold"],
      split: nu,
      style: su,
      color: (e, t) => ["color", t],
      fontSize: (e, t) => ["fontSize", t],
      fontWeight: (e, t) => ["fontWeight", t],
      textDecoration: (e, t) => ["textDecoration", t],
    }),
    (Jc = ["number", "string", "undefined"]));
});
function hu(e) {
  return e
    .replace(
      /%\(([a-zA-Z0-9]+)_(Open|Start)\)s(.+?)%\(\1_(Close|End)\)s/,
      "{{@ colorLegacy '$1'}}$3{{/}}",
    )
    .replace(
      /\{([a-zA-Z0-9]+)_(Open|Start)\}(.+?)\{\1_(Close|End)\}/gi,
      "{{@ colorLegacy '$1'}}$3{{/}}",
    );
}
function mu(e) {
  return e.replace(/%\((\w+|\d)\)(?:s|d)?/gi, "{{$1}}").replace(/(?<!\{)\{(\w+|\d)\}/g, "{{$1}}");
}
function gu(e) {
  return e.replaceAll("&nbsp;", " ").replaceAll("&zwnbsp;", "\ufeff");
}
function bu(e) {
  return (function (e, t, a, r, n, s, o, i, l) {
    switch (arguments.length) {
      case 1:
        return e;
      case 2:
        return t(e);
      case 3:
        return a(t(e));
      case 4:
        return r(a(t(e)));
      case 5:
        return n(r(a(t(e))));
      case 6:
        return s(n(r(a(t(e)))));
      case 7:
        return o(s(n(r(a(t(e))))));
      case 8:
        return i(o(s(n(r(a(t(e)))))));
      case 9:
        return l(i(o(s(n(r(a(t(e))))))));
      default: {
        let e = arguments[0];
        for (let t = 1; t < arguments.length; t++) e = arguments[t](e);
        return e;
      }
    }
  })(e, gu, hu, mu);
}
var vu,
  wu,
  yu,
  xu,
  Iu = l(() => {
    Za();
  });
function Ru({ path: e, ...a }) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, wu.jsx)(xu, { text: t.resolve("strings").readOrEmpty(e), ...a });
}
var Au,
  Tu,
  Eu,
  Cu,
  Pu,
  ku,
  Su = l(() => {
    (ae(),
      (vu = /* @__PURE__ */ c(nr(), 1)),
      Za(),
      eu(),
      _u(),
      Iu(),
      tu(),
      (wu = or()),
      (yu = { start: "{{", end: "}}" }),
      (xu = (0, vu.memo)(function (e) {
        const {
            brackets: t = yu,
            text: a,
            params: r,
            upgradeLegacy: n,
            fullSize: s,
            inline: o,
            formatters: i,
            split: l,
            ...d
          } = e,
          c = (0, vu.useMemo)(
            () => (e.upgradeLegacy ? bu(e.text) : e.text),
            [e.text, e.upgradeLegacy],
          ),
          u = (0, vu.useMemo)(
            () => (e.formatters ? { ...Kc, ...e.formatters } : Kc),
            [e.formatters],
          ),
          p = (0, vu.useMemo)(() => Vc(l ? `{{@ split}}${c}{{/}}` : c, t), [t, c, l]),
          f = (0, vu.useMemo)(() => fu(p, u, e.params), [p, u, e.params]),
          _ = se(qc.base, s && qc.base__fullSize, d.className);
        return e.inline
          ? (console.warn(
              "[FormatText] using the 'inline' props causes memory leaks due to incorrect working of the 'cohinline' attribute in GF version 1.48.2.3. Can cause client crashes.",
              "Use 'split' prop instead.",
            ),
            /* @__PURE__ */ /* @__PURE__ */ (0, wu.jsx)("p", {
              ...d,
              className: _,
              ref: (e) => {
                e?.setAttribute("cohinline", "true");
              },
              children: f,
            }))
          : /* @__PURE__ */ /* @__PURE__ */ (0, wu.jsx)("span", {
              ...d,
              className: _,
              children: f,
            });
      })));
  }),
  Mu = l(() => {
    Au = {
      base: "AnimatedValue_d9f4b2f0",
      animatedValue: "AnimatedValue_animatedValue_4c490d83",
      fadeIn: "AnimatedValue_fadeIn_ffcd9fa9",
      fadeInThreeQuarters: "AnimatedValue_fadeInThreeQuarters_ffcd9fa9",
      fadeInHalf: "AnimatedValue_fadeInHalf_ffcd9fa9",
      fadeOut: "AnimatedValue_fadeOut_ffcd9fa9",
      fadeInWithScale: "AnimatedValue_fadeInWithScale_ffcd9fa9",
      slideUp: "AnimatedValue_slideUp_ffcd9fa9",
      scale: "AnimatedValue_scale_ffcd9fa9",
      raysAppearance: "AnimatedValue_raysAppearance_ffcd9fa9",
      rotate: "AnimatedValue_rotate_ffcd9fa9",
      "reverse-rotate": "AnimatedValue_reverse-rotate_ffcd9fa9",
      glowAppearance: "AnimatedValue_glowAppearance_ffcd9fa9",
      highlightAppearance: "AnimatedValue_highlightAppearance_ffcd9fa9",
      blink: "AnimatedValue_blink_ffcd9fa9",
      slideUpIn: "AnimatedValue_slideUpIn_ffcd9fa9",
    };
  });
function Nu(e) {
  return {
    enterElements: document.querySelectorAll(`.js-animated-value-${e}-enter`),
    leftElements: document.querySelectorAll(`.js-animated-value-${e}-leave`),
  };
}
function Ou({ value: e, transition: t, children: a, className: r, classNames: n }) {
  const s = (0, Tu.useMemo)(Ka, []),
    o = el(e, {
      ...t,
      initial: { opacity: 1, y: "0rem", ...t?.initial },
      from: { opacity: 0, y: "-5rem", ...t?.from },
      enter: () => ({
        opacity: 1,
        y: "0rem",
        delay: ku,
        config: { easing: Cu, duration: Pu },
        onStart: () => {
          const { enterElements: e, leftElements: t } = Nu(s);
          (e.forEach((e) => {
            e instanceof HTMLElement && ((e.style.width = "auto"), (e.style.position = "relative"));
          }),
            t.forEach((e) => {
              e instanceof HTMLElement && (e.style.position = "absolute");
            }));
        },
        ...t?.enter,
      }),
      leave: () => ({
        top: 0,
        left: 0,
        opacity: 0,
        y: "5rem",
        config: { easing: Cu, duration: Pu },
        onStart: () => {
          let e = 0;
          const { enterElements: t, leftElements: a } = Nu(s);
          (a.forEach((t) => {
            t instanceof HTMLElement &&
              ((e = Math.max(e, t.offsetWidth)), (t.style.position = "relative"));
          }),
            t.forEach((t) => {
              t instanceof HTMLElement &&
                ((t.style.width = `${e}px`), (t.style.position = "absolute"));
            }));
        },
        ...t?.leave,
      }),
    }); /* @__PURE__ */ /* @__PURE__ */
  return (0, Eu.jsx)("div", {
    className: se(Au.base, r),
    children: o((t, r) => {
      const o =
        0 === t.opacity.get() && !1 === t.opacity.isAnimating; /* @__PURE__ */ /* @__PURE__ */
      return (0, Eu.jsx)(bl.div, {
        className: se(
          Au.animatedValue,
          `js-animated-value-${s}-${e === r ? "enter" : "leave"}`,
          n?.animatedValue,
        ),
        style: { ...t, position: o ? "absolute" : "relative" },
        children: a(r),
      });
    }),
  });
}
var Du,
  Bu,
  ju,
  Uu,
  Fu = l(() => {
    (Al(),
      (Tu = /* @__PURE__ */ c(nr())),
      Za(),
      rr(),
      Mu(),
      (Eu = or()),
      (Cu = oe.cubicBezier(0.33, 0, 0.25, 1)),
      (Pu = 330),
      (ku = 330));
  }),
  $u = l(() => {
    Du = {
      base: "ProgressCount_3c6daa70",
      label: "ProgressCount_label_d15406bd",
      total: "ProgressCount_total_4f222a62",
      divider: "ProgressCount_divider_487d7768",
      fadeIn: "ProgressCount_fadeIn_9c2428c8",
      fadeInThreeQuarters: "ProgressCount_fadeInThreeQuarters_9c2428c8",
      fadeInHalf: "ProgressCount_fadeInHalf_9c2428c8",
      fadeOut: "ProgressCount_fadeOut_9c2428c8",
      fadeInWithScale: "ProgressCount_fadeInWithScale_9c2428c8",
      slideUp: "ProgressCount_slideUp_9c2428c8",
      scale: "ProgressCount_scale_9c2428c8",
      raysAppearance: "ProgressCount_raysAppearance_9c2428c8",
      rotate: "ProgressCount_rotate_9c2428c8",
      "reverse-rotate": "ProgressCount_reverse-rotate_9c2428c8",
      glowAppearance: "ProgressCount_glowAppearance_9c2428c8",
      highlightAppearance: "ProgressCount_highlightAppearance_9c2428c8",
      blink: "ProgressCount_blink_9c2428c8",
      slideUpIn: "ProgressCount_slideUpIn_9c2428c8",
    };
  });
function Lu({ withLabel: e, withoutLimit: t }) {
  return t
    ? "battle_results.progression.missionsCompleteCounter"
    : "battle_results.progression.completedPointsFrom." + (e ? "withLabel" : "withoutLabel");
}
function Hu({ current: e, total: t, withLabel: a, withoutLimit: r, className: n, classNames: s }) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, ju.jsx)(Ru, {
    path: Lu({ withLabel: a, withoutLimit: r }),
    className: se(Du.base, n),
    params: {
      completed: Uu.formatNumber("integral", e),
      total: Uu.formatNumber("integral", t),
      totalClass: se(Du.total, s?.total),
      labelClass: a && se(Du.label, s?.label),
    },
  });
}
function zu({
  current: e,
  total: t,
  withLabel: a,
  className: r,
  classNames: n,
  transitionCurrent: s,
  transitionTotal: o,
}) {
  const i = Er(),
    l = (0, Bu.useRef)({ transitionCurrent: s, transitionTotal: o });
  return (
    (0, Bu.useEffect)(() => {
      l.current = { transitionCurrent: s, transitionTotal: o };
    }, [s, o]),
    /* @__PURE__ */ /* @__PURE__ */ (0, ju.jsx)(Ru, {
      path: "battle_results.progression.completedPointsFrom." + (a ? "withLabel" : "withoutLabel"),
      className: se(Du.base, r),
      params: {
        completed: /* @__PURE__ */ /* @__PURE__ */ (0, ju.jsx)(Ou, {
          className: n?.currentTransitionWrapper,
          value: Uu.formatNumber("integral", e),
          transition: {
            ...s,
            enter: {
              ...s.enter,
              onRest: (...e) => {
                (!0 !== l.current.transitionCurrent.immediate &&
                  i.play("numbersShown", { target: "mission-progress:progress-stats" }),
                  "function" == typeof l?.current.transitionCurrent?.onRest &&
                    l.current.transitionCurrent.onRest(...e));
              },
            },
          },
          children: jt,
        }),
        total: /* @__PURE__ */ /* @__PURE__ */ (0, ju.jsx)(Ou, {
          className: n?.totalTransitionWrapper,
          value: Uu.formatNumber("integral", t),
          transition: {
            ...o,
            enter: {
              ...o?.enter,
              onRest: (...e) => {
                (!0 !== l.current.transitionTotal?.immediate &&
                  i.play("numbersShown", { target: "mission-progress:progress-stats" }),
                  "function" == typeof l?.current.transitionTotal?.onRest &&
                    l.current.transitionTotal.onRest(...e));
              },
            },
          },
          children: jt,
        }),
        totalClass: se(Du.total, n?.total),
        labelClass: a && se(Du.label, n?.label),
        dividerClass: Du.divider,
      },
    })
  );
}
var Qu,
  Vu,
  qu = l(() => {
    (ae(),
      (Bu = /* @__PURE__ */ c(nr())),
      Su(),
      Dr(),
      Za(),
      Fu(),
      $u(),
      (ju = or()),
      (Uu = t.resolve("intl")));
  }),
  Gu = l(() => {
    Qu = {
      content: "RandomCard_content_3a39201a",
      card: "RandomCard_card_719fb411",
      card__disabled: "RandomCard_card__disabled_165d868b",
      cardHeader: "RandomCard_cardHeader_dbd28ae0",
      cardHeaderBackground: "RandomCard_cardHeaderBackground_920052a8",
      cardHeaderBorder: "RandomCard_cardHeaderBorder_363f2a21",
      head: "RandomCard_head_5a6da112",
      tail: "RandomCard_tail_25d8e2a1",
      titleContainer: "RandomCard_titleContainer_25d8e2a1",
      action: "RandomCard_action_78f61cab",
      divider: "RandomCard_divider_edff3732",
      fadeIn: "RandomCard_fadeIn_6792506",
      fadeInThreeQuarters: "RandomCard_fadeInThreeQuarters_6792506",
      fadeInHalf: "RandomCard_fadeInHalf_6792506",
      fadeOut: "RandomCard_fadeOut_6792506",
      fadeInWithScale: "RandomCard_fadeInWithScale_6792506",
      slideUp: "RandomCard_slideUp_6792506",
      scale: "RandomCard_scale_6792506",
      raysAppearance: "RandomCard_raysAppearance_6792506",
      rotate: "RandomCard_rotate_6792506",
      "reverse-rotate": "RandomCard_reverse-rotate_6792506",
      glowAppearance: "RandomCard_glowAppearance_6792506",
      highlightAppearance: "RandomCard_highlightAppearance_6792506",
      blink: "RandomCard_blink_6792506",
      slideUpIn: "RandomCard_slideUpIn_6792506",
    };
  });
function Wu({
  title: e,
  titleImageProps: t,
  disabled: a,
  actionTooltipParams: r,
  onHeaderClick: n,
  onButtonAction: s,
  children: o,
  progressionCountProps: i,
  className: l,
  classNames: d,
  ...c
}) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, Vu.jsxs)(yc, {
    className: se(Qu.card, a && Qu.card__disabled, l),
    ...c,
    children: [
      /* @__PURE__ */
      /* @__PURE__ */ (0, Vu.jsxs)(yc.Header, {
        onClick: n,
        className: se(Qu.cardHeader, d?.header?.base),
        classNames: {
          ...d?.header,
          background: se(Qu.cardHeaderBackground, d?.header?.background),
          border: se(Qu.cardHeaderBorder, d?.header?.border),
        },
        children: [
          /* @__PURE__ */ /* @__PURE__ */ (0, Vu.jsxs)("div", {
            className: se(Qu.head, d?.head),
            children: [
              /* @__PURE__ */ /* @__PURE__ */ (0, Vu.jsxs)("div", {
                className: Qu.titleContainer,
                children: [
                  void 0 !== t && /* @__PURE__ */ /* @__PURE__ */ (0, Vu.jsx)(ur, { ...t }),
                  /* @__PURE__ */ /* @__PURE__ */ (0, Vu.jsx)(yc.Title, {
                    className: se(Qu.title, d?.title),
                    children: /* @__PURE__ */ /* @__PURE__ */ (0, Vu.jsx)(ed, { text: e }),
                  }),
                ],
              }),
              void 0 !== s &&
                /* @__PURE__ */ /* @__PURE__ */ (0, Vu.jsx)(yc.Action, {
                  onClick: (e) => {
                    (e.stopPropagation(), s(e));
                  },
                  className: se(Qu.action, d?.action),
                  tooltipParams: r,
                }),
            ],
          }),
          /* @__PURE__ */ /* @__PURE__ */ (0, Vu.jsx)("div", {
            className: se(Qu.tail, d?.tail),
            children: void 0 !== i && /* @__PURE__ */ /* @__PURE__ */ (0, Vu.jsx)(Hu, { ...i }),
          }),
        ],
      }),
      void 0 !== o &&
        /* @__PURE__ */ /* @__PURE__ */ (0, Vu.jsx)(yc.Content, {
          className: se(Qu.content, d?.content),
          children: o,
        }),
      /* @__PURE__ */
      /* @__PURE__ */ (0, Vu.jsx)("div", { className: Qu.divider }),
    ],
  });
}
var Yu,
  Xu = l(() => {
    (hr(), vd(), Za(), Qc(), qu(), Gu(), (Vu = or()));
  });
function Zu(e) {
  return (
    !(null != e && !["string", "number", "boolean"].includes(typeof e)) ||
    (!(0, Yu.isValidElement)(e) && !!Array.isArray(e) && e.every(Zu))
  );
}
var Ku,
  Ju,
  ep,
  tp,
  ap = l(() => {
    Yu = /* @__PURE__ */ c(nr(), 1);
  }),
  rp = l(() => {
    Ku = {
      base: "MultilineOverflow_ec9f8e47",
      content: "MultilineOverflow_content_b539970d",
      fadeIn: "MultilineOverflow_fadeIn_f602d646",
      fadeInThreeQuarters: "MultilineOverflow_fadeInThreeQuarters_f602d646",
      fadeInHalf: "MultilineOverflow_fadeInHalf_f602d646",
      fadeOut: "MultilineOverflow_fadeOut_f602d646",
      fadeInWithScale: "MultilineOverflow_fadeInWithScale_f602d646",
      slideUp: "MultilineOverflow_slideUp_f602d646",
      scale: "MultilineOverflow_scale_f602d646",
      raysAppearance: "MultilineOverflow_raysAppearance_f602d646",
      rotate: "MultilineOverflow_rotate_f602d646",
      "reverse-rotate": "MultilineOverflow_reverse-rotate_f602d646",
      glowAppearance: "MultilineOverflow_glowAppearance_f602d646",
      highlightAppearance: "MultilineOverflow_highlightAppearance_f602d646",
      blink: "MultilineOverflow_blink_f602d646",
      slideUpIn: "MultilineOverflow_slideUpIn_f602d646",
    };
  });
function np(e) {
  return e instanceof HTMLElement
    ? e.cloneNode(!0)
    : e.nodeType === Node.TEXT_NODE
      ? document.createTextNode(e.nodeValue ?? "")
      : void 0;
}
var sp,
  op,
  ip,
  lp,
  dp,
  cp = l(() => {
    (ae(),
      (Ju = /* @__PURE__ */ c(nr(), 1)),
      Za(),
      Br(),
      md(),
      Su(),
      ap(),
      rp(),
      (ep = or()),
      (tp = (0, Ju.forwardRef)(function (
        {
          text: e,
          brackets: a,
          params: r,
          formatters: n,
          upgradeLegacy: s,
          split: o = !0,
          onMouseEnter: i,
          onMouseLeave: l,
          onClick: d,
          tooltipDisabled: c = !1,
          tooltip: u,
          className: p,
          classNames: f,
          style: _,
          styleBase: h,
          styleText: m,
          ...g
        },
        b,
      ) {
        const v = (0, Ju.useRef)(null),
          w = (0, Ju.useRef)(null),
          [y, x] = (0, Ju.useState)(!1);
        (0, Ju.useEffect)(() => {
          if (0 === e.length) return;
          const t = v.current,
            a = w.current;
          if (!t || !a) return;
          const r = document.createElement("div");
          function n() {
            if (!t || !a) return;
            const e = t.children[0];
            if (!e) return console.warn("MultilineOverflow can't get first child to handle it", t);
            (r.remove(),
              (r.className = se(Ku.content, t.children[0].className)),
              (r.innerHTML = ""),
              e instanceof HTMLElement && (r.style.cssText = e.style.cssText));
            const n = e.childNodes.length - 1;
            let s = n;
            for (; s >= 0; s--) {
              const a = e.childNodes[s];
              if (a instanceof HTMLElement && !(a.offsetTop + a.offsetHeight > t.clientHeight))
                break;
            }
            if (s === n) x(!1);
            else {
              x(!0);
              const n = (function (e, t) {
                return { x: t.x - e.x, y: t.y - e.y };
              })(t.getBoundingClientRect(), e.getBoundingClientRect());
              for (
                r.style.visibility = "", r.style.left = `${n.x}px`, r.style.top = `${n.y}px`;
                s >= 0;
                s--
              ) {
                const t = e.childNodes[s];
                if (
                  t instanceof HTMLElement &&
                  !(t.offsetLeft + t.offsetWidth + a.offsetWidth > e.clientWidth)
                )
                  break;
              }
              for (let t = 0; t <= s; t++) {
                const a = e.childNodes[t];
                if (!(a instanceof HTMLElement)) continue;
                const n = np(a);
                n ? r.appendChild(n) : console.warn("Unexpected type of target node", a);
              }
              const o = a.cloneNode(!0);
              (o.removeAttribute("style"), r.appendChild(o), t.appendChild(r));
            }
          }
          const s = new ResizeObserver(n);
          return (
            s.observe(t),
            new $t()
              .add(Ht(window, "resize", n))
              .add(s.disconnect.bind(s))
              .add(r.remove.bind(r)).dispose
          );
        }, [b, e]);
        const I = (function (e) {
            return !e || Object.values(e).every(Zu);
          })(r),
          R = (function (e, a, r) {
            return Yl({
              ...r,
              disabled: "string" != typeof e || r?.disabled,
              contentId: t.resolve("aliases").read((e) => e.common.tooltip.Param("resId")),
              args: (0, Ml.useMemo)(
                () => ({ type: e, params: JSON.stringify(a), resId: a.resId }),
                [a, e],
              ),
            });
          })(
            "format_text",
            (0, Ju.useMemo)(
              () => ({
                text: e,
                params: I ? r : void 0,
                split: o,
                upgradeLegacy: s,
                brackets: a,
                resId: t.resolve("views").read((e) => e.mono.tooltips.tooltips("resId")),
              }),
              [e, a, o, s, r, I],
            ),
          ),
          A = u ?? R;
        if (
          ((0, Ju.useEffect)(() => {
            c || y || A.onMouseLeave();
          }, [y, A, u, c, I]),
          0 === e.length)
        )
          return null; /* @__PURE__ */ /* @__PURE__ */
        return (0, ep.jsxs)("div", {
          ...g,
          onMouseEnter: function (e) {
            (i?.(e), y && !c && A.onMouseEnter(e));
          },
          onClick: function (e) {
            (d?.(e), c || A.onClick());
          },
          onMouseLeave: function (e) {
            (l?.(e), c || A.onMouseLeave());
          },
          ref: Pr([b, v]),
          className: se(Ku.base, p, f?.base),
          style: { ..._, ...h },
          children: [
            /* @__PURE__ */ /* @__PURE__ */ (0, ep.jsx)(xu, {
              text: e,
              brackets: a,
              params: r,
              upgradeLegacy: s,
              split: o,
              formatters: n,
              className: f?.text,
              style: { ...m, visibility: y ? "hidden" : void 0 },
            }),
            /* @__PURE__ */ /* @__PURE__ */ (0, ep.jsx)("div", {
              ref: w,
              style: { visibility: "hidden", position: "absolute" },
              children: "...",
            }),
          ],
        });
      })));
  });
function up({
  baseValue: e,
  newValue: t,
  animationType: a = op.simple,
  deltaVisible: r = !1,
  preViewDeltaVisible: n = !1,
  animationConfig: s,
}) {
  return {
    from: { width: e },
    to: { width: t },
    config: s ?? {
      duration: (a === op.simple && r) || (!r && n) ? 0 : 600,
      easing: bs.easeInOutCubic,
    },
  };
}
var pp,
  fp,
  _p = l(() => {
    (Al(),
      (sp = { duration: 600, easing: bs.easeInOutCubic }),
      (op = { simple: "simple", grow: "grow", growFreeze: "growFreeze" }),
      (ip = { medium: "medium", large: "large" }),
      (lp = { disabled: "disabled", doneInactive: "doneInactive", doneStatic: "doneStatic" }),
      (dp = { growing: "growing", shrinking: "shrinking", done: "done" }));
  });
function hp() {
  const e = (0, pp.useContext)(fp);
  if (!e) throw new Error("ProgressBar must be used within a ProgressBar");
  return e;
}
var mp,
  gp = l(() => {
    ((pp = /* @__PURE__ */ c(nr())), (fp = (0, pp.createContext)(void 0)));
  });
function bp(e) {
  const { activeComponents: t } = hp();
  (0, mp.useEffect)(
    () => (
      t.add(e),
      () => {
        t.delete(e);
      }
    ),
    [t, e],
  );
}
var vp,
  wp,
  yp,
  xp,
  Ip = l(() => {
    ((mp = /* @__PURE__ */ c(nr())), gp());
  }),
  Rp = l(() => {
    vp = {
      base: "BackgroundPattern_8df99ec8",
      backgroundPattern: "BackgroundPattern_backgroundPattern_d9136c40",
      backgroundPattern__medium: "BackgroundPattern_backgroundPattern__medium_84d64a88",
      backgroundPattern__large: "BackgroundPattern_backgroundPattern__large_3e5537fc",
      fadeIn: "BackgroundPattern_fadeIn_9cb0a5ae",
      fadeInThreeQuarters: "BackgroundPattern_fadeInThreeQuarters_9cb0a5ae",
      fadeInHalf: "BackgroundPattern_fadeInHalf_9cb0a5ae",
      fadeOut: "BackgroundPattern_fadeOut_9cb0a5ae",
      fadeInWithScale: "BackgroundPattern_fadeInWithScale_9cb0a5ae",
      slideUp: "BackgroundPattern_slideUp_9cb0a5ae",
      scale: "BackgroundPattern_scale_9cb0a5ae",
      raysAppearance: "BackgroundPattern_raysAppearance_9cb0a5ae",
      rotate: "BackgroundPattern_rotate_9cb0a5ae",
      "reverse-rotate": "BackgroundPattern_reverse-rotate_9cb0a5ae",
      glowAppearance: "BackgroundPattern_glowAppearance_9cb0a5ae",
      highlightAppearance: "BackgroundPattern_highlightAppearance_9cb0a5ae",
      blink: "BackgroundPattern_blink_9cb0a5ae",
      slideUpIn: "BackgroundPattern_slideUpIn_9cb0a5ae",
    };
  });
var Ap = l(() => {
  ((wp = /* @__PURE__ */ c(nr())),
    hr(),
    Za(),
    _p(),
    gp(),
    Ip(),
    Rp(),
    (yp = or()),
    (xp = (0, wp.memo)(function ({ className: e, backgroundPattern: t }) {
      const a = hp();
      return (
        bp("backgroundPattern"),
        /* @__PURE__ */ /* @__PURE__ */ (0, yp.jsx)("div", {
          className: vp.base,
          children: /* @__PURE__ */ /* @__PURE__ */ (0, yp.jsx)(ur, {
            className: se(
              e,
              vp.backgroundPattern,
              0 === a.percentage
                ? vp.backgroundPattern__noProgress
                : vp[`backgroundPattern__${a.size}`],
            ),
            repeat: "repeat",
            position: "left top",
            path:
              t ??
              ((r = a.size),
              (n = a.status),
              n === lp.disabled
                ? `ui.progressbar.bg_pattern_base_disabled_${r}`
                : `ui.progressbar.bg_pattern_base_${r}`),
          }),
        })
      );
      var r, n;
    })));
});
function Tp(e, t) {
  const a = hp(),
    r = Er();
  return Hr((n) => {
    if (n)
      switch (a.animationType) {
        case "simple":
          a.progressCompleted
            ? r.play("increaseDeltaMax", { target: t })
            : r.play("progressSimple", { target: t });
          break;
        case "grow":
          !(function (n) {
            if ("growing" === n) return r.play("progressSimple", { target: t });
            if ("shrinking" === n) {
              if (a.progressCompleted) return r.play("increaseDeltaMax", { target: t });
              if (e > 0) return r.play("increaseDelta", { target: t });
              if (e < 0) r.play("decreaseDelta", { target: t });
            }
          })(n);
          break;
        case "growFreeze":
          !(function (a) {
            e > 0 && "shrinking" === a
              ? r.play("increaseDeltaMax", { target: t })
              : r.play("progressSimple", { target: t });
          })(n);
          break;
        default:
          r.play("progressSimple", { target: t });
      }
  });
}
var Ep,
  Cp = l(() => {
    (kc(), Dr(), gp());
  });
function Pp(e = 0) {
  const t = hp(),
    a = t.soundTarget ?? Ep,
    r = Er(),
    n = Tp(e, a),
    s = Hr(() => {
      t.status !== lp.doneInactive && t.progressCompleted
        ? r.play("increaseDeltaMax", { target: a })
        : r.play("progressSimple", { target: a });
    });
  return Hr(({ step: e } = {}) => {
    if (!t.silent)
      return t.activeComponents.has("delta") ? n(e) : t.activeComponents.has("fill") ? s() : void 0;
  });
}
var kp,
  Sp,
  Mp,
  Np,
  Op,
  Dp,
  Bp,
  jp,
  Up,
  Fp,
  $p,
  Lp,
  Hp,
  zp,
  Qp,
  Vp,
  qp,
  Gp,
  Wp,
  Yp = l(() => {
    (kc(), Dr(), _p(), Cp(), gp(), (Ep = "progress-bar"));
  }),
  Xp = l(() => {
    kp = {
      delta: "Delta_eb295acb",
      delta__increase: "Delta_delta__increase_e6e76b0b",
      outside: "Delta_outside_b28c01e5",
      outside__increase: "Delta_outside__increase_91391b24",
      inside: "Delta_inside_b1b3a5c5",
      inside__increase: "Delta_inside__increase_fcd871c4",
      fadeIn: "Delta_fadeIn_468d0ae6",
      fadeInThreeQuarters: "Delta_fadeInThreeQuarters_468d0ae6",
      fadeInHalf: "Delta_fadeInHalf_468d0ae6",
      fadeOut: "Delta_fadeOut_468d0ae6",
      fadeInWithScale: "Delta_fadeInWithScale_468d0ae6",
      slideUp: "Delta_slideUp_468d0ae6",
      scale: "Delta_scale_468d0ae6",
      raysAppearance: "Delta_raysAppearance_468d0ae6",
      rotate: "Delta_rotate_468d0ae6",
      "reverse-rotate": "Delta_reverse-rotate_468d0ae6",
      glowAppearance: "Delta_glowAppearance_468d0ae6",
      highlightAppearance: "Delta_highlightAppearance_468d0ae6",
      blink: "Delta_blink_468d0ae6",
      slideUpIn: "Delta_slideUpIn_468d0ae6",
    };
  }),
  Zp = l(() => {
    (Al(),
      (Sp = /* @__PURE__ */ c(nr())),
      kc(),
      Za(),
      _p(),
      gp(),
      Ip(),
      Yp(),
      Xp(),
      (Mp = or()),
      (Np = (0, Sp.memo)(function ({
        from: e,
        growAnimationConfig: t,
        shrinkAnimationConfig: a,
        classNames: r,
        className: n,
        steps: s,
        onState: o,
        ref: i,
        ...l
      }) {
        const d = (0, Sp.useRef)(null),
          c = hp(),
          [u, p] = Ji(() => ({ width: 0 })),
          [f, _] = Ji(() => ({ width: 0 })),
          [h, m] = Ji(() => ({ left: 0, width: 0 })),
          [g, ...b] = s,
          [v, w] = (0, Sp.useState)(b),
          [y, x] = (0, Sp.useState)(g ?? "done"),
          I = (c.value - e) / c.maxValue,
          R = Pp(I);
        (bp("delta"),
          (0, Sp.useEffect)(() => {
            if (0 === I) return;
            const [e, ...t] = s;
            (x(e ?? "done"), w(t));
          }, [p, _, s, I]));
        const A = Hr(o ?? Bt);
        (0, Sp.useEffect)(() => A(y), [y, A]);
        const T = Hr(() => {
          const [e, ...t] = v;
          void 0 !== e ? (x(e), w(t)) : x("done");
        });
        return (
          (0, Sp.useEffect)(() => {
            const e = d.current;
            if (!e || 0 === I)
              return (_.set({ width: 0 }), p.set({ width: 0 }), x("done"), void w([]));
            const r = 100 * Math.max(0, c.percentage - Math.max(0, I)),
              n = 100 * Math.abs(I);
            return (
              e.classList.toggle(kp.delta__increase, I > 0),
              "growing" === y
                ? (m.set({ left: r, width: n }),
                  _.set({ width: 100 }),
                  void p.start({
                    from: { width: 0 },
                    to: { width: 100 },
                    config: t ?? sp,
                    onRest: T,
                    onStart: () => R({ step: y }),
                  }))
                : "shrinking" === y
                  ? (m.set({ left: r, width: n }),
                    p.set({ width: 100 }),
                    void _.start({
                      from: { width: 100 },
                      to: { width: 0 },
                      config: a ?? sp,
                      onRest: T,
                      onStart: () => R({ step: y }),
                    }))
                  : void 0
            );
          }, [m, c.percentage, I, t, p, T, _, R, a, y]),
          /* @__PURE__ */ /* @__PURE__ */ (0, Mp.jsxs)(bl.div, {
            ...l,
            ref: Pr([i ?? null, d]),
            className: se(n, kp.delta),
            style: { left: h.left.to((e) => `${e}%`), width: h.width.to((e) => `${e}%`) },
            children: [
              /* @__PURE__ */ /* @__PURE__ */ (0, Mp.jsxs)(bl.div, {
                ...l,
                style: { width: f.width.to((e) => `${e}%`) },
                className: se(r?.outside, kp.outside, I > 0 && kp.outside__increase),
                children: [
                  /* @__PURE__ */ /* @__PURE__ */ (0, Mp.jsx)(bl.div, {
                    style: { width: u.width.to((e) => `${e}%`) },
                    className: se(r?.inside, kp.inside, I > 0 && kp.inside__increase),
                  }),
                  l.children,
                ],
              }),
              l.children,
            ],
          })
        );
      })));
  }),
  Kp = l(() => {
    Op = {
      base: "Fill_d056f825",
      filled: "Fill_filled_c16bdce3",
      done: "Fill_done_4d97d579",
      complete: "Fill_complete_2cd6c62b",
      filled__hidden: "Fill_filled__hidden_4e5b5ebf",
      filled__disabled: "Fill_filled__disabled_6436ea6a",
      done__hidden: "Fill_done__hidden_4a8ded52",
      done__visible: "Fill_done__visible_91e1c2da",
      fadeInOut: "Fill_fadeInOut_43ad874e",
      done__doneStatic: "Fill_done__doneStatic_6c7a7d30",
      complete__visible: "Fill_complete__visible_3f743fe8",
      edge: "Fill_edge_f22fc9a7",
      edge__visible: "Fill_edge__visible_3f743fe8",
      edge__disabled: "Fill_edge__disabled_8e78bf83",
      edge__noProgress: "Fill_edge__noProgress_387f6e75",
      fadeIn: "Fill_fadeIn_43ad874e",
      fadeInThreeQuarters: "Fill_fadeInThreeQuarters_43ad874e",
      fadeInHalf: "Fill_fadeInHalf_43ad874e",
      fadeOut: "Fill_fadeOut_43ad874e",
      fadeInWithScale: "Fill_fadeInWithScale_43ad874e",
      slideUp: "Fill_slideUp_43ad874e",
      scale: "Fill_scale_43ad874e",
      raysAppearance: "Fill_raysAppearance_43ad874e",
      rotate: "Fill_rotate_43ad874e",
      "reverse-rotate": "Fill_reverse-rotate_43ad874e",
      glowAppearance: "Fill_glowAppearance_43ad874e",
      highlightAppearance: "Fill_highlightAppearance_43ad874e",
      blink: "Fill_blink_43ad874e",
      slideUpIn: "Fill_slideUpIn_43ad874e",
    };
  }),
  Jp = l(() => {
    (Al(),
      (Dp = /* @__PURE__ */ c(nr())),
      kc(),
      hr(),
      Za(),
      _p(),
      gp(),
      Kp(),
      (Bp = or()),
      (jp = bl(ur)),
      (Up = (0, Dp.memo)(function ({ animationConfig: e, classNames: t }) {
        const a = hp(),
          { activeComponents: r } = hp(),
          n = 100 * a.percentage,
          s = 100 * (a.previous?.percentage ?? 0),
          o = void 0 === a.previous ? n : s,
          i = a.status === lp.doneStatic,
          l = Sl(),
          [d, c] = Ji(() => ({ width: o }));
        return (
          (0, Dp.useEffect)(() => {
            l.run(() =>
              c.start(
                up({
                  baseValue: o,
                  newValue: n,
                  animationType: a.animationType,
                  deltaVisible: r.has("delta"),
                  preViewDeltaVisible: r.has("previewDelta"),
                  animationConfig: e,
                }),
              ),
            );
          }, [n, c, o, a.animationType, e, r, l]),
          /* @__PURE__ */ /* @__PURE__ */ (0, Bp.jsxs)(Bp.Fragment, {
            children: [
              /* @__PURE__ */ /* @__PURE__ */ (0, Bp.jsx)(jp, {
                path: `ui.progressbar.bg_pattern_base_done_${a.size}`,
                className: se(
                  t?.done,
                  Op.done,
                  !a.progressCompleted && Op.done__hidden,
                  a.progressCompleted && (i ? Op.done__doneStatic : Op.done__visible),
                ),
                repeat: "repeat",
                position: "left top",
                style: { width: d.width.to((e) => `${e}%`) },
              }),
              !i &&
                /* @__PURE__ */ /* @__PURE__ */ (0, Bp.jsx)(jp, {
                  path: `ui.progressbar.bg_pattern_base_done_complete_${a.size}`,
                  className: se(
                    t?.doneComplete,
                    Op.complete,
                    a.progressCompleted && Op.complete__visible,
                  ),
                  repeat: "repeat",
                  position: "left top",
                  style: { width: d.width.to((e) => `${e}%`) },
                }),
            ],
          })
        );
      })));
  }),
  ef = l(() => {
    (Al(),
      (Fp = /* @__PURE__ */ c(nr())),
      kc(),
      hr(),
      Za(),
      _p(),
      gp(),
      Kp(),
      ($p = or()),
      (Lp = bl(ur)),
      (Hp = (0, Fp.memo)(function ({ filledPattern: e, animationConfig: t, className: a }) {
        const r = hp(),
          { activeComponents: n } = hp(),
          s = Sl(),
          o = 100 * r.percentage,
          i = 100 * (r.previous?.percentage ?? 0),
          l = void 0 === r.previous ? o : i,
          [d, c] = Ji(() => ({ width: l }));
        return (
          (0, Fp.useEffect)(() => {
            s.run(() =>
              c.start(
                up({
                  baseValue: l,
                  newValue: o,
                  animationType: r.animationType,
                  deltaVisible: n.has("delta"),
                  preViewDeltaVisible: n.has("previewDelta"),
                  animationConfig: t,
                }),
              ),
            );
          }, [c, l, r.animationType, n, o, t, s]),
          /* @__PURE__ */ /* @__PURE__ */ (0, $p.jsx)(Lp, {
            path: e || `ui.progressbar.bg_pattern_base_filled_${r.size}`,
            className: se(
              a,
              Op.filled,
              r.status && Op[`filled__${r.status}`],
              r.progressCompleted && Op.filled__hidden,
            ),
            repeat: "repeat",
            position: "left top",
            style: { width: d.width.to((e) => `${e}%`) },
          })
        );
      })));
  }),
  tf = l(() => {
    (Al(),
      (zp = /* @__PURE__ */ c(nr())),
      kc(),
      Za(),
      _p(),
      gp(),
      Ip(),
      Yp(),
      Jp(),
      ef(),
      Kp(),
      (Qp = or()),
      (Vp = (0, zp.memo)(function ({
        filledPattern: e,
        classNames: t,
        className: a,
        animationConfig: r,
        ...n
      }) {
        const s = hp(),
          o = Pp(),
          i = Sl(),
          { activeComponents: l } = hp(),
          d = 100 * s.percentage,
          c = 100 * (s.previous?.percentage ?? 0),
          u = void 0 === s.previous ? d : c;
        (bp("fill"),
          (0, zp.useEffect)(() => {
            "growFreeze" === s.animationType &&
              s.progressCompleted &&
              !s.activeComponents.has("delta") &&
              o();
          }, [s.activeComponents, s.animationType, s.progressCompleted, o]));
        const [p, f] = Ji(() => ({ width: u }));
        return (
          (0, zp.useEffect)(() => {
            i.run(() =>
              f.start({
                ...up({
                  baseValue: u,
                  newValue: d,
                  animationType: s.animationType,
                  deltaVisible: l.has("delta"),
                  preViewDeltaVisible: l.has("previewDelta"),
                  animationConfig: r,
                }),
                onStart: () => o(),
              }),
            );
          }, [r, f, u, s.animationType, l, d, o, i]),
          /* @__PURE__ */ /* @__PURE__ */ (0, Qp.jsxs)("div", {
            className: se(Op.base, a),
            children: [
              /* @__PURE__ */
              /* @__PURE__ */ (0, Qp.jsx)(bl.div, {
                className: t?.fill,
                style: { width: p.width.to((e) => `${e}%`) },
              }),
              n.children ??
                /* @__PURE__ */ /* @__PURE__ */ (0, Qp.jsxs)(Qp.Fragment, {
                  children: [
                    /* @__PURE__ */ /* @__PURE__ */ (0, Qp.jsx)(Hp, {
                      filledPattern: e,
                      className: t?.filledPattern,
                      animationConfig: r,
                    }),
                    /* @__PURE__ */ /* @__PURE__ */ (0, Qp.jsx)(Up, {
                      classNames: t,
                      animationConfig: r,
                    }),
                  ],
                }),
              /* @__PURE__ */
              /* @__PURE__ */ (0, Qp.jsx)(bl.div, {
                className: se(
                  t?.edge,
                  Op.edge,
                  0 === s.percentage && Op.edge__noProgress,
                  !l.has("previewDelta") && !s.progressCompleted && Op.edge__visible,
                  s.status && Op[`edge__${s.status}`],
                ),
                style: { left: p.width.to((e) => `${e}%`) },
              }),
            ],
          })
        );
      })),
      (Vp.Filled = Hp),
      (Vp.Done = Up));
  }),
  af = l(() => {
    qp = { above: "above", below: "below" };
  }),
  rf = l(() => {
    Gp = {
      base: "Indicators_f2e99d31",
      step: "Indicators_step_a78300f3",
      step__above: "Indicators_step__above_a95c746e",
      indicator: "Indicators_indicator_8484a8c7",
      label: "Indicators_label_f8c7ff1e",
      fadeIn: "Indicators_fadeIn_4533c96b",
      fadeInThreeQuarters: "Indicators_fadeInThreeQuarters_4533c96b",
      fadeInHalf: "Indicators_fadeInHalf_4533c96b",
      fadeOut: "Indicators_fadeOut_4533c96b",
      fadeInWithScale: "Indicators_fadeInWithScale_4533c96b",
      slideUp: "Indicators_slideUp_4533c96b",
      scale: "Indicators_scale_4533c96b",
      raysAppearance: "Indicators_raysAppearance_4533c96b",
      rotate: "Indicators_rotate_4533c96b",
      "reverse-rotate": "Indicators_reverse-rotate_4533c96b",
      glowAppearance: "Indicators_glowAppearance_4533c96b",
      highlightAppearance: "Indicators_highlightAppearance_4533c96b",
      blink: "Indicators_blink_4533c96b",
      slideUpIn: "Indicators_slideUpIn_4533c96b",
    };
  });
function nf({ position: e, value: t, children: a, className: r, classNames: n }) {
  const s = hp(); /* @__PURE__ */ /* @__PURE__ */
  return (0, Wp.jsxs)("div", {
    className: se(Gp.step, Gp[`step__${e}`], r),
    style: { left: (t / s.maxValue) * 100 + "%" },
    children: [
      e === qp.below &&
        /* @__PURE__ */ /* @__PURE__ */ (0, Wp.jsx)("div", {
          className: se(Gp.indicator, n?.indicator),
        }),
      void 0 !== a &&
        /* @__PURE__ */ /* @__PURE__ */ (0, Wp.jsx)("div", {
          className: se(Gp.label, n?.label),
          children: a,
        }),
      e === qp.above &&
        /* @__PURE__ */ /* @__PURE__ */ (0, Wp.jsx)("div", {
          className: se(Gp.indicator, n?.indicator),
        }),
    ],
  });
}
var sf,
  of,
  lf,
  df,
  cf,
  uf = l(() => {
    (Za(), gp(), af(), rf(), (Wp = or()));
  }),
  pf = l(() => {
    (Bd(),
      Za(),
      gp(),
      Ip(),
      af(),
      uf(),
      rf(),
      (sf = or()),
      (of = yd("Indicators", Gp.base)),
      (lf = function (e) {
        const t = hp();
        return (
          bp("stepIndicators"),
          /* @__PURE__ */ /* @__PURE__ */ (0, sf.jsx)(of, {
            children: ya(e.count, (a) => {
              const r = (a / (e.count - 1)) * 100,
                n = t.value >= r && 0 !== t.value; /* @__PURE__ */ /* @__PURE__ */
              return (0, sf.jsx)(
                nf,
                {
                  position: e.position,
                  value: r,
                  className: se(e.classNames?.step, n && e.classNames?.completed),
                  classNames: e.classNames?.stepClassNames,
                  children: e.children ? e.children(a, r, n) : void 0,
                },
                a,
              );
            }),
          })
        );
      }),
      (lf.Step = nf),
      (lf.positions = qp));
  }),
  ff = l(() => {
    df = {
      base: "PreviewDelta_86b01c3e",
      negative: "PreviewDelta_negative_1c375892",
      positive: "PreviewDelta_positive_be83fc48",
      negative__visible: "PreviewDelta_negative__visible_19dda1c5",
      positive__visible: "PreviewDelta_positive__visible_19dda1c5",
      fadeIn: "PreviewDelta_fadeIn_d0b73f34",
      fadeInThreeQuarters: "PreviewDelta_fadeInThreeQuarters_d0b73f34",
      fadeInHalf: "PreviewDelta_fadeInHalf_d0b73f34",
      fadeOut: "PreviewDelta_fadeOut_d0b73f34",
      fadeInWithScale: "PreviewDelta_fadeInWithScale_d0b73f34",
      slideUp: "PreviewDelta_slideUp_d0b73f34",
      scale: "PreviewDelta_scale_d0b73f34",
      raysAppearance: "PreviewDelta_raysAppearance_d0b73f34",
      rotate: "PreviewDelta_rotate_d0b73f34",
      "reverse-rotate": "PreviewDelta_reverse-rotate_d0b73f34",
      glowAppearance: "PreviewDelta_glowAppearance_d0b73f34",
      highlightAppearance: "PreviewDelta_highlightAppearance_d0b73f34",
      blink: "PreviewDelta_blink_d0b73f34",
      slideUpIn: "PreviewDelta_slideUpIn_d0b73f34",
    };
  });
function _f({ value: e, classNames: t, ref: a, ...r }) {
  const n = hp();
  bp("previewDelta");
  const s = e - n.value,
    o = s < 0 ? "negative" : s > 0 ? "positive" : "neutral";
  if ("neutral" === o) return null;
  const i = Math.abs(s) / n.maxValue,
    l = s < 0 ? i : 0,
    d = 100 * (n.percentage - l),
    c = 100 * i; /* @__PURE__ */ /* @__PURE__ */
  return (0, cf.jsxs)("div", {
    ...r,
    "data-name": "PreviewDelta",
    ref: a,
    className: se(df.base, r.className),
    children: [
      /* @__PURE__ */ /* @__PURE__ */ (0, cf.jsx)("div", {
        style: { left: `${d}%`, width: `${c}%`, ...r.style },
        className: se(t?.negative, df.negative, "negative" === o && df.negative__visible),
      }),
      /* @__PURE__ */ /* @__PURE__ */ (0, cf.jsx)("div", {
        style: { left: `${d}%`, width: `${c}%`, ...r.style },
        className: se(t?.positive, df.positive, "positive" === o && df.positive__visible),
      }),
    ],
  });
}
var hf,
  mf,
  gf = l(() => {
    (Za(), gp(), Ip(), ff(), (cf = or()));
  });
function bf(e) {
  const [t, a] = (0, hf.useState)(Math.min(e.value, e.maxValue)),
    [r, n] = (0, hf.useState)(e.maxValue),
    s = Sr(t),
    o = Sr(r),
    i = (0, hf.useRef)(/* @__PURE__ */ new Set()),
    l = Hr((t) => a(Math.min(t, e.maxValue))),
    d = Hr((e) => i.current.has(e));
  ((0, hf.useLayoutEffect)(() => {
    l(e.value);
  }, [e.value, l]),
    (0, hf.useLayoutEffect)(() => {
      n(e.maxValue);
    }, [e.maxValue]));
  const c = Hr((t) => e.onValueChange?.(t));
  (0, hf.useEffect)(() => {
    c(t);
  }, [c, t]);
  const u = Hr((t) => e.onMaxValueChange?.(t));
  (0, hf.useEffect)(() => {
    u(r);
  }, [u, r]);
  const p = (0, hf.useMemo)(() => {
    if (void 0 !== s && void 0 !== o) return { value: s, maxValue: o, percentage: s / o };
  }, [s, o]);
  va(r > 0, "ProgressBar: maxValue must be greater than 0");
  const f = (0, hf.useMemo)(() => {
      const a = t / r === 1 && e.status !== lp.doneInactive;
      return e.animationType === op.growFreeze ? a && e.maxValueAchieved : a;
    }, [r, e.animationType, e.maxValueAchieved, e.status, t]),
    _ = (0, hf.useMemo)(
      () => ({
        value: t,
        maxValue: r,
        setValue: l,
        setMaxValue: n,
        animationType: e.animationType ?? op.simple,
        size: e.size,
        status: e.status,
        previous: p,
        activeComponents: i.current,
        progressCompleted: f,
        hasComponent: d,
        soundTarget: e.soundTarget,
        silent: e.silent ?? !1,
        freezeUnlocked: e.maxValueAchieved ?? !1,
        percentage: t / r,
      }),
      [
        t,
        r,
        l,
        e.animationType,
        e.size,
        e.status,
        e.soundTarget,
        e.silent,
        e.maxValueAchieved,
        p,
        f,
        d,
      ],
    ); /* @__PURE__ */ /* @__PURE__ */
  return (0, mf.jsx)(fp.Provider, { value: _, children: e.children });
}
var vf,
  wf,
  yf,
  xf,
  If,
  Rf,
  Af,
  Tf,
  Ef,
  Cf,
  Pf,
  kf,
  Sf,
  Mf,
  Nf,
  Of,
  Df,
  Bf,
  jf,
  Uf,
  Ff,
  $f,
  Lf = l(() => {
    ((hf = /* @__PURE__ */ c(nr())), kc(), Za(), _p(), gp(), (mf = or()));
  }),
  Hf = l(() => {
    vf = {
      background: "ProgressBar_background_b4143753",
      base: "ProgressBar_27c2305c",
      base__medium: "ProgressBar_base__medium_97d40af9",
      base__large: "ProgressBar_base__large_56a06125",
      base__disabled: "ProgressBar_base__disabled_c8466b10",
      base__done: "ProgressBar_base__done_dcd0e31a",
      border: "ProgressBar_border_cc9e47f4",
      fadeIn: "ProgressBar_fadeIn_13ab2776",
      fadeInThreeQuarters: "ProgressBar_fadeInThreeQuarters_13ab2776",
      fadeInHalf: "ProgressBar_fadeInHalf_13ab2776",
      fadeOut: "ProgressBar_fadeOut_13ab2776",
      fadeInWithScale: "ProgressBar_fadeInWithScale_13ab2776",
      slideUp: "ProgressBar_slideUp_13ab2776",
      scale: "ProgressBar_scale_13ab2776",
      raysAppearance: "ProgressBar_raysAppearance_13ab2776",
      rotate: "ProgressBar_rotate_13ab2776",
      "reverse-rotate": "ProgressBar_reverse-rotate_13ab2776",
      glowAppearance: "ProgressBar_glowAppearance_13ab2776",
      highlightAppearance: "ProgressBar_highlightAppearance_13ab2776",
      blink: "ProgressBar_blink_13ab2776",
      slideUpIn: "ProgressBar_slideUpIn_13ab2776",
    };
  }),
  zf = l(() => {
    (Bd(),
      Za(),
      _p(),
      Ap(),
      Zp(),
      tf(),
      pf(),
      gf(),
      Lf(),
      Hf(),
      (wf = or()),
      (yf = yd("ProgressBar", vf.base, {
        variants: { size: { medium: vf.base__medium, large: vf.base__large } },
      })),
      (xf = function ({
        size: e = ip.medium,
        backgroundPattern: t,
        status: a,
        className: r,
        classNames: n,
        ...s
      }) {
        /* @__PURE__ */ /* @__PURE__ */
        return (0, wf.jsx)(bf, {
          size: e,
          status: a,
          ...s,
          children: /* @__PURE__ */ /* @__PURE__ */ (0, wf.jsxs)(yf, {
            size: e,
            className: se(r, s.value === s.maxValue && a !== lp.doneInactive && vf.base__done),
            children: [
              /* @__PURE__ */
              /* @__PURE__ */ (0, wf.jsx)("div", {
                className: se(vf.border, vf[`border__${e}`], n?.border),
              }),
              /* @__PURE__ */
              /* @__PURE__ */ (0, wf.jsx)("div", { className: se(vf.background, n?.background) }),
              /* @__PURE__ */
              /* @__PURE__ */ (0, wf.jsx)(xp, {
                backgroundPattern: t,
                className: n?.backgroundPattern,
              }),
              s.children,
            ],
          }),
        });
      }),
      (xf.Fill = Vp),
      (xf.Delta = Np),
      (xf.PreviewDelta = _f),
      (xf.NumberIndicators = lf),
      (xf.sizes = ip),
      (xf.statuses = lp),
      (xf.animations = op));
  }),
  Qf = l(() => {
    If = {
      wrapper: "ProgressBar_wrapper_a944db13",
      base: "ProgressBar_3bfd178a",
      fadeIn: "ProgressBar_fadeIn_13ab2776",
      fadeInThreeQuarters: "ProgressBar_fadeInThreeQuarters_13ab2776",
      fadeInHalf: "ProgressBar_fadeInHalf_13ab2776",
      fadeOut: "ProgressBar_fadeOut_13ab2776",
      fadeInWithScale: "ProgressBar_fadeInWithScale_13ab2776",
      slideUp: "ProgressBar_slideUp_13ab2776",
      scale: "ProgressBar_scale_13ab2776",
      raysAppearance: "ProgressBar_raysAppearance_13ab2776",
      rotate: "ProgressBar_rotate_13ab2776",
      "reverse-rotate": "ProgressBar_reverse-rotate_13ab2776",
      glowAppearance: "ProgressBar_glowAppearance_13ab2776",
      highlightAppearance: "ProgressBar_highlightAppearance_13ab2776",
      blink: "ProgressBar_blink_13ab2776",
      slideUpIn: "ProgressBar_slideUpIn_13ab2776",
    };
  }),
  Vf = l(() => {
    (Al(),
      (Rf = /* @__PURE__ */ c(nr())),
      zf(),
      _p(),
      Qf(),
      (Af = or()),
      (Tf = [dp.growing, dp.shrinking]),
      (Ef = (0, Rf.memo)(function ({ progressBar: e, fill: t, delta: a, wrapperSpringProps: r }) {
        const n = Ji({ from: { opacity: 1 }, ...r }); /* @__PURE__ */ /* @__PURE__ */
        return (0, Af.jsx)(xf, {
          ...e,
          children: /* @__PURE__ */ /* @__PURE__ */ (0, Af.jsxs)(bl.div, {
            className: If.wrapper,
            style: n,
            children: [
              /* @__PURE__ */ /* @__PURE__ */ (0, Af.jsx)(xf.Fill, { ...t }),
              void 0 !== a &&
                /* @__PURE__ */ /* @__PURE__ */ (0, Af.jsx)(xf.Delta, {
                  ...a,
                  steps: a?.steps ?? Tf,
                }),
            ],
          }),
        });
      })));
  }),
  qf = l(() => {
    Cf = {
      label: "ProgressStats_label_6e975df0",
      receivedInBattle: "ProgressStats_receivedInBattle_d3abd2fe",
      fadeIn: "ProgressStats_fadeIn_60e7cd8b",
      fadeInThreeQuarters: "ProgressStats_fadeInThreeQuarters_60e7cd8b",
      fadeInHalf: "ProgressStats_fadeInHalf_60e7cd8b",
      fadeOut: "ProgressStats_fadeOut_60e7cd8b",
      fadeInWithScale: "ProgressStats_fadeInWithScale_60e7cd8b",
      slideUp: "ProgressStats_slideUp_60e7cd8b",
      scale: "ProgressStats_scale_60e7cd8b",
      raysAppearance: "ProgressStats_raysAppearance_60e7cd8b",
      rotate: "ProgressStats_rotate_60e7cd8b",
      "reverse-rotate": "ProgressStats_reverse-rotate_60e7cd8b",
      glowAppearance: "ProgressStats_glowAppearance_60e7cd8b",
      highlightAppearance: "ProgressStats_highlightAppearance_60e7cd8b",
      blink: "ProgressStats_blink_60e7cd8b",
      slideUpIn: "ProgressStats_slideUpIn_60e7cd8b",
    };
  }),
  Gf = l(() => {
    ((Pf = /* @__PURE__ */ c(nr())),
      Bd(),
      Za(),
      Fu(),
      qf(),
      (kf = or()),
      (Sf = yd("ProgressStatsLabel", Cf.label)),
      (Mf = (0, Pf.forwardRef)(({ className: e, text: t, transitionProps: a, ...r }, n) =>
        /* @__PURE__ */ /* @__PURE__ */ (0, kf.jsx)("div", {
          ...r,
          className: se(Cf.label, e),
          ref: n,
          children: /* @__PURE__ */ /* @__PURE__ */ (0, kf.jsx)(Ou, {
            value: t,
            transition: a,
            children: jt,
          }),
        }),
      )));
  }),
  Wf = l(() => {
    ((Nf = /* @__PURE__ */ c(nr())),
      Su(),
      Dr(),
      Za(),
      Fu(),
      qf(),
      (Of = or()),
      (Df = (0, Nf.forwardRef)(({ value: e, className: t, total: a, ...r }, n) =>
        /* @__PURE__ */ /* @__PURE__ */ (0, Of.jsx)("div", {
          ...r,
          ref: n,
          className: se(Cf.receivedInBattle, t),
          children: /* @__PURE__ */ /* @__PURE__ */ (0, Of.jsx)(Ru, {
            path: a ? "battle_results.progression.totalEarned" : "common.plusValueWithSpace",
            params: { value: e },
          }),
        }),
      )),
      (Bf = (0, Nf.forwardRef)(
        ({ value: e, className: t, total: a, transition: r, target: n, ...s }, o) => {
          const i = Er(),
            l = (0, Nf.useMemo)(
              () => ({
                value: e,
                textPath: a
                  ? "battle_results.progression.totalEarned"
                  : "common.plusValueWithSpace",
              }),
              [e, a],
            ),
            d = (0, Nf.useRef)(r);
          return (
            (0, Nf.useEffect)(() => {
              d.current = r;
            }, [r]),
            /* @__PURE__ */ /* @__PURE__ */ (0, Of.jsx)("div", {
              ...s,
              ref: o,
              className: se(Cf.receivedInBattle, t),
              children: /* @__PURE__ */ /* @__PURE__ */ (0, Of.jsx)(Ou, {
                value: l,
                transition: {
                  ...r,
                  enter: {
                    ...r.enter,
                    onRest: (...e) => {
                      (!0 !== d.current.immediate &&
                        i.play("numbersShown", { target: n ?? "mission-progress:received-value" }),
                        "function" == typeof r?.enter?.onRest && r.enter.onRest(...e));
                    },
                  },
                },
                children: (e) =>
                  /* @__PURE__ */ /* @__PURE__ */ (0, Of.jsx)(Ru, {
                    path: e.textPath,
                    params: { value: e.value },
                  }),
              }),
            })
          );
        },
      )));
  }),
  Yf = l(() => {
    (Bd(),
      Gf(),
      Wf(),
      ((jf = yd("ProgressStats")).Label = Sf),
      (jf.ReceivedValue = Df),
      (jf.AnimatedReceivedValue = Bf),
      (jf.AnimatedLabel = Mf));
  });
function Xf() {
  const e = (0, Uf.useContext)(Ff);
  return (va(void 0 !== e, "useCondition must be used under conditionContext.Provider"), e);
}
function Zf() {
  const e = (0, Uf.useContext)($f);
  return (va(void 0 !== e, "useMissionCard must be used under missionCardContext.Provider"), e);
}
var Kf,
  Jf,
  e_,
  t_,
  a_,
  r_,
  n_,
  s_,
  o_ = l(() => {
    ((Uf = /* @__PURE__ */ c(nr())),
      Za(),
      (Ff = (0, Uf.createContext)(void 0)),
      ($f = (0, Uf.createContext)(void 0)));
  }),
  i_ = l(() => {
    Kf = {
      base: "MissonCard_b1fbfe09",
      groups: "MissonCard_groups_5fd7af34",
      groups__overflow: "MissonCard_groups__overflow_4afc997d",
      questsWithRewards: "MissonCard_questsWithRewards_2c6acde1",
      questsContainer: "MissonCard_questsContainer_2b78ceb4",
      groups__twoQuests: "MissonCard_groups__twoQuests_713fc99f",
      groups__threeQuests: "MissonCard_groups__threeQuests_713fc99f",
      groups__manyQuests: "MissonCard_groups__manyQuests_713fc99f",
      gap: "MissonCard_gap_7a81161a",
      rewardsContainer: "MissonCard_rewardsContainer_761d4534",
      cardContent: "MissonCard_cardContent_14202111",
      separator: "MissonCard_separator_47d9f7e0",
      separator__union: "MissonCard_separator__union_be302392",
      separator__and: "MissonCard_separator__and_d20efbf5",
      arrow: "MissonCard_arrow_3cc43500",
      invertedArrow: "MissonCard_invertedArrow_fc4b8656",
      body: "MissonCard_body_f5e19bf4",
      iconContainer: "MissonCard_iconContainer_3cd6d5ed",
      iconImage: "MissonCard_iconImage_d53f4e16",
      iconImage__gold: "MissonCard_iconImage__gold_b70dc826",
      base__completed: "MissonCard_base__completed_713fc99f",
      iconImage__regular: "MissonCard_iconImage__regular_9a58890b",
      content: "MissonCard_content_82010dac",
      progressbar: "MissonCard_progressbar_466e122a",
      progressionCounter: "MissonCard_progressionCounter_3af331d",
      title: "MissonCard_title_a3655b9d",
      titleIcon: "MissonCard_titleIcon_7a875fd0",
      titleIcon__gold: "MissonCard_titleIcon__gold_b70dc826",
      description: "MissonCard_description_8624087b",
      multiline: "MissonCard_multiline_fb0e3681",
      numberStats: "MissonCard_numberStats_b1fbfe09",
      completedMark: "MissonCard_completedMark_4f3d9604",
      completedMarkIcon: "MissonCard_completedMarkIcon_58afd8bc",
      reward: "MissonCard_reward_710b2a75",
      rewards: "MissonCard_rewards_e17088a1",
      fadeIn: "MissonCard_fadeIn_713fc99f",
      fadeInThreeQuarters: "MissonCard_fadeInThreeQuarters_713fc99f",
      fadeInHalf: "MissonCard_fadeInHalf_713fc99f",
      fadeOut: "MissonCard_fadeOut_713fc99f",
      fadeInWithScale: "MissonCard_fadeInWithScale_713fc99f",
      slideUp: "MissonCard_slideUp_713fc99f",
      scale: "MissonCard_scale_713fc99f",
      raysAppearance: "MissonCard_raysAppearance_713fc99f",
      rotate: "MissonCard_rotate_713fc99f",
      "reverse-rotate": "MissonCard_reverse-rotate_713fc99f",
      glowAppearance: "MissonCard_glowAppearance_713fc99f",
      highlightAppearance: "MissonCard_highlightAppearance_713fc99f",
      blink: "MissonCard_blink_713fc99f",
      slideUpIn: "MissonCard_slideUpIn_713fc99f",
    };
  });
function l_({ completed: e, rewardsGlowRef: t, completedMarkRef: a }) {
  const { progression: r } = Xf(),
    { animation: n, immediateAnimation: s } = Zf(),
    o = Ii(),
    i = Ii(),
    [[l, d], c] = (0, Jf.useState)(() => {
      if (!r) return [0, 0];
      const e = Math.max(0, r.current - r.earned);
      return [e, e];
    });
  ((0, Jf.useEffect)(() => {
    (n || s) &&
      r &&
      (function (e) {
        c(([, t]) => [t, e]);
      })(r.current >= r.total ? r.total : r.current);
  }, [n, s, r]),
    (0, Jf.useEffect)(() => {
      e && !r && (n || s) && (a?.start(), t?.start());
    }, [r, e, a, t, n, s]),
    (0, Jf.useEffect)(() => {
      s && (o.start(), i.start(), e && (a?.start(), t?.start()));
    }, [s, e, o, i, a, t]));
  const u = (0, Jf.useMemo)(() => {
    if (void 0 !== r)
      return {
        progress: {
          value: d,
          silent: s,
          animationType: op.grow,
          status: lp.doneStatic,
          maxValue: r.total,
          className: Kf.progressbar,
          maxValueAchieved: d === r.total,
        },
        delta: s
          ? void 0
          : {
              from: l,
              steps: l === d ? [] : [dp.growing, dp.shrinking],
              growAnimationConfig: { duration: t_, easing: r_ },
              shrinkAnimationConfig: { duration: t_, easing: r_ },
              onState(t) {
                t === dp.done &&
                  d === r.current &&
                  r.earned > 0 &&
                  (o.start(), i.start(), e && a?.start());
              },
            },
        fill: { animationConfig: { duration: s ? 0 : t_, easing: r_ } },
      };
  }, [s, l, d, r, e, o, i, a]);
  return r
    ? (va.log(
        r.total >= r.current && r.current >= 0,
        `Unexpected progression values: current(${r.current}), total(${r.total})`,
      ),
      /* @__PURE__ */ /* @__PURE__ */ (0, e_.jsxs)("div", {
        className: Kf.progression,
        children: [
          void 0 !== u &&
            /* @__PURE__ */ /* @__PURE__ */ (0, e_.jsx)(Ef, {
              progressBar: u.progress,
              delta: u.delta,
              fill: u.fill,
            }),
          /* @__PURE__ */ /* @__PURE__ */ (0, e_.jsxs)("div", {
            className: Kf.numberStats,
            children: [
              /* @__PURE__ */ /* @__PURE__ */ (0, e_.jsx)(zu, {
                current: s ? r.current : d,
                total: r.total,
                className: Kf.progressionCounter,
                transitionCurrent: { ref: o, immediate: s },
                transitionTotal: { immediate: s },
              }),
              /* @__PURE__ */ /* @__PURE__ */ (0, e_.jsx)(jf.AnimatedReceivedValue, {
                value: T.formatNumber("integral", r.earned),
                transition: {
                  ref: i,
                  immediate: s,
                  initial: { opacity: 0, y: "-5rem" },
                  enter: {
                    onRest: () => {
                      t?.start();
                    },
                  },
                },
              }),
            ],
          }),
        ],
      }))
    : null;
}
function d_({ questsAmount: e }) {
  const { title: t, icon: a, completed: r, progression: n, hideTitle: s } = Xf(),
    { completed: o } = Zf();
  if ((!a && !t) || s) return null;
  const i = (function ({ icon: e, conditionCompleted: t, questsAmount: a, questCompleted: r }) {
    if (e && e.default.path) return (a && a > 1) || (r && 1 === a) || t ? e : void 0;
  })({
    icon: a,
    questCompleted: o,
    questsAmount: e,
    conditionCompleted: r,
  }); /* @__PURE__ */ /* @__PURE__ */
  return (0, e_.jsxs)("div", {
    className: Kf.title,
    children: [
      void 0 !== i &&
        /* @__PURE__ */ /* @__PURE__ */ (0, e_.jsx)("div", {
          style: { backgroundImage: `url(${i.default.path})` },
          className: se(Kf.titleIcon, i.default.isGold && Kf.titleIcon__gold),
        }),
      n ? T.formatNumber("integral", n.total) : t?.trim(),
    ],
  });
}
function c_({ guiDisabledDescription: e }) {
  const { description: t, conditionType: a } = Xf();
  return a && a_.includes(a)
    ? null
    : /* @__PURE__ */ /* @__PURE__ */ (0, e_.jsx)("div", {
        className: Kf.description,
        children: /* @__PURE__ */ /* @__PURE__ */ (0, e_.jsx)(tp, {
          text: Re(e ?? t),
          className: Kf.multiline,
        }),
      });
}
function u_({ condition: e, ...t }) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, e_.jsx)(Ff.Provider, {
    value: e,
    children: /* @__PURE__ */ /* @__PURE__ */ (0, e_.jsx)("div", {
      ...t,
      className: se(Kf.content, e.completed && Kf.content__completed),
    }),
  });
}
function p_(e) {
  const t = e.completed && e.multiQuest;
  return (
    e.lastCondition && t && e.animation && (e.rewardsGlowRef?.start(), e.completedMarkRef?.start()),
    /* @__PURE__ */ /* @__PURE__ */ (0, e_.jsx)(s_.Root, {
      condition: e.value,
      children: /* @__PURE__ */ /* @__PURE__ */ (0, e_.jsxs)(s_.Body, {
        children: [
          /* @__PURE__ */
          /* @__PURE__ */ (0, e_.jsx)(s_.Title, { questsAmount: e.questsAmount }),
          /* @__PURE__ */
          /* @__PURE__ */ (0, e_.jsx)(s_.Description, {
            guiDisabledDescription: e.guiDisabledDescription,
          }),
          !t &&
            /* @__PURE__ */ /* @__PURE__ */ (0, e_.jsx)(s_.Progression, {
              rewardsGlowRef: e.rewardsGlowRef,
              completedMarkRef: e.completedMarkRef,
              completed: e.completed,
            }),
        ],
      }),
    })
  );
}
var f_,
  __,
  h_,
  m_,
  g_,
  b_,
  v_,
  w_,
  y_,
  x_,
  I_,
  R_,
  A_,
  T_,
  E_,
  C_,
  P_,
  k_,
  S_,
  M_,
  N_,
  O_,
  D_,
  B_,
  j_,
  U_,
  F_,
  $_,
  L_ = l(() => {
    (F(),
      Al(),
      (Jf = /* @__PURE__ */ c(nr())),
      cp(),
      Bd(),
      _p(),
      Za(),
      Vf(),
      qu(),
      Yf(),
      o_(),
      i_(),
      (e_ = or()),
      (t_ = 600),
      (a_ = ["win", "isAlive"]),
      (r_ = oe.cubicBezier(0.33, 0, 0.25, 1)),
      (n_ = yd("MissionCardBody", Kf.body)),
      (s_ = { Condition: p_, Root: u_, Description: c_, Title: d_, Body: n_, Progression: l_ }));
  }),
  H_ = l(() => {
    ((f_ = /* @__PURE__ */ (function (e) {
      return (
        (e.Items = "items"),
        (e.Equipment = "equipment"),
        (e.Xp = "xp"),
        (e.XpFactor = "xpFactor"),
        (e.Blueprints = "blueprints"),
        (e.BlueprintsAny = "blueprintsAny"),
        (e.Goodies = "goodies"),
        (e.Berths = "berths"),
        (e.Slots = "slots"),
        (e.Tokens = "tokens"),
        (e.CrewSkins = "crewSkins"),
        (e.CrewBooks = "crewBooks"),
        (e.Customizations = "customizations"),
        (e.CreditsFactor = "creditsFactor"),
        (e.Tankman = "tankman"),
        (e.Tankwoman = "tankwoman"),
        (e.TankmenXp = "tankmenXP"),
        (e.TankmenXpFactor = "tankmenXPFactor"),
        (e.FreeXpFactor = "freeXPFactor"),
        (e.BattleToken = "battleToken"),
        (e.PremiumUniversal = "premium_universal"),
        (e.Gold = "gold"),
        (e.Credits = "credits"),
        (e.Crystal = "crystal"),
        (e.FreeXp = "freeXP"),
        (e.Premium = "premium"),
        (e.PremiumPlus = "premium_plus"),
        (e.BattlePassPoints = "battlePassPoints"),
        (e.BattlePassSelectToken = "battlePassSelectToken"),
        (e.StyleProgressToken = "styleProgressToken"),
        (e.TmanToken = "tmanToken"),
        (e.NaturalCover = "naturalCover"),
        (e.BpCoin = "bpcoin"),
        (e.BattlaPassFinalAchievement = "dossier_achievement"),
        (e.BattleBadge = "dossier_badge"),
        (e.BonusX5 = "battle_bonus_x5"),
        (e.CrewBonusX3 = "crew_bonus_x3"),
        (e.Vehicles = "vehicles"),
        (e.EpicSelectToken = "epicSelectToken"),
        (e.Comp7TokenWeeklyReward = "comp7TokenWeeklyReward"),
        (e.DeluxeGift = "deluxe_gift"),
        (e.BattleBoosterGift = "battleBooster_gift"),
        (e.OptionalDevice = "optionalDevice"),
        (e.EquipCoin = "equipCoin"),
        (e.LootBox = "lootBox"),
        (e.BrCoin = "brcoin"),
        (e.Pet = "pet"),
        e
      );
    })({})),
      (__ = /* @__PURE__ */ (function (e) {
        return (
          (e.Big = "big"),
          (e.Small = "small"),
          (e.Mini = "mini"),
          (e.S600x450 = "s600x450"),
          (e.S400x300 = "s400x300"),
          (e.S296x222 = "s296x222"),
          (e.S232x174 = "s232x174"),
          (e.S180x135 = "s180x135"),
          (e.S128x100 = "s128x100"),
          (e.S80x80 = "s80x80"),
          (e.S64x64 = "s64x64"),
          (e.S48x48 = "s48x48"),
          (e.S24x24 = "s24x24"),
          (e.S300x300 = "s300x300"),
          (e.S450x450 = "s450x450"),
          e
        );
      })({})),
      (h_ = /* @__PURE__ */ (function (e) {
        return (
          (e.MULTI = "multi"),
          (e.CURRENCY = "currency"),
          (e.PREMIUM_PLUS = "premium_plus"),
          (e.NUMBER = "number"),
          (e.STRING = "string"),
          e
        );
      })({})),
      (m_ = /* @__PURE__ */ (function (e) {
        return (
          (e.ATTACHMENT_RARE = "rare"),
          (e.ATTACHMENT_EPIC = "epic"),
          (e.ATTACHMENT_LEGENDARY = "legendary"),
          (e.BATTLE_BOOSTER = "battleBooster"),
          (e.BATTLE_BOOSTER_REPLACE = "battleBoosterReplace"),
          (e.BUILT_IN_EQUIPMENT = "builtInEquipment"),
          (e.EQUIPMENT_PLUS = "equipmentPlus"),
          (e.EQUIPMENT_TROPHY_BASIC = "equipmentTrophyBasic"),
          (e.EQUIPMENT_TROPHY_UPGRADED = "equipmentTrophyUpgraded"),
          (e.EQUIPMENT_MODERNIZED_UPGRADED_1 = "equipmentModernized_1"),
          (e.EQUIPMENT_MODERNIZED_UPGRADED_2 = "equipmentModernized_2"),
          (e.EQUIPMENT_MODERNIZED_UPGRADED_3 = "equipmentModernized_3"),
          (e.PROGRESSION_STYLE_UPGRADED_1 = "progressionStyleUpgraded_1"),
          (e.PROGRESSION_STYLE_UPGRADED_2 = "progressionStyleUpgraded_2"),
          (e.PROGRESSION_STYLE_UPGRADED_3 = "progressionStyleUpgraded_3"),
          (e.PROGRESSION_STYLE_UPGRADED_4 = "progressionStyleUpgraded_4"),
          (e.PROGRESSION_STYLE_UPGRADED_5 = "progressionStyleUpgraded_5"),
          (e.PROGRESSION_STYLE_UPGRADED_6 = "progressionStyleUpgraded_6"),
          e
        );
      })({})),
      (g_ = /* @__PURE__ */ (function (e) {
        return ((e.BATTLE_BOOSTER = "battleBooster"), e);
      })({})),
      (b_ = /* @__PURE__ */ (function (e) {
        return (
          (e.ATTACHMENT_RARE = "rare"),
          (e.ATTACHMENT_EPIC = "epic"),
          (e.ATTACHMENT_LEGENDARY = "legendary"),
          (e.BATTLE_BOOSTER = "battleBooster"),
          (e.BATTLE_BOOSTER_REPLACE = "battleBoosterReplace"),
          (e.BUILT_IN_EQUIPMENT = "builtInEquipment"),
          (e.EQUIPMENT_PLUS = "equipmentPlus"),
          (e.EQUIPMENT_TROPHY_BASIC = "equipmentTrophyBasic"),
          (e.EQUIPMENT_TROPHY_UPGRADED = "equipmentTrophyUpgraded"),
          (e.EQUIPMENT_MODERNIZED_UPGRADED_1 = "equipmentModernized_1"),
          (e.EQUIPMENT_MODERNIZED_UPGRADED_2 = "equipmentModernized_2"),
          (e.EQUIPMENT_MODERNIZED_UPGRADED_3 = "equipmentModernized_3"),
          (e.PROGRESSION_STYLE_UPGRADED_1 = "progressionStyleUpgraded_1"),
          (e.PROGRESSION_STYLE_UPGRADED_2 = "progressionStyleUpgraded_2"),
          (e.PROGRESSION_STYLE_UPGRADED_3 = "progressionStyleUpgraded_3"),
          (e.PROGRESSION_STYLE_UPGRADED_4 = "progressionStyleUpgraded_4"),
          (e.PROGRESSION_STYLE_UPGRADED_5 = "progressionStyleUpgraded_5"),
          (e.PROGRESSION_STYLE_UPGRADED_6 = "progressionStyleUpgraded_6"),
          e
        );
      })({})));
  }),
  z_ = /* @__PURE__ */ d((e, t) => {
    !(function () {
      var e = {}.hasOwnProperty;
      function a() {
        for (var e = "", t = 0; t < arguments.length; t++) {
          var a = arguments[t];
          a && (e = n(e, r(a)));
        }
        return e;
      }
      function r(t) {
        if ("string" == typeof t || "number" == typeof t) return t;
        if ("object" != typeof t) return "";
        if (Array.isArray(t)) return a.apply(null, t);
        if (
          t.toString !== Object.prototype.toString &&
          !t.toString.toString().includes("[native code]")
        )
          return t.toString();
        var r = "";
        for (var s in t) e.call(t, s) && t[s] && (r = n(r, s));
        return r;
      }
      function n(e, t) {
        return t ? (e ? e + " " + t : e + t) : e;
      }
      void 0 !== t && t.exports
        ? ((a.default = a), (t.exports = a))
        : "function" == typeof define && "object" == typeof define.amd && define.amd
          ? define("classnames", [], function () {
              return a;
            })
          : (window.classNames = a);
    })();
  }),
  Q_ = l(() => {
    (ae(),
      H_(),
      (v_ = [
        f_.Items,
        f_.Equipment,
        f_.Xp,
        f_.XpFactor,
        f_.Blueprints,
        f_.BlueprintsAny,
        f_.Goodies,
        f_.Berths,
        f_.Slots,
        f_.Tokens,
        f_.CrewSkins,
        f_.CrewBooks,
        f_.Customizations,
        f_.CreditsFactor,
        f_.TankmenXp,
        f_.TankmenXpFactor,
        f_.FreeXpFactor,
        f_.BattleToken,
        f_.LootBox,
        f_.PremiumUniversal,
        f_.NaturalCover,
        f_.BpCoin,
        f_.BattlePassSelectToken,
        f_.BattlaPassFinalAchievement,
        f_.BattleBadge,
        f_.BonusX5,
        f_.CrewBonusX3,
        f_.EpicSelectToken,
        f_.Comp7TokenWeeklyReward,
        f_.DeluxeGift,
        f_.BattleBoosterGift,
        f_.OptionalDevice,
        f_.TmanToken,
        f_.Pet,
      ]),
      (w_ = [f_.Gold, f_.Credits, f_.Crystal, f_.FreeXp]),
      (y_ = [f_.BattlePassPoints, f_.EquipCoin]),
      (x_ = [f_.PremiumPlus, f_.Premium]),
      (I_ = (e) => {
        switch (e) {
          case __.S600x450:
            return "c_600x450";
          case __.S400x300:
            return "c_400x300";
          case __.S296x222:
            return "c_296x222";
          case __.S232x174:
            return "c_232x174";
          case __.Big:
            return "c_80x80";
          case __.Small:
            return "c_48x48";
          default:
            return e;
        }
      }),
      (R_ = (e) =>
        v_.includes(e)
          ? h_.MULTI
          : w_.includes(e)
            ? h_.CURRENCY
            : y_.includes(e)
              ? h_.NUMBER
              : x_.includes(e)
                ? h_.PREMIUM_PLUS
                : h_.STRING),
      (A_ = ["engravings", "backgrounds"]),
      (T_ = ["engraving", "background"]),
      (E_ = (e, t, a) => {
        const r = A_[e];
        if (r) {
          const n = R.images.gui.maps.icons.dogtags.$dyn(t).$dyn(r),
            s = n.$dyn(a);
          return !s && T_[e] ? `${n.$dyn(T_[e])}` : `${s}`;
        }
        return (
          console.error(
            "Unreachable branch: add dogTagType and icon folder for corresponding icon matching",
          ),
          ""
        );
      }),
      (C_ = (e, t = __.Small) => {
        const { name: a, type: r, value: n, icon: s, item: o, dogTagType: i } = e,
          l = t === __.S24x24 ? __.Small : t,
          d = I_(l);
        switch (a) {
          case "basic":
          case "plus":
            return `R.images.gui.maps.icons.quests.bonuses.${l}.${r}_${n}`;
          case "premium":
          case "premium_plus":
            return `R.images.gui.maps.icons.quests.bonuses.${l}.${a}_${n}`;
          case "items":
            return `R.images.gui.maps.icons.quests.bonuses.${l}.${o}`;
          case "blueprints":
          case "blueprintsAny":
          case "finalBlueprints":
            return `R.images.gui.maps.icons.blueprints.fragment.${l}.${s}`;
          case "tokens":
          case "lootBox":
          case "battleToken":
            return "big" === t
              ? e.iconBig.replace("..", "img://gui")
              : e.iconSmall.replace("..", "img://gui");
          case "customizations":
          case "styleProgress":
          case "crewSkins":
          case "goodies":
          case "groups":
          case "tmanToken":
          case "battlePassSelectToken":
          case "pet":
            return `R.images.gui.maps.icons.quests.bonuses.${l}.${s}`;
          case "crewBooks":
            return `R.images.gui.maps.icons.crewBooks.books.${l}.${s}`;
          case "dogTagComponents":
            return E_(i, l, s);
          case "dossier_badge":
            return `R.images.gui.maps.icons.quests.bonuses.badges.${d}.${s}`;
          case "dossier_achievement":
            return `R.images.gui.maps.icons.achievement.${d}.${s}`;
          case "xp":
          case "xpFactor":
            return `R.images.gui.maps.icons.quests.bonuses.${l}.exp`;
          case "creditsFactor":
            return `R.images.gui.maps.icons.quests.bonuses.${l}.credits`;
          case "tankmenXPFactor":
            return `R.images.gui.maps.icons.quests.bonuses.${l}.tankmenXP`;
          case "dailyXPFactor":
          case "freeXPFactor":
            return `R.images.gui.maps.icons.quests.bonuses.${l}.freeXP`;
          case "premiumTank":
            return `R.images.gui.maps.icons.quests.bonuses.${l}.vehicles`;
          case "styleProgressToken":
            return `R.images.gui.maps.icons.quests.bonuses.${l}.style_3d`;
          case "collectionItem":
            return `R.images.gui.maps.icons.collectionItems.${d}.${s}`;
          default:
            return `R.images.gui.maps.icons.quests.bonuses.${l}.${a}`;
        }
      }),
      (P_ = (e, t) => ({ args: e, contentId: t })),
      (k_ = [__.Small, __.Big]),
      (S_ = (e, t) => {
        if (void 0 === t || !k_.includes(e)) return null;
        switch (t) {
          case m_.BATTLE_BOOSTER:
          case m_.BATTLE_BOOSTER_REPLACE:
            return g_.BATTLE_BOOSTER;
        }
      }),
      (M_ = (e) => {
        if (void 0 === e) return null;
        switch (e) {
          case m_.BATTLE_BOOSTER:
            return b_.BATTLE_BOOSTER;
          case m_.BATTLE_BOOSTER_REPLACE:
            return b_.BATTLE_BOOSTER_REPLACE;
          case m_.BUILT_IN_EQUIPMENT:
            return b_.BUILT_IN_EQUIPMENT;
          case m_.EQUIPMENT_PLUS:
            return b_.EQUIPMENT_PLUS;
          case m_.EQUIPMENT_TROPHY_BASIC:
            return b_.EQUIPMENT_TROPHY_BASIC;
          case m_.EQUIPMENT_TROPHY_UPGRADED:
            return b_.EQUIPMENT_TROPHY_UPGRADED;
          case m_.EQUIPMENT_MODERNIZED_UPGRADED_1:
            return b_.EQUIPMENT_MODERNIZED_UPGRADED_1;
          case m_.EQUIPMENT_MODERNIZED_UPGRADED_2:
            return b_.EQUIPMENT_MODERNIZED_UPGRADED_2;
          case m_.EQUIPMENT_MODERNIZED_UPGRADED_3:
            return b_.EQUIPMENT_MODERNIZED_UPGRADED_3;
          case m_.PROGRESSION_STYLE_UPGRADED_1:
            return b_.PROGRESSION_STYLE_UPGRADED_1;
          case m_.PROGRESSION_STYLE_UPGRADED_2:
            return b_.PROGRESSION_STYLE_UPGRADED_2;
          case m_.PROGRESSION_STYLE_UPGRADED_3:
            return b_.PROGRESSION_STYLE_UPGRADED_3;
          case m_.PROGRESSION_STYLE_UPGRADED_4:
            return b_.PROGRESSION_STYLE_UPGRADED_4;
          case m_.PROGRESSION_STYLE_UPGRADED_5:
            return b_.PROGRESSION_STYLE_UPGRADED_5;
          case m_.PROGRESSION_STYLE_UPGRADED_6:
            return b_.PROGRESSION_STYLE_UPGRADED_6;
          case m_.ATTACHMENT_RARE:
            return b_.ATTACHMENT_RARE;
          case m_.ATTACHMENT_EPIC:
            return b_.ATTACHMENT_EPIC;
          case m_.ATTACHMENT_LEGENDARY:
            return b_.ATTACHMENT_LEGENDARY;
        }
      }),
      (N_ = (e, a) => {
        const r = t.resolve("intl");
        if (void 0 === e) return null;
        switch (a) {
          case h_.MULTI: {
            const t = Number(e);
            return isFinite(t) && t > 1 ? `x${Math.floor(t)}` : null;
          }
          case h_.CURRENCY:
          case h_.NUMBER:
            return r.formatNumber(r.numberFormats[0] || "integral", Number(e));
          case h_.PREMIUM_PLUS: {
            const t = Number(e);
            return isNaN(t) ? e : null;
          }
          default:
            return e;
        }
      }));
  }),
  V_ = l(() => {
    O_ = {
      base__s24x24: "Reward_base__s24x24_954b5cee",
      base__s48x48: "Reward_base__s48x48_21f091ec",
      base__small: "Reward_base__small_3eddf28d",
      base__s80x80: "Reward_base__s80x80_21f091ec",
      base__big: "Reward_base__big_e23f2c77",
      base__s128x100: "Reward_base__s128x100_1e08e04b",
      base__s180x135: "Reward_base__s180x135_93fc57c",
      base__s232x174: "Reward_base__s232x174_2904ea89",
      base__s296x222: "Reward_base__s296x222_52f0615b",
      base__s400x300: "Reward_base__s400x300_a8627e1b",
      base__s600x450: "Reward_base__s600x450_e27f3852",
      base__s300x300: "Reward_base__s300x300_b3d79936",
      base__s450x450: "Reward_base__s450x450_8b0abaf7",
      base: "Reward_d65e1e12",
      base__dynamicBox: "Reward_base__dynamicBox_45d7782b",
      tooltipWrapper: "Reward_tooltipWrapper_75b925a5",
      icon: "Reward_icon_e152f13b",
      overlay: "Reward_overlay_8cbe65c9",
      highlight: "Reward_highlight_f1cd08e0",
      image__s24x24: "Reward_image__s24x24_954b5cee",
      image__s48x48: "Reward_image__s48x48_21f091ec",
      image__small: "Reward_image__small_3eddf28d",
      image__s80x80: "Reward_image__s80x80_21f091ec",
      image__big: "Reward_image__big_e23f2c77",
      image__s128x100: "Reward_image__s128x100_1e08e04b",
      image__s180x135: "Reward_image__s180x135_93fc57c",
      image__s232x174: "Reward_image__s232x174_2904ea89",
      image__s296x222: "Reward_image__s296x222_52f0615b",
      image__s400x300: "Reward_image__s400x300_a8627e1b",
      image__s600x450: "Reward_image__s600x450_e27f3852",
      image__s300x300: "Reward_image__s300x300_b3d79936",
      image__s450x450: "Reward_image__s450x450_8b0abaf7",
      image: "Reward_image_810ec3a2",
      image__fixedBox: "Reward_image__fixedBox_e45bdd8a",
      info: "Reward_info_26d38c48",
      info__multi: "Reward_info__multi_465d34bd",
      info__credits: "Reward_info__credits_1643219",
      info__gold: "Reward_info__gold_c751be5d",
      info__crystal: "Reward_info__crystal_18ccfdd0",
      info__premiumTank: "Reward_info__premiumTank_7862152",
      title: "Reward_title_fbcf4b5",
      timer: "Reward_timer_22ba7b8b",
      fadeIn: "Reward_fadeIn_21f091ec",
      fadeInThreeQuarters: "Reward_fadeInThreeQuarters_21f091ec",
      fadeInHalf: "Reward_fadeInHalf_21f091ec",
      fadeOut: "Reward_fadeOut_21f091ec",
      fadeInWithScale: "Reward_fadeInWithScale_21f091ec",
      slideUp: "Reward_slideUp_21f091ec",
      scale: "Reward_scale_21f091ec",
      raysAppearance: "Reward_raysAppearance_21f091ec",
      rotate: "Reward_rotate_21f091ec",
      "reverse-rotate": "Reward_reverse-rotate_21f091ec",
      glowAppearance: "Reward_glowAppearance_21f091ec",
      highlightAppearance: "Reward_highlightAppearance_21f091ec",
      blink: "Reward_blink_21f091ec",
      slideUpIn: "Reward_slideUpIn_21f091ec",
    };
  }),
  q_ = l(() => {
    (ae(),
      (D_ = /* @__PURE__ */ c(z_(), 1)),
      md(),
      H_(),
      Q_(),
      V_(),
      (B_ = or()),
      (j_ = t.resolve("images")),
      (U_ = new Map([
        [__.S24x24, __.Small],
        [__.S48x48, __.Small],
      ])),
      (F_ = ({
        name: e,
        image: t,
        isPeriodic: a = !1,
        isFixedBoxSize: r = !0,
        size: n = __.Big,
        special: s,
        value: o,
        valueType: i,
        title: l,
        style: d,
        className: c,
        classNames: u,
        tooltipArgs: p,
        periodicIconTooltipArgs: f,
      }) => {
        const _ = U_.has(n) ? U_.get(n) : n,
          h = S_(n, s),
          m = M_(s),
          g = N_(o, i),
          b = Yl({
            contentId: p?.contentId ?? 0,
            args: p?.args,
            resId: p?.resId,
            decoratorId: p?.decoratorId,
          }),
          v = Xl({ header: f?.header, body: f?.body }); /* @__PURE__ */ /* @__PURE__ */
        return (0, B_.jsxs)("div", {
          className: (0, D_.default)(O_.base, O_[`base__${n}`], !r && O_.base__dynamicBox, c),
          style: d,
          ...b,
          children: [
            /* @__PURE__ */ /* @__PURE__ */ (0, B_.jsxs)(B_.Fragment, {
              children: [
                /* @__PURE__ */
                /* @__PURE__ */ (0, B_.jsxs)("div", {
                  className: (0, D_.default)(
                    O_.image,
                    r ? O_.image__fixedBox : O_[`image__${n}`],
                    u?.image,
                  ),
                  children: [
                    h &&
                      /* @__PURE__ */ /* @__PURE__ */ (0, B_.jsx)("div", {
                        className: (0, D_.default)(O_.highlight, u?.highlight),
                        style: {
                          backgroundImage: `url(${j_.readOrEmpty(`quests.bonuses.${_}.${h}_highlight`)})`,
                        },
                      }),
                    t &&
                      /* @__PURE__ */ /* @__PURE__ */ (0, B_.jsx)("div", {
                        className: (0, D_.default)(O_.icon, u?.rewardIcon),
                        style: { backgroundImage: `url(${t})` },
                      }),
                    m &&
                      /* @__PURE__ */ /* @__PURE__ */ (0, B_.jsx)("div", {
                        className: (0, D_.default)(O_.overlay, u?.overlay),
                        style: {
                          backgroundImage: `url(${j_.readOrEmpty(`quests.bonuses.${_}.${m}_overlay`)})`,
                        },
                      }),
                  ],
                }),
                g &&
                  /* @__PURE__ */ /* @__PURE__ */ (0, B_.jsx)("div", {
                    className: (0, D_.default)(
                      O_.info,
                      O_[`info__${e}`],
                      i === h_.MULTI && O_.info__multi,
                      u?.info,
                    ),
                    children: g,
                  }),
                l &&
                  /* @__PURE__ */ /* @__PURE__ */ (0, B_.jsx)("div", {
                    className: O_.title,
                    children: l,
                  }),
              ],
            }),
            a &&
              /* @__PURE__ */ /* @__PURE__ */ (0, B_.jsx)("div", {
                className: (0, D_.default)(O_.timer, u?.periodicIcon),
                ...v,
              }),
          ],
        });
      }));
  });
var G_,
  W_,
  Y_,
  X_,
  Z_,
  K_,
  J_,
  eh,
  th,
  ah = l(() => {
    (ae(),
      Su(),
      eu(),
      _u(),
      ($_ = Object.fromEntries(Object.entries(Kc).map(([e]) => [e, (e) => e]))));
  }),
  rh = l(() => {
    G_ = {
      base: "RewardsList_b956755b",
      base__vertical: "RewardsList_base__vertical_59db3c9f",
      reward: "RewardsList_reward_fc200613",
      reward__vertical: "RewardsList_reward__vertical_5f09c6e0",
      boxRewardClassName: "RewardsList_boxRewardClassName_882c908d",
      fadeIn: "RewardsList_fadeIn_bed41ebf",
      fadeInThreeQuarters: "RewardsList_fadeInThreeQuarters_bed41ebf",
      fadeInHalf: "RewardsList_fadeInHalf_bed41ebf",
      fadeOut: "RewardsList_fadeOut_bed41ebf",
      fadeInWithScale: "RewardsList_fadeInWithScale_bed41ebf",
      slideUp: "RewardsList_slideUp_bed41ebf",
      scale: "RewardsList_scale_bed41ebf",
      raysAppearance: "RewardsList_raysAppearance_bed41ebf",
      rotate: "RewardsList_rotate_bed41ebf",
      "reverse-rotate": "RewardsList_reverse-rotate_bed41ebf",
      glowAppearance: "RewardsList_glowAppearance_bed41ebf",
      highlightAppearance: "RewardsList_highlightAppearance_bed41ebf",
      blink: "RewardsList_blink_bed41ebf",
      slideUpIn: "RewardsList_slideUpIn_bed41ebf",
    };
  }),
  nh = l(() => {
    (ae(),
      (W_ = /* @__PURE__ */ c(z_(), 1)),
      (Y_ = /* @__PURE__ */ c(nr(), 1)),
      ah(),
      Iu(),
      H_(),
      q_(),
      rh(),
      (X_ = or()),
      (Z_ = { [__.S24x24]: __.Small, [__.S48x48]: __.Small }),
      (K_ = (0, Y_.memo)(function ({
        data: e,
        isFixedBoxSize: a,
        size: r = __.Big,
        isVertical: n = !1,
        count: s,
        classMix: o,
        rewardItemClassMix: i,
        boxRewardTooltip: l,
        boxRewardValue: d,
        boxRewardClassName: c,
        boxRewardClassNames: u,
      }) {
        const p = t.resolve("strings"),
          f = t.resolve("images"),
          _ =
            "number" == typeof s && s < e.length
              ? `${f.readOrEmpty(`quests.bonuses.${Z_[r] ?? r}.default`)}`
              : void 0,
          h =
            d ||
            (function (e, t = {}) {
              const a = Vc(e, yu);
              return String(fu(a, $_, t));
            })(bu(p.readOrEmpty("tooltips.quests.awards.additional.bottom")), {
              count: e.length - (s || 0),
            }); /* @__PURE__ */ /* @__PURE__ */
        return (0, X_.jsx)("div", {
          className: (0, W_.default)(G_.base, n && G_.base__vertical, o),
          children:
            void 0 !== _
              ? /* @__PURE__ */ /* @__PURE__ */ (0, X_.jsxs)(X_.Fragment, {
                  children: [
                    e
                      .slice(0, s)
                      .map((e, t) =>
                        /* @__PURE__ */ /* @__PURE__ */ (0, X_.jsx)(
                          "div",
                          {
                            className: (0, W_.default)(G_.reward, n && G_.reward__vertical, i),
                            children: /* @__PURE__ */ /* @__PURE__ */ (0, X_.jsx)(F_, {
                              size: r,
                              isFixedBoxSize: a,
                              ...e,
                            }),
                          },
                          t,
                        ),
                      ),
                    /* @__PURE__ */ /* @__PURE__ */ (0, X_.jsx)("div", {
                      className: (0, W_.default)(G_.reward, n && G_.reward__vertical, i),
                      children: /* @__PURE__ */ /* @__PURE__ */ (0, X_.jsx)(F_, {
                        name: "more",
                        isFixedBoxSize: a,
                        image: _,
                        size: r,
                        value: h,
                        tooltipArgs: l,
                        className: (0, W_.default)(G_.boxRewardClassName, c),
                        classNames: u,
                      }),
                    }),
                  ],
                })
              : e.map((e, t) =>
                  /* @__PURE__ */ /* @__PURE__ */ (0, X_.jsx)(
                    "div",
                    {
                      className: (0, W_.default)(G_.reward, n && G_.reward__vertical, i),
                      children: /* @__PURE__ */ /* @__PURE__ */ (0, X_.jsx)(F_, {
                        size: r,
                        isFixedBoxSize: a,
                        ...e,
                      }),
                    },
                    t,
                  ),
                ),
        });
      })));
  }),
  sh = l(() => {
    (q_(), nh());
  });
function oh({
  bonuses: e,
  size: t,
  resId: a,
  boxRewardTooltipArgs: r,
  maxRewardsCount: n,
  questId: s,
  ...o
}) {
  const i = (0, J_.useMemo)(
      () =>
        ra(e, (e) => ({
          size: t,
          name: e.name,
          image: C_(e, t),
          value: e.value,
          valueType: R_(e.name),
          special: "overlayType" in e && th(e.overlayType) ? e.overlayType : void 0,
          tooltipArgs: {
            ...P_(
              { tooltipId: s ? `${s}:${e.tooltipId}` : e.tooltipId, name: e.name },
              Number(e.tooltipContentId) ||
                R.views.common.tooltip_window.backport_tooltip_content.BackportTooltipContent(
                  "resId",
                ),
            ),
            resId: a,
          },
        })),
      [e, t, a, s],
    ),
    l = void 0 === n ? e.length : n <= 1 ? 1 : e.length <= n ? n : n - 1,
    d = (0, J_.useMemo)(
      () =>
        r || {
          contentId: R.views.lobby.tooltips.AdditionalRewardsTooltip("resId"),
          args: { showFromIndex: l },
          resId: a,
        },
      [l, a, r],
    ); /* @__PURE__ */ /* @__PURE__ */
  return (0, eh.jsx)(K_, { ...o, data: i, count: l, boxRewardTooltip: d, size: t });
}
var ih,
  lh,
  dh,
  ch,
  uh,
  ph,
  fh,
  _h,
  hh,
  mh = l(() => {
    ((J_ = /* @__PURE__ */ c(nr())),
      sh(),
      H_(),
      Q_(),
      Za(),
      (eh = or()),
      (th = (e) =>
        !("string" != typeof e || !Object.values(m_).includes(e)) ||
        (console.warn(`Invalid overlayType value: ${e}`), !1)));
  }),
  gh = l(() => {
    ih = {
      glowContainer: "AnimatedRewards_glowContainer_82630782",
      base: "AnimatedRewards_c981a355",
      rewardsWrapper: "AnimatedRewards_rewardsWrapper_11b576b3",
      glow: "AnimatedRewards_glow_3a2cd010",
      glowImage: "AnimatedRewards_glowImage_4ecce597",
      fadeIn: "AnimatedRewards_fadeIn_646c4cbb",
      fadeInThreeQuarters: "AnimatedRewards_fadeInThreeQuarters_646c4cbb",
      fadeInHalf: "AnimatedRewards_fadeInHalf_646c4cbb",
      fadeOut: "AnimatedRewards_fadeOut_646c4cbb",
      fadeInWithScale: "AnimatedRewards_fadeInWithScale_646c4cbb",
      slideUp: "AnimatedRewards_slideUp_646c4cbb",
      scale: "AnimatedRewards_scale_646c4cbb",
      raysAppearance: "AnimatedRewards_raysAppearance_646c4cbb",
      rotate: "AnimatedRewards_rotate_646c4cbb",
      "reverse-rotate": "AnimatedRewards_reverse-rotate_646c4cbb",
      glowAppearance: "AnimatedRewards_glowAppearance_646c4cbb",
      highlightAppearance: "AnimatedRewards_highlightAppearance_646c4cbb",
      blink: "AnimatedRewards_blink_646c4cbb",
      slideUpIn: "AnimatedRewards_slideUpIn_646c4cbb",
    };
  }),
  bh = l(() => {
    (Al(),
      (lh = /* @__PURE__ */ c(nr())),
      hr(),
      Za(),
      mh(),
      gh(),
      (dh = or()),
      (ch = oe.cubicBezier(0.33, 0, 0.67, 1)),
      (uh = oe.cubicBezier(0.23, 0, 0.57, 1)),
      (ph = (0, lh.forwardRef)(function (
        {
          animationRef: e,
          immediateAnimation: t,
          maxRewardsCount: a,
          bonuses: r,
          boxRewardTooltipArgs: n,
          className: s,
          classNames: o,
          ...i
        },
        l,
      ) {
        const d = Ii(),
          [c] = Ji(() => ({
            ref: e,
            from: { opacity: 0, scale: 0.6 },
            to: async (e) => {
              (await e({ opacity: 1, scale: 0.8, config: { duration: 330, easing: ch } }),
                d.start(),
                await e({ opacity: 0, scale: 1, config: { duration: 330, easing: ch } }));
            },
          })),
          [u] = Ji(() => ({
            ref: d,
            immediate: t,
            from: { opacity: 1 },
            to: { opacity: 0.4, config: { duration: 330, easing: uh } },
          }));
        return (
          (0, lh.useEffect)(() => {
            t && (e?.pause(), e?.start({ immediate: !0, to: { opacity: 0, scale: 1 } }), d.start());
          }, [t]),
          /* @__PURE__ */ /* @__PURE__ */ (0, dh.jsxs)("div", {
            ref: l,
            className: se(ih.base, s),
            children: [
              /* @__PURE__ */ /* @__PURE__ */ (0, dh.jsx)(bl.div, {
                style: u,
                className: se(ih.rewardsWrapper, o?.rewardsWrapper),
                children: /* @__PURE__ */ /* @__PURE__ */ (0, dh.jsx)(oh, {
                  ...i,
                  maxRewardsCount: a,
                  bonuses: r,
                  boxRewardTooltipArgs: n,
                }),
              }),
              /* @__PURE__ */ /* @__PURE__ */ (0, dh.jsx)("div", {
                className: se(ih.glowContainer, o?.glowContainer),
                children: ya(a ? Math.min(a, r.length) : r.length, (e) =>
                  /* @__PURE__ */ /* @__PURE__ */ (0, dh.jsx)(
                    bl.div,
                    {
                      style: c,
                      className: ih.glow,
                      children: /* @__PURE__ */ /* @__PURE__ */ (0, dh.jsx)(
                        ur,
                        { path: "post_battle.progression.reward_glow", className: ih.glowImage },
                        e,
                      ),
                    },
                    e,
                  ),
                ),
              }),
            ],
          })
        );
      })));
  });
function vh({
  completed: e,
  rewardsGlowRef: t,
  bonuses: a,
  maxRewardsCount: r,
  rewardsTooltipResId: n,
  boxRewardTooltipContentId: s,
  immediateAnimation: o,
  questId: i,
  level: l,
  chapter: d,
  rewardType: c,
  className: u,
  rewardItemClassName: p,
}) {
  const f = (0, fh.useMemo)(
      () =>
        (function ({ limit: e, rewardsTooltipResId: t, boxRewardTooltipContentId: a, ...r }) {
          return {
            contentId: a ?? hh.read((e) => e.lobby.tooltips.AdditionalRewardsTooltip("resId")),
            args: { showFromIndex: e - 1, ...r },
            resId: t,
          };
        })({
          limit: r,
          rewardsTooltipResId: n,
          boxRewardTooltipContentId: s,
          rewardType: c,
          level: l ? l - 1 : void 0,
          chapter: d,
          questId: i,
        }),
      [r, n, s, c, l, d, i],
    ),
    _ = {
      bonuses: a,
      questId: i,
      maxRewardsCount: r,
      size: __.Small,
      resId: n,
      boxRewardTooltipArgs: f,
      rewardItemClassMix: p,
    };
  return e
    ? /* @__PURE__ */ /* @__PURE__ */ (0, _h.jsx)(ph, {
        ..._,
        animationRef: t,
        immediateAnimation: o,
        className: u,
        classNames: { glowContainer: u },
      })
    : /* @__PURE__ */ /* @__PURE__ */ (0, _h.jsx)(oh, { ..._, classMix: u });
}
var wh,
  yh,
  xh,
  Ih,
  Rh,
  Ah,
  Th,
  Eh,
  Ch,
  Ph = l(() => {
    (ae(),
      (fh = /* @__PURE__ */ c(nr())),
      H_(),
      mh(),
      bh(),
      (_h = or()),
      (hh = t.resolve("views")));
  }),
  kh = l(() => {
    wh = {
      base: "CompletedMark_fc4eee08",
      glow: "CompletedMark_glow_33775180",
      fadeIn: "CompletedMark_fadeIn_43bca9dd",
      fadeInThreeQuarters: "CompletedMark_fadeInThreeQuarters_43bca9dd",
      fadeInHalf: "CompletedMark_fadeInHalf_43bca9dd",
      fadeOut: "CompletedMark_fadeOut_43bca9dd",
      fadeInWithScale: "CompletedMark_fadeInWithScale_43bca9dd",
      slideUp: "CompletedMark_slideUp_43bca9dd",
      scale: "CompletedMark_scale_43bca9dd",
      raysAppearance: "CompletedMark_raysAppearance_43bca9dd",
      rotate: "CompletedMark_rotate_43bca9dd",
      "reverse-rotate": "CompletedMark_reverse-rotate_43bca9dd",
      glowAppearance: "CompletedMark_glowAppearance_43bca9dd",
      highlightAppearance: "CompletedMark_highlightAppearance_43bca9dd",
      blink: "CompletedMark_blink_43bca9dd",
      slideUpIn: "CompletedMark_slideUpIn_43bca9dd",
    };
  }),
  Sh = l(() => {
    (Al(),
      (yh = /* @__PURE__ */ c(nr())),
      (xh = sr()),
      hr(),
      Dr(),
      Za(),
      kh(),
      (Ih = or()),
      (Rh = oe.cubicBezier(1, 0, 0.95, 1)),
      (Ah = oe.cubicBezier(0.45, 0, 0.52, 1)),
      (Th = (0, yh.forwardRef)(function (
        {
          target: e,
          animationRef: t,
          className: a,
          path: r,
          width: n,
          height: s,
          glow: o,
          springProps: i,
          style: l,
          classNames: d,
          onGlowRest: c,
          ...u
        },
        p,
      ) {
        const f = (0, yh.useRef)(i),
          _ = Er(),
          h = (0, xh.useAdaptive)(
            {
              icon: { width: 24, height: 24, path: "post_battle.progression.done_24x24" },
              glow: { width: 48, height: 48, path: "post_battle.progression.done_glow_24x24" },
            },
            {
              large: {
                icon: { width: 32, height: 32, path: "post_battle.progression.done_32x32" },
                glow: { width: 64, height: 64, path: "post_battle.progression.done_glow_32x32" },
              },
            },
          ),
          [m, g] = Ji(() => ({ from: { opacity: 0 } })),
          [b] = Ji(() => ({
            ref: t,
            from: { maskSize: "0% 100%", opacity: 0 },
            to: [
              {
                maskSize: "40% 80%",
                opacity: 0.5,
                config: { duration: 100, easing: Rh },
                immediate: f.current?.immediate,
                onStart: () => {
                  !0 !== f.current?.immediate &&
                    _.play("showCheckMark", { target: e || "mission-progress:checkmark" });
                },
              },
              {
                maskSize: "100% 100%",
                opacity: 1,
                config: { duration: 100, easing: Rh },
                immediate: f.current?.immediate,
              },
            ],
            onRest: () => {
              g.start({
                to: [
                  { opacity: 0.6, config: { duration: 160, easing: Ah } },
                  { opacity: 0, config: { duration: 160, easing: Ah } },
                ],
                onRest: c,
              });
            },
            ...f,
          }));
        return (
          (0, yh.useEffect)(() => {
            f.current = i;
          }, [i]),
          /* @__PURE__ */ /* @__PURE__ */ (0, Ih.jsxs)("div", {
            className: se(wh.base, a),
            children: [
              /* @__PURE__ */ /* @__PURE__ */ (0, Ih.jsx)(bl.div, {
                style: m,
                className: se(wh.glow, d?.glow),
                children: /* @__PURE__ */ /* @__PURE__ */ (0, Ih.jsx)(ur, {
                  width: o?.width ?? h.glow.width,
                  height: o?.height ?? h.glow.height,
                  path: o?.path ?? h.glow.path,
                }),
              }),
              /* @__PURE__ */ /* @__PURE__ */ (0, Ih.jsx)(bl.div, {
                ...u,
                style: { ...b, ...l },
                ref: p,
                className: d?.icon,
                children: /* @__PURE__ */ /* @__PURE__ */ (0, Ih.jsx)(ur, {
                  width: n ?? h.icon.width,
                  height: s ?? h.icon.height,
                  path: r ?? h.icon.path,
                }),
              }),
            ],
          })
        );
      })),
      (0, yh.forwardRef)(function ({ path: e, width: t, height: a, ...r }, n) {
        const s = (0, xh.useAdaptive)(
          { size: 24, path: "post_battle.progression.done_24x24" },
          { large: { size: 32, path: "post_battle.progression.done_32x32" } },
        ); /* @__PURE__ */ /* @__PURE__ */
        return (0, Ih.jsx)(ur, {
          ...r,
          ref: n,
          width: t ?? s.size,
          height: a ?? s.size,
          path: e ?? s.path,
        });
      }));
  }),
  Mh = l(() => {
    Eh = /* @__PURE__ */ (function (e) {
      return (
        (e.EASY = "easy"),
        (e.MEDIUM = "medium"),
        (e.HARD = "hard"),
        (e.BONUS = "bonus"),
        (e.PREMIUM = "premium"),
        (e.EPIC = "epic"),
        e
      );
    })({});
  });
function Nh({ value: e, questType: t, className: a }) {
  return e
    ? /* @__PURE__ */ /* @__PURE__ */ (0, Ch.jsx)("div", {
        className: se(
          Kf.iconImage,
          Kf.iconImage__regular,
          t === Eh.PREMIUM && Kf.iconImage__gold,
          a,
        ),
        style: { backgroundImage: `url(${e})` },
      })
    : null;
}
var Oh,
  Dh,
  Bh,
  jh,
  Uh,
  Fh = l(() => {
    (Mh(), Za(), i_(), (Ch = or()));
  }),
  $h = l(() => {
    /* @__PURE__ */ (c(nr()),
      (Oh = or()),
      (Dh = (e) =>
        /* @__PURE__ */ /* @__PURE__ */ (0, Oh.jsx)("svg", {
          width: 13,
          height: 7,
          viewBox: "0 0 13 7",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg",
          ...e,
          children: /* @__PURE__ */ /* @__PURE__ */ (0, Oh.jsx)("path", {
            d: "M9 7L13 3.49026L9 0V2.98374L0 3V4H9V7Z",
            fill: "#454443",
          }),
        })));
  });
function Lh(e) {
  return "none" === e.type
    ? /* @__PURE__ */ /* @__PURE__ */ (0, jh.jsx)("div", {
        className: se(Kf.separator, Kf.separator__none, e.className),
      })
    : "union" === e.type
      ? /* @__PURE__ */ /* @__PURE__ */ (0, jh.jsx)("div", {
          className: se(Kf.separator, Kf.separator__union, e.className),
        })
      : "or" === e.type
        ? /* @__PURE__ */ /* @__PURE__ */ (0, jh.jsxs)("div", {
            className: se(Kf.separator, Kf.separator__or, e.className),
            children: [
              /* @__PURE__ */
              /* @__PURE__ */ (0, jh.jsx)(Dh, {
                width: 16,
                height: 16,
                className: Kf.invertedArrow,
              }),
              Uh.readOrEmpty("battle_results.conditions.type.or"),
              /* @__PURE__ */
              /* @__PURE__ */ (0, jh.jsx)(Dh, { width: 16, height: 16, className: Kf.arrow }),
            ],
          })
        : /* @__PURE__ */ /* @__PURE__ */ (0, jh.jsx)("div", {
            className: se(Kf.separator, Kf.separator__and, e.className),
            children: Uh.readOrEmpty("battle_results.conditions.type.and"),
          });
}
function Hh(e) {
  if (!e.children) return null;
  const t = Bh.Children.toArray(e.children); /* @__PURE__ */ /* @__PURE__ */
  return (0, jh.jsx)(jh.Fragment, {
    children: na(
      t,
      (e) => null != e,
      (t, a) =>
        /* @__PURE__ */ /* @__PURE__ */ (0, jh.jsxs)(
          Bh.Fragment,
          { children: [a > 0 && /* @__PURE__ */ /* @__PURE__ */ (0, jh.jsx)(Lh, { ...e }), t] },
          a,
        ),
    ),
  });
}
var zh,
  Qh,
  Vh,
  qh,
  Gh,
  Wh,
  Yh,
  Xh,
  Zh = l(() => {
    (ae(),
      (Bh = /* @__PURE__ */ c(nr())),
      Za(),
      $h(),
      i_(),
      (jh = or()),
      (Uh = t.resolve("strings")));
  });
function Kh(e) {
  return "item" === e.type ? 1 : e.groups.reduce((e, t) => e + Kh(t), 0);
}
function Jh(e) {
  if ("item" === e.type) return e.condition?.icon;
  for (const t of e.groups) {
    const e = Jh(t);
    if (e) return e;
  }
}
function em(e) {
  const t = e.value;
  return "item" === t.type
    ? /* @__PURE__ */ /* @__PURE__ */ (0, Vh.jsx)(
        s_.Condition,
        {
          value: t.condition,
          completed: e.completed,
          questsAmount: e.questsAmount,
          guiDisabledDescription: e.guiDisabledDescription,
          rewardsGlowRef: e.rewardsGlowRef,
          completedMarkRef: e.completedMarkRef,
          progressBarTarget: e.progressBarTarget,
          multiQuest: e.multiQuest,
          animation: e.animation,
          lastCondition: e.lastCondition,
        },
        t.index,
      )
    : /* @__PURE__ */ /* @__PURE__ */ (0, Vh.jsx)(Hh, {
        type: t.separate,
        children: na(
          t.groups,
          (e) => "items" === e.type || e.index < qh,
          (a, r) =>
            /* @__PURE__ */ /* @__PURE__ */ (0, Vh.jsx)(
              em,
              {
                value: a,
                completed: e.completed,
                questsAmount: e.questsAmount,
                guiDisabledDescription: e.guiDisabledDescription,
                rewardsGlowRef: e.rewardsGlowRef,
                completedMarkRef: e.completedMarkRef,
                progressBarTarget: e.progressBarTarget,
                multiQuest: t.groups.length > 1,
                animation: e.animation,
                lastCondition: r === t.groups.length - 1,
              },
              r,
            ),
        ),
      });
}
var tm,
  am,
  rm = l(() => {
    (Al(),
      (zh = /* @__PURE__ */ c(nr())),
      (Qh = sr()),
      Za(),
      Ph(),
      Sh(),
      L_(),
      o_(),
      Fh(),
      Zh(),
      i_(),
      (Vh = or()),
      (qh = 5),
      (Gh = { 1: 5, 2: 5, 3: 3 }),
      (Yh = {
        default: { path: `${(Wh = "R.images.gui.maps.icons.post_battle.general_quest")}_32` },
        medium: { path: Wh },
      }),
      (Xh = (0, zh.memo)(function (e) {
        const t = Ii(),
          a = Ii(),
          { animation: r, immediateAnimation: n } = Zf(),
          { icon: s, questsAmount: o } = (0, zh.useMemo)(() => {
            const t = Kh(e.value);
            return { icon: t > 1 ? (e.generalIcon ?? Yh) : (Jh(e.value) ?? Yh), questsAmount: t };
          }, [e.generalIcon, e.value]),
          i = (0, Qh.useAdaptive)(s.default, s),
          l = Gh[o] ?? 0,
          d =
            o > 3
              ? "groups__manyQuests"
              : 3 === o
                ? "groups__threeQuests"
                : "groups__twoQuests"; /* @__PURE__ */ /* @__PURE__ */
        return (0, Vh.jsxs)("div", {
          className: se(Kf.groups, o > qh - 1 && Kf.groups__overflow, o > 1 && Kf[d]),
          children: [
            /* @__PURE__ */ /* @__PURE__ */ (0, Vh.jsx)("div", {
              className: Kf.iconContainer,
              children: e.completed
                ? /* @__PURE__ */ /* @__PURE__ */ (0, Vh.jsx)(Th, {
                    animationRef: t,
                    className: Kf.completedMark,
                    classNames: { icon: Kf.completedMarkIcon },
                    springProps: { immediate: n, delay: 170 },
                  })
                : /* @__PURE__ */ /* @__PURE__ */ (0, Vh.jsx)(Nh, {
                    value: i.path,
                    questType: e.questType,
                    className: e.iconClassName,
                  }),
            }),
            /* @__PURE__ */ /* @__PURE__ */ (0, Vh.jsx)("div", {
              className: Kf.questsWithRewards,
              children: /* @__PURE__ */ /* @__PURE__ */ (0, Vh.jsxs)(Hh, {
                type: e.separate ?? "none",
                children: [
                  /* @__PURE__ */ /* @__PURE__ */ (0, Vh.jsx)("div", {
                    className: Kf.questsContainer,
                    children: /* @__PURE__ */ /* @__PURE__ */ (0, Vh.jsx)(em, {
                      value: e.value,
                      completed: e.completed,
                      questsAmount: o,
                      guiDisabledDescription: e.guiDisabledDescription,
                      rewardsGlowRef: a,
                      completedMarkRef: t,
                      progressBarTarget: e.progressBarTarget,
                      animation: n || r,
                    }),
                  }),
                  l > 1 &&
                    /* @__PURE__ */ /* @__PURE__ */ (0, Vh.jsxs)(Vh.Fragment, {
                      children: [
                        /* @__PURE__ */ /* @__PURE__ */ (0, Vh.jsx)("div", { className: Kf.gap }),
                        /* @__PURE__ */ /* @__PURE__ */ (0, Vh.jsx)("div", {
                          className: Kf.rewardsContainer,
                          children: /* @__PURE__ */ /* @__PURE__ */ (0, Vh.jsx)(vh, {
                            completed: e.completed,
                            rewardsGlowRef: a,
                            immediateAnimation: n,
                            bonuses: e.bonuses,
                            maxRewardsCount: l,
                            rewardsTooltipResId: e.rewardsTooltipResId,
                            questId: e.questId,
                            className: Kf.rewards,
                            rewardItemClassName: Kf.reward,
                          }),
                        }),
                      ],
                    }),
                ],
              }),
            }),
          ],
        });
      })));
  });
function nm({ completed: e, progress: t, animation: a, immediateAnimation: r, target: n, ...s }) {
  const o = Er(),
    i = (0, tm.useMemo)(
      () => ({ completed: e, animation: a, immediateAnimation: r }),
      [e, a, r],
    ); /* @__PURE__ */ /* @__PURE__ */
  return (0, am.jsx)($f.Provider, {
    value: i,
    children: /* @__PURE__ */ /* @__PURE__ */ (0, am.jsx)(Wu, {
      ...s,
      onMouseEnter: (e) => {
        (s.onMouseEnter?.(e),
          !0 !== s.disabled &&
            o.play("mouse-enter", { target: n || "mission-progress:mission-card", original: e }));
      },
      progressionCountProps: t,
      className: se(Kf.base, e && Kf.base__completed, s.className),
      classNames: { content: Kf.cardContent, ...s.classNames },
    }),
  });
}
var sm,
  om,
  im = l(() => {
    ((tm = /* @__PURE__ */ c(nr())),
      Dr(),
      Za(),
      Xu(),
      L_(),
      o_(),
      rm(),
      Zh(),
      i_(),
      (am = or()),
      o_(),
      (nm.Content = s_),
      (nm.Groups = Xh),
      (nm.Separators = Hh));
  }),
  lm = l(() => {
    sm = {
      showCheckMark: { "mission-progress:checkmark": "umg_hub_quest_complete" },
      numbersShown: {
        "mission-progress:received-value": "gui_pbs_missions_progress_stats",
        "mission-progress:progress-stats": "gui_pbs_missions_progress_stats",
      },
    };
  }),
  dm = l(() => {
    om = /* @__PURE__ */ (function (e) {
      return ((e.Done = "done"), (e.Locked = "notAvailable"), (e.Active = ""), e);
    })({});
  }),
  cm = /* @__PURE__ */ d((e, t) => {
    t.exports = globalThis.module_externals.mobxReactLite;
  });
var um = l(() => {});
function pm(e) {
  for (let t = 0; t < document.styleSheets.length; t++) {
    const a = document.styleSheets.item(t);
    if (a.ownerNode === e) return a;
  }
}
function fm(e) {
  for (let t = 0; t < e.cssRules.length; t++) e.deleteRule(t);
}
function _m(e) {
  const [t, a] = (function (e) {
      const t = `css-plugin-${e.replaceAll("/", "_").replaceAll(":", "").replaceAll(".", "_")}`,
        a = document.querySelector(`#${t}`);
      if (a instanceof HTMLLinkElement) return [a, !1];
      const r = document.createElement("link");
      return (
        (r.crossOrigin = "anonymous"),
        (r.href = e),
        (r.rel = "stylesheet"),
        (r.id = t),
        document.head.appendChild(r),
        [r, !0]
      );
    })(e),
    r = (function () {
      let e = Ft,
        t = Ft;
      const a = new Promise((a, r) => {
        ((t = a), (e = r));
      });
      return {
        then: a.then.bind(a),
        catch: a.catch.bind(a),
        finally: a.finally.bind(a),
        reject: e,
        resolve: t,
      };
    })(),
    n = document.createElement("style");
  document.body.appendChild(n);
  const s = new $t();
  return (
    a
      ? s.add(
          Ht(t, "load", () => {
            r.resolve(t);
          }),
        )
      : qt(e)
          .then((e) => e.text())
          .then((e) => {
            const a = pm(t);
            if (!a) throw new Error(`Can't find sheets for ${t}`);
            (fm(a),
              (function (e, t) {
                const a = (function (e) {
                  const t = [];
                  let a = 0,
                    r = 0,
                    n = !1,
                    s = !1;
                  for (let o = 0; o < e.length; o++) {
                    const i = e[o],
                      l = e[o + 1];
                    if (s || "/" !== i || "*" !== l) {
                      if (n && "*" === i && "/" === l) ((n = !1), o++, (a = o + 1));
                      else if (
                        !n &&
                        (s || "@" !== i || ((s = !0), (r = 0)),
                        "{" === i && r++,
                        "}" === i && r--,
                        "}" === i && 0 === r)
                      ) {
                        if (s) (t.push(e.substring(a, o + 1)), (s = !1));
                        else {
                          let r = a;
                          for (; "\n" === e[r] || " " === e[r];) r++;
                          t.push(e.substring(r, o + 1));
                        }
                        a = o + 1;
                      }
                    } else ((n = !0), o++);
                  }
                  return t.filter((e) => {
                    const t = e.trim();
                    return "" !== t && !t.startsWith("/*");
                  });
                })(e);
                for (const r of a) t.insertRule(r, t.cssRules.length);
              })(e, a),
              r.resolve(t));
          })
          .catch(r.reject),
    s
      .add(
        Ht(t, "error", (t) => {
          (console.error(t), r.reject(`Load css failure ${e}`));
        }),
      )
      .add(() => {
        !(function (e, t) {
          const a = pm(t);
          if (!a)
            return console.error(`Can't find sheets for ${t.id} (${e}). Clean rules skipped.`);
          fm(a);
        })(e, t);
      }),
    { promise: r, link: t, cleanup: s.dispose }
  );
}
var hm,
  mm = l(() => {
    (Za(), um());
  }),
  gm = l(() => {});
function bm(e) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, hm.jsx)(hm.Fragment, { children: e.children });
}
var vm,
  wm = l(() => {
    (gm(), (hm = or()));
  }),
  ym = l(() => {
    wm();
  });
function xm(e) {
  /* @__PURE__ */ /* @__PURE__ */
  return (0, vm.jsx)(bm, {
    children: /* @__PURE__ */ /* @__PURE__ */ (0, vm.jsx)(Tr, {
      overrides: e.soundsOverrides,
      severity: e.soundSeverity,
      silent: e.soundsOff,
      children: e.children,
    }),
  });
}
var Im,
  Rm,
  Am,
  Tm,
  Em = l(() => {
    (Dr(), ym(), (vm = or()));
  });
function Cm(e, t) {
  if ("items" in e)
    return {
      type: "items",
      separate: ((a = e.conditionType), "or" === a || "and" === a ? a : "none"),
      groups: ra(e.items, (e) => Cm(e, t)),
    };
  var a;
  const r = {
    type: "item",
    index: t.next(),
    condition: {
      icon:
        ((n = e.iconKey),
        {
          default: { path: Im.readOrEmpty(`userMissions.missionIcons.c_32.${n}_silver`) },
          large: { path: Im.readOrEmpty(`userMissions.missionIcons.c_80.${n}_silver`) },
        }),
      title: e.titleData,
      description: e.descrData,
      completed: e.current >= e.total,
      conditionType: e.conditionType,
    },
  };
  var n;
  return (
    e.total > 0 &&
      (r.condition.progression = { current: e.current, total: e.total, earned: e.earned }),
    r
  );
}
var Pm,
  km = l(() => {
    (ae(),
      dm(),
      kc(),
      Za(),
      (Im = t.resolve("images")),
      (Rm = class {
        index = 0;
        next() {
          return this.index++;
        }
      }),
      ([Am, Tm] = Dd("ProgressionQuestsProvider")(
        ({ observableModel: e }) => {
          const t = { quests: e.arrayClone("commonQuests") };
          return {
            quests: Hd.structural(() =>
              ra(t.quests.get(), (e) => {
                const t = new Rm();
                return {
                  id: e.id,
                  title: e.title,
                  completed: e.status === om.Done,
                  type: e.type,
                  bonuses: e.bonuses,
                  navigationEnabled: e.navigationEnabled,
                  groups: {
                    type: "items",
                    separate: "none",
                    groups: sa([
                      e.postBattleCondition.items.length > 0 && Cm(e.postBattleCondition, t),
                      e.bonusCondition.items.length > 0 && Cm(e.bonusCondition, t),
                    ]),
                  },
                  ...(e.maxCompletionCount > 1 && {
                    progress: {
                      withLabel: !0,
                      withoutLimit: e.defaultMaxCompletionCount === e.maxCompletionCount,
                      current: e.currentCompletionCount,
                      total: e.maxCompletionCount,
                    },
                  }),
                };
              }).sort((e, t) => Number(t.completed) - Number(e.completed)),
            ),
          };
        },
        ({ externalModel: e }) => ({
          navigate: e.createCallback((e, t) => ({ questId: e, eventType: t }), "onNavigate"),
        }),
      )));
  }),
  Sm = l(() => {
    Pm = {
      divider: "ProgressionQuests_divider_5040669c",
      headerBackground: "ProgressionQuests_headerBackground_78383aa5",
      head: "ProgressionQuests_head_20b48055",
      fadeIn: "ProgressionQuests_fadeIn_a8534f54",
      fadeInThreeQuarters: "ProgressionQuests_fadeInThreeQuarters_a8534f54",
      fadeInHalf: "ProgressionQuests_fadeInHalf_a8534f54",
      fadeOut: "ProgressionQuests_fadeOut_a8534f54",
      fadeInWithScale: "ProgressionQuests_fadeInWithScale_a8534f54",
      slideUp: "ProgressionQuests_slideUp_a8534f54",
      scale: "ProgressionQuests_scale_a8534f54",
      raysAppearance: "ProgressionQuests_raysAppearance_a8534f54",
      rotate: "ProgressionQuests_rotate_a8534f54",
      "reverse-rotate": "ProgressionQuests_reverse-rotate_a8534f54",
      glowAppearance: "ProgressionQuests_glowAppearance_a8534f54",
      highlightAppearance: "ProgressionQuests_highlightAppearance_a8534f54",
      blink: "ProgressionQuests_blink_a8534f54",
      slideUpIn: "ProgressionQuests_slideUpIn_a8534f54",
    };
  });
var Mm = l(() => {}),
  Nm = /* @__PURE__ */ d((e) => {
    (ee(), ae(), rr(), br(), im(), lm(), dm());
    var a = cm(),
      r = /* @__PURE__ */ c(nr(), 1);
    (mm(), Su(), Em(), Dr(), Za(), km(), Sm());
    var n = or();
    Mm();
    var s,
      o = t.resolve("aliases"),
      i = t.resolve("strings"),
      l = { rootId: o.read((e) => e.comp7_light.shared.BattleResultsProgressionQuests("resId")) },
      d = (0, a.observer)(function ({ animation: e, immediateAnimation: t }) {
        const { model: a, controls: s } = Tm(),
          o = Er(),
          d = () => {
            const e = a.quests();
            if (e.length > 0) {
              const t = e[0];
              s.navigate(t.id, t.type);
            }
          }; /* @__PURE__ */ /* @__PURE__ */
        return (0, n.jsx)(nm, {
          title: i.readOrEmpty("comp7_light.battleResult.missionsProgress.progression.title"),
          onButtonAction: d,
          onClick: (e) => {
            (o.play("click", { original: e, target: "progression-quests:mission-card" }), d());
          },
          classNames: { header: { background: Pm.headerBackground }, head: Pm.head },
          animation: e,
          immediateAnimation: t,
          actionTooltipParams: { body: i.readOrEmpty("battle_results.progression.linkBtn.info") },
          children: /* @__PURE__ */ /* @__PURE__ */ (0, n.jsx)("div", {
            children: ra(a.quests(), (e, t, a) =>
              /* @__PURE__ */ /* @__PURE__ */ (0, n.jsxs)(
                r.default.Fragment,
                {
                  children: [
                    /* @__PURE__ */ /* @__PURE__ */ (0, n.jsx)(nm.Groups, {
                      value: e.groups,
                      bonuses: e.bonuses,
                      questId: e.id,
                      completed: e.completed,
                      rewardsTooltipResId: l.rootId,
                    }),
                    a.length - 1 !== t &&
                      /* @__PURE__ */ /* @__PURE__ */ (0, n.jsx)(gr, {
                        classNames: { base: Pm.divider },
                      }),
                  ],
                },
                e.id,
              ),
            ),
          }),
        });
      });
    function u(e) {
      /* @__PURE__ */ /* @__PURE__ */
      return (0, n.jsx)(Am, {
        options: l,
        children: /* @__PURE__ */ /* @__PURE__ */ (0, n.jsx)(xm, {
          soundsOverrides:
            ((t = sm),
            Object.entries(t).reduce(
              (e, [t, r]) => (
                (e[t] = (e) => {
                  e && e.target in r ? Fe.sound(r[e.target]) : a ? a(t, e) : wr[t]?.(e);
                }),
                e
              ),
              {},
            )),
          children: /* @__PURE__ */ /* @__PURE__ */ (0, n.jsx)(d, { ...e }),
        }),
      });
      var t, a;
    }
    e.plugin =
      ((s = async ({ url: e }) => {
        const t = new $t();
        return {
          async init() {
            try {
              var a = (function () {
                var e =
                    "function" == typeof SuppressedError
                      ? SuppressedError
                      : function (e, t) {
                          var a = Error();
                          return (
                            (a.name = "SuppressedError"),
                            (a.error = e),
                            (a.suppressed = t),
                            a
                          );
                        },
                  t = {},
                  a = [];
                function r(e, t) {
                  if (null != t) {
                    if (Object(t) !== t)
                      throw new TypeError(
                        "using declarations can only be used with objects, functions, null, or undefined.",
                      );
                    if (e) var r = t[Symbol.asyncDispose || Symbol.for("Symbol.asyncDispose")];
                    if (
                      void 0 === r &&
                      ((r = t[Symbol.dispose || Symbol.for("Symbol.dispose")]), e)
                    )
                      var n = r;
                    if ("function" != typeof r) throw new TypeError("Object is not disposable.");
                    (n &&
                      (r = function () {
                        try {
                          n.call(t);
                        } catch (e) {
                          return Promise.reject(e);
                        }
                      }),
                      a.push({ v: t, d: r, a: e }));
                  } else e && a.push({ d: t, a: e });
                  return t;
                }
                return {
                  e: t,
                  u: r.bind(null, !1),
                  a: r.bind(null, !0),
                  d: function () {
                    var r,
                      n = this.e,
                      s = 0;
                    function o() {
                      for (; (r = a.pop());)
                        try {
                          if (!r.a && 1 === s)
                            return ((s = 0), a.push(r), Promise.resolve().then(o));
                          if (r.d) {
                            var e = r.d.call(r.v);
                            if (r.a) return ((s |= 2), Promise.resolve(e).then(o, i));
                          } else s |= 1;
                        } catch (e) {
                          return i(e);
                        }
                      if (1 === s) return n !== t ? Promise.reject(n) : Promise.resolve();
                      if (n !== t) throw n;
                    }
                    function i(a) {
                      return ((n = n !== t ? new e(a, n) : a), o());
                    }
                    return o();
                  },
                };
              })();
              const s = _m(
                `${(function (e, t = "/") {
                  let a = -1;
                  for (let r = 0; r < e.length; r++) {
                    const n = e[r];
                    if ((n === t && (a = r), "." === n)) return e.slice(0, a);
                  }
                  return e;
                })(e)}/progression_quests.css`,
              );
              (t.add(s.cleanup), await s.promise.catch(console.error));
              const o = gt(l, { name: "ProgressionQuestsProgressDataLayer" });
              a.u(((r = o.dispose), { [Symbol.dispose]: r }));
              const i = (function (e, t) {
                if (Array.isArray(e)) return e.some(t);
                for (let a = 0; a < e.length; a++) if (t(Kt(e, a), a, e)) return !0;
                return !1;
              })(o.readByPath("commonQuests"), (e) => e.status === om.Done);
              return {
                animated: !0,
                component: u,
                notifications: i
                  ? [
                      {
                        id: Ka(),
                        item: /* @__PURE__ */ /* @__PURE__ */ (0, n.jsx)(Ru, {
                          path: "comp7_light.battleResult.missionsProgress.progression.title",
                        }),
                      },
                    ]
                  : void 0,
                categoryOrder: 930,
                completed: i,
              };
            } catch (s) {
              a.e = s;
            } finally {
              a.d();
            }
            var r;
          },
          async destroy() {
            t.dispose();
          },
        };
      }),
      async (e) => ({ ...(await s(e)), id: e.id }));
  });
export default Nm();
