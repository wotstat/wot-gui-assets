import { r as e } from "../chunks/rolldown-runtime.js";
import { Hr as s, Na as l, Ur as o, _i as i, fi as c, ta as t, ws as a } from "../chunks/lib.js";
import "../chunks/_wg-global-styles.js";
import { a as r, i as n } from "../chunks/vendor.js";
/* empty css               */ import { t as d } from "../chunks/schedule_model.js";
import { t as m } from "../chunks/get_roman_levels.js";
import { t as h } from "../chunks/schedule_subheading.js";
a();
var [_, p] = i()(
    ({ observableModel: e }) => ({ root: e.object(), vehicleLevels: e.array("vehicleLevels") }),
    ({ externalModel: e }) => ({ close: e.createCallbackNoArgs("onClose") }),
  ),
  x = e(r(), 1),
  v = "HowToGetVehicles_3befc43e",
  j = "HowToGetVehicles_heading_f698099b",
  f = "HowToGetVehicles_items_9f75d953",
  g = "HowToGetVehicles_item_1ba81632",
  u = "HowToGetVehicles_title_62dbf737",
  b = "HowToGetVehicles_image_616e4275",
  N = e(l(), 1),
  k = ["tasks", "premium", "reserves"],
  w = ({ levelsStr: e, className: s }) =>
    (0, N.jsxs)("div", {
      className: (0, x.default)(v, s),
      children: [
        (0, N.jsx)("div", {
          className: j,
          children: o(R.strings.comp7_ext.noVehicles.howTo.title(), { levels: e }),
        }),
        (0, N.jsx)("div", {
          className: f,
          children: k.map((e) =>
            (0, N.jsxs)(
              "div",
              {
                className: g,
                children: [
                  (0, N.jsx)("div", {
                    className: b,
                    style: {
                      backgroundImage: `url(${R.images.comp7.gui.maps.icons.no_vehicles.$dyn(e)})`,
                    },
                  }),
                  (0, N.jsx)("div", {
                    className: u,
                    children: `${R.strings.comp7_ext.noVehicles.howTo.$dyn(e)}`,
                  }),
                ],
              },
              e,
            ),
          ),
        }),
      ],
    }),
  V = "App_8ff65439",
  A = "App_header_9ff1dc47",
  T = "App_content_8553dcb6",
  H = "App_iconContainer_27ee149e",
  $ = "App_icon_2fe1e624",
  y = "App_title_3d1094ed",
  G = "App_divider_9e3d1876",
  M = "App_text_51f38cc1",
  S = { context: "model.scheduleInfo" },
  C = n(() => {
    const { model: e, controls: l } = p(),
      { errorReason: o } = e.root.get();
    t(l.close);
    const i = m(e.vehicleLevels.get(), R.strings.comp7_ext.listSeparator());
    return (0, N.jsxs)("div", {
      className: V,
      children: [
        (0, N.jsx)("div", {
          className: A,
          children: (0, N.jsx)(d, { options: S, children: (0, N.jsx)(h, {}) }),
        }),
        (0, N.jsxs)("div", {
          className: T,
          children: [
            (0, N.jsx)("div", { className: H, children: (0, N.jsx)("div", { className: $ }) }),
            (0, N.jsx)(s, { text: `${R.strings.comp7_ext.noVehicles.title()}`, classMix: y }),
            (0, N.jsx)(s, {
              text: `${R.strings.comp7_ext.noVehicles.text.$dyn(o)}`,
              binding: { levels: i },
              classMix: M,
            }),
            (0, N.jsx)("div", { className: G }),
            (0, N.jsx)(w, { levelsStr: i }),
          ],
        }),
      ],
    });
  });
c((0, N.jsx)(_, { children: (0, N.jsx)(C, {}) }), { fullScreen: !0 });
