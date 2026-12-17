import {
  Bn as s,
  Fn as e,
  Hn as n,
  Mn as t,
  Nn as a,
  Pn as o,
  Rn as i,
  Un as r,
  Vn as c,
} from "./lib.js";
var u = "ls_progress_point",
  m = "boosterToken",
  l = (t, a = n.Small) => {
    switch (t.name) {
      case u:
        return `R.images.gui.maps.icons.quests.bonuses.${a}.ls_progress_point`;
      case "vehicles":
      case "items":
      case "premium":
      case "premium_plus":
        return `R.images.gui.maps.icons.quests.bonuses.${a}.${t.icon}`;
      case "ls_artefact":
        return `R.images.gui.maps.icons.quests.bonuses.${a}.video`;
      case "tokens":
        return `R.images.gui.maps.icons.quests.bonuses.${a}.${t.icon}`;
      case "battleToken":
        return `R.images.gui.maps.icons.missions.tokens.${a === n.Big ? "c_80x80" : "c_48x48"}.${t.icon}`;
      case m:
        return a === e.S400x300 || a === e.S296x222
          ? `R.images.last_stand.gui.maps.icons.boosters.${a}.${t.icon}`
          : `R.images.last_stand.gui.maps.icons.boosters.c_68x68.${t.icon}`;
    }
    return s(t, a);
  },
  p = (s) =>
    c(s.name) === r.MULTI && s.value.startsWith("x") ? s.value.replace("x", "") : s.value;
function g(s, n = e.Small) {
  const a = (function (s) {
    switch (s) {
      case e.S80x80:
        return e.Big;
      case e.S48x48:
        return e.Small;
      default:
        return s;
    }
  })(n);
  switch (s.name) {
    case u:
      return `R.images.gui.maps.icons.quests.bonuses.${a}.ls_progress_point`;
    case "vehicles":
    case "items":
    case "premium":
    case "premium_plus":
      return `R.images.gui.maps.icons.quests.bonuses.${a}.${s.icon}`;
    case "ls_artefact":
      return `R.images.gui.maps.icons.quests.bonuses.${a}.video`;
    case "tokens":
      return `R.images.gui.maps.icons.quests.bonuses.${a}.${s.icon}`;
    case "battleToken":
      return `R.images.gui.maps.icons.missions.tokens.${a}.${s.icon}`;
    case "dossier_badge":
      return `R.images.gui.maps.icons.quests.bonuses.badges.${(function (s) {
        switch (s) {
          case e.S600x450:
            return "c_600x450";
          case e.S400x300:
            return "c_400x300";
          case e.S296x222:
            return "c_296x222";
          case e.S232x174:
            return "c_232x174";
          case e.S180x135:
            return "c_220x220";
          case e.Big:
            return "c_80x80";
          case e.Small:
            return "c_48x48";
          default:
            return s;
        }
      })(a)}.${s.icon}`;
    case m:
      return n === e.S400x300 || n === e.S296x222
        ? `R.images.last_stand.gui.maps.icons.boosters.${n}.${s.icon}`
        : `R.images.last_stand.gui.maps.icons.boosters.c_68x68.${s.icon}`;
  }
  return t(s, n);
}
function _(s) {
  return (o(s.name) !== i.MULTI && "ls_progress_point" !== s.name) || !s.value.startsWith("x")
    ? s.value
    : s.value.replace("x", "");
}
function b(s) {
  return o(s);
}
function d(s, e) {
  return "boosterToken" === s.name
    ? {
        contentId: R.views.last_stand.mono.lobby.tooltips.booster_tooltip("resId"),
        disabled: !1,
        resId: e,
        args: { boosterName: s.userName },
      }
    : "ls_progress_point" === s.name
      ? {
          contentId: R.views.last_stand.mono.lobby.tooltips.points_tooltip("resId"),
          disabled: !1,
          resId: e,
        }
      : {
          ...a(
            { tooltipId: s.tooltipId },
            Number(s.tooltipContentId) ||
              R.views.common.tooltip_window.backport_tooltip_content.BackportTooltipContent(
                "resId",
              ),
          ),
          resId: e,
        };
}
function x(s, e) {
  return Math.min(s, e || 0);
}
export { g as a, _ as c, p as i, x as l, u as n, d as o, l as r, b as s, m as t };
