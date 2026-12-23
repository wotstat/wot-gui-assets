import { r as e } from "../chunks/rolldown-runtime.js";
import {
  A as s,
  B as t,
  M as a,
  N as r,
  O as o,
  P as n,
  Q as c,
  R as i,
  S as l,
  V as u,
  Y as d,
  a as _,
  c as m,
  ct as p,
  d as b,
  f,
  ft as g,
  ht as x,
  i as v,
  it as h,
  k as C,
  l as N,
  m as j,
  o as S,
  ot as w,
  p as I,
  pt as E,
  r as y,
  s as T,
  tt as A,
  u as k,
  ut as P,
  w as V,
  y as L,
} from "../chunks/lib.js";
import "../chunks/_wg-global-styles.js";
import {
  a as D,
  c as M,
  d as H,
  f as W,
  i as U,
  l as B,
  o as $,
  s as O,
  u as F,
} from "../chunks/sounds.js";
import { r as z } from "../chunks/vendor.js";
/* empty css               */ import { t as q } from "../chunks/vehicle_count.js";
import { n as K, t as G } from "../chunks/footer.js";
import { t as Y } from "../chunks/utils.js";
var X = e(g(), 1),
  Q = (function (e) {
    return ((e.Active = "active"), (e.NoProgress = "noProgress"), (e.NoVehicles = "noVehicles"), e);
  })({}),
  [J, Z] = a()(
    ({ observableModel: e }) => ({
      root: e.object(),
      resourcesTabs: e.array("resourcesTabs"),
      vehicleInfo: e.object("vehicleInfo"),
      vehicleCounter: e.object("vehicleCounter"),
    }),
    ({ externalModel: e }) => ({
      close: e.createCallbackNoArgs("close"),
      showHangar: e.createCallbackNoArgs("showHangar"),
      loadResources: e.createCallback((e) => e, "loadResources"),
    }),
  ),
  ee = ["gold", "crystal", "credits", "freeXP"],
  se = (e) => {
    const s = {};
    let t = [];
    return (
      e.map(({ value: e }) => {
        (e.resources.map(({ value: e }) => {
          t.push(e.type);
        }),
          (s[e.type] = t),
          (t = []));
      }),
      s
    );
  },
  te = (e, s) => {
    const t = {};
    let a = 0;
    for (const [r, o] of Object.entries(e)) {
      for (const [e, t] of Object.entries(s)) o.includes(e.toString()) && (a += t.value / t.rate);
      ((t[r] = a), (a = 0));
    }
    return t;
  };
function ae(e) {
  return E.formatNumber("gold", e);
}
var re = d(),
  oe = (0, X.createContext)({}),
  ne = z(function ({ children: e }) {
    const [s, t] = (0, X.useState)({}),
      [a, r] = (0, X.useState)({}),
      [o, n] = (0, X.useState)({}),
      [c, i] = (0, X.useState)(0),
      [l, u] = (0, X.useState)(),
      [d, _] = (0, X.useState)(!1),
      [m, p] = (0, X.useState)(!1),
      { model: b, controls: f } = Z(),
      g = ((x = te(se(b.resourcesTabs.get()), s)), Object.values(x).reduce((e, s) => e + s, 0));
    var x;
    const v = (0, X.useCallback)(() => {
      const e = ((e) => {
        const s = {};
        for (const [t, a] of Object.entries(e)) a.value > 0 && (s[t] = a.value);
        return s;
      })(s);
      (f.loadResources(e), r(e));
    }, [f, s]);
    return (0, re.jsx)(oe.Provider, {
      value: {
        progression: c,
        setProgression: i,
        prevProgression: l,
        setPrevProgression: u,
        delta: g,
        resources: s,
        setResources: t,
        resourcesAnimated: a,
        setResourcesAnimated: r,
        isAnimationEnabled: d,
        setIsAnimationEnabled: _,
        isCardAnimationEnabled: m,
        setIsCardAnimationEnabled: p,
        tabsAnimated: o,
        setTabsAnimated: n,
        loadResources: v,
      },
      children: e,
    });
  }),
  ce = {
    base: "NumericControl_8b195b73",
    base__up: "NumericControl_base__up_50dca44e",
    base__down: "NumericControl_base__down_45f28a03",
    base__disabled: "NumericControl_base__disabled_ec26e91e",
    arrow: "NumericControl_arrow_4ae15c4d",
  };
function ie({ className: e, enabled: s, direction: t, onChange: a, onClick: r }) {
  const o = (0, X.useRef)(null),
    n = () => {
      null !== o.current && (clearTimeout(o.current), (o.current = null));
    };
  return (0, re.jsx)("button", {
    type: "button",
    className: P(ce.base, ce[`base__${t}`], !s && ce.base__disabled, e),
    onMouseDown: (e) => {
      (e.stopPropagation(),
        s &&
          (a(),
          (o.current = setTimeout(function e() {
            (a(), (o.current = setTimeout(e, 50)));
          }, 300))));
    },
    onClick: (e) => {
      (e.stopPropagation(), e.preventDefault(), r?.());
    },
    onMouseUp: n,
    onMouseLeave: n,
    onMouseEnter: () => {
      s && w.sound("highlight");
    },
    children: (0, re.jsx)("span", { className: ce.arrow }),
  });
}
var le = "NumericStepper_decoration_430dcd23",
  ue = "NumericStepper_decoration__focused_881e8c85",
  de = "NumericStepper_decoration__notEmpty_1a5818dd",
  _e = "NumericStepper_decoration__disabled_bd5f8631",
  me = "NumericStepper_field_1f69b03a",
  pe = "NumericStepper_field__notEmpty_8dbebc59",
  be = "NumericStepper_field__focused_56f5ba82",
  fe = "NumericStepper_control_a4673ab5",
  ge = "NumericStepper_control__up_5cd004d3",
  xe = "NumericStepper_control__down_59a15715";
function ve(e) {
  return parseInt(String(e).replace(/\D/g, ""), 10);
}
function he({
  currentValue: e,
  step: s,
  addResources: a,
  minimum: r,
  maximum: o,
  canIncrease: c,
  canDecrease: i,
  onChangeValue: l,
  onInputMouseDown: d,
  onInputMouseUp: _,
}) {
  const { focused: m, setFocused: p, inputRef: b, disabled: f, value: g, focus: x } = T(),
    v = u(e),
    R = (0, X.useRef)(g),
    C = (0, X.useRef)(!1);
  ((0, X.useEffect)(() => {
    R.current = g;
  }, [g]),
    (0, X.useEffect)(() => {
      const e = b.current;
      if (!e) return;
      const s = ae(ve(g)).length,
        t = e?.selectionStart ?? 0,
        a = e?.selectionEnd ?? 0;
      0 !== t || a !== s ? e.setSelectionRange(t === a ? s : t, s) : e.setSelectionRange(s, s);
    }, [b, g]),
    (0, X.useEffect)(() => {
      const e = (e) => {
        const s = b.current;
        if (!s || !m) return;
        const t = e.target;
        t === s || s.contains(t) || (p(!1), (C.current = !1));
      };
      return (
        document.addEventListener("mousedown", e),
        () => document.removeEventListener("mousedown", e)
      );
    }, [m, b, p]),
    (0, X.useEffect)(() => {
      const e = b.current;
      C.current && e && document.activeElement !== e && x();
    }, [b, x]));
  const N = (0, X.useCallback)(() => {
      f || (p(!1), (C.current = !1));
    }, [p, f]),
    j = (0, X.useCallback)(() => {
      f || (p(!0), (C.current = !0));
    }, [p, f]),
    I = t((e) =>
      h(
        r,
        o,
        (function (e, s) {
          return s > 0 && e > 0 ? Math.round(e / s) * s : e;
        })(e, s),
      ),
    ),
    E = t(() => {
      const e = I(ve(R.current) + s);
      (a(e), l(ae(e)), w.sound(F));
    }),
    y = t(() => {
      const e = I(ve(R.current) - s);
      (a(e), l(ae(e)), w.sound(O));
    }),
    k = (e, s) => {
      (b.current && b.current.setSelectionRange(e, s),
        setTimeout(() => {
          b.current && b.current.setSelectionRange(e, s);
        }));
    },
    V = (e) => {
      const { selectionStart: s, selectionEnd: t, value: a } = e.target;
      if (null === s || null === t || s !== t) return;
      const r = e.code === A.BACKSPACE,
        o = e.code === A.DELETE,
        n = /\D/,
        c = a.length,
        i = r && s ? s - 1 : s;
      let l = i;
      const u = n.test(a[i] ?? "");
      if (o && u) for (; n.test(a[l] ?? "") && l < c;) l++;
      if (r && u) for (; n.test(a[l] ?? "") && l > 0;) l--;
      if (l !== i || (r && u)) return (e.preventDefault(), (l = l < 0 ? 0 : l), void k(l, l));
      ((r && 1 === s && 1 === c) || o) && (e.preventDefault(), D(e.code));
    },
    L = n(),
    D = (e = "") => {
      const s = e === A.BACKSPACE,
        t = e === A.DELETE,
        r = b.current?.selectionStart || 0,
        o = b.current?.selectionEnd || 0;
      let n = b.current?.value || "";
      const c = Math.max(r, o);
      (t && (n = n.substring(0, c) + n.substring(c + 1, n.length)),
        s && 1 === r && 1 === n.length && (n = "0"));
      const i = Number(n.trim().replace(/\D/g, "")),
        u = Number.isSafeInteger(i) ? i : Number.MAX_SAFE_INTEGER,
        d = ae(u);
      R.current = d;
      let _ = 0;
      for (let a = 0; a < c; a++) {
        const e = n[a] || "",
          s = d[_] || "";
        if (e.match(/\d/g) || e === s) {
          for (; e !== d[_] && _ < d.length;) _++;
          _++;
        }
      }
      ("" === n && (_ = 1),
        b.current && b.current.setSelectionRange(0, 0),
        k(_, _),
        l(d),
        L.run(() => {
          const e = I(u),
            s = e - (v ?? 0);
          (s > 0 ? w.sound(F) : s < 0 && w.sound(O), m && (a(e), l(ae(e))), L.clear());
        }, 800));
    };
  return (0, re.jsxs)(S.Decoration, {
    className: P(le, m && ue, f && _e, e > 0 && de),
    children: [
      (0, re.jsx)(S.Field, {
        className: P(me, m && be, e > 0 && pe),
        onChange: () => {
          f || D();
        },
        onWheel: (e) => {
          !f &&
            m &&
            (e.preventDefault(),
            e.stopPropagation(),
            e.deltaY < 0 && i && y(),
            e.deltaY > 0 && c && E());
        },
        onKeyDown: (e) => {
          if (m)
            switch (e.code) {
              case A.ARROW_UP:
              case A.NUMPAD_ADD:
              case "Equals":
                (e.preventDefault(), c && E());
                break;
              case A.ARROW_DOWN:
              case A.MINUS:
              case A.NUMPAD_SUBTRACT:
                (e.preventDefault(), i && y());
                break;
              case A.PAGE_DOWN:
              case A.HOME:
                (e.preventDefault(), a(r), l(ae(r)));
                break;
              case A.PAGE_UP:
              case A.END:
                (e.preventDefault(), a(o), l(ae(o)));
                break;
              case A.BACKSPACE:
              case A.DELETE:
                V(e);
            }
        },
        onMouseUp: _,
        onMouseDown: d,
        onFocus: j,
        onBlur: N,
      }),
      (0, re.jsx)(ie, {
        className: P(fe, ge),
        direction: "up",
        enabled: c,
        onChange: E,
        onClick: j,
      }),
      (0, re.jsx)(ie, {
        className: P(fe, xe),
        direction: "down",
        enabled: i,
        onChange: y,
        onClick: j,
      }),
    ],
  });
}
var Re = "ResourceStepper_7487cb5a",
  Ce = ({
    limit: e,
    rate: s,
    currentValue: t,
    className: a,
    type: r,
    disabled: o,
    onInputMouseDown: n,
    onInputMouseUp: c,
  }) => {
    const { setResources: i } = (0, X.useContext)(oe),
      [l, u] = (0, X.useState)(ae(t)),
      d = (0, X.useCallback)(
        (e) => {
          const t = { value: e, rate: s };
          i((e) => ({ ...e, [r]: t }));
        },
        [i, s, r],
      );
    (0, X.useEffect)(() => {
      u(ae(t));
    }, [t]);
    return (0, re.jsx)("div", {
      className: P(Re, a),
      children: (0, re.jsx)(S.Provider, {
        value: l,
        type: S.types.text,
        disabled: o,
        children: (0, re.jsx)(he, {
          step: s,
          minimum: 0,
          maximum: e,
          canIncrease: !o && t < e,
          canDecrease: !o && t > 0,
          addResources: d,
          currentValue: t,
          onChangeValue: (e) => {
            u(e);
          },
          onInputMouseDown: n,
          onInputMouseUp: c,
        }),
      }),
    });
  },
  Ne = {
    text: "Rate_text_a2e91ef6",
    text__gold: "Rate_text__gold_99844245",
    text__credits: "Rate_text__credits_5f95f14c",
    text__bonds: "Rate_text__bonds_d271d8bf",
    text__min: "Rate_text__min_d4c3fe31",
    icon: "Rate_icon_c0fece1a",
    icon__intelligence: "Rate_icon__intelligence_92d7abca",
    icon__currency: "Rate_icon__currency_e39c71be",
  },
  je = function ({ type: e, rate: s }) {
    const t = x.resolve("intl");
    return (0, re.jsx)(L, {
      className: P(Ne.text, Ne[`text__${e}`]),
      text: R.strings.resource_well.resourcesLoadingView.resourceRate.text(),
      params: {
        icon: (0, re.jsx)("span", {
          className: P(
            Ne.icon,
            "intelligence" === e ? Ne.icon__intelligence : ee.includes(e) && Ne.icon__currency,
          ),
          style: Y(e),
        }),
        minValue: (0, re.jsx)(L, {
          className: P(Ne.text, Ne.text__min),
          text: R.strings.resource_well.commonTexts.percent(),
          params: { percent: (1).toString() },
          upgradeLegacy: !0,
        }),
        equals: (0, re.jsx)("span", { children: "=" }),
        rate: t.formatNumber("integral", s),
      },
      upgradeLegacy: !0,
    });
  },
  Se = "Storage_icon_ee526815",
  we = "Storage_icon__reverse_e8e0a133",
  Ie = "Storage_value_f68f8626",
  Ee = "Storage_value__zero_c2260cb9";
function ye({ itemsInStorage: e, valueFirst: s }) {
  return (0, re.jsx)(y, {
    type: _.depot,
    reverse: s,
    size: v.extraSmall,
    enough: e > 0,
    classNames: { base: P(Ie, 0 === e && Ee), icon: P(Se, s && we) },
    children: e,
  });
}
var Te = {
    base: "ResourcesCard_3fbe6840",
    imageWrapper: "ResourcesCard_imageWrapper_4361447a",
    imageWrapper__disabled: "ResourcesCard_imageWrapper__disabled_3a26ca19",
    storage: "ResourcesCard_storage_b66b29fe",
    image: "ResourcesCard_image_f3f1affe",
    image__disabled: "ResourcesCard_image__disabled_8b1dc9a8",
    base__selected: "ResourcesCard_base__selected_96c8a160",
    name: "ResourcesCard_name_7341031a",
    rate: "ResourcesCard_rate_7d72cca6",
    base__hasVehicle: "ResourcesCard_base__hasVehicle_96c8a160",
    icon: "ResourcesCard_icon_44c44023",
    icon__limit: "ResourcesCard_icon__limit_5f7c7d38",
    icon__max: "ResourcesCard_icon__max_20c8c1e",
    icon__loaded: "ResourcesCard_icon__loaded_47403a5b",
    limitText: "ResourcesCard_limitText_b3e4561",
    limitText__show: "ResourcesCard_limitText__show_96c8a160",
    limitText__max: "ResourcesCard_limitText__max_88a2f490",
    limitText__loaded: "ResourcesCard_limitText__loaded_9a8baf80",
    card: "ResourcesCard_card_ffbb6603",
    statusWrapper: "ResourcesCard_statusWrapper_70d16500",
  },
  Ae = R.strings.resource_well,
  ke = ({ value: e, currentValue: s, progressionState: t }) => {
    const { type: a, inventoryCount: r, rate: n, limit: c, tooltipId: i, balance: u } = e,
      { setResources: d, progression: _, delta: m } = (0, X.useContext)(oe),
      b = x.resolve("intl"),
      g = s + u >= c,
      v = _ + m >= 100,
      h = t === Q.NoVehicles,
      C = c / n < 100,
      N = Math.min(Math.round((100 - _ - m + s / n) * n), r - (r % n)),
      S = (0 === r && 0 === s) || u === c || (0 === s && v) || h,
      w = v ? s : Math.min(c - u, N),
      I = (0, X.useRef)(!1);
    (0, X.useEffect)(() => {
      h && d({ [a]: { value: 0, rate: n } });
    }, [h, n, d, a]);
    const E = ((e) => {
        const s = e && R.strings.blueprints.nations.$dyn(e),
          t = R.strings.quests.bonusName.$dyn(e);
        switch (!0) {
          case "intelligence" === e:
            return R.strings.resource_well.resourcesLoadingView.resourceCard.intelligenceBlueprints();
          case Boolean(s):
            return s;
          case Boolean(t):
            return p(R.strings.quests.bonusName.$dyn(e)?.toString() || "");
          default:
            console.error("title for reward is not provided");
        }
      })(a),
      y = h || 0 === r || S;
    return (0, re.jsx)(j, {
      className: Te.card,
      classNames: { status: { wrapper: Te.statusWrapper } },
      status: f.done,
      selected: Boolean(s),
      disableMouse: y,
      disabled: y,
      onClick: () => {
        if (h) return;
        if (I.current) return void (I.current = !1);
        const e = (({ value: e, rate: s }, t) => {
          const a = e - (e % s);
          return t > 100 ? { value: a - (t - 100) * s, rate: s } : { value: a, rate: s };
        })({ value: s + n >= w ? w : s + n, rate: n }, _ + m);
        d((s) => ({ ...s, [a]: e }));
      },
      soundTarget: "resource-card",
      children: (0, re.jsxs)("div", {
        className: P(Te.base, h || (0 === r && Te.base__disabled), !h && Te.base__hasVehicle),
        children: [
          (0, re.jsx)("div", {
            className: Te.storage,
            children: (0, re.jsx)(ye, { itemsInStorage: r - s }),
          }),
          (0, re.jsx)(o, {
            contentId:
              R.views.common.tooltip_window.backport_tooltip_content.BackportTooltipContent(
                "resId",
              ),
            args: { tooltipId: i },
            children: (0, re.jsx)(l, {
              className: P(Te.image, S && Te.image__disabled),
              path: `R.images.resource_well.gui.maps.icons.resourcesLoading.resources.${a}`,
              width: 180,
              height: 135,
            }),
          }),
          "string" == typeof E && (0, re.jsx)("div", { className: Te.name, children: E }),
          (0, re.jsx)("div", {
            className: Te.rate,
            children: (0, re.jsx)(je, { type: a, rate: n }),
          }),
          (0, re.jsx)(Ce, {
            currentValue: s,
            limit: w,
            rate: n,
            type: a,
            disabled: S,
            onInputMouseDown: () => {
              I.current = !0;
            },
            onInputMouseUp: () => {
              requestAnimationFrame(() => {
                I.current = !1;
              });
            },
          }),
          v &&
            (0, re.jsx)(K, {
              header: Ae.tooltips.resourcesLoadingView.resourcesLoaded.header(),
              body: Ae.tooltips.resourcesLoadingView.resourcesLoaded.body(),
              children: (0, re.jsx)(L, {
                className: P(Te.limitText, Te.limitText__loaded, Te.limitText__show),
                text: Ae.resourcesLoadingView.resourceRate.resourceLoadedText(),
                params: {
                  iconLoaded: (0, re.jsx)("div", { className: P(Te.icon, Te.icon__loaded) }),
                },
                upgradeLegacy: !0,
              }),
            }),
          C &&
            !v &&
            !h &&
            (0, re.jsx)(o, {
              contentId: R.views.resource_well.mono.lobby.tooltips.max_progress_tooltip("resId"),
              args: { currentValue: s + u, maxValue: c, type: a },
              children: g
                ? (0, re.jsx)(L, {
                    className: P(Te.limitText, Te.limitText__max),
                    text: Ae.resourcesLoadingView.resourceRate.maxReachedText(),
                    params: {
                      iconMax: (0, re.jsx)("div", { className: P(Te.icon, Te.icon__max) }),
                    },
                    upgradeLegacy: !0,
                  })
                : (0, re.jsx)(L, {
                    className: Te.limitText,
                    text: Ae.resourcesLoadingView.resourceRate.maxText(),
                    params: {
                      iconInfo: (0, re.jsx)("div", { className: P(Te.icon, Te.icon__limit) }),
                      maxValue: b.formatNumber("integral", c),
                    },
                    upgradeLegacy: !0,
                  }),
            }),
        ],
      }),
    });
  },
  Pe = {
    base: "ResourcesCards_f29eea8f",
    scrollWrapper: "ResourcesCards_scrollWrapper_2cc8cbf8",
    fadeIn: "ResourcesCards_fadeIn_54b5634",
    scrollContent: "ResourcesCards_scrollContent_903fe74e",
    base__top: "ResourcesCards_base__top_54b5634",
    base__bottom: "ResourcesCards_base__bottom_54b5634",
    base__both: "ResourcesCards_base__both_54b5634",
    scrollBarPosition: "ResourcesCards_scrollBarPosition_2564c98d",
    cardsWrapper: "ResourcesCards_cardsWrapper_c248ee90",
    item: "ResourcesCards_item_8c44e672",
    fadeOut: "ResourcesCards_fadeOut_54b5634",
    fadeInWithScale: "ResourcesCards_fadeInWithScale_54b5634",
    slideUp: "ResourcesCards_slideUp_54b5634",
    slideUpCenter: "ResourcesCards_slideUpCenter_54b5634",
    blink: "ResourcesCards_blink_54b5634",
  },
  Ve = [
    { position: 0, index: 0 },
    { position: 0, index: 1 },
  ],
  Le = "top",
  De = "bottom",
  Me = "both",
  He = "none";
var We = z(function ({ activeTabIndex: e }) {
  const { resources: s } = (0, X.useContext)(oe),
    { model: a } = Z(),
    r = a.resourcesTabs.get(),
    { progressionState: o } = a.root.get(),
    { api: n } = b(),
    i = r[e],
    [l, d] = (0, X.useState)(Ve),
    [_, m] = (0, X.useState)(He);
  (0, X.useLayoutEffect)(() => {
    const s = () => {
        var e, s, t;
        m(
          ((e = n.getContainerSize() ?? 0),
          (s = n.getWrapperSize() ?? 0),
          (t = n.animationScroll.scrollPosition.get()),
          e <= s ? He : t <= 10 ? De : s + t >= e - 10 ? Le : Me),
        );
      },
      t = () => {
        (s(),
          d(
            l.map((s) =>
              s.index === e ? { ...s, position: n.animationScroll.scrollPosition.get() } : s,
            ),
          ));
      };
    return (
      n.events.on("change", t),
      n.events.on("recalculateContent", t),
      n.events.on("resizeHandled", t),
      () => {
        (n.events.off("resizeHandled", t),
          n.events.off("change", t),
          n.events.off("recalculateContent", t));
      }
    );
  }, [n, e, l]);
  const p = u(e),
    f = t(() => {
      p && e !== p && l[e] && n.applyScroll(l[e].position, { immediate: !0 });
    });
  return (
    (0, X.useEffect)(() => {
      f();
    }, [f, e]),
    (0, re.jsxs)("div", {
      className: P(Pe.base, Pe[`base__${_}`]),
      children: [
        (0, re.jsx)(N, {
          classNames: { wrapper: Pe.scrollWrapper, content: Pe.scrollContent },
          children: (() => {
            if (i && 0 !== i.value.resources.length)
              return (0, re.jsx)(I, {
                className: Pe.cardsWrapper,
                children: c(i.value.resources, (t, a) =>
                  (0, re.jsx)(
                    "div",
                    {
                      className: Pe.item,
                      children: (0, re.jsx)(ke, {
                        value: t,
                        currentValue: s[t.type]?.value || 0,
                        progressionState: o,
                      }),
                    },
                    `card_${a}_${t.type}_${e}`,
                  ),
                ),
              });
          })(),
        }),
        (0, re.jsx)(k, { classNames: { base: Pe.scrollBarPosition } }),
      ],
    })
  );
});
function Ue(e) {
  return (0, re.jsx)(m, { children: (0, re.jsx)(We, { ...e }) });
}
var Be = {
    base: "ResourcesHeaderItem_571dd076",
    base__active: "ResourcesHeaderItem_base__active_953d6379",
    label: "ResourcesHeaderItem_label_73933285",
    image: "ResourcesHeaderItem_image_9f26e135",
    image__currency: "ResourcesHeaderItem_image__currency_d4f85be8",
    image__blueprints: "ResourcesHeaderItem_image__blueprints_c397f084",
    base__animated: "ResourcesHeaderItem_base__animated_b8d7a3f9",
    blink: "ResourcesHeaderItem_blink_b8d7a3f9",
    deltaPercent: "ResourcesHeaderItem_deltaPercent_888bdebb",
    deltaPercent__loaded: "ResourcesHeaderItem_deltaPercent__loaded_775ee532",
    glow: "ResourcesHeaderItem_glow_141d9bf7",
    fadeOut: "ResourcesHeaderItem_fadeOut_b8d7a3f9",
    fadeIn: "ResourcesHeaderItem_fadeIn_b8d7a3f9",
    fadeInWithScale: "ResourcesHeaderItem_fadeInWithScale_b8d7a3f9",
    slideUp: "ResourcesHeaderItem_slideUp_b8d7a3f9",
    slideUpCenter: "ResourcesHeaderItem_slideUpCenter_b8d7a3f9",
  },
  $e = R.strings.resource_well,
  Oe = ({ type: e, delta: s, activeTabIndex: t, tabIndex: a, onClick: r }) => {
    const { isCardAnimationEnabled: o, tabsAnimated: n } = (0, X.useContext)(oe);
    return (0, re.jsxs)("div", {
      className: P(
        Be.base,
        t === a && Be.base__active,
        n[e] && n[e] > 0 && t !== a && o && Be.base__animated,
      ),
      onClick: () => {
        (w.sound($), r(a));
      },
      onMouseEnter: () => {
        w.sound(M);
      },
      children: [
        (0, re.jsx)("div", { className: Be.glow }),
        (0, re.jsx)("div", {
          className: Be.label,
          children: $e.resourcesLoadingView.resourcesHeader.$dyn(e)?.toString(),
        }),
        (0, re.jsx)(K, {
          header: $e.tooltips.resourcesLoadingView.header.$dyn(`${e}_title`)?.toString(),
          body: $e.tooltips.resourcesLoadingView.header.$dyn(`${e}_description`)?.toString(),
          children: (0, re.jsx)("div", { className: P(Be.image, Be[`image__${e}`]) }),
        }),
        (0, re.jsx)(L, {
          className: P(Be.deltaPercent, s > 0 && Be.deltaPercent__loaded),
          text: 0 === s ? $e.commonTexts.percent() : $e.resourcesLoadingView.counter.delta(),
          params: { delta: s.toFixed(), percent: 0 },
          upgradeLegacy: !0,
        }),
      ],
    });
  },
  Fe = "ResourcesHeader_839e69c3",
  ze = z(function ({ handleTabClick: e, activeTabIndex: s }) {
    const { model: t } = Z(),
      a = t.resourcesTabs.get(),
      { resources: r, setTabsAnimated: o } = (0, X.useContext)(oe),
      n = se(a),
      c = (0, X.useCallback)(
        (s) => {
          (o(te(n, r)), e(s));
        },
        [e, n, r, o],
      );
    return (0, re.jsx)("div", {
      className: Fe,
      children: a.map(({ value: e }, t) =>
        (0, re.jsx)(
          Oe,
          {
            type: e.type,
            resources: e.resources,
            delta: te(n, r)[e.type] || 0,
            activeTabIndex: s,
            tabIndex: t,
            onClick: c,
          },
          t,
        ),
      ),
    });
  }),
  qe = "Content_d86d909",
  Ke = "Content_header_9d26a7f4",
  Ge = "Content_c84d5903",
  Ye = "Content_content__center_41e47377",
  Xe = z(function () {
    const { model: e } = Z(),
      s = e.resourcesTabs.get(),
      [t, a] = (0, X.useState)(0),
      r = (0, X.useCallback)((e) => {
        a(e);
      }, []);
    return (0, re.jsxs)("div", {
      className: qe,
      children: [
        (0, re.jsx)("div", {
          className: Ke,
          children: (0, re.jsx)(ze, { handleTabClick: r, activeTabIndex: t }),
        }),
        (0, re.jsx)("div", {
          className: P(Ge, s[t] && s[t].value.resources.length <= 5 && Ye),
          children: (0, re.jsx)(Ue, { activeTabIndex: t }),
        }),
      ],
    });
  }),
  Qe = "Header_7d83acf6",
  Je = "Header_title_848ac8f3",
  Ze = "Header_subtitle_ebe5184e",
  es = () =>
    (0, re.jsxs)("div", {
      className: Qe,
      children: [
        (0, re.jsx)("div", {
          className: Je,
          children: R.strings.resource_well.commonTexts.eventTitle(),
        }),
        (0, re.jsx)("div", {
          className: Ze,
          children: R.strings.resource_well.resourcesLoadingView.subtitle(),
        }),
      ],
    }),
  ss = "App_ee95fab5",
  ts = "App_background_b5ce4082",
  as = "App_wrapper_e10907ca",
  rs = "App_base__contentHidden_0",
  os = "App_solidBackground_fab1cfb4",
  ns = "App_header_eefc9528",
  cs = "App_close_c4e6c691",
  is = "App_counter_bb31fd22",
  ls = "App_footer_1a5766c7",
  us = z(function () {
    const { model: e, controls: s } = Z(),
      { progression: t, progressionState: a, isLoadingError: r, showBlur: o } = e.root.get();
    i();
    const {
      loadResources: n,
      setProgression: c,
      setPrevProgression: l,
      setResources: u,
      prevProgression: d,
      setIsAnimationEnabled: _,
      delta: m,
      setIsCardAnimationEnabled: p,
      setResourcesAnimated: b,
      setTabsAnimated: f,
    } = (0, X.useContext)(oe);
    ((0, X.useEffect)(() => {
      c(t);
    }, [c, t]),
      (0, X.useEffect)(() => l(t), []),
      (0, X.useEffect)(() => {
        u({});
      }, [t, u]),
      (0, X.useEffect)(() => {
        r && (u({}), p(!1), _(!1));
      }, [r, u, p, _]),
      (0, X.useEffect)(() => {
        Boolean(t) && void 0 !== d && t !== d && p(!0);
      }, [d, t, p, a]),
      (0, X.useEffect)(() => {
        const e = a === Q.NoProgress;
        ((Boolean(t) && e) || m > 0) &&
          (t !== d && w.sound("resources_well_progress_done_start"), _(!0));
      }, [d, t, _, a, m]),
      (0, X.useEffect)(() => {
        t + m === 100 && 100 !== t && w.sound(H);
      }, [t, m]));
    const g = (0, X.useCallback)(() => {
      (l(t), m || (t !== d && w.sound("resources_well_progress_done_stop")), b({}), f({}), p(!1));
    }, [l, t, m, b, f, p, d]);
    return (0, re.jsxs)("div", {
      className: P(ss, o && rs),
      children: [
        (0, re.jsx)("div", { className: os }),
        (0, re.jsx)("div", { className: ts }),
        (0, re.jsxs)("div", {
          className: as,
          children: [
            (0, re.jsx)("div", {
              className: is,
              children: (0, re.jsx)(q, { vehicleCounter: e.vehicleCounter.get() }),
            }),
            (0, re.jsx)("div", { className: ns, children: (0, re.jsx)(es, {}) }),
            (0, re.jsx)(V, { className: cs, onClose: s.close }),
            (0, re.jsx)(Xe, {}),
            (0, re.jsx)(G, {
              className: ls,
              variant: "resources",
              counterUnavailable: !e.vehicleCounter.get().isVehicleCountAvailable,
              progressionState: a === Q.NoProgress ? Q.Active : a,
              vehicleInfo: e.vehicleInfo.get(),
              onHangarShow: s.showHangar,
              onClose: s.close,
              onResourcesLoad: n,
              onProgressBarAnimate: g,
              progressValue: t,
              deltaValue: m,
            }),
          ],
        }),
      ],
    });
  });
s(
  (0, re.jsx)(C, {
    soundsOverrides: r(W),
    children: (0, re.jsx)(J, { children: (0, re.jsx)(ne, { children: (0, re.jsx)(us, {}) }) }),
  }),
);
