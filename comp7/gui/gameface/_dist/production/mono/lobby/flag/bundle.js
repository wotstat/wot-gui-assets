import { r as s } from "../chunks/rolldown-runtime.js";
import {
  Cr as e,
  Kr as o,
  Na as i,
  Ss as a,
  Tr as r,
  _i as n,
  fi as t,
  hi as c,
  pi as m,
  wr as p,
} from "../chunks/lib.js";
import "../chunks/_wg-global-styles.js";
import { i as l } from "../chunks/vendor.js";
/* empty css               */ import { s as d, v as u } from "../chunks/common.js";
var [v, _] = n()(({ observableModel: s }) => {
    const e = {
        ...s.primitives(["winStatus", "isLeave"]),
        achievements: s.arrayClone("achievements"),
      },
      o = c.primitive(() => "win" === e.winStatus.get() && !e.isLeave.get());
    return { ...e, computes: { isWin: o } };
  }),
  b = "App_cb654453",
  h = "App_flag_4ed23b16",
  f = "App_flag__hidden_8afb9008",
  g = s(i(), 1),
  j = o("Flag", b);
var w = l(function () {
  const s = r(),
    { model: o } = _();
  return (0, g.jsx)(j, {
    className: b,
    children: (0, g.jsx)(e, {
      loop: !0,
      autoplay: !0,
      className: a(h, s.location !== d[u.overview] && f),
      src: String(
        o.computes.isWin()
          ? R.videos.comp7.no_epic_victory_ribbon()
          : R.videos.comp7.no_epic_defeat_draw_ribbon(),
      ),
    }),
  });
});
t(
  new m()
    .addWithProps(p, { context: "model.router" })
    .add(v)
    .render((0, g.jsx)(w, {})),
);
