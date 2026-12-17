import { r as e } from "./rolldown-runtime.js";
import {
  Gn as s,
  Hi as t,
  Oi as a,
  Vi as o,
  _r as n,
  ao as r,
  bo as i,
  co as c,
  do as l,
  dr as d,
  i as m,
  io as p,
  n as _,
  oo as u,
  po as g,
  r as h,
  ro as x,
  so as b,
  t as f,
  ur as T,
  xi as v,
} from "./lib.js";
import { s as N } from "./vendor.js";
var w = (function (e) {
  return ((e.News = "news"), (e.ShopPromo = "shopPromo"), (e.None = "none"), e);
})({});
(w.News, w.News, w.ShopPromo, Math.floor(Date.now() / 1e3));
var y = {
    getter: d({
      type: w.News,
      description:
        "Watch very interesting video, with very long, very very interesting and meaningful description!",
      isVideo: !0,
      image: "https://pie-webbrg-cdn-stg.wgcdn.co/dcont/fb/image/whats_new_475x230_2.png",
    }),
    controls: () => t(o("onClick", "onClose")),
  },
  [j, C] = T("TeaserModel")(
    ({ observableModel: e }) =>
      e.primitives([
        "type",
        "postCounter",
        "description",
        "text",
        "isVideo",
        "finishTime",
        "image",
      ]),
    ({ externalModel: e }) => ({
      onClick: e.createCallbackNoArgs("onClick"),
      onClose: e.createCallbackNoArgs("onClose"),
    }),
  ),
  k = e(g(), 1),
  W = {
    "media-wrapper": "Teaser_media-wrapper_3d4fdb7e",
    root: "Teaser_root_3d4fdb7e",
    imageWrapper: "Teaser_imageWrapper_901f1116",
    vignette: "Teaser_vignette_32737740",
    base: "Teaser_a2a96284",
    base__video: "Teaser_base__video_3d4fdb7e",
    contentWrapper: "Teaser_contentWrapper_b44f0d64",
    image: "Teaser_image_41628c29",
    base__newsType: "Teaser_base__newsType_3d4fdb7e",
    base__shopPromoType: "Teaser_base__shopPromoType_3d4fdb7e",
    title: "Teaser_title_f8c387e3",
    counter: "Teaser_counter_6afc9955",
    closeButton: "Teaser_closeButton_c46a88df",
    text: "Teaser_text_8e0a588c",
    bottomContent: "Teaser_bottomContent_eb7878d6",
    description: "Teaser_description_f7e0ddfc",
    extendedText: "Teaser_extendedText_286b5b73",
    countdown: "Teaser_countdown_40e45fc1",
  },
  M = v(),
  B = "Teaser:Base",
  E = N(function ({ className: e, classNames: t }) {
    const { model: o, controls: d } = C(),
      g = o.type.get() || w.News,
      T = o.postCounter.get(),
      v = o.text.get(),
      N = o.description.get(),
      y = o.finishTime.get(),
      j = o.isVideo.get(),
      E = o.image.get(),
      P = n(),
      S = i.resolve("strings");
    const V = (0, k.useCallback)(
        (e) => {
          (e.stopPropagation(), d.onClose());
        },
        [d],
      ),
      [$, A] = (0, k.useState)(null);
    (0, k.useLayoutEffect)(() => {
      let e;
      const s = x(c(y || 0), b());
      if (!y || s <= 0) return void A(null);
      const t = Math.floor(r.seconds(s)),
        o = u(c(y), p(1)) ? h.Extended : h.Long;
      if ((A({ duration: t, style: o }), o === h.Extended)) {
        const s = x(c(t + 1), p(1));
        e = setTimeout(() => A((e) => ({ ...e, style: h.Long })), Math.min(s, a));
      }
      return () => {
        e && (clearTimeout(e), (e = void 0));
      };
    }, [y]);
    const [L, I] = (0, k.useState)(null),
      [O, z] = (0, k.useState)(!1);
    return (
      (0, k.useEffect)(() => {
        const e = new Image();
        return (
          (e.src = E),
          (e.onload = () => {
            (I({ path: E, height: e.height, width: e.width }), z(!0));
          }),
          (e.onerror = () => {
            z(!0);
          }),
          () => {
            ((e.src = ""), I(null));
          }
        );
      }, [E]),
      O
        ? (0, M.jsxs)("div", {
            className: l(W.base, W[`base__${g}Type`], j && W.base__video, e),
            onClick: function (e) {
              (P.play("click", { target: B, original: e }), d.onClick());
            },
            onMouseEnter: function (e) {
              P.play("mouse-enter", { target: B, original: e });
            },
            children: [
              (0, M.jsx)("div", {
                className: l(W.contentWrapper, t?.contentWrapper),
                children: (0, M.jsx)("div", {
                  className: l(W.imageWrapper, t?.imageWrapper),
                  children:
                    L &&
                    (0, M.jsx)("div", {
                      className: l(W.image, t?.image),
                      style: {
                        backgroundImage: `url(${L.path})`,
                        height: `${L.height}rem`,
                        width: `${L.width}rem`,
                      },
                    }),
                }),
              }),
              (0, M.jsx)("div", { className: l(W.vignette, t?.vignette) }),
              (0, M.jsxs)("div", {
                className: l(W.contentWrapper, t?.contentWrapper),
                children: [
                  (0, M.jsxs)("div", {
                    className: l(W.title, t?.title),
                    children: [
                      S.readOrEmpty("menu.promo.teaser.title"),
                      Boolean(T) &&
                        T > 0 &&
                        (0, M.jsx)(m, {
                          className: l(W.counter, t?.counter),
                          value: T,
                          size: "small",
                        }),
                    ],
                  }),
                  (0, M.jsx)(f, {
                    type: "close",
                    side: "right",
                    classNames: { base: l(W.closeButton, t?.closeButton) },
                    onClick: V,
                    caption: "",
                  }),
                  v && (0, M.jsx)("div", { className: l(W.text, t?.text), children: v }),
                  (N || $) &&
                    (0, M.jsxs)("div", {
                      className: W.bottomContent,
                      children: [
                        N &&
                          (0, M.jsx)("div", {
                            className: l(W.description, t?.description),
                            children: (0, M.jsx)(s, {
                              classMix: W.extendedText,
                              text: N,
                              isTruncationAvailable: !0,
                            }),
                          }),
                        $ && (0, M.jsx)(_, { className: l(W.countdown, t?.countdown), ...$ }),
                      ],
                    }),
                ],
              }),
            ],
          })
        : null
    );
  });
function P({ className: e, classNames: s, ...t }) {
  return (0, M.jsx)(j, {
    ...t,
    mode: "real",
    mocks: y,
    children: (0, M.jsx)(E, { className: e, classNames: s }),
  });
}
export { P as default };
