import {
  A as e,
  M as t,
  Y as s,
  g as a,
  j as r,
  k as n,
  mt as c,
  n as o,
  rt as i,
  st as l,
  ut as p,
  y as _,
} from "../../chunks/lib.js";
import "../../chunks/_wg-global-styles.js";
import { n as m } from "../../chunks/enums.js";
import { r as d } from "../../chunks/vendor.js";
var [u, g] = t()(({ observableModel: e }) => {
    const t = { root: e.object(), rewards: e.array("rewards") };
    return {
      ...t,
      computes: {
        isAttachment: r.primitive(() => t.rewards.get()[0]?.value.productType === m.ATTACHMENT),
      },
    };
  }, i),
  v = "Status_text_7a4f1433",
  x = "Status_text__column_30d8e61f",
  h = "Status_dateRange_6692af16",
  j = "Status_timer_cc0b6c0f",
  b = s(),
  N = "full",
  f = "numeric",
  A = { [N]: c.DayMonthFull, [f]: c.DayMonthNumeric },
  w = d(() => {
    const { model: e } = g(),
      { state: t, startDate: s, endDate: r } = e.root.get(),
      n = l,
      c = Math.floor(Date.now() / 1e3);
    switch (t) {
      case "announce":
      case "intro":
        return (0, b.jsx)(_, {
          className: p(v, x),
          text: R.strings.resource_well.tooltips.eventBanner.status.announce(),
          upgradeLegacy: !0,
          params: {
            dateRange: (0, b.jsx)(_, {
              className: h,
              text: R.strings.resource_well.tooltips.eventBanner.status.dateRange(),
              upgradeLegacy: !0,
              params: { startDate: n(s, A[N]), endDate: n(r, A[N]) },
            }),
          },
        });
      case "inProgress":
        return (0, b.jsx)(_, {
          className: v,
          text: R.strings.resource_well.tooltips.eventBanner.status.inProgress(),
          upgradeLegacy: !0,
          params: {
            timer: (0, b.jsx)(a, {
              size: a.size.x24x24,
              type: a.type.accent,
              start: Math.max(r - c, 0),
              format: a.format.default,
            }),
          },
        });
      case "inactive":
        return (0, b.jsx)(_, {
          className: p(v, x),
          text: R.strings.resource_well.tooltips.eventBanner.status.inactive(),
          upgradeLegacy: !0,
          params: {
            timer: (0, b.jsx)(a, {
              size: a.size.x24x24,
              type: a.type.cooldown,
              start: Math.max(s - c, 0),
              format: a.format.default,
              className: j,
            }),
          },
        });
    }
  }),
  y = {
    base: "App_db75b9f1",
    eventImage: "App_eventImage_f31d7d88",
    base__announce: "App_base__announce_0",
    base__intro: "App_base__intro_0",
    base__inactive: "App_base__inactive_0",
    content: "App_content_c24ac1af",
    content__top: "App_content__top_874b59ea",
    content__bottom: "App_content__bottom_663c34c6",
    title: "App_title_ac7abb8d",
    paragraph: "App_paragraph_ec5a23b3",
    divider: "App_divider_629b2bb7",
    status: "App_status_59a9c25",
  },
  B = d(() => {
    const { model: e } = g(),
      { state: t } = e.root.get(),
      s = e.rewards.get(),
      a = s[0]?.value.vehicleName,
      r = s[1]?.value.vehicleName ?? null,
      n = e.computes.isAttachment()
        ? R.strings.resource_well.tooltips.eventBanner.description.singleVehicleAttachment()
        : R.strings.resource_well.tooltips.eventBanner.description.singleVehicle();
    return (0, b.jsxs)("div", {
      className: p(y.base, y[`base__${t}`]),
      children: [
        (0, b.jsx)("div", { className: y.eventImage }),
        (0, b.jsx)("div", {
          className: p(y.content, y.content__top),
          children: (0, b.jsx)("div", {
            className: y.title,
            children: R.strings.resource_well.tooltips.eventBanner.title(),
          }),
        }),
        (0, b.jsxs)("div", {
          className: p(y.content, y.content__bottom),
          children: [
            (0, b.jsx)("div", {
              className: y.paragraph,
              children:
                a && r && a !== r
                  ? (0, b.jsx)(_, {
                      text: R.strings.resource_well.tooltips.eventBanner.description.severalVehicles(),
                      params: { vehicleName1: a, vehicleName2: r },
                      upgradeLegacy: !0,
                    })
                  : (0, b.jsx)(_, { text: n, params: { vehicleName: a }, upgradeLegacy: !0 }),
            }),
            (0, b.jsx)("div", { className: y.divider }),
            (0, b.jsx)("div", { className: y.status, children: (0, b.jsx)(w, {}) }),
          ],
        }),
      ],
    });
  });
e(
  (0, b.jsx)(n, {
    children: (0, b.jsx)(u, {
      children: (0, b.jsx)(o, {
        children: (0, b.jsx)(o.Decorator, { children: (0, b.jsx)(B, {}) }),
      }),
    }),
  }),
);
