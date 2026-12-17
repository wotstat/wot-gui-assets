import { r as e } from "../chunks/rolldown-runtime.js";
import {
  $a as a,
  $o as t,
  $t as s,
  Ai as n,
  Ar as r,
  At as i,
  Br as l,
  Co as o,
  Da as c,
  Ds as d,
  Er as m,
  Es as u,
  Fa as _,
  Gi as f,
  Hi as p,
  Ho as b,
  Hr as h,
  Io as v,
  Ji as g,
  Jo as y,
  Kr as x,
  La as N,
  Li as j,
  M as I,
  Ma as w,
  Mi as A,
  Mr as C,
  Na as B,
  Ni as S,
  Nn as P,
  Oa as k,
  Oo as T,
  Or as E,
  P as D,
  Pi as H,
  Pn as O,
  Pr as V,
  Qa as z,
  Qi as W,
  Qo as M,
  Ra as G,
  Ri as $,
  Rr as L,
  Si as U,
  Sr as X,
  Ss as F,
  Ta as K,
  Ti as q,
  Tr as Q,
  Ts as Y,
  Tt as Z,
  Ua as J,
  Va as ee,
  Vr as ae,
  Wr as te,
  Xn as se,
  Yi as ne,
  Zi as re,
  Zo as ie,
  _ as le,
  _a as oe,
  _i as ce,
  _n as de,
  ar as me,
  b as ue,
  bi as _e,
  bn as fe,
  br as pe,
  c as be,
  ca as he,
  cr as ve,
  d as ge,
  di as ye,
  dr as xe,
  ea as Ne,
  f as je,
  fi as Ie,
  g as we,
  gr as Ae,
  h as Ce,
  ha as Be,
  hi as Se,
  hn as Re,
  ho as Pe,
  hr as ke,
  io as Te,
  j as Ee,
  jo as De,
  jr as He,
  ki as Oe,
  kn as Ve,
  kr as ze,
  kt as We,
  l as Me,
  m as Ge,
  mn as $e,
  mo as Le,
  mr as Ue,
  no as Xe,
  nr as Fe,
  ns as Ke,
  o as qe,
  or as Qe,
  os as Ye,
  ot as Ze,
  p as Je,
  pi as ea,
  pn as aa,
  qi as ta,
  qo as sa,
  ra as na,
  s as ra,
  sr as ia,
  st as la,
  tn as oa,
  to as ca,
  u as da,
  ua as ma,
  ur as ua,
  v as _a,
  wr as fa,
  ws as pa,
  x as ba,
  xo as ha,
  xs as va,
  y as ga,
  ya,
  yo as xa,
  yr as Na,
  yt as ja,
  zi as Ia,
  zn as wa,
  zo as Aa,
  zr as Ca,
} from "../chunks/lib.js";
import "../chunks/_wg-global-styles.js";
import { a as Ba, i as Sa, r as Ra } from "../chunks/vendor.js";
import { r as Pa } from "../chunks/enums.js";
/* empty css               */ import {
  _ as ka,
  a as Ta,
  c as Ea,
  d as Da,
  f as Ha,
  g as Oa,
  h as Va,
  i as za,
  l as Wa,
  m as Ma,
  n as Ga,
  o as $a,
  p as La,
  r as Ua,
  s as Xa,
  t as Fa,
  u as Ka,
  v as qa,
} from "../chunks/common.js";
import { n as Qa, t as Ya } from "../chunks/schedule_model.js";
import { n as Za, o as Ja, t as et } from "../chunks/rank_emblem.js";
import { t as at } from "../chunks/qualification_emblem.js";
import { t as tt } from "../chunks/get_division_name.js";
import { n as st, r as nt } from "../chunks/get_rank_name.js";
import { n as rt, t as it } from "../chunks/get_division_points_step.js";
var lt = e(pa()),
  ot = "BattleInfo_6333ab61",
  ct = "BattleInfo_group_161b6f97",
  dt = "BattleInfo_textString_835b074b",
  mt = "BattleInfo_group__teamKiller_78068d1",
  ut = "BattleInfo_killerAccount_3b86f16c",
  _t = "BattleInfo_vehicleName_d69bd77c",
  ft = "BattleInfo_commendations_731c9f38",
  pt = "BattleInfo_commendations_counter_aef426",
  bt = "BattleInfo_commendations_icon_55a703a8",
  ht = e(B()),
  vt = [1, 19],
  gt = [1, 10],
  yt = ({ className: e, finishReasonKey: a, status: t, modeName: s, arenaType: n, ...r }) => {
    const i = `battle_results.finish.reason.c_${a}${gt.includes(a) ? t : ""}`,
      l = vt.includes(n) ? `arenas.type.${s}.name` : `menu.loading.battleTypes.c_${n}`;
    return (0, ht.jsx)(ze, {
      ...r,
      upgradeLegacy: !0,
      path: "battle_results.common.arena.fullName",
      params: { 0: (0, ht.jsx)(ze, { path: l }), 1: (0, ht.jsx)(ze, { path: i }) },
      className: F(ct, e),
    });
  };
var xt = d.resolve("strings");
var Nt = (0, lt.forwardRef)(function (e, a) {
  return (0, ht.jsx)("div", {
    ...e,
    "data-name": "BattleInfo",
    ref: a,
    className: F(ot, e.className),
  });
});
((Nt.Arena = function ({ arenaName: e, className: a, ...t }) {
  return (0, ht.jsx)(ze, {
    className: F(ct, a),
    path: "battle_results.common.arena.nameAndMode",
    params: { 0: e, 1: (0, ht.jsx)(yt, { ...t }) },
  });
}),
  (Nt.StartTime = ({ startTime: e, className: a, ...t }) =>
    (0, ht.jsx)(ze, {
      ...t,
      className: F(ct, a),
      path: "battle_results.common.startTime",
      params: { 0: Y.formatDateTime(u.ShortDate, e), 1: Y.formatDateTime(u.ShortTime, e) },
    })),
  (Nt.Player = function ({
    className: e,
    vehicleLevel: a,
    vehicleType: t,
    vehicleName: n,
    userName: r,
    clan: i,
    teamKiller: l,
    vehicleTypeSize: o = s.sizes.x24x24,
    classNames: c,
    ...d
  }) {
    return (0, ht.jsx)(ze, {
      ...d,
      upgradeLegacy: !0,
      className: F(ct, l && mt, e),
      path: "battle_results.common.arena.fullName",
      params: {
        0: i
          ? (0, ht.jsx)(ze, {
              className: ut,
              path: "battle_results.common.player.nameWithClan",
              params: { name: r, clan: i },
            })
          : (0, ht.jsx)("span", { className: ut, children: r }),
        1: (0, ht.jsxs)("div", {
          className: F(_t, c?.vehicleName),
          children: [
            (0, ht.jsx)(oa, { value: a, className: F(dt, c?.vehicleLevel) }),
            (0, ht.jsx)(s, { className: c?.vehicleType, type: t, size: o }),
            n,
          ],
        }),
      },
    });
  }),
  (Nt.PlayerStatus = function ({
    className: e,
    deathReasonKey: a,
    killer: t,
    abandonBattle: s,
    ...n
  }) {
    const r = (function ({ deathReasonKey: e, abandonBattle: a }) {
      return a ? "prematureLeave" : -1 === e ? "alive" : `dead${e}`;
    })({ deathReasonKey: a, abandonBattle: s });
    if (
      (t.username || t.fakeUsername) &&
      !s &&
      -1 !== a &&
      (function (e) {
        return Boolean(xt.read(`battle_results.common.vehicleState.${e}_with_killername`));
      })(r)
    ) {
      const a = t.anonymizer ? t.fakeUsername : t.username;
      return (0, ht.jsx)(ze, {
        ...n,
        className: F(ct, t.teamKiller && mt, e),
        path: `battle_results.common.vehicleState.${r}_with_killername`,
        params: {
          killername: t.clanAbbreviation
            ? (0, ht.jsx)(ze, {
                className: ut,
                path: "battle_results.common.player.nameWithClan",
                params: { name: a, clan: t.clanAbbreviation },
              })
            : (0, ht.jsx)("span", { className: ut, children: a }),
        },
      });
    }
    return (0, ht.jsx)(ze, {
      ...n,
      className: F(ct, e),
      path: `battle_results.common.vehicleState.${r}`,
    });
  }),
  (Nt.CommendationScore = function ({ commendationsReceived: e }) {
    const a = e > 0,
      t = d.resolve("strings"),
      s =
        1 === e
          ? "battle_results.comms.likes.pbs.tooltip.bodySingle"
          : "battle_results.comms.likes.pbs.tooltip.body",
      n = A({
        header: t.readOrEmpty("battle_results.comms.likes.pbs.tooltip.header"),
        body: t.readOrEmpty(s).replace("{{var}}", e.toString()),
      });
    return a
      ? (0, ht.jsxs)("div", {
          ...n,
          className: F(ct, ft),
          children: [
            (0, ht.jsx)("div", { className: pt, children: e }),
            (0, ht.jsx)("div", { className: bt }),
          ],
        })
      : null;
  }));
var jt = "AnimatedValue_d9f4b2f0",
  It = "AnimatedValue_animatedValue_4c490d83",
  wt = va.cubicBezier(0.33, 0, 0.25, 1);
function At(e) {
  return {
    enterElements: document.querySelectorAll(`.js-animated-value-${e}-enter`),
    leftElements: document.querySelectorAll(`.js-animated-value-${e}-leave`),
  };
}
function Ct({ value: e, transition: a, children: t, className: s, classNames: n }) {
  const r = (0, lt.useMemo)(ka, []),
    i = W(e, {
      ...a,
      initial: { opacity: 1, y: "0rem", ...a?.initial },
      from: { opacity: 0, y: "-5rem", ...a?.from },
      enter: () => ({
        opacity: 1,
        y: "0rem",
        delay: 330,
        config: { easing: wt, duration: 330 },
        onStart: () => {
          const { enterElements: e, leftElements: a } = At(r);
          (e.forEach((e) => {
            e instanceof HTMLElement && ((e.style.width = "auto"), (e.style.position = "relative"));
          }),
            a.forEach((e) => {
              e instanceof HTMLElement && (e.style.position = "absolute");
            }));
        },
        ...a?.enter,
      }),
      leave: () => ({
        top: 0,
        left: 0,
        opacity: 0,
        y: "5rem",
        config: { easing: wt, duration: 330 },
        onStart: () => {
          let e = 0;
          const { enterElements: a, leftElements: t } = At(r);
          (t.forEach((a) => {
            a instanceof HTMLElement &&
              ((e = Math.max(e, a.offsetWidth)), (a.style.position = "relative"));
          }),
            a.forEach((a) => {
              a instanceof HTMLElement &&
                ((a.style.width = `${e}px`), (a.style.position = "absolute"));
            }));
        },
        ...a?.leave,
      }),
    });
  return (0, ht.jsx)("div", {
    className: F(jt, s),
    children: i((a, s) => {
      const i = 0 === a.opacity.get() && !1 === a.opacity.isAnimating;
      return (0, ht.jsx)(f.div, {
        className: F(It, `js-animated-value-${r}-${e === s ? "enter" : "leave"}`, n?.animatedValue),
        style: { ...a, position: i ? "absolute" : "relative" },
        children: t(s),
      });
    }),
  });
}
var Bt = { idle: "idle", progress: "progress", waiting: "waiting" },
  St = (0, lt.createContext)(null);
function Rt({ read: e, shownNotificationSize: a, bubbleCounter: t, notification: s }) {
  return void 0 === s ? t : e || 0 === a ? 1 : t + 1;
}
function Pt() {
  const e = (0, lt.useContext)(St);
  if (null === e)
    throw new Error(
      "You can use the notifications context hooks only with the NotificationsProvider component",
    );
  return e;
}
var kt = {
    valueContainer: "Bubble_valueContainer_8b7ced74",
    valueContainer__medium: "Bubble_valueContainer__medium_a9175d93",
    value: "Bubble_value_5eacd6f5",
    value__medium: "Bubble_value__medium_3232d6e8",
    fadeIn: "Bubble_fadeIn_fdf0621f",
    fadeInThreeQuarters: "Bubble_fadeInThreeQuarters_fdf0621f",
    fadeInHalf: "Bubble_fadeInHalf_fdf0621f",
    fadeOut: "Bubble_fadeOut_fdf0621f",
    fadeInWithScale: "Bubble_fadeInWithScale_fdf0621f",
    slideUp: "Bubble_slideUp_fdf0621f",
    scale: "Bubble_scale_fdf0621f",
    raysAppearance: "Bubble_raysAppearance_fdf0621f",
    rotate: "Bubble_rotate_fdf0621f",
    "reverse-rotate": "Bubble_reverse-rotate_fdf0621f",
    glowAppearance: "Bubble_glowAppearance_fdf0621f",
    highlightAppearance: "Bubble_highlightAppearance_fdf0621f",
    blink: "Bubble_blink_fdf0621f",
    slideUpIn: "Bubble_slideUpIn_fdf0621f",
  },
  Tt = va.cubicBezier(0.75, 0, 0.67, 1),
  Et = va.cubicBezier(0.33, 0, 0.25, 1);
function Dt(e, a) {
  return "number" == typeof e
    ? (function (e, a) {
        return e > a
          ? (0, ht.jsx)(ze, {
              path: "common.valuePlus",
              params: { value: Y.formatNumber("integral", a) },
            })
          : Y.formatNumber("integral", e);
      })(e, a)
    : e;
}
var Ht = (0, lt.memo)(function ({ size: e, className: a, classNames: t, target: s, ...n }) {
    const { state: r, items: i } = Pt(),
      l = q(),
      o = r.value === Bt.progress || (r.value === Bt.waiting && !1 === r.read),
      d = c({ value: He.small }, { medium: { value: He.medium } }),
      m = (0, lt.useMemo)(
        () => ({
          ...n?.rootTransition,
          initial: { opacity: 0, y: "-5rem", ...n?.rootTransition?.initial },
          from: { opacity: 0, y: "-5rem", ...n?.rootTransition?.from },
          enter: {
            opacity: 1,
            y: "0",
            delay: 0,
            config: { easing: Tt, duration: 330 },
            onRest: () => {
              o && l.play("notificationBubbleAppeared", { target: s || "mission-progress:bubble" });
            },
            ...n.rootTransition?.enter,
          },
          leave: { opacity: 0, y: "0", delay: 0, config: { duration: 330, easings: Et } },
        }),
        [s, n.rootTransition, l, o],
      ),
      u = (0, lt.useMemo)(
        () => ({
          ...n?.countTransition,
          initial: { opacity: 1, y: "0", ...n?.countTransition?.initial },
          from: { opacity: 0, y: "-5rem" },
          enter: {
            opacity: 1,
            y: "0",
            config: { easing: Et, duration: 170 },
            delay: 170,
            onRest: () => {
              l.play("notificationBubbleAppeared", { target: s || "mission-progress:bubble" });
            },
            ...n?.countTransition?.enter,
          },
          leave: {
            opacity: 0,
            y: "5rem",
            delay: 0,
            config: { easing: Et, duration: 170 },
            ...n?.countTransition?.leave,
          },
        }),
        [n.countTransition, l, s],
      );
    return (0, ht.jsx)(Ct, {
      value: o,
      transition: m,
      className: a,
      children: (a) =>
        a &&
        (0, ht.jsx)(E.Root, {
          children: (0, ht.jsx)("div", {
            className: F(
              kt.valueContainer,
              kt[`valueContainer__${e ?? d.value}`],
              t?.valueContainer,
            ),
            children: (0, ht.jsx)(Ct, {
              value: r.bubbleCounter >= i.length ? i.length : r.bubbleCounter,
              transition: u,
              children: (a) =>
                (0, ht.jsx)("div", {
                  className: F(kt.value, kt[`value__${e ?? d.value}`], t?.value),
                  children: Dt(a, 99),
                }),
            }),
          }),
        }),
    });
  }),
  Ot = "Items_9477a756",
  Vt = "Items_animatedValue_c7d2e119",
  zt = "Items_plug_a7a8cadf",
  Wt = va.cubicBezier(0.75, 0, 0.67, 1),
  Mt = va.cubicBezier(0.1, 0, 0.9, 1),
  Gt = va.cubicBezier(0.33, 0, 0.25, 1),
  $t = x("NotificationItem", Ot),
  Lt = (0, lt.memo)(function ({ transition: e, ...a }) {
    const { items: t, state: s } = Pt(),
      n = W(s.currentNotification, {
        ...e,
        key: s.currentNotification,
        initial: { opacity: 0, y: "-5rem", x: "-50%", ...e?.initial },
        from: { opacity: 0, y: "-5rem", x: "-50%", ...e?.from },
        enter: [
          { opacity: 1, y: "0", x: "-50%", config: { easing: Wt, duration: 330 }, ...e?.enter },
          { y: "2rem", x: "-50%", opacity: 1, config: { duration: 800, easing: Mt } },
        ],
        leave: {
          y: s.value === Bt.idle ? "0" : "5rem",
          x: "-50%",
          opacity: 0,
          config: {
            duration: s.value === Bt.idle ? 330 : 170,
            easing: s.value === Bt.idle ? Gt : Wt,
          },
        },
      });
    return (0, ht.jsxs)($t, {
      ...a,
      children: [
        (0, ht.jsx)("div", {
          className: zt,
          children: s.currentNotification || t[t.length - 1]?.item,
        }),
        n((e, a) => (0, ht.jsx)(f.div, { className: Vt, style: e, children: a })),
      ],
    });
  }),
  Ut = {
    states: Bt,
    Bubble: Ht,
    Items: Lt,
    Provider: function ({ items: e, children: a }) {
      const [t, s] = (0, lt.useState)(() => ({
          read: !1,
          value: Bt.idle,
          bubbleCounter: 1,
          currentNotification: void 0,
          shownNotifications: new Set(),
        })),
        n = (0, lt.useMemo)(
          () => e.some(({ id: e }) => !1 === t.shownNotifications.has(e)),
          [e, t.shownNotifications],
        );
      ma(
        () => {
          s((a) => {
            const t = e.find(({ id: e }) => !1 === a.shownNotifications.has(e));
            return {
              ...a,
              read: !1,
              currentNotification: t?.item,
              shownNotifications:
                void 0 !== t ? z(a.shownNotifications, t.id) : a.shownNotifications,
              bubbleCounter: void 0 !== t ? a.bubbleCounter + 1 : a.bubbleCounter,
            };
          });
        },
        t.value === Bt.progress && void 0 !== t.currentNotification ? 1130 : void 0,
      );
      const r = (0, lt.useMemo)(
        () => ({
          start() {
            s((a) => {
              if (a.value === Bt.progress || 0 === e.length) return a;
              const t = e.find(({ id: e }) => !1 === a.shownNotifications.has(e));
              return {
                ...a,
                read: !1,
                currentNotification: t?.item,
                shownNotifications:
                  void 0 !== t ? z(a.shownNotifications, t.id) : a.shownNotifications,
                value: Bt.progress,
                bubbleCounter: Rt({
                  notification: t,
                  read: a.read,
                  shownNotificationSize: a.shownNotifications.size,
                  bubbleCounter: a.bubbleCounter,
                }),
              };
            });
          },
          read() {
            s((a) => ({
              ...a,
              value: Bt.idle,
              read: !0,
              currentNotification: void 0,
              shownNotifications: new Set(e.map((e) => e.id)),
            }));
          },
          wait() {
            s((e) =>
              e.value === Bt.waiting ? e : { ...e, value: Bt.waiting, currentNotification: void 0 },
            );
          },
        }),
        [e],
      );
      ((0, lt.useEffect)(() => {
        t.value === Bt.waiting && n && r.start();
      }, [r, t.value, n]),
        (0, lt.useEffect)(() => {
          void 0 === t.currentNotification && t.value === Bt.progress && !1 === n && r.wait();
        }, [t.currentNotification, t.value, r, n]));
      const i = (0, lt.useMemo)(
        () => ({ state: t, items: e, controls: r, hasUnreadNotifications: n }),
        [e, t, r, n],
      );
      return (0, ht.jsx)(St.Provider, { value: i, children: a });
    },
  },
  Xt = {
    initial: "initial",
    navigation: "navigation",
    battleStatus: "battleStatus",
    progressBarDelta: "progressBarDelta",
    first: "first",
    second: "second",
    third: "third",
    fourth: "fourth",
    fifth: "fifth",
    sixth: "sixth",
    immediate: "immediate",
  },
  Ft = va.cubicBezier(0.33, 0, 0.25, 1),
  Kt = (0, lt.createContext)(null);
function qt() {
  const e = (0, lt.useContext)(Kt);
  if (null === e)
    throw new Error(
      "You can use the animation context hooks only with the AnimationProvider component",
    );
  return e;
}
function Qt({ children: e, hasProgressAnimation: a }) {
  const [t, s] = (0, lt.useState)(Xt.initial),
    [n, r] = (0, lt.useState)(new Set()),
    [i, l] = (0, lt.useState)(!1),
    [o, c] = (0, lt.useState)(!1),
    d = j(),
    m = q(),
    { active: u } = D(),
    _ = ne(),
    f = ne(),
    p = ne(),
    b = ne(),
    h = ne(),
    v = ne(),
    g = ne(),
    y = ne(),
    x = ne(),
    N = (0, lt.useCallback)(
      function (e) {
        s(e);
      },
      [s],
    );
  ((0, lt.useEffect)(() => {
    t === Xt.immediate && r(new Set(Object.values(Xt)));
  }, [t]),
    (0, lt.useEffect)(() => {
      switch (t) {
        case Xt.immediate:
          return (
            _.start({ y: "0", opacity: 1, immediate: !0 }),
            f.start({ opacity: 1, y: "0", immediate: !0 }),
            p.start({ maskSize: "100% 100%", immediate: !0 }),
            b.start({ opacity: 1, y: "0", immediate: !0 }),
            h.start({ opacity: 1, y: "0", immediate: !0 }),
            v.start({ opacity: 1, immediate: !0 }),
            y.start({ maskSize: "100% 100%", immediate: !0 }),
            x.start({ opacity: 1, immediate: !0 }),
            void g.start({ opacity: 1, immediate: !0 })
          );
        case Xt.initial:
          return (
            m.play("showBattleResult", { target: "animation-context" }),
            void s(u === qa.overview ? Xt.navigation : Xt.immediate)
          );
        case Xt.navigation:
          return void _.start({
            y: "0",
            opacity: 1,
            config: { duration: 400, easing: Ft },
            onRest: () => {
              (s(Xt.battleStatus), r((e) => z(e, Xt.navigation)));
            },
          });
        case Xt.battleStatus:
          return void f.start({
            opacity: 1,
            y: "0",
            config: { duration: 800, easing: Ft },
            onRest: () => {
              (s(a ? Xt.progressBarDelta : Xt.first), r((e) => z(e, Xt.battleStatus)));
            },
          });
        case Xt.progressBarDelta:
          return void d.run(() => {
            (s(Xt.first), r((e) => z(e, Xt.progressBarDelta)));
          }, 1300);
        case Xt.first:
          return (s(Xt.second), void r((e) => z(e, Xt.first)));
        case Xt.second:
          return (
            p.start({
              maskSize: "100% 100%",
              config: { duration: 400, easing: Ft },
              onRest: () => {
                r((e) => z(e, Xt.second));
              },
            }),
            void d.run(() => {
              (s(Xt.third), d.clear());
            }, 280)
          );
        case Xt.third:
          return (
            b.start({ opacity: 1, y: "0", config: { duration: 400, easing: Ft } }),
            h.start({ opacity: 1, y: "0", config: { duration: 400, easing: Ft } }),
            v.start({
              opacity: 1,
              config: { duration: 400, easing: Ft },
              onRest: () => {
                r((e) => z(e, Xt.third));
              },
            }),
            void d.run(() => {
              (s(Xt.fourth), d.clear());
            }, 280)
          );
        case Xt.fourth:
          return (
            y.start({
              maskSize: "100% 100%",
              config: { duration: 400, easing: Ft },
              onRest: () => {
                r((e) => z(e, Xt.fourth));
              },
            }),
            void d.run(() => {
              (s(Xt.fifth), d.clear());
            }, 120)
          );
        case Xt.fifth:
          (x.start({ opacity: 1, config: { duration: 400, easing: Ft } }),
            g.start({
              opacity: 1,
              config: { duration: 400, easing: Ft },
              onRest: () => {
                r((e) => z(e, Xt.fifth));
              },
            }));
          break;
        default:
          return;
      }
    }, [u, t, m, d, g, N, n, a]));
  const I = (0, lt.useMemo)(
    () => ({
      hasProgressAnimation: a,
      step: t,
      handleStep: N,
      completedSteps: n,
      allMedalsAnimated: i,
      bonusRef: h,
      hintKeyRef: v,
      dividerRef: p,
      battleInfoRef: g,
      navigationRef: _,
      battleStatusRef: f,
      overlayDividerRef: y,
      earnedCurrenciesRef: b,
      personalEfficiencyRef: x,
      setAllMedalsAnimated: l,
      setAllCurrenciesAniamted: c,
      readyForNotifications: i && o && n.has(Xt.fifth),
    }),
    [a, t, N, i, o, n],
  );
  return (0, ht.jsx)(Kt.Provider, { value: I, children: e });
}
var Yt = "BattleInfo_group_161b6f97",
  Zt = [1, 19],
  Jt = ({ className: e, finishReasonKey: a, status: t, modeName: s, arenaType: n, ...r }) => {
    const i = `battle_results.finish.reason.c_${a}${t}`,
      l = Zt.includes(n) ? `arenas.type.${s}.name` : `menu.loading.battleTypes.c_${n}`;
    return (0, ht.jsx)(ze, {
      ...r,
      upgradeLegacy: !0,
      path: "battle_results.common.arena.fullName",
      params: { 0: (0, ht.jsx)(ze, { path: l }), 1: (0, ht.jsx)(ze, { path: i }) },
      className: F(Yt, e),
    });
  };
function es({ arenaName: e, className: a, ...t }) {
  return (0, ht.jsx)(ze, {
    className: F(Yt, a),
    path: "battle_results.common.arena.nameAndMode",
    params: { 0: e, 1: (0, ht.jsx)(Jt, { ...t }) },
  });
}
var as = "Divider_80a19f4b";
function ts({ classNames: e }) {
  return (0, ht.jsx)("div", {
    className: F(as, e?.base),
    children: (0, ht.jsx)(l, {
      className: e?.image,
      width: "100%",
      height: "100%",
      path: "post_battle.row_divider",
      fit: "cover",
    }),
  });
}
var ss = "Header_content_b9e0be90",
  ns = "Header_title_91e5448a",
  rs = "Header_divider_eb019c6",
  is = "Header_dividerImage_19f6e11",
  ls = x("Header", "Header_70aa1da5"),
  os = (0, lt.forwardRef)(({ title: e, children: a, classNames: t, ...s }, n) => {
    const r = d.resolve("strings");
    return (0, ht.jsxs)(ls, {
      ...s,
      ref: n,
      children: [
        (0, ht.jsxs)("div", {
          className: F(ss, t?.content),
          children: [
            (0, ht.jsx)("div", {
              className: F(ns, t?.title),
              children: Y.toUpperCase(r.readOrEmpty(e)),
            }),
            a,
          ],
        }),
        (0, ht.jsx)(ts, { classNames: { base: F(rs, t?.divider), image: is } }),
      ],
    });
  }),
  cs = (0, lt.forwardRef)((e, a) =>
    (0, ht.jsx)(os, { ...e, title: "battle_results.details.xp", ref: a }),
  ),
  ds = (e) => {
    const [a, t] = (0, lt.useState)(!1);
    return (
      (0, lt.useEffect)(() => {
        const a = () => {
            const [a, s] = e.getBounds(),
              n = e.animationScroll.scrollPosition.get(),
              r = e.contentRef.current;
            if (r) {
              if (0 === s) return ((r.style.mask = "none"), void t(!0));
              const e = (n / s) * 10;
              ((r.style.mask = `linear-gradient(to bottom, transparent 0%, rgba(0, 0, 0, 1) ${e}%, rgba(0, 0, 0, 1) ${90 + e}%, transparent 100%)`),
                t(!0));
            }
          },
          s = e.events.on("change", a),
          n = e.events.on("resizeHandled", a),
          r = e.events.on("recalculateContent", a);
        return (
          a(),
          () => {
            (s(), n(), r());
          }
        );
      }, [e]),
      a
    );
  },
  ms = "IncomeStatement_c4136bc5",
  us = "IncomeStatement_verticalBar_5fb90511",
  _s = "IncomeStatement_scrollWrapper_ce2dde41",
  fs = "IncomeStatement_scrollContent_31153602",
  ps = "IncomeStatement_scrollContent__initialized_ce1144d0",
  bs = x("CreditsIncomeStatement"),
  hs = ({ children: e }) => {
    const a = ds(fe().api);
    return (0, ht.jsx)($e, { classNames: { wrapper: _s, content: F(fs, a && ps) }, children: e });
  },
  vs = (0, lt.forwardRef)(({ children: e, className: a, scrollable: t, ...s }, n) =>
    (0, ht.jsx)(bs, {
      className: F(ms, a),
      ...s,
      ref: n,
      children: t
        ? (0, ht.jsxs)(aa, {
            children: [
              (0, ht.jsx)(hs, { children: e }),
              (0, ht.jsx)(de, { classNames: { base: us } }),
            ],
          })
        : e,
    }),
  ),
  gs = "freeXP",
  ys = "credits",
  xs = "gold",
  Ns = "originalCrystals",
  js = "eventCrystals",
  Is = "autoEquipCrystals",
  ws = "totalCrystals",
  As = "originalXP",
  Cs = "achievementXP",
  Bs = "originalXPPenalty",
  Ss = "igrBonusXP",
  Rs = "firstWinXP",
  Ps = "additionalBonusXP",
  ks = "boostersXP",
  Ts = "petSystemBonusXP",
  Es = "tacticalTrainingXP",
  Ds = "holidayOpsXP",
  Hs = "eventXP",
  Os = "referralBonusXP",
  Vs = "premiumVehicleXP",
  zs = "squadBonusXP",
  Ws = "squadPenaltyXP",
  Ms = "wotPlusBonusXP",
  Gs = "wotPlusProBoostXP",
  $s = "totalXP",
  Ls = "originalFreeXP",
  Us = "achievementFreeXP",
  Xs = "igrBonusFreeXP",
  Fs = "firstWinFreeXP",
  Ks = "additionalBonusFreeXP",
  qs = "boostersFreeXP",
  Qs = "militaryManeuversFreeXP",
  Ys = "holidayOpsFreeXP",
  Zs = "eventFreeXP",
  Js = "premiumVehicleFreeXP",
  en = "wotPlusBonusFreeXP",
  an = "wotPlusProBoostFreeXP",
  tn = "freeXpPiggyBank",
  sn = "totalFreeXP",
  nn = "baseEarnedCredits",
  rn = "squadBonusCredits",
  ln = "achievementCredits",
  on = "boostersCredits",
  cn = "petSystemBonusCredits",
  dn = "battlePaymentsCredits",
  mn = "eventPaymentsCredits",
  un = "referralBonusCredits",
  _n = "holidayOpsCredits",
  fn = "wotPlusBonusCredits",
  pn = "wotPlusProBoostCredits",
  bn = "friendlyFirePenaltyCredits",
  hn = "friendlyFireCompensationCredits",
  vn = "piggyBankCredits",
  gn = "autoRepairCredits",
  yn = "autoLoadCredits",
  xn = "autoEquipCredits",
  Nn = "intermediateTotalCredits",
  jn = "totalCredits",
  In = "goldEventPayments",
  wn = "goldPiggyBank",
  An = "intermediateTotalGold",
  Cn = "totalGold",
  Bn = "aogasFactor",
  Sn = "deserterViolation",
  Rn = "afkViolation",
  Pn = "suicideViolation",
  kn = new Set([Bs, Ts, Os, zs, Ws, Es]),
  Tn = new Set([Qs, tn]),
  En = new Set([nn, rn, ln, on, dn, un, cn, _n, fn, pn, Sn, Pn, Rn, bn, hn, Bn, gn, yn, xn]),
  Dn = {
    [Cs]: Us,
    [Ps]: Ks,
    [Rn]: Rn,
    [Bn]: Bn,
    [ks]: qs,
    [Sn]: Sn,
    [Ds]: Ys,
    [Hs]: Zs,
    [Rs]: Fs,
    [Ss]: Xs,
    [As]: Ls,
    [Vs]: Js,
    [Pn]: Pn,
    [$s]: sn,
    [Ms]: en,
    [Gs]: an,
  },
  Hn = { [mn]: In, [Nn]: An, [vn]: wn, [jn]: Cn },
  On = [Ns, js, Is, ws],
  Vn = [
    As,
    Ls,
    Cs,
    Us,
    Bs,
    Ss,
    Xs,
    Rs,
    Fs,
    Ps,
    Ks,
    ks,
    qs,
    Ts,
    Es,
    Qs,
    Ds,
    Ys,
    Hs,
    Zs,
    Os,
    Vs,
    Js,
    zs,
    Ws,
    Bn,
    Ms,
    en,
    Gs,
    an,
    Sn,
    Pn,
    Rn,
    $s,
    sn,
    tn,
  ],
  zn = [
    nn,
    rn,
    ln,
    on,
    cn,
    dn,
    mn,
    In,
    un,
    _n,
    fn,
    pn,
    Sn,
    Pn,
    Rn,
    bn,
    hn,
    Bn,
    Nn,
    An,
    gn,
    yn,
    xn,
    jn,
    Cn,
    vn,
    wn,
  ],
  Wn = new Set([ws, As, Ls, $s, sn, nn, Nn, An, gn, yn, xn, jn, Cn, vn, wn]),
  Mn = new Set([jn, Cn, An, Nn]),
  Gn = "multiplier",
  $n = "firstWinMultiplier",
  Ln = "fractionalMultiplier",
  Un = "percent",
  Xn = "plus",
  Fn = {
    [Ss]: Gn,
    [Xs]: Gn,
    [Rs]: $n,
    [Fs]: $n,
    [Ps]: Gn,
    [Ks]: Gn,
    [Bn]: Ln,
    [Sn]: Un,
    [Pn]: Un,
    [Rn]: Un,
    [vn]: Xn,
    [wn]: Xn,
  };
function Kn(e) {
  const a = Number(e.trim());
  return Number.isNaN(a)
    ? (console.error(`Invalid referral factor: "${e}" is not a number.`), 0)
    : Math.round(100 * a);
}
function qn(e) {
  const a = Number(e.trim());
  return Number.isNaN(a) ? (console.error(`Invalid percent bonus: "${a}" is not a number.`), 0) : a;
}
function Qn(e) {
  return Wn.has(e.paramName);
}
function Yn(e) {
  return "True" === e?.recordsItemsDetails?.hasAogasFine;
}
function Zn(e) {
  return "True" === e?.recordsItemsDetails?.isEnabled;
}
var Jn = { [As]: Qn, [Ls]: Qn, [$s]: Qn, [sn]: Qn, [Bn]: Yn, [Ms]: Zn, [en]: Zn },
  er = {
    [nn]: Qn,
    [Nn]: Qn,
    [An]: Qn,
    [gn]: Qn,
    [yn]: Qn,
    [xn]: Qn,
    [jn]: Qn,
    [Cn]: Qn,
    [Bn]: Yn,
    [fn]: Zn,
    [vn]: Qn,
  };
function ar(e) {
  return !1 !== Mn.has(e.paramName) && 0 === e.standard.gold && 0 === e.premium.gold;
}
var tr = { [Nn]: (e) => !1 === ar(e), [jn]: (e) => !1 === ar(e), [vn]: (e, a) => a },
  sr = { xp: "library.xp", [gs]: "library.freeXp", [ys]: "library.credits", [xs]: "library.gold" },
  nr = [Bn, Sn, Rn, Pn];
function rr(e) {
  return "xp" === e ? "library.x2_combatExp" : "library.x2_combatFreeExp";
}
var ir = {
  [Ss]: (e) => "library.x2_combatExp",
  [Xs]: (e) => "library.x2_combatExp",
  [Rs]: rr,
  [Fs]: rr,
  [Ps]: rr,
  [Ks]: rr,
};
function lr(e, a) {
  if (void 0 === a || nr.includes(a)) return;
  const t = ir[a];
  return t ? t(e) : sr[e];
}
function or(e, a) {
  return On.indexOf(e.paramName) - On.indexOf(a.paramName);
}
function cr(e, a) {
  return Vn.indexOf(e.paramName) - Vn.indexOf(a.paramName);
}
function dr(e, a) {
  return zn.indexOf(e.paramName) - zn.indexOf(a.paramName);
}
function mr(e) {
  return {
    paramName: e.paramName,
    currencyType: e.currencyType,
    baseValue: e.baseValue,
    premiumValue: e.premiumValue,
    recordsItemsDetails: T(e.detailedItemRecords, (e, a) => ((e[a.itemName] = a.itemValue), e), {}),
  };
}
function ur(e, a) {
  const t = [],
    s = [];
  for (const n of e) a(n) ? t.push(n) : s.push(n);
  return [t, s];
}
function _r(e, a) {
  const t = o(e.earned, mr),
    s = o(e.expenses, mr),
    n = o(e.total, mr),
    r = [Nn, An],
    i = [vn, wn, tn],
    [l, c] = ur(n, (e) => r.includes(e.paramName)),
    [d, m] = ur([...t, ...l], (e) => i.includes(e.paramName));
  return {
    records: [...m, ...s].sort(a),
    total: ((u = [...c, ...d]),
    u.filter((e) => {
      const a = Boolean(e.premiumValue || e.baseValue),
        t = Wn.has(e.paramName);
      return a || t;
    })).sort(a),
  };
  var u;
}
var fr = (e) => e in Fn;
function pr({ xp: e, freeXp: a }) {
  const t = e?.paramName || a?.paramName;
  Xe("string" == typeof t, "xp or freeXp paramName is not provided");
  const s = fr(t) ? Fn[t] : void 0,
    n =
      void 0 !== e?.recordsItemsDetails && Object.keys(e.recordsItemsDetails).length > 0
        ? e.recordsItemsDetails
        : a?.recordsItemsDetails,
    r = "freeXpPiggyBank" === t ? 0 : void 0;
  return {
    paramName: t,
    premium: { xp: e?.premiumValue ?? r, freeXp: a?.premiumValue },
    standard: { xp: e?.baseValue ?? r, freeXp: a?.baseValue },
    recordsItemsDetails: n,
    modifier: s,
  };
}
function br({ credits: e, gold: a }) {
  const t = e?.paramName || a?.paramName;
  Xe("string" == typeof t, "credits or gold paramName is not provided");
  const s = fr(t) ? Fn[t] : void 0,
    n =
      void 0 !== e?.recordsItemsDetails && Object.keys(e.recordsItemsDetails).length > 0
        ? e?.recordsItemsDetails
        : a?.recordsItemsDetails;
  return {
    paramName: t,
    premium: { credits: e?.premiumValue, gold: a?.premiumValue },
    standard: { credits: e?.baseValue, gold: a?.baseValue },
    recordsItemsDetails: n,
    modifier: s,
  };
}
function hr(e, a) {
  const t = e.paramName;
  return (
    Xe(((e) => e in Dn)(t), `No analogue for ${t} in free xp parameter names`),
    a.find((e) => Dn[t] === e.paramName)
  );
}
function vr(e, a) {
  const t = e.paramName;
  return (
    Xe(((e) => e in Hn)(t), `No analogue for ${t} in gold parameter names`),
    a.find((e) => Hn[t] === e.paramName)
  );
}
function gr(e, a) {
  return ((t = (function (e, a) {
    const t = Le(
        a,
        (e) => Tn.has(e.paramName),
        (e) => pr({ freeXp: e }),
      ),
      s = o(e, (e) => (kn.has(e.paramName) ? pr({ xp: e }) : pr({ xp: e, freeXp: hr(e, a) })));
    return [...t, ...s];
  })(e, a)),
  t.filter((e) => {
    const a = Jn[e.paramName];
    return "function" == typeof a
      ? a(e)
      : Boolean(e.premium.freeXp || e.premium.xp || e.standard.freeXp || e.standard.xp);
  })).sort(cr);
  var t;
}
function yr(e, a) {
  return ((t = (function (e, a) {
    return o(e, (e) =>
      En.has(e.paramName) ? br({ credits: e }) : br({ credits: e, gold: vr(e, a) }),
    );
  })(e, a)),
  t.filter((e) => {
    const a = er[e.paramName];
    return "function" == typeof a
      ? a(e)
      : Boolean(e.premium.credits || e.premium.gold || e.standard.credits || e.standard.gold);
  })).sort(dr);
  var t;
}
function xr(e) {
  return ((a = e),
  a.filter((e) => {
    const a = Boolean(e.baseValue || e.premiumValue),
      t = Wn.has(e.paramName);
    return a || t;
  })).sort(or);
  var a;
}
function Nr({ xp: e, freeXp: a }) {
  return (function (e, a) {
    return { records: gr(e.records, a.records), total: gr(e.total, a.total) };
  })(
    _r({ earned: e.earned, expenses: e.expenses, total: e.total }),
    _r({ earned: a.earned, expenses: a.expenses, total: a.total }),
  );
}
function jr({ credits: e, gold: a }) {
  return (function (e, a) {
    return { records: yr(e.records, a.records), total: yr(e.total, a.total) };
  })(
    _r({ earned: e.earned, expenses: e.expenses, total: e.total }),
    _r({ earned: a.earned, expenses: a.expenses, total: a.total }),
  );
}
var Ir = (e) => e.wotPlusType !== Oa.None,
  [wr, Ar] = ce()(({ observableModel: e }) => {
    const a = {
        ...e.primitives(["hasAnyPremium", "wotPlusType", "hasPenalties"], "additionalBonus"),
        hasWotPlus: e.transform(Ir, "additionalBonus"),
        xp: {
          earned: e.arrayClone("financialReport.xp.earned"),
          expenses: e.arrayClone("financialReport.xp.expenses"),
          total: e.arrayClone("financialReport.xp.total"),
          free: {
            earned: e.arrayClone("financialReport.freeXp.earned"),
            expenses: e.arrayClone("financialReport.freeXp.expenses"),
            total: e.arrayClone("financialReport.freeXp.total"),
          },
        },
        credits: {
          earned: e.arrayClone("financialReport.credits.earned"),
          expenses: e.arrayClone("financialReport.credits.expenses"),
          total: e.arrayClone("financialReport.credits.total"),
        },
        gold: {
          earned: e.arrayClone("financialReport.gold.earned"),
          expenses: e.arrayClone("financialReport.gold.expenses"),
          total: e.arrayClone("financialReport.gold.total"),
        },
        crystals: {
          earned: e.arrayClone("financialReport.crystals.earned"),
          expenses: e.arrayClone("financialReport.crystals.expenses"),
          total: e.arrayClone("financialReport.crystals.total"),
        },
      },
      t = Se.model(() =>
        Nr({
          xp: { earned: a.xp.earned.get(), expenses: a.xp.expenses.get(), total: a.xp.total.get() },
          freeXp: {
            earned: a.xp.free.earned.get(),
            expenses: a.xp.free.expenses.get(),
            total: a.xp.free.total.get(),
          },
        }),
      ),
      s = Se.model(() =>
        jr({
          credits: {
            earned: a.credits.earned.get(),
            expenses: a.credits.expenses.get(),
            total: a.credits.total.get(),
          },
          gold: {
            earned: a.gold.earned.get(),
            expenses: a.gold.expenses.get(),
            total: a.gold.total.get(),
          },
        }),
      ),
      n = Se.model(() =>
        (function ({ earned: e, expenses: a, total: t }) {
          const s = _r({ earned: e, expenses: a, total: t });
          return { records: xr(s.records), total: xr(s.total) };
        })({
          earned: a.crystals.earned.get(),
          expenses: a.crystals.expenses.get(),
          total: a.crystals.total.get(),
        }),
      );
    return { ...a, computes: { experience: t, credits: s, crystals: n } };
  }, b),
  Cr = "ListItem_received_ffdc3010",
  Br = "ListItem_separator_71797768",
  Sr = "ListItem_label_4ab3c391",
  Rr = "ListItem_label__withIcon_c2381aa",
  Pr = "ListItem_labelIcon_acb0da4",
  kr = x("ListItem", "ListItem_bcdaabbd"),
  Tr = (0, lt.forwardRef)(
    ({ labelKey: e, children: a, classNames: t, params: s, labelIconPath: n, ...r }, i) => {
      const l = d.resolve("images");
      return (0, ht.jsxs)(kr, {
        ...r,
        ref: i,
        "data-test-id": `${e}`,
        children: [
          (0, ht.jsxs)("div", {
            className: F(Sr, void 0 !== n && Rr, t?.label),
            children: [
              void 0 !== n &&
                (0, ht.jsx)("div", {
                  style: { backgroundImage: `url(${l.readOrEmpty(n)})` },
                  className: F(Pr, t?.icon),
                }),
              (0, ht.jsx)(ze, { upgradeLegacy: !0, path: e, params: s }),
            ],
          }),
          (0, ht.jsxs)("div", {
            className: Cr,
            children: [(0, ht.jsx)("div", { className: Br }), a],
          }),
        ],
      });
    },
  ),
  Er = "Record_420804f3",
  Dr = "Record_value_4d088deb",
  Hr = "Record_value__decreasing_8cff45fa",
  Or = ({ formatter: e, value: a, modifier: t, currency: s, classNames: n, iconPath: r }) => {
    if (void 0 === a) return null;
    const i = t === Ln || a < 0;
    return (0, ht.jsxs)("div", {
      className: F(Er, n?.base),
      children: [
        (0, ht.jsxs)("div", {
          className: F(Dr, i && Hr, n?.value),
          "data-test-id": `${s}`,
          children: [
            Ra(t)
              .with($n, () => (0, ht.jsx)(ze, { path: "common.multiplierSmall" }))
              .with(Gn, () => (0, ht.jsx)(ze, { path: "common.multiplierSmall" }))
              .with(Ln, () => (0, ht.jsx)(ze, { path: "common.multiplierSmall" }))
              .with(Xn, () => (0, ht.jsx)(ze, { path: "common.plus" }))
              .otherwise(() => null),
            e(a, s),
            t === Un && (0, ht.jsx)(ze, { path: "common.common.percent" }),
          ],
        }),
        r && (0, ht.jsx)(l, { width: 24, height: 24, path: r }),
      ],
    });
  },
  Vr = "RecordGroup_65a30ced",
  zr = "RecordGroup_base__inactive_5fd9f274",
  Wr = "RecordGroup_record_5fd9f274",
  Mr = "RecordGroup_record__extinguished_7fdfcea",
  Gr = "RecordGroup_record__first_9121e1b7",
  $r = "RecordGroup_separator_9f211d97",
  Lr = "RecordGroup_separatorBackground_8a447834",
  Ur = "RecordGroup_value_1f34e2e2",
  Xr = "RecordGroup_value__total_126d88a1",
  Fr = "RecordGroup_value__freeXP_931265db";
function Kr(e, a) {
  return "additionalBonusXP" !== e || (void 0 !== a && a > 0);
}
function qr({ paramName: e, wotPlusActive: a, hasPenalties: t, value: s }) {
  const n = !s || 0 === s;
  switch (e) {
    case Bn:
      return !1;
    case Ms:
    case en:
      return !a || n;
    case $s:
      return !t && n;
    default:
      return n;
  }
}
var Qr = ({
    paramName: e,
    xp: a,
    freeXp: t,
    modifier: s,
    inactive: n,
    hasPenalties: r = !1,
    total: i,
    wotPlusActive: l,
  }) => {
    function o(a) {
      switch (e) {
        case Ss:
          return Y.formatReal("woZeroDigits", a);
        case Bn:
          return Y.formatReal("fractional", a);
        default:
          return Y.formatNumber("integral", a);
      }
    }
    return (0, ht.jsxs)("div", {
      className: F(Vr, n && zr),
      children: [
        (0, ht.jsx)("div", {
          className: F(
            Wr,
            Gr,
            qr({ wotPlusActive: l, paramName: e, value: a, hasPenalties: r }) && Mr,
          ),
          children: (0, ht.jsx)(Or, {
            value: a,
            currency: "xp",
            modifier: Kr(e, a) ? s : void 0,
            formatter: o,
            classNames: { value: F(Ur, i && Xr) },
            iconPath: lr("xp", e),
          }),
        }),
        void 0 !== t &&
          (0, ht.jsx)("div", { className: $r, children: (0, ht.jsx)("div", { className: Lr }) }),
        (0, ht.jsx)("div", {
          className: F(Wr, qr({ wotPlusActive: l, paramName: e, value: t, hasPenalties: r }) && Mr),
          children: (0, ht.jsx)(Or, {
            value: t,
            currency: gs,
            modifier: Kr(e, t) ? s : void 0,
            formatter: o,
            classNames: { value: F(Ur, Fr, i && Xr) },
            iconPath: lr(gs, e),
          }),
        }),
      ],
    });
  },
  Yr = "Item_groups_a1f0c2a5",
  Zr = "Item_label_7521a1d4",
  Jr = "Item_label__highlighted_36e62867",
  ei = "Item_label__gold_49ec59ab",
  ai = {
    [As]: "title.base",
    [Ls]: "title.base",
    [Cs]: "noPenalty",
    [Us]: "noPenalty",
    [Bs]: "friendlyFirePenalty",
    [Ss]: "igrBonus.simpleLabel",
    [Xs]: "igrBonus.simpleLabel",
    [Rs]: "firstWin",
    [Fs]: "firstWin",
    [Ps]: "manageableXpBonus",
    [Ks]: "manageableXpBonus",
    [ks]: "boosters",
    [qs]: "boosters",
    [Ts]: "petXP.fullLabel",
    [Es]: "tacticalTraining",
    [Qs]: "militaryManeuvers",
    [Ds]: "holidayOps",
    [Ys]: "holidayOps",
    [Hs]: "event",
    [Zs]: "event",
    [Os]: "referralBonus.fullLabel",
    [Vs]: "premiumVehicleXP",
    [Js]: "premiumVehicleXP",
    [zs]: "squadBonus",
    [Ws]: "squadXPPenalty",
    [Bn]: "aogasFactor",
    [Ms]: "wotPlusBonus",
    [en]: "wotPlusBonus",
    [Gs]: "wotPlusProBoost",
    [an]: "wotPlusProBoost",
    [Sn]: "fairPlayViolation.deserter",
    [Pn]: "fairPlayViolation.suicide",
    [Rn]: "fairPlayViolation.afk",
    [$s]: "total",
    [sn]: "total",
    [tn]: "piggyBankInfo",
    originalAlternative: "xpRecordSimple",
  },
  ti = { [Ms]: "subscription.wot_plus_32x32", [en]: "subscription.wot_plus_32x32" },
  si = {
    [Ms]: "subscription.wot_plus_pro_32x32",
    [en]: "subscription.wot_plus_pro_32x32",
    [Gs]: "subscription.wot_plus_pro_32x32",
    [an]: "subscription.wot_plus_pro_32x32",
  },
  ni = { [Oa.None]: void 0, [Oa.Core]: ti, [Oa.Pro]: si },
  ri = new Set([Ms, en, Gs, an]),
  ii = () =>
    (0, ht.jsx)("span", {
      className: Jr,
      children: (0, ht.jsx)(ze, { path: "battle_results.details.calculations.maximum" }),
    }),
  li = wa(
    ({
      record: { paramName: e, premium: a, standard: t, modifier: s, recordsItemsDetails: n },
      total: r,
      ...i
    }) => {
      const { model: l } = Ar(),
        o = l.hasAnyPremium.get(),
        c = l.hasWotPlus.get(),
        d = l.wotPlusType.get(),
        m = l.hasPenalties.get();
      if (!((e) => e in ai)(e)) return null;
      const u = "1" === n?.isHighScope,
        _ = u ? ai.originalAlternative : ai[e],
        f = n?.referralFactor,
        p = n?.bonusFactor,
        b = ni[d]?.[e];
      return (0, ht.jsx)(Tr, {
        ...i,
        labelIconPath: b,
        labelKey: `battle_results.details.calculations.${_}`,
        params: {
          ...(f && { bonusFactor: Kn(f) }),
          ...(p && { bonusFactor: qn(p) }),
          ...(u && { maximum: (0, ht.jsx)(ii, {}) }),
        },
        classNames: { label: F(Zr, ri.has(e) && ei) },
        children: (0, ht.jsxs)("div", {
          className: Yr,
          children: [
            (0, ht.jsx)(Qr, {
              ...t,
              paramName: e,
              modifier: s,
              inactive: o,
              total: r,
              hasPenalties: m,
              wotPlusActive: c,
            }),
            (0, ht.jsx)(Qr, {
              ...a,
              paramName: e,
              modifier: s,
              inactive: !o,
              total: r,
              hasPenalties: m,
              wotPlusActive: c,
            }),
          ],
        }),
      });
    },
  ),
  oi = "IncomeStatement_560dd244",
  ci = "IncomeStatement_base__scroll_fb9f1475",
  di = "IncomeStatement_item_48b34a63",
  mi = wa(
    (0, lt.forwardRef)(({ className: e, scrollable: a, ...t }, s) => {
      const { model: n } = Ar(),
        r = n.computes.experience();
      return (0, ht.jsx)(vs, {
        ...t,
        ref: s,
        className: F(oi, a && ci, e),
        scrollable: a,
        children: o(r.records, (e) => (0, ht.jsx)(li, { record: e, className: di }, e.paramName)),
      });
    }),
  ),
  ui = "Total_item_a8580361",
  _i = "Total_divider_1de1ca28",
  fi = "Total_dividerImage_ab06168d",
  pi = x("ExperienceTotal", "Total_19236d49"),
  bi = wa(
    (0, lt.forwardRef)((e, a) => {
      const { model: t } = Ar(),
        s = t.computes.experience();
      return (0, ht.jsxs)(pi, {
        ...e,
        ref: a,
        children: [
          (0, ht.jsx)(ts, { classNames: { base: _i, image: fi } }),
          s.total.map((e) => (0, ht.jsx)(li, { record: e, className: ui, total: !0 }, e.paramName)),
        ],
      });
    }),
  ),
  hi = "Experience_a014c8c",
  vi = "Experience_base__scroll_f75d07c6",
  gi = x("Experience"),
  yi = (0, lt.forwardRef)(({ scrollable: e, className: a, ...t }, s) =>
    (0, ht.jsx)(gi, { ...t, ref: s, className: F(hi, e && vi, a) }),
  );
((yi.Header = cs), (yi.Item = li), (yi.Total = bi), (yi.IncomeStatement = mi));
var xi = "Header_cbd845ec",
  Ni = "Header_content_a63fb46c",
  ji = "Header_title_7b852a7",
  Ii = "Header_title__active_e5dd0f77",
  wi = "Header_title__premium_2c23921f",
  Ai = "Header_icon_3b4dc587",
  Ci = wa(
    (0, lt.forwardRef)(({ className: e, ...a }, t) => {
      const { model: s } = Ar(),
        n = s.hasAnyPremium.get();
      return (0, ht.jsx)(os, {
        ...a,
        ref: t,
        className: F(xi, e),
        title: "battle_results.details.credits",
        children: (0, ht.jsxs)("div", {
          className: Ni,
          children: [
            (0, ht.jsx)("div", {
              className: F(ji, !n && Ii),
              children: (0, ht.jsx)(ze, { path: "battle_results.common.details.noPremTitle" }),
            }),
            (0, ht.jsxs)("div", {
              className: F(ji, n && Ii, wi),
              children: [
                (0, ht.jsx)("div", {
                  className: Ai,
                  children: (0, ht.jsx)(l, {
                    width: 32,
                    height: 32,
                    path: "post_battle.wot_premium_32x32",
                  }),
                }),
                (0, ht.jsx)(ze, { path: "battle_results.getPremiumPopover.prem" }),
              ],
            }),
          ],
        }),
      });
    }),
  ),
  Bi = "RecordGroup_65a30ced",
  Si = "RecordGroup_base__inactive_5fd9f274",
  Ri = "RecordGroup_record_5fd9f274",
  Pi = "RecordGroup_record__extinguished_7fdfcea",
  ki = "RecordGroup_record__first_36c2aa71",
  Ti = "RecordGroup_separator_9f211d97",
  Ei = "RecordGroup_separatorBackground_8a447834",
  Di = "RecordGroup_value_9253748c",
  Hi = "RecordGroup_value__total_126d88a1",
  Oi = "RecordGroup_value__gold_d7bd74ba";
function Vi({ paramName: e, wotPlusActive: a, value: t }) {
  switch (e) {
    case Bn:
      return !1;
    case fn:
      return !a || !t || 0 === t;
    default:
      return !t || 0 === t;
  }
}
var zi = ({
    credits: e,
    gold: a,
    modifier: t,
    inactive: s = !1,
    total: n,
    paramName: r,
    wotPlusActive: i,
  }) => {
    function l(e, a) {
      return "aogasFactor" === r
        ? Y.formatReal("fractional", e)
        : Y.formatNumber("gold" === a ? "gold" : "integral", e);
    }
    return (0, ht.jsxs)("div", {
      className: F(Bi, s && Si),
      children: [
        (0, ht.jsx)("div", {
          className: F(Ri, ki, Vi({ paramName: r, wotPlusActive: i, value: e }) && Pi),
          children: (0, ht.jsx)(Or, {
            formatter: l,
            value: e,
            currency: ys,
            modifier: t,
            classNames: { value: F(Di, n && Hi) },
            iconPath: lr(ys, r),
          }),
        }),
        void 0 !== a &&
          (0, ht.jsx)("div", { className: Ti, children: (0, ht.jsx)("div", { className: Ei }) }),
        (0, ht.jsx)("div", {
          className: F(Ri, 0 === a && Pi),
          children: (0, ht.jsx)(Or, {
            value: a,
            currency: xs,
            modifier: t,
            classNames: { value: F(Di, Oi, n && Hi) },
            formatter: l,
            iconPath: lr(xs, r),
          }),
        }),
      ],
    });
  },
  Wi = "Item_groups_a1f0c2a5",
  Mi = "Item_label_7521a1d4",
  Gi = "Item_label__gold_49ec59ab",
  $i = {
    [nn]: "title.base",
    [rn]: "squadBonus",
    [ln]: "noPenalty",
    [on]: "boosters",
    [dn]: "battlePayments",
    [mn]: "event",
    [_n]: "holidayOps",
    [In]: "event",
    [un]: "referralBonus.fullLabel",
    [fn]: "wotPlusBonus",
    [pn]: "wotPlusProBoost",
    [Sn]: "fairPlayViolation.deserter",
    [Pn]: "fairPlayViolation.suicide",
    [Rn]: "fairPlayViolation.afk",
    [bn]: "friendlyFirePenalty",
    [hn]: "friendlyFireCompensation",
    [Bn]: "aogasFactor",
    [Nn]: "intermediateTotal",
    [An]: "intermediateTotal",
    [gn]: "autoRepair",
    [yn]: "autoLoad",
    [xn]: "autoEquip",
    [jn]: "total",
    [Cn]: "total",
    [vn]: "piggyBankInfo",
    [wn]: "piggyBankInfo",
    [cn]: "petCredits.fullLabel",
  },
  Li = { [fn]: "subscription.wot_plus_pro_32x32", [pn]: "subscription.wot_plus_pro_32x32" },
  Ui = { [fn]: "subscription.wot_plus_32x32" },
  Xi = { [Oa.None]: void 0, [Oa.Core]: Ui, [Oa.Pro]: Li },
  Fi = [fn, pn],
  Ki = wa(({ record: e, total: a, ...t }) => {
    const { model: s } = Ar(),
      n = s.hasAnyPremium.get(),
      r = s.hasWotPlus.get(),
      { paramName: i, premium: l, standard: o, modifier: c, recordsItemsDetails: d } = e;
    if (!((e) => e in $i)(i)) return null;
    const m = d?.referralFactor,
      u = d?.bonusFactor,
      _ = $i[i],
      f = tr[jn](e, r),
      p = Xi[s.wotPlusType.get()]?.[i];
    return (0, ht.jsx)(Tr, {
      ...t,
      labelIconPath: p,
      labelKey: `battle_results.details.calculations.${_}`,
      classNames: { label: F(Mi, Fi.includes(i) && Gi) },
      params: { ...(m && { bonusFactor: Kn(m) }), ...(u && { bonusFactor: qn(u) }) },
      children: (0, ht.jsxs)("div", {
        className: Wi,
        children: [
          (0, ht.jsx)(zi, {
            paramName: i,
            credits: o.credits,
            gold: f ? o.gold : void 0,
            modifier: c,
            inactive: n,
            total: a,
            wotPlusActive: r,
          }),
          (0, ht.jsx)(zi, {
            paramName: i,
            credits: l.credits,
            gold: f ? l.gold : void 0,
            modifier: c,
            inactive: !n,
            total: a,
            wotPlusActive: r,
          }),
        ],
      }),
    });
  }),
  qi = "IncomeStatement_560dd244",
  Qi = "IncomeStatement_base__scroll_fb9f1475",
  Yi = "IncomeStatement_item_48b34a63",
  Zi = wa(
    (0, lt.forwardRef)(({ className: e, scrollable: a, ...t }, s) => {
      const { model: n } = Ar(),
        r = n.computes.credits();
      return (0, ht.jsx)(vs, {
        ...t,
        ref: s,
        className: F(qi, a && Qi, e),
        scrollable: a,
        children: o(r.records, (e) => (0, ht.jsx)(Ki, { record: e, className: Yi }, e.paramName)),
      });
    }),
  ),
  Ji = "Total_item_de53c8b0",
  el = "Total_divider_1de1ca28",
  al = "Total_dividerImage_ab06168d",
  tl = x("CreditsTotal", "Total_19236d49"),
  sl = wa(
    (0, lt.forwardRef)((e, a) => {
      const { model: t } = Ar(),
        s = t.computes.credits();
      return (0, ht.jsxs)(tl, {
        ...e,
        ref: a,
        children: [
          (0, ht.jsx)(ts, { classNames: { base: el, image: al } }),
          s.total.map((e) => (0, ht.jsx)(Ki, { record: e, className: Ji, total: !0 }, e.paramName)),
        ],
      });
    }),
  ),
  nl = "Credits_68f91d81",
  rl = "Credits_base__scroll_759f08f3",
  il = x("Credits"),
  ll = (0, lt.forwardRef)(({ scrollable: e, className: a, ...t }, s) =>
    (0, ht.jsx)(il, { ...t, ref: s, className: F(nl, e && rl, a) }),
  );
((ll.Header = Ci), (ll.Item = Ki), (ll.Total = sl), (ll.IncomeStatement = Zi));
var ol = "Item_currencyValue_81f5b9fb",
  cl = "Item_currencyValue__total_a7596c8e",
  dl = "Item_currencyValue__negative_5e98369f",
  ml = "Item_label_5d6964d6",
  ul = {
    [Ns]: "battle_results.details.calculations.crystal.total",
    [js]: "battle_results.details.calculations.crystal.events",
    [Is]: "battle_results.details.calculations.autoBoosters",
    [ws]: "battle_results.details.calculations.total",
  },
  _l = ({ record: e, total: a, ...t }) => {
    const { paramName: s, baseValue: n } = e;
    return ((e) => e in ul)(s)
      ? (0, ht.jsx)(Tr, {
          ...t,
          labelKey: ul[s],
          classNames: { label: ml, ...t.classNames },
          children: (0, ht.jsx)(V, {
            reverse: !0,
            type: "crystal",
            size: L.small,
            children: (0, ht.jsx)("div", {
              className: F(ol, n < 0 && dl, a && cl),
              children: Y.formatNumber("integral", n),
            }),
          }),
        })
      : (console.error(`Parameter name "${s} is not valid for bonds`), null);
  },
  fl = "IncomeStatement_item_48b34a63",
  pl = x("BondsIncomeStatement"),
  bl = wa(
    (0, lt.forwardRef)((e, a) => {
      const { model: t } = Ar(),
        s = t.computes.crystals();
      return (0, ht.jsx)(pl, {
        ...e,
        ref: a,
        children: s.records.map((e) => (0, ht.jsx)(_l, { record: e, className: fl }, e.paramName)),
      });
    }),
  ),
  hl = "Total_item_a8580361",
  vl = "Total_item__extinguished_4be8343f",
  gl = "Total_divider_1de1ca28",
  yl = "Total_dividerImage_ab06168d",
  xl = x("BondsTotal", "Total_120fb0c4"),
  Nl = wa(
    (0, lt.forwardRef)((e, a) => {
      const { model: t } = Ar(),
        s = t.computes.crystals();
      return (0, ht.jsxs)(xl, {
        ...e,
        ref: a,
        children: [
          (0, ht.jsx)(ts, { classNames: { base: gl, image: yl } }),
          s.total.map((e) =>
            (0, ht.jsx)(
              _l,
              { total: !0, record: e, className: F(hl, (!e.baseValue || 0 === e.baseValue) && vl) },
              e.paramName,
            ),
          ),
        ],
      });
    }),
  ),
  jl = (0, lt.forwardRef)((e, a) =>
    (0, ht.jsx)(os, { ...e, title: "battle_results.details.crystal", ref: a }),
  ),
  Il = x("Bonds");
((Il.Header = jl), (Il.Item = _l), (Il.Total = Nl), (Il.IncomeStatement = bl));
var wl = "FinancialReport_content_99bf970f",
  Al = "FinancialReport_leftContent_75c21204",
  Cl = "FinancialReport_bonds_cc81cbc0",
  Bl = "FinancialReport_headerContent_aad9188f",
  Sl = "FinancialReport_experience_7219d4d3",
  Rl = "FinancialReport_credits_7712b0c",
  Pl = "FinancialReport_header_d56ebc61",
  kl = "FinancialReport_total_bdf3e42b",
  Tl = x("FinancialReport", "FinancialReport_c3cc562a"),
  El = ({ className: e }) => {
    const [a, t] = (0, lt.useState)({ credits: !1, experience: !1 }),
      s = (0, lt.useRef)(null),
      n = (0, lt.useRef)(null),
      r = (0, lt.useRef)(null),
      i = k(
        { margin: 18 },
        { medium: { margin: 19 }, large: { margin: 16 }, extraLarge: { margin: 30 } },
      );
    return (
      Be(
        s,
        (0, lt.useCallback)(() => {
          if (!s.current || !n.current || !r.current) return;
          const { height: e } = s.current.getBoundingClientRect(),
            { height: a } = n.current.getBoundingClientRect(),
            { height: l } = r.current.getBoundingClientRect();
          e &&
            a &&
            l &&
            (e - a - l - i.margin >= 0
              ? t({ credits: !1, experience: !1 })
              : t(
                  a <= e / 2 && a <= l
                    ? { credits: !1, experience: !0 }
                    : l <= e / 2
                      ? { credits: !0, experience: !1 }
                      : { credits: !0, experience: !0 },
                ));
        }, [i.margin]),
      ),
      (0, ht.jsx)(wr, {
        children: (0, ht.jsx)(Tl, {
          className: e,
          children: (0, ht.jsxs)("div", {
            className: wl,
            children: [
              (0, ht.jsxs)("div", {
                className: Al,
                ref: s,
                children: [
                  (0, ht.jsxs)(ll, {
                    ref: n,
                    scrollable: a.credits,
                    className: Rl,
                    children: [
                      (0, ht.jsx)(ll.Header, { className: Pl }),
                      (0, ht.jsx)(ll.IncomeStatement, { scrollable: a.credits }),
                      (0, ht.jsx)(ll.Total, { className: kl }),
                    ],
                  }),
                  (0, ht.jsxs)(yi, {
                    ref: r,
                    scrollable: a.experience,
                    className: Sl,
                    children: [
                      (0, ht.jsx)(yi.Header, { className: Pl, classNames: { content: Bl } }),
                      (0, ht.jsx)(yi.IncomeStatement, { scrollable: a.experience }),
                      (0, ht.jsx)(yi.Total, { className: kl }),
                    ],
                  }),
                ],
              }),
              (0, ht.jsxs)(Il, {
                className: Cl,
                children: [
                  (0, ht.jsx)(Il.Header, { className: Pl, classNames: { content: Bl } }),
                  (0, ht.jsx)(Il.IncomeStatement, {}),
                  (0, ht.jsx)(Il.Total, { className: kl }),
                ],
              }),
            ],
          }),
        }),
      })
    );
  },
  Dl = (function (e) {
    return ((e.Done = "done"), (e.Locked = "notAvailable"), (e.Active = ""), e);
  })({}),
  Hl = ke({
    index: Ue(),
    name: pe(),
    value: pe(),
    isCompensation: Qe(),
    tooltipId: pe(),
    tooltipContentId: pe(),
    label: pe(),
    probability: Ue(),
    item: Ae(pe()),
    icon: Ae(pe()),
    iconBig: Ae(pe()),
    iconSmall: Ae(pe()),
  }),
  Ol = ke({ conditionType: pe() }),
  Vl = ke({
    ...Ol.entries,
    titleData: pe(),
    descrData: pe(),
    iconKey: pe(),
    current: Ue(),
    total: Ue(),
    earned: Ue(),
    progressType: pe(),
    sortKey: pe(),
  }),
  zl = ke({ ...Ol.entries, items: me(X([Vl, ua(() => zl)])) }),
  Wl = ke({
    id: pe(),
    groupId: pe(),
    type: Ue(),
    title: pe(),
    description: pe(),
    decoration: Ue(),
    status: ve(Dl),
  }),
  Ml =
    (ke({
      ...Wl.entries,
      bonuses: me(Hl),
      preBattleCondition: zl,
      bonusCondition: zl,
      postBattleCondition: zl,
    }),
    ke({
      animated: Ae(Qe()),
      completed: Ae(Qe()),
      component: ia((e) => ga(e)),
      categoryOrder: Ue(),
      notifications: Ae(me(ke({ id: pe(), item: ia((e) => (0, lt.isValidElement)(e)) }))),
    })),
  Gl = X([ke({ status: xe("loaded"), result: Ml }), ke({ status: xe("loading") })]),
  $l = d.resolve("strings"),
  Ll = ["huntsman", "medalGore", "medalStark"],
  Ul = "markOfMastery",
  Xl = "marksOnGun",
  Fl = "epic",
  Kl = "specialAchievements",
  ql = "right",
  Ql = "left",
  Yl = "other",
  Zl = [Ul, Xl, Fl, Kl, ql, Ql, Yl];
function Jl(e) {
  return e.groupID === Ul
    ? Ul
    : e.groupID === Xl
      ? Xl
      : e.epic
        ? Fl
        : Ll.includes(e.name)
          ? Kl
          : e.groupID === ql
            ? ql
            : e.groupID === Ql
              ? Ql
              : (console.error(`Achievement ${e.name} with a group ${e.groupID} is not detected`),
                Yl);
}
function eo(e) {
  return De(e, (e, a) => {
    const t = Jl(e),
      s = Jl(a),
      n = Zl.indexOf(t),
      r = Zl.indexOf(s);
    return t !== s
      ? n - r
      : (function (e, a) {
          const t = $l.readOrEmpty(`achievements.${e.name}`),
            s = $l.readOrEmpty(`achievements.${a.name}`);
          return t.localeCompare(s);
        })(e, a);
  });
}
var ao = "default",
  to = "hover",
  so = "extinct";
function no(e, a) {
  return void 0 === a ? ao : a === e ? to : so;
}
var ro = { marksOnGun1: "1_mark", marksOnGun2: "2_marks", marksOnGun3: "3_marks" };
function io({ iconName: e, groupID: a, vehicleNation: t }) {
  return "marksOnGun" === a ? `marksOnGun.x240x240.${t}_${ro[e]}` : `achievement.x240x240.${e}`;
}
var lo = "marks",
  oo = "epicAndHeroic",
  co = "others",
  mo = ["bombardier", "medalAntiSpgFire", "kamikaze", "raider", "medalMonolith", "medalCoolBlood"];
var uo = (function (e) {
    return (
      (e.Squad = "squad"),
      (e.Rank = "rank"),
      (e.Player = "player"),
      (e.Damage = "damage"),
      (e.Frag = "frag"),
      (e.Xp = "xp"),
      (e.Vehicle = "tank"),
      (e.Medal = "medal"),
      (e.PrestigePoints = "prestigePoints"),
      e
    );
  })({}),
  _o = (function (e) {
    return ((e.Asc = "ascending"), (e.Desc = "descending"), e);
  })({}),
  fo = (function (e) {
    return (
      (e[(e.Integer = 0)] = "Integer"),
      (e[(e.Float = 1)] = "Float"),
      (e[(e.Time = 2)] = "Time"),
      e
    );
  })({}),
  po = (function (e) {
    return (
      (e.Shots = "shots"),
      (e.Hits = "hits"),
      (e.ExplosionHits = "explosionHits"),
      (e.DamageDealt = "damageDealt"),
      (e.SniperDamageDealt = "sniperDamageDealt"),
      (e.ArtilleryStrike = "artilleryStrike"),
      (e.DirectHitsReceived = "directHitsReceived"),
      (e.PiercingsReceived = "piercingsReceived"),
      (e.NoDamageDirectHitsReceived = "noDamageDirectHitsReceived"),
      (e.ExplosionHitsReceived = "explosionHitsReceived"),
      (e.DamageBlockedByArmor = "damageBlockedByArmor"),
      (e.TeamHitsDamage = "teamHitsDamage"),
      (e.Spotted = "spotted"),
      (e.DamagedKilled = "damagedKilled"),
      (e.DamageAssisted = "damageAssisted"),
      (e.DamageAssistedSelf = "damageAssistedSelf"),
      (e.StunDuration = "stunDuration"),
      (e.DamageAssistedStun = "damageAssistedStun"),
      (e.DamageAssistedStunSelf = "damageAssistedStunSelf"),
      (e.StunNum = "stunNum"),
      (e.CapturePointsVal = "capturePointsVal"),
      (e.Mileage = "mileage"),
      e
    );
  })({});
function bo(e) {
  return {
    status: e.winStatus,
    modeName: e.modeName,
    arenaName: e.arenaName,
    arenaType: e.arenaGuiType,
    startTime: e.battleStartTime,
    duration: e.battleDuration,
    finishReasonKey: e.finishReasonKey,
    finishReasonClarification: e.finishReasonClarification,
    commendationsReceived: e.commendationsReceived,
    leave: e.isLeave,
  };
}
function ho(e) {
  return { abandonBattle: e.isLeftBattle, deathReason: e.deathReason };
}
var vo = [$s, Nn];
function go(e, a) {
  const {
      recordsItemsDetails: t,
      baseValue: s,
      premiumValue: n,
      currencyType: r,
      paramName: i,
    } = mr(e),
    l = a ? n : s,
    o = l >= 0 ? l : 0;
  return {
    paramName: i,
    type: r,
    visibleIfZero: vo.includes(i) || "True" === t.isAvailable,
    value: o,
  };
}
function yo(e) {
  return {
    bonusMultiplier: e.bonusMultiplier,
    bonusXpDiff: e.xpDiff,
    leftBonusAttempts: e.leftBonusCount,
    creditsThreshold: e.creditsThreshold,
    dailyAppliedAdditionalXP: e.dailyAppliedAdditionalXP,
    restriction: e.restriction,
    bonusState: e.state,
    wotPlusType: e.wotPlusType,
    wotPremium: e.hasPremium,
    durationInDays: e.durationInDays,
    usedAdvertisements: "" !== e.localStorage ? Da(e.localStorage) : [],
  };
}
function xo(e) {
  return {
    groupID: e.groupID,
    iconName: e.iconName,
    name: e.name,
    epic: e.isEpic,
    tooltipArgs: e.tooltipArgs,
    tooltipId: e.tooltipId,
  };
}
function No(e) {
  return { labelKey: e.labelKey, paramValueType: e.paramValueType, value: o(e.value, (e) => e) };
}
function jo(e) {
  return {
    ...No({
      label: e.label,
      labelKey: e.labelKey,
      paramValueType: e.paramValueType,
      value: o(e.value, (e) => e),
    }),
    details: o(e.details, (e) => No(e)),
  };
}
function Io(e) {
  const a = Pe(e.detailedStatistics, (e) => e.labelKey === po.TeamHitsDamage)?.value,
    t = void 0 !== a ? xa(a, 0) : 0,
    s = e.efficiencyValues.kills - (t ?? 0);
  return {
    personal: e.isPersonal,
    isQualification: e.isQualification,
    rank: e.rank,
    division: e.division,
    squadIndex: e.squadIndex,
    achievements: o(e.achievements, xo),
    account: ja(e.userNames),
    userStatus: ho(e.userStatus),
    killer: ja(e.userStatus.killer),
    vehicle: Ta(e.vehicle.vehicleCD, e.vehicle.techName)
      ? void 0
      : { ...se(e.vehicle), longName: e.vehicle.longName },
    efficiencyValues: {
      substractedAlliesKills: s,
      ...((n = e.efficiencyValues),
      {
        damageDealt: n.damageDealt,
        kills: n.kills,
        earnedXp: n.earnedXp,
        prestigePoints: n.prestigePoints,
      }),
    },
    detailedStatistics: o(e.detailedStatistics, jo),
    databaseId: e.databaseID,
  };
  var n;
}
var wo = {
  killed: 0,
  spotted: 0,
  criticalDamage: 0,
  damageDealt: { value: 0, count: 0 },
  damageAssisted: 0,
  damageAssistedStun: { value: 0, count: 0 },
  damageBlockedByArmor: { value: 0, count: 0 },
};
var Ao = "allies",
  Co = "enemies",
  Bo = ["dead0", "dead1", "dead2", "dead3", "dead5", "dead7"],
  So = "superPlatoon",
  Ro = "personal",
  Po = "alien";
function ko(e, a, t) {
  return 0 === t ? null : -1 === t ? So : a === t && e === Ao ? Ro : Po;
}
function To({ anonymizer: e, personal: a, platoonType: t }) {
  return !(a || !e) && (t === Po || null === t);
}
var [Eo, Do] = ce()(
    (e) => {
      const { observableModel: a, cleanup: t } = e,
        s = {
          teamsStatistic: {
            ...a.primitives(["sortingColumn", "sortingOrder"], "teamStats"),
            allies: a.arrayClone("teamStats.allies"),
            enemies: a.arrayClone("teamStats.enemies"),
          },
          personalEffiency: {
            ...a.primitives(["capturePoints", "droppedCapturePoints"], "baseCaptureInfo"),
            details: a.arrayClone("detailedPersonalEfficiency"),
          },
          additionalBonus: a.object("additionalBonus"),
          xp: { total: a.arrayClone("financialReport.xp.total") },
          credits: { total: a.arrayClone("financialReport.credits.total") },
          crystals: { total: a.arrayClone("financialReport.crystals.total") },
          gold: { total: a.arrayClone("financialReport.gold.total") },
        },
        n = {
          battleInfo: a.transform(bo, "battleInfo"),
          additionalBonus: a.transform(yo, "additionalBonus"),
          allPlayersDictionary: K.box({}),
          personalEfficiency: {
            opened: K.box(!1),
            achievements: a.transform((e) => eo(o(e, xo)), "achievements"),
            statistics: {
              details: K.box([]),
              capturePoints: K.box(0),
              droppedCapturePoints: K.box(0),
            },
          },
          teamsStatistic: {
            allies: K.box([]),
            enemies: K.box([]),
            sorting: K.box({ column: uo.Vehicle, sortDirection: _o.Desc }),
            selectedRow: K.box(),
          },
          user: { names: K.box(), status: K.box() },
          playerSatisfaction: a.object("playerSatisfaction"),
          pathToPlugins: a.dict("pathToPlugins"),
          notificationList: K.box([]),
          bansModel: a.object("bansModel"),
          bannedByAlliesVehicle: a.object("bansModel.bannedByAlliesVehicle"),
          bannedByEnemiesVehicle: a.object("bansModel.bannedByEnemiesVehicle"),
          qualificationModel: a.object("qualificationModel"),
          progressionItems: a.array("progressionItems"),
          unRankedBattleTypes: a.array("unRankedBattleTypes"),
          ...a.primitives([
            "warningType",
            "topPercentage",
            "ratingDelta",
            "previousScore",
            "currentScore",
          ]),
          currentProgressionItemIndex: a.primitives(["currentItemIndex"]).currentItemIndex,
        };
      (za(t)(() => {
        const e = {};
        (n.teamsStatistic.allies.set(
          o(s.teamsStatistic.allies.get(), (a) => {
            const t = Io(a);
            return ((e[t.account.username] = t), t);
          }),
        ),
          n.teamsStatistic.enemies.set(
            o(s.teamsStatistic.enemies.get(), (a) => {
              const t = Io(a);
              return ((e[t.account.username] = t), t);
            }),
          ));
        const a = n.allPlayersDictionary.get();
        n.allPlayersDictionary.set({ ...a, ...e });
      }),
        za(t)(() => {
          return n.teamsStatistic.sorting.set(
            ((e = s.teamsStatistic.sortingColumn.get()),
            (a = s.teamsStatistic.sortingOrder.get()),
            { column: e, sortDirection: a }),
          );
          var e, a;
        }),
        za(t)(() => {
          (n.personalEfficiency.statistics.capturePoints.set(
            s.personalEffiency.capturePoints.get(),
          ),
            n.personalEfficiency.statistics.droppedCapturePoints.set(
              s.personalEffiency.droppedCapturePoints.get(),
            ));
        }));
      const r = Se.structural(() =>
          (function ({ anyPremium: e, credits: a, crystals: t, gold: s, xp: n }) {
            const r = Pe(a, (e) => e.paramName === Nn),
              i = Pe(s, (e) => e.paramName === Cn),
              l = Pe(n, (e) => e.paramName === $s),
              o = Pe(t, (e) => e.paramName === ws),
              c = [];
            return (
              r && c.push(go(r, e)),
              i && c.push(go(i, e)),
              l && c.push(go(l, e)),
              o && c.push(go(o, e)),
              c
            );
          })({
            anyPremium: s.additionalBonus.get().hasAnyPremium,
            credits: s.credits.total.get(),
            crystals: s.crystals.total.get(),
            gold: s.gold.total.get(),
            xp: s.xp.total.get(),
          }),
        ),
        i = Se.structural(() => n.pathToPlugins.values().map((e) => ({ url: e.get() }))),
        l = Se.shallow(() => {
          const e = Pe(n.teamsStatistic.allies.get(), (e) => e.personal);
          return (
            Xe(void 0 !== e, "Personal info is not found"),
            Xe($a(e), "There is no vehicle data in the personal info"),
            e
          );
        }),
        c = Se.shallow(() => {
          const e = n.teamsStatistic.selectedRow.get();
          if (void 0 === e) return;
          const a = (e.team === Ao ? n.teamsStatistic.allies : n.teamsStatistic.enemies).get();
          return Pe(a, (a) => a.account.username === e.username);
        }),
        d = Se.shallow(() => {
          const e = n.allPlayersDictionary.get();
          return {
            assault: n.personalEfficiency.statistics.capturePoints.get(),
            defend: n.personalEfficiency.statistics.droppedCapturePoints.get(),
            rows: T(
              s.personalEffiency.details.get(),
              (a, t) => {
                const s = (function (e) {
                  return T(
                    e.personalEfficiencyItems,
                    (e, a) => {
                      switch (a.paramType) {
                        case "spotted":
                          return ((e.spotted = a.value), e);
                        case "targetKills":
                          return ((e.killed = a.value), e);
                        case "piercings":
                          return ((e.damageDealt.count = a.value), e);
                        case "damageDealt":
                          return ((e.damageDealt.value = a.value), e);
                        case "rickochetsReceived":
                        case "noDamageDirectHitsReceived":
                          return ((e.damageBlockedByArmor.count += a.value), e);
                        case "damageBlockedByArmor":
                          return ((e.damageBlockedByArmor.value = a.value), e);
                        case "damageAssisted":
                          return ((e.damageAssisted = a.value), e);
                        case "damageAssistedStun":
                          return ((e.damageAssistedStun.value = a.value), e);
                        case "stunCount":
                          return ((e.damageAssistedStun.count = a.value), e);
                        case "criticalDamage":
                          return ((e.criticalDamage = a.value), e);
                        default:
                          return e;
                      }
                    },
                    {
                      killed: 0,
                      spotted: 0,
                      criticalDamage: 0,
                      damageDealt: { value: 0, count: 0 },
                      damageAssisted: 0,
                      damageAssistedStun: { value: 0, count: 0 },
                      damageBlockedByArmor: { value: 0, count: 0 },
                    },
                  );
                })(t);
                if (
                  (function (e) {
                    return ee.structural(e, wo);
                  })(s)
                )
                  return a;
                const n = e[t.userName];
                return (
                  Xe(void 0 !== n, `Such enemy ${t.userName} is not found`),
                  a.push({
                    ...s,
                    account: n.account,
                    rank: n.rank,
                    division: n.division,
                    isQualification: n.isQualification,
                    vehicle: n.vehicle,
                    databaseId: n.databaseId,
                  }),
                  a
                );
              },
              [],
            ),
          };
        }),
        m = Se.shallow(() => {
          const e = Pe(s.xp.total.get(), (e) => "totalXP" === e.paramName);
          Xe(void 0 !== e, "totalXP record is not found in the financial report");
          const a = Pe(s.credits.total.get(), (e) => "totalCredits" === e.paramName),
            t = Pe(s.credits.total.get(), (e) => "intermediateTotalCredits" === e.paramName);
          return (
            Xe(void 0 !== a, "totalCredits record is not found in the financial report"),
            Xe(
              void 0 !== t,
              "intermediateTotalCredits record is not found in the financial report",
            ),
            {
              baseCredits: t.baseValue,
              baseVehicleXP: e.baseValue,
              premiumCredits: t.premiumValue,
              premiumVehicleXP: e.premiumValue,
              creditsDiff: a.premiumValue - a.baseValue,
              vehicleXPDiff: e.premiumValue - e.baseValue,
            }
          );
        }),
        u = Se.model((e) => {
          const a = xa(n.progressionItems.get(), e);
          if (!a) throw new Error(`item with index ${e} was not found`);
          return o(a.divisions, (e) => ({ ...e }));
        }),
        _ = Se.shallow((e) => {
          const a = xa(n.progressionItems.get(), e);
          if (!a) throw new Error(`item with index ${e} was not found`);
          return { ...a, division: Pe(u(e), (e) => e.state === rt.Current)?.name };
        }),
        f = Se.primitive(() => {
          const { status: e, leave: a } = n.battleInfo.get();
          return "win" === e && !a;
        }),
        p = () => !ha(n.unRankedBattleTypes.get(), n.battleInfo.get().arenaType);
      return {
        ...n,
        computes: {
          earnedCurrencies: r,
          personalInfo: l,
          efficiencyDetails: c,
          personalEffiency: d,
          premiumAndStandartEarnings: m,
          pathToPlugins: i,
          divisions: u,
          progressionItem: _,
          isWin: f,
          isRankedBattle: p,
          hasProgressAnimation: () =>
            p() &&
            !n.qualificationModel.get().isActive &&
            Za(_(n.currentProgressionItemIndex.get()).rank) &&
            !(0 === n.previousScore.get() && 0 === n.currentScore.get()),
        },
      };
    },
    ({ externalModel: e, model: a }) => {
      const t = e.createCallback(
        (e) => ({ ...e, arenaType: a.battleInfo.get().arenaType }),
        "teamStats.onStatsSorted",
      );
      return {
        close: e.createCallbackNoArgs("onClose"),
        openMissions: e.createCallbackNoArgs("onOpenMissions"),
        applyBonus: e.createCallbackNoArgs("additionalBonus.onPremiumXpBonusApplied"),
        showBonusDetails: e.createCallbackNoArgs("additionalBonus.onShowDetails"),
        useAdvertisement: e.createCallback((e) => {
          const t = new Set(a.additionalBonus.get().usedAdvertisements);
          return t.has(e)
            ? { localStorage: JSON.stringify([e]) }
            : { localStorage: JSON.stringify([...t, e]) };
        }, "additionalBonus.onLocalStorageUpdated"),
        teamEfficiency: {
          sort: ya((e) => {
            (a.teamsStatistic.sorting.set(e), t(e));
          }),
          selectRow: ya((e) => {
            const t = a.teamsStatistic.selectedRow.get();
            t?.team !== e?.team || t?.username !== e?.username
              ? a.teamsStatistic.selectedRow.set(e)
              : a.teamsStatistic.selectedRow.set(void 0);
          }),
        },
        onSatisfactionRatingSelected: e.createCallback(
          (e) => ({ state: e }),
          "playerSatisfaction.onSatisfactionRatingSelected",
        ),
        setNotifications: ya((e) => {
          a.notificationList.set(e);
        }),
        pushNotifications: ya((e) => {
          0 !== e.length && a.notificationList.set([...a.notificationList.get(), ...e]);
        }),
      };
    },
  ),
  Ho = "NoProgress_e30a0572",
  Oo = "NoProgress_header_fd4fa20b",
  Vo = "NoProgress_description_965e21c0",
  zo = Sa(function () {
    const e = d.resolve("strings"),
      { controls: a } = Do();
    return (0, ht.jsxs)("div", {
      className: Ho,
      children: [
        (0, ht.jsx)("div", {
          className: Oo,
          children: e.readOrEmpty("battle_results.common.missions.noProgress.header"),
        }),
        (0, ht.jsx)("div", {
          className: Vo,
          children: e.readOrEmpty("battle_results.common.missions.noProgress.description"),
        }),
        (0, ht.jsx)(te, {
          theme: te.themes.secondary,
          onClick: a.openMissions,
          children: e.readOrEmpty("battle_results.common.missions.noProgress.button"),
        }),
      ],
    });
  });
var Wo = "MissionsProgress_ca7ca547",
  Mo = "MissionsProgress_content_b1e9d53b",
  Go = "MissionsProgress_verticalBar_a9f04f7f",
  $o = va.cubicBezier(0.23, 0, 0.57, 1),
  Lo = x("MissionsProgress", Wo);
function Uo(e) {
  return e.reduce((e, a) => (a.result.notifications && e.push(...a.result.notifications), e), []);
}
function Xo(e) {
  return Le(
    e,
    (e) => Boolean(e.result.animated),
    (e, a) => a,
  );
}
var Fo = Sa(function ({ className: e }) {
    const { model: a, controls: t } = Do(),
      { active: s } = D(),
      [n, r] = (0, lt.useState)(!1),
      [l, c] = (0, lt.useState)(!1),
      [d, m] = (0, lt.useState)(-1),
      u = (function (e) {
        const [a, t] = (0, lt.useState)({}),
          s = (0, lt.useRef)({}),
          n = (0, lt.useRef)({});
        return (
          (0, lt.useEffect)(() => {
            const r = [];
            function i(e, a) {
              (e.destroy(), delete s.current[a], delete n.current[a]);
            }
            return (
              (async function () {
                const l = await Promise.allSettled(
                  Le(
                    e,
                    (e) => !(e.url in a || e.url in n.current),
                    async (e) => {
                      ((n.current[e.url] = !0),
                        t((a) => ({ ...a, [e.url]: { status: "loading" } })));
                      const a = await ba(e.url);
                      return r.includes(e.url)
                        ? (i(a, e.url), { type: "rejected" })
                        : ((s.current[e.url] = a),
                          a
                            .init(...(e.args ?? []))
                            .then((a) => ({ plugin: a, url: e.url, type: "success" })));
                    },
                  ),
                ).then((e) =>
                  e.reduce(
                    (e, a) =>
                      "fulfilled" !== a.status
                        ? (console.error("Can not load plugin :", a.reason), e)
                        : ("rejected" === a.value.type ||
                            (e[a.value.url] = { status: "loaded", result: a.value.plugin }),
                          e),
                    { ...a },
                  ),
                );
                t(l);
                for (const e in Object.keys(l)) delete n.current[e];
              })(),
              () => {
                Object.keys(s.current)
                  .filter((a) => !e.some((e) => a === e.url))
                  .forEach((e) => {
                    if (e in n) return void r.push(e);
                    const a = s.current[e];
                    if (!a) return console.error(`Can't destroy plugin with url ${e}`);
                    i(a, e);
                  });
              }
            );
          }, [e]),
          a
        );
      })(a.computes.pathToPlugins()),
      _ = (0, lt.useMemo)(() => {
        return (
          (e = u),
          Object.entries(e)
            .map(([e, a]) => {
              const t = Na(Gl, a);
              return t.success
                ? t.output
                : (console.error(`Failure to load plugin: ${e}`, t.issues), { status: "failure" });
            })
            .filter((e) => "loaded" === e.status)
            .sort((e, a) => {
              const t = e.result.completed ? 1e3 * e.result.categoryOrder : e.result.categoryOrder;
              return (
                (a.result.completed ? 1e3 * a.result.categoryOrder : a.result.categoryOrder) - t
              );
            })
        );
        var e;
      }, [u]),
      { notifications: p, animatablePluginIndexes: b } = (0, lt.useMemo)(
        () => ({ notifications: Uo(_), animatablePluginIndexes: Xo(_) }),
        [_],
      );
    ma(() => m((e) => e + 1), d > -1 && d < b.length ? 600 : void 0);
    const [h, v] = g(() => ({
      from: { opacity: 0 },
      config: { duration: 660, easing: $o },
      onRest: () => m(0),
    }));
    return (
      (0, lt.useEffect)(() => {
        s === qa.progression &&
          (v.start({ to: { opacity: 1 } }), b.length > 0 && !1 === l && c(!0));
      }, [l, s, v, _, b]),
      (0, lt.useEffect)(() => {
        p.length > 0 && t.setNotifications(p);
      }, [t, p]),
      (0, lt.useEffect)(() => {
        l && s !== qa.progression && r(!0);
      }, [l, s]),
      (0, ht.jsx)(Lo, {
        className: e,
        children: (0, ht.jsx)(f.div, {
          style: h,
          className: Mo,
          children: la(u)
            ? (0, ht.jsx)(zo, {})
            : (0, ht.jsxs)(aa, {
                children: [
                  (0, ht.jsx)(Re, {
                    children: o(Object.entries(_), ([e, a], s) => {
                      const r = a.result.component;
                      return (0, ht.jsx)(
                        i,
                        {
                          children: (0, ht.jsx)(r, {
                            animation: s <= (b[d] ?? -1),
                            immediateAnimation: n,
                            pushNotifications: t.pushNotifications,
                          }),
                        },
                        e,
                      );
                    }),
                  }),
                  (0, ht.jsx)(de, { classNames: { base: Go } }),
                ],
              }),
        }),
      })
    );
  }),
  Ko = (0, lt.createContext)(null);
function qo() {
  const e = (0, lt.useContext)(Ko);
  if (null === e)
    throw new Error("You can use the achievements hooks only with the Achievements component");
  return e;
}
var Qo = { x: 50, y: -30, scale: 1.2, opacity: 0 };
function Yo({ children: e, achievements: a, springsProps: t, vehicleNation: s }) {
  const [n, r] = (0, lt.useState)(new Set()),
    [i, l] = (0, lt.useState)(void 0),
    [o, c] = re(a.length, () => ({ from: { ...Qo, ...t?.from }, ...t }), [a.length, t]),
    d = (0, lt.useMemo)(
      () => ({
        api: c,
        springs: o,
        vehicleNation: s,
        achievements: a,
        hoverIndex: i,
        setHoverIndex: l,
        completedAnimationIndexes: n,
        setCompletedAnimationIndexes: r,
      }),
      [c, o, s, a, i, l, n, r],
    );
  return (0, ht.jsx)(Ko.Provider, { value: d, children: e });
}
var Zo = {
    base: "Achievements_ee9c0189",
    animatedAchievement: "Achievements_animatedAchievement_4c71d33",
    achievement: "Achievements_achievement_b41909e2",
    achievement__extinct: "Achievements_achievement__extinct_19551569",
    achievementIcon: "Achievements_achievementIcon_e83ea27d",
    fadeIn: "Achievements_fadeIn_639a4a48",
    fadeInThreeQuarters: "Achievements_fadeInThreeQuarters_639a4a48",
    fadeInHalf: "Achievements_fadeInHalf_639a4a48",
    fadeOut: "Achievements_fadeOut_639a4a48",
    fadeInWithScale: "Achievements_fadeInWithScale_639a4a48",
    slideUp: "Achievements_slideUp_639a4a48",
    scale: "Achievements_scale_639a4a48",
    raysAppearance: "Achievements_raysAppearance_639a4a48",
    rotate: "Achievements_rotate_639a4a48",
    "reverse-rotate": "Achievements_reverse-rotate_639a4a48",
    glowAppearance: "Achievements_glowAppearance_639a4a48",
    highlightAppearance: "Achievements_highlightAppearance_639a4a48",
    blink: "Achievements_blink_639a4a48",
    slideUpIn: "Achievements_slideUpIn_639a4a48",
  },
  Jo = (0, lt.forwardRef)(function (
    { achievement: e, index: a, width: t, height: s, classNames: r },
    i,
  ) {
    const o = n({
        args: (0, lt.useMemo)(
          () => ({ tooltipId: e.tooltipId, tooltipArgs: e.tooltipArgs }),
          [e.tooltipId, e.tooltipArgs],
        ),
      }),
      c = q(),
      { hoverIndex: d, setHoverIndex: m, vehicleNation: u } = qo();
    return (0, ht.jsx)("div", {
      ...o,
      ref: i,
      className: F(Zo.achievement, Zo[`achievement__${no(a, d)}`], r?.achievement),
      onMouseEnter: function (e) {
        (c.play("mouse-enter", { original: e, target: "achievements:achievement" }),
          o.onMouseEnter(e),
          m(a));
      },
      onMouseLeave: () => {
        (o.onMouseLeave(), m(void 0));
      },
      children: (0, ht.jsx)(
        l,
        {
          width: t,
          height: s,
          path: io({ groupID: e.groupID, iconName: e.iconName, vehicleNation: u }),
          className: F(Zo.achievementIcon, r?.icon),
        },
        e.iconName,
      ),
    });
  }),
  ec = x("Rewards", Zo.base),
  ac =
    ((0, lt.memo)(function ({ width: e, height: a, classNames: t, className: s }) {
      const { achievements: n } = qo();
      return (0, ht.jsx)(ec, {
        className: s,
        children: o(n, (s, n) =>
          (0, ht.jsx)(Jo, { width: e, height: a, index: n, achievement: s, classNames: t }, s.name),
        ),
      });
    }),
    {
      base: "GroupedAchievements_636b322e",
      base__visible: "GroupedAchievements_base__visible_590e18a3",
      marksGroup: "GroupedAchievements_marksGroup_a52f04b2",
      epicAndHeroicGroup: "GroupedAchievements_epicAndHeroicGroup_74be9c12",
      othersGroup: "GroupedAchievements_othersGroup_681186bf",
      marksGroup__indentWithMarksOnGun:
        "GroupedAchievements_marksGroup__indentWithMarksOnGun_185ceb79",
      marksGroup__masteryIndent: "GroupedAchievements_marksGroup__masteryIndent_c64fb25b",
      epicAndHeroicGroup__indent: "GroupedAchievements_epicAndHeroicGroup__indent_6a27769d",
      animatedAchievement: "GroupedAchievements_animatedAchievement_9210ebd5",
      achievement: "GroupedAchievements_achievement_977416af",
      achievement__notInteractive: "GroupedAchievements_achievement__notInteractive_76fcea70",
      fadeIn: "GroupedAchievements_fadeIn_74be9c12",
      fadeInThreeQuarters: "GroupedAchievements_fadeInThreeQuarters_74be9c12",
      fadeInHalf: "GroupedAchievements_fadeInHalf_74be9c12",
      fadeOut: "GroupedAchievements_fadeOut_74be9c12",
      fadeInWithScale: "GroupedAchievements_fadeInWithScale_74be9c12",
      slideUp: "GroupedAchievements_slideUp_74be9c12",
      scale: "GroupedAchievements_scale_74be9c12",
      raysAppearance: "GroupedAchievements_raysAppearance_74be9c12",
      rotate: "GroupedAchievements_rotate_74be9c12",
      "reverse-rotate": "GroupedAchievements_reverse-rotate_74be9c12",
      glowAppearance: "GroupedAchievements_glowAppearance_74be9c12",
      highlightAppearance: "GroupedAchievements_highlightAppearance_74be9c12",
      blink: "GroupedAchievements_blink_74be9c12",
      slideUpIn: "GroupedAchievements_slideUpIn_74be9c12",
    }),
  tc = (0, lt.memo)(function ({
    achievements: e,
    startIndex: a,
    indent: t = 0,
    group: s,
    medalWidth: n,
    medalHeight: r,
    maxContainerWidth: i,
    hasSiblingGroups: l,
    updateGroupIndent: c,
  }) {
    const d = (0, lt.useRef)(null),
      { springs: m, achievements: u, completedAnimationIndexes: _, hoverIndex: p } = qo();
    return (
      Ne(() => {
        if (null === d.current) return;
        const a = d.current.offsetWidth + Math.floor((t / e.length) * 2),
          n = y(i);
        c(s, a < n ? Math.floor((n - a) / 2) : 0);
      }, [e.length, n, i, c]),
      (0, ht.jsx)("div", {
        style: { paddingLeft: t, paddingRight: t },
        className: F(ac[`${s}Group`], l && ac[`${s}Group__indent`]),
        children: o(e, (t, s) => {
          const i = u.length - a - s - 1;
          return (0, ht.jsx)(
            f.div,
            {
              ref: 0 === s ? d : void 0,
              className: ac.animatedAchievement,
              style: { ...m[i], zIndex: a + s === p ? e.length + 1 : e.length - s },
              children: (0, ht.jsx)(Jo, {
                classNames: {
                  achievement: F(ac.achievement, !1 === _.has(i) && ac.achievement__notInteractive),
                },
                achievement: t,
                width: n,
                height: r,
                index: a + s,
              }),
            },
            s,
          );
        }),
      })
    );
  });
function sc({ marksOnGun: e, hasSiblingGroups: a }) {
  return a && e ? ac.marksGroup__indentWithMarksOnGun : a ? ac.marksGroup__masteryIndent : void 0;
}
var nc = (0, lt.memo)(function ({
    achievements: e,
    startIndex: a,
    medalWidth: t,
    medalHeight: s,
    hasSiblingGroups: n,
  }) {
    const { springs: r, achievements: i, completedAnimationIndexes: l, hoverIndex: c } = qo();
    return (0, ht.jsx)("div", {
      className: F(
        ac.marksGroup,
        sc({ hasSiblingGroups: n, marksOnGun: e.some((e) => "marksOnGun" === e.name) }),
      ),
      children: o(e, (n, o) => {
        const d = i.length - a - o - 1;
        return (0, ht.jsx)(
          f.div,
          {
            className: ac.animatedAchievement,
            style: { ...r[d], zIndex: a + o === c ? e.length + 1 : e.length - o },
            children: (0, ht.jsx)(Jo, {
              classNames: {
                achievement: F(ac.achievement, !1 === l.has(d) && ac.achievement__notInteractive),
              },
              achievement: n,
              width: t,
              height: s,
              index: a + o,
            }),
          },
          o,
        );
      }),
    });
  }),
  rc = (0, lt.memo)(function ({ className: e }) {
    const a = k(
        {
          epicAndHeroic: { width: "120rem", height: "120rem", maxContainerWidth: 120 },
          others: { width: "100rem", height: "100rem", maxContainerWidth: 80 },
        },
        {
          large: {
            epicAndHeroic: { width: "160rem", height: "160rem", maxContainerWidth: 160 },
            others: { width: "140rem", height: "140rem", maxContainerWidth: 100 },
          },
          extraLarge: {
            epicAndHeroic: { width: "220rem", height: "220rem", maxContainerWidth: 220 },
            others: { width: "180rem", height: "180rem", maxContainerWidth: 130 },
          },
        },
      ),
      { achievements: t } = qo(),
      s = (0, lt.useMemo)(
        () =>
          (function (e) {
            return T(
              e,
              (e, a) => {
                switch (Jl(a)) {
                  case Ul:
                  case Xl:
                    e.marks.push(a);
                    break;
                  case Fl:
                  case Kl:
                  case ql:
                    if (mo.includes(a.name)) {
                      e.others.push(a);
                      break;
                    }
                    e.epicAndHeroic.push(a);
                    break;
                  default:
                    e.others.push(a);
                }
                return e;
              },
              { [lo]: [], [oo]: [], [co]: [] },
            );
          })(t),
        [t],
      ),
      [n, r] = (0, lt.useState)(() => ({
        epicAndHeroic: s.marks.length > 0 && s.epicAndHeroic.length > 0 ? void 0 : 0,
        others: s.epicAndHeroic.length + s.marks.length > 0 && s.others.length > 0 ? void 0 : 0,
      })),
      i = (0, lt.useCallback)(
        function (e, a) {
          r((t) => ({ ...t, [e]: a }));
        },
        [r],
      );
    return 0 === t.length
      ? null
      : (0, ht.jsxs)("div", {
          className: F(
            ac.base,
            void 0 !== n.epicAndHeroic && void 0 !== n.others && ac.base__visible,
            e,
          ),
          children: [
            s.marks.length > 0 &&
              (0, ht.jsx)(nc, {
                medalWidth: a.epicAndHeroic.width,
                medalHeight: a.epicAndHeroic.height,
                achievements: P(s.marks),
                startIndex: 0,
                hasSiblingGroups: s.epicAndHeroic.length + s.others.length > 0,
              }),
            s.epicAndHeroic.length > 0 &&
              (0, ht.jsx)(tc, {
                group: oo,
                medalWidth: a.epicAndHeroic.width,
                medalHeight: a.epicAndHeroic.height,
                maxContainerWidth: a.epicAndHeroic.maxContainerWidth,
                achievements: P(s.epicAndHeroic),
                startIndex: s.marks.length,
                updateGroupIndent: i,
                indent: n.epicAndHeroic,
                hasSiblingGroups: s.others.length > 0,
              }),
            s.others.length > 0 &&
              (0, ht.jsx)(tc, {
                group: co,
                medalWidth: a.others.width,
                medalHeight: a.others.height,
                maxContainerWidth: a.others.maxContainerWidth,
                achievements: P(s.others),
                startIndex: s.marks.length + s.epicAndHeroic.length,
                updateGroupIndent: i,
                indent: n.others,
              }),
          ],
        });
  }),
  ic = (0, lt.createContext)(null);
function lc() {
  const e = (0, lt.useContext)(ic);
  if (null === e)
    throw new Error("You can use the managable bonus hooks only with the ManagableBonus component");
  return e;
}
function oc({
  children: e,
  bonusState: a,
  restriction: t,
  usedAdvertisements: s,
  supportedStates: n,
  supportedAdvertisements: r = Ea,
  ...i
}) {
  const l = (0, lt.useMemo)(
    () => (
      Xe(Wa(a), `Bonus state ${a} is not supported`),
      {
        ...i,
        bonusState: a,
        restriction: t,
        supportedAdvertisements: r,
        state: Ha[a].define({ restriction: t, supportedAdvertisements: r, usedAdvertisements: s }),
      }
    ),
    [a, t, i, r, s],
  );
  return Array.isArray(n) && !1 === n.includes(a)
    ? (console.error(`State ${a} is not supported for the current game mode`), null)
    : (0, ht.jsx)(ic.Provider, { value: l, children: e });
}
var cc = {
  value: "Currency_value_a12c8cb4",
  fadeIn: "Currency_fadeIn_271064ec",
  fadeInThreeQuarters: "Currency_fadeInThreeQuarters_271064ec",
  fadeInHalf: "Currency_fadeInHalf_271064ec",
  fadeOut: "Currency_fadeOut_271064ec",
  fadeInWithScale: "Currency_fadeInWithScale_271064ec",
  slideUp: "Currency_slideUp_271064ec",
  scale: "Currency_scale_271064ec",
  raysAppearance: "Currency_raysAppearance_271064ec",
  rotate: "Currency_rotate_271064ec",
  "reverse-rotate": "Currency_reverse-rotate_271064ec",
  glowAppearance: "Currency_glowAppearance_271064ec",
  highlightAppearance: "Currency_highlightAppearance_271064ec",
  blink: "Currency_blink_271064ec",
  slideUpIn: "Currency_slideUpIn_271064ec",
};
function dc({ size: e, type: a, classNames: t, withoutPlus: s = !1, value: n }) {
  const r = "gold" === a ? "gold" : "integral";
  return (0, ht.jsx)(V, {
    reverse: !0,
    size: e,
    type: a,
    className: F(cc.currency, t?.currency),
    children: s
      ? (0, ht.jsx)("div", { className: F(cc.value, t?.value), children: Y.formatNumber(r, n) })
      : (0, ht.jsx)(ze, {
          className: F(cc.value, t?.value),
          path: "common.plusValueWithSpace",
          params: { value: Y.formatNumber(r, n) },
        }),
  });
}
var mc = "Advertising_50041e0d",
  uc = "Advertising_base__twoRows_2e4d12dc",
  _c = "Advertising_base__threeRows_5439f637",
  fc = "Advertising_currency_f20fcad",
  pc = "Advertising_currencyValue_18a0b419";
function bc() {
  const {
    state: e,
    supportedAdvertisements: a,
    bonusMultiplier: t,
    durationInDays: s,
    creditsThreshold: n,
    handleAdvertisement: r,
  } = lc();
  he(() => {
    void 0 !== a &&
      (!1 !== Ka(a, e)
        ? void 0 !== r
          ? r(e)
          : console.error(
              "The handler for advertisments is not provided. THe logic with cycled adverts will not work.",
            )
        : console.error(
            `The state in the component should be on of the followings ${a.join(", ")}`,
          ));
  });
  const i = d.resolve("strings");
  switch (e) {
    case La.creditsAdvertising:
      return (0, ht.jsx)(ze, {
        className: mc,
        path: "battle_results.common.details.premiumAdvertising.credits",
        params: {
          bonusCredits: (0, ht.jsx)(dc, {
            withoutPlus: !0,
            type: "credits",
            size: L.small,
            value: n,
            classNames: { currency: fc, value: pc },
          }),
          durationInDays: s,
        },
      });
    case La.premiumAdvertising:
      return (0, ht.jsx)(Ze, {
        className: F(mc, _c),
        text: i.readOrEmpty("battle_results.common.details.premiumPlus.premium"),
      });
    case La.squadAdvertising:
      return (0, ht.jsx)(Ze, {
        className: F(mc, uc),
        text: i.readOrEmpty("battle_results.common.details.premiumPlus.squad"),
      });
    case La.bonusAdvertising:
      return (0, ht.jsx)(Ze, {
        className: F(mc, _c),
        text: i.readOrEmpty("battle_results.common.details.premiumAdvertising.bonus"),
        params: { multiplier: t },
      });
    case La.questsAdvertising:
      return (0, ht.jsx)(Ze, {
        className: F(mc, uc),
        text: i.readOrEmpty("battle_results.common.details.premiumPlus.quests"),
      });
    default:
      return (console.error(`Advertising state ${e} is not supported`), null);
  }
}
var hc = "LeftBonusAttempts_a541b0b8",
  vc = "LeftBonusAttempts_count_24f93d48";
function gc({ count: e }) {
  return (0, ht.jsx)(ze, {
    upgradeLegacy: !0,
    params: {
      count: (0, ht.jsx)("span", { className: vc, children: Y.formatNumber("integral", e) }),
    },
    path: "battle_results.common.premiumBonus.bonusLeft",
    className: hc,
  });
}
var yc = {
  base: "Description_48571438",
  text: "Description_text_f0d64694",
  text__double: "Description_text__double_333f570f",
  fadeIn: "Description_fadeIn_49efcb55",
  fadeInThreeQuarters: "Description_fadeInThreeQuarters_49efcb55",
  fadeInHalf: "Description_fadeInHalf_49efcb55",
  fadeOut: "Description_fadeOut_49efcb55",
  fadeInWithScale: "Description_fadeInWithScale_49efcb55",
  slideUp: "Description_slideUp_49efcb55",
  scale: "Description_scale_49efcb55",
  raysAppearance: "Description_raysAppearance_49efcb55",
  rotate: "Description_rotate_49efcb55",
  "reverse-rotate": "Description_reverse-rotate_49efcb55",
  glowAppearance: "Description_glowAppearance_49efcb55",
  highlightAppearance: "Description_highlightAppearance_49efcb55",
  blink: "Description_blink_49efcb55",
  slideUpIn: "Description_slideUpIn_49efcb55",
};
function xc({ text: e, displayType: a = "single", withAttemts: t = !0 }) {
  const { leftBonusAttempts: s } = lc();
  return (0, ht.jsxs)("div", {
    className: yc.base,
    children: [
      (0, ht.jsx)(Ze, { text: e, className: F(yc.text, yc[`text__${a}`]) }),
      t && (0, ht.jsx)(gc, { count: s }),
    ],
  });
}
var Nc = "PremiumEarnings_d4b9118e",
  jc = "PremiumEarnings_wrapper_82e68328",
  Ic = "PremiumEarnings_wrapper__semiTransparent_bb0620c7",
  wc = "PremiumEarnings_label_94b3586c",
  Ac = "PremiumEarnings_label__highlight_7755be2e",
  Cc = "PremiumEarnings_currencies_d4b9118e",
  Bc = "PremiumEarnings_currency_3f1396eb",
  Sc = "PremiumEarnings_value_cbe7ec27";
function Rc() {
  const e = d.resolve("strings"),
    { premiumAndStandartEarnings: a } = lc();
  return (0, ht.jsxs)("div", {
    className: Nc,
    children: [
      (0, ht.jsxs)("div", {
        className: F(jc, Ic),
        children: [
          (0, ht.jsx)("div", {
            className: wc,
            children: e.readOrEmpty("battle_results.common.details.noPremTitle"),
          }),
          (0, ht.jsxs)("div", {
            className: Cc,
            children: [
              (0, ht.jsx)(dc, {
                withoutPlus: !0,
                size: L.small,
                type: "credits",
                classNames: { currency: Bc, value: Sc },
                value: a.baseCredits,
              }),
              (0, ht.jsx)(dc, {
                withoutPlus: !0,
                size: L.small,
                type: "tankXP",
                classNames: { currency: Bc, value: Sc },
                value: a.baseVehicleXP,
              }),
            ],
          }),
        ],
      }),
      (0, ht.jsxs)("div", {
        className: jc,
        children: [
          (0, ht.jsx)("div", {
            className: F(wc, Ac),
            children: e.readOrEmpty("battle_results.common.details.premTitle"),
          }),
          (0, ht.jsxs)("div", {
            className: Cc,
            children: [
              (0, ht.jsx)(dc, {
                withoutPlus: !0,
                size: L.small,
                type: "credits",
                classNames: { currency: Bc, value: Sc },
                value: a.premiumCredits,
              }),
              (0, ht.jsx)(dc, {
                withoutPlus: !0,
                size: L.small,
                type: "tankXP",
                classNames: { currency: Bc, value: Sc },
                value: a.premiumVehicleXP,
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
var Pc = "PremiumInfoCurrencies_value_5b83491e",
  kc = "PremiumInfoCurrencies_currency_6908b9d9",
  Tc = x("PremiumInfoCurrencies", "PremiumInfoCurrencies_8b21f7ee");
function Ec() {
  const e = k({ size: L.small }, { medium: { size: L.large } }),
    { premiumAndStandartEarnings: a } = lc();
  return (0, ht.jsxs)(Tc, {
    children: [
      (0, ht.jsx)(dc, {
        size: e.size,
        type: "credits",
        classNames: { currency: kc, value: Pc },
        value: a.creditsDiff,
      }),
      (0, ht.jsx)(dc, {
        size: e.size,
        type: "tankXP",
        classNames: { currency: kc, value: Pc },
        value: a.vehicleXPDiff,
      }),
    ],
  });
}
var Dc = x("Content"),
  Hc = (0, lt.forwardRef)(function (e, a) {
    const { state: t } = lc(),
      s = d.resolve("strings");
    return (0, ht.jsx)(Dc, {
      ...e,
      ref: a,
      children: (() => {
        switch (t) {
          case La.premiumInfo:
            return (0, ht.jsx)(Ec, {});
          case La.applyBonus:
          case La.appliedBonus:
          case La.noVehicle:
          case La.fasterEducationCrewActive:
          case La.fasterEducationCrewNotActive:
          case La.noCrew:
          case La.plusEarnings:
          case La.plusYouRock:
            return (0, ht.jsx)(xc, {
              text: s.readOrEmpty("battle_results.common.premiumBonus.description"),
              displayType: "single",
            });
          case La.isNotVictory:
            return (0, ht.jsx)(xc, {
              text: s.readOrEmpty("battle_results.common.premiumBonus.rule"),
              displayType: "double",
            });
          case La.requiredRecentBattleAndVehicle:
            return (0, ht.jsx)(xc, {
              text: s.readOrEmpty("battle_results.common.premiumBonus.expiredBattleResult"),
              displayType: "double",
            });
          case La.invalidBattleType:
            return (0, ht.jsx)(xc, {
              withAttemts: !1,
              text: s.readOrEmpty("battle_results.common.premiumBonus.unavailable"),
              displayType: "double",
            });
          case La.plusInfo:
            return (0, ht.jsx)(xc, {
              withAttemts: !1,
              text: s.readOrEmpty("battle_results.common.plusBonus.premiumPlusAdd"),
              displayType: "double",
            });
          case La.premiumEarnings:
            return (0, ht.jsx)(Rc, {});
          case La.premiumAdvertising:
          case La.creditsAdvertising:
          case La.squadAdvertising:
          case La.bonusAdvertising:
          case La.questsAdvertising:
            return (0, ht.jsx)(bc, {});
          default:
            return (console.error(`State ${t} is not supported`), null);
        }
      })(),
    });
  }),
  Oc = "AppliedBonusInfo_910a06bc",
  Vc = "AppliedBonusInfo_icon_208dd0cc";
function zc() {
  return (0, ht.jsxs)("div", {
    className: Oc,
    children: [
      (0, ht.jsx)("div", { className: Vc }),
      (0, ht.jsx)(ze, { path: "battle_results.common.premiumBonus.appliedBonus" }),
    ],
  });
}
var Wc = "ApplyButton_fa337b96",
  Mc = "ApplyButton_button_a471284",
  Gc = "ApplyButton_value_c22167ea";
function $c() {
  const e = d.resolve("strings"),
    { bonusXpDiff: a, applyBonus: t } = lc(),
    s = k(
      { iconSize: L.small, buttonSize: te.sizes.small },
      { large: { iconSize: L.large }, extraLarge: { buttonSize: te.sizes.medium } },
    );
  return (0, ht.jsxs)("div", {
    className: Wc,
    children: [
      (0, ht.jsx)(dc, { type: "tankXP", size: s.iconSize, value: a, classNames: { value: Gc } }),
      (0, ht.jsx)(te, {
        size: s.buttonSize,
        theme: te.themes.primary,
        className: Mc,
        onClick: t,
        soundTarget: "managable-bonus:apply-button",
        children: e.readOrEmpty("battle_results.common.premiumBonus.applyBonusBtn"),
      }),
    ],
  });
}
var Lc = "PlusEarnings_505f274c",
  Uc = "PlusEarnings_label_79ad021c",
  Xc = "PlusEarnings_link_649208b3",
  Fc = "PlusEarnings_currency_fddc9198",
  Kc = "PlusEarnings_value_fe187db9",
  qc = "withWotPlus",
  Qc = "withWotPremium";
var Yc = {
  [qc]: "battle_results.common.plusBonus.wotPlus",
  [Qc]: "battle_results.common.plusBonus.wotPremium",
};
function Zc({ onClick: e }) {
  const a = d.resolve("strings"),
    t = w().breakpoint,
    { wotPlusType: s, wotPremium: n, bonusXpDiff: r } = lc(),
    i = s === Oa.Core || s === Oa.Pro,
    l = (function (e, a) {
      return a && !1 === e ? qc : e && !1 === a ? Qc : void 0;
    })(i, n);
  if (void 0 !== l)
    return (0, ht.jsxs)("div", {
      className: Lc,
      children: [
        (0, ht.jsxs)("div", {
          className: Uc,
          children: [
            a.readOrEmpty("battle_results.common.plusBonus.bonusLeftAdditionalText"),
            (0, ht.jsx)("span", { className: Xc, onClick: e, children: a.readOrEmpty(Yc[l]) }),
          ],
        }),
        (0, ht.jsx)(dc, {
          type: "tankXP",
          size: t.weight >= G.medium.weight ? L.large : L.small,
          value: r,
          classNames: { currency: Fc, value: Kc },
        }),
      ],
    });
  console.error(
    `plus earnings state can't have such flag combination: wotPlus: ${i}, wotPremium: ${n}`,
  );
}
var Jc = "PlusYouRock_a108dad8",
  ed = "PlusYouRock_message_52bfa860",
  ad = "PlusYouRock_rock_6d6e55b1",
  td = "PlusYouRock_currency_73dcb93a",
  sd = "PlusYouRock_value_daab6eb6";
function nd() {
  const e = d.resolve("strings"),
    a = w().breakpoint,
    { dailyAppliedAdditionalXP: t } = lc();
  return (0, ht.jsxs)("div", {
    className: Jc,
    children: [
      (0, ht.jsxs)("div", {
        className: ed,
        children: [
          (0, ht.jsx)("span", {
            className: ad,
            children: e.readOrEmpty("battle_results.common.plusBonus.youRock"),
          }),
          " ",
          e.readOrEmpty("battle_results.common.plusBonus.earnedMessage"),
        ],
      }),
      (0, ht.jsx)(dc, {
        type: "tankXP",
        size: a.weight >= G.medium.weight ? L.large : L.small,
        value: t,
        classNames: { currency: td, value: sd },
      }),
    ],
  });
}
var rd = {
  base: "PremiumInfoButton_66b12c2",
  button: "PremiumInfoButton_button_870d4076",
  buttonHint: "PremiumInfoButton_buttonHint_1ee6743f",
  fadeIn: "PremiumInfoButton_fadeIn_30b191d",
  fadeInThreeQuarters: "PremiumInfoButton_fadeInThreeQuarters_30b191d",
  fadeInHalf: "PremiumInfoButton_fadeInHalf_30b191d",
  fadeOut: "PremiumInfoButton_fadeOut_30b191d",
  fadeInWithScale: "PremiumInfoButton_fadeInWithScale_30b191d",
  slideUp: "PremiumInfoButton_slideUp_30b191d",
  scale: "PremiumInfoButton_scale_30b191d",
  raysAppearance: "PremiumInfoButton_raysAppearance_30b191d",
  rotate: "PremiumInfoButton_rotate_30b191d",
  "reverse-rotate": "PremiumInfoButton_reverse-rotate_30b191d",
  glowAppearance: "PremiumInfoButton_glowAppearance_30b191d",
  highlightAppearance: "PremiumInfoButton_highlightAppearance_30b191d",
  blink: "PremiumInfoButton_blink_30b191d",
  slideUpIn: "PremiumInfoButton_slideUpIn_30b191d",
};
function id({ onClick: e, withLabel: a = !1 }) {
  const t = d.resolve("strings"),
    { breakpoint: s } = w(),
    n = s.weight > G.large.weight ? te.sizes.medium : te.sizes.small;
  return (0, ht.jsxs)("div", {
    className: F(rd.base, a && rd.base__withLabel),
    children: [
      a &&
        (0, ht.jsx)("div", {
          className: rd.buttonHint,
          children: t.readOrEmpty("battle_results.common.premiumBonus.earnMore"),
        }),
      (0, ht.jsx)(te, {
        className: rd.button,
        size: a ? te.sizes.small : n,
        theme: te.themes.primary,
        onClick: e,
        soundTarget: "managable-bonus:premium-info-button",
        children: t.readOrEmpty("battle_results.common.details.getPremBtn"),
      }),
    ],
  });
}
var ld = "Restriction_8b730e49",
  od = "Restriction_iconWrapper_ac9b1b94",
  cd = "Restriction_icon_ef5c0819",
  dd = "Restriction_formattedText_b2d2b647";
function md({ path: e, tooltipParams: a }) {
  const t = A(a);
  return (0, ht.jsx)("div", {
    className: ld,
    children: (0, ht.jsx)(ze, {
      path: e,
      className: dd,
      params: {
        info: (0, ht.jsx)("span", {
          ...t,
          className: od,
          children: (0, ht.jsx)(ae, { path: "post_battle.info", className: cd }),
        }),
      },
    }),
  });
}
var ud = x("Footer"),
  _d = (0, lt.forwardRef)(function (e, a) {
    const { state: t, showBonusDetails: s } = lc(),
      n = d.resolve("strings");
    return (0, ht.jsx)(ud, {
      ...e,
      ref: a,
      children: (() => {
        switch (t) {
          case La.premiumInfo:
            return (0, ht.jsx)(id, { withLabel: !0, onClick: s });
          case La.applyBonus:
            return (0, ht.jsx)($c, {});
          case La.appliedBonus:
            return (0, ht.jsx)(zc, {});
          case La.noVehicle:
            return (0, ht.jsx)(md, {
              path: "battle_results.common.premiumBonus.tankStateChangedWithInfo",
              tooltipParams: {
                header: n.readOrEmpty(
                  "tooltips.battleResults.premiumBonus.tankStateChanged.header",
                ),
                body: n.readOrEmpty("tooltips.battleResults.premiumBonus.tankStateChanged.body"),
              },
            });
          case La.fasterEducationCrewActive:
            return (0, ht.jsx)(md, {
              path: "battle_results.common.premiumBonus.isXPToTmenEnabledWithInfo",
              tooltipParams: {
                body: n.readOrEmpty("tooltips.battleResults.premiumBonus.xpToTmenChanged.body"),
              },
            });
          case La.fasterEducationCrewNotActive:
            return (0, ht.jsx)(md, {
              path: "battle_results.common.premiumBonus.isXPToTmenDisabledWithInfo",
              tooltipParams: {
                body: n.readOrEmpty("tooltips.battleResults.premiumBonus.xpToTmenChanged.body"),
              },
            });
          case La.noCrew:
            return (0, ht.jsx)(md, {
              path: "battle_results.common.premiumBonus.tankmenStateChangedWithInfo",
              tooltipParams: {
                header: n.readOrEmpty(
                  "tooltips.battleResults.premiumBonus.tankmenStateChanged.header",
                ),
                body: n.readOrEmpty("tooltips.battleResults.premiumBonus.tankmenStateChanged.body"),
              },
            });
          case La.plusInfo:
            return (0, ht.jsx)(id, { onClick: s });
          case La.plusEarnings:
            return (0, ht.jsx)(Zc, { onClick: s });
          case La.plusYouRock:
            return (0, ht.jsx)(nd, {});
          case La.creditsAdvertising:
          case La.premiumAdvertising:
          case La.squadAdvertising:
          case La.bonusAdvertising:
          case La.questsAdvertising:
            return (0, ht.jsx)(id, { onClick: s });
          default:
            return null;
        }
      })(),
    });
  }),
  fd = {
    icon: "Header_icon_6d03683a",
    base__premiumInfo: "Header_base__premiumInfo_65f475ba",
    base__premiumEarnings: "Header_base__premiumEarnings_65f475ba",
    base__premiumAdvertising: "Header_base__premiumAdvertising_65f475ba",
    base__applyBonus: "Header_base__applyBonus_65f475ba",
    base__appliedBonus: "Header_base__appliedBonus_65f475ba",
    base__noVehicle: "Header_base__noVehicle_65f475ba",
    base__fasterEducationCrewActive: "Header_base__fasterEducationCrewActive_65f475ba",
    base__fasterEducationCrewNotActive: "Header_base__fasterEducationCrewNotActive_65f475ba",
    base__noCrew: "Header_base__noCrew_65f475ba",
    base__plusInfo: "Header_base__plusInfo_65f475ba",
    base__plusEarnings: "Header_base__plusEarnings_65f475ba",
    base__plusYouRock: "Header_base__plusYouRock_65f475ba",
    base__bonusAdvertising: "Header_base__bonusAdvertising_65f475ba",
    base__isNotVictory: "Header_base__isNotVictory_65f475ba",
    base__requiredRecentBattleAndVehicle: "Header_base__requiredRecentBattleAndVehicle_65f475ba",
    base__invalidBattleType: "Header_base__invalidBattleType_65f475ba",
    base__creditsAdvertising: "Header_base__creditsAdvertising_65f475ba",
    base__squadAdvertising: "Header_base__squadAdvertising_65f475ba",
    base__questsAdvertising: "Header_base__questsAdvertising_65f475ba",
    bonusMultiplier: "Header_bonusMultiplier_f62ee8c5",
    text: "Header_text_52d638",
    text__textOverlay: "Header_text__textOverlay_90669143",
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
  },
  pd = x("Header"),
  bd = (0, lt.forwardRef)(function ({ className: e, classNames: a, ...t }, s) {
    const { state: n, bonusMultiplier: r } = lc(),
      i = d
        .resolve("strings")
        .readOrEmpty("battle_results.common.premiumBonus.bonusMultiplier")
        .replace("{{value}}", r.toString());
    return (0, ht.jsx)(pd, {
      ref: s,
      className: F(fd[`base__${n}`], e),
      ...t,
      children: (0, ht.jsx)("div", {
        className: F(fd.icon, a?.icon),
        children: (0, ht.jsx)(C, {
          classNames: {
            base: fd.bonusMultiplier,
            text: fd.text,
            textOverlay: F(fd.text, fd.text__textOverlay),
          },
          children: i,
        }),
      }),
    });
  }),
  hd = x("ManagableBonus", "ManagableBonus_55c8d52d"),
  vd = (0, lt.memo)(hd);
((vd.Header = bd), (vd.Content = Hc), (vd.Footer = _d));
var gd = {
  bonus__disabled: "Bonus_bonus__disabled_d9abacdd",
  content: "Bonus_content_58a93521",
  bonus__premiumInfo: "Bonus_bonus__premiumInfo_d9abacdd",
  bonus__applyBonus: "Bonus_bonus__applyBonus_d9abacdd",
  bonus__appliedBonus: "Bonus_bonus__appliedBonus_d9abacdd",
  bonus__isNotVictory: "Bonus_bonus__isNotVictory_d9abacdd",
  bonus__invalidBattleType: "Bonus_bonus__invalidBattleType_d9abacdd",
  bonus__requiredRecentBattleAndVehicle: "Bonus_bonus__requiredRecentBattleAndVehicle_d9abacdd",
  bonus__noVehicle: "Bonus_bonus__noVehicle_d9abacdd",
  bonus__fasterEducationCrewActive: "Bonus_bonus__fasterEducationCrewActive_d9abacdd",
  bonus__fasterEducationCrewNotActive: "Bonus_bonus__fasterEducationCrewNotActive_d9abacdd",
  bonus__noCrew: "Bonus_bonus__noCrew_d9abacdd",
  bonus__premiumEarnings: "Bonus_bonus__premiumEarnings_d9abacdd",
  bonus__plusInfo: "Bonus_bonus__plusInfo_d9abacdd",
  bonus__plusEarnings: "Bonus_bonus__plusEarnings_d9abacdd",
  bonus__plusYouRock: "Bonus_bonus__plusYouRock_d9abacdd",
  bonus__creditsAdvertising: "Bonus_bonus__creditsAdvertising_d9abacdd",
  bonus__premiumAdvertising: "Bonus_bonus__premiumAdvertising_d9abacdd",
  bonus__squadAdvertising: "Bonus_bonus__squadAdvertising_d9abacdd",
  bonus__questsAdvertising: "Bonus_bonus__questsAdvertising_d9abacdd",
  bonus__bonusAdvertising: "Bonus_bonus__bonusAdvertising_d9abacdd",
  footer: "Bonus_footer_9b2e3fe3",
  fadeIn: "Bonus_fadeIn_d9abacdd",
  fadeInThreeQuarters: "Bonus_fadeInThreeQuarters_d9abacdd",
  fadeInHalf: "Bonus_fadeInHalf_d9abacdd",
  fadeOut: "Bonus_fadeOut_d9abacdd",
  fadeInWithScale: "Bonus_fadeInWithScale_d9abacdd",
  slideUp: "Bonus_slideUp_d9abacdd",
  scale: "Bonus_scale_d9abacdd",
  raysAppearance: "Bonus_raysAppearance_d9abacdd",
  rotate: "Bonus_rotate_d9abacdd",
  "reverse-rotate": "Bonus_reverse-rotate_d9abacdd",
  glowAppearance: "Bonus_glowAppearance_d9abacdd",
  highlightAppearance: "Bonus_highlightAppearance_d9abacdd",
  blink: "Bonus_blink_d9abacdd",
  slideUpIn: "Bonus_slideUpIn_d9abacdd",
};
function yd({ className: e }) {
  const { state: a } = lc(),
    { completedSteps: t } = qt();
  return (0, ht.jsxs)(vd, {
    className: F(gd.bonus, gd[`bonus__${a}`], !1 === t.has(Xt.third) && gd.bonus__disabled, e),
    children: [
      (0, ht.jsx)(vd.Header, {}),
      (0, ht.jsx)(vd.Content, { className: gd.content }),
      (0, ht.jsx)(vd.Footer, { className: gd.footer }),
    ],
  });
}
var xd = "AnimatedNumber_958fc84e",
  Nd = "AnimatedNumber_slotMachineDigit_a9587a5a",
  jd = "AnimatedNumber_plugChar_c66678",
  Id = "AnimatedNumber_digitsList_2065427d",
  wd = va.cubicBezier(0.33, 0, 0.25, 1);
function Ad({ immediate: e, symbol: a, step: t, delay: s, first: n, handleFirstRest: r }) {
  const [i, l] = (0, lt.useState)(!1),
    [o, c] = g(() => ({ from: { y: 0, opacity: 0 } })),
    d = /^\d$/.test(a);
  const m = d ? parseInt(a) : 1;
  return (
    (0, lt.useEffect)(() => {
      i && n && r();
    }, [i, n, r]),
    (0, lt.useEffect)(() => {
      t > 0 &&
        (e && l(!0),
        c.start({
          delay: i ? 0 : s,
          from: { y: e ? -m * t : t, opacity: 1 },
          to: { y: -m * t, opacity: 1 },
          config: { duration: 600, easing: wd },
          immediate: e || i,
          onRest() {
            l(!0);
          },
        }));
    }, [t, c, i, s, m, e]),
    (0, ht.jsxs)("div", {
      className: Nd,
      children: [
        (0, ht.jsx)("div", { className: jd, children: a }),
        (0, ht.jsx)(f.div, {
          style: o,
          className: Id,
          children: ca(0, m + 1, (e) =>
            d
              ? (0, ht.jsx)("div", { children: e }, e)
              : (0, ht.jsx)("div", { style: { height: t }, children: e > 0 ? a : null }, e),
          ),
        }),
      ],
    })
  );
}
var Cd = (0, lt.memo)(function ({
    immediate: e,
    value: a,
    readyToAnimate: t,
    className: s,
    handleAnimationFinished: n,
    type: r,
  }) {
    const [i, l] = _a(),
      o = (0, lt.useMemo)(() => a.split(""), [a]),
      c = (0, lt.useCallback)(() => n(r), [n, r]);
    return (0, ht.jsx)("div", {
      ref: i,
      className: F(xd, s),
      children: o.map((s, n) =>
        (0, ht.jsx)(
          Ad,
          {
            first: 0 === n,
            handleFirstRest: c,
            immediate: e,
            delay: 200 * (o.length - n),
            symbol: s,
            step: l.type === le.measured && t ? l.size.height : 0,
          },
          `${a}-${n}`,
        ),
      ),
    });
  }),
  Bd = "Currency_10720e2d",
  Sd = "Currency_icon_4d923f64",
  Rd = "Currency_icon__visible_9c676b12",
  Pd = "Currency_value_b21680b3",
  kd = { xp: "tankXP", crystal: "crystal", credits: "credits", gold: "gold" },
  Td = Object.keys(kd);
function Ed({
  immediate: e,
  type: a,
  value: t,
  size: s,
  visibleIfZero: n,
  readyToAnimate: r,
  handleAnimationFinished: i,
}) {
  return ((e) => Td.includes(e))(a)
    ? 0 !== t || n
      ? (0, ht.jsx)(V, {
          reverse: !0,
          type: kd[a],
          size: s,
          className: Bd,
          classNames: { icon: F(Sd, (r || e) && Rd) },
          children: (0, ht.jsx)(Cd, {
            className: Pd,
            immediate: e,
            readyToAnimate: r,
            type: a,
            handleAnimationFinished: i,
            value: Y.formatNumber(a === Ca.gold ? "gold" : "integral", t),
          }),
        })
      : null
    : (console.error(`There is no such currency in the template literal: ${a}`), null);
}
var Dd = x("Currencies", "Currencies_5b11a533"),
  Hd = Sa(function ({ className: e }) {
    const [t, s] = (0, lt.useState)(!1),
      [n, r] = (0, lt.useState)(new Set()),
      [i, l] = (0, lt.useState)(!1),
      { model: c } = Do(),
      d = c.computes.earnedCurrencies(),
      m = c.additionalBonus.get(),
      u = oe(d),
      _ = q(),
      { step: f, setAllCurrenciesAniamted: p } = qt(),
      b = k({ value: L.medium }, { medium: { value: L.large }, large: { value: L.extraLarge } });
    ((0, lt.useEffect)(() => {
      void 0 !== u && u !== d && _.play("startRolling", { target: "overview:currencies" });
    }, [d, u, _, f]),
      (0, lt.useEffect)(() => {
        (f !== Xt.third && f !== Xt.immediate) ||
          (f === Xt.third && _.play("startRolling", { target: "overview:currencies" }), s(!0));
      }, [f, _]),
      (0, lt.useEffect)(() => {
        n.size === d.filter(({ value: e, visibleIfZero: a }) => e > 0 || a).length &&
          (f !== Xt.immediate && _.play("stopRolling", { target: "overview:currencies" }),
          p(!0),
          m.bonusState === Ma.PremiumBonus &&
            m.restriction === Va.NoRestriction &&
            (r((e) => a(e, "xp")), l(!0)));
      }, [f, n, d, _, m.bonusState, m.restriction, p]));
    const h = (0, lt.useCallback)(function (e) {
      r((a) => z(a, e));
    }, []);
    return (0, ht.jsx)(Dd, {
      className: e,
      children: o(d, (e) =>
        (0, ht.jsx)(
          Ed,
          {
            readyToAnimate: t,
            size: b.value,
            handleAnimationFinished: h,
            immediate: f === Xt.immediate && !1 === i,
            ...e,
          },
          e.type,
        ),
      ),
    });
  }),
  Od = "Overview_flare_5277bd9e",
  Vd = "Overview_vignette_ff9b1e99",
  zd = "Overview_6f9734b8",
  Wd = "Overview_info_88809345",
  Md = "Overview_battleStatusContainer_add752bc",
  Gd = "Overview_dividerWrapper_a8c790eb",
  $d = "Overview_base__simplified_8249f573",
  Ld = "Overview_statusText_be513c69",
  Ud = "Overview_divider_652a671e",
  Xd = "Overview_dividerImage_2a8a0c0e",
  Fd = "Overview_rewards_77ba059e",
  Kd = "Overview_rewards__long_2a861c93",
  qd = "Overview_currencies_5c3cba28",
  Qd = "Overview_achievements_6ffbee5a",
  Yd = "Overview_rewardsDivider_5517ff41",
  Zd = "Overview_bonus_30af9d4",
  Jd = Sa(function () {
    const { model: e } = Do(),
      { active: a } = D(),
      [{ x: s }, n] = g(() => ({ x: 0 })),
      r = e.computes.isWin()
        ? R.images.comp7.gui.maps.icons.backgrounds.no_epic_victory_flare()
        : R.images.comp7.gui.maps.icons.backgrounds.no_epic_draw_defeat_flare(),
      i = (0, lt.useRef)(null);
    return (
      (0, lt.useEffect)(() => {
        if (a === qa.overview)
          return Ke.move(function ([e]) {
            const a = t().width,
              s = 2 * (e.clientX / a - 0.5);
            n.start({ x: 3 * s });
          });
      }),
      (0, ht.jsx)(f.div, {
        ref: i,
        className: Od,
        style: {
          backgroundImage: `url(${r})`,
          backgroundPosition: s.to((e) => `${50 + e}% center`),
        },
      })
    );
  }),
  em = (0, lt.createContext)(null);
function am() {
  const e = (0, lt.useContext)(em);
  if (null === e)
    throw new Error(
      "You can use the expandable overlay hooks only with the ExpandableOverlay widget component",
    );
  return e;
}
function tm({ children: e, visible: a, changeVisible: t, closedPosition: s, animationProps: n }) {
  const [r, i] = (0, lt.useState)(a ?? !1),
    [l, o] = g(() => ({
      from: { ...n, y: r ? "0" : s, backgroundColor: r ? "rgba(18, 19, 22, 0.8)" : "transparent" },
    })),
    [c, d] = g(() => ({ from: { opacity: r ? 1 : 0 } })),
    [m, u] = g(() => ({ from: { x: "-50%", y: "0", rotate: 180, opacity: 1 } }));
  ((0, lt.useLayoutEffect)(() => {
    void 0 !== a && i(a);
  }, [a]),
    (0, lt.useEffect)(() => {
      t?.(r);
    }, [r, t]));
  const _ = (0, lt.useMemo)(
    () => ({
      opened: r,
      closedPosition: s,
      animationProps: n,
      handleOpen: i,
      overlayStyles: l,
      overlayApi: o,
      shadowStyles: c,
      shadowApi: d,
      arrowStyles: m,
      arrowStylesApi: u,
    }),
    [r, s, n, i, l, o, c, d, m, u],
  );
  return (0, ht.jsx)(em.Provider, { value: _, children: e });
}
var sm = "HintKey_keyButton_e4149405",
  nm = "HintKey_background_e4149405",
  rm = "HintKey_border_71616e63",
  im = "HintKey_content_63ecef8",
  lm = "HintKey_triangle_fb0bc682",
  om = "HintKey_triangleNoise_6e72dfca",
  cm = x("PersoanlEfficiencyHintKey", "HintKey_2efc42a0");
var dm = {
    base: "OverlayDivider_fcc0c30",
    divider: "OverlayDivider_divider_1acaec30",
    divider__right: "OverlayDivider_divider__right_546d0e74",
    base__closed: "OverlayDivider_base__closed_ceb65522",
    dividerImageElement: "OverlayDivider_dividerImageElement_9babecb0",
    fadeIn: "OverlayDivider_fadeIn_ceb65522",
    fadeInThreeQuarters: "OverlayDivider_fadeInThreeQuarters_ceb65522",
    fadeInHalf: "OverlayDivider_fadeInHalf_ceb65522",
    fadeOut: "OverlayDivider_fadeOut_ceb65522",
    fadeInWithScale: "OverlayDivider_fadeInWithScale_ceb65522",
    slideUp: "OverlayDivider_slideUp_ceb65522",
    scale: "OverlayDivider_scale_ceb65522",
    raysAppearance: "OverlayDivider_raysAppearance_ceb65522",
    rotate: "OverlayDivider_rotate_ceb65522",
    "reverse-rotate": "OverlayDivider_reverse-rotate_ceb65522",
    glowAppearance: "OverlayDivider_glowAppearance_ceb65522",
    highlightAppearance: "OverlayDivider_highlightAppearance_ceb65522",
    blink: "OverlayDivider_blink_ceb65522",
    slideUpIn: "OverlayDivider_slideUpIn_ceb65522",
  },
  mm = (0, lt.forwardRef)(function ({ className: e, classNames: a }, t) {
    const { opened: s } = am();
    return (0, ht.jsxs)("div", {
      ref: t,
      className: F(dm.base, !s && dm.base__closed, a?.base, e),
      children: [
        (0, ht.jsx)(ts, {
          classNames: {
            base: F(dm.divider, dm.divider__left, a?.divider?.base),
            image: F(dm.dividerImageElement, a?.divider?.image),
          },
        }),
        (0, ht.jsx)(ts, {
          classNames: {
            base: F(dm.divider, dm.divider__right, a?.divider?.base, a?.rightDivider?.base),
            image: F(dm.dividerImageElement, a?.divider?.image, a?.rightDivider?.image),
          },
        }),
      ],
    });
  }),
  um = "ExpandableOverlay_7ce5a85e",
  _m = "ExpandableOverlay_base__opened_7d677539",
  fm = "ExpandableOverlay_shadow_644e64b8",
  pm = (0, lt.forwardRef)(function ({ children: e }, a) {
    const { opened: t, handleOpen: s, overlayStyles: n, shadowStyles: r } = am(),
      i = q();
    return (
      (0, lt.useEffect)(() => {
        function e(e) {
          (s(!1), t && i.play("closeOverlay", { original: e, target: "expandable-overlay" }));
        }
        return (
          document.addEventListener("click", e),
          () => document.removeEventListener("click", e)
        );
      }, [t, i, s]),
      (0, ht.jsxs)(f.div, {
        ref: a,
        "data-name": "ExpandableOverlay",
        className: F(um, t && _m),
        style: n,
        onClick: function (e) {
          (e.stopPropagation(),
            !1 === t &&
              (i.play("click", { original: e, target: "expandable-overlay" }),
              i.play("openOverlay", { original: e, target: "expandable-overlay" }),
              s(!0)));
        },
        children: [(0, ht.jsx)(f.div, { className: fm, style: r }), e],
      })
    );
  });
((pm.HintKey = function ({
  disabled: e,
  throttleDelay: a = 600,
  classNames: t,
  keyCode: s = v.SPACE,
  triangleNoisePath: n = "post_battle.noise",
}) {
  const { handleOpen: r, arrowStyles: i } = am(),
    o = q(),
    c = $(
      (a) => {
        e ||
          (o.play("click", { original: a, target: "expandable-overlay:hint-key" }),
          r(
            (e) => (
              o.play(e ? "closeOverlay" : "openOverlay", {
                original: a,
                target: "expandable-overlay:hint-key",
              }),
              !e
            ),
          ));
      },
      [e, r, o],
      a,
    );
  return (0, ht.jsx)(ht.Fragment, {
    children: (0, ht.jsxs)(cm, {
      className: t?.base,
      onClick: (e) => {
        (e.stopPropagation(),
          r(
            (a) => (
              o.play(a ? "closeOverlay" : "openOverlay", {
                original: e,
                target: "expandable-overlay:hint-key",
              }),
              !a
            ),
          ));
      },
      children: [
        (0, ht.jsx)(Z, {
          keyCode: s,
          classNames: {
            base: F(sm, t?.keyButton),
            background: F(nm, t?.keyButton?.background),
            content: F(im, t?.keyButton?.content),
            border: F(rm, t?.keyButton?.border),
          },
          soundTarget: "expandable-overlay:hint-key",
          onActive: c,
          children: (0, ht.jsx)(Z.Code, {}),
        }),
        (0, ht.jsx)(f.div, {
          className: F(lm, t?.triangle),
          style: i,
          children: (0, ht.jsx)(l, { fit: "cover", path: n, className: F(om, t?.triangleNoise) }),
        }),
      ],
    }),
  });
}),
  (pm.OverlayDivider = mm));
var bm = "PrestigePointsCell_image_f905fab0",
  hm = "HeaderCell_cellWithValue_78949e6d",
  vm = "HeaderCell_cellWithValue__totalInfo_789bf7be",
  gm = "HeaderCell_cellWithValue__zeroIndent_334269c9",
  ym = "HeaderCell_wrapper_7849c6a",
  xm = "HeaderCell_imageWrapper_a570c717",
  Nm = "HeaderCell_value_f7bb7c82",
  jm = "HeaderCell_cellWithText_710c47ce",
  Im = "HeaderCell_text_35220206";
function wm({ value: e, className: a }) {
  return (0, ht.jsx)("div", {
    ...H({
      contentId: d
        .resolve("views")
        .read((e) => e.comp7.mono.lobby.tooltips.prestige_points_info_tooltip("resId")),
    }),
    className: F(hm, vm, a),
    children: (0, ht.jsxs)("div", {
      className: ym,
      children: [
        (0, ht.jsx)("div", { className: Nm, children: Y.formatNumber("integral", e) }),
        (0, ht.jsx)("div", { className: xm, children: (0, ht.jsx)("div", { className: bm }) }),
      ],
    }),
  });
}
var Am = "account",
  Cm = "vehicle",
  Bm = "targetKills",
  Sm = "damageDealt",
  Rm = "damageBlockedByArmor",
  Pm = "damageAssisted",
  km = "damageAssistedStun",
  Tm = "spotted",
  Em = "criticalDamage",
  Dm = {
    [Bm]: "library.crossed_tank",
    [Sm]: "library.cross_with_gap",
    [Rm]: "library.blocked",
    [Pm]: "library.double_target",
    [km]: "library.arrow_with_fading",
    [Tm]: "library.eyebrow",
    [Em]: "library.gear_with_gap",
  };
var Hm = { behaviour: je.contentResponsive, minSize: "0rem", maxSize: "1000rem" },
  Om = {
    [Am]: {
      [N.extraSmall]: { behaviour: je.static, size: "200rem" },
      [N.medium]: { behaviour: je.static, size: "200rem" },
      [N.large]: { behaviour: je.static, size: "200rem" },
      [N.extraLarge]: { behaviour: je.static, size: "229rem" },
    },
    [Cm]: {
      [N.extraSmall]: { behaviour: je.static, size: "182rem" },
      [N.medium]: { behaviour: je.static, size: "186rem" },
      [N.large]: { behaviour: je.static, size: "216rem" },
      [N.extraLarge]: { behaviour: je.static, size: "239rem" },
    },
  },
  Vm = {
    base: "BaseCapture_4cb6b6d6",
    icon: "BaseCapture_icon_d32c372c",
    label: "BaseCapture_label_8bdb9b9c",
    wrapper: "BaseCapture_wrapper_c1a0082e",
    fadeIn: "BaseCapture_fadeIn_8bdb9b9c",
    fadeInThreeQuarters: "BaseCapture_fadeInThreeQuarters_8bdb9b9c",
    fadeInHalf: "BaseCapture_fadeInHalf_8bdb9b9c",
    fadeOut: "BaseCapture_fadeOut_8bdb9b9c",
    fadeInWithScale: "BaseCapture_fadeInWithScale_8bdb9b9c",
    slideUp: "BaseCapture_slideUp_8bdb9b9c",
    scale: "BaseCapture_scale_8bdb9b9c",
    raysAppearance: "BaseCapture_raysAppearance_8bdb9b9c",
    rotate: "BaseCapture_rotate_8bdb9b9c",
    "reverse-rotate": "BaseCapture_reverse-rotate_8bdb9b9c",
    glowAppearance: "BaseCapture_glowAppearance_8bdb9b9c",
    highlightAppearance: "BaseCapture_highlightAppearance_8bdb9b9c",
    blink: "BaseCapture_blink_8bdb9b9c",
    slideUpIn: "BaseCapture_slideUpIn_8bdb9b9c",
  };
function zm({ assault: e, defend: a, classNames: t, className: s }) {
  const n = d.resolve("strings"),
    r = d.resolve("views"),
    i = H({
      contentId: r.read((e) => e.lobby.tooltips.BattleResultsStatsTooltipView("resId")),
      args: { paramType: "capturePoints" },
    }),
    o = H({
      contentId: r.read((e) => e.lobby.tooltips.BattleResultsStatsTooltipView("resId")),
      args: { paramType: "droppedCapturePoints" },
    });
  return (0, ht.jsxs)("div", {
    className: F(Vm.base, s),
    children: [
      (0, ht.jsx)("div", {
        className: F(Vm.label, t?.label),
        children: n.readOrEmpty("battle_results.common.battleEfficiency.baseCapture"),
      }),
      (0, ht.jsxs)("div", {
        ...i,
        className: Vm.wrapper,
        children: [
          (0, ht.jsx)("div", { className: F(Vm.value, t?.value), children: e }),
          (0, ht.jsx)(l, {
            path: "post_battle.assault",
            width: "32rem",
            height: "32rem",
            className: F(Vm.icon, t?.icon),
          }),
        ],
      }),
      (0, ht.jsxs)("div", {
        ...o,
        className: Vm.wrapper,
        children: [
          (0, ht.jsx)("div", { className: F(Vm.value, t?.value), children: a }),
          (0, ht.jsx)(l, {
            path: "post_battle.defend",
            width: "32rem",
            height: "32rem",
            className: F(Vm.icon, t?.icon),
          }),
        ],
      }),
    ],
  });
}
var Wm = (0, lt.createContext)(null);
function Mm() {
  const e = (0, lt.useContext)(Wm);
  if (null === e)
    throw new Error(
      "You can use the personal efficiency hooks only with the PersonalEfficiency widget component",
    );
  return e;
}
function Gm({ iconsConfig: e, children: a }) {
  const t = (0, lt.useMemo)(() => ({ iconsConfig: { ...Dm, ...(e || {}) } }), [e]);
  return (0, ht.jsx)(Wm.Provider, { value: t, children: a });
}
var $m = "IconCell_99b0caec",
  Lm = (0, lt.memo)(function ({ value: e, name: a, userName: t, className: s }) {
    const { iconsConfig: n } = Mm(),
      r = H({
        contentId: d
          .resolve("views")
          .read((e) => e.lobby.tooltips.BattleResultsStatsTooltipView("resId")),
        args: (0, lt.useMemo)(() => ({ userName: t, paramType: a }), [a, t]),
      });
    if (0 === e) return null;
    const i = n[a] ?? "";
    return (0, ht.jsx)("div", {
      ...r,
      className: F($m, s),
      children: (0, ht.jsx)(l, { width: "32rem", height: "32rem", path: i }),
    });
  }),
  Um = "NumberCell_c62bf499",
  Xm = (0, lt.memo)(function ({ value: e, userName: a, name: t, className: s }) {
    const n = H({
      contentId: d
        .resolve("views")
        .read((e) =>
          t === Em
            ? e.mono.post_battle.tooltips.critical_damage("resId")
            : e.lobby.tooltips.BattleResultsStatsTooltipView("resId"),
        ),
      args: (0, lt.useMemo)(() => ({ userName: a, paramType: t }), [t, a]),
    });
    return 0 === e
      ? null
      : (0, ht.jsx)("div", { ...n, className: F(Um, s), children: Y.formatNumber("integral", e) });
  }),
  Fm = {
    base: "NumberWithCounterCell_f729c44",
    counter: "NumberWithCounterCell_counter_8bb0eb59",
    counter__hidden: "NumberWithCounterCell_counter__hidden_468e7d52",
    counterValue: "NumberWithCounterCell_counterValue_566cc1fa",
    roundedCount: "NumberWithCounterCell_roundedCount_c97dad37",
    fadeIn: "NumberWithCounterCell_fadeIn_f75bc9d5",
    fadeInThreeQuarters: "NumberWithCounterCell_fadeInThreeQuarters_f75bc9d5",
    fadeInHalf: "NumberWithCounterCell_fadeInHalf_f75bc9d5",
    fadeOut: "NumberWithCounterCell_fadeOut_f75bc9d5",
    fadeInWithScale: "NumberWithCounterCell_fadeInWithScale_f75bc9d5",
    slideUp: "NumberWithCounterCell_slideUp_f75bc9d5",
    scale: "NumberWithCounterCell_scale_f75bc9d5",
    raysAppearance: "NumberWithCounterCell_raysAppearance_f75bc9d5",
    rotate: "NumberWithCounterCell_rotate_f75bc9d5",
    "reverse-rotate": "NumberWithCounterCell_reverse-rotate_f75bc9d5",
    glowAppearance: "NumberWithCounterCell_glowAppearance_f75bc9d5",
    highlightAppearance: "NumberWithCounterCell_highlightAppearance_f75bc9d5",
    blink: "NumberWithCounterCell_blink_f75bc9d5",
    slideUpIn: "NumberWithCounterCell_slideUpIn_f75bc9d5",
  };
function Km({ count: e }) {
  const a = A({ body: e.toString() }),
    t = (function (e, a) {
      return e < a ? e : Math.floor(e / 1e3);
    })(e, 1e3);
  return (0, ht.jsx)("div", {
    className: Fm.counterValue,
    children:
      t === e
        ? e
        : (0, ht.jsx)("div", {
            ...a,
            className: Fm.roundedCount,
            children: (0, ht.jsx)(ze, {
              path: "common.numberAbbrev",
              params: { value: Y.formatNumber("integral", Math.min(t, 99)) },
            }),
          }),
  });
}
var qm = (0, lt.memo)(function ({ value: e, count: a, name: t, userName: s, className: n }) {
    const { iconsConfig: r } = Mm(),
      i = H({
        contentId: d
          .resolve("views")
          .read((e) => e.lobby.tooltips.BattleResultsStatsTooltipView("resId")),
        args: (0, lt.useMemo)(() => ({ userName: s, paramType: t }), [t, s]),
      });
    if (0 === e && 0 === a) return null;
    const o = r[t] ?? "";
    return (0, ht.jsxs)("div", {
      ...i,
      className: F(Fm.base, n),
      children: [
        e > 0 && Y.formatNumber("integral", e),
        (0, ht.jsxs)("div", {
          className: F(Fm.counter, 0 === a && Fm.counter__hidden),
          children: [
            (0, ht.jsx)(l, { className: Fm.icon, width: "32rem", height: "32rem", path: o }),
            a >= 2 && (0, ht.jsx)(Km, { count: a }),
          ],
        }),
      ],
    });
  }),
  Qm = "VehicleCell_2823d754",
  Ym = "VehicleCell_imageWrapper_f0d20784",
  Zm = "VehicleCell_typeWrapper_1232db26",
  Jm = "VehicleCell_level_3970ad9d",
  eu = "VehicleCell_name_755dfe36",
  au = "VehicleCell_name__unknown_83c23c5e";
function tu({ vehicle: e }) {
  const a = void 0 === e;
  return (0, ht.jsxs)("div", {
    className: Qm,
    children: [
      (0, ht.jsx)("div", {
        className: Ym,
        children: (0, ht.jsx)(We, { size: We.size.x120x96, name: a ? "tank_empty" : e.techName }),
      }),
      !1 === a &&
        (0, ht.jsxs)(ht.Fragment, {
          children: [
            (0, ht.jsx)(oa, { value: e.tier, className: Jm }),
            (0, ht.jsx)("div", {
              className: Zm,
              children: (0, ht.jsx)(s, { size: "x24x24", type: e.type }),
            }),
          ],
        }),
      (0, ht.jsx)("div", {
        className: F(eu, a && au),
        children: a
          ? (0, ht.jsx)(ze, { path: "ingame_gui.players_panel.unknown_vehicle" })
          : (0, ht.jsx)(O, { text: e.name }),
      }),
    ],
  });
}
var su = Sa(function ({ isQualification: e, rank: a, division: t, className: s }) {
    const { model: n } = Qa(),
      r = n.season.name.get();
    return (0, ht.jsx)("div", {
      className: s,
      children: e
        ? (0, ht.jsx)(at, { size: Ja.x22, seasonName: r })
        : (0, ht.jsx)(et, { size: Ja.x22, rank: a, division: t, seasonName: r }),
    });
  }),
  nu = "AccountInfoCell_rankEmblem_1e1732ad",
  ru = "AccountInfoCell_accountInfo_4ab27ccb",
  iu = "AccountInfoCell_accountName_3a2352e5",
  lu = "AccountInfoCell_clanAbbreviation_99f1cc86",
  ou = "AccountInfoCell_gap_4a30913b",
  cu = "AccountInfoCell_anonymizerIcon_f71ac22",
  du = "AccountInfoCell_badge_711d01c5";
function mu({ account: e, isRankedBattle: a, rank: t, division: s, isQualification: n }) {
  return (0, ht.jsxs)(be, {
    className: ru,
    children: [
      a
        ? (0, ht.jsx)(su, { rank: t, division: s, isQualification: n, className: F(nu, ou) })
        : null,
      "" !== e.badge &&
        (0, ht.jsx)("div", {
          className: F(du, ou),
          children: (0, ht.jsx)(be.Badge, {
            size: be.Badge.sizes.x24x24,
            badgeId: e.badge,
            className: ou,
          }),
        }),
      (0, ht.jsx)(be.Name, {
        className: F(iu, ou),
        children: (0, ht.jsx)(O, { text: e.anonymizer ? e.fakeUsername : e.username }),
      }),
      "" !== e.clanAbbreviation &&
        !e.anonymizer &&
        (0, ht.jsx)(be.ClanTag, {
          className: F(lu, ou),
          children: (0, ht.jsx)(ze, {
            path: "common.clanTag",
            params: { abbrev: e.clanAbbreviation },
            brackets: { start: "{", end: "}" },
          }),
        }),
      0 !== e.igrType && (0, ht.jsx)(be.IgrIcon, { size: be.IgrIcon.sizes.x34x16, className: ou }),
      "" !== e.suffixBadge &&
        (0, ht.jsx)(be.Stripe, {
          size: be.Stripe.sizes.default,
          badgeId: e.suffixBadge,
          className: ou,
        }),
      e.anonymizer &&
        (0, ht.jsx)(be.AnonymizerIcon, { size: be.AnonymizerIcon.sizes.x24x24, className: cu }),
    ],
  });
}
function uu({ info: e, name: a, className: t }) {
  const { iconsConfig: s } = Mm(),
    n = H({
      contentId: d
        .resolve("views")
        .read((e) =>
          a === Em
            ? e.mono.post_battle.tooltips.critical_damage("resId")
            : e.lobby.tooltips.BattleResultsStatsTooltipView("resId"),
        ),
      args: { paramType: a },
    }),
    r = T(
      e.table.getRowModel().rows,
      (e, t) => {
        const s = t.getValue(a),
          n = J(s) ? s : s.value;
        return e + (a === Tm && n > 0 ? 1 : n);
      },
      0,
    ),
    i = s[a] ?? "";
  return (0, ht.jsx)("div", {
    className: F(hm, t),
    children: (0, ht.jsxs)("div", {
      ...n,
      className: ym,
      children: [
        (0, ht.jsx)("div", { className: Nm, children: Y.formatNumber("integral", r) }),
        (0, ht.jsx)("div", {
          className: xm,
          children: (0, ht.jsx)(l, { width: "100%", height: "100%", path: i }),
        }),
      ],
    }),
  });
}
function _u({ name: e, info: a, className: t }) {
  const s = d.resolve("strings");
  switch (e) {
    case Bm:
    case Sm:
    case Rm:
    case Pm:
    case km:
    case Tm:
    case Em:
      return void 0 !== a ? (0, ht.jsx)(uu, { name: e, info: a, className: t }) : null;
    case Am:
      return (0, ht.jsx)("div", {
        className: jm,
        children: (0, ht.jsx)("div", {
          className: Im,
          children: s.readOrEmpty("battle_results.common.battleEfficiency.uppercased_title"),
        }),
      });
    default:
      return (console.error(`Unknown column ${e}`), null);
  }
}
var fu = "Index_align_5032d1bf",
  pu = "Index_align__right_9d371d4f",
  bu = "Index_align__left_7938cc",
  hu = "Index_offsetCell_c4e68915",
  vu = "Index_offsetCell__number_2c760167",
  gu = Ce();
function yu() {
  return [
    gu.accessor("killed", {
      id: Bm,
      header: (e) => (0, ht.jsx)(_u, { info: e, name: Bm, className: F(vm, gm) }),
      enableSorting: !1,
      meta: { column: Hm, className: F(fu, pu) },
    }),
    gu.accessor("damageDealt", {
      id: Sm,
      header: (e) => (0, ht.jsx)(_u, { info: e, name: Sm, className: vm }),
      enableSorting: !1,
      meta: { className: F(fu, pu), column: Hm },
    }),
    gu.accessor("damageBlockedByArmor", {
      id: Rm,
      header: (e) => (0, ht.jsx)(_u, { info: e, name: Rm, className: vm }),
      enableSorting: !1,
      meta: { className: F(fu, pu), column: Hm },
    }),
    gu.accessor("damageAssisted", {
      id: Pm,
      header: (e) => (0, ht.jsx)(_u, { info: e, name: Pm, className: vm }),
      enableSorting: !1,
      meta: { className: F(fu, pu), column: Hm },
    }),
    gu.accessor("damageAssistedStun", {
      id: km,
      header: (e) => (0, ht.jsx)(_u, { info: e, name: km, className: vm }),
      enableSorting: !1,
      meta: { className: F(fu, pu), column: Hm },
    }),
    gu.accessor("spotted", {
      id: Tm,
      header: (e) => (0, ht.jsx)(_u, { info: e, name: Tm, className: vm }),
      enableSorting: !1,
      meta: { className: F(fu, pu), column: Hm },
    }),
    gu.accessor("criticalDamage", {
      id: Em,
      header: (e) => (0, ht.jsx)(_u, { info: e, name: Em, className: vm }),
      enableSorting: !1,
      meta: { className: F(fu, pu), column: Hm },
    }),
  ];
}
var xu = "BodyRow_b47fe37f",
  Nu = "BodyRow_rowDivider_eb49c679",
  ju = "BodyRow_rowDividerImage_d852c3da";
function Iu({ classNames: e, row: a, rowIndex: t }) {
  const s = U({
    args: (0, lt.useMemo)(
      () => ({ vehicleCD: a.original.vehicle?.vehicleCD, databaseID: a.original.databaseId }),
      [a.original.databaseId, a.original.vehicle?.vehicleCD],
    ),
  });
  return (0, lt.createElement)(
    Me.Row,
    { ...(void 0 !== a.original.databaseId && s), key: a.id, className: F(xu, e?.row) },
    o(a.getVisibleCells(), (a, s) =>
      (0, ht.jsx)(
        Me.Cell,
        {
          className: e?.cell,
          cell: { ...a, rowIndex: t, index: s, tablePart: Je.body },
          children: Ge(a.column.columnDef.cell, a.getContext()),
        },
        a.id,
      ),
    ),
    (0, ht.jsx)(ts, {
      classNames: { base: F(Nu, e?.divider?.base), image: F(ju, e?.divider?.image) },
    }),
  );
}
var wu = {
    base: "TableBody_4f65af24",
    scrollBar: "TableBody_scrollBar_14038cca",
    scrollAreaContent: "TableBody_scrollAreaContent_4a80f86c",
    mask: "TableBody_mask_ebaf8326",
    rowDivider: "TableBody_rowDivider_c1a3ebdc",
    rowDividerImage: "TableBody_rowDividerImage_b0363e26",
    fadeIn: "TableBody_fadeIn_8ec5ac18",
    fadeInThreeQuarters: "TableBody_fadeInThreeQuarters_8ec5ac18",
    fadeInHalf: "TableBody_fadeInHalf_8ec5ac18",
    fadeOut: "TableBody_fadeOut_8ec5ac18",
    fadeInWithScale: "TableBody_fadeInWithScale_8ec5ac18",
    slideUp: "TableBody_slideUp_8ec5ac18",
    scale: "TableBody_scale_8ec5ac18",
    raysAppearance: "TableBody_raysAppearance_8ec5ac18",
    rotate: "TableBody_rotate_8ec5ac18",
    "reverse-rotate": "TableBody_reverse-rotate_8ec5ac18",
    glowAppearance: "TableBody_glowAppearance_8ec5ac18",
    highlightAppearance: "TableBody_highlightAppearance_8ec5ac18",
    blink: "TableBody_blink_8ec5ac18",
    slideUpIn: "TableBody_slideUpIn_8ec5ac18",
  },
  Au = (0, lt.memo)(function ({ classNames: e, children: a }) {
    const { table: t } = ge(),
      s = Ia(),
      { api: n } = fe();
    (na(v.ARROW_UP, () => {
      n.applyStepTo(Ve.Next);
    }),
      na(v.ARROW_DOWN, () => {
        n.applyStepTo(Ve.Prev);
      }));
    const [r, i] = g(() => ({ from: { maskSize: "100% 100%" } }));
    return (
      (0, lt.useEffect)(() => {
        function e() {
          s.run(() => {
            !(function () {
              const [, e] = n.getBounds(),
                a = (n.animationScroll.scrollPosition.get() / e) * 7;
              i.start({ to: { maskSize: `100% ${e > 0 ? 100 + a : 107}%` } });
            })();
          });
        }
        return (
          n.events.on("recalculateContent", e),
          n.events.on("rest", e),
          n.events.on("change", e),
          n.events.on("resizeHandled", e),
          e(),
          () => {
            (n.events.off("recalculateContent", e),
              n.events.off("rest", e),
              n.events.off("change", e),
              n.events.off("resizeHandled", e));
          }
        );
      }, [n, s, i]),
      (0, ht.jsxs)(Me.Body, {
        className: F(wu.base, e?.base),
        children: [
          (0, ht.jsxs)(f.div, {
            className: wu.mask,
            style: r,
            children: [
              (0, ht.jsx)(ts, {
                classNames: {
                  base: F(wu.rowDivider, e?.divider?.base),
                  image: F(wu.rowDividerImage, e?.divider?.image),
                },
              }),
              (0, ht.jsxs)($e, {
                classNames: {
                  ...e?.scroll?.area,
                  wrapper: wu.scrollWrapper,
                  content: F(wu.scrollAreaContent, e?.scroll?.area?.content),
                },
                children: [
                  o(t.getRowModel().rows, (a, t) =>
                    (0, ht.jsx)(
                      Iu,
                      {
                        row: a,
                        rowIndex: t,
                        classNames: { row: e?.row, cell: e?.cell, divider: e?.divider },
                      },
                      a.id,
                    ),
                  ),
                  a,
                ],
              }),
            ],
          }),
          (0, ht.jsx)(de, {
            classNames: { ...e?.scroll?.bar, base: F(wu.scrollBar, e?.scroll?.bar?.base) },
          }),
        ],
      })
    );
  }),
  Cu = "TableFooter_40e98711",
  Bu = "TableFooter_row_41aedfc2",
  Su = (0, lt.memo)(function ({ classNames: e }) {
    const { table: a } = ge();
    return (0, ht.jsx)(Me.Footer, {
      className: F(Cu, e?.base),
      children: o(a.getFooterGroups(), (a, t) =>
        (0, ht.jsx)(
          Me.Row,
          {
            className: F(Bu, e?.row),
            children: o(a.headers, (a, s) =>
              (0, ht.jsx)(
                Me.Cell,
                {
                  onClick: a.column.getToggleSortingHandler(),
                  className: e?.cell,
                  cell: { ...a, rowIndex: t, index: s, tablePart: Je.footer },
                  children: !a.isPlaceholder && Ge(a.column.columnDef.footer, a.getContext()),
                },
                a.id,
              ),
            ),
          },
          a.id,
        ),
      ),
    });
  }),
  Ru = "TableHeader_row_a81d3e65",
  Pu = (0, lt.memo)(function ({ classNames: e }) {
    const { table: a } = ge();
    return (0, ht.jsx)(Me.Header, {
      className: e?.base,
      children: o(a.getHeaderGroups(), (a, t) =>
        (0, ht.jsx)(
          Me.Row,
          {
            className: F(Ru, e?.row),
            children: o(a.headers, (a, s) =>
              (0, ht.jsx)(
                Me.Cell,
                {
                  onClick: a.column.getToggleSortingHandler(),
                  className: e?.cell,
                  cell: { ...a, rowIndex: t, index: s, tablePart: Je.header },
                  children: !a.isPlaceholder && Ge(a.column.columnDef.header, a.getContext()),
                },
                a.id,
              ),
            ),
          },
          a.id,
        ),
      ),
    });
  }),
  ku = function ({
    data: e,
    className: a,
    children: t,
    columnOrder: s,
    columnVisibility: n,
    config: r,
    iconsConfig: i,
  }) {
    const l = w(),
      o = (0, lt.useMemo)(() => ({ columnOrder: s, columnVisibility: n }), [s, n]);
    return (0, ht.jsx)(Gm, {
      iconsConfig: i,
      children: (0, ht.jsx)(da, {
        columns: r,
        data: e.rows,
        enableMultiRowSelection: !1,
        getRowId: (e) => e.account.username,
        initialState: o,
        children: (0, ht.jsx)(
          Me,
          { className: a, children: (0, ht.jsx)(aa, { children: t }) },
          l.breakpoint.name,
        ),
      }),
    });
  };
((ku.Header = Pu), (ku.Body = Au), (ku.Footer = Su));
var Tu = function ({
  data: e,
  className: a,
  children: t,
  columnOrder: s,
  columnVisibility: n,
  config: r,
  iconsConfig: i,
}) {
  const l = w(),
    o = (0, lt.useMemo)(() => ({ columnOrder: s, columnVisibility: n }), [s, n]);
  return (0, ht.jsx)(Gm, {
    iconsConfig: i,
    children: (0, ht.jsx)(da, {
      columns: r,
      data: e.rows,
      enableMultiRowSelection: !1,
      getRowId: (e) => e.account.username,
      initialState: o,
      children: (0, ht.jsx)(
        Me,
        { className: a, children: (0, ht.jsx)(aa, { children: t }) },
        l.breakpoint.name,
      ),
    }),
  });
};
((Tu.Header = Pu), (Tu.Body = Au), (Tu.Footer = Su));
var Eu = "PersonalEfficiency_table_1104dbe8",
  Du = "PersonalEfficiency_table__closed_589e70ab",
  Hu = "PersonalEfficiency_hintKey_f91859a5",
  Ou = "PersonalEfficiency_messagesPanel_d1b1fa0b",
  Vu = "PersonalEfficiency_message_d772bbd7",
  zu = "PersonalEfficiency_expandableOverlayWrapper_a5a56a5d",
  Wu = "PersonalEfficiency_expandableOverlayWrapper__hidden_97a3493d",
  Mu = "PersonalEfficiency_expandableOverlayWrapper__notInteractive_598241cc",
  Gu = "PersonalEfficiency_scrollableArea_c747d607",
  $u = "PersonalEfficiency_scrollableArea__nonInteractive_589e70ab",
  Lu = "PersonalEfficiency_totalEfficiency_eb2592a8",
  Uu = "PersonalEfficiency_totalEfficiency__notInteractive_4b33f28d",
  Xu = "PersonalEfficiency_totalEfficiencyTable_f51015d2",
  Fu = "PersonalEfficiency_tableWrapper_cd2e7488",
  Ku = "PersonalEfficiency_overlayDivider_52284c35",
  qu = "PersonalEfficiency_overlayDivider__closed_6b67c790",
  Qu = "PersonalEfficiency_clarificationWrapper_5f3072b1",
  Yu = "PersonalEfficiency_personalEfficiencyDivider_cbc0342a",
  Zu = "PersonalEfficiency_prestigePointsCell_b7d89bd2",
  Ju = { row: "PersonalEfficiency_headerRow_6acaa215" };
function e_() {
  const { opened: e } = am(),
    { api: a } = fe();
  return (
    (0, lt.useLayoutEffect)(() => {
      e && a.applyScroll(0, { immediate: !0 });
    }, [e, a]),
    (0, ht.jsxs)(ht.Fragment, {
      children: [
        (0, ht.jsx)("div", { className: F(Gu, !e && $u), onWheel: a.handleMouseWheel }),
        (0, ht.jsx)(Tu.Header, { classNames: Ju }),
        (0, ht.jsx)(Tu.Body, { children: (0, ht.jsx)(Tu.Footer, {}) }),
      ],
    })
  );
}
var a_ = va.cubicBezier(0.33, 0, 0.25, 1),
  t_ = "first",
  s_ = "second",
  n_ = "closedArrowInLoop",
  r_ = "openedArrowInLoop",
  i_ = Sa(function ({ visible: e, totalEfficiencyStylesApi: a }) {
    const { model: t } = Do(),
      s = t.computes.isRankedBattle(),
      n = t.computes.personalEffiency(),
      { closedPosition: r, overlayApi: i, shadowApi: l, arrowStylesApi: o } = am(),
      { breakpoint: c } = w(),
      [d, m] = (0, lt.useState)(n_),
      [u, _] = g(() => ({ opacity: 0 })),
      p = (0, lt.useMemo)(
        () =>
          (function ({ breakpointName: e, assault: a, defend: t, isRankedBattle: s }) {
            const n = "small" === e ? N.extraSmall : e;
            return [
              gu.accessor("account", {
                id: Am,
                header: () => (0, ht.jsx)(_u, { name: Am }),
                footer: () => (0, ht.jsx)(zm, { assault: a, defend: t }),
                enableSorting: !1,
                cell: (e) =>
                  (0, ht.jsx)(mu, { ...e.row.original, account: e.getValue(), isRankedBattle: s }),
                meta: { className: F(fu, bu), column: Om[Am][n] },
              }),
              gu.accessor("vehicle", {
                id: Cm,
                header: void 0,
                enableSorting: !1,
                cell: (e) => (0, ht.jsx)(tu, { vehicle: e.getValue() }),
                meta: { column: Om[Cm][n] },
              }),
              gu.accessor("killed", {
                id: Bm,
                header: (e) => (0, ht.jsx)(_u, { name: Bm, info: e }),
                enableSorting: !1,
                cell: (e) =>
                  (0, ht.jsx)(Lm, {
                    name: Bm,
                    value: e.getValue(),
                    userName: e.row.original.account.username,
                    className: hu,
                  }),
                meta: { column: Hm, className: F(fu, pu) },
              }),
              gu.accessor("damageDealt", {
                id: Sm,
                header: (e) => (0, ht.jsx)(_u, { name: Sm, info: e }),
                enableSorting: !1,
                cell: (e) =>
                  (0, ht.jsx)(qm, {
                    ...e.getValue(),
                    name: Sm,
                    userName: e.row.original.account.username,
                    className: hu,
                  }),
                meta: { className: F(fu, pu), column: Hm },
              }),
              gu.accessor("damageBlockedByArmor", {
                id: Rm,
                header: (e) => (0, ht.jsx)(_u, { name: Rm, info: e }),
                enableSorting: !1,
                cell: (e) =>
                  (0, ht.jsx)(qm, {
                    ...e.getValue(),
                    name: Rm,
                    userName: e.row.original.account.username,
                    className: hu,
                  }),
                meta: { className: F(fu, pu), column: Hm },
              }),
              gu.accessor("damageAssisted", {
                id: Pm,
                header: (e) => (0, ht.jsx)(_u, { name: Pm, info: e }),
                enableSorting: !1,
                cell: (e) =>
                  (0, ht.jsx)(Xm, {
                    value: e.getValue(),
                    name: Pm,
                    userName: e.row.original.account.username,
                    className: vu,
                  }),
                meta: { className: F(fu, pu), column: Hm },
              }),
              gu.accessor("damageAssistedStun", {
                id: km,
                header: (e) => (0, ht.jsx)(_u, { name: km, info: e }),
                enableSorting: !1,
                cell: (e) =>
                  (0, ht.jsx)(qm, {
                    ...e.getValue(),
                    name: km,
                    userName: e.row.original.account.username,
                    className: hu,
                  }),
                meta: { className: F(fu, pu), column: Hm },
              }),
              gu.accessor("spotted", {
                id: Tm,
                header: (e) => (0, ht.jsx)(_u, { name: Tm, info: e }),
                enableSorting: !1,
                cell: (e) =>
                  (0, ht.jsx)(Lm, {
                    name: Tm,
                    value: e.getValue(),
                    userName: e.row.original.account.username,
                    className: hu,
                  }),
                meta: { className: F(fu, pu), column: Hm },
              }),
              gu.accessor("criticalDamage", {
                id: Em,
                header: (e) => (0, ht.jsx)(_u, { name: Em, info: e }),
                enableSorting: !1,
                cell: (e) =>
                  (0, ht.jsx)(Xm, {
                    value: e.getValue(),
                    name: Em,
                    userName: e.row.original.account.username,
                    className: vu,
                  }),
                meta: { className: F(fu, pu), column: Hm },
              }),
            ];
          })({ breakpointName: c.name, assault: n.assault, defend: n.defend, isRankedBattle: s }),
        [c.name, n.assault, n.defend, s],
      );
    return (
      (0, lt.useEffect)(() => {
        if (e && d === n_) return (o.stop(), void m(t_));
        if (!e && d === r_) return (o.stop(), void m(s_));
        switch (d) {
          case n_:
            o.start({
              from: { x: "-50%", y: "0", rotate: 180, opacity: 1 },
              to: [
                { x: "-50%", y: "-5rem", rotate: 180, opacity: 0 },
                { x: "-50%", y: "0", rotate: 180, opacity: 0 },
                { x: "-50%", y: "0", rotate: 180, opacity: 1 },
              ],
              config: { easing: a_, duration: 800 },
              loop: !0,
            });
            break;
          case t_:
            (o.start({
              to: { opacity: 0, x: "-50%", y: e ? "40rem" : "0", rotate: e ? 0 : 180 },
              immediate: !0,
            }),
              a.start({
                to: { opacity: e ? 0 : 1 },
                delay: e ? 0 : 150,
                config: { easing: a_, duration: 200 },
              }),
              i.start({
                to: {
                  y: e ? "0" : r,
                  backgroundColor: e ? "rgba(22, 30, 40, 0.96)" : "transparent",
                },
                config: { easing: a_, duration: 200 },
                delay: e ? 0 : 150,
                onRest: () => m(e ? s_ : n_),
              }),
              l.start({
                to: { opacity: e ? 1 : 0 },
                delay: e ? 0 : 150,
                config: { easing: a_, duration: 200 },
              }),
              _.start({
                to: { opacity: e ? 1 : 0 },
                delay: e ? 150 : 0,
                config: { easing: a_, duration: 100 },
              }));
            break;
          case s_:
            (o.start({
              to: { opacity: 0, x: "-50%", y: e ? "40rem" : "0", rotate: e ? 0 : 180 },
              immediate: !0,
            }),
              m(e ? r_ : t_));
            break;
          case r_: {
            const e = c.weight > G.large.weight ? "53rem" : "40rem";
            o.start({
              from: { x: "-50%", y: e, rotate: 0, opacity: 1 },
              to: [
                {
                  x: "-50%",
                  y: c.weight > G.large.weight ? "58rem" : "45rem",
                  rotate: 0,
                  opacity: 0,
                  config: { duration: 1e3 },
                },
                { x: "-50%", y: e, rotate: 0, opacity: 0, config: { duration: 400 } },
                { x: "-50%", y: e, rotate: 0, opacity: 1, config: { duration: 200 } },
              ],
              config: { easing: a_, duration: 800 },
              loop: !0,
            });
            break;
          }
        }
      }, [d, e, r, c.weight, o, i, l, _, a]),
      (0, lt.useLayoutEffect)(() => {
        !1 === e && d === n_ && i.start({ to: { y: r }, immediate: !0 });
      }, [r, e, d, i]),
      (0, ht.jsx)(f.div, {
        className: Fu,
        style: u,
        children: (0, ht.jsx)(Tu, {
          config: p,
          data: n,
          className: F(Eu, !e && Du),
          children: (0, ht.jsx)(e_, {}),
        }),
      })
    );
  }),
  l_ = Sa(function () {
    const { model: e } = Do(),
      a = e.computes.personalEffiency(),
      t = e.computes.personalInfo().efficiencyValues.prestigePoints,
      s = e.battleInfo.get().finishReasonClarification,
      n = d.resolve("strings"),
      r = q(),
      { hintKeyRef: i, overlayDividerRef: l, personalEfficiencyRef: o, completedSteps: c } = qt(),
      m = !1 === c.has(Xt.fifth),
      [u] = g(() => ({ from: { opacity: 0 }, ref: i })),
      [_] = g(() => ({ from: { maskSize: "0% 100%" }, ref: l })),
      [p] = g(() => ({ from: { opacity: 0 }, ref: o })),
      b = k(
        { value: 159 },
        { medium: { value: 187 }, large: { value: 199 }, extraLarge: { value: 267 } },
      ),
      { active: h } = D(),
      v = (0, lt.useRef)(null),
      [y, x] = (0, lt.useState)(0),
      [N, j] = (0, lt.useState)(!1),
      [I, w] = g(() => ({ opacity: N ? 0 : 1 }));
    ((0, lt.useEffect)(() => {
      h !== qa.overview && j(!1);
    }, [h]),
      Be(
        v,
        (0, lt.useCallback)(() => {
          const e = v.current?.getBoundingClientRect().height || 0;
          e > 0 && x(Math.round(e));
        }, [x]),
      ));
    const A = (0, lt.useMemo)(() => (y > 0 ? sa(y) - b.value + "rem" : "150%"), [y, b]),
      C = (0, lt.useMemo)(yu, []);
    if (0 === a.assault && 0 === a.defend && 0 === a.rows.length)
      return (0, ht.jsxs)(f.div, {
        style: p,
        className: Ou,
        children: [
          "" !== s &&
            (0, ht.jsx)("div", {
              className: Vu,
              children: n.readOrEmpty(`battle_results.finish.clarification.${s}`),
            }),
          (0, ht.jsx)("div", {
            className: Vu,
            children: n.readOrEmpty("battle_results.common.battleEfficiency.noEfficiency"),
          }),
        ],
      });
    return (0, ht.jsxs)(ht.Fragment, {
      children: [
        (0, ht.jsx)(tm, {
          closedPosition: A,
          visible: N,
          changeVisible: j,
          children: (0, ht.jsx)("div", {
            className: F(zu, 0 === y && Wu, m && Mu),
            children: (0, ht.jsxs)(pm, {
              ref: v,
              children: [
                (0, ht.jsx)(f.div, {
                  className: F(Ku, !1 === N && qu),
                  style: _,
                  children: (0, ht.jsx)(pm.OverlayDivider, {}),
                }),
                (0, ht.jsx)(i_, { visible: N, totalEfficiencyStylesApi: w }),
                (0, ht.jsx)(f.div, {
                  className: Hu,
                  style: u,
                  children: (0, ht.jsx)(pm.HintKey, { disabled: h !== qa.overview }),
                }),
              ],
            }),
          }),
        }),
        (0, ht.jsx)(f.div, {
          style: I,
          className: F(Lu, (N || m) && Uu),
          onClick: function (e) {
            (e.stopPropagation(),
              j(!0),
              r.play("click", { original: e, target: "overview:total-personal-efficiency" }),
              r.play("openOverlay", { original: e, target: "overview:total-personal-efficiency" }));
          },
          children: (0, ht.jsxs)(f.div, {
            style: p,
            children: [
              "" !== s &&
                (0, ht.jsx)("div", {
                  className: Qu,
                  onClick: (e) => e.stopPropagation(),
                  children: (0, ht.jsx)("div", {
                    className: Vu,
                    children: n.readOrEmpty(`battle_results.finish.clarification.${s}`),
                  }),
                }),
              (0, ht.jsxs)(ku, {
                config: C,
                data: a,
                className: Xu,
                children: [
                  (0, ht.jsx)(ku.Header, {}),
                  (0, ht.jsx)("div", { className: Yu }),
                  (0, ht.jsx)(wm, { value: t, className: Zu }),
                ],
              }),
            ],
          }),
        }),
      ],
    });
  }),
  o_ = e(Ba(), 1),
  c_ = {
    base: "RatingDelta_96c3497c",
    base__XS: "RatingDelta_base__XS_d768142",
    base__S: "RatingDelta_base__S_be9402cc",
    base__M: "RatingDelta_base__M_f92c9ee4",
    base__L: "RatingDelta_base__L_78c96aa6",
    sign: "RatingDelta_sign_f93e881",
    valueWrapper: "RatingDelta_valueWrapper_883d3dce",
    value: "RatingDelta_value_7b680538",
    valueOverlay: "RatingDelta_valueOverlay_a21b4f17",
    base__negative: "RatingDelta_base__negative_5ba014f3",
    fadeIn: "RatingDelta_fadeIn_5ba014f3",
    fadeInThreeQuarters: "RatingDelta_fadeInThreeQuarters_5ba014f3",
    fadeInHalf: "RatingDelta_fadeInHalf_5ba014f3",
    fadeOut: "RatingDelta_fadeOut_5ba014f3",
    fadeInWithScale: "RatingDelta_fadeInWithScale_5ba014f3",
    slideUp: "RatingDelta_slideUp_5ba014f3",
    scale: "RatingDelta_scale_5ba014f3",
    raysAppearance: "RatingDelta_raysAppearance_5ba014f3",
    rotate: "RatingDelta_rotate_5ba014f3",
    "reverse-rotate": "RatingDelta_reverse-rotate_5ba014f3",
    glowAppearance: "RatingDelta_glowAppearance_5ba014f3",
    highlightAppearance: "RatingDelta_highlightAppearance_5ba014f3",
    blink: "RatingDelta_blink_5ba014f3",
    slideUpIn: "RatingDelta_slideUpIn_5ba014f3",
  };
function d_(e) {
  return e < 10 ? "XS" : e < 20 ? "S" : e < 30 ? "M" : "L";
}
var m_ = ({ value: e, className: a }) =>
    (0, ht.jsx)("div", {
      className: (0, o_.default)(c_.base, c_[`base__${d_(e)}`], e < 0 && c_.base__negative, a),
      children: (0, ht.jsx)(C, {
        classNames: { text: c_.value, textOverlay: c_.valueOverlay },
        children: (0, ht.jsxs)("span", {
          className: c_.valueWrapper,
          children: [
            (0, ht.jsxs)("span", { className: c_.sign, children: [e > 0 && "+", e < 0 && "-"] }),
            (0, ht.jsx)("span", { children: Math.abs(e) }),
          ],
        }),
      }),
    }),
  u_ = "HighRank_51c38c6d",
  __ = "HighRank_rating_bb6e01d7",
  f_ = "HighRank_score_92d47ec1",
  p_ = "HighRank_title_d6c6d2ff",
  b_ = "HighRank_subtitle_c0cb19d8",
  h_ = (e, a) => {
    let t = st(e);
    return a
      ? (0, ht.jsx)(r, {
          text: R.strings.comp7_ext.pbs.overview.highRank.promoted(),
          params: { rank: t },
        })
      : t;
  },
  v_ = Sa(function ({ className: e }) {
    const { model: a } = Do(),
      { rank: t, from: s } = a.computes.progressionItem(a.currentProgressionItemIndex.get()),
      n = a.ratingDelta.get(),
      i = a.currentScore.get();
    return (0, ht.jsxs)("div", {
      className: F(u_, e),
      children: [
        (0, ht.jsxs)("div", {
          className: __,
          children: [
            (0, ht.jsx)(m_, { value: n }),
            (0, ht.jsx)("div", {
              className: f_,
              children: (0, ht.jsx)(r, {
                text: R.strings.comp7_ext.pbs.overview.highRank.rating(),
                params: { score: i },
              }),
            }),
          ],
        }),
        (0, ht.jsxs)("div", {
          children: [
            (0, ht.jsx)("div", { className: p_, children: h_(t, i - n < s) }),
            (0, ht.jsx)(m, {
              classMix: b_,
              text: nt(R.strings.comp7_ext.pbs.rankDescription, t),
              binding: { topPercentage: a.topPercentage.get() },
            }),
          ],
        }),
      ],
    });
  }),
  g_ = "ProgressBar_813bb1b3",
  y_ = "ProgressBar_range_e5bfc429",
  x_ = "ProgressBar_rangeGap_2384cd24",
  N_ = "ProgressBar_currentScore_d49d64a8",
  j_ = "ProgressBar_barWrapper_fd13c839",
  I_ = "ProgressBar_rank_61a259a7",
  w_ = "ProgressBar_delta_3a201655",
  A_ = "ProgressBar_barDelta_874ea9e2",
  C_ = "ProgressBar_barDeltaInside_88f119d7",
  B_ = "ProgressBar_barDelta__negative_f0761b90",
  S_ = "ProgressBar_backgroundPattern_7f22cc1e",
  R_ = { duration: 600, easing: va.easeInOutCubic },
  P_ = { duration: 0, easing: va.easeInOutCubic },
  k_ = Sa(function ({ className: e }) {
    const { model: a } = Do(),
      {
        rank: t,
        division: s,
        from: n,
        to: i,
        divisions: l,
      } = a.computes.progressionItem(a.currentProgressionItemIndex.get()),
      o = a.previousScore.get(),
      c = a.currentScore.get(),
      d = c - o,
      m = it(n, i, l.length),
      u = Math.floor((c - n) / m),
      _ = c - n - m * u,
      f = { value: Math.max(Math.min(_ - d, m), 0), maxValue: m },
      [p, b] = (0, lt.useState)(f.value),
      [h, v] = (0, lt.useState)(!1),
      g = (0, lt.useRef)(R_),
      y = (0, lt.useRef)(null),
      { step: x } = qt();
    (0, lt.useEffect)(() => {
      (x === Xt.progressBarDelta && (v(!0), b(_)), x === Xt.immediate && ((g.current = P_), b(_)));
    }, [x, _]);
    const N = (() => {
      switch (!0) {
        case _ - d >= m:
          return R.strings.comp7_ext.pbs.overview.lowRank.demoted();
        case _ - d < 0:
          return R.strings.comp7_ext.pbs.overview.lowRank.promoted();
        default:
          return R.strings.comp7_ext.pbs.overview.lowRank.default();
      }
    })();
    return (0, ht.jsxs)("div", {
      className: F(g_, e),
      children: [
        (0, ht.jsxs)("div", {
          className: j_,
          children: [
            (0, ht.jsxs)("div", {
              className: y_,
              children: [
                (0, ht.jsx)("div", { className: F(N_, x_), children: c }),
                (0, ht.jsx)("div", { className: x_, children: "/" }),
                (0, ht.jsx)("div", { children: n + m * (u + 1) }),
              ],
            }),
            (0, ht.jsxs)(ra, {
              size: "large",
              value: p,
              maxValue: f.maxValue,
              animationType: ra.animations.grow,
              status: "doneInactive",
              classNames: { backgroundPattern: S_ },
              backgroundPattern: "R.images.comp7.gui.maps.icons.progressbar.bg_pattern_base_large",
              children: [
                (0, ht.jsx)(ra.Fill, {
                  filledPattern:
                    "R.images.comp7.gui.maps.icons.progressbar.bg_pattern_base_filled_large",
                  animationConfig: g.current,
                }),
                h &&
                  (0, ht.jsx)(ra.Delta, {
                    from: f.value,
                    steps: ["growing", "shrinking"],
                    className: F(A_, d < 0 && B_),
                    classNames: { inside: C_ },
                    growAnimationConfig: g.current,
                    shrinkAnimationConfig: g.current,
                    onState: (e) => {
                      ("shrinking" === y.current && "done" === e && v(!1), (y.current = e));
                    },
                  }),
              ],
            }),
            (0, ht.jsx)("div", {
              className: I_,
              children: (0, ht.jsx)(r, {
                text: N,
                params: { rank: st(t), division: s ? tt(s) : "" },
              }),
            }),
          ],
        }),
        (0, ht.jsx)(m_, { value: a.ratingDelta.get(), className: w_ }),
      ],
    });
  }),
  T_ = "Qualification_a93cb391",
  E_ = "Qualification_counter_380a5a6b",
  D_ = "Qualification_counterGap_c395103b",
  H_ = "Qualification_currentValue_aa36ad05",
  O_ = "Qualification_title_4213ea79",
  V_ = "Qualification_description_e38880c8",
  z_ = ({ className: e, maxBattlesCount: a, battlesCount: t }) =>
    (0, ht.jsxs)("div", {
      className: F(T_, e),
      children: [
        (0, ht.jsxs)("div", {
          className: E_,
          children: [
            (0, ht.jsx)("div", { className: F(H_, D_), children: t }),
            (0, ht.jsx)("div", { className: D_, children: "/" }),
            (0, ht.jsx)("div", { children: a }),
          ],
        }),
        (0, ht.jsxs)("div", {
          children: [
            (0, ht.jsx)("div", {
              className: O_,
              children: R.strings.comp7_ext.pbs.overview.qualification.title(),
            }),
            (0, ht.jsx)("div", {
              className: V_,
              children: R.strings.comp7_ext.pbs.overview.qualification.description(),
            }),
          ],
        }),
      ],
    }),
  W_ = (function (e) {
    return ((e.None = "none"), (e.Leave = "leave"), e);
  })({}),
  M_ = "Warning_2f1589e3",
  G_ = "Warning_warningIcon_61844ca1",
  $_ = ({ warningType: e, qualificationActive: a, className: t }) =>
    e === W_.Leave
      ? (0, ht.jsxs)("div", {
          className: F(M_, t),
          children: [
            (0, ht.jsx)("div", { className: G_ }),
            (0, ht.jsx)("div", {
              children: a
                ? R.strings.comp7_ext.pbs.overview.warning.leave.qualification()
                : R.strings.comp7_ext.pbs.overview.warning.leave.default(),
            }),
          ],
        })
      : null,
  L_ = "Progress_6bb67180",
  U_ = "Progress_leave_adcebf48",
  X_ = "Progress_status_c82c508f",
  F_ = "Progress_statusText_4bcda084",
  K_ = "Progress_rankEmblem_e2cc1fc0",
  q_ = "Progress_rankEmblem__narrow_ee457f",
  Q_ = "Progress_qualification_ca22ace5",
  Y_ = "Progress_progressBar_2562fad0",
  Z_ = "Progress_highRank_4e35bdcf",
  J_ = "Progress_warning_61ce2940",
  ef = Sa(function () {
    const { model: e } = Do(),
      { status: a, leave: t } = e.battleInfo.get();
    return (0, ht.jsx)("div", {
      className: X_,
      children: (0, ht.jsx)("div", {
        className: F_,
        children: t
          ? R.strings.battle_results.status.leave()
          : String(R.strings.battle_results.status.$dyn(a)),
      }),
    });
  }),
  af = Sa(function () {
    const { model: e } = Do(),
      { model: a } = Qa(),
      { status: t, leave: s } = e.battleInfo.get(),
      { isActive: n, battlesCount: r, maxBattlesCount: i } = e.qualificationModel.get(),
      { rank: l, division: o } = e.computes.progressionItem(e.currentProgressionItemIndex.get()),
      c = a.season.name.get(),
      d = e.warningType.get(),
      { mediaSize: m } = w(),
      u = ((e) => (e >= _.Large ? Ja.x420 : e >= _.Medium ? Ja.x260 : Ja.x200))(m);
    return (0, ht.jsxs)("div", {
      className: L_,
      children: [
        n
          ? (0, ht.jsx)(at, { size: u, seasonName: c, className: F(K_, q_) })
          : (0, ht.jsx)(et, {
              rank: l,
              size: u,
              seasonName: c,
              division: o,
              className: F(K_, [Pa.First, Pa.Second].includes(l) && q_),
            }),
        (0, ht.jsxs)("div", {
          children: [
            s &&
              (0, ht.jsx)("div", {
                className: U_,
                children: String(R.strings.comp7_ext.pbs.overview.extraLeaveStatus.$dyn(t)),
              }),
            (0, ht.jsx)(ef, {}),
            (() => {
              switch (!0) {
                case n:
                  return (0, ht.jsx)(z_, { className: Q_, battlesCount: r, maxBattlesCount: i });
                case Za(l):
                  return (0, ht.jsx)(k_, { className: Y_ });
                default:
                  return (0, ht.jsx)(v_, { className: Z_ });
              }
            })(),
            (0, ht.jsx)($_, { warningType: d, qualificationActive: n, className: J_ }),
          ],
        }),
      ],
    });
  }),
  tf = x("Overview", zd),
  sf = Sa(function ({ className: e }) {
    const a = q(),
      { model: t, controls: s } = Do(),
      n = t.additionalBonus.get(),
      r = t.battleInfo.get(),
      i = t.personalEfficiency.achievements.get(),
      l = t.computes.isRankedBattle(),
      {
        step: o,
        battleStatusRef: c,
        dividerRef: d,
        earnedCurrenciesRef: m,
        bonusRef: u,
        setAllMedalsAnimated: _,
      } = qt(),
      [p] = g(() => ({ from: { opacity: 0, y: "-10rem" }, ref: c })),
      [b] = g(() => ({ from: { maskSize: "0% 100%" }, ref: d })),
      [h] = g(() => ({ from: { opacity: 0, y: "-10rem" }, ref: m })),
      [v] = g(() => ({ from: { opacity: 0, y: "10rem" }, ref: u })),
      { api: y, setCompletedAnimationIndexes: x } = qo(),
      N = t.computes.premiumAndStandartEarnings(),
      j = (0, lt.useMemo)(() => (void 0 !== r && Ua.includes(r?.modeName) ? Ga : Ea), [r]);
    return (
      (0, lt.useEffect)(() => {
        0 === i.length && _(!0);
      }, [i.length, _]),
      (0, lt.useEffect)(() => {
        if (o === Xt.immediate)
          return (
            y.start(() => ({ x: 0, y: 0, scale: 1, opacity: 1, immediate: !0 })),
            _(!0),
            void x(new Set(ca(i.length, (e) => e)))
          );
        if (o === Xt.first) {
          const e = 500 * Math.log(i.length),
            t = 150 * Math.log(i.length);
          (y.start((s) => {
            const n = e - 500 * Math.log(i.length - s),
              r = t - 150 * Math.log(i.length - s);
            return {
              x: 0,
              y: 0,
              scale: 1,
              delay: 200 * s + n,
              config: { duration: 400 + r, easing: va.cubicBezier(1, 0, 0.95, 1) },
              onRest() {
                (a.play("achievementAppeared", { target: "overview" }),
                  s === i.length - 1 && _(!0),
                  x((e) => z(e, s)));
              },
            };
          }),
            y.start((a) => ({
              opacity: 1,
              delay: 150 + 200 * a + (e - 500 * Math.log(i.length - a)),
              config: {
                duration: 250 + (t - 150 * Math.log(i.length - a)),
                easing: va.cubicBezier(0.33, 0, 0.25, 1),
              },
            })));
        }
      }, [o, y, x, a, i.length, _]),
      (0, ht.jsxs)(tf, {
        className: F(!l && $d, e),
        children: [
          (0, ht.jsx)("div", { className: Vd }),
          (0, ht.jsx)(Jd, {}),
          (0, ht.jsxs)("div", {
            className: Wd,
            children: [
              (0, ht.jsx)(f.div, {
                style: p,
                className: Md,
                children: l
                  ? (0, ht.jsx)(af, {})
                  : (0, ht.jsx)("div", { className: Ld, children: (0, ht.jsx)(ef, {}) }),
              }),
              (0, ht.jsxs)("div", {
                className: F(
                  Fd,
                  i.length &&
                    t.computes.earnedCurrencies().filter(({ value: e }) => e).length >= 4 &&
                    Kd,
                ),
                children: [
                  (0, ht.jsx)(f.div, { style: h, children: (0, ht.jsx)(Hd, { className: qd }) }),
                  i.length > 0 && (0, ht.jsx)("div", { className: Yd }),
                  (0, ht.jsx)(rc, { className: Qd }),
                ],
              }),
              (0, ht.jsx)(f.div, {
                style: b,
                className: Gd,
                children: (0, ht.jsx)(ts, { classNames: { base: Ud, image: Xd } }),
              }),
              (0, ht.jsx)(oc, {
                ...n,
                premiumAndStandartEarnings: N,
                applyBonus: s.applyBonus,
                handleAdvertisement: (e) => s.useAdvertisement(e),
                supportedAdvertisements: j,
                showBonusDetails: s.showBonusDetails,
                children: (0, ht.jsx)(f.div, {
                  style: v,
                  children: (0, ht.jsx)(yd, { className: Zd }),
                }),
              }),
            ],
          }),
          (0, ht.jsx)(l_, {}),
        ],
      })
    );
  }),
  nf = Sa(function (e) {
    const { model: a } = Do(),
      t = a.personalEfficiency.achievements.get(),
      s = a.computes.personalInfo().vehicle.nation;
    return (0, ht.jsx)(Yo, {
      achievements: t,
      vehicleNation: s,
      children: (0, ht.jsx)(sf, { ...e }),
    });
  });
function rf(e) {
  const a = Ye(e.toLowerCase());
  return `url(${R.images.gui.maps.icons.vehicle.x380x304.$dyn(a)})`;
}
var lf = "BanResultSection_9868ea69",
  of = "BanResultSection_part_9154a720",
  cf = "BanResultSection_votesCount_3b77e1d1",
  df = "BanResultSection_teamType_f208449e",
  mf = "BanResultSection_name_ad9c5dae",
  uf = "BanResultSection_banItem_2673f0f5",
  _f = "BanResultSection_icon_e242507c",
  ff = "BanResultSection_vehicle_53692df2",
  pf = "BanResultSection_dice_a257778e";
function bf({
  votesCount: e = 0,
  teamType: a,
  bannedVehicle: t,
  randomlySelected: s,
  onShowVehicleAnimation: n,
  onShowIconAnimation: r,
  classNames: i,
  hasAnimation: l = !0,
}) {
  const o = A({ body: R.strings.comp7_ext.banWidget.tooltip() }),
    c = ne(),
    d = ne(),
    m = W(t.techName, {
      ref: c,
      from: {
        opacity: l ? 0 : 1,
        transform: l ? "translate(-50%, -50%) scale(2)" : "translate(-50%, -50%) scale(1)",
      },
      enter: { opacity: 1, transform: "translate(-50%, -50%) scale(1)" },
      delay: l ? 800 : 0,
      immediate: !l,
      config: { duration: 500 },
      onStart: () => {
        l && n();
      },
    }),
    u = g({
      ref: d,
      from: { opacity: l ? 0 : 0.9, zIndex: 2 },
      to: { opacity: 0.9 },
      delay: l ? 1300 : 0,
      immediate: !l,
      config: { duration: 500 },
      onStart: () => {
        l && r();
      },
    });
  return (
    ta([c, d], l ? [0, 0.5] : [0, 0]),
    (0, ht.jsxs)("div", {
      className: (0, o_.default)(lf, i?.base),
      children: [
        s && (0, ht.jsx)("div", { className: pf, ...o }),
        e >= 0 &&
          (0, ht.jsx)("div", { className: (0, o_.default)(of, cf, i?.votesCount), children: e }),
        (0, ht.jsx)("div", {
          className: (0, o_.default)(of, df, i?.teamType),
          children: `${R.strings.comp7_ext.banWidget.$dyn(a)}`,
        }),
        (0, ht.jsx)("div", {
          className: (0, o_.default)(of, mf, i?.name),
          children: t.name ? t.name : R.strings.comp7_ext.banView.noBan(),
        }),
        (0, ht.jsxs)("div", {
          className: (0, o_.default)(of, uf),
          children: [
            (0, ht.jsx)(f.div, { className: _f, style: u }),
            m((e, a) =>
              a
                ? (0, ht.jsx)(f.div, { className: ff, style: { backgroundImage: rf(a), ...e } })
                : void 0,
            ),
          ],
        }),
      ],
    })
  );
}
var hf = "allies",
  vf = "enemies",
  gf = "BanResult_674191e3",
  yf = "BanResult_container_b473092c",
  xf = "BanResult_container__left_391acdab",
  Nf = "BanResult_container__right_e6368f82",
  jf = "BanResult_divider_da162964",
  If = "BanResult_reverse_f36dedc0",
  wf = ({
    alliesVotes: e,
    enemyVotes: a,
    isAlliesRandomlySelected: t,
    isEnemyRandomlySelected: s,
    bannedByAlliesVehicle: n,
    bannedByEnemiesVehicle: r,
    hasAnimation: i = !0,
    className: l,
    classNames: o,
  }) => {
    const c = (0, lt.useRef)(!1),
      d = (0, lt.useRef)(!1),
      m = g({
        from: { transform: i ? "translateX(100%)" : "translateX(0%)" },
        to: { transform: "translateX(0%)" },
        immediate: !i,
        config: { duration: 500 },
      }),
      u = g({
        from: { transform: i ? "translateX(-100%)" : "translateX(0%)" },
        to: { transform: "translateX(0%)" },
        immediate: !i,
        config: { duration: 500 },
      }),
      _ = g({
        from: { opacity: i ? 0 : 0.3 },
        to: { opacity: 0.3 },
        immediate: !i,
        config: { duration: 500 },
      }),
      p = (0, lt.useCallback)(() => {
        c.current || ((c.current = !0), M.sound("comp_7_bans_pict_animation"));
      }, []),
      b = (0, lt.useCallback)(() => {
        d.current || ((d.current = !0), M.sound("comp_7_bans_crossed_label"));
      }, []);
    return (
      he(() => {
        i && M.sound("comp_7_bans_text_animation");
      }),
      (0, ht.jsxs)("div", {
        className: (0, o_.default)(gf, l),
        children: [
          (0, ht.jsx)(f.div, {
            style: u,
            className: (0, o_.default)(yf, xf),
            children: (0, ht.jsx)(bf, {
              votesCount: e,
              teamType: hf,
              bannedVehicle: n,
              randomlySelected: t,
              onShowIconAnimation: b,
              onShowVehicleAnimation: p,
              classNames: o?.section,
              hasAnimation: i,
            }),
          }),
          (0, ht.jsx)(f.div, { className: jf, style: _ }),
          (0, ht.jsx)(f.div, {
            style: m,
            className: (0, o_.default)(yf, Nf),
            children: (0, ht.jsx)(bf, {
              votesCount: a,
              teamType: vf,
              bannedVehicle: r,
              randomlySelected: s,
              onShowIconAnimation: b,
              onShowVehicleAnimation: p,
              classNames: { ...o?.section, base: (0, o_.default)(If, o?.section?.base) },
              hasAnimation: i,
            }),
          }),
        ],
      })
    );
  },
  Af = "BanInfo_9b213ff0",
  Cf = "BanInfo_title_9b470578",
  Bf = {
    section: {
      base: "BanInfo_section_c994582d",
      name: "BanInfo_name_16aa88a6",
      teamType: "BanInfo_teamType_607f919c",
      votesCount: "BanInfo_votesCount_1d6dee71",
    },
  },
  Sf = Sa(({ className: e }) => {
    const { model: a } = Do(),
      t = a.bannedByAlliesVehicle.get(),
      s = a.bannedByEnemiesVehicle.get();
    return (0, ht.jsxs)("div", {
      className: Af,
      children: [
        (0, ht.jsx)(h, { text: `${R.strings.comp7_ext.pbs.bans.title()}`, classMix: Cf }),
        (0, ht.jsx)(wf, {
          className: e,
          classNames: Bf,
          bannedByAlliesVehicle: { name: t.name, techName: t.techName },
          bannedByEnemiesVehicle: { name: s.name, techName: s.techName },
          hasAnimation: !1,
          ...a.bansModel.get(),
        }),
      ],
    });
  }),
  Rf = {
    divider: "Divider_80a19f4b",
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
  },
  Pf = (0, lt.forwardRef)(function ({ classNames: e, className: a, ...t }, s) {
    return (0, ht.jsx)("div", {
      ...t,
      ref: s,
      className: F(Rf.divider, e?.base, a),
      children: (0, ht.jsx)(l, {
        className: F(Rf.dividerImage, e?.image),
        width: "100%",
        height: "100%",
        path: "post_battle.row_divider",
        fit: "cover",
      }),
    });
  });
var kf = {
  header: "Header_ecb415bd",
  vehicle: "Header_vehicle_e1c620c0",
  vehicleImageWrapper: "Header_vehicleImageWrapper_f07116f5",
  vehicleLevel: "Header_vehicleLevel_dd63e493",
  vehicle__teamKiller: "Header_vehicle__teamKiller_65f475ba",
  vehicleType: "Header_vehicleType_2a3aedee",
  vehicleName: "Header_vehicleName_7dc7512f",
  vehicleGap: "Header_vehicleGap_b2df83a7",
  info: "Header_info_63ade36e",
  accountInfo: "Header_accountInfo_40713a08",
  accountInfo__simplified: "Header_accountInfo__simplified_542337ae",
  accountInfoGap: "Header_accountInfoGap_50a55407",
  accountName: "Header_accountName_6a8dc850",
  clanAbbreviation: "Header_clanAbbreviation_4ac4e596",
  accountName__teamKiller: "Header_accountName__teamKiller_65f475ba",
  clanAbbreviation__teamKiller: "Header_clanAbbreviation__teamKiller_df866a4",
  killerClanAbbreviation: "Header_killerClanAbbreviation_ecb415bd",
  anonymizerIcon: "Header_anonymizerIcon_b6806a1a",
  vehicleState: "Header_vehicleState_73fcbd07",
  killerAccount__teamKiller: "Header_killerAccount__teamKiller_df866a4",
  achievements: "Header_achievements_5efa2203",
  achievement: "Header_achievement_49110775",
  achievement__extinct: "Header_achievement__extinct_19f6e11",
  achievementIcon: "Header_achievementIcon_e6989d30",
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
function Tf(e, a) {
  return void 0 === a ? "default" : a === e ? "hover" : "extinct";
}
var Ef = (0, lt.forwardRef)(function (
    { achievement: e, achievementsLength: a, index: t, hoverIndex: s, setHoverIndex: n, ...r },
    i,
  ) {
    const o = q(),
      c = S(
        e.tooltipId,
        (0, lt.useMemo)(() => JSON.parse(e.tooltipArgs), [e.tooltipArgs]),
      ),
      d = k(
        { width: "48rem", height: "48rem", path: `achievement.c_48x48.${e.iconName}` },
        { medium: { width: "67rem", height: "71rem", path: `achievement.${e.iconName}` } },
      );
    return (0, ht.jsx)("div", {
      ...r,
      ...c,
      className: F(kf.achievement, kf[`achievement__${Tf(t, s)}`]),
      style: { zIndex: t === s ? a + 1 : a - t },
      onMouseEnter: function (e) {
        (c.onMouseEnter(e),
          n(t),
          o.play("mouse-enter", {
            original: e,
            target: "team-efficiency:efficiency-details:achievement",
          }));
      },
      onMouseLeave: () => {
        (c.onMouseLeave(), n(void 0));
      },
      children: (0, ht.jsx)(l, { ref: i, className: kf.achievementIcon, ...d }, e.iconName),
    });
  }),
  Df = Sa(function () {
    const { model: e } = Do(),
      { model: a } = Qa(),
      t = e.computes.efficiencyDetails(),
      s = a.season.name.get();
    if (void 0 === t) return null;
    const { isQualification: n, rank: r, division: i } = t;
    return (0, ht.jsx)(ht.Fragment, {
      children: n
        ? (0, ht.jsx)(at, {
            size: Ja.x48,
            seasonName: s,
            className: kf.accountInfoGap,
            isSimplified: !0,
          })
        : (0, ht.jsx)(et, {
            size: Ja.x48,
            rank: r,
            division: i,
            seasonName: s,
            className: kf.accountInfoGap,
            isSimplified: !0,
          }),
    });
  });
function Hf({ vehicleStatusKey: e, anonymized: a, clanAbbrev: t, personal: s, abbondonBattle: n }) {
  return s && n
    ? "battle_results.common.vehicleState.prematureLeave"
    : !1 === Bo.includes(e)
      ? `battle_results.common.vehicleState.${e}`
      : a || "" === t
        ? `battle_results.common.vehicleState.${e}_with_killername`
        : `battle_results.common.vehicleState.${e}_with_killername_and_clan`;
}
var Of = Sa(function ({
    team: e,
    isRankedBattle: a,
    account: t,
    vehicle: n,
    achievements: r,
    squadIndex: i,
    personal: l,
    userStatus: c,
    killer: m,
  }) {
    const u = d.resolve("strings"),
      [_, f] = (0, lt.useState)(void 0),
      { model: p } = Do(),
      b = p.computes.personalInfo(),
      h = k(
        { width: "230rem", height: "184rem" },
        { medium: { width: "290rem", height: "232rem" } },
      ),
      v = To({ personal: l, platoonType: ko(e, b.squadIndex, i), anonymizer: t.anonymizer }),
      g = A({
        header: u
          .readOrEmpty("tooltips.anonymizer.teamStats.header")
          .replace("%(name)s", v ? t.username : t.fakeUsername),
        body: u.readOrEmpty("tooltips.anonymizer.teamStats.body"),
      }),
      y = -1 === (x = c.deathReason) ? "alive" : `dead${x}`;
    var x;
    const N = v ? m.fakeUsername : m.username,
      j = void 0 === n;
    return (0, ht.jsxs)("div", {
      className: kf.header,
      children: [
        (0, ht.jsx)("div", {
          className: kf.vehicleImageWrapper,
          children: (0, ht.jsx)(We, {
            name: j ? "tank_empty" : n.techName,
            width: h.width,
            height: h.height,
          }),
        }),
        (0, ht.jsxs)("div", {
          className: kf.info,
          children: [
            (0, ht.jsxs)(be, {
              className: F(kf.accountInfo, !a && kf.accountInfo__simplified),
              children: [
                a ? (0, ht.jsx)(Df, {}) : null,
                "" !== t.badge &&
                  (0, ht.jsx)(be.Badge, {
                    className: kf.accountInfoGap,
                    size: be.Badge.sizes.x48x48,
                    badgeId: t.badge,
                  }),
                (0, ht.jsx)(be.Name, {
                  className: F(
                    kf.accountName,
                    kf.accountInfoGap,
                    t.teamKiller && kf.accountName__teamKiller,
                  ),
                  children: (0, ht.jsx)(O, { text: v ? t.fakeUsername : t.username }),
                }),
                "" !== t.clanAbbreviation &&
                  !v &&
                  (0, ht.jsx)(be.ClanTag, {
                    className: F(
                      kf.clanAbbreviation,
                      t.teamKiller && kf.clanAbbreviation__teamKiller,
                    ),
                    children: (0, ht.jsx)(ze, {
                      path: "common.clanTag",
                      params: { abbrev: t.clanAbbreviation },
                      brackets: { start: "{", end: "}" },
                    }),
                  }),
                0 !== t.igrType &&
                  (0, ht.jsx)(be.IgrIcon, {
                    size: be.IgrIcon.sizes.x64x28,
                    className: kf.accountInfoGap,
                  }),
                "" !== t.suffixBadge &&
                  (0, ht.jsx)(be.Stripe, {
                    size: be.Stripe.sizes.regular,
                    badgeId: t.suffixBadge,
                    className: kf.accountInfoGap,
                  }),
                t.anonymizer &&
                  (0, ht.jsx)(be.AnonymizerIcon, {
                    ...g,
                    size: be.AnonymizerIcon.sizes.x32x32,
                    className: kf.anonymizerIcon,
                  }),
              ],
            }),
            (0, ht.jsx)("div", {
              className: F(kf.vehicle, t.teamKiller && kf.vehicle__teamKiller),
              children: j
                ? (0, ht.jsx)(ze, { path: "ingame_gui.players_panel.unknown_vehicle" })
                : (0, ht.jsxs)(ht.Fragment, {
                    children: [
                      (0, ht.jsx)(oa, {
                        value: n.tier,
                        className: F(kf.vehicleLevel, kf.vehicleGap),
                      }),
                      (0, ht.jsx)(s, {
                        type: n.type,
                        size: "x24x24",
                        className: F(kf.vehicleType, kf.vehicleGap),
                      }),
                      (0, ht.jsx)("div", { className: kf.vehicleName, children: n.longName }),
                    ],
                  }),
            }),
            (0, ht.jsx)("div", {
              className: kf.vehicleState,
              children: (0, ht.jsx)(ze, {
                path: Hf({
                  vehicleStatusKey: y,
                  anonymized: v,
                  personal: l,
                  clanAbbrev: m.clanAbbreviation,
                  abbondonBattle: c.abandonBattle,
                }),
                params: {
                  killername: N,
                  clanTag: m.clanAbbreviation,
                  killerClass: F(kf.killerAccount, m.teamKiller && kf.killerAccount__teamKiller),
                },
              }),
            }),
            0 !== r.length &&
              (0, ht.jsx)("div", {
                className: kf.achievements,
                children: o(eo(r), (e, a) =>
                  (0, ht.jsx)(
                    Ef,
                    {
                      index: a,
                      hoverIndex: _,
                      setHoverIndex: f,
                      achievement: e,
                      achievementsLength: r.length,
                    },
                    e.name,
                  ),
                ),
              }),
          ],
        }),
      ],
    });
  }),
  Vf = x("StatisticsLabel"),
  zf = d.resolve("strings"),
  Wf = (0, lt.forwardRef)(function ({ labelKey: e, ...a }, t) {
    return (0, ht.jsx)(Vf, { ...a, ref: t, children: zf.readOrEmpty(e) });
  }),
  Mf = "Value_798a6cdd",
  Gf = "Value_separator_798a6cdd",
  $f = d.resolve("strings");
function Lf(e, a) {
  switch (e) {
    case fo.Integer:
      return Y.formatNumber("integral", a);
    case fo.Float:
      return Y.formatReal("fractional", a);
    default:
      return a;
  }
}
var Uf = x("StatisticsValue", Mf),
  Xf = (0, lt.forwardRef)(function (
    {
      labelKey: e,
      value: a,
      type: t,
      valueSeparatorKey: s = "common.common.slash",
      className: n,
      classNames: r,
      ...i
    },
    l,
  ) {
    return (0, ht.jsx)(Uf, {
      ...i,
      ref: l,
      className: F(r?.base, n),
      children: o(a, (n, i) =>
        (0, ht.jsxs)(
          lt.Fragment,
          {
            children: [
              (0, ht.jsx)("div", {
                className: F(0 === n && r?.zeroValue, n < 0 && r?.negativeValue),
                children: Lf(t, n),
              }),
              i < a.length - 1 &&
                (0, ht.jsxs)("div", {
                  className: F(Gf, r?.separator),
                  children: [" ", $f.readOrEmpty(s), " "],
                }),
            ],
          },
          `${e}_value_${i}`,
        ),
      ),
    });
  }),
  Ff = "Index_scrollAreaContent_52a570a",
  Kf = "Index_scrollAreaContent__initialized_b2629fde",
  qf = "Index_item_6b7cdfb0",
  Qf = "Index_separator_add04e19",
  Yf = x("Statistics", "Index_statistics_638478ff"),
  Zf = x("StatisticsItem", qf),
  Jf = x("StatisticsItemSeparator", Qf);
function ep({ children: e, scrollbarProps: a, scrollAreaProps: t }) {
  const s = ds(fe().api);
  return (0, ht.jsxs)(ht.Fragment, {
    children: [
      (0, ht.jsx)($e, {
        ...t,
        classNames: { ...t?.classNames, content: F(Ff, s && Kf, t?.classNames?.content) },
        children: e,
      }),
      (0, ht.jsx)(de, { ...a }),
    ],
  });
}
var ap = (0, lt.forwardRef)(function ({ scrollbarProps: e, scrollAreaProps: a, ...t }, s) {
  return (0, ht.jsx)(Yf, {
    ...t,
    ref: s,
    children: (0, ht.jsx)(aa, {
      children: (0, ht.jsx)(ep, { ...t, scrollbarProps: e, scrollAreaProps: a }),
    }),
  });
});
((ap.Item = Zf), (ap.Value = Xf), (ap.Label = Wf), (ap.Separator = Jf));
var tp = "PlayerStatistics_scrollbar_987bbca2",
  sp = "PlayerStatistics_scrollAreaContent_8636fa99",
  np = "PlayerStatistics_listItemSeparator_32247273",
  rp = "PlayerStatistics_listItem_27e9eeba",
  ip = "PlayerStatistics_label_3fb1f69f",
  lp = "PlayerStatistics_value_6831d5c1",
  op = "PlayerStatistics_zeroValue_d98b2431",
  cp = "PlayerStatistics_valueSeparator_dcf01904",
  dp = "PlayerStatistics_listSubItem_db8ef127",
  mp = "PlayerStatistics_separator_4e8ac571",
  up = "PlayerStatistics_separatorSquare_5e440c20";
function _p({ squareSize: e = 1, spacing: a = 2, backgroundColor: t = "#d9d9d9" }) {
  const s = (0, lt.useRef)(null),
    [n, r] = (0, lt.useState)(0),
    i = e + a,
    l = (0, lt.useCallback)(() => {
      const e = s.current;
      if (null !== e) {
        const a = e.getBoundingClientRect().width,
          t = sa(a);
        r(Math.floor(t / i));
      }
    }, [i]);
  return (
    p(l, [s.current, i, l]),
    (0, lt.useEffect)(() => Te(l), [l]),
    (0, ht.jsx)("div", {
      ref: s,
      className: mp,
      children: Array.from({ length: n }).map((a, s) =>
        (0, ht.jsx)(
          "div",
          {
            className: up,
            style: { backgroundColor: t, width: `${e}rem`, height: `${e}rem`, left: s * i + "rem" },
          },
          s,
        ),
      ),
    })
  );
}
function fp({ list: e }) {
  return (0, ht.jsx)(ap, {
    scrollbarProps: { classNames: { base: tp } },
    scrollAreaProps: { classNames: { content: sp } },
    children: o(e, (e) =>
      (0, ht.jsxs)(
        lt.Fragment,
        {
          children: [
            (0, ht.jsxs)(ap.Item, {
              className: rp,
              children: [
                (0, ht.jsx)(ap.Label, {
                  className: ip,
                  labelKey: `battle_results.team.stats.labels_${e.labelKey}`,
                }),
                (0, ht.jsx)(ap.Separator, { className: np, children: (0, ht.jsx)(_p, {}) }),
                (0, ht.jsx)(ap.Value, {
                  classNames: { base: lp, zeroValue: op, separator: cp },
                  labelKey: e.labelKey,
                  value: e.value,
                  type: e.paramValueType,
                }),
              ],
            }),
            void 0 !== e.details &&
              o(e.details, (e) =>
                (0, ht.jsxs)(
                  ap.Item,
                  {
                    className: F(rp, dp),
                    children: [
                      (0, ht.jsx)(ap.Label, {
                        className: ip,
                        labelKey: `battle_results.team.stats.labels_${e.labelKey}`,
                      }),
                      (0, ht.jsx)(ap.Separator, { className: np, children: (0, ht.jsx)(_p, {}) }),
                      (0, ht.jsx)(ap.Value, {
                        classNames: { base: lp, zeroValue: op, separator: cp },
                        labelKey: e.labelKey,
                        value: e.value,
                        type: e.paramValueType,
                      }),
                    ],
                  },
                  e.labelKey,
                ),
              ),
          ],
        },
        e.labelKey,
      ),
    ),
  });
}
var pp = "EfficiencyDetails_efficiencyDetails__reduced_908fdbe9",
  bp = "EfficiencyDetails_efficiencyDetails__allies_20b1febc",
  hp = "EfficiencyDetails_efficiencyDetails__enemies_23a29af",
  vp = "EfficiencyDetails_divider_85b11efd",
  gp = "EfficiencyDetails_dividerImage_5b9d06d2",
  yp = "EfficiencyDetails_closeIcon_8d81da90",
  xp = "EfficiencyDetails_statistics_30a81815",
  Np = x("EfficiencyDetails", "EfficiencyDetails_efficiencyDetails_1f97f967", {
    variants: { team: { [Ao]: bp, [Co]: hp } },
  }),
  jp = Sa(function ({ team: e, className: a }) {
    const { model: t, controls: s } = Do(),
      n = t.bansModel.get().isEnabled,
      r = t.computes.efficiencyDetails(),
      i = t.computes.isRankedBattle(),
      o = q(),
      c = (0, lt.useRef)(null);
    return (
      (0, lt.useEffect)(() => {
        const e = Ke.down(([, e]) => {
            "outside" === e && s.teamEfficiency.selectRow(void 0);
          }),
          a = Aa(window, "click", (e) => {
            c.current && !c.current.contains(e.target) && s.teamEfficiency.selectRow(void 0);
          });
        return () => {
          (a(), e());
        };
      }, [s.teamEfficiency]),
      void 0 === r
        ? null
        : (0, ht.jsxs)(Np, {
            team: e,
            className: F(a, n && pp),
            ref: c,
            onClick: (e) => {
              e.stopPropagation();
            },
            children: [
              (0, ht.jsx)(Of, {
                team: e,
                isRankedBattle: i,
                account: r.account,
                squadIndex: r.squadIndex,
                achievements: r.achievements,
                personal: r.personal,
                userStatus: r.userStatus,
                vehicle: r.vehicle,
                killer: r.killer,
              }),
              (0, ht.jsx)("div", {
                className: xp,
                children: (0, ht.jsx)(fp, { list: r.detailedStatistics }),
              }),
              (0, ht.jsx)(Pf, { classNames: { base: vp, image: gp } }),
              (0, ht.jsx)(l, {
                className: yp,
                width: "24rem",
                height: "24rem",
                path: "library.close",
                onMouseEnter: () => {
                  o.play("mouse-enter", { target: "team-efficiency:efficiency-details:close" });
                },
                onClick: (e) => {
                  (s.teamEfficiency.selectRow(void 0),
                    o.play("close", {
                      original: e,
                      target: "team-efficiency:efficiency-details:close",
                    }));
                },
              }),
            ],
          })
    );
  }),
  Ip = "squadIndex",
  wp = "rank",
  Ap = "account",
  Cp = "vehicle",
  Bp = "achievements",
  Sp = "damageDealt",
  Rp = "kills",
  Pp = "earnedXp",
  kp = "prestigePoints",
  Tp = "RankCell_container_d7a759f",
  Ep = Sa(function ({ isQualification: e, rank: a, division: t }) {
    const { model: s } = Qa(),
      n = s.season.name.get();
    return (0, ht.jsx)("div", {
      className: Tp,
      children: e
        ? (0, ht.jsx)(at, { size: Ja.x22, seasonName: n })
        : (0, ht.jsx)(et, { size: Ja.x22, rank: a, division: t, seasonName: n }),
    });
  }),
  Dp = "AccountInfoCell_accountInfo_388cec2a",
  Hp = "AccountInfoCell_accountName_9a181e4d",
  Op = "AccountInfoCell_clanAbbreviation_99f1cc86",
  Vp = "AccountInfoCell_badge_b101914f",
  zp = "AccountInfoCell_anonymizerIcon_a1d51ca4",
  Wp = "AccountInfoCell_igrIcon_158694e7",
  Mp = "AccountInfoCell_stripe_fefba7b2",
  Gp = Sa(function ({ account: e, team: a, squadIndex: t, className: s, classNames: n, ...r }) {
    const { model: i } = Do(),
      l = i.computes.personalInfo(),
      o = To({
        personal: l.account.username === e.username,
        platoonType: ko(a, l.squadIndex, t),
        anonymizer: e.anonymizer,
      });
    return (0, ht.jsxs)(be, {
      ...r,
      className: F(Dp, s),
      children: [
        "" !== e.badge &&
          (0, ht.jsx)(be.Badge, {
            size: be.Badge.sizes.x24x24,
            badgeId: e.badge,
            className: F(Vp, n?.badge),
          }),
        (0, ht.jsx)(be.Name, {
          className: F(Hp, n?.username),
          children: (0, ht.jsx)(O, { text: o ? e.fakeUsername : e.username }),
        }),
        "" !== e.clanAbbreviation &&
          !o &&
          (0, ht.jsx)(be.ClanTag, {
            className: F(Op, n?.clanAbbreviation),
            children: (0, ht.jsx)(ze, {
              path: "common.clanTag",
              params: { abbrev: e.clanAbbreviation },
              brackets: { start: "{", end: "}" },
            }),
          }),
        0 !== e.igrType &&
          (0, ht.jsx)(be.IgrIcon, { size: be.IgrIcon.sizes.x34x16, className: F(Wp, n?.igrIcon) }),
        "" !== e.suffixBadge &&
          (0, ht.jsx)(be.Stripe, {
            size: be.Stripe.sizes.default,
            badgeId: e.suffixBadge,
            className: Mp,
            classNames: n?.suffixBadge,
          }),
        e.anonymizer &&
          (0, ht.jsx)(be.AnonymizerIcon, {
            size: be.AnonymizerIcon.sizes.x24x24,
            className: F(zp, n?.anonymizerIcon),
          }),
      ],
    });
  }),
  $p = "AchievementsCell_achievementCell_e9bf973c",
  Lp = "AchievementsCell_achievementsAmount_349c209a";
function Up({ achievements: e }) {
  const a = d.resolve("strings"),
    t = A({ body: o(eo(e), (e) => a.readOrEmpty(`achievements.${e.name}`)).join("\n") }),
    s = e.length;
  return 0 === s
    ? null
    : (0, ht.jsxs)("div", {
        ...t,
        className: $p,
        children: [
          (0, ht.jsx)(l, { path: "library.medal", width: "32rem", height: "32rem" }),
          (0, ht.jsx)("div", { className: Lp, children: Y.formatNumber("integral", s) }),
        ],
      });
}
var Xp = { behaviour: je.static, size: "32rem" },
  Fp = { behaviour: je.static, size: "32rem" },
  Kp = { behaviour: je.static, size: "138rem" },
  qp = { behaviour: je.static, size: "212rem" },
  Qp = { behaviour: je.static, size: "240rem" },
  Yp = { behaviour: je.static, size: "106rem" },
  Zp = { behaviour: je.static, size: "180rem" },
  Jp = { behaviour: je.static, size: "208rem" },
  eb = { behaviour: je.static, size: "180rem" },
  ab = { behaviour: je.static, size: "236rem" },
  tb = { behaviour: je.static, size: "292rem" },
  sb = { behaviour: je.static, size: "56rem" },
  nb = { behaviour: je.static, size: "60rem" },
  rb = { behaviour: je.static, size: "80rem" },
  ib = { behaviour: je.static, size: "40rem" },
  lb = { behaviour: je.static, size: "60rem" },
  ob = { behaviour: je.static, size: "60rem" },
  cb = { behaviour: je.static, size: "56rem" },
  db = { behaviour: je.static, size: "60rem" },
  mb = { behaviour: je.static, size: "80rem" },
  ub = { behaviour: je.static, size: "40rem" },
  _b = { behaviour: je.static, size: "56rem" },
  fb = { behaviour: je.static, size: "60rem" },
  pb = { behaviour: je.static, size: "80rem" };
var bb = {
    headerCell__asc: "HeaderCell_headerCell__asc_204e6a44",
    headerCell__desc: "HeaderCell_headerCell__desc_dc5a7202",
    headerCell: "HeaderCell_headerCell_5b34d1b1",
    headerCell__icon: "HeaderCell_headerCell__icon_cfa14ddf",
    headerCell__text: "HeaderCell_headerCell__text_b476890c",
    fadeIn: "HeaderCell_fadeIn_204e6a44",
    fadeInThreeQuarters: "HeaderCell_fadeInThreeQuarters_204e6a44",
    fadeInHalf: "HeaderCell_fadeInHalf_204e6a44",
    fadeOut: "HeaderCell_fadeOut_204e6a44",
    fadeInWithScale: "HeaderCell_fadeInWithScale_204e6a44",
    slideUp: "HeaderCell_slideUp_204e6a44",
    scale: "HeaderCell_scale_204e6a44",
    raysAppearance: "HeaderCell_raysAppearance_204e6a44",
    rotate: "HeaderCell_rotate_204e6a44",
    "reverse-rotate": "HeaderCell_reverse-rotate_204e6a44",
    glowAppearance: "HeaderCell_glowAppearance_204e6a44",
    highlightAppearance: "HeaderCell_highlightAppearance_204e6a44",
    blink: "HeaderCell_blink_204e6a44",
    slideUpIn: "HeaderCell_slideUpIn_204e6a44",
  },
  hb = {
    [Ip]: "library.shield",
    [wp]: "library.rank",
    [Cp]: "library.panzer",
    [Sp]: "library.cross_with_gap",
    [Rp]: "library.crossed_tank",
    [Pp]: "library.star",
    [Bp]: "library.medal",
    [kp]: "library.prestige_points",
  },
  vb = {
    [Ip]: "squadHeader",
    [wp]: "rank",
    [Ap]: "playerHeader",
    [Cp]: "tankHeader",
    [Sp]: "damageHeader",
    [Rp]: "fragHeader",
    [Pp]: "xpHeader",
    [Bp]: "medalHeader",
    [kp]: "prestigePoints",
  },
  gb = (0, lt.forwardRef)(function ({ name: e, team: a, column: t, className: s, ...n }, r) {
    const i = t.getIsSorted(),
      o = d.resolve("strings"),
      c = A({
        header: o.readOrEmpty(`battle_results.team.${vb[e]}.header`),
        body: o.readOrEmpty(`battle_results.team.${vb[e]}.body`),
      }),
      m = e === Ap;
    return (0, ht.jsx)("div", {
      ...n,
      ...c,
      ref: r,
      className: F(
        bb.headerCell,
        m ? bb.headerCell__text : bb.headerCell__icon,
        i && bb[`headerCell__${i}`],
        s,
      ),
      children: m
        ? o.readOrEmpty(`battle_results.team.stats.${a}`)
        : (0, ht.jsx)(l, { width: "32rem", height: "32rem", path: hb[e] }),
    });
  }),
  yb = "NumberValueCell_numberValueCell_8840a07";
function xb({ value: e, className: a, showZero: t = !0 }) {
  return !1 === t && 0 === e
    ? null
    : (0, ht.jsx)("div", { className: F(yb, a), children: Y.formatNumber("integral", e) });
}
var Nb = {
    platoon: "PlatoonCell_platoon_5fe0374b",
    platoonText: "PlatoonCell_platoonText_b6a98287",
    platoonText__personal: "PlatoonCell_platoonText__personal_d021db4c",
    platoonText__alien: "PlatoonCell_platoonText__alien_9767e814",
    fadeIn: "PlatoonCell_fadeIn_45cd697",
    fadeInThreeQuarters: "PlatoonCell_fadeInThreeQuarters_45cd697",
    fadeInHalf: "PlatoonCell_fadeInHalf_45cd697",
    fadeOut: "PlatoonCell_fadeOut_45cd697",
    fadeInWithScale: "PlatoonCell_fadeInWithScale_45cd697",
    slideUp: "PlatoonCell_slideUp_45cd697",
    scale: "PlatoonCell_scale_45cd697",
    raysAppearance: "PlatoonCell_raysAppearance_45cd697",
    rotate: "PlatoonCell_rotate_45cd697",
    "reverse-rotate": "PlatoonCell_reverse-rotate_45cd697",
    glowAppearance: "PlatoonCell_glowAppearance_45cd697",
    highlightAppearance: "PlatoonCell_highlightAppearance_45cd697",
    blink: "PlatoonCell_blink_45cd697",
    slideUpIn: "PlatoonCell_slideUpIn_45cd697",
  },
  jb = {
    [So]: (e) => `library.super_platoon_indicator_${e}`,
    [Po]: () => "library.platoon_indicator_gray",
    [Ro]: () => "library.platoon_indicator_orange",
  },
  Ib = Sa(function ({ squadIndex: e, team: a }) {
    const { model: t } = Do(),
      s = ko(a, t.computes.personalInfo().squadIndex, e);
    if (null === s) return null;
    const n = jb[s];
    return (0, ht.jsxs)("div", {
      className: Nb.platoon,
      children: [
        (0, ht.jsx)(l, { path: n(a), width: "32rem", height: "32rem" }),
        s !== So &&
          (0, ht.jsx)("div", {
            className: F(Nb.platoonText, Nb[`platoonText__${s}`]),
            children: e,
          }),
      ],
    });
  }),
  wb = "VehicleCell_vehicle_386f696d",
  Ab = "VehicleCell_vehicleImageWrapper_aa1c27bd",
  Cb = "VehicleCell_vehicleTypeWrapper_3f1f3f6d",
  Bb = "VehicleCell_vehicleLevel_1a4134b1",
  Sb = "VehicleCell_vehicleName_eaeb9715",
  Rb = "VehicleCell_vehicleName__unknown_726ac1d0";
function Pb({ vehicle: e, classNames: a, className: t }) {
  const n = void 0 === e;
  return (0, ht.jsxs)("div", {
    className: F(wb, t),
    children: [
      (0, ht.jsx)("div", {
        className: F(Ab, a?.imageWrapper),
        children: (0, ht.jsx)(We, {
          size: We.size.x120x96,
          name: n ? "tank_empty" : e.techName,
          className: a?.image,
        }),
      }),
      !1 === n &&
        (0, ht.jsxs)(ht.Fragment, {
          children: [
            (0, ht.jsx)(oa, { value: e.tier, className: F(Bb, a?.level) }),
            (0, ht.jsx)("div", {
              className: F(Cb, a?.typeWrapper),
              children: (0, ht.jsx)(s, { size: "x24x24", type: e.type, className: a?.type }),
            }),
          ],
        }),
      (0, ht.jsx)("div", {
        className: F(Sb, n && Rb, a?.name),
        children: n
          ? (0, ht.jsx)(ze, { path: "ingame_gui.players_panel.unknown_vehicle" })
          : (0, ht.jsx)(O, { text: e.name }),
      }),
    ],
  });
}
var kb = {
    efficiencyTable__allies: "EfficiencyTable_efficiencyTable__allies_b2f99733",
    efficiencyTable__enemies: "EfficiencyTable_efficiencyTable__enemies_1ba35ae7",
    header: "EfficiencyTable_header_da354842",
    rowsWrapper: "EfficiencyTable_rowsWrapper_cae55fb5",
    efficiencyTable: "EfficiencyTable_efficiencyTable_e622a43e",
    alignLeft: "EfficiencyTable_alignLeft_a52cfd11",
    alignRight: "EfficiencyTable_alignRight_46cf6a64",
    table: "EfficiencyTable_table_f467cc44",
    tableBody: "EfficiencyTable_tableBody_5b14613b",
    scrollBar: "EfficiencyTable_scrollBar_f4e5aa11",
    scrollAreaContent: "EfficiencyTable_scrollAreaContent_4fa5a5ab",
    mask: "EfficiencyTable_mask_8fbe6740",
    fadeIn: "EfficiencyTable_fadeIn_e622a43e",
    fadeInThreeQuarters: "EfficiencyTable_fadeInThreeQuarters_e622a43e",
    fadeInHalf: "EfficiencyTable_fadeInHalf_e622a43e",
    fadeOut: "EfficiencyTable_fadeOut_e622a43e",
    fadeInWithScale: "EfficiencyTable_fadeInWithScale_e622a43e",
    slideUp: "EfficiencyTable_slideUp_e622a43e",
    scale: "EfficiencyTable_scale_e622a43e",
    raysAppearance: "EfficiencyTable_raysAppearance_e622a43e",
    rotate: "EfficiencyTable_rotate_e622a43e",
    "reverse-rotate": "EfficiencyTable_reverse-rotate_e622a43e",
    glowAppearance: "EfficiencyTable_glowAppearance_e622a43e",
    highlightAppearance: "EfficiencyTable_highlightAppearance_e622a43e",
    blink: "EfficiencyTable_blink_e622a43e",
    slideUpIn: "EfficiencyTable_slideUpIn_e622a43e",
  },
  Tb = {
    tableBodyRow: "TableBodyRow_tableBodyRow_be19874",
    tableBodyRow__selected: "TableBodyRow_tableBodyRow__selected_9cd5fe77",
    hoverOverlay: "TableBodyRow_hoverOverlay_dab11111",
    selectedRowTail: "TableBodyRow_selectedRowTail_595bad28",
    selectedRowTail__enemies: "TableBodyRow_selectedRowTail__enemies_15d3ff4e",
    rowDivider: "TableBodyRow_rowDivider_7f22c0ad",
    rowDividerImage: "TableBodyRow_rowDividerImage_9c09afd1",
    accountInfo: "TableBodyRow_accountInfo_5ecfc9f2",
    vehicleText: "TableBodyRow_vehicleText_ddbf2e39",
    numberValue: "TableBodyRow_numberValue_c854dd1b",
    vehicleType: "TableBodyRow_vehicleType_e090b6ac",
    tableBodyRow__personalSquad: "TableBodyRow_tableBodyRow__personalSquad_5ecfc9f2",
    tableBodyRow__killed: "TableBodyRow_tableBodyRow__killed_5ecfc9f2",
    tableBodyRow__personal: "TableBodyRow_tableBodyRow__personal_5ecfc9f2",
    vehicleImage: "TableBodyRow_vehicleImage_e48d0479",
    accountName: "TableBodyRow_accountName_5ecfc9f2",
    tableBodyRow__teamKiller: "TableBodyRow_tableBodyRow__teamKiller_5ecfc9f2",
    clanAbbreviation: "TableBodyRow_clanAbbreviation_5ecfc9f2",
    selectedOverlay: "TableBodyRow_selectedOverlay_7f267587",
    selectedOverlayDivider: "TableBodyRow_selectedOverlayDivider_35a0f807",
    selectedOverlayDivider__bottom: "TableBodyRow_selectedOverlayDivider__bottom_20b949b4",
    selectedOverlayImage: "TableBodyRow_selectedOverlayImage_9c09afd1",
    fadeIn: "TableBodyRow_fadeIn_5ecfc9f2",
    fadeInThreeQuarters: "TableBodyRow_fadeInThreeQuarters_5ecfc9f2",
    fadeInHalf: "TableBodyRow_fadeInHalf_5ecfc9f2",
    fadeOut: "TableBodyRow_fadeOut_5ecfc9f2",
    fadeInWithScale: "TableBodyRow_fadeInWithScale_5ecfc9f2",
    slideUp: "TableBodyRow_slideUp_5ecfc9f2",
    scale: "TableBodyRow_scale_5ecfc9f2",
    raysAppearance: "TableBodyRow_raysAppearance_5ecfc9f2",
    rotate: "TableBodyRow_rotate_5ecfc9f2",
    "reverse-rotate": "TableBodyRow_reverse-rotate_5ecfc9f2",
    glowAppearance: "TableBodyRow_glowAppearance_5ecfc9f2",
    highlightAppearance: "TableBodyRow_highlightAppearance_5ecfc9f2",
    blink: "TableBodyRow_blink_5ecfc9f2",
    slideUpIn: "TableBodyRow_slideUpIn_5ecfc9f2",
  },
  Eb = Ce();
function Db(e, a, t) {
  const s = e.getValue("account"),
    n = e.getValue("squadIndex");
  return To({
    personal: a.account.username === s.username,
    platoonType: ko(t, a.squadIndex, n),
    anonymizer: s.anonymizer,
  })
    ? s.fakeUsername
    : s.username;
}
function Hb(e, a, t, s) {
  return (
    (function (e, a) {
      if (e.original.isQualification && a.original.isQualification) return 0;
      if (e.original.isQualification && a.original.rank > 0) return -1;
      if (e.original.rank > 0 && a.original.isQualification) return 1;
      const t = e.getValue("rank"),
        s = a.getValue("rank"),
        n = e.original.division,
        r = a.original.division;
      return s - t || r - n;
    })(e, a) ||
    (function (e, a, t, s) {
      const n = Db(e, t, s),
        r = Db(a, t, s);
      return n.localeCompare(r);
    })(e, a, t, s)
  );
}
function Ob(e, a) {
  return e.getValue("damageDealt").damageDealt - a.getValue("damageDealt").damageDealt;
}
var Vb = {
  [Fe.heavyTank]: 5,
  [Fe.mediumTank]: 4,
  [Fe["AT-SPG"]]: 3,
  [Fe.lightTank]: 2,
  [Fe.SPG]: 1,
};
function zb({ team: e, personalInfo: a, breakpointName: t, isRankedBattle: s }) {
  const n = (t, s) => Hb(t, s, a, e),
    r = "small" === t ? N.extraSmall : t,
    i = (function (e) {
      return {
        [Ip]: { [N.extraSmall]: Xp, [N.medium]: Xp, [N.large]: Xp, [N.extraLarge]: Xp },
        [wp]: { [N.extraSmall]: Fp, [N.medium]: Fp, [N.large]: Fp, [N.extraLarge]: Fp },
        [Ap]: e
          ? { [N.extraSmall]: Yp, [N.medium]: Zp, [N.large]: Zp, [N.extraLarge]: Jp }
          : { [N.extraSmall]: Kp, [N.medium]: qp, [N.large]: qp, [N.extraLarge]: Qp },
        [Cp]: { [N.extraSmall]: eb, [N.medium]: ab, [N.large]: ab, [N.extraLarge]: tb },
        [Sp]: { [N.extraSmall]: sb, [N.medium]: nb, [N.large]: nb, [N.extraLarge]: rb },
        [Rp]: { [N.extraSmall]: ib, [N.medium]: lb, [N.large]: lb, [N.extraLarge]: ob },
        [Pp]: { [N.extraSmall]: cb, [N.medium]: db, [N.large]: db, [N.extraLarge]: mb },
        [Bp]: { [N.extraSmall]: ub, [N.medium]: ub, [N.large]: ub, [N.extraLarge]: ub },
        [kp]: { [N.extraSmall]: _b, [N.medium]: fb, [N.large]: fb, [N.extraLarge]: pb },
      };
    })(s);
  return [
    Eb.accessor("squadIndex", {
      id: Ip,
      header: (e) => (0, ht.jsx)(gb, { name: Ip, column: e.column }),
      sortingFn: (e, a) => {
        const t = a.getValue("squadIndex") - e.getValue("squadIndex");
        return 0 !== t ? t : n(e, a);
      },
      cell: (a) => (0, ht.jsx)(Ib, { team: e, squadIndex: a.cell.getValue() }),
      meta: { column: i[Ip][r] },
    }),
    ...(s
      ? [
          Eb.accessor("rank", {
            id: wp,
            header: (e) => (0, ht.jsx)(gb, { name: wp, column: e.column }),
            sortingFn: n,
            cell: (e) =>
              (0, ht.jsx)(Ep, {
                isQualification: e.row.original.isQualification,
                rank: e.cell.getValue(),
                division: e.row.original.division,
              }),
            meta: { column: i[wp][r] },
          }),
        ]
      : []),
    Eb.accessor("account", {
      id: Ap,
      header: (a) => (0, ht.jsx)(gb, { team: e, name: Ap, column: a.column }),
      sortDescFirst: !1,
      sortingFn: n,
      cell: (a) =>
        (0, ht.jsx)(Gp, {
          account: a.cell.getValue(),
          team: e,
          squadIndex: a.row.original.squadIndex,
          className: Tb.accountInfo,
          classNames: { username: Tb.accountName, clanAbbreviation: Tb.clanAbbreviation },
        }),
      meta: { column: i[Ap][r], className: kb.alignLeft },
    }),
    Eb.accessor("vehicle", {
      id: Cp,
      header: (e) => (0, ht.jsx)(gb, { name: Cp, column: e.column }),
      sortingFn: (e, a) =>
        (function (e, a) {
          const t = e.getValue("vehicle"),
            s = a.getValue("vehicle"),
            n = t?.tier ?? 0,
            r = s?.tier ?? 0,
            i = t?.type ? Vb[t.type] : 0,
            l = s?.type ? Vb[s.type] : 0,
            o = t?.name ?? "";
          return n - r || i - l || (s?.name ?? "").localeCompare(o);
        })(e, a) || n(e, a),
      cell: (e) =>
        (0, ht.jsx)(Pb, {
          vehicle: e.cell.getValue(),
          classNames: {
            name: Tb.vehicleText,
            level: Tb.vehicleText,
            type: Tb.vehicleType,
            image: Tb.vehicleImage,
          },
        }),
      meta: { column: i[Cp][r] },
    }),
    Eb.accessor("efficiencyValues", {
      id: Sp,
      header: (e) => (0, ht.jsx)(gb, { name: Sp, column: e.column }),
      sortingFn: (e, a) => Ob(e, a) || n(e, a),
      cell: (e) =>
        (0, ht.jsx)(xb, {
          value: e.getValue().damageDealt,
          className: F(Tb.numberValue, Tb.numberValue__alignRight),
        }),
      meta: { column: i[Sp][r], className: kb.alignRight },
    }),
    Eb.accessor("efficiencyValues", {
      id: Rp,
      header: (e) => (0, ht.jsx)(gb, { name: Rp, column: e.column }),
      sortingFn: (e, a) =>
        (function (e, a) {
          return (
            e.getValue("kills").substractedAlliesKills - a.getValue("kills").substractedAlliesKills
          );
        })(e, a) || n(e, a),
      cell: (e) =>
        (0, ht.jsx)(xb, {
          showZero: !1,
          value: e.getValue().substractedAlliesKills,
          className: Tb.numberValue,
        }),
      meta: { column: i[Rp][r] },
    }),
    Eb.accessor("efficiencyValues", {
      id: Pp,
      header: (e) => (0, ht.jsx)(gb, { name: Pp, column: e.column }),
      sortingFn: (e, a) =>
        (function (e, a) {
          return e.getValue("earnedXp").earnedXp - a.getValue("earnedXp").earnedXp;
        })(e, a) ||
        Ob(e, a) ||
        (function (e, a) {
          const t = e.getValue("vehicle"),
            s = a.getValue("vehicle");
          return (t?.vehicleCD ?? 0) - (s?.vehicleCD ?? 0);
        })(e, a) ||
        n(e, a),
      cell: (e) => (0, ht.jsx)(xb, { value: e.getValue().earnedXp, className: Tb.numberValue }),
      meta: { column: i[Pp][r], className: kb.alignRight },
    }),
    Eb.accessor("achievements", {
      id: Bp,
      header: (e) => (0, ht.jsx)(gb, { name: Bp, column: e.column, className: kb.achievementCell }),
      sortingFn: (e, a) =>
        (function (e, a) {
          return e.getValue("achievements").length - a.getValue("achievements").length;
        })(e, a) || n(e, a),
      cell: (e) => (0, ht.jsx)(Up, { achievements: e.getValue() }),
      meta: { column: i[Bp][r], className: kb.alignLeft },
    }),
    Eb.accessor("efficiencyValues", {
      id: kp,
      header: (e) => (0, ht.jsx)(gb, { name: kp, column: e.column }),
      sortingFn: (e, a) =>
        (function (e, a) {
          return (
            e.getValue("prestigePoints").prestigePoints -
            a.getValue("prestigePoints").prestigePoints
          );
        })(e, a) || n(e, a),
      cell: (e) =>
        (0, ht.jsx)(xb, { value: e.getValue().prestigePoints, className: Tb.numberValue }),
      meta: { column: i[kp][r], className: kb.alignRight },
    }),
  ];
}
var Wb = "Header_row_e61ae0d9",
  Mb = "Header_rowDivider_f54d9df6",
  Gb = "Header_rowDividerImage_19f6e11",
  $b = "Header_cell_70aa1da5";
function Lb({ className: e }) {
  const { table: a } = ge(),
    t = q();
  return (0, ht.jsxs)(Me.Header, {
    className: e,
    children: [
      (0, ht.jsx)(Pf, { classNames: { base: Mb, image: Gb } }),
      o(a.getHeaderGroups(), (e, a) =>
        (0, ht.jsx)(
          Me.Row,
          {
            className: Wb,
            children: o(e.headers, (e, s) => {
              return (0, ht.jsx)(
                Me.Cell,
                {
                  onClick:
                    ((n = e.column.getToggleSortingHandler()),
                    function (e) {
                      (n?.(e),
                        t.play("click", {
                          original: e,
                          target: "team-efficiency:efficiency-table:header:cell",
                        }));
                    }),
                  onMouseEnter: (e) =>
                    t.play("mouse-enter", {
                      target: "team-efficiency:efficiency-table:header:cell",
                      original: e,
                    }),
                  cell: { ...e, rowIndex: a, index: s, tablePart: Je.header },
                  className: $b,
                  children: !e.isPlaceholder && Ge(e.column.columnDef.header, e.getContext()),
                },
                e.id,
              );
              var n;
            }),
          },
          e.id,
        ),
      ),
    ],
  });
}
var Ub = "SelectedRowTail_selectedRowTail_8abda9c8",
  Xb = "SelectedRowTail_selectedRowTail__hasWidth_6cb87e09",
  Fb = "SelectedRowTail_selectedRowVerticalLine_c502cc58",
  Kb = "SelectedRowTail_selectedRowTriangle_6f2b6bb3",
  qb = "SelectedRowTail_rowDivider_8fbc881",
  Qb = "SelectedRowTail_rowDivider__bottom_4111cb99",
  Yb = "SelectedRowTail_rowDividerImage_d11f29d5";
function Zb({ className: e, short: a }) {
  return (0, ht.jsxs)("div", {
    className: F(Ub, !a && Xb, e),
    children: [
      (0, ht.jsx)(Pf, { classNames: { base: qb, image: Yb } }),
      (0, ht.jsx)(Pf, { classNames: { base: F(qb, Qb), image: Yb } }),
      (0, ht.jsx)("div", { className: Fb }),
      (0, ht.jsx)("div", { className: Kb }),
    ],
  });
}
var Jb = "personal",
  eh = "personalSquad",
  ah = "none",
  th = Sa(function ({ row: e, team: a, rowIndex: t, scrollbarVisible: s }) {
    const { model: n, controls: r } = Do(),
      i = q(),
      l = $(
        (t) => {
          (t.stopPropagation(),
            i.play("click", { original: t, target: "team-efficiency:efficiency-table:body:row" }),
            r.teamEfficiency.selectRow({ team: a, username: e.original.account.username }));
        },
        [r.teamEfficiency, e.original.account.username, i, a],
        400,
      ),
      c = n.teamsStatistic.selectedRow.get(),
      d = n.computes.personalInfo(),
      m =
        d.account.username === e.original.account.username
          ? Jb
          : ko(a, d.squadIndex, e.original.squadIndex) === Ro
            ? eh
            : ah,
      u = e.original.account.teamKiller,
      _ = e.original.account.killed,
      f = c?.team === a && c.username === e.original.account.username,
      p = U({
        args: (0, lt.useMemo)(
          () => ({ vehicleCD: e.original.vehicle?.vehicleCD, databaseID: e.original.databaseId }),
          [e.original],
        ),
      });
    return (0, ht.jsxs)(Me.Row, {
      ...(m !== Jb && p),
      onMouseEnter: (e) =>
        i.play("mouse-enter", { target: "team-efficiency:efficiency-table:body:row", original: e }),
      className: F(
        Tb.tableBodyRow,
        f && Tb.tableBodyRow__selected,
        m !== ah && Tb[`tableBodyRow__${m}`],
        u && Tb.tableBodyRow__teamKiller,
        _ && Tb.tableBodyRow__killed,
      ),
      onClick: l,
      children: [
        (0, ht.jsxs)("div", {
          className: Tb.selectedOverlay,
          children: [
            (0, ht.jsx)(Pf, {
              classNames: { base: Tb.selectedOverlayDivider, image: Tb.selectedOverlayImage },
            }),
            (0, ht.jsx)(Pf, {
              classNames: {
                base: F(Tb.selectedOverlayDivider, Tb.selectedOverlayDivider__bottom),
                image: Tb.selectedOverlayImage,
              },
            }),
            (0, ht.jsx)(Zb, {
              short: s && a === Ao,
              className: F(Tb.selectedRowTail, Tb[`selectedRowTail__${a}`]),
            }),
          ],
        }),
        (0, ht.jsx)(Pf, {
          classNames: {
            base: F(Tb.rowDivider, f && Tb.rowDivider__selected),
            image: Tb.rowDividerImage,
          },
        }),
        o(e.getVisibleCells(), (e, a) =>
          (0, ht.jsx)(
            Me.Cell,
            {
              cell: { ...e, rowIndex: t, index: a, tablePart: Je.body },
              children: Ge(e.column.columnDef.cell, e.getContext()),
            },
            e.id,
          ),
        ),
        (0, ht.jsx)("div", { className: Tb.hoverOverlay }),
      ],
    });
  });
function sh({ team: e }) {
  const { table: a } = ge(),
    { api: t } = fe(),
    s = Ia(),
    n = (0, lt.useRef)(null),
    [r, i] = (0, lt.useState)(!1),
    [l, c] = g(() => ({ from: { maskSize: "100% 100%" } }));
  return (
    (0, lt.useEffect)(() => {
      function e() {
        s.run(() => {
          (!(function () {
            const [, e] = t.getBounds();
            i(e > 0);
          })(),
            (function () {
              const [, e] = t.getBounds(),
                a = (t.animationScroll.scrollPosition.get() / e) * 7;
              c.start({ to: { maskSize: `100% ${e > 0 ? 100 + a : 107}%` } });
            })());
        });
      }
      return (
        t.events.on("recalculateContent", e),
        t.events.on("rest", e),
        t.events.on("change", e),
        t.events.on("resizeHandled", e),
        e(),
        () => {
          (t.events.off("recalculateContent", e),
            t.events.off("rest", e),
            t.events.off("change", e),
            t.events.off("resizeHandled", e));
        }
      );
    }, [t, s, c]),
    (0, ht.jsxs)(Me.Body, {
      className: kb.tableBody,
      children: [
        (0, ht.jsx)(f.div, {
          className: kb.mask,
          style: l,
          children: (0, ht.jsx)($e, {
            classNames: { wrapper: kb.scrollWrapper, content: kb.scrollAreaContent },
            children: (0, ht.jsx)("div", {
              ref: n,
              className: kb.rowsWrapper,
              children: o(a.getRowModel().rows, (a, t) =>
                (0, ht.jsx)(th, { row: a, rowIndex: t, team: e, scrollbarVisible: r }, a.id),
              ),
            }),
          }),
        }),
        (0, ht.jsx)(de, { classNames: { base: kb.scrollBar } }),
      ],
    })
  );
}
var nh = x("TeamEfficiencyTable", kb.efficiencyTable, {
    variants: { team: { [Ao]: kb.efficiencyTable__allies, [Co]: kb.efficiencyTable__enemies } },
  }),
  rh = {
    [uo.Squad]: Ip,
    [uo.Rank]: wp,
    [uo.Player]: Ap,
    [uo.Damage]: Sp,
    [uo.Frag]: Rp,
    [uo.Xp]: Pp,
    [uo.Vehicle]: Cp,
    [uo.Medal]: Bp,
    [uo.PrestigePoints]: kp,
  },
  ih = Sa(({ team: e, data: a, className: t }) => {
    const { model: s, controls: n } = Do(),
      r = s.computes.personalInfo(),
      i = s.computes.isRankedBattle(),
      l = s.teamsStatistic.sorting.get(),
      o = (0, lt.useMemo)(
        () => [{ id: rh[l.column], desc: l.sortDirection === _o.Desc }],
        [l.column, l.sortDirection],
      ),
      c = w().breakpoint.name,
      d = (0, lt.useCallback)(
        (e) => {
          const a = (e instanceof Function ? e(o) : e)[0] ?? { id: Cp, desc: !0 };
          n.teamEfficiency.sort({
            column: Object.keys(rh).find((e) => rh[e] === a.id) || uo.Vehicle,
            sortDirection: a.desc ? _o.Desc : _o.Asc,
          });
        },
        [o, n.teamEfficiency],
      ),
      m = (0, lt.useMemo)(
        () => zb({ team: e, personalInfo: r, breakpointName: c, isRankedBattle: i }),
        [e, c, r, i],
      );
    return (
      Xe(qe(c), `Such breakpoint ${c} is not supported`),
      (0, ht.jsx)(da, {
        columns: m,
        data: a,
        enableMultiRowSelection: !1,
        enableSortingRemoval: !1,
        sorting: o,
        onSortingChange: d,
        getRowId: (e) => e.account.username,
        getFilteredRowModel: we(),
        globalFilterFn: (e) => 65281 !== e.original.vehicle?.vehicleCD,
        enableSorting: !0,
        initialState: { globalFilter: !0 },
        children: (0, ht.jsx)(nh, {
          team: e,
          className: t,
          children: (0, ht.jsxs)(
            Me,
            {
              className: kb.table,
              children: [
                (0, ht.jsx)(Lb, { className: kb.header }),
                (0, ht.jsx)(aa, { children: (0, ht.jsx)(sh, { team: e }) }),
              ],
            },
            c,
          ),
        }),
      })
    );
  }),
  lh = {
    base: "TeamEfficiency_adc1788b",
    banInfoContainer: "TeamEfficiency_banInfoContainer_c7e8623e",
    wrapper: "TeamEfficiency_wrapper_a2a49ce",
    table: "TeamEfficiency_table_5763cf17",
    table__hidden: "TeamEfficiency_table__hidden_e8864815",
    details: "TeamEfficiency_details_f087bb8e",
    details__visible: "TeamEfficiency_details__visible_eaf91b76",
    fadeIn: "TeamEfficiency_fadeIn_f795cecf",
    fadeInThreeQuarters: "TeamEfficiency_fadeInThreeQuarters_f795cecf",
    fadeInHalf: "TeamEfficiency_fadeInHalf_f795cecf",
    fadeOut: "TeamEfficiency_fadeOut_f795cecf",
    fadeInWithScale: "TeamEfficiency_fadeInWithScale_f795cecf",
    slideUp: "TeamEfficiency_slideUp_f795cecf",
    scale: "TeamEfficiency_scale_f795cecf",
    raysAppearance: "TeamEfficiency_raysAppearance_f795cecf",
    rotate: "TeamEfficiency_rotate_f795cecf",
    "reverse-rotate": "TeamEfficiency_reverse-rotate_f795cecf",
    glowAppearance: "TeamEfficiency_glowAppearance_f795cecf",
    highlightAppearance: "TeamEfficiency_highlightAppearance_f795cecf",
    blink: "TeamEfficiency_blink_f795cecf",
    slideUpIn: "TeamEfficiency_slideUpIn_f795cecf",
  },
  oh = x("TeamEfficiency", lh.base),
  ch = Sa(function ({ className: e }) {
    const { model: a } = Do(),
      { active: t } = D(),
      s = a.bansModel.get().isEnabled,
      n = a.teamsStatistic.allies.get(),
      r = a.teamsStatistic.enemies.get(),
      i = a.teamsStatistic.selectedRow.get();
    return (0, ht.jsxs)(oh, {
      className: F(lh[`base__${i?.team}`], e),
      children: [
        (0, ht.jsxs)("div", {
          className: lh.wrapper,
          children: [
            (0, ht.jsx)(jp, {
              team: Co,
              className: F(lh.details, i?.team === Co && lh.details__visible),
            }),
            (0, ht.jsx)(ih, {
              data: n,
              team: Ao,
              className: F(lh.table, i?.team === Co && lh.table__hidden),
            }),
            (0, ht.jsx)(jp, {
              team: Ao,
              className: F(lh.details, i?.team === Ao && lh.details__visible),
            }),
            (0, ht.jsx)(ih, {
              data: r,
              team: Co,
              className: F(lh.table, i?.team === Ao && lh.table__hidden),
            }),
          ],
        }),
        s &&
          t === qa.teamsStatistics &&
          (0, ht.jsx)("div", { className: lh.banInfoContainer, children: (0, ht.jsx)(Sf, {}) }),
      ],
    });
  }),
  dh = {
    tab: "App_tab_5d913562",
    vignette: "App_vignette_6896e5b7",
    base: "App_e782cff0",
    navigation: "App_navigation_24ac5b4",
    navigation__disabled: "App_navigation__disabled_f8c46244",
    switcher: "App_switcher_b0c0c74b",
    mainBorderSwitcher: "App_mainBorderSwitcher_edb9d39b",
    content__overview: "App_content__overview_0",
    tab__overview: "App_tab__overview_83066945",
    content__teamScore: "App_content__teamScore_0",
    tab__teamScore: "App_tab__teamScore_83066945",
    content__financialReport: "App_content__financialReport_0",
    tab__financialReport: "App_tab__financialReport_83066945",
    content__missionProgress: "App_content__missionProgress_0",
    tab__missionProgress: "App_tab__missionProgress_83066945",
    progressionNotificationItems: "App_progressionNotificationItems_50f548a8",
    notificationBubble: "App_notificationBubble_e3b77ec5",
    notificationValueContainer: "App_notificationValueContainer_17678555",
    notificationValue: "App_notificationValue_e7f1f67c",
    info: "App_info_ad190031",
    fadeIn: "App_fadeIn_0",
    fadeInThreeQuarters: "App_fadeInThreeQuarters_0",
    fadeInHalf: "App_fadeInHalf_0",
    fadeOut: "App_fadeOut_0",
    fadeInWithScale: "App_fadeInWithScale_0",
    slideUp: "App_slideUp_0",
    scale: "App_scale_0",
    raysAppearance: "App_raysAppearance_0",
    rotate: "App_rotate_0",
    "reverse-rotate": "App_reverse-rotate_0",
    glowAppearance: "App_glowAppearance_0",
    highlightAppearance: "App_highlightAppearance_0",
    blink: "App_blink_0",
    slideUpIn: "App_slideUpIn_0",
  },
  mh = x("PostBattle", dh.base),
  uh = x("PostBattleNavigation", dh.navigation);
function _h() {
  const { active: e } = D();
  return (0, ht.jsxs)("div", {
    className: F(dh.content, dh[`content__${e}`]),
    children: [
      (0, ht.jsx)(nf, { className: F(dh.tab, dh.tab__overview) }),
      (0, ht.jsx)(ch, { className: F(dh.tab, dh.tab__teamScore) }),
      (0, ht.jsx)(Fo, { className: F(dh.tab, dh.tab__missionProgress) }),
      (0, ht.jsx)(El, { className: F(dh.tab, dh.tab__financialReport) }),
    ],
  });
}
var fh = Sa(function () {
    const e = d.resolve("strings"),
      a = q(),
      t = _e(),
      {
        battleInfoRef: s,
        navigationRef: n,
        completedSteps: r,
        step: i,
        readyForNotifications: l,
      } = qt(),
      o = Pt(),
      [c] = g(() => ({ from: { opacity: 0, y: "-10rem" }, ref: n })),
      [m] = g(() => ({ from: { opacity: 0 }, ref: s })),
      { model: u, controls: _ } = Do(),
      p = u.computes.personalInfo(),
      b = u.battleInfo.get(),
      { active: h } = D();
    return (
      na(v.ESCAPE, _.close),
      he(() => {
        function e(e) {
          e.altKey || e.shiftKey || e.ctrlKey || ie.tooltip.hideAll();
        }
        return (
          document.addEventListener("keydown", e),
          () => {
            document.removeEventListener("keydown", e);
          }
        );
      }),
      (0, lt.useEffect)(() => {
        h !== qa.progression && l && !1 === o.state.read
          ? o.controls.start()
          : h !== qa.progression
            ? o.state.read && h !== qa.progression && o.controls.wait()
            : o.controls.read();
      }, [o.state.read, o.controls, h, l]),
      (0, lt.useEffect)(() => {
        i === Xt.fourth && a.play("exitResult", { target: "post-battle" });
      }, [i, a]),
      (0, ht.jsxs)(mh, {
        className: F(dh.base, dh[`base__${h}`]),
        style: { width: `${t}rem` },
        children: [
          h !== qa.overview && (0, ht.jsx)("div", { className: dh.vignette }),
          (0, ht.jsx)(_h, {}),
          (0, ht.jsx)(f.div, {
            style: c,
            children: (0, ht.jsx)(uh, {
              className: !1 === r.has(Xt.navigation) && dh.navigation__disabled,
              children: (0, ht.jsxs)(Ee.Switcher, {
                className: dh.switcher,
                classNames: { mainBorder: dh.mainBorderSwitcher },
                children: [
                  (0, ht.jsx)(Ee.Tab, {
                    tabId: qa.overview,
                    children: Y.toUpperCase(
                      e.readOrEmpty("battle_results.battleResult.navigation.battleResults"),
                    ),
                  }),
                  (0, ht.jsx)(Ee.Tab, {
                    tabId: qa.teamsStatistics,
                    children: Y.toUpperCase(
                      e.readOrEmpty("battle_results.battleResult.navigation.teamEfficiency"),
                    ),
                  }),
                  (0, ht.jsxs)(Ee.Tab, {
                    tabId: qa.progression,
                    children: [
                      Y.toUpperCase(
                        e.readOrEmpty("battle_results.battleResult.navigation.missionsProgress"),
                      ),
                      (0, ht.jsx)(Ut.Bubble, { className: dh.notificationBubble }),
                      (0, ht.jsx)(Ut.Items, { className: dh.progressionNotificationItems }),
                    ],
                  }),
                  (0, ht.jsx)(Ee.Tab, {
                    tabId: qa.financialReport,
                    children: Y.toUpperCase(
                      e.readOrEmpty("battle_results.battleResult.navigation.financialReport"),
                    ),
                  }),
                ],
              }),
            }),
          }),
          b &&
            (0, ht.jsx)(f.div, {
              className: dh.info,
              style: m,
              children: (0, ht.jsxs)(Nt, {
                children: [
                  (0, ht.jsx)(es, {
                    arenaName: b.arenaName,
                    arenaType: b.arenaType,
                    finishReasonKey: b.finishReasonKey,
                    status: b.status,
                    modeName: b.modeName,
                  }),
                  (0, ht.jsx)(Nt.StartTime, { startTime: b.startTime }),
                  (0, ht.jsx)(Nt.Player, {
                    vehicleName: p.vehicle.name,
                    vehicleLevel: p.vehicle.tier,
                    vehicleType: p.vehicle.type,
                    userName: p.account.username,
                    clan: p.account.clanAbbreviation,
                    teamKiller: p.account.teamKiller,
                  }),
                  (0, ht.jsx)(Nt.PlayerStatus, {
                    className: dh.group,
                    killer: p.killer,
                    deathReasonKey: p.userStatus.deathReason,
                    abandonBattle: p.userStatus.abandonBattle,
                  }),
                  (0, ht.jsx)(Nt.CommendationScore, {
                    commendationsReceived: b.commendationsReceived,
                  }),
                ],
              }),
            }),
        ],
      })
    );
  }),
  ph = Sa(function () {
    const e = Q(),
      { model: a } = Do(),
      t = a.computes.hasProgressAnimation(),
      { size: s } = k(
        { size: I.small },
        { large: { size: I.medium }, extraLarge: { size: I.large } },
      );
    return (0, ht.jsx)(Ee, {
      theme: "primary",
      size: s,
      active: Fa(e.location),
      onActiveChange: (a) => {
        a in Xa ? e.push(Xa[a]) : console.error(`Invalid tab ID: ${a}`);
      },
      children: (0, ht.jsx)(Qt, {
        hasProgressAnimation: t,
        children: (0, ht.jsx)(Ut.Provider, {
          items: a.notificationList.get(),
          children: (0, ht.jsx)(fh, {}),
        }),
      }),
    });
  }),
  bh = Oe({
    click: {
      "expandable-overlay": "yes",
      "expandable-overlay:hint-key": "yes",
      "managable-bonus:apply-button": "yes",
      "managable-bonus:premium-info-button": "yes",
      "overview:total-personal-efficiency": "yes",
      "team-efficiency:efficiency-table:header:cell": "tabs",
    },
    openOverlay: {
      "expandable-overlay": "gui_pbs_overlay_open",
      "expandable-overlay:hint-key": "gui_pbs_overlay_open",
      "overview:total-personal-efficiency": "gui_pbs_overlay_open",
    },
    closeOverlay: {
      "expandable-overlay": "gui_pbs_overlay_close",
      "expandable-overlay:hint-key": "gui_pbs_overlay_close",
    },
    "mouse-enter": {
      "achievements:achievement": "highlightx",
      "team-efficiency:efficiency-details:achievement": "highlightx",
    },
    achievementAppeared: { overview: "gui_pbs_reward_item" },
    showBattleResult: { "animation-context": "gui_pbs_result_ribbon" },
    startRolling: { "overview:currencies": "gui_pbs_stats_start" },
    stopRolling: { "overview:currencies": "gui_pbs_stats_stop" },
    exitResult: { "post-battle": "ue_06_result_exit" },
    notificationBubbleAppeared: { "mission-progress:bubble": "gui_pbs_notification_bubble" },
  }),
  hh = new ea()
    .add(Eo)
    .addWithProps(ye, { soundsOverrides: bh })
    .addWithProps(fa, { context: "model.router" })
    .addWithProps(Ya, { options: { context: "model.scheduleInfo" } });
(ue(), Ie(hh.render((0, ht.jsx)(ph, {})), { fullScreen: !0 }));
