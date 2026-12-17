import { r as a } from "../../chunks/rolldown-runtime.js";
import {
  Ar as e,
  Bo as t,
  Ds as i,
  G as n,
  Ho as s,
  Hr as o,
  Na as r,
  Ss as c,
  _i as l,
  fi as d,
  gi as m,
  to as _,
  yo as f,
} from "../../chunks/lib.js";
import "../../chunks/_wg-global-styles.js";
import { i as u } from "../../chunks/vendor.js";
/* empty css                  */ import {
  n as p,
  o as g,
  t as v,
} from "../../chunks/rank_emblem.js";
import { t as x } from "../../chunks/qualification_emblem.js";
import { t as k } from "../../chunks/base_event_state_model.js";
import { n as j } from "../../chunks/get_division_name.js";
import { n as h, r as b } from "../../chunks/get_rank_name.js";
import { t as N } from "../../chunks/progress_bar.js";
import { t as I } from "../../chunks/get_season_name.js";
import { t as y } from "../../chunks/qualification_battle_item.js";
import { t as C } from "../../chunks/tooltip_decorator.js";
import { t as B } from "../../chunks/tooltips.module.js";
var [q, T] = l("ProgressionTooltipModelProvider")(({ observableModel: a }) => {
    const e = {
        root: a.object(),
        divisionInfo: a.object("divisionInfo"),
        qualification: a.primitives(
          ["isActive", "battlesCount", "maxBattlesCount", "isRatingCalculation"],
          "qualificationModel",
        ),
        qualificationBattles: a.array("qualificationModel.battles"),
      },
      i = m(
        (a) => {
          const t = f(e.qualificationBattles.get(), a);
          if (!t) throw new Error(`qualification battle with index ${a} was not found`);
          return { ...t };
        },
        { equals: t },
      );
    return { ...e, computes: { qualificationBattle: i } };
  }, s),
  w = "ProgressContent_9b1c62e7",
  A = "ProgressContent_divisionLabel_9609faa",
  S = "ProgressContent_score_63ca9235",
  P = "ProgressContent_scoreLabel_7d81661",
  F = a(r(), 1),
  Q = u(({ classNames: a }) => {
    const t = i.resolve("intl"),
      { model: n } = T(),
      { rank: s, seasonName: o, currentScore: r } = n.root.get(),
      { name: c } = n.divisionInfo.get(),
      l = p(s);
    return (0, F.jsxs)("div", {
      className: w,
      children: [
        (0, F.jsx)("div", { className: a?.name, children: h(s) }),
        (0, F.jsx)("div", {
          className: a?.emblemContainer,
          children: (0, F.jsx)(v, { seasonName: o, rank: s, size: g.x150, division: c }),
        }),
        l
          ? (0, F.jsx)(e, {
              text: R.strings.comp7_ext.progressionTooltip.division(),
              params: { divisionName: j(c) },
              className: A,
            })
          : (0, F.jsxs)(F.Fragment, {
              children: [
                (0, F.jsx)("div", { className: S, children: t.formatNumber("integral", r) }),
                (0, F.jsx)("div", {
                  className: P,
                  children: R.strings.comp7_ext.progressionTooltip.ratingScore(),
                }),
              ],
            }),
      ],
    });
  }),
  L = "GeneralRankContent_92727cfd",
  G = "GeneralRankContent_formatTextString_df026d57",
  D = "GeneralRankContent_currentScore_9c8e174f",
  V = "GeneralRankContent_progressContainer_bd118b91",
  E = "GeneralRankContent_progressValue_bb513d2f",
  M = "GeneralRankContent_progressValue__left_7205b5ce",
  H = "GeneralRankContent_progressValue__right_86d8e17",
  z = ({ currentScore: a, from: t, to: s }) => {
    const o = i.resolve("intl");
    return (0, F.jsxs)("div", {
      className: L,
      children: [
        (0, F.jsx)("div", { className: D, children: o.formatNumber("integral", a) }),
        (0, F.jsxs)("div", {
          className: V,
          children: [
            (0, F.jsx)("div", { className: c(E, M), children: o.formatNumber("integral", t) }),
            (0, F.jsx)(N, { size: n.Small, value: a - t, maxValue: s - t }),
            (0, F.jsx)("div", { className: c(E, H), children: o.formatNumber("integral", s) }),
          ],
        }),
        (0, F.jsx)(e, {
          text: R.strings.comp7_ext.progressionTooltip.divisionDescription(),
          params: {
            fromScore: o.formatNumber("integral", t),
            toScore: o.formatNumber("integral", s),
          },
          className: G,
        }),
      ],
    });
  },
  U = {
    base: "RankInactivityBlock_ae45f303",
    heading: "RankInactivityBlock_heading_6a5fa8b",
    inactivityIcon: "RankInactivityBlock_inactivityIcon_45c26c22",
    inactivityText: "RankInactivityBlock_inactivityText_835f454b",
    description: "RankInactivityBlock_description_7f75821f",
    daysLeft: "RankInactivityBlock_daysLeft_25158d0",
    daysLeftValue: "RankInactivityBlock_daysLeftValue_7096baff",
    warning: "RankInactivityBlock_warning_6016f1e2",
    warningText: "RankInactivityBlock_warningText_155495c9",
    warningIcon: "RankInactivityBlock_warningIcon_c34e5438",
    fadeIn: "RankInactivityBlock_fadeIn_4aecaefd",
    fadeInThreeQuarters: "RankInactivityBlock_fadeInThreeQuarters_4aecaefd",
    fadeInHalf: "RankInactivityBlock_fadeInHalf_4aecaefd",
    fadeOut: "RankInactivityBlock_fadeOut_4aecaefd",
    fadeInWithScale: "RankInactivityBlock_fadeInWithScale_4aecaefd",
    slideUp: "RankInactivityBlock_slideUp_4aecaefd",
    scale: "RankInactivityBlock_scale_4aecaefd",
    raysAppearance: "RankInactivityBlock_raysAppearance_4aecaefd",
    rotate: "RankInactivityBlock_rotate_4aecaefd",
    "reverse-rotate": "RankInactivityBlock_reverse-rotate_4aecaefd",
    glowAppearance: "RankInactivityBlock_glowAppearance_4aecaefd",
    highlightAppearance: "RankInactivityBlock_highlightAppearance_4aecaefd",
    blink: "RankInactivityBlock_blink_4aecaefd",
    slideUpIn: "RankInactivityBlock_slideUpIn_4aecaefd",
  },
  W = u(({ className: a }) => {
    const { model: t } = T(),
      { rankInactivityCount: i, rankInactivityPointsCount: n, hasRankInactivity: s } = t.root.get();
    return (0, F.jsxs)("div", {
      className: c(U.base, s && U.base__active, a),
      children: [
        (0, F.jsx)(e, {
          text: R.strings.comp7_ext.progressionTooltip.rankInactivity.header.active(),
          params: { icon: (0, F.jsx)("div", { className: U.inactivityIcon }) },
          className: U.inactivityText,
        }),
        (0, F.jsx)(e, {
          text: R.strings.comp7_ext.progressionTooltip.rankInactivity.description.active(n),
          params: { count: n },
          className: U.description,
        }),
        0 === i
          ? (0, F.jsx)("div", {
              className: U.warning,
              children: (0, F.jsxs)("div", {
                className: U.warningText,
                children: [
                  (0, F.jsx)("div", { className: U.warningIcon }),
                  R.strings.comp7_ext.progressionTooltip.rankInactivity.warning(),
                ],
              }),
            })
          : (0, F.jsx)(e, {
              text: R.strings.comp7_ext.progressionTooltip.rankInactivity.daysLeft(),
              params: {
                rankInactivityCount: (0, F.jsx)("div", { className: U.daysLeftValue, children: i }),
              },
              className: U.daysLeft,
            }),
      ],
    });
  }),
  O = "ProgressFooter_c796f10",
  $ = "ProgressFooter_content_dada0c43",
  J = "ProgressFooter_content__generalRank_3fccd020",
  K = "ProgressFooter_formatTextString_26053add",
  X = "ProgressFooter_divider_11e2ccb1",
  Y = u(() => {
    const a = i.resolve("intl"),
      { model: t } = T(),
      { rank: n, currentScore: s, topPercentage: o, hasRankInactivity: r } = t.root.get(),
      { from: l, to: d } = t.divisionInfo.get(),
      m = p(n);
    return (0, F.jsxs)("div", {
      className: O,
      children: [
        (0, F.jsx)("div", {
          className: c($, m && J),
          children: m
            ? (0, F.jsx)(z, { currentScore: s, from: l, to: d })
            : (0, F.jsx)(e, {
                text: b(R.strings.comp7_ext.progressionTooltip.info, n),
                params: { fromScore: a.formatNumber("integral", l), topPercentage: o },
                className: K,
                split: !0,
              }),
        }),
        r &&
          (0, F.jsxs)(F.Fragment, {
            children: [(0, F.jsx)("div", { className: c(B.divider, X) }), (0, F.jsx)(W, {})],
          }),
      ],
    });
  }),
  Z = "QualificationContent_a93ba15f",
  aa = "QualificationContent_counterContainer_53a980e8",
  ea = "QualificationContent_battlesCount_b3248231",
  ta = "QualificationContent_counterDivider_bfd76d34",
  ia = "QualificationContent_counterDescription_32489b1e",
  na = u(({ classNames: a }) => {
    const { model: e } = T(),
      { state: t, seasonName: i } = e.root.get(),
      n = e.qualification.battlesCount.get(),
      s = e.qualification.maxBattlesCount.get(),
      r = e.qualification.isRatingCalculation.get();
    return (0, F.jsxs)("div", {
      className: Z,
      children: [
        (0, F.jsx)("div", {
          className: a?.name,
          children: R.strings.comp7_ext.progressionTooltip.qualificationName(),
        }),
        (0, F.jsx)("div", {
          className: a?.emblemContainer,
          children: (0, F.jsx)(x, { size: g.x150, seasonName: i }),
        }),
        (t === k.SeasonEnd || !r) &&
          (0, F.jsxs)(F.Fragment, {
            children: [
              (0, F.jsx)(o, {
                text: R.strings.comp7_ext.qualification.counter(),
                binding: {
                  battlesCount: (0, F.jsx)("div", { className: ea, children: n }),
                  divider: (0, F.jsx)("div", { className: ta, children: "/" }),
                  maxBattlesCount: s,
                },
                classMix: aa,
              }),
              (0, F.jsx)("div", {
                className: ia,
                children: R.strings.comp7_ext.qualification.counterWithDescription(),
              }),
            ],
          }),
      ],
    });
  }),
  sa = u(({ index: a, className: e }) => {
    const { model: t } = T();
    return (0, F.jsx)(
      y,
      { state: t.computes.qualificationBattle(a).state, className: e, size: "x30" },
      a,
    );
  }),
  oa = "QualificationFooter_3f0d598b",
  ra = "QualificationFooter_timerIcon_99c625bb",
  ca = "QualificationFooter_ratingCalculationDescription_f0870656",
  la = "QualificationFooter_battles_4499784f",
  da = "QualificationFooter_battle_319d994b",
  ma = "QualificationFooter_condition_3053f201",
  _a = u(() => {
    const { model: a } = T(),
      t = a.qualification.maxBattlesCount.get(),
      i = a.qualification.isRatingCalculation.get();
    return (0, F.jsxs)("div", {
      className: oa,
      children: [
        i &&
          (0, F.jsx)(o, {
            text: R.strings.comp7_ext.qualification.ratingCalculationDescription(),
            binding: { timerIcon: (0, F.jsx)("div", { className: ra }) },
            classMix: ca,
          }),
        (0, F.jsx)("div", {
          className: la,
          children: _(a.qualificationBattles.get().length, (a) =>
            (0, F.jsx)(sa, { index: a, className: da }, a),
          ),
        }),
        !i &&
          (0, F.jsx)(e, {
            text: R.strings.comp7_ext.progressionTooltip.qualification.condition(t),
            params: { maxBattlesCount: t },
            className: ma,
          }),
      ],
    });
  }),
  fa = "App_background_6f5f51b6",
  ua = "App_cf10d0de",
  pa = "App_base__disabled_0",
  ga = "App_heading_b53f7586",
  va = "App_season_b7da35e5",
  xa = "App_seasonEndLabel_bff07c7b",
  ka = "App_redHighlight_71bf6853",
  ja = { name: "App_rankName_8672d675", emblemContainer: "App_emblemContainer_393278d9" },
  ha = u(() => {
    const { model: a } = T(),
      { state: e, seasonName: t, hasRankInactivity: i, rankInactivityCount: n } = a.root.get(),
      s = e === k.SeasonEnd;
    return (0, F.jsxs)("div", {
      className: c(ua, s && pa),
      children: [
        (0, F.jsx)("div", { className: fa }),
        (0, F.jsx)("div", { className: ga, children: R.strings.comp7_ext.featureName() }),
        (0, F.jsx)("div", { className: va, children: I(t) }),
        a.qualification.isActive.get()
          ? (0, F.jsx)(na, { classNames: ja })
          : (0, F.jsx)(Q, { classNames: ja }),
        (() => {
          switch (e) {
            case k.SeasonEnd:
              return (0, F.jsx)("div", {
                className: xa,
                children: R.strings.comp7_ext.entryPoint.seasonEnd(),
              });
            case k.Qualification:
              return (0, F.jsx)(_a, {});
            default:
              return (0, F.jsx)(Y, {});
          }
        })(),
        ((i && 0 === n) || s) && (0, F.jsx)("div", { className: ka }),
      ],
    });
  });
d((0, F.jsx)(q, { children: (0, F.jsx)(C, { children: (0, F.jsx)(ha, {}) }) }));
