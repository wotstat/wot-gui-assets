import {
  $ as e,
  F as t,
  H as r,
  I as a,
  K as s,
  L as n,
  M as i,
  O as o,
  P as u,
  Q as c,
  S as g,
  T as l,
  U as d,
  W as v,
  Y as f,
  Z as _,
  a as h,
  at as m,
  ct as p,
  et as b,
  it as E,
  ot as w,
  z as y,
} from "./lib.js";
import { n as S } from "../main/bundle.js";
import { t as A } from "./vendor.js";
var C = (function (e) {
    return (
      (e.NOT_MARKED = "notMarked"),
      (e.INCREASE = "increase"),
      (e.DECREASE_DELAY = "decreaseDelay"),
      (e.DECREASE = "decrease"),
      (e.FULL = "full"),
      e
    );
  })({}),
  M = "FadeLayer_layer_f3892220",
  R = r("<div></div>");
function T(r) {
  const [a, n] = b(p(() => r.visible)),
    [o, u] = b(!1);
  return (
    _(
      E(
        () => r.visible,
        (e) => {
          if (e) (n(!0), requestAnimationFrame(() => u(!0)));
          else {
            u(!1);
            const e = setTimeout(() => n(!1), 300);
            m(() => clearTimeout(e));
          }
        },
      ),
    ),
    f(s, {
      get when() {
        return a();
      },
      get children() {
        var a = R();
        return (
          e(
            (e) => {
              var s = i(r.class, M),
                n = r.imageUrl,
                u = o() ? "1" : "0";
              return (
                s !== e.e && t(a, (e.e = s)),
                n !== e.t && y(a, "background-image", (e.t = n)),
                u !== e.a && y(a, "opacity", (e.a = u)),
                e
              );
            },
            { e: void 0, t: void 0, a: void 0 },
          ),
          a
        );
      },
    })
  );
}
function U(e) {
  return [
    f(T, {
      get class() {
        return e.class;
      },
      get imageUrl() {
        return e.imageUrl(!0);
      },
      get visible() {
        return n(() => !!e.shown)() && !e.active;
      },
    }),
    f(T, {
      get class() {
        return e.class;
      },
      get imageUrl() {
        return e.imageUrl(!1);
      },
      get visible() {
        return n(() => !!e.shown)() && e.active;
      },
    }),
  ];
}
var $ = "Buffs_b15ee87a",
  D = "Buffs_buff_f890e076",
  B = "Buffs_iconSlot_79813f38",
  P = "Buffs_icon_d7f39b",
  I = "Buffs_value_ae3ec80e",
  k = "Buffs_value__inactive_fc84a2d0",
  F = r("<div></div>"),
  L = r("<div><div></div><div></div></div>"),
  N = u.resolve("images");
function O(r) {
  return (
    (s = F()),
    a(
      s,
      f(v, {
        get each() {
          return r.buffs;
        },
        children: (s) => {
          return (
            (n = L()),
            (o = n.firstChild),
            (u = o.nextSibling),
            a(
              o,
              f(U, {
                get class() {
                  return P;
                },
                get active() {
                  return !r.inactive;
                },
                get shown() {
                  return r.shown;
                },
                imageUrl: (e) =>
                  ((e, t) =>
                    `url(${N.readOrEmpty(`battle.mechanics.menacing_gaze.progress.buff_${e}_${t ? "inactive" : "active"}`)})`)(
                    s.name,
                    e,
                  ),
              }),
            ),
            a(u, () => s.value),
            e(
              (e) => {
                var a = D,
                  s = B,
                  c = i(I, r.inactive && k),
                  g = r.shown ? "1" : "0";
                return (
                  a !== e.e && t(n, (e.e = a)),
                  s !== e.t && t(o, (e.t = s)),
                  c !== e.a && t(u, (e.a = c)),
                  g !== e.o && y(u, "opacity", (e.o = g)),
                  e
                );
              },
              { e: void 0, t: void 0, a: void 0, o: void 0 },
            ),
            n
          );
          var n, o, u;
        },
      }),
    ),
    e(() => t(s, i($, r.class))),
    s
  );
  var s;
}
var x = (e, t) =>
    `url(${u.resolve("images").readOrEmpty(`battle.mechanics.menacing_gaze.progress.${e}${t ? "_inactive" : ""}`)})`,
  j = "Pointer_77ee13ef",
  z = "Pointer_pointerImage_500cdfc6",
  K = r("<div></div>");
function Y(r) {
  return (
    (s = K()),
    a(
      s,
      f(U, {
        get class() {
          return z;
        },
        get active() {
          return !r.grayscale;
        },
        get shown() {
          return r.shown;
        },
        imageUrl: (e) => x("pointer", e),
      }),
    ),
    e(
      (e) => {
        var a = i(j, r.class),
          n = `rotate(${r.angle}deg)`,
          o = r.visible ? "1" : "0";
        return (
          a !== e.e && t(s, (e.e = a)),
          n !== e.t && y(s, "transform", (e.t = n)),
          o !== e.a && y(s, "opacity", (e.a = o)),
          e
        );
      },
      { e: void 0, t: void 0, a: void 0 },
    ),
    s
  );
  var s;
}
var W = "Sector_871b5a65",
  q = "Sector_sectorBgGroup_4a8c3213",
  G = "Sector_sectorBg_ae2033b7",
  H = "Sector_flash_5dde274d",
  Q = "Sector_track_59ceb91d",
  X = "Sector_fillClip_19e68d94",
  Z = "Sector_fillRotor_9651e695",
  J = "Sector_fill_3a5d60c2",
  V = r("<div><div></div></div>"),
  ee = r("<div></div>");
function te(r) {
  const n = () => 4.5 - 9 * r.fraction,
    u = c(() => r.fraction > 0),
    [g, l] = b(!1);
  let v;
  const h = (e) => {
    v = A(
      e,
      { scaleX: [0.5, 1, 1], opacity: [0, 1, 0] },
      { duration: 0.6, ease: "easeOut", times: [0, 0.25, 1] },
    );
  };
  let p;
  return (
    w(() => {
      p && (p.style.opacity = u() ? "1" : "0");
    }),
    _(
      E(
        u,
        (e) => {
          if (!p) return;
          r.shown && r.isFreshMark && e && o.sound("gui_abl_radar_stage_switch");
          const t = p;
          if (e)
            if (r.flashSuppressed) {
              const e = A(t, { opacity: 1 }, { duration: 0.3 });
              m(() => e.stop());
            } else {
              const e = A(t, { opacity: [0, 1, 1] }, { duration: 0.5 });
              l(!0);
              const r = setTimeout(() => l(!1), 600);
              m(() => {
                (clearTimeout(r), l(!1), e.stop(), v?.stop());
              });
            }
          else {
            const e = A(t, { opacity: 0 }, { duration: 0.3 });
            m(() => e.stop());
          }
        },
        { defer: !0 },
      ),
    ),
    (S = V()),
    (C = S.firstChild),
    "function" == typeof p ? d(p, C) : (p = C),
    a(
      C,
      f(U, {
        get class() {
          return G;
        },
        get active() {
          return !r.grayscale;
        },
        get shown() {
          return r.shown;
        },
        imageUrl: (e) => x("segment_bg", e),
      }),
    ),
    a(
      S,
      f(T, {
        get class() {
          return Q;
        },
        get imageUrl() {
          return x("progress_empty", !1);
        },
        get visible() {
          return r.shown;
        },
      }),
      null,
    ),
    a(
      S,
      f(s, {
        get when() {
          return u();
        },
        get children() {
          var s = V(),
            i = s.firstChild;
          return (
            a(
              i,
              f(U, {
                get class() {
                  return J;
                },
                get active() {
                  return !r.grayscale;
                },
                get shown() {
                  return r.shown;
                },
                imageUrl: (e) => x("progress_filled", e),
              }),
            ),
            e(
              (e) => {
                var r = X,
                  a = `rotate(${n()}deg)`,
                  o = Z,
                  u = `rotate(${-n()}deg)`;
                return (
                  r !== e.e && t(s, (e.e = r)),
                  a !== e.t && y(s, "transform", (e.t = a)),
                  o !== e.a && t(i, (e.a = o)),
                  u !== e.o && y(i, "transform", (e.o = u)),
                  e
                );
              },
              { e: void 0, t: void 0, a: void 0, o: void 0 },
            ),
            s
          );
        },
      }),
      null,
    ),
    a(
      S,
      f(s, {
        get when() {
          return g();
        },
        get children() {
          var r = ee();
          return (
            d(h, r),
            e(
              (e) => {
                var a = H,
                  s = x("flash", !1);
                return (
                  a !== e.e && t(r, (e.e = a)),
                  s !== e.t && y(r, "background-image", (e.t = s)),
                  e
                );
              },
              { e: void 0, t: void 0 },
            ),
            r
          );
        },
      }),
      null,
    ),
    e(
      (e) => {
        var a = i(W, r.class),
          s = `rotate(${r.rotation}deg)`,
          n = q;
        return (
          a !== e.e && t(S, (e.e = a)),
          s !== e.t && y(S, "transform", (e.t = s)),
          n !== e.a && t(C, (e.a = n)),
          e
        );
      },
      { e: void 0, t: void 0, a: void 0 },
    ),
    S
  );
  var S, C;
}
var re = "Progress_sector_9583d7b9",
  ae = "Progress_pointer_b51e09df",
  se = "Progress_buffs_51afc139",
  ne = "Progress_scaled_c13a5af",
  ie = "Progress_composition_f3d8e3de",
  oe = r("<div><div><div></div></div></div>");
function ue(r) {
  const s = c(() => {
      const e = r.progress * r.sectors,
        t = Math.min(r.sectors - 1, Math.max(0, Math.ceil(e) - 1));
      return 11 * ((r.sectors - 1) / 2 - t) + 4.5 - 9 * g(0, 1, e - t);
    }),
    n = h(),
    i = p(s),
    [o, u] = b(i);
  let l = i,
    d = i,
    v = !1;
  const [_, m] = b(!1),
    w = (e) => {
      ((l = e), u(e));
    };
  (e(
    E(
      () => r.target,
      (e) => {
        0 !== e && m(!0);
      },
      { defer: !0 },
    ),
  ),
    e(
      E(s, (e) => {
        if (((d = e), !v)) {
          if (Math.abs(e - l) <= 1) return (n.pause(), w(e), void m(!1));
          ((v = !0),
            n.run((e) => {
              const t = d - l,
                r = (30 * e) / 1e3;
              if (Math.abs(t) <= r) return (w(d), (v = !1), m(!1), void n.pause());
              w(l + Math.sign(t) * r);
            }));
        }
      }),
    ));
  const y = (e) => 11 * ((r.sectors - 1) / 2 - e);
  return (
    (S = oe()),
    (A = S.firstChild),
    (C = A.firstChild),
    a(
      C,
      () =>
        Array.from({ length: r.sectors }, (e, t) =>
          f(te, {
            get class() {
              return re;
            },
            index: t,
            get rotation() {
              return y(t);
            },
            get fraction() {
              return ((e) => g(0, 1, (y(e) + 4.5 - o()) / 9))(t);
            },
            get flashSuppressed() {
              return r.fading;
            },
            get grayscale() {
              return r.fading;
            },
            get shown() {
              return r.shown;
            },
            get isFreshMark() {
              return _();
            },
          }),
        ),
      null,
    ),
    a(
      C,
      f(Y, {
        get class() {
          return ae;
        },
        get angle() {
          return o();
        },
        get visible() {
          return r.progress > 0;
        },
        get grayscale() {
          return r.fading;
        },
        get shown() {
          return r.shown;
        },
      }),
      null,
    ),
    a(
      A,
      f(O, {
        get class() {
          return se;
        },
        get buffs() {
          return r.buffs;
        },
        get inactive() {
          return r.fading;
        },
        get shown() {
          return r.shown;
        },
      }),
      null,
    ),
    e(
      (e) => {
        var a = r.class,
          s = ie,
          n = ne;
        return (
          a !== e.e && t(S, (e.e = a)),
          s !== e.t && t(A, (e.t = s)),
          n !== e.a && t(C, (e.a = n)),
          e
        );
      },
      { e: void 0, t: void 0, a: void 0 },
    ),
    S
  );
  var S, A, C;
}
var ce = "Widget_progress_9915ebf8";
function ge() {
  const t = S(),
    r = h(l),
    [a, n] = b(0);
  return (
    e(
      E(
        () => [
          t.state(),
          t.progress(),
          t.timer.duration(),
          t.timer.startTimestamp(),
          t.stage(),
          t.stagesTotal(),
        ],
        ([e, t, a, s, i, o]) => {
          if ((m(() => r.pause()), o <= 0)) return void n(0);
          const u = (e) => g(0, 1, (i - 1 + e) / o);
          if (e !== C.INCREASE && e !== C.DECREASE) return void n(u(t));
          const c = e === C.INCREASE ? 1 : 0,
            l = r.now(),
            d = s + a;
          if (a <= 0 || d <= l) return void n(u(c));
          const v = g(0, 1, (l - s) / a),
            f = e === C.INCREASE ? v : 1 - v;
          (n(u(f)), r.tween(d - l, (e) => n(u(f + (c - f) * e))));
        },
      ),
    ),
    f(s, {
      get when() {
        return t.stagesTotal() > 0;
      },
      get children() {
        return f(ue, {
          get class() {
            return ce;
          },
          get sectors() {
            return t.stagesTotal();
          },
          get progress() {
            return a();
          },
          get target() {
            return t.targetId();
          },
          get fading() {
            return t.state() === C.DECREASE_DELAY || t.state() === C.DECREASE;
          },
          get shown() {
            return t.stagesTotal() > 0 && t.state() !== C.NOT_MARKED;
          },
          get buffs() {
            return t.buffs;
          },
        });
      },
    })
  );
}
export { ge as default };
