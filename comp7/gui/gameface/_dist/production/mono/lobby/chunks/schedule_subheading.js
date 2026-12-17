import { r as s } from "./rolldown-runtime.js";
import {
  $r as e,
  Er as a,
  Es as t,
  Hr as o,
  Na as n,
  O as r,
  ds as i,
  ls as m,
  us as d,
  ws as l,
} from "./lib.js";
import { a as c, i as x } from "./vendor.js";
import { n as p } from "./schedule_model.js";
import { t as g } from "./use_server_time_polling.js";
import { t as j } from "./get_season_name.js";
l();
var f = (s) => {
    const e = Math.floor(s);
    return {
      totalSecondsLeft: e,
      seconds: Math.floor(e % 60),
      minutes: Math.floor(e / 60) % 60,
      hours: Math.floor((e / 3600) % 24),
      totalDays: Math.floor(e / 86400),
    };
  },
  h = s(n()),
  u = (s, e, a = t.ShortDate) => ({
    startDate: (0, h.jsx)(r, { datetime: s, format: a }),
    endDate: (0, h.jsx)(r, { datetime: e, format: a }),
  }),
  _ = (s, e, a) => {
    const t = e - a,
      n = ((s, e) => f(s - e))(e, a);
    return t >= 604800
      ? (0, h.jsx)(o, { text: `${R.strings.comp7_ext.season.range()}`, binding: u(s, e) })
      : t >= 86400
        ? (0, h.jsx)(o, { text: R.strings.comp7_ext.season.daysLeft(), binding: n })
        : t >= 3600
          ? (0, h.jsx)(o, { text: R.strings.comp7_ext.season.hoursLeft(), binding: n })
          : t >= 60
            ? (0, h.jsx)(o, { text: R.strings.comp7_ext.season.minutesLeft(), binding: n })
            : t >= 1
              ? (0, h.jsx)(o, { text: R.strings.comp7_ext.season.secondsLeft(), binding: n })
              : void 0;
  },
  v = s(c()),
  N = "ActiveSeasonState_7be3b725",
  S = "ActiveSeasonState_calendarIcon_59b8982c",
  b = "ActiveSeasonState_divider_82fcaca5",
  T = ({
    startTimestamp: s,
    endTimestamp: a,
    currentTimestamp: t,
    seasonName: o,
    tooltipId: n = "",
    hasSeasonName: r = !0,
    classNames: i,
  }) =>
    (0, h.jsx)(e, {
      args: { tooltipId: n },
      isEnabled: Boolean(n),
      children: (0, h.jsxs)("div", {
        className: N,
        children: [
          (0, h.jsx)("div", { className: (0, v.default)(S, i?.calendarIcon) }),
          r && (0, h.jsxs)(h.Fragment, { children: [j(o), (0, h.jsx)("div", { className: b })] }),
          _(s, a, t),
        ],
      }),
    }),
  I = "ScheduleSubheading_6a634a68",
  L = x(({ className: s, classNames: e, hasSeasonName: t = !0 }) => {
    const { model: o, controls: n } = p(),
      r = o.season.startTimestamp.get(),
      i = o.season.endTimestamp.get(),
      m = o.season.serverTimestamp.get(),
      d = o.season.name.get();
    return (
      g(m, i, n.pollServerTime),
      (0, h.jsx)("div", {
        className: (0, v.default)(I, s),
        children:
          m < i
            ? (0, h.jsx)("div", {
                className: e?.activeSeasonState,
                children: (0, h.jsx)(T, {
                  startTimestamp: r,
                  endTimestamp: i,
                  currentTimestamp: m,
                  seasonName: d,
                  tooltipId: o.root.get().tooltipId,
                  hasSeasonName: t,
                  classNames: e?.scheduleClassNames,
                }),
              })
            : (0, h.jsx)(a, {
                text: R.strings.comp7_ext.season.over(),
                binding: { seasonName: j(d) },
              }),
      })
    );
  });
export { u as n, L as t };
