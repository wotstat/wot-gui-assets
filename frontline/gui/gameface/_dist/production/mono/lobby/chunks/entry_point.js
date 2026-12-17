import { r as e } from "./rolldown-runtime.js";
import {
  Ci as t,
  Er as o,
  Ga as s,
  H as n,
  Qn as r,
  R as a,
  V as i,
  _o as c,
  bi as l,
  bo as d,
  do as u,
  mo as m,
  oa as p,
  po as g,
  ur as b,
  vo as h,
  xi as f,
  yo as x,
} from "./lib.js";
import { n as y, s as v, t as _ } from "./vendor.js";
var w = e(g()),
  N = (function (e) {
    return ((e.Common = "common"), (e.Rare = "rare"), (e.Epic = "epic"), e);
  })({});
var I = class extends m {
    root;
    prefix;
    constructor(e, t) {
      (super(), (this.root = e), (this.prefix = t));
    }
    readOr(e, t, o = "silent") {
      const s = x(this.prefix, e),
        n = (function (e, t) {
          const o = t.split(".");
          if (window.R && window.R.sounds) {
            const t = o[o.length - 1];
            if (!t) return;
            const s = o.slice(0, -1).reduce((e, t) => {
              if ("object" == typeof e?.[t]) return e[t];
            }, e);
            if (!s) return;
            return "function" == typeof s[t] ? s[t]() : void 0;
          }
          throw new Error("R class with images field is not defined");
        })(this.root, s);
      return void 0 === n ? ("silent" !== o && h(`Resource not found: ${s}`, o), t()) : n;
    }
    readOrEmpty(e, t = "warn") {
      return this.readOr(e, () => "", t);
    }
  },
  E = "lootbox_images",
  O = "lootbox_sounds";
(d.register(E, _(() => new c(window.R.images)).singleton()),
  d.register(O, _(() => new I(window.R.sounds)).singleton()));
var j = d.resolve(E),
  $ = d.resolve("videos"),
  P = d.resolve(O),
  C = d.resolve("strings"),
  M = (e, t) => {
    switch (e) {
      case R.images:
        return j.readOrEmpty(t, "silent");
      case R.videos:
        return $.readOrEmpty(t, "silent");
      case R.sounds:
        return P.readOrEmpty(t, "silent");
      case R.strings:
        return C.readOrEmpty(t, "silent");
      default:
        return "";
    }
  },
  T = (function (e) {
    return (
      (e.EntryPoint = "ENTRY_POINT"),
      (e.InfoPage = "INFO_PAGE"),
      (e.Rewards = "REWARDS"),
      (e.HomeView = "HOME_VIEW"),
      e
    );
  })({}),
  k = (function (e) {
    return (
      (e.Videos = "videos"),
      (e.Images = "images"),
      (e.Texts = "texts"),
      (e.Sounds = "sounds"),
      (e.DynamicVideos = "dynamicVideos"),
      (e.DynamicImages = "dynamicImages"),
      (e.DynamicTexts = "dynamicTexts"),
      e
    );
  })({}),
  A =
    (N.Rare,
    N.Epic,
    {
      ENTRY_POINT: {
        icon: { emptyIconBrightness: 0.4, boxesIconBrightness: 0.4 },
        shine: { opacity: { initial: 1, hover: 1 } },
      },
      HOME_VIEW: {
        hasIdle: !0,
        vignette: {
          isEnabled: !0,
          opacity: 0.4,
          backgroundImage:
            "linear-gradient(0deg, #000 0%, transparent 20%, transparent 80%, #000 100%), linear-gradient(90deg, rgba(0, 0, 0, 0.5) 0%, transparent 30%, transparent 100%)",
        },
        hoverZone: {
          width: "38%",
          height: "39%",
          horizontalOffset: "30.8%",
          verticalOffset: "39%",
        },
        backgroundColor: "#111",
      },
      COMMON: {
        guaranteed: {
          accent: 5,
          visibleAt: 10,
          highlight: { color: "rgba(255, 228, 192, 1)", shadow: "rgba(255, 228, 192, 0.4)" },
        },
        hasPanelShadow: !1,
      },
    }),
  B = {
    DEFAULT_CONFIG: A,
    anniversaryCN: {
      ENTRY_POINT: { icon: { emptyIconBrightness: 0.2 } },
      HOME_VIEW: { hasIdle: !1 },
      COMMON: { guaranteed: { visibleAt: 5 } },
    },
    newYearPremium: {
      ENTRY_POINT: {
        icon: { emptyIconBrightness: 0.3, boxesIconBrightness: 0.3 },
        shine: { opacity: { initial: 0.4, hover: 0.8 } },
      },
      HOME_VIEW: { vignette: { isEnabled: !0, opacity: 0.8 } },
      COMMON: {
        guaranteed: {
          accent: 5,
          visibleAt: 0,
          highlight: { color: "rgba(164, 236, 241, 1)", shadow: "rgba(164, 236, 241, 0.4)" },
        },
        hasPanelShadow: !0,
      },
    },
  },
  S = (e, t) => {
    const o = (e, t) => {
      const s = { ...e };
      for (const n in s)
        t &&
          n in t &&
          ("object" == typeof s[n] ? (s[n] = o(s[n], t[n] ?? s[n])) : (s[n] = t[n] ?? s[n]));
      return s;
    };
    return o(e, t);
  };
function V(e, t) {
  const o = B[a(e)],
    s = o?.COMMON ? S(A.COMMON, o.COMMON) : A.COMMON;
  if (!t) return s;
  const n = o ? S(A[t], o[t]) : A[t],
    r = Object.keys(n).filter((e) => e in s);
  if (r.length > 0)
    throw new Error(
      `[getConfig] Name conflict in "${e}.${String(t)}": keys [${r.join(", ")}] exist in both componentConfig and commonConfig.`,
    );
  return { ...n, ...s };
}
var G = (e, t) => {
    let o = e;
    const s = t.split(".");
    for (const n of s) {
      if (!o) break;
      const e = o.$dyn(n);
      (e && "object" != typeof e) || (o = e);
    }
    return o;
  },
  L = ({ type: e, filePath: t, eventName: o }, s = !1) => {
    const {
      parent: n,
      path: r,
      defaultPath: a,
    } = ((e, t, o) => {
      const s = "gui.maps.icons.lootBoxSystem.customizable",
        n = "lootbox.customizable";
      switch (e) {
        case k.Images:
        case k.DynamicImages:
          return { parent: R.images, path: `${s}.${o}.${t}`, defaultPath: `${s}.default.${t}` };
        case k.Videos:
        case k.DynamicVideos:
          return { parent: R.videos, path: `${n}.${o}.${t}`, defaultPath: `${n}.default.${t}` };
        case k.Texts:
        case k.DynamicTexts:
          return {
            parent: R.strings,
            path: `lootbox_${o}.${t}`,
            defaultPath: `lootbox_system.${t}`,
          };
        case k.Sounds:
          return { parent: R.sounds, path: `${t}_${o}`, defaultPath: `${t}` };
        default:
          return (
            console.error(`Unreachable code: unknown ResourceType ${e}`),
            { parent: "", path: "", defaultPath: "" }
          );
      }
    })(e, t, o);
    return n
      ? { eventResource: s ? G(n, r) : M(n, r), defaultResource: s ? G(n, a) : M(n, a) }
      : null;
  },
  D = ({ type: e, filePath: t, eventName: o }) => {
    const s = L({ type: e, filePath: t, eventName: o });
    if (!s || (!s.eventResource && !s.defaultResource))
      return (console.info(`Unreachable code: unknown resource (${e} ${o} ${t})`), "");
    const { eventResource: n, defaultResource: r } = s;
    return n || r;
  },
  H = (e, t) =>
    Object.keys(e).reduce((o, s) => {
      const n = e[s];
      return n
        ? ((o[s] = ((e, t, o) =>
            Object.keys(e).reduce((s, n) => {
              const r = e[n];
              return (void 0 !== r && (s[n] = D({ type: t, filePath: r, eventName: o })), s);
            }, {}))(n, s, t)),
          o)
        : o;
    }, {}),
  z = {
    images: {
      iconEmpty: "entry_point.lootboxEmpty",
      iconGold: "entry_point.lootboxGold",
      shine: "entry_point.glow",
    },
    videos: { glow: "entryPoint.glow" },
    texts: {
      boxes: "entryPoint.boxes",
      maxBoxesCount: "entryPoint.maxBoxesCount",
      boxesCount: "entryPoint.count",
    },
    sounds: { entryHover: "gui_lb_icon_hover" },
  },
  W = (function (e) {
    return ((e.Boxes = "boxes"), (e.Empty = "empty"), e);
  })({}),
  [Y, F] = b()(
    ({ observableModel: e }) => {
      const t = e.object().get().eventName,
        o = { root: e.object(), style: p.box(V(t, T.EntryPoint)), resources: p.box(H(z, t)) },
        s = y(() => {
          const { boxesCount: e } = o.root.get();
          return e ? "boxes" : "empty";
        });
      return { ...o, computes: { getState: s } };
    },
    ({ externalModel: e }) => ({ showLanding: e.createCallbackNoArgs("onEntryClick") }),
  ),
  U = (e) => !!e && !e.includes("customizable/default"),
  Q = (e, t) => {
    return ((o = e), U((s = t)) ? s : U(o) ? o : s || o);
    var o, s;
  },
  Z = "video",
  q = "Glow_2571a3a9",
  J = "Glow_base__hover_bba0fce1",
  K = "Glow_video_2d774833",
  X = "Glow_img_90334d0",
  ee = f(),
  te = v(function ({ hover: e = !1, className: t }) {
    const { model: o } = F(),
      { images: s, videos: n } = o.resources.get(),
      r = o.style.get(),
      a = ((e, t) => {
        const o = Q(e, t);
        return { src: o, type: o.split(":")[0] };
      })(s.shine, n.glow);
    return (0, ee.jsx)("div", {
      className: u(q, e && J, t),
      style: {
        "--opacity-initial": r.shine.opacity.initial,
        "--opacity-hover": r.shine.opacity.hover,
      },
      children:
        a.type === Z
          ? (0, ee.jsx)(i, { loop: !0, autoplay: !0, className: K, src: a.src })
          : (0, ee.jsx)("div", { className: X, style: { backgroundImage: `url(${a.src})` } }),
    });
  }),
  oe = "Icon_4b931f4c";
function se({ image: e, brightness: t, disabled: o, className: s, ...n }) {
  return (0, ee.jsx)("div", {
    ...n,
    className: u(oe, s),
    style: {
      backgroundImage: `url(${e})`,
      filter: o ? "brightness(.8) saturate(.5)" : `brightness(${t})`,
    },
  });
}
var ne = "Counter_e7ec423c";
function re({ count: e, text: t, maxText: o, className: s }) {
  return (0, ee.jsx)("div", {
    className: u(ne, s),
    children: e < 1e3 ? (0, ee.jsx)(r, { text: t, params: { count: e }, upgradeLegacy: !0 }) : o,
  });
}
var ae = {
    "media-wrapper": "Info_media-wrapper_3f9bb731",
    root: "Info_root_3f9bb731",
    base: "Info_7c1194ee",
    additional: "Info_additional_da3079c4",
    additional__center: "Info_additional__center_5fc14bcf",
    counter: "Info_counter_fab656f1",
    text: "Info_text_2141a424",
    timerLabel: "Info_timerLabel_7982abd0",
  },
  ie = v(function ({ className: e }) {
    const { model: o } = F(),
      { breakpoint: s } = l(),
      { texts: r } = o.resources.get(),
      { boxesCount: a, eventExpireTime: i } = o.root.get(),
      c = o.computes.getState(),
      d = s.weight > t.small.weight ? n.size.x32x32 : n.size.x24x24,
      m = 259200 >= i,
      p = m || c === W.Empty;
    return (0, ee.jsxs)("div", {
      className: u(ae.base, e),
      children: [
        p &&
          (0, ee.jsx)("div", {
            className: u(ae.additional, c !== W.Boxes && ae.additional__center),
            children: m
              ? (0, ee.jsx)(n, {
                  className: ae.timer,
                  classNames: { label: ae.timerLabel },
                  start: i,
                  size: d,
                })
              : (0, ee.jsx)("div", { className: ae.text, children: r.boxes }),
          }),
        c === W.Boxes &&
          (0, ee.jsx)(re, {
            className: ae.counter,
            maxText: r.maxBoxesCount,
            count: a,
            text: r.boxesCount,
          }),
      ],
    });
  }),
  ce = "App_bdab25ef",
  le = "App_content_3d13e94c",
  de = "App_base__disabled_0",
  ue = "App_glow_29445b0",
  me = "App_wrapper_4cc053c3",
  pe = "App_info_be3fbaea",
  ge = "App_icon_879c8615";
var be = v(function () {
  const e = d.resolve("sounds"),
    t = d.resolve("aliases"),
    n = d.resolve("views"),
    r = o({
      resId: t.read((e) => e.hangar.shared.LootboxEntryPoint("resId")),
      contentId: n.read((e) => e.mono.lootbox.tooltips.entry_point("resId")),
    }),
    [a, i] = (0, w.useState)(!1),
    { model: c, controls: l } = F(),
    { isEnabled: m } = c.root.get(),
    p = c.computes.getState(),
    { images: g, videos: b, sounds: h } = c.resources.get(),
    f = c.style.get(),
    x = a ? 1 + f.icon[`${p}IconBrightness`] : 1,
    y = p === W.Empty ? g.iconEmpty : g.iconGold;
  return (0, ee.jsx)("div", {
    className: u(ce, !m && de),
    children: (0, ee.jsx)("div", {
      className: le,
      ...r,
      children: (0, ee.jsxs)("div", {
        className: me,
        onClick: function () {
          (e.play("yes1"), l.showLanding());
        },
        onMouseEnter: function () {
          (s.sound(h.entryHover), i(!0));
        },
        onMouseLeave: () => i(!1),
        children: [
          (0, ee.jsx)(ie, { className: pe }),
          p === W.Boxes && m && (0, ee.jsx)(te, { className: ue, hover: a }),
          (0, ee.jsx)(se, { disabled: !m, image: y, brightness: x, className: ge }),
        ],
      }),
    }),
  });
});
function he() {
  const e = d.resolve("aliases").read((e) => e.hangar.shared.LootboxEntryPoint("resId"));
  return (0, ee.jsx)(Y, {
    options: (0, w.useMemo)(() => ({ rootId: e }), [e]),
    children: (0, ee.jsx)(be, {}),
  });
}
export { he as default };
