import {
  $ as t,
  B as e,
  D as r,
  F as n,
  G as a,
  H as o,
  I as s,
  J as i,
  K as l,
  L as d,
  M as u,
  N as c,
  R as p,
  S as f,
  T as g,
  U as h,
  V as m,
  W as y,
  X as v,
  Y as w,
  Z as x,
  a as C,
  at as _,
  b,
  et as I,
  i as M,
  it as D,
  j as S,
  m as H,
  n as T,
  o as V,
  ot as B,
  rt as $,
  st as A,
  tt as P,
  u as Z,
  x as k,
  z as E,
} from "./lib.js";
import { t as F } from "../main/bundle.js";
function R(t, e, r, n = "regular") {
  const [a, o] = I(r),
    [s, i] = I(e),
    [l, d] = I(t);
  return {
    type: "loading",
    kind: n,
    startTime: l,
    setStartTime: d,
    duration: s,
    setDuration: i,
    percent: a,
    setPercent: o,
  };
}
var q = () => ({ type: "empty" }),
  L = () => ({ type: "loaded" });
var U = v();
function j(e) {
  const r = (function (e) {
    const [r, n] = c([]),
      [a, o] = I(void 0),
      [s, i] = I(e.restAmmo),
      [l, d] = I(0),
      u = C(g),
      [p, h] = I(!1),
      [m, y] = I(void 0);
    (t(() => {
      n(b(e.max, q));
    }),
      t(() => {
        i(e.restAmmo);
      }),
      x(() => {
        const t = r.reduce((t, e) => ("loading" === e.type && t.push(e), t), []);
        0 !== t.length &&
          (u.run((e, r) => {
            for (const n of t) n.setPercent(V(r - n.startTime(), n.duration()));
          }),
          _(u.pause));
      }));
    const v = () => f(0, s() - 1, r.length - 1),
      w = (t) => f(0, v(), t);
    function M(t) {
      o(w(t));
    }
    return {
      slots: r,
      current: a,
      canLoadMaxIndex: v,
      lastSlotIndex: () => r.length - 1,
      rotating: m,
      reloading: p,
      setReloading: h,
      restAmmo: s,
      clipAmmo: l,
      init(t) {
        (this.updateRest(t), this.updateCurrent(t));
      },
      reloadAll(t, e, a) {
        const o = v();
        for (let s = 0; s < r.length; s++) {
          const i = r[s];
          s > o
            ? "empty" !== i.type && n(s, q())
            : "loading" === i.type
              ? (i.setPercent(V(e, a)), i.setStartTime(t), i.setDuration(a))
              : n(s, R(t, a, 0));
        }
        h(!0);
      },
      reloadDone() {
        for (let t = 0; t < r.length; t++) "loading" === r[t].type && n(t, L());
        h(!1);
      },
      rotateDone() {
        y(void 0);
      },
      rotate(t, e) {
        const r = a();
        void 0 !== r && r !== (t = w(t)) && y({ from: r, to: t, reason: e });
      },
      updateCurrent(t) {
        M(0 === t ? v() : t - 1);
      },
      updateRest(t) {
        for (let e = (t = f(0, r.length, t)); e < r.length; e++) "empty" !== r[e].type && n(e, q());
        for (let e = 0; e < t; e++) "empty" === r[e].type && n(e, L());
        d(t);
      },
    };
  })(e);
  return w(U.Provider, {
    value: r,
    get children() {
      return e.children;
    },
  });
}
var G = H(U, j.name),
  O = "Drum_missed_21234779",
  z = "Drum_e5daed2c",
  W = "Drum_items_519eb236",
  J = "Drum_shellWrapper_2f1eb74b",
  K = "Drum_shell_7906bb4d",
  N = "Drum_overpowerShell_ca112e1d",
  X = "Drum_potential_65ff7a83",
  Y = "Drum_shellUpEffect_d803a583",
  Q = o(
    '<svg width="6rem"height="14rem"viewBox="0 0 5 13"fill="none"xmlns="http://www.w3.org/2000/svg"><path d="M0 5.5C0 2.5 1.66667 0.666667 2.5 0C3.33333 0.5 5 2.5 5 5.5V13H2.5H0V5.5Z"fill="rgba(0, 0, 0, 0.4)"></path><path d="M0 5.5C0 2.5 1.66667 0.666667 2.5 0C3.33333 0.5 5 2.5 5 5.5V13H2.5H0V5.5Z"fill="rgba(255,255,255, 0.6)"stroke="rgba(0, 0, 0, 0.2)"stroke-width="1"></path><defs><clipPath><rect x="0"width="6rem"height="14rem"fill="#000"></rect></clipPath></defs></svg>',
  ),
  tt = o(
    '<svg width="6rem"height="15rem"viewBox="0 0 5 15"fill="none"xmlns="http://www.w3.org/2000/svg"stroke="rgba(0, 0, 0, 0.2)"stroke-width="1"><path d="M0.00010728 7.5C0.00010728 4.5 1.66677 2.66667 2.50011 2C3.33344 2.5 5.00011 4.5 5.00011 7.5V15H2.50011H0.00010728V7.5Z"fill="#1B2EFC"></path><path d="M0.000292814 5.5C0.000292814 2.5 1.66696 0.666667 2.50029 0C3.33363 0.5 5.00029 2.5 5.00029 5.5V13H2.50029H0.000292814V5.5Z"fill="#FF4D00"></path><path d="M0.00010728 6.5C0.00010728 3.5 1.66677 1.66667 2.50011 1C3.33344 1.5 5.00011 3.5 5.00011 6.5V14H2.50011H0.00010728V6.5Z"fill="white"></path><path d="M0.00010728 6.5C0.00010728 3.5 1.66677 1.66667 2.50011 1C3.33344 1.5 5.00011 3.5 5.00011 6.5V14H2.50011H0.00010728V6.5Z"fill="url(#paint0_linear_6757_26506)"></path><defs><linearGradient id="paint0_linear_6757_26506"x1="2.44922"y1="13.4966"x2="-3.69847"y2="4.88568"gradientUnits="userSpaceOnUse"><stop stop-color="#FFEB99"></stop><stop offset="1"stop-color="white"></stop></linearGradient></defs></svg>',
  ),
  et = o(
    '<svg width="6rem"height="14rem"viewBox="0 0 5 13"fill="none"xmlns="http://www.w3.org/2000/svg"stroke="rgba(0, 0, 0, 0.2)"stroke-width="1"><path d="M0 5.5C0 2.5 1.66667 0.666667 2.5 0C3.33333 0.5 5 2.5 5 5.5V13H2.5H0V5.5Z"fill="#8DBF29"></path></svg>',
  ),
  rt = o(
    '<svg width="6rem"height="14rem"viewBox="0 0 5 13"fill="none"xmlns="http://www.w3.org/2000/svg"><path d="M0 5.5C0 2.5 1.66667 0.666667 2.5 0C3.33333 0.5 5 2.5 5 5.5V13H2.5H0V5.5Z"fill="#fff"></path></svg>',
  ),
  nt = o(
    '<svg width="6rem"height="14rem"viewBox="0 0 5 13"fill="none"xmlns="http://www.w3.org/2000/svg"><path d="M0 5.5C0 2.5 1.66667 0.666667 2.5 0C3.33333 0.5 5 2.5 5 5.5V13H2.5H0V5.5Z"fill="rgba(0, 0, 0, 0.4)"></path></svg>',
  );
function at(r) {
  const [n, a] = A(r, ["percent"]),
    o = P();
  return (
    (s = Q()),
    (i = s.firstChild.nextSibling),
    (l = i.nextSibling.firstChild),
    (d = l.firstChild),
    e(
      s,
      $(
        {
          get class() {
            return u(K, r.class);
          },
        },
        a,
      ),
      !0,
      !0,
    ),
    p(i, "clip-path", `url(#fill-clip-${o})`),
    p(l, "id", `fill-clip-${o}`),
    t(() => p(d, "y", 13 * (1 - f(0, 1, n.percent)))),
    s
  );
  var s, i, l, d;
}
function ot(t) {
  const [r, n] = A(t, ["type"]);
  return [
    w(l, {
      get when() {
        return "overpower" === r.type;
      },
      get children() {
        var r = tt();
        return (
          e(
            r,
            $(
              {
                get class() {
                  return u(K, t.class);
                },
              },
              n,
            ),
            !0,
            !0,
          ),
          r
        );
      },
    }),
    w(l, {
      get when() {
        return "regular" === r.type;
      },
      get children() {
        var r = et();
        return (
          e(
            r,
            $(
              {
                get class() {
                  return u(K, t.class);
                },
              },
              n,
            ),
            !0,
            !0,
          ),
          r
        );
      },
    }),
    w(l, {
      get when() {
        return "white" === r.type;
      },
      get children() {
        var r = rt();
        return (
          e(
            r,
            $(
              {
                get class() {
                  return u(K, t.class);
                },
              },
              n,
            ),
            !0,
            !0,
          ),
          r
        );
      },
    }),
    w(l, {
      get when() {
        return "empty" === r.type;
      },
      get children() {
        var r = nt();
        return (
          r.firstChild,
          e(
            r,
            $(
              {
                get class() {
                  return u(K, t.class);
                },
              },
              n,
            ),
            !0,
            !0,
          ),
          r
        );
      },
    }),
  ];
}
var st = o("<div></div>"),
  it = o("<div><div></div></div>"),
  lt = 7 / 90,
  dt = lt * (180 / Math.PI),
  ut = (t) => Math.round(1e3 * t) / 1e3;
function ct() {
  const e = G(),
    r = (t) => (e.lastSlotIndex() - t) * dt,
    a = F(),
    o = () => r(e.current() ?? 0),
    [i, l] = I(o()),
    d = M();
  return (
    B(() => {
      (e.init(a.quantityInClip()),
        l(o()),
        a.quantityInClip() < 1 &&
          e.reloadAll(
            a.reloadTimer.startTimestamp(),
            a.reloadTimer.elapsed(),
            a.reloadTimer.duration(),
          ));
    }),
    x(
      D(
        [
          a.quantityInClip,
          a.reloadStatus,
          a.reloadTimer.startTimestamp,
          a.reloadTimer.duration,
          e.canLoadMaxIndex,
        ],
        ([t, r]) => {
          ("ready" === r && (d.pause(), e.reloadDone(), l(o())),
            t > 0
              ? (e.rotate(t - 1, "rotation"),
                e.updateRest(t),
                e.updateCurrent(t),
                e.setReloading(!1))
              : ("reloading" === r &&
                  e.reloadAll(
                    a.reloadTimer.startTimestamp(),
                    a.reloadTimer.elapsed(),
                    a.reloadTimer.duration(),
                  ),
                e.rotate(e.canLoadMaxIndex(), "reloading"),
                e.updateCurrent(t)));
        },
        { defer: !0 },
      ),
    ),
    t(
      D(e.rotating, (t) => {
        if ((d.pause(), !t || t.from === t.to)) return (e.rotateDone(), l(o()));
        if ((_(d.pause), t.from < t.to || "reloading" === t.reason)) {
          const e = d.now() + 300;
          return void d.run((n, a) => {
            const o = f(0, 1, Math.max(0, a - e) / 500),
              s = r(t.from);
            l(s + (r(t.to) - s) * o);
          });
        }
        d.run((e, n) => {
          const o = a.reloadTimer.startTimestamp() + a.reloadTimer.duration() - 500,
            s = f(0, 1, Math.max(0, n - o) / 500),
            i = r(t.from);
          l(i + (r(t.to) - i) * s);
        });
      }),
    ),
    (u = st()),
    s(
      u,
      w(y, {
        get each() {
          return e.slots;
        },
        children: (t, r) =>
          w(pt, {
            slot: t,
            get slotIndex() {
              return r();
            },
            get position() {
              return (function () {
                const t = e.slots.length;
                if (0 === t) return [];
                const r = new Array(t);
                for (let e = 0; e < t; e++) {
                  const n = Math.PI / 2 + lt * (t - e - 1);
                  r[e] = {
                    x: ut(90 * Math.cos(n)),
                    y: ut(90 * Math.sin(n)),
                    rotation: ut((n - Math.PI / 2) * (180 / Math.PI)),
                  };
                }
                return r;
              })()[r()];
            },
          }),
      }),
    ),
    t(
      (t) => {
        var e = W,
          r = `rotate(-${i()}deg)`;
        return (e !== t.e && n(u, (t.e = e)), r !== t.t && E(u, "transform", (t.t = r)), t);
      },
      { e: void 0, t: void 0 },
    ),
    u
  );
  var u;
}
function pt(e) {
  const [r, o] = I(1),
    l = M();
  t(
    D(
      () => e.slot.type,
      (t, e) => {
        if ("loading" === e && "loaded" === t) {
          const t = l.now();
          l.run((e, r) => {
            o(
              (function (t) {
                if (t < 0.5) {
                  const e = 2 * t;
                  return S.easeInCubic(e);
                }
                {
                  const e = 2 * (1 - t);
                  return S.easeOutCubic(e);
                }
              })(Math.min(1, (r - t) / 300)),
            );
          });
        }
      },
    ),
  );
  const u = F(),
    c = G();
  return (
    (f = st()),
    s(
      f,
      w(i, {
        get children() {
          return [
            w(a, {
              get when() {
                return "empty" === e.slot.type;
              },
              get children() {
                return w(vt, {});
              },
            }),
            w(a, {
              get when() {
                return "loaded" === e.slot.type;
              },
              get children() {
                return [
                  w(mt, {}),
                  w(ot, {
                    type: "white",
                    get style() {
                      return {
                        display: 1 === r() ? "none" : "flex",
                        position: "absolute",
                        opacity: r(),
                      };
                    },
                  }),
                ];
              },
            }),
            w(a, {
              get when() {
                return d(() => "loading" === e.slot.type)() && e.slot;
              },
              children: (t) =>
                w(yt, {
                  get slot() {
                    return t();
                  },
                }),
            }),
          ];
        },
      }),
      null,
    ),
    s(
      f,
      w(gt, {
        get state() {
          return "loaded" !== e.slot.type
            ? "empty"
            : e.slotIndex !== c.lastSlotIndex() && u.stateIs("waitingResult")
              ? "potential"
              : u.isOverpower() && e.slotIndex === c.current()
                ? "overpower"
                : e.slotIndex !== c.lastSlotIndex() && c.clipAmmo() > 1
                  ? "potential"
                  : "missed";
        },
      }),
      null,
    ),
    t(
      (t) => {
        var r = J,
          a = (() => {
            const { x: t, y: r, rotation: n } = e.position;
            return `\n            transform: translate(-50%, -50%) translate(${t}rem, ${r}rem) rotate(${n}deg);\n        `;
          })(),
          o = e.slot.type,
          s = e.slotIndex;
        return (
          r !== t.e && n(f, (t.e = r)),
          (t.t = m(f, a, t.t)),
          o !== t.a && p(f, "data-type", (t.a = o)),
          s !== t.o && p(f, "data-slot-index", (t.o = s)),
          t
        );
      },
      { e: void 0, t: void 0, a: void 0, o: void 0 },
    ),
    f
  );
  var f;
}
function ft() {
  let e;
  const r = M();
  return (
    x(function () {
      e &&
        r.tween(
          250,
          (t) => {
            ((e.style.display = "block"), (e.style.opacity = String(t)));
          },
          {
            delay: 250,
            onDone: () =>
              r.tween(
                250,
                (t) => {
                  e.style.opacity = String(1 - t);
                },
                {
                  onDone: () => {
                    e.style.display = "none";
                  },
                },
              ),
          },
        );
    }),
    (a = st()),
    "function" == typeof e ? h(e, a) : (e = a),
    t(() => n(a, Y)),
    a
  );
  var a;
}
function gt(e) {
  const a = M(),
    o = M(),
    s = M(),
    i = M();
  let d, u, c;
  return (
    x(
      D(
        () => e.state,
        (t) => {
          queueMicrotask(() => {
            c &&
              u &&
              ("potential" !== t
                ? "overpower" === t &&
                  ((c.style.display = "flex"),
                  a.tween(250, (t) => {
                    u.style.opacity = String(t);
                    const e = Math.max(0, ht(t));
                    c.style.transform = `translate(-50%, ${c.clientHeight - r(14) * e}px)`;
                  }),
                  s.tween(
                    100,
                    (t) => {
                      c.style.opacity = String(1 - t);
                    },
                    {
                      delay: 150,
                      onDone: () => {
                        c.style.display = "none";
                      },
                    },
                  ))
                : c &&
                  ((c.style.transform = "translate(-50%, 100%)"),
                  "potential" === e.state &&
                    ((c.style.display = "flex"),
                    "1" !== c.style.opacity &&
                      a.tween(400, (t) => {
                        c.style.opacity = String(t);
                      }))));
          });
        },
      ),
    ),
    [
      w(T, {
        onExit: function (t) {
          if (!u) return t();
          i.tween(
            500,
            (t) => {
              u.style.opacity = String(1 - t);
            },
            { onDone: t },
          );
        },
        get children() {
          return w(l, {
            get when() {
              return "overpower" === e.state;
            },
            get children() {
              return [
                w(ot, {
                  type: "overpower",
                  ref(t) {
                    "function" == typeof u ? u(t) : (u = t);
                  },
                  get class() {
                    return N;
                  },
                }),
                w(ft, {}),
              ];
            },
          });
        },
      }),
      w(T, {
        onExit: function (t) {
          return d
            ? "missed" !== e.state
              ? ((d.style.display = "none"), void t())
              : ((d.style.display = "flex"),
                void o.tween(500, k, {
                  onDone: () => {
                    (t(), (d.style.display = "none"));
                  },
                }))
            : t();
        },
        get children() {
          return w(l, {
            get when() {
              return "potential" === e.state || "overpower" === e.state;
            },
            get children() {
              var e = it(),
                r = e.firstChild;
              "function" == typeof c ? h(c, e) : (c = e);
              return (
                "function" == typeof d ? h(d, r) : (d = r),
                t(
                  (t) => {
                    var a = X,
                      o = O;
                    return (a !== t.e && n(e, (t.e = a)), o !== t.t && n(r, (t.t = o)), t);
                  },
                  { e: void 0, t: void 0 },
                ),
                e
              );
            },
          });
        },
      }),
    ]
  );
}
var ht = S.cubicBezier(1, 0, 0.81, 0.52);
function mt() {
  return w(ot, { type: "regular" });
}
function yt(t) {
  return w(at, {
    get percent() {
      return t.slot.percent();
    },
  });
}
function vt() {
  return w(ot, { type: "empty" });
}
var wt = "AnimatedBuff_buffImgContainer_cf5ed22e",
  xt = "AnimatedBuff_buffIcon_a798f3c3",
  Ct = "AnimatedBuff_burstImage_488995",
  _t = o("<div></div>");
function bt(e) {
  let r, a, o;
  const i = M(),
    d = M();
  return w(T, {
    onEnter: function () {
      const t = r,
        e = a,
        n = o;
      t &&
        e &&
        n &&
        ((t.style.transform = "scale(1)"),
        (t.style.opacity = "1"),
        i.tween(800, (t) => {
          if (t <= 0.8) {
            const r = t / 0.8;
            ((e.style.transform = `scale(${0.5 + 0.5 * r})`),
              (e.style.opacity = String(f(0, 1, 0.6 * (1 - r)))));
          } else if (t <= 0.9) {
            const r = (t - 0.8) / 0.1;
            ((e.style.transform = `scale(${1 + 0.1 * r})`), (e.style.opacity = "1"));
          } else {
            const r = (t - 0.9) / 0.1;
            ((e.style.transform = `scale(${1.1 - 0.1 * r})`), (e.style.opacity = "1"));
          }
          if (t <= 0.8) ((n.style.opacity = "0"), (n.style.transform = "scale(1)"));
          else {
            const e = (t - 0.8) / 0.2;
            ((n.style.transform = `scale(${1 + 0.2 * e})`),
              (n.style.opacity = String(f(0, 1, 0.6 * (1 - e)))));
          }
        }));
    },
    onExit: function (t) {
      const e = r;
      if (!e) return t();
      d.tween(
        400,
        (t) => {
          const r = 1 - 0.3 * t,
            n = 1 - t;
          ((e.style.transform = `scale(${r})`), (e.style.opacity = String(n)));
        },
        { onDone: t },
      );
    },
    get children() {
      return w(l, {
        get when() {
          return e.active;
        },
        get children() {
          var i = _t();
          return (
            "function" == typeof r ? h(r, i) : (r = i),
            E(i, "top", "121rem"),
            E(i, "left", "121rem"),
            s(
              i,
              w(Z, {
                ref(t) {
                  "function" == typeof a ? a(t) : (a = t);
                },
                get class() {
                  return xt;
                },
                get path() {
                  return `battle.shell_calibration.${e.type}`;
                },
              }),
              null,
            ),
            s(
              i,
              w(Z, {
                ref(t) {
                  "function" == typeof o ? o(t) : (o = t);
                },
                get class() {
                  return Ct;
                },
                get path() {
                  return `battle.shell_calibration.${e.type}_eff`;
                },
                "aria-hidden": "true",
              }),
              null,
            ),
            t(() => n(i, wt)),
            i
          );
        },
      });
    },
  });
}
var It = o("<div></div>");
function Mt(e) {
  const r = F();
  return w(j, {
    get max() {
      return r.clipCapacity();
    },
    get restAmmo() {
      return r.totalAmmo();
    },
    get children() {
      var a = It();
      return (
        E(a, "width", "194rem"),
        E(a, "height", "194rem"),
        s(
          a,
          w(bt, {
            get active() {
              return r.stateIs("nonPenetrationBonus");
            },
            type: "penetration",
          }),
          null,
        ),
        s(
          a,
          w(bt, {
            get active() {
              return r.stateIs("penetrationBonus");
            },
            type: "damage",
          }),
          null,
        ),
        s(a, w(ct, {}), null),
        t(() => n(a, u(e.class, z))),
        a
      );
    },
  });
}
export { Mt as default };
