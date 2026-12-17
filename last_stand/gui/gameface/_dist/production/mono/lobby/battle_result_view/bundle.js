import { r as e } from "../chunks/rolldown-runtime.js";
import {
  $n as a,
  Co as s,
  En as t,
  Fn as n,
  Gn as l,
  In as r,
  Jn as i,
  Kn as o,
  Mr as d,
  Na as c,
  On as _,
  Oo as u,
  Qn as m,
  Ra as b,
  Sa as f,
  Sn as y,
  Vr as p,
  Wn as h,
  Xa as x,
  Xn as g,
  Yn as v,
  Za as N,
  _r as I,
  ao as j,
  bn as w,
  br as C,
  ci as S,
  co as D,
  dr as B,
  fi as A,
  fr as T,
  gi as P,
  gr as E,
  kn as k,
  mi as L,
  nn as q,
  no as H,
  nr as W,
  qn as $,
  qr as M,
  rn as z,
  rr as G,
  to as O,
  tr as V,
  vn as F,
  wo as U,
  xo as K,
  yi as Y,
  yn as X,
  yo as J,
  za as Q,
  zn as Z,
  zr as ee,
} from "../chunks/lib.js";
import "../chunks/_wg-global-styles.js";
import { o as ae, s as se } from "../chunks/vendor.js";
import { n as te, t as ne } from "../chunks/spring_wrapper.js";
import { c as le, l as re, u as ie } from "../chunks/sound.js";
import { a as oe, c as de, n as ce, o as _e, s as ue } from "../chunks/utils.js";
var me = e(K()),
  be = e(se(), 1),
  [fe, ye] = I()(
    ({ observableModel: e }) => {
      const a = {
          root: e.object(),
          battleInfo: e.object("battleInfo"),
          playerInfo: e.object("playerInfo"),
          playerUser: e.object("playerInfo.user"),
          playerVehicle: e.object("playerInfo.vehicle"),
          rewards: e.array("rewards"),
        },
        s = E(() => a.rewards.get().length),
        t = E(() => a.root.get().currentPhase - 1);
      return { ...a, computes: { getRewardsLength: s, completedPhase: t } };
    },
    ({ externalModel: e }) => ({ close: e.createCallbackNoArgs("onClose") }),
  ),
  pe = (function (e) {
    return (
      (e.BG = "bg"),
      (e.HEADER_ICON = "headerIcon"),
      (e.HEADER_TITLE = "headerTitle"),
      (e.HEADER_GLOW = "headerGlow"),
      (e.HEADER_SUBTITLE = "headerSubtitle"),
      (e.RIBBON = "ribbon"),
      (e.REWARD = "reward"),
      (e.TEAM_RESULTS = "teamResults"),
      (e.BATTLE_INFO = "battleInfo"),
      (e.PLAYER_INFO = "playerInfo"),
      (e.BUTTON = "button"),
      e
    );
  })({}),
  he = { y: 10, opacity: 0 },
  xe = { y: 5, opacity: 0 },
  ge = { y: 0, opacity: 1 },
  ve = 600,
  Ne = 1e3,
  Re = {
    win: {
      ...{
        bg: {
          from: { transform: "scale(1.1)", opacity: 0 },
          to: { transform: "scale(1)", opacity: 1 },
          delay: 0,
          duration: 1200,
        },
        headerIcon: {
          from: { transform: "scale(0.8, 1)", opacity: 0 },
          to: { transform: "scale(1, 1)", opacity: 1 },
          delay: 900,
          config: { tension: 75, friction: 8 },
          easingType: ne.EaseOutBack,
        },
        headerTitle: {
          from: { y: 15, opacity: 0 },
          to: ge,
          delay: 600,
          config: { tension: 75, friction: 8 },
        },
        headerGlow: {
          from: { transform: "scale(0.4, 3)", mixBlendMode: "screen", opacity: 0 },
          to: { transform: "scale(1, 1)", mixBlendMode: "screen", opacity: 1 },
          delay: 600,
          config: { tension: 75, friction: 8 },
        },
        headerSubtitle: {
          from: { y: -15, opacity: 0 },
          to: ge,
          delay: 600,
          config: { tension: 75, friction: 8 },
        },
        ribbon: {
          from: { transform: "scale(0.9, 1.0)", opacity: 0 },
          to: { transform: "scale(1, 1)", opacity: 1 },
          delay: 1200,
          config: { tension: 60, friction: 6 },
        },
        reward: {
          from: { y: -10, filter: "brightness(3)", opacity: 0 },
          to: { y: 0, filter: "brightness(1)", opacity: 1 },
          delay: 1650,
          duration: ve,
          easingType: ne.EaseOutBack,
        },
        teamResults: { from: he, to: ge, delay: 1800, duration: ve },
        battleInfo: { from: he, to: ge, delay: 2100, duration: ve },
        playerInfo: { from: he, to: ge, delay: 2100, duration: ve },
        button: { from: he, to: ge, delay: 2400, duration: 1200 },
      },
    },
    lose: {
      ...{
        bg: {
          from: { transform: "scale(1.1)", opacity: 0 },
          to: { transform: "scale(1)", opacity: 1 },
          delay: 0,
          duration: 3e3,
        },
        headerIcon: {
          from: { transform: "scale(1.3, 1.1)", opacity: 0 },
          to: { transform: "scale(1, 1)", opacity: 1 },
          delay: 1300,
          config: { tension: 45, friction: 6 },
          easingType: ne.EaseOutBack,
        },
        headerTitle: { from: xe, to: ge, delay: 1300, duration: Ne },
        headerGlow: { from: { opacity: 0 }, to: { opacity: 0 }, delay: 0, duration: 0 },
        headerSubtitle: { from: xe, to: ge, delay: 1800, duration: Ne },
        ribbon: { from: { y: 0, opacity: 0 }, to: ge, delay: 2300, duration: Ne },
        reward: {
          from: { y: -10, filter: "brightness(3)", opacity: 0 },
          to: { y: 0, filter: "brightness(1)", opacity: 1 },
          delay: 2300,
          duration: Ne,
        },
        teamResults: { from: xe, to: ge, delay: 2800, duration: Ne },
        battleInfo: { from: xe, to: ge, delay: 3300, duration: Ne },
        playerInfo: { from: xe, to: ge, delay: 3300, duration: Ne },
        button: { from: xe, to: ge, delay: 3800, duration: 2e3 },
      },
    },
  },
  Ie = (e, a = !1) => (a ? Re.win[e] : Re.lose[e]),
  je = (function (e) {
    return ((e.MAIN_REWARD_WIN = "mainRewardWin"), (e.MAIN_REWARD_LOSE = "mainRewardLose"), e);
  })({}),
  we = { mainRewardWin: { delay: 0, duration: 800 }, mainRewardLose: { delay: 0, duration: 1200 } },
  Ce = "BattleInfo_c571fef2",
  Se = "BattleInfo_containerText_99e1a870",
  De = "BattleInfo_firstLine_b7c4be88",
  Be = "BattleInfo_secondLine_6c48744f",
  Ae = "BattleInfo_dateText_49736e39",
  Te = "BattleInfo_durationText_857a7144",
  Pe = Y(),
  Ee = u.resolve("strings"),
  ke = ae(function ({ className: e }) {
    const { model: t } = ye(),
      { difficultyLevel: n } = t.root.get(),
      { mapName: l, battleStartTime: r, duration: i } = t.battleInfo.get();
    return (0, Pe.jsx)("div", {
      className: (0, be.default)(Ce, e),
      children: (0, Pe.jsxs)("div", {
        className: Se,
        children: [
          (0, Pe.jsx)(a, {
            className: De,
            text: R.strings.last_stand_battle_results.info.mapName(),
            params: {
              difficulty: R.strings.last_stand_battle_results.info.difficult.$num(n),
              mapName: Ee.readOrEmpty(`R.strings.arenas.c_${l}.name`),
            },
            upgradeLegacy: !0,
          }),
          (0, Pe.jsxs)("div", {
            className: Be,
            children: [
              (0, Pe.jsx)(g, {
                className: Ae,
                text: m(R.strings.last_stand_battle_results.info.date(), {
                  date: s.formatDateTime(U.ShortDateTime, r),
                }),
              }),
              (0, Pe.jsx)(V, {
                className: Te,
                text: R.strings.last_stand_battle_results.info.duration(),
                params: { duration: i },
              }),
            ],
          }),
        ],
      }),
    });
  }),
  Le = (function (e) {
    return ((e.NotBanned = "notBanned"), (e.Warned = "warned"), (e.Banned = "banned"), e);
  })({}),
  qe = "DifficultyItem_difficultyItem_17a5fed3",
  He = "DifficultyItem_progress_cf46d2a0",
  We = "DifficultyItem_progressIcon_8b0abd",
  $e = "DifficultyItem_progressIcon__completed_602c7ded",
  Me = "DifficultyItem_difficultyItem__disabled_84d51887";
function ze({ isDisabled: e, className: a, missionCount: s, completedMissions: t }) {
  return (0, Pe.jsx)("div", {
    className: (0, be.default)(qe, e && Me, a),
    children: (0, Pe.jsx)("div", {
      className: He,
      children: Array.from({ length: s }, (e, a) =>
        (0, Pe.jsx)(
          "div",
          { className: (0, be.default)(We, t.indexOf(a.toString()) > -1 && $e) },
          `icon_${a}`,
        ),
      ),
    }),
  });
}
var Ge = "Header_3f691153",
  Oe = "Header_label_4d493233",
  Ve = "Header_title_6cbfc85",
  Fe = "Header_base__lose_65f475ba",
  Ue = "Header_base__win_65f475ba",
  Ke = "Header_subTitle_968d7458",
  Ye = "Header_iconWarning_3db7a0bd",
  Xe = "Header_record_deec923",
  Je = "Header_glow_1d360861",
  Qe = "Header_containerGlow_72d9d90a",
  Ze = "Header_topContainer_b30c86eb",
  ea = "Header_difficultyContainer_70aa1da5",
  aa = "Header_difficultyContainer__withoutSubtitle_9f5f3ed5",
  sa = "Header_difficultyContainer__withSubtitle_5cef8291",
  ta = "Header_difficulty_70aa1da5",
  na = (e) =>
    e <= 0
      ? { text: R.strings.last_stand_battle_results.title.lose.noWaves(), params: void 0 }
      : {
          text: R.strings.last_stand_battle_results.title.lose.waves(e),
          params: { phaseNumber: e },
        },
  la = ae(function ({ isAnimCanceled: e }) {
    const { model: a } = ye(),
      {
        isWin: s,
        newRecord: t,
        difficultyLevel: n,
        phasesCount: l,
        completedMissions: r,
      } = a.root.get(),
      i = a.computes.completedPhase(),
      { banType: o } = a.playerInfo.get(),
      d = o !== Le.NotBanned,
      c = t && !d,
      _ = s && !t && !d,
      u = _ || !s;
    return (0, Pe.jsxs)("div", {
      className: (0, be.default)(Ge, s ? Ue : Fe),
      children: [
        (0, Pe.jsx)(te, {
          ...Ie(pe.HEADER_ICON, s),
          isCanceled: e,
          className: Ze,
          children: (0, Pe.jsx)("div", {
            className: Oe,
            lang: R.strings.settings.LANGUAGE_CODE(),
            children: R.strings.last_stand_lobby.difficult.uppercase.$dyn(`level_${n}`),
          }),
        }),
        s
          ? (0, Pe.jsxs)(Pe.Fragment, {
              children: [
                (0, Pe.jsx)(te, {
                  ...Ie(pe.HEADER_TITLE, s),
                  isCanceled: e,
                  className: Ze,
                  children: (0, Pe.jsx)(V, {
                    lang: R.strings.settings.LANGUAGE_CODE(),
                    className: Ve,
                    text: R.strings.last_stand_battle_results.title.win(),
                    upgradeLegacy: !0,
                    split: !0,
                  }),
                }),
                (0, Pe.jsx)(te, {
                  ...Ie(pe.HEADER_GLOW, s),
                  isCanceled: e,
                  className: Qe,
                  children: (0, Pe.jsx)("div", {
                    className: Je,
                    lang: R.strings.settings.LANGUAGE_CODE(),
                  }),
                }),
              ],
            })
          : (0, Pe.jsx)(te, {
              ...Ie(pe.HEADER_TITLE, s),
              isCanceled: e,
              className: Ze,
              children: (0, Pe.jsx)(V, {
                lang: R.strings.settings.LANGUAGE_CODE(),
                className: Ve,
                ...na(i),
                upgradeLegacy: !0,
                split: !0,
              }),
            }),
        (0, Pe.jsxs)(te, {
          ...Ie(pe.HEADER_SUBTITLE, s),
          isCanceled: e,
          className: Ze,
          children: [
            !s &&
              (0, Pe.jsx)("div", {
                className: Ke,
                lang: R.strings.settings.LANGUAGE_CODE(),
                children: R.strings.last_stand_battle_results.subtitle.lose(),
              }),
            _ &&
              (0, Pe.jsx)("div", {
                className: Ke,
                lang: R.strings.settings.LANGUAGE_CODE(),
                children: R.strings.last_stand_battle_results.subtitle.win(),
              }),
            t &&
              (0, Pe.jsx)("div", {
                className: Ze,
                children: (0, Pe.jsx)(v, {
                  ...((m = !c),
                  m
                    ? {
                        decoratorId:
                          R.views.common.tooltip_window.tooltip_window.TooltipWindow("resId"),
                        contentId:
                          R.views.common.tooltip_window.simple_tooltip_content.SimpleTooltipContent(
                            "resId",
                          ),
                        args: { body: R.strings.last_stand_battle_results.tooltip.ban() },
                      }
                    : {
                        contentId:
                          R.views.last_stand.mono.lobby.tooltips.difficulty_tooltip("resId"),
                      }),
                  children: (0, Pe.jsxs)("div", {
                    className: (0, be.default)(ea, u ? sa : aa),
                    children: [
                      (0, Pe.jsx)("div", {
                        className: ta,
                        children: (0, Pe.jsx)(ze, {
                          isDisabled: !s,
                          completedMissions: r,
                          missionCount: l,
                        }),
                      }),
                      d && (0, Pe.jsx)("div", { className: Ye }),
                      c &&
                        (0, Pe.jsx)("div", {
                          className: Xe,
                          children: R.strings.last_stand_battle_results.time.record(),
                        }),
                    ],
                  }),
                }),
              }),
          ],
        }),
      ],
    });
    var m;
  }),
  ra = {
    base: "VehicleType_7a98563c",
    base__c_24x24: "VehicleType_base__c_24x24_92335fef",
    base__c_38x38: "VehicleType_base__c_38x38_2a1f524c",
    base__c_48x48: "VehicleType_base__c_48x48_e19c5d21",
    base__c_83x74: "VehicleType_base__c_83x74_d3c76480",
  },
  ia = (function (e) {
    return (
      (e.C24x24 = "c_24x24"),
      (e.C38x38 = "c_38x38"),
      (e.C48x48 = "c_48x48"),
      (e.C83x74 = "c_83x74"),
      e
    );
  })({}),
  oa = (function (e) {
    return (
      (e.Silver = "silver"),
      (e.Gray = "gray"),
      (e.Elite = "elite"),
      (e.WhiteSpanish = "whitespanish"),
      (e.WhiteSpanishBright = "whitespanish_bright"),
      e
    );
  })({}),
  da = (0, me.memo)(function ({ type: e, color: a, className: s, size: t = "c_24x24" }) {
    return (0, Pe.jsx)("div", {
      className: (0, be.default)(ra.base, ra[`base__${t}`], s),
      style: {
        backgroundImage: `url('R.images.last_stand.gui.maps.icons.vehicleTypes.flat.${a}.${t}.${j(e)}')`,
      },
    });
  }),
  ca = (e, a) => e.split(",").includes(a),
  _a = "PlayerInfo_7c774221",
  ua = "PlayerInfo_containerIconVehicle_e8ded63",
  ma = "PlayerInfo_iconVehicle_d5eedfaf",
  ba = "PlayerInfo_containerText_65b61f27",
  fa = "PlayerInfo_firstLine_d4eac422",
  ya = "PlayerInfo_vehType_cafded94",
  pa = "PlayerInfo_userName_72b55ffd",
  ha = "PlayerInfo_clanTag_423316c3",
  xa = "PlayerInfo_clanTagBr_e0c489de",
  ga = "PlayerInfo_secondLine_e311e1cb",
  va = "PlayerInfo_bullet_396e3a2a",
  Na = "PlayerInfo_premiumIGR_27355802",
  Ra = ae(function ({ className: e }) {
    const { model: a } = ye(),
      { respCount: s } = a.playerInfo.get(),
      { userName: t, clanAbbrev: n } = a.playerUser.get(),
      { vehicleShortName: l, vehicleType: r, vehicleIconName: i, tags: o } = a.playerVehicle.get();
    return (0, Pe.jsxs)("div", {
      className: (0, be.default)(_a, e),
      children: [
        (0, Pe.jsxs)("div", {
          className: ba,
          children: [
            (0, Pe.jsxs)("div", {
              className: fa,
              children: [
                (0, Pe.jsx)(g, { className: pa, text: t }),
                n &&
                  (0, Pe.jsxs)("span", {
                    className: ha,
                    children: [
                      (0, Pe.jsx)("span", { className: xa, children: "[" }),
                      n,
                      (0, Pe.jsx)("span", { className: xa, children: "]" }),
                    ],
                  }),
                (0, Pe.jsx)("div", { className: va }),
                (0, Pe.jsx)(da, {
                  size: ia.C38x38,
                  color: oa.WhiteSpanish,
                  type: r,
                  className: ya,
                }),
                ca(o, "premiumIGR") && (0, Pe.jsx)("div", { className: Na }),
                l,
              ],
            }),
            (0, Pe.jsx)("div", {
              className: ga,
              children: (0, Pe.jsx)(V, {
                text: R.strings.last_stand_battle_results.info.respawnCount(),
                params: { count: s },
                style: { alignContent: "flex-end", justifyContent: "flex-end" },
                upgradeLegacy: !0,
              }),
            }),
          ],
        }),
        (0, Pe.jsx)("div", {
          className: ua,
          children: (0, Pe.jsx)("div", {
            className: ma,
            style: { backgroundImage: `url('${R.images.gui.maps.icons.vehicle.$dyn(`${j(i)}`)}')` },
          }),
        }),
      ],
    });
  }),
  Ia = "NumberAnim_d10abffc",
  ja = (e) => e,
  wa = (e, a) => {
    const s = Math.floor(e);
    return a ? D(s, 0) : s;
  },
  Ca = (0, me.memo)(function ({
    renderText: e = (e) => (0, Pe.jsx)(ee.div, { children: e }),
    prefix: a = "",
    currentNumber: s,
    previousNumber: t = 0,
    delay: n,
    duration: l,
    className: r,
    isCanceled: i,
    isFormatted: o = !1,
    onStart: d,
    onRest: c,
  }) {
    const [_, u] = (0, me.useState)(i);
    (0, me.useEffect)(() => {
      u(i);
    }, [i]);
    const m = p({
      from: { val: t },
      to: { val: s },
      delay: n,
      config: { duration: l, easing: ja },
      cancel: _,
      reverse: _,
      onStart: d,
      onRest: () => {
        (u(!0), c?.());
      },
    });
    return (0, Pe.jsxs)("div", {
      className: (0, be.default)(Ia, r),
      children: [
        a,
        _ ? e(wa(s, o)) : (0, Pe.jsx)(ee.div, { children: e(m.val.to((e) => wa(e, o))) }),
      ],
    });
  }),
  Sa = "RewardItem_e1b9de38",
  Da = "RewardItem_value_3c42cc57",
  Ba = "RewardItem_value__bonds_241c688e",
  Aa = "RewardItem_value__gold_96ae8dd9",
  Ta = "RewardItem_value__credit_ada7aa49",
  Pa = "RewardItem_reward_beeec68f",
  Ea = "RewardItem_reward__single_ceef77e8",
  ka = [r.BattlePassPoints, r.EquipCoin],
  La = ae(function ({ index: e, reward: a, isAnimCanceled: s }) {
    const { model: l } = ye(),
      { isWin: i } = l.root.get(),
      o = Z.includes(a.name),
      c = ka.includes(a.name),
      _ = a.name == r.Crystal,
      u = a.name == r.Credits,
      m = o || c || "ls_progress_point" == a.name,
      b = o || (c && "ls_progress_point" !== a.name),
      f = Ie(pe.REWARD, i).delay + 300 * e,
      p = i ? { ...we[je.MAIN_REWARD_WIN] }.duration : { ...we[je.MAIN_REWARD_LOSE] }.duration,
      h = L(
        { currencySize: t.large, rewardSize: n.Small },
        {
          medium: { currencySize: t.large, rewardSize: n.Small },
          large: { currencySize: t.extraLarge, rewardSize: n.Big },
        },
      ),
      g = _e(a),
      v = d({ contentId: g?.contentId ?? 0, args: g?.args, resId: g?.resId });
    return (0, Pe.jsxs)("div", {
      className: Sa,
      ...v,
      children: [
        m &&
          (0, Pe.jsx)("div", {
            className: (0, be.default)(Da, _ && Ba, u && Ta, a.name == r.Gold && Aa),
            children: (0, Pe.jsx)(Ca, {
              delay: f,
              duration: p,
              isCanceled: s,
              isFormatted: !0,
              currentNumber: parseInt(a.value),
              onStart: () => x.sound("ev_last_stand_pbs_screen_points_start"),
              onRest: () => x.sound("ev_last_stand_pbs_screen_points_end"),
            }),
          }),
        b
          ? (0, Pe.jsx)(y, { size: h.currencySize, type: a.name })
          : (0, Pe.jsx)(k, {
              name: a.name,
              value: m ? void 0 : de(a),
              special: a.overlayType,
              image: oe(a, h.rewardSize),
              valueType: ue(a.name),
              size: h.rewardSize,
              className: (0, be.default)(Pa, !m && Ea),
            }),
      ],
    });
  }),
  qa = "Rewards_f200efc9",
  Ha = "Rewards_reward_1a8854f",
  Wa = "Rewards_rewardsWrapper_f865bce0",
  $a = "Rewards_textWrapper_8ade3d92",
  Ma = "Rewards_text_7a613bb5",
  za = "Rewards_text__banned_269e6c90",
  Ga = "Rewards_base__win_405577a5",
  Oa = "Rewards_smoke_38b48210",
  Va = "Rewards_container_1c98b40e",
  Fa = R.strings.last_stand_battle_results.ribbon,
  Ua = (e, a) => (e ? (a ? Fa.banRecord() : Fa.ban()) : Fa.noReward()),
  Ka = ae(function ({ isAnimCanceled: e }) {
    const { model: a } = ye(),
      { isWin: s, newRecord: t } = a.root.get(),
      { banType: n } = a.playerInfo.get(),
      l = a.computes.getRewardsLength(),
      r = n !== Le.NotBanned,
      i = l > 0,
      o = Ie(pe.REWARD, s).delay;
    return (0, Pe.jsx)("div", {
      className: (0, be.default)(qa, s && Ga),
      children: (0, Pe.jsx)("div", {
        className: Ha,
        children: i
          ? (0, Pe.jsx)("div", {
              className: Wa,
              children: f(a.rewards.get(), (a, t) =>
                (0, me.createElement)(
                  te,
                  {
                    ...Ie(pe.REWARD, s),
                    delay: o + 150 * t,
                    isCanceled: e,
                    key: `${a.name}_${t}`,
                    className: Va,
                    onStart: () => x.sound(re),
                  },
                  (0, Pe.jsx)(La, { index: t, isAnimCanceled: e, reward: a }),
                ),
              ),
            })
          : (0, Pe.jsxs)("div", {
              className: $a,
              children: [
                (0, Pe.jsx)("div", { className: Oa }),
                (0, Pe.jsx)("div", { className: (0, be.default)(Ma, r && za), children: Ua(r, t) }),
              ],
            }),
      }),
    });
  }),
  Ya = (function (e) {
    return (
      (e.Kills = "kills"),
      (e.Damage = "damage"),
      (e.Assist = "assist"),
      (e.Blocked = "blocked"),
      (e.Place = "place"),
      (e.Keys = "keys"),
      e
    );
  })({}),
  Xa = {
    base: "SortHelper_9d778842",
    base__active: "SortHelper_base__active_dbd69244",
    base__selected: "SortHelper_base__selected_123b8b20",
    line: "SortHelper_line_f7ffaa44",
    arrow: "SortHelper_arrow_920be1c0",
    base__desc: "SortHelper_base__desc_af12aed1",
  },
  Ja = "vehicle",
  Qa = "damage";
function Za({
  onClick: e,
  className: a,
  isSelected: s,
  isEnabled: t,
  sortDirection: n,
  column: l,
  children: r,
}) {
  return (0, Pe.jsxs)("div", {
    className: (0, be.default)(
      Xa.base,
      t && Xa.base__active,
      a,
      s && Xa.base__selected,
      Xa[`base__${as[n]}`],
    ),
    onClick: () => {
      t && (e(l), x.click());
    },
    onMouseEnter: () => {
      t && x.highlight();
    },
    children: [
      r,
      s && t && (0, Pe.jsx)("div", { className: Xa.arrow }),
      s && (0, Pe.jsx)("div", { className: Xa.line }),
    ],
  });
}
var es = [l, $, o, "SPG", h],
  as = (function (e) {
    return ((e[(e.desc = 1)] = "desc"), (e[(e.asc = -1)] = "asc"), e);
  })({}),
  [ss, ts] = I()(
    ({ observableModel: e }) => {
      const a = A.box(Ya.Place),
        s = A.box(1),
        t = {
          root: e.object(),
          team: e.array("team", []),
          visibleColumns: e.array("columnSettings.visibleColumns"),
        },
        n = E(
          () =>
            f(t.team.get(), Q)
              .slice()
              .sort((e, t) => {
                const n = String(a) === Ya.Place ? -1 * Number(s) : Number(s);
                return "vehicle" === String(a)
                  ? e.vehicle.vehicleType === t.vehicle.vehicleType
                    ? n *
                      String(e.vehicle.vehicleShortName)
                        .toLocaleLowerCase()
                        .localeCompare(String(t.vehicle.vehicleShortName).toLocaleLowerCase())
                    : n * (es.indexOf(e.vehicle.vehicleType) - es.indexOf(t.vehicle.vehicleType))
                  : n * (t.stats[a] - e.stats[a]);
              }),
          { equals: b },
        );
      return { ...t, sortBy: a, sortDirection: s, computes: { getSortedTeam: n } };
    },
    ({ externalModel: e, model: a }) => ({
      setSortBy: S((e) => {
        (e === a.sortBy.get()
          ? a.sortDirection.set(-1 * a.sortDirection.get())
          : a.sortDirection.set(1),
          a.sortBy.set(e));
      }),
      sendFriendRequest: e.createCallback(
        (e, a, s) => ({ playerId: e, userName: a, clanAbbrev: s }),
        "onSendFriendRequest",
      ),
      sendPlatoonInvitation: e.createCallback(
        (e, a) => ({ playerId: e, userName: a }),
        "onSendPlatoonInvitation",
      ),
      removeFromBlacklist: e.createCallback(
        (e, a) => ({ playerId: e, userName: a }),
        "onRemoveFromBlacklist",
      ),
    }),
  ),
  ns = (function (e) {
    return ((e.TabWindow = "tabWindow"), (e.LeaderBoard = "leaderBoard"), e);
  })({}),
  ls = (0, me.createContext)(ns.TabWindow),
  rs = {
    children: "CellDecorator_children_baf4b143",
    base: "CellDecorator_8e41db2a",
    base__keys: "CellDecorator_base__keys_a3370dfb",
    base__actions: "CellDecorator_base__actions_6350e0fb",
    base__tabWindow: "CellDecorator_base__tabWindow_3990bbbe",
    base__currentPlayer: "CellDecorator_base__currentPlayer_4db8f1fd",
    base__player: "CellDecorator_base__player_d5652c4a",
    base__stats: "CellDecorator_base__stats_a3370dfb",
    base__buffs: "CellDecorator_base__buffs_3e76b04",
    base__damage: "CellDecorator_base__damage_c1078d6a",
    base__vehicle: "CellDecorator_base__vehicle_b5c0999b",
    base__vehicleIcon: "CellDecorator_base__vehicleIcon_d2d1ac28",
    base__statsLarge: "CellDecorator_base__statsLarge_b5c0999b",
    base__kills: "CellDecorator_base__kills_b5c0999b",
  },
  is = (function (e) {
    return (
      (e.Player = "player"),
      (e.Stats = "stats"),
      (e.Vehicle = "vehicle"),
      (e.VehicleIcon = "vehicleIcon"),
      (e.Keys = "keys"),
      (e.Actions = "actions"),
      (e.Damage = "damage"),
      (e.Kills = "kills"),
      e
    );
  })({});
function os({ cellStyle: e, bordered: a = !1, isCurrentPlayer: s, children: t }) {
  const n = (0, me.useContext)(ls);
  return (0, Pe.jsx)("div", {
    className: (0, be.default)(
      rs.base,
      rs[`base__${e}`],
      rs[`base__${n}`],
      s && rs.base__currentPlayer,
    ),
    lang: R.strings.settings.LANGUAGE_CODE(),
    children: (0, Pe.jsx)("div", { className: rs.children, children: t }),
  });
}
var ds = "Divider_80a19f4b",
  cs = (0, me.forwardRef)(function ({ classNames: e, className: a, ...s }, t) {
    return (0, Pe.jsx)("div", {
      ...s,
      ref: t,
      className: J(ds, e?.base, a),
      children: (0, Pe.jsx)(_, {
        className: e?.image,
        width: "100%",
        height: "100%",
        path: "post_battle.row_divider",
        fit: "cover",
      }),
    });
  }),
  _s = {
    backgroundHelper: "RowDecorator_backgroundHelper_2e26df7b",
    base: "RowDecorator_9c2cbad3",
    base__header: "RowDecorator_base__header_abc85b28",
    base__currentPlayer: "RowDecorator_base__currentPlayer_c096c296",
    overlay: "RowDecorator_overlay_d9e1001c",
    divider: "RowDecorator_divider_1658ecef",
    headerDivider: "RowDecorator_headerDivider_d597113e",
    childrenWrapper: "RowDecorator_childrenWrapper_6deceacc",
    base__defaultText: "RowDecorator_base__defaultText_aac40ec7",
    base__goldText: "RowDecorator_base__goldText_aac40ec7",
    base__disable: "RowDecorator_base__disable_aac40ec7",
    base__goldBg: "RowDecorator_base__goldBg_aac40ec7",
  };
function us({ children: e }) {
  return (0, Pe.jsxs)("div", {
    className: (0, be.default)(_s.base, _s.base__header),
    children: [
      (0, Pe.jsx)("div", { className: (0, be.default)(_s.backgroundHelper) }),
      (0, Pe.jsx)("div", { className: _s.childrenWrapper, children: e }),
      (0, Pe.jsx)("div", {
        className: _s.overlay,
        children: (0, Pe.jsx)(cs, { className: _s.headerDivider }),
      }),
    ],
  });
}
var ms = {
    base: "HeaderIcon_d7f54b6b",
    base__hoverEnabled: "HeaderIcon_base__hoverEnabled_1ee11e98",
    base__highlighted: "HeaderIcon_base__highlighted_a21a50f4",
    base__squad_small: "HeaderIcon_base__squad_small_63ecb0d8",
    base__buffs: "HeaderIcon_base__buffs_f96ed88e",
    icon: "HeaderIcon_icon_35ac5787",
  },
  bs = (function (e) {
    return (
      (e.Assist = "assist"),
      (e.Blocked = "blocked"),
      (e.Damage = "damage"),
      (e.Kills = "kills"),
      (e.SquadSmall = "squad_small"),
      (e.Vehicle = "vehicle"),
      (e.Souls = "souls"),
      (e.Place = "place"),
      (e.Keys = "keys"),
      e
    );
  })({}),
  fs = (0, me.memo)(function ({
    icon: e,
    className: a,
    isHighlighted: s = !1,
    isHoverEnabled: t = !1,
  }) {
    return (0, Pe.jsx)("div", {
      className: (0, be.default)(
        ms.base,
        s && ms.base__highlighted,
        t && ms.base__hoverEnabled,
        ms[`base__${e}`],
        a,
      ),
      children: (0, Pe.jsx)("div", {
        className: ms.icon,
        style: {
          backgroundImage: `url('${R.images.last_stand.gui.maps.icons.common.stats.c_32x32.$dyn(e)}')`,
        },
      }),
    });
  }),
  ys = {
    base: "HeaderRow_9af02515",
    text: "HeaderRow_text_f68ca11b",
    text__tabWindow: "HeaderRow_text__tabWindow_f2f594eb",
    cell: "HeaderRow_cell_8a6dfec5",
    squad: "HeaderRow_squad_935f56a9",
    vehicle: "HeaderRow_vehicle_14e4dbf7",
    border: "HeaderRow_border_871a1365",
    upperLine: "HeaderRow_upperLine_648f954e",
    iconBorder: "HeaderRow_iconBorder_37a55ff9",
    actions: "HeaderRow_actions_a19b825a",
  },
  ps = (e) => {
    switch (e) {
      case Ja:
        return is.VehicleIcon;
      case Qa:
        return is.Damage;
    }
    return is.Stats;
  },
  hs = (e, a) => {
    const s = R.strings.last_stand_tooltips.teamList.$dyn(e),
      t = {
        contentId:
          R.views.common.tooltip_window.simple_tooltip_content.SimpleTooltipContent("resId"),
        decoratorId: R.views.common.tooltip_window.tooltip_window.TooltipWindow("resId"),
        args: { header: "", body: "" },
      };
    return (
      a === ns.LeaderBoard
        ? ((t.args.header = s.$dyn("header")), (t.args.body = s.$dyn("body")))
        : (t.args.body = s.$dyn("header")),
      t
    );
  },
  xs = (0, me.memo)(function ({
    visibleColumns: e,
    sortBy: a = Ya.Place,
    sortDirection: s,
    onSortChanged: t,
    tableType: n,
    sortEnabled: l,
  }) {
    const r = (0, me.useContext)(ls),
      i = (0, me.useCallback)(
        (e) => {
          t && t(e);
        },
        [t],
      ),
      o = e.map((e) => e);
    o.unshift(Ja);
    const d = n === ns.LeaderBoard;
    return (0, Pe.jsxs)(us, {
      children: [
        (0, Pe.jsx)(os, {
          cellStyle: is.Player,
          children: (0, Pe.jsxs)("div", {
            className: ys.base,
            children: [
              (0, Pe.jsx)(w, {
                body: R.strings.last_stand_tooltips.teamList.squad.header(),
                children: (0, Pe.jsx)("div", {
                  children: (0, Pe.jsx)(fs, { icon: bs.SquadSmall, className: ys.squad }),
                }),
              }),
              (0, Pe.jsx)(w, {
                body: R.strings.last_stand_tooltips.teamList.name.header(),
                children: (0, Pe.jsx)("span", {
                  className: (0, be.default)(ys.text, ys[`text__${r}`]),
                  children: R.strings.last_stand_battle_results.teamList.teammates(),
                }),
              }),
            ],
          }),
        }),
        (0, Pe.jsx)(os, {
          cellStyle: is.Actions,
          children: (0, Pe.jsx)(w, {
            header: R.strings.last_stand_tooltips.teamList.actions.header(),
            body: R.strings.last_stand_tooltips.teamList.actions.body(),
            children: (0, Pe.jsx)("div", {
              className: ys.actions,
              children: R.strings.last_stand_battle_results.teamList.actions(),
            }),
          }),
        }),
        o.map((e) =>
          (0, Pe.jsx)(
            os,
            {
              cellStyle: ps(e),
              bordered: !0,
              children: (0, Pe.jsx)(v, {
                ...hs(e, n),
                children: (0, Pe.jsx)("div", {
                  className: (0, be.default)(ys.cell, ys[`cell__${n}`]),
                  children: (0, Pe.jsx)(Za, {
                    isSelected: d && a === e,
                    sortDirection: s,
                    column: e,
                    onClick: i,
                    isEnabled: l,
                    children: (0, Pe.jsx)(fs, {
                      icon: e,
                      isHighlighted: d && a === e,
                      isHoverEnabled: d && a !== e,
                      className: ys[`${e}`],
                    }),
                  }),
                }),
              }),
            },
            e,
          ),
        ),
        (0, Pe.jsx)("div", { className: ys.upperLine }),
      ],
    });
  }),
  gs = "InteractionControls_146f6573",
  vs = "InteractionControls_control_2beca3f5",
  Ns = "InteractionControls_button_5ec72fb9",
  Rs = "InteractionControls_icon_cf51d582",
  Is = "InteractionControls_icon__addFriend_382e2b7b",
  js = "InteractionControls_icon__friendSent_41931811",
  ws = "InteractionControls_icon__friend_a14815f9",
  Cs = "InteractionControls_icon__platoonCanMade_a89f038a",
  Ss = "InteractionControls_icon__platoonSent_af35adbd",
  Ds = "InteractionControls_icon__platoonDone_684bbfd2",
  Bs = "InteractionControls_icon__platoonUnavailable_f10b79f3",
  As = "InteractionControls_icon__menu_4472d150",
  Ts = "InteractionControls_iconWrapper_75bdbe8d",
  Ps = (e) => {
    (e.stopPropagation(), e.preventDefault());
  },
  Es = {
    blacklisted: {
      icon: "InteractionControls_icon__friendBlacklist_7a788b92",
      tooltipBody:
        R.strings.last_stand_tooltips.battleResult.interaction.friend.removeFromBlacklist(),
      isButton: !0,
      isDisabled: !1,
    },
    friend: {
      icon: ws,
      tooltipBody: R.strings.last_stand_tooltips.battleResult.interaction.friend.friend(),
      isButton: !0,
      isDisabled: !0,
    },
    requestSent: {
      icon: js,
      tooltipBody: R.strings.last_stand_tooltips.battleResult.interaction.friend.inviteSent(),
      isButton: !1,
      isDisabled: !1,
    },
    default: {
      icon: Is,
      tooltipBody: R.strings.last_stand_tooltips.battleResult.interaction.friend.sendInvite(),
      isButton: !0,
      isDisabled: !1,
    },
  },
  ks = {
    platoonSent: {
      icon: Ss,
      tooltipBody: R.strings.last_stand_tooltips.battleResult.interaction.platoon.platoonSent(),
      isButton: !1,
      isDisabled: !1,
    },
    platoonDone: {
      icon: Ds,
      tooltipBody: R.strings.last_stand_tooltips.battleResult.interaction.platoon.platoonDone(),
      isButton: !0,
      isDisabled: !0,
    },
    platoonUnavailable: {
      icon: Bs,
      tooltipBody:
        R.strings.last_stand_tooltips.battleResult.interaction.platoon.platoonUnavailable(),
      isButton: !1,
      isDisabled: !1,
    },
    platoonCanMade: {
      icon: Cs,
      tooltipBody: R.strings.last_stand_tooltips.battleResult.interaction.platoon.platoonCanMade(),
      isButton: !0,
      isDisabled: !1,
    },
  },
  Ls = ae(function ({
    className: e,
    isInFriendList: a,
    playerId: s,
    userName: t,
    clanAbbrev: n,
    vehicleCD: l,
    clientArenaIdx: r,
    isBlacklisted: i,
    isFriendRequestSent: o,
    isPlatoonRequestCanMade: d,
    isPlatoonRequestInSquad: c,
    isPlatoonRequestSent: _,
  }) {
    const {
        controls: { sendFriendRequest: u, removeFromBlacklist: m, sendPlatoonInvitation: b },
      } = ts(),
      f = ((e, a, s) => (e ? "blacklisted" : a ? "requestSent" : s ? "friend" : "default"))(
        i,
        o,
        a,
      ),
      y = ((e, a, s) =>
        s ? "platoonSent" : e && !a ? "platoonCanMade" : a ? "platoonDone" : "platoonUnavailable")(
        d,
        c,
        _,
      ),
      p = (0, me.useCallback)(
        (e) => {
          (Ps(e), "blacklisted" === f && m(s, t), "default" === f && u(s, t, n));
        },
        [u, m, f, s, t, n],
      ),
      h = (0, me.useCallback)(
        (e) => {
          (Ps(e), "platoonCanMade" === y && b(s, t));
        },
        [b, y, s, t],
      ),
      x = (0, me.useMemo)(() => ({ body: ks[y].tooltipBody }), [y]),
      g = C(
        (0, me.useMemo)(
          () => ({
            args: { playerId: s, userName: t, clanAbbrev: n, clientArenaIdx: r, vehicleCD: l },
          }),
          [s, t, n, r, l],
        ),
      ),
      v = (0, me.useCallback)((e) => {
        Ps(e);
      }, []);
    return (0, Pe.jsxs)("div", {
      className: (0, be.default)(gs, e),
      children: [
        (0, Pe.jsx)(w, {
          body: Es[f].tooltipBody,
          children: (0, Pe.jsx)("div", {
            className: vs,
            children: Es[f].isButton
              ? (0, Pe.jsx)(G, {
                  size: G.sizes.small,
                  theme: G.themes.secondary,
                  className: Ns,
                  disabled: Es[f].isDisabled,
                  onClick: p,
                  autoAlignContent: !1,
                  children: (0, Pe.jsx)("div", { className: (0, be.default)(Rs, Es[f].icon) }),
                })
              : (0, Pe.jsx)("div", {
                  className: Ts,
                  children: (0, Pe.jsx)("div", { className: (0, be.default)(Rs, Es[f].icon) }),
                }),
          }),
        }),
        (0, Pe.jsx)(w, {
          ...x,
          children: (0, Pe.jsx)("div", {
            className: vs,
            children: ks[y].isButton
              ? (0, Pe.jsx)(G, {
                  size: G.sizes.small,
                  theme: G.themes.secondary,
                  className: Ns,
                  disabled: ks[y].isDisabled,
                  onClick: h,
                  autoAlignContent: !1,
                  children: (0, Pe.jsx)("div", { className: (0, be.default)(Rs, ks[y].icon) }),
                })
              : (0, Pe.jsx)("div", {
                  className: Ts,
                  children: (0, Pe.jsx)("div", { className: (0, be.default)(Rs, ks[y].icon) }),
                }),
          }),
        }),
        (0, Pe.jsx)(w, {
          body: R.strings.last_stand_tooltips.battleResult.interaction.menu(),
          children: (0, Pe.jsx)("div", {
            children: (0, Pe.jsx)("div", {
              className: vs,
              ...g,
              onMouseDown: (e) => {
                0 === e.button && g.onMouseDown({ ...e, button: 2 });
              },
              children: (0, Pe.jsx)(G, {
                size: G.sizes.small,
                theme: G.themes.secondary,
                className: Ns,
                onClick: v,
                autoAlignContent: !1,
                children: (0, Pe.jsx)("div", { className: (0, be.default)(Rs, As) }),
              }),
            }),
          }),
        }),
      ],
    });
  }),
  qs = (0, me.memo)(function ({
    bgColor: e,
    textColor: a,
    children: s,
    playerId: t,
    userName: n,
    vehicleCD: l,
    isCurrentPlayer: r,
    clanAbbrev: i,
    clientArenaIdx: o,
    isAlive: d,
    isReady: c,
  }) {
    const _ = C(
      (0, me.useMemo)(
        () => ({
          args: { playerId: t, userName: n, clanAbbrev: i, clientArenaIdx: o, vehicleCD: l },
          disabled: r,
        }),
        [t, n, i, o, l, r],
      ),
    );
    return (0, Pe.jsxs)("div", {
      className: (0, be.default)(
        _s.base,
        e && _s[`base__${e}Bg`],
        a && _s[`base__${a}Text`],
        r && _s.base__currentPlayer,
        (!c || !d) && _s.base__disable,
      ),
      ..._,
      children: [
        (0, Pe.jsx)("div", { className: _s.backgroundHelper }),
        (0, Pe.jsx)("div", { className: _s.childrenWrapper, children: s }),
        (0, Pe.jsx)(cs, { className: _s.divider }),
      ],
    });
  }),
  Hs = {
    base: "PlayerInfo_c13516d9",
    base__withBadge: "PlayerInfo_base__withBadge_d7f77396",
    nickName: "PlayerInfo_nickName_7b81bced",
    nickName__withSquad: "PlayerInfo_nickName__withSquad_7cb67087",
    userName: "PlayerInfo_userName_1962969c",
    base__tabWindow: "PlayerInfo_base__tabWindow_56d02918",
    userName__withBadge: "PlayerInfo_userName__withBadge_a8d4a0ad",
    name: "PlayerInfo_name_20d67aee",
    base__currentPlayer: "PlayerInfo_base__currentPlayer_56d02918",
    clanTag: "PlayerInfo_clanTag_c2c71134",
    squad: "PlayerInfo_squad_dd98248",
    squad__highContrast: "PlayerInfo_squad__highContrast_628621d0",
    squad__defaultAlly: "PlayerInfo_squad__defaultAlly_507bf2dc",
    squadNum: "PlayerInfo_squadNum_632446e3",
    banIcon: "PlayerInfo_banIcon_56491f35",
    banIcon__warned: "PlayerInfo_banIcon__warned_1c18ebaa",
    banIcon__banned: "PlayerInfo_banIcon__banned_732735b5",
  },
  Ws = { [ns.TabWindow]: "default", [ns.LeaderBoard]: "default" };
function $s({ user: e, squadNum: a, isOwnSquad: s = !1, banType: t, isCurrentPlayer: n }) {
  const l = (0, me.useContext)(ls),
    r = Ws[l],
    i = R.images.last_stand.gui.maps.icons.common.teamList.squad.$dyn(r),
    o = a > 0;
  return (0, Pe.jsxs)("div", {
    className: (0, be.default)(
      Hs.base,
      Hs[`base__${l}`],
      n && Hs.base__currentPlayer,
      e.badge.badgeID && Hs.base__withBadge,
    ),
    children: [
      o &&
        (0, Pe.jsx)("div", {
          className: (0, be.default)(
            Hs.squad,
            Hs[`squad__${r}`],
            s && "default" === r && Hs.squad__defaultAlly,
          ),
          style: { backgroundImage: `url('${i.$dyn(s ? "ally" : "other")}')` },
          children: (0, Pe.jsx)("div", { className: Hs.squadNum, children: a }),
        }),
      (0, Pe.jsxs)("div", {
        className: (0, be.default)(Hs.nickName, o && Hs.nickName__withSquad),
        children: [
          t !== Le.NotBanned &&
            (0, Pe.jsx)(w, {
              ...(() => {
                if (t === Le.NotBanned) return { body: void 0, header: void 0 };
                const e = R.strings.last_stand_tooltips.teamList.$dyn(t);
                return n
                  ? { body: e.$dyn("self").$dyn("body"), header: e.$dyn("header") }
                  : { body: e.$dyn("body"), header: e.$dyn("header") };
              })(),
              children: (0, Pe.jsx)("div", {
                className: (0, be.default)(Hs.banIcon, Hs[`banIcon__${t}`]),
              }),
            }),
          (0, Pe.jsx)("div", {
            className: Hs.name,
            children: (0, Pe.jsx)(X, {
              ...e,
              igrType: e.igrType,
              badge: e.badge,
              userNameClassName: (0, be.default)(
                Hs.userName,
                e.badge.badgeID && Hs.userName__withBadge,
              ),
              suffixBadge: e.suffixBadge,
              clanTagClassName: Hs.clanTag,
            }),
          }),
        ],
      }),
    ],
  });
}
var Ms = {
    base: "StatValueDecorator_49276f9",
    base__max: "StatValueDecorator_base__max_9ad2cb6a",
    crown: "StatValueDecorator_crown_94f6c06b",
    crown__gold: "StatValueDecorator_crown__gold_702e5240",
    base__currentPlayer: "StatValueDecorator_base__currentPlayer_5170dfab",
    crown__silver: "StatValueDecorator_crown__silver_14f41da8",
    crown__bronze: "StatValueDecorator_crown__bronze_60a3d8e7",
    amount: "StatValueDecorator_amount_5c9f9597",
  },
  zs = ["gold", "silver", "bronze"],
  Gs = (0, me.memo)(function ({
    current: e,
    isMax: a,
    column: s,
    tableType: t,
    isCrowned: n,
    isCurrentPlayer: l,
  }) {
    const r = D(e, 1);
    return (0, Pe.jsxs)("div", {
      className: (0, be.default)(Ms.base, l && Ms.base__currentPlayer, a && Ms.base__max),
      children: [
        n &&
          (0, Pe.jsx)("div", {
            className: (0, be.default)(
              Ms.crown,
              t === ns.LeaderBoard && s === Ya.Place && Ms[`crown__${zs[e - 1]}`],
            ),
          }),
        (0, Pe.jsx)("span", { className: Ms.amount, children: r }),
      ],
    });
  }),
  Os = "VehicleInfo_30590fa0",
  Vs = "VehicleInfo_label_70315f59",
  Fs = "VehicleInfo_premiumIGR_aca7dde6",
  Us = "VehicleInfo_vehType_af7fa755",
  Ks = ae(function ({ vehicleShortName: e, vehicleType: a, tags: s }) {
    return (0, Pe.jsxs)("div", {
      className: Os,
      children: [
        (0, Pe.jsx)(q, { size: z.x48x48, type: a, className: Us }),
        ca(s, "premiumIGR") && (0, Pe.jsx)("div", { className: Fs }),
        (0, Pe.jsx)(F, { text: e, classMix: Vs, isTruncationAvailable: !0, isTooltipEnable: !0 }),
      ],
    });
  }),
  Ys = ae(function ({
    playerId: e,
    rowStyle: a,
    isCurrentPlayer: s,
    isOwnSquad: t,
    squadNum: n,
    user: l,
    vehicle: r,
    banType: i,
    stats: o,
    columnsMaxValue: d,
    visibleColumns: c,
    isReady: _,
    isPlatoonRequestSent: u,
    isInFriendList: m,
    isPlatoonRequestCanMade: b,
    isPlatoonRequestInSquad: f,
    isFriendRequestSent: y,
    isBlacklisted: p,
    tableType: h,
    isAlive: x,
  }) {
    const { model: g } = ts(),
      { clientArenaIdx: v, contextMenuPlayerId: N } = g.root.get(),
      R = (e) => {
        switch (e) {
          case Ja:
            return is.VehicleIcon;
          case Qa:
            return is.Damage;
        }
        return is.Stats;
      },
      I = 0 === e || !s;
    return (0, Pe.jsxs)(qs, {
      ...a,
      playerId: e,
      userName: l.userName,
      vehicleCD: r.vehicleCD,
      clanAbbrev: l.clanAbbrev,
      isCurrentPlayer: s,
      isReady: _,
      clientArenaIdx: v,
      contextMenuPlayerId: N,
      isAlive: h !== ns.TabWindow || x,
      children: [
        (0, Pe.jsx)(os, {
          cellStyle: is.Player,
          isCurrentPlayer: s,
          children: (0, Pe.jsx)($s, {
            user: l,
            squadNum: n,
            isOwnSquad: t,
            banType: i,
            isCurrentPlayer: s,
          }),
        }),
        (0, Pe.jsx)(os, {
          cellStyle: is.Actions,
          isCurrentPlayer: s,
          children:
            I &&
            (0, Pe.jsx)(Ls, {
              clientArenaIdx: v,
              clanAbbrev: l.clanAbbrev,
              vehicleCD: r.vehicleCD,
              playerId: e,
              userName: l.userName,
              isBlacklisted: p,
              isFriendRequestSent: y,
              isInFriendList: m,
              isPlatoonRequestCanMade: b,
              isPlatoonRequestInSquad: f,
              isPlatoonRequestSent: u,
            }),
        }),
        (0, Pe.jsx)(os, { cellStyle: is.Vehicle, children: (0, Pe.jsx)(Ks, { ...r }) }),
        c.map((e) => {
          const a = e === Ya.Place ? 1 === o[e] : d[e] === o[e] && o[e] > 0,
            t = !o[Ya.Damage];
          return (0, Pe.jsx)(
            os,
            {
              cellStyle: R(e),
              children: (0, Pe.jsx)(Gs, {
                tableType: h,
                column: e,
                current: o[e],
                isMax: a,
                isCrowned: !t && (e === Ya.Place ? o[e] < 4 : a),
                isCurrentPlayer: s,
              }),
            },
            e,
          );
        }),
      ],
    });
  }),
  Xs = (function (e) {
    return ((e.Default = "default"), (e.Red = "red"), (e.Gold = "gold"), e);
  })({}),
  Js = (function (e) {
    return ((e.Default = "default"), (e.Gold = "gold"), e);
  })({}),
  Qs = "TeamList_81df03aa",
  Zs = (e) => ({
    bgColor: e.isCurrentPlayer ? Xs.Gold : Xs.Default,
    textColor: e.isCurrentPlayer || e.isOwnSquad ? Js.Gold : Js.Default,
  }),
  et = ae(function ({ className: e, isSortable: a = !1, tableType: s = ns.TabWindow }) {
    const { model: t, controls: n } = ts(),
      l = t.sortDirection.get(),
      r = t.sortBy.get(),
      i = t.computes.getSortedTeam(),
      o = f(t.visibleColumns.get(), Q),
      d = (0, me.useCallback)(
        (e) => {
          n.setSortBy(e);
        },
        [n],
      ),
      c = {};
    return (
      o.forEach((e) => {
        const a = f(t.team.get(), (a) => a.stats[e]);
        c[e] = Math.max(...a);
      }),
      (0, Pe.jsx)("div", {
        className: (0, be.default)(Qs, e),
        children: (0, Pe.jsxs)(ls.Provider, {
          value: s,
          children: [
            (0, Pe.jsx)(xs, {
              visibleColumns: o,
              sortEnabled: a,
              onSortChanged: d,
              sortBy: r,
              sortDirection: l,
              tableType: s,
            }),
            i.map((e) =>
              (0, me.createElement)(Ys, {
                ...e,
                rowStyle: Zs(e),
                columnsMaxValue: c,
                key: e.id,
                visibleColumns: o,
                isHoverEnabled: s === ns.LeaderBoard,
                tableType: s,
              }),
            ),
          ],
        }),
      })
    );
  });
function at(e) {
  return (0, Pe.jsx)(et, { ...e });
}
var st = (0, me.memo)(function (e) {
    const { resId: a, ...s } = e;
    return (0, Pe.jsx)(P, {
      children: (0, Pe.jsx)(ss, {
        options: (0, me.useMemo)(() => ({ rootId: a }), [a]),
        children: (0, Pe.jsx)(at, { ...s }),
      }),
    });
  }),
  tt = "TeamResults_6c23d5d4",
  nt = "TeamResults_table_8049bec6",
  lt = function () {
    return (0, Pe.jsx)("div", {
      className: tt,
      children: (0, Pe.jsx)("div", {
        className: nt,
        children: (0, Pe.jsx)(st, {
          resId: R.aliases.last_stand.shared.TeamStats("resId"),
          tableType: ns.LeaderBoard,
          isSortable: !0,
        }),
      }),
    });
  },
  rt = "BattleResultApp_bgWrapper_c41f5b7d",
  it = "BattleResultApp_vignette_a2378442",
  ot = "BattleResultApp_e15a7f4d",
  dt = "BattleResultApp_closeBtn_a294eb07",
  ct = "BattleResultApp_bg_f4fbe486",
  _t = "BattleResultApp_containerLeftSide_7c0c82fc",
  ut = "BattleResultApp_block_58e1b143",
  mt = "BattleResultApp_block__isRight_b9410de0",
  bt = "BattleResultApp_playerInfo_a042e518",
  ft = "BattleResultApp_battleInfo_3797679c",
  yt = "BattleResultApp_ribbon_fedbedec",
  pt = "BattleResultApp_ribbon_win_7d093e61",
  ht = "BattleResultApp_buttonWrapper_7593d24e",
  xt = "BattleResultApp_button_364f0502",
  gt = "BattleResultApp_backBlock_ee577774",
  vt = "BattleResultApp_gradient_ea0586e1",
  Nt = "BattleResultApp_base__lose_c41f5b7d",
  Rt = "BattleResultApp_base__win_c41f5b7d",
  It = R.images.last_stand.gui.maps.icons.backgrounds.battle_result,
  jt = ae(function () {
    const { model: e, controls: a } = ye(),
      { isWin: s, difficultyLevel: t } = e.root.get(),
      n = e.computes.getRewardsLength() > 0;
    (M(c.ESCAPE, a.close), M(c.ENTER, a.close));
    const [l, r] = (0, me.useState)(!1),
      [i, o] = (0, me.useState)(N("rem")),
      [d, _] = (0, me.useState)(!1);
    ((0, me.useEffect)(() => {
      const e = () => {
        (2030 < i.width ? _(!0) : _(!1), o(N("rem")));
      };
      (e(), O(e), H(e));
    }, [i.width]),
      (0, me.useEffect)(() => {
        const e = () => {
          r(!0);
        };
        return (
          window.addEventListener("keydown", e),
          () => {
            window.removeEventListener("keydown", e);
          }
        );
      }, []));
    const u = L(
      { size: G.sizes.extraSmall },
      {
        medium: { size: G.sizes.small },
        large: { size: G.sizes.medium },
        extraLarge: { size: G.sizes.large },
      },
    );
    return (0, Pe.jsxs)("div", {
      className: (0, be.default)(ot, s ? Rt : Nt),
      onClick: () => r(!0),
      children: [
        (0, Pe.jsx)("div", {
          className: rt,
          children: (0, Pe.jsxs)(te, {
            ...Ie(pe.BG, s),
            isCanceled: l,
            children: [
              (0, Pe.jsx)("div", {
                className: ct,
                style: {
                  backgroundImage: `url(${s ? It.$dyn(`victory_${t}`) : It.$dyn(`defeat_${t}`)})`,
                },
              }),
              (0, Pe.jsx)("div", { className: it }),
            ],
          }),
        }),
        (0, Pe.jsx)("div", {
          className: _t,
          children: (0, Pe.jsxs)("div", {
            className: (0, be.default)(ut, d && mt),
            children: [
              (0, Pe.jsx)("div", { className: vt }),
              (0, Pe.jsx)(la, { isAnimCanceled: l }),
              (0, Pe.jsxs)(te, {
                ...Ie(pe.RIBBON, s),
                isCanceled: l,
                children: [
                  n && (0, Pe.jsx)("div", { className: (0, be.default)(yt, s && pt) }),
                  (0, Pe.jsx)("div", { className: gt }),
                  (0, Pe.jsx)(Ka, { isAnimCanceled: l }),
                ],
              }),
              (0, Pe.jsx)(te, {
                ...Ie(pe.TEAM_RESULTS, s),
                isCanceled: l,
                children: (0, Pe.jsx)(lt, {}),
              }),
            ],
          }),
        }),
        (0, Pe.jsx)(te, {
          ...Ie(pe.BATTLE_INFO, s),
          isCanceled: l,
          className: ft,
          children: (0, Pe.jsx)(ke, {}),
        }),
        (0, Pe.jsx)(te, {
          ...Ie(pe.PLAYER_INFO, s),
          isCanceled: l,
          className: bt,
          children: (0, Pe.jsx)(Ra, {}),
        }),
        (0, Pe.jsx)(te, {
          ...Ie(pe.BUTTON, s),
          isCanceled: l,
          className: ht,
          children: (0, Pe.jsx)(G, {
            className: xt,
            onClick: a.close,
            size: u.size,
            children: R.strings.last_stand_lobby.common.yes(),
          }),
        }),
        (0, Pe.jsx)(W, { className: dt, onClose: a.close }),
      ],
    });
  });
T((0, Pe.jsx)(B, { children: (0, Pe.jsx)(fe, { children: (0, Pe.jsx)(jt, {}) }) }));
