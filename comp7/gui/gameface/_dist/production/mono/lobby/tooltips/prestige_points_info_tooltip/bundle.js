import { r as s } from "../../chunks/rolldown-runtime.js";
import { Br as e, Ho as i, K as a, Na as r, _i as t, fi as c } from "../../chunks/lib.js";
import "../../chunks/_wg-global-styles.js";
import { i as o } from "../../chunks/vendor.js";
var [p, l] = t("PrestigePointsInfoTooltipProvider")(
    ({ observableModel: s }) => ({ prestigePoints: s.dict("prestigePoints") }),
    i,
  ),
  n = "App_35c4289b",
  d = "App_header_aa4edbb",
  m = "App_icon_46913f51",
  h = "App_headerLabel_fac38708",
  _ = "App_descriptionLabel_d32a417a",
  j = "App_items_b72f85c1",
  x = "App_item_cb654453",
  b = "App_itemHeaderLabel_c6261d25",
  g = "App_itemDescriptionLabel_3d808df9",
  v = s(r(), 1),
  f = R.strings.comp7_ext.pbs.tooltip.prestigePointsInfoTooltip,
  A = ["causingDamage", "reconAssist", "battleAssist", "support", "tacticalActivity"],
  u = o(function () {
    const { model: s } = l();
    return (0, v.jsxs)("div", {
      className: n,
      children: [
        (0, v.jsxs)("div", {
          className: d,
          children: [
            (0, v.jsx)(e, {
              path: "R.images.comp7.gui.maps.icons.prestigePoints.s48x48",
              className: m,
            }),
            (0, v.jsx)("div", { className: h, children: f.header() }),
          ],
        }),
        (0, v.jsx)("div", { className: _, children: f.description() }),
        (0, v.jsx)("div", {
          className: j,
          children: A.map((e) =>
            (0, v.jsxs)(
              "div",
              {
                className: x,
                children: [
                  (0, v.jsx)("div", { className: b, children: s.prestigePoints.get(e) }),
                  (0, v.jsx)("div", { className: g, children: f.items[e]() }),
                ],
              },
              e,
            ),
          ),
        }),
        (0, v.jsx)("div", { children: f.footer() }),
      ],
    });
  });
c(
  (0, v.jsx)(p, {
    children: (0, v.jsx)(a, { children: (0, v.jsx)(a.Decorator, { children: (0, v.jsx)(u, {}) }) }),
  }),
);
