import { r as e } from "../../chunks/rolldown-runtime.js";
import {
  $a as a,
  B as s,
  H as t,
  Ia as o,
  Ya as n,
  Zn as r,
  go as i,
  o as l,
  or as c,
  po as d,
  ur as p,
  xi as m,
} from "../../chunks/lib.js";
import "../../chunks/_wg-global-styles.js";
import { o as _, s as f } from "../../chunks/vendor.js";
import { a as h, i as x, n as u, r as T, t as b } from "../../chunks/event_banner_state.js";
import { t as j } from "../../chunks/divider.js";
var v = e(d(), 1),
  g = e(_(), 1),
  [D, N] = p()(
    ({ observableModel: e }) => ({
      ...e.primitives([
        "state",
        "eventStartDate",
        "eventEndDate",
        "rewardsCount",
        "curLevel",
        "maxLevel",
        "curPoints",
        "maxPoints",
        "vehiclesLevel",
      ]),
    }),
    o,
  ),
  w = "DateInfo_timerWrapper_8a5d0eea",
  I = "DateInfo_text_200a86de",
  B = "DateInfo_dateRange_4555ce2f",
  P = "DateInfo_dateRangeLabel_ecd46d59",
  y = "DateInfo_dateRangeWrapper_e3de28dc",
  L = "DateInfo_curfewText_f40d11bf",
  k = "DateInfo_cooldownIconWrapper_dc30f0ca",
  W = "DateInfo_cooldownIcon_98fd90f",
  S = m(),
  E = "dateRange",
  C = "cooldown",
  H = "accent",
  M = (e, a, s, o) => {
    const l = n;
    return {
      [C]: (0, S.jsx)(r, {
        className: (0, g.default)(L, I),
        path: "fl_tooltips.bannerTooltip.curfewTime",
        params: { timer: (0, S.jsx)(t, { size: "x24x24", type: "cooldown", start: o }) },
      }),
      [H]: (0, S.jsx)(t, { size: "x24x24", type: "accent", start: o }),
      [E]: (0, S.jsxs)("div", {
        className: y,
        children: [
          (0, S.jsx)(r, { className: P, path: "fl_tooltips.bannerTooltip.dateRangeLabel" }),
          (0, S.jsx)(r, {
            className: B,
            path: "fl_tooltips.bannerTooltip.dateRange",
            params: {
              icon: (0, S.jsx)("div", {
                className: k,
                children: (0, S.jsx)("div", { className: W }),
              }),
              startDate: l(a, i.DayMonthFull),
              endDate: l(s, i.DayMonthFull),
            },
          }),
        ],
      }),
    }[e];
  },
  A = f(function ({ type: e }) {
    const { model: s } = N(),
      t = s.eventStartDate.get(),
      o = s.eventEndDate.get(),
      [n, r] = (0, v.useState)(o - Math.floor(new Date().getTime() / a));
    return (
      (0, v.useEffect)(() => {
        const e = window.setTimeout(() => {
          r(o - Math.floor(new Date().getTime() / a));
        }, a);
        return () => window.clearTimeout(e);
      }, [o]),
      (0, S.jsx)("div", { className: w, children: M(e, t, o, n) })
    );
  }),
  F = {
    [h]: {
      isDisabled: !1,
      shouldShowPoints: !0,
      shouldShowTierData: !0,
      dateInfoType: H,
      specificDescriptionKey: "fl_tooltips.bannerTooltip.descriptionActive",
    },
    [x]: { isDisabled: !1, dateInfoType: H },
    [b]: { isDisabled: !0, dateInfoType: E },
    [T]: { isDisabled: !0, dateInfoType: C },
    [u]: {
      isDisabled: !0,
      shouldHideCallToAction: !0,
      specificDescriptionKey: "fl_tooltips.bannerTooltip.descriptionEnded",
    },
  },
  z = "HeaderDecorator_wrapper_47003ef5";
function K({ children: e, isDisabled: a = !1 }) {
  const s = a
    ? R.images.frontline.gui.maps.icons.hangarEventBanners.tooltips.header_disabled()
    : R.images.frontline.gui.maps.icons.hangarEventBanners.tooltips.header_enabled();
  return (0, S.jsx)("div", { className: z, style: { backgroundImage: `url(${s})` }, children: e });
}
var V = "ProgressPoints_a5cbe757",
  $ = "ProgressPoints_progressionValuesWrapper_e7ef156c",
  Y = "ProgressPoints_currentProgress_25705c74",
  Z = "ProgressPoints_progressIcon_9b37bf52",
  q = "ProgressPoints_description_281855c9",
  G = f(function () {
    const { model: e } = N(),
      a = e.maxPoints.get(),
      t = e.curPoints.get();
    return 0 === a && 0 === t
      ? null
      : (0, S.jsxs)("div", {
          className: V,
          children: [
            (0, S.jsxs)("div", {
              className: $,
              children: [
                (0, S.jsx)(r, {
                  className: q,
                  path: "fl_tooltips.bannerTooltip.progress",
                  params: { value: (0, S.jsx)("div", { className: Y, children: t }), maxValue: a },
                }),
                (0, S.jsx)("div", { className: Z }),
              ],
            }),
            (0, S.jsx)(s, { size: "small", value: t, maxValue: a }),
          ],
        });
  }),
  J = "BannerTooltip_67cf8ae2",
  O = "BannerTooltip_contentWrapper_69bfdee9",
  Q = "BannerTooltip_title_eb5c95ad",
  U = "BannerTooltip_maxTier_baec7baf",
  X = "BannerTooltip_rewardText_9b198a9a",
  ee = "BannerTooltip_warningText_3870055d",
  ae = "BannerTooltip_descriptionText_714dbfec",
  se = "BannerTooltip_performanceIcon_4b05a3c8",
  te = "BannerTooltip_performance_acfebd23",
  oe = "BannerTooltip_performanceHeaderWrapper_dbeaaac9",
  ne = "BannerTooltip_rewardIcon_cba7ea77",
  re = "BannerTooltip_rewardWrapper_10979df7",
  ie = "BannerTooltip_modeLabel_512876d5",
  le = "BannerTooltip_callToAction_e0a487d4",
  ce = f(function () {
    const { model: e } = N(),
      { state: a, rewardsCount: s, maxLevel: t, curLevel: o, vehiclesLevel: n } = e,
      {
        isDisabled: i,
        shouldShowPoints: c,
        shouldHideCallToAction: d,
        shouldShowTierData: p,
        specificDescriptionKey: m,
        dateInfoType: _,
      } = F[a.get()],
      f = a.get() !== u,
      h = m || "fl_tooltips.bannerTooltip.description";
    return (0, S.jsx)(l, {
      children: (0, S.jsxs)("div", {
        className: J,
        children: [
          (0, S.jsx)(K, {
            isDisabled: i,
            children: (0, S.jsx)(r, {
              path: "fl_tooltips.bannerTooltip." + (p ? "headerWithTier" : "header"),
              params: { curLevel: o.get(), maxLevel: t.get(), maxTierClass: U },
              className: Q,
            }),
          }),
          (0, S.jsxs)("div", {
            className: O,
            children: [
              c && (0, S.jsx)(G, {}),
              (0, S.jsx)(r, { path: h, params: { vehicleTier: n.get() }, className: ae }),
              !d &&
                (0, S.jsx)(r, {
                  className: le,
                  path: "fl_tooltips.bannerTooltip.mode",
                  split: !0,
                  params: {
                    mode: (0, S.jsx)("div", {
                      className: ie,
                      children: R.strings.hangar_event_banners.modeLabel(),
                    }),
                  },
                }),
              f &&
                (0, S.jsxs)("div", {
                  className: te,
                  children: [
                    (0, S.jsxs)("div", {
                      className: oe,
                      children: [
                        (0, S.jsx)("div", { className: se }),
                        (0, S.jsx)(r, {
                          path: "fl_tooltips.bannerTooltip.performanceRisk.title",
                          className: ee,
                        }),
                      ],
                    }),
                    (0, S.jsx)(r, {
                      path: "fl_tooltips.bannerTooltip.performanceRisk.text",
                      className: ae,
                    }),
                  ],
                }),
            ],
          }),
          Boolean(s.get()) &&
            (0, S.jsxs)(S.Fragment, {
              children: [
                (0, S.jsx)(j, {}),
                (0, S.jsxs)("div", {
                  className: re,
                  children: [
                    (0, S.jsx)("div", { className: ne }),
                    (0, S.jsx)(r, {
                      path: "fl_tooltips.bannerTooltip.rewardInfo",
                      params: { value: s.get() },
                      split: !0,
                      className: X,
                    }),
                  ],
                }),
              ],
            }),
          _ &&
            (0, S.jsxs)(S.Fragment, { children: [(0, S.jsx)(j, {}), (0, S.jsx)(A, { type: _ })] }),
        ],
      }),
    });
  });
c((0, S.jsx)(D, { children: (0, S.jsx)(ce, {}) }));
