import { r as e } from "../../chunks/rolldown-runtime.js";
import {
  Ba as s,
  Hn as a,
  Ii as i,
  Lr as t,
  On as r,
  Oo as d,
  Ra as l,
  Sa as o,
  Vn as c,
  _r as _,
  a as p,
  er as n,
  fr as f,
  gr as m,
  o as u,
  xo as h,
  ya as x,
  yi as y,
} from "../../chunks/lib.js";
import "../../chunks/_wg-global-styles.js";
import { o as j, s as v } from "../../chunks/vendor.js";
import { i as b, r as w } from "../../chunks/utils.js";
import { t as g } from "../../chunks/story_point.js";
var N = e(v(), 1),
  [D, k] = _()(({ observableModel: e }) => {
    const s = { root: e.object(), rewardsByWave: e.array("rewardsByWave") },
      a = m(
        (e) => {
          const a = x(s.rewardsByWave.get(), e);
          if (!a) throw Error(`No rewards found for index: ${s.rewardsByWave.get()}`);
          return a;
        },
        { equals: l },
      );
    return { ...s, computes: { getRewardsByWaveIndex: a } };
  }, s),
  T = e(h(), 1),
  A = "Shield_fdadec95",
  $ = "Shield_content_4d1de7b4",
  W = "Shield_content__completed_df6f2492",
  H = "Shield_icon_852a3b2a",
  R = "Shield_icon__completed_27443cc3",
  S = "Shield_check_c7a26a19",
  B = "Shield_index_726c9af4",
  L = y(),
  O = T.memo(function ({ completed: e, index: s = -1, className: a }) {
    const i = s >= 0;
    return (0, L.jsx)("div", {
      className: (0, N.default)(A, a),
      children:
        i && e
          ? (0, L.jsx)("div", { className: S })
          : (0, L.jsxs)("div", {
              className: (0, N.default)($, e && W),
              children: [
                (0, L.jsx)("div", { className: (0, N.default)(H, e && R) }),
                i && (0, L.jsx)("div", { className: B, children: s }),
              ],
            }),
    });
  }),
  z = "Rewards_9ead941e",
  E = "Rewards_base__last_653802ba",
  I = "Rewards_shield_57f47719",
  P = "Rewards_reward_7511df10",
  F = "Rewards_reward__received_62b5a47f",
  M = "Rewards_container_4b1e77a4",
  q = j(function ({ wave: e, isLast: s }) {
    const { model: i } = k(),
      { isReceived: t, index: r, rewards: d } = i.computes.getRewardsByWaveIndex(e);
    return (0, L.jsx)("div", {
      className: (0, N.default)(z, s && E),
      children: (0, L.jsxs)("div", {
        className: M,
        children: [
          (0, L.jsx)(O, { index: r, completed: t, className: I }),
          o(d, (e, s) =>
            (0, L.jsx)(
              p,
              {
                name: e.name,
                value: b(e),
                className: (0, N.default)(P, t && F),
                size: a.Small,
                special: e.overlayType,
                image: w(e, a.Small),
                valueType: c(e.name),
              },
              `${e.name}${s}`,
            ),
          ),
        ],
      }),
    });
  }),
  C = {
    base: "DifficultyTooltipApp_1f7af9a6",
    header: "DifficultyTooltipApp_header_2379f96b",
    subHeaderWrapper: "DifficultyTooltipApp_subHeaderWrapper_96f0b6e0",
    subHeaderWrapper__high: "DifficultyTooltipApp_subHeaderWrapper__high_e55163ba",
    subHeader: "DifficultyTooltipApp_subHeader_7066f535",
    rewards: "DifficultyTooltipApp_rewards_c1ee7fc1",
    rewardsDescr: "DifficultyTooltipApp_rewardsDescr_b9dd678c",
    missions__completed: "DifficultyTooltipApp_missions__completed_5122fdaa",
    description: "DifficultyTooltipApp_description_206f0d88",
    storyPoint: "DifficultyTooltipApp_storyPoint_13ee3be5",
    dots: "DifficultyTooltipApp_dots_e7474852",
    dots__text: "DifficultyTooltipApp_dots__text_c4f6d968",
    state: "DifficultyTooltipApp_state_dbbde58f",
    state__locked: "DifficultyTooltipApp_state__locked_7fc6407c",
    state__selected: "DifficultyTooltipApp_state__selected_98d59d2e",
    lockDescr: "DifficultyTooltipApp_lockDescr_a41a7031",
  },
  V = d.resolve("strings"),
  G = "last_stand_lobby.difficult.tooltip",
  J = j(function () {
    const { model: e } = k(),
      s = t(),
      {
        level: a,
        state: d,
        isLocked: l,
        isHangar: o,
        maxCompletedMissions: c,
        modifier: _,
      } = e.root.get(),
      p = `level${a}`,
      f = c > 0,
      m = e.rewardsByWave.get();
    return (0, L.jsxs)("div", {
      className: C.base,
      children: [
        (0, L.jsx)(n, { className: C.header, path: `${G}.header.${p}` }),
        (0, L.jsxs)("div", {
          className: (0, N.default)(C.subHeaderWrapper, !o && C.subHeaderWrapper__high),
          children: [
            (0, L.jsx)(O, { completed: f }),
            (0, L.jsx)(n, {
              className: C.subHeader,
              path: `${G}.subHeader`,
              upgradeLegacy: !0,
              params: {
                count: (0, L.jsx)("div", {
                  className: (0, N.default)(C.missions, f && C.missions__completed),
                  children: c,
                }),
              },
            }),
          ],
        }),
        o &&
          (0, L.jsx)(n, {
            className: C.description,
            path: `${G}.description.${p}`,
            split: !0,
            params: {
              modifier: (0, L.jsx)(g, {
                modifier: _,
                size: g.sizes.s16x16,
                classNames: { base: C.storyPoint },
              }),
            },
          }),
        m.length > 0 &&
          (0, L.jsxs)(L.Fragment, {
            children: [
              (0, L.jsx)("div", { className: C.dots }),
              (0, L.jsx)("div", {
                className: C.rewardsDescr,
                children: V.readOrEmpty(`${G}.description.reward`),
              }),
              (0, L.jsx)("div", {
                className: C.rewards,
                children: i(m.length, (e) =>
                  (0, L.jsx)(q, { wave: e, isLast: o && e == m.length - 1 }, e),
                ),
              }),
            ],
          }),
        o &&
          (0, L.jsxs)(L.Fragment, {
            children: [
              (0, L.jsx)("div", { className: (0, N.default)(C.dots, C.dots__text) }),
              (0, L.jsxs)("div", {
                className: (0, N.default)(C.state, l && C.state__locked, C[`state__${d}`]),
                children: [
                  l &&
                    (0, L.jsx)(r, {
                      path:
                        "R.images.last_stand.gui.maps.icons.difficulties." +
                        (1 === s ? "icon_lock_small" : "icon_lock_big"),
                      width: 18,
                      height: 18,
                    }),
                  V.readOrEmpty(l ? `${G}.locked` : `${G}.state.${d}`),
                ],
              }),
              l &&
                a > 1 &&
                (0, L.jsx)(n, { className: C.lockDescr, path: `${G}.lockedDescr.${p}` }),
            ],
          }),
      ],
    });
  });
f((0, L.jsx)(D, { children: (0, L.jsx)(u, { children: (0, L.jsx)(J, {}) }) }));
