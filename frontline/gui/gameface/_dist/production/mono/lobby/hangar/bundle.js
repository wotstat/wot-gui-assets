const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f || (m.f = ["../chunks/lib.css", "../chunks/widget.css", "../chunks/entry_point.css"]),
) => i.map((i) => d[i]);
import { n as e, r as t } from "../chunks/rolldown-runtime.js";
import {
  $ as a,
  $a as s,
  $n as n,
  $r as r,
  $t as i,
  A as o,
  Aa as l,
  Ai as c,
  An as d,
  Ar as u,
  At as m,
  B as p,
  Bi as _,
  Br as h,
  Bt as g,
  Ca as f,
  Ci as v,
  Cn as b,
  Cr as x,
  Ct as y,
  D as C,
  Da as j,
  Di as w,
  Dn as N,
  Dr as I,
  Dt as k,
  E as S,
  Ea as P,
  Ei as E,
  En as M,
  Er as L,
  Et as A,
  F as T,
  Fa as D,
  Fn as B,
  Fr as O,
  Ft as V,
  G as H,
  Gi as $,
  Gn as z,
  Gt as F,
  H as W,
  Ha as q,
  Hi as Z,
  Ht as G,
  Ia as U,
  In as K,
  It as X,
  J as Y,
  Ja as J,
  Jn as Q,
  Jr as ee,
  Jt as te,
  K as ae,
  Ka as se,
  Ki as ne,
  Kn as re,
  Kt as ie,
  L as oe,
  La as le,
  Li as ce,
  Ln as de,
  Lr as ue,
  Lt as me,
  M as pe,
  Ma as _e,
  Mi as he,
  Mn as ge,
  Mr as fe,
  Mt as ve,
  N as be,
  Na as xe,
  Ni as ye,
  Nr as Ce,
  Nt as je,
  O as we,
  Oa as Ne,
  Oi as Ie,
  On as ke,
  Or as Se,
  Ot as Pe,
  P as Ee,
  Pa as Me,
  Pi as Le,
  Pn as Ae,
  Pt as Te,
  Q as De,
  Qa as Be,
  Qn as Oe,
  Qr as Ve,
  Qt as Re,
  Ri as He,
  Rn as $e,
  Rr as ze,
  Rt as Fe,
  Sa as We,
  Si as qe,
  Sn as Ze,
  Sr as Ge,
  St as Ue,
  Ta as Ke,
  Ti as Xe,
  Tn as Ye,
  Tr as Je,
  Tt as Qe,
  U as et,
  Ua as tt,
  Ur as at,
  Ut as st,
  V as nt,
  Va as rt,
  Vt as it,
  W as ot,
  Wa as lt,
  Wn as ct,
  Wt as dt,
  X as ut,
  Xn as mt,
  Xr as pt,
  Xt as _t,
  Y as ht,
  Yn as gt,
  Yr as ft,
  Yt as vt,
  Z as bt,
  Za as xt,
  Zn as yt,
  Zr as Ct,
  Zt as jt,
  _a as wt,
  _i as Nt,
  _n as It,
  _r as kt,
  _t as St,
  ai as Pt,
  an as Et,
  ar as Mt,
  at as Lt,
  ba as At,
  bi as Tt,
  bn as Dt,
  bo as Bt,
  br as Ot,
  bt as Vt,
  ci as Rt,
  cn as Ht,
  co as $t,
  cr as zt,
  ct as Ft,
  dn as Wt,
  do as qt,
  dt as Zt,
  ei as Gt,
  en as Ut,
  er as Kt,
  et as Xt,
  fa as Yt,
  fn as Jt,
  fo as Qt,
  fr as ea,
  ft as ta,
  ga as aa,
  gi as sa,
  gn as na,
  gr as ra,
  gt as ia,
  ha as oa,
  hi as la,
  hn as ca,
  ho as da,
  hr as ua,
  ht as ma,
  in as pa,
  ir as _a,
  it as ha,
  j as ga,
  ji as fa,
  jn as va,
  jr as ba,
  jt as xa,
  k as ya,
  ka as Ca,
  ki as ja,
  kn as wa,
  kr as Na,
  kt as Ia,
  ln as ka,
  lo as Sa,
  lr as Pa,
  lt as Ea,
  ma as Ma,
  mn as La,
  mt as Aa,
  ni as Ta,
  nn as Da,
  no as Ba,
  nr as Oa,
  nt as Va,
  oa as Ra,
  oi as Ha,
  on as $a,
  or as za,
  ot as Fa,
  pa as Wa,
  pi as qa,
  pn as Za,
  po as Ga,
  pr as Ua,
  q as Ka,
  qa as Xa,
  qt as Ya,
  ri as Ja,
  rn as Qa,
  rt as es,
  sn as ts,
  so as as,
  sr as ss,
  st as ns,
  ti as rs,
  tn as is,
  to as os,
  tr as ls,
  tt as cs,
  ua as ds,
  un as us,
  ur as ms,
  ut as ps,
  va as _s,
  vi as hs,
  vn as gs,
  vr as fs,
  vt as vs,
  wa as bs,
  wi as xs,
  wn as ys,
  wr as Cs,
  wt as js,
  xa as ws,
  xi as Ns,
  xn as Is,
  xt as ks,
  ya as Ss,
  yi as Ps,
  yn as Es,
  yr as Ms,
  yt as Ls,
  z as As,
  za as Ts,
  zi as Ds,
  zn as Bs,
  zt as Os,
} from "../chunks/lib.js";
import "../chunks/_wg-global-styles.js";
import { a as Vs, i as Rs, o as Hs, s as $s } from "../chunks/vendor.js";
import { n as zs, t as Fs } from "../chunks/event_banner_state.js";
import { n as Ws, t as qs } from "../chunks/level_badge.js";
var [Zs, Gs] = ms("HeroTankModelProvider")((e) => {
    const { observableModel: t } = e;
    return { ...t.primitives(["name", "type"]), heroTankMarker: t.object("heroTankMarker") };
  }, U),
  [Us, Ks] = ms("SpaceInteractionModel")(U, ({ externalModel: e }) => ({
    sceneWrapper: {
      onMoveSpace: e.createCallback((e) => e, "onMoveSpace"),
      onMouseOver3dScene: e.createCallback((e) => e, "onMouseOver3dScene"),
    },
  })),
  Xs = "role",
  Ys = "type",
  Js = "tier",
  Qs = "nations",
  en = {
    lightTank: "menu.carousel_tank_filter.lightTank",
    mediumTank: "menu.carousel_tank_filter.mediumTank",
    heavyTank: "menu.carousel_tank_filter.heavyTank",
    SPG: "menu.carousel_tank_filter.SPG",
    "AT-SPG": "menu.carousel_tank_filter.AT_SPG",
    tier: "tank_carousel_filter.popover.label.levels",
    assault: "menu.carousel_tank_filter.assault",
    sniper: "menu.carousel_tank_filter.sniper",
    support: "menu.carousel_tank_filter.support",
    universal: "menu.carousel_tank_filter.universal",
    break: "menu.carousel_tank_filter.break",
    scout: "menu.carousel_tank_filter.scout",
    germany: "menu.nations.germany",
    france: "menu.nations.france",
    china: "menu.nations.china",
    japan: "menu.nations.japan",
    uk: "menu.nations.uk",
    czech: "menu.nations.czech",
    usa: "menu.nations.usa",
    sweden: "menu.nations.sweden",
    poland: "menu.nations.poland",
    italy: "menu.nations.italy",
    ussr: "menu.nations.ussr",
    bonus: "tank_carousel_filter.tooltip.bonus.header",
    favorite: "tank_carousel_filter.tooltip.favorite.header",
    premium: "tank_carousel_filter.tooltip.premium.header",
    elite: "tank_carousel_filter.tooltip.elite.header",
    crystals: "tank_carousel_filter.tooltip.crystals.header",
    canInstallAttachments: "menu.carousel_tank_filter.canInstallAttachments",
    own3DStyle: "menu.carousel_tank_filter.own3DStyle",
    rented: "tank_carousel_filter.tooltip.rented.header",
    clanRented: "tank_carousel_filter.tooltip.clanRented.header",
    isCommonProgression: "tank_carousel_filter.tooltip.isCommonProgression.header",
    freeXpReserve: "tank_carousel_filter.tooltip.freeXpReserve.header",
  },
  tn = {
    type: "vehicleTypes",
    role: "role",
    tier: "tier",
    nations: "nations",
    bonus: "bonus",
    favorite: "favorite",
    premium: "premium",
    elite: "elite",
    crystals: "crystals",
    canInstallAttachments: "customization.canInstallAttachments",
    own3DStyle: "customization.own3DStyle",
    rented: "rented",
    clanRented: "clanRented",
    isCommonProgression: "isCommonProgression",
    freeXpReserve: "freeXpReserve",
  },
  an = "isCommonProgression",
  sn = [ge.assault, ge.universal, ge.break, ge.sniper, ge.scout, ge.support],
  nn = [
    "bonus",
    "favorite",
    "premium",
    "elite",
    "crystals",
    "freeXpReserve",
    "canInstallAttachments",
    "own3DStyle",
    "rented",
  ],
  rn = [Bs.lightTank, Bs.mediumTank, Bs.heavyTank, Bs["AT-SPG"], Bs.SPG],
  on = He(1, 12, D),
  ln = "vehicle_types",
  cn = "nations",
  dn = "levels",
  un = "specials",
  mn = "battle_pass",
  pn = { heavy_tank: wa, medium_tank: va, light_tank: d, at_spg: N };
function _n(e, t) {
  return (
    "isCommonProgression" === e &&
    t.status !== Ye.UNSUITABLE_TO_QUEUE &&
    t.bpProgress < t.maxBpScore
  );
}
function hn(e, t, a, s) {
  switch (t) {
    case "elite":
      return e.includes("premium") || (s && s.elite && !a.premium);
    case "premium":
      return a.premium || (e.includes("elite") && s && s.elite);
    case "bonus":
      return s && s.bonusMultiplier >= 2;
    case "favorite":
      return a.favorite;
    case "crystals":
      return a.crystalEarning;
    case "rented":
      return !0;
    case "canInstallAttachments":
      return a.canInstallAttachments;
    case "freeXpReserve":
      return a.freeXpReserve;
    case "own3DStyle":
      return s && s.own3DStyle;
    case "event":
    case "funRandom":
      return a.isSuitableVehicle;
    default:
      return !1;
  }
}
var gn = {
  [dn]: (e, t) => !e.levels || e.levels.includes(`level_${t.level}`),
  [cn]: (e, t) => !e.nations || e.nations.includes(ct(t.nationId)),
  [ln]: (e, t) => !e.vehicle_types || e.vehicle_types.includes(t.type),
};
function fn(e, t, a) {
  let s = !1;
  const n = e.specials ?? [];
  for (const r of n)
    if ("rented" !== r) {
      if (!hn(n, r, t, a)) return !1;
    } else s = !0;
  if (!s && B(t) && !a?.fromWotPlus) return !1;
  if (a && e.battle_pass && e.battle_pass.length > 0)
    for (const r of e.battle_pass) if (!_n(r, a)) return !1;
  for (const r of Object.keys(e)) if (r in gn && !gn[r](e, t)) return !1;
  return ((e, t) => {
    const a = ke(t.role);
    let s = !1;
    for (const n of Object.keys(pn))
      if (n in e && ((s = !0), e[n].some((e) => e.includes(a)))) return !0;
    return !s;
  })(e, t);
}
function vn(e, { shortName: t, fullName: a }) {
  const s = e.toLowerCase();
  return !(s.length > 0 && !t.toLowerCase().includes(s) && !a.toLowerCase().includes(s));
}
function bn(e, t, a) {
  const s = e[t] ?? [],
    n = { ...e };
  return (
    (n[t] = s.includes(a) ? s.filter((e) => e !== a) : [...s, a]),
    n[t].length > 0 || delete n[t],
    n
  );
}
function xn(e, t) {
  return "regular" === t.type
    ? bn(e, t.field, t.value)
    : Object.keys(pn).reduce((e, a) => {
        const s = pn[a].find((e) => e.includes(t.role));
        return s
          ? bn(
              e,
              a,
              (function (e, t) {
                return "at_spg" === e ? `role_ATSPG_${t}` : `role_${e[0].toUpperCase()}T_${t}`;
              })(a, s),
            )
          : e;
      }, e);
}
function yn(e, t, a, s) {
  if (a.favorite !== s.favorite) return a.favorite ? -1 : 1;
  const n = e[ct(a.nationId)] ?? 0,
    r = e[ct(s.nationId)] ?? 0;
  if (n !== r) return n - r;
  const i = t[a.type] ?? 0,
    o = t[s.type] ?? 0;
  return i !== o
    ? i - o
    : a.level !== s.level
      ? a.level - s.level
      : a.premium !== s.premium
        ? a.premium
          ? 1
          : -1
        : a.shortName.localeCompare(s.shortName);
}
var [Cn, jn] = ms("FilterVehiclesProvider")(
    ({ observableModel: e, readByPath: t }) => {
      function a(e) {
        try {
          return JSON.parse(e);
        } catch (t) {
          return (console.error(t), {});
        }
      }
      const { text_search: s, ...n } = a(t("filters")),
        r = { ...e.primitives(["defaultFilters"]) },
        i = Pa.structural(() => a(r.defaultFilters.get())),
        o = {
          ...e.primitives(["carouselRowCount"]),
          filters: Ra.box(n, { deep: !1 }),
          searchName: Ra.box(s?.[0] ?? ""),
          nations: e.arrayClone("nationsOrder"),
        };
      return {
        ...o,
        computes: {
          hasFilters: Pa.primitive(
            () => !E.structural(i(), o.filters.get()) || o.searchName.get().length > 0,
          ),
          nations: () => o.nations.get(),
          nationToIndex: Pa.shallow(() => o.nations.get().reduce((e, t, a) => ((e[t] = a), e), {})),
          default: i,
        },
      };
    },
    ({ cleanup: e, model: t, externalModel: a }) => {
      const s = a.createCallback((e) => e, "onSaveFilter");
      return (
        e(
          ne(() => {
            ((e, t) => {
              s({ filters: JSON.stringify({ ...e, text_search: t.length > 0 ? [t] : void 0 }) });
            })(t.filters.get(), t.searchName.get());
          }),
        ),
        {
          reset: $(() => {
            (t.filters.set(t.computes.default()), t.searchName.set(""));
          }),
          search: $((e) => {
            t.searchName.set(e);
          }),
          change: $((e) => {
            t.filters.set(xn(t.filters.get(), e));
          }),
          carouselTypeChange: a.createCallback((e) => ({ rowCount: e }), "onCarouselTypeChange"),
        }
      );
    },
  ),
  wn = t(Ga()),
  Nn = [Bs.lightTank, Bs.mediumTank, Bs.heavyTank, Bs["AT-SPG"], Bs.SPG].reduce(
    (e, t, a) => ((e[t] = a), e),
    {},
  ),
  [In, kn] = ms("VehicleStatisticsProvider")(({ observableModel: e }) => {
    const t = e.dict("statistics"),
      a = Pa.structural((e) => t.get(e));
    return { ids: Pa.primitive(() => t.keys), get: a };
  }),
  [Sn, Pn] = ms("VehiclesProvider")(
    ({ observableModel: e }) => {
      const t = { vehicles: e.dictRef("vehicles") };
      return {
        get: Pa.structural((e) => {
          if (-1 === e) return;
          const a = t.vehicles.get(e);
          if (!a) return void console.error(`Error getting vehicle with id: ${e}`);
          const s = (function (e) {
            try {
              const t = JSON.parse(e);
              return ((t.shortName = t.shortName.replace(/<img.+\/>/, "")), t);
            } catch (t) {
              throw (console.error(`Error parsing JSON for element ${e}:`, t), t);
            }
          })(a);
          return { ...s, imageKey: Ae(s.name) };
        }),
        has: Pa.primitive((e) => Boolean(t.vehicles.get(e))),
        ids: Pa.shallow(() => [...t.vehicles.keys.values()]),
        amount: Pa.primitive(() => t.vehicles.length),
        list: Pa.shallow(() => {
          let e = [];
          for (const [s, n] of t.vehicles.entries())
            try {
              e.push(JSON.parse(n.get()));
            } catch (a) {
              console.error(`Error parsing JSON for element ${s}:`, a);
            }
          return e;
        }),
      };
    },
    U,
    { useRequires: () => ({ statistics: kn() }) },
  ),
  [En, Mn] = ms("MyVehiclesProvider")(
    (e) => {
      const t = e.requires.statistic.model.ids,
        a = Pa.structural((a) => {
          if (t().has(a)) return e.requires.vehicles.model.get(a);
        }),
        s = Pa.shallow(() => {
          const a = [];
          for (const s of t().values()) {
            const t = e.requires.vehicles.model.get(s);
            t ? a.push(t) : console.warn(`No vehicle with id: ${s}`);
          }
          return a;
        });
      return { get: a, getAll: s, amount: Pa.primitive(() => s().length), ids: t };
    },
    U,
    { useRequires: () => ({ vehicles: Pn(), statistic: kn() }) },
  ),
  Ln = Bt.resolve("strings");
var An = ye(fa + he),
  Tn = () => `${Date.now().toString(16)}_${An(3)}`;
function Dn(e, t, a = 1) {
  const s = Ht(t, { count: a });
  return e.has(s) ? Dn(e, t, a + 1) : s;
}
function Bn(e = "", t = []) {
  return {
    title: "" !== e ? e : Ln.readOrEmpty("playlists.defaultName"),
    createdAt: Date.now(),
    modifiedAt: Date.now(),
    list: t,
  };
}
var On = (e) => ({ type: "ok", value: e }),
  Vn = (e, t) => ({ type: "error", error: { tag: e, msg: t } });
function Rn(e) {
  if ("ok" === e.type) return e.value;
}
var Hn = "delete",
  $n = "import",
  zn = gs({
    title: Ze(),
    createdAt: Is(It(), Za(), na(0)),
    modifiedAt: Is(It(), Za(), na(0)),
    list: Wt(Is(It(), Za())),
  }),
  Fn = Is(
    Ze(),
    b((e) => (e.length > 0 ? e : void 0)),
  ),
  Wn = "new",
  qn = "existing",
  Zn = gs({ id: Is(Ze(), ca(1)), playlistState: Es(ys([La(qn), La(Wn)])) }),
  [Gn, Un, { Context: Kn }] =
    (gs({ title: Ze() }),
    gs({
      titles: Is(
        Wt(Ze()),
        b((e) => new Set(e)),
      ),
    }),
    ms("PlaylistsProvider")(
      ({ requires: e, observableModel: t }) => {
        const a = t.dict("storage"),
          s = t.primitives(["selectedID", "enabled", "dirtyEdit"]),
          n = e.filters.model.computes.default,
          r = {
            vehicles: e.vehicles.model,
            myVehicles: e.myVehicles.model,
            enabled: s.enabled,
            selectedID: s.selectedID,
            nationsOrder: e.filters.model.nations,
            filters: Ra.box(n(), { deep: !1 }),
            searchName: Ra.box("", { deep: !1 }),
            edit: { initial: Ra.box(void 0, { deep: !1 }), dirty: s.dirtyEdit },
          },
          i = Pa.shallow(() => a.keys),
          o = Pa.primitive(() => Dt(Fn, r.selectedID.get())),
          l = Pa.structural((e) => {
            try {
              const t = a.get(e);
              if (!t) return On(void 0);
              const s = Dt(zn, JSON.parse(t)),
                n = new Set();
              for (const e of s.list)
                if ($e[e]) {
                  const t = $e[e].find((e) => Boolean(r.myVehicles.get(e.toString())));
                  n.add(t ?? e);
                } else n.add(e);
              return On({ ...s, list: [...n.values()] });
            } catch (t) {
              return (
                console.error(`Error getting playlist with ${e} id`, t),
                Vn("PARSE_ERROR", String(t))
              );
            }
          }),
          c = Pa.shallow(() =>
            Ca(i().values())
              .map((e) => l(e))
              .filter((e) => "ok" === e.type && void 0 !== e.value)
              .map((e) => e.value.title)
              .reduce((e, t) => e.add(t), new Set()),
          ),
          d = Pa.primitive((e) => {
            const t = l(e);
            if ("ok" !== t.type || void 0 === t.value)
              throw new Error(`Can't get playlist by id ${e}`);
            return t.value;
          }),
          u = Pa.structural((e) => {
            const t = l(e);
            if ("ok" === t.type && void 0 !== t.value) return { id: e, ...t.value };
          }),
          m = Pa.shallow(() =>
            Ca(i().values())
              .map((e) => u(e))
              .filter((e) => void 0 !== e)
              .toArray()
              .sort((e, t) => e.title.localeCompare(t.title))
              .map((e) => e.id),
          ),
          p = Pa.primitive(() => {
            const e = o();
            if (e) return u(e);
          }),
          _ = Pa.shallow(() => {
            const t = e.filters.model.computes.nationToIndex();
            return P(e.myVehicles.model.getAll(), (e, a) => yn(t, Nn, e, a));
          }),
          h = Pa.primitive((e) => {
            const t = u(e),
              a = f();
            if (void 0 === t || 0 === t.list.length) return;
            const s = new Set(t.list);
            for (let n = 0; n < a.length; n += 1) {
              const e = Number(a[n]?.id);
              if (w(e) && s.has(e)) return n;
            }
          }),
          g = Pa.primitive(
            () => !1 === E.structural(n(), r.filters.get()) || r.searchName.get().length > 0,
          ),
          f = Pa.shallow(() => {
            const t = r.filters.get(),
              a = _(),
              s = r.searchName.get();
            return a.filter((a) => !!vn(s, a) && fn(t, a, e.statistic.model.get(a.id)));
          }),
          v = Pa.primitive((t) => Boolean(e.statistic.model.get(t)?.elite)),
          b = Pa.shallow((t) => e.vehicles.model.get(t)?.imageKey),
          x = Pa.primitive(() => f().length),
          y = Pa.shallow(() => p()?.list.map(r.vehicles.get));
        return {
          ...r,
          current: p,
          titles: c,
          currentId: o,
          byIdUnsafe: d,
          byId: l,
          byIdFull: u,
          filtered: f,
          filteredAmount: x,
          defaultFilters: n,
          hasFilters: g,
          vehicleImage: b,
          currentVehicles: y,
          ids: i,
          sortedIds: m,
          isElite: v,
          firstAddedVehicleIndexByPlaylistId: h,
        };
      },
      ({ model: e, externalModel: t }) => {
        const a = t.createCallback(
            (e) => ({ id: e.id, data: JSON.stringify(e.initial), skipRedirect: e.skipRedirect }),
            "onCreate",
          ),
          s = t.createCallback((e) => ({ id: e }), "onSelect");
        return {
          filters: Z({
            update: (t) => {
              e.filters.set(xn(e.filters.get(), t));
            },
            reset: () => {
              (e.filters.set(e.defaultFilters()), e.searchName.set(""));
            },
            search: (t) => e.searchName.set(t),
            change: (t) => {
              e.filters.set(xn(e.filters.get(), t));
            },
          }),
          create: $((t) => {
            const { id: s = Tn(), vehicleIds: n = [], skipRedirect: r = !1 } = t ?? {};
            a({ id: s, initial: Bn(Dn(e.titles(), "playlists.defaultName"), n), skipRedirect: r });
          }),
          edit: {
            sendModify: t.createCallback(
              (e, t) => ({ id: e, data: JSON.stringify(t) }),
              "onModify",
            ),
            setDirty: t.createCallback((e) => ({ value: e }), "onSetDirtyEdit"),
          },
          select: $((t = "") => {
            (e.selectedID.set(t), s(t));
          }),
          save: t.createCallback((e) => ({ id: e }), "onSave"),
          exit: t.createCallback((e) => ({ id: e }), "onDiscard"),
          goToAboutVehicle: t.createCallback((e) => ({ intCD: e }), "onGoToAboutVehicle"),
          openImport: t.createCallback(
            $(() => ({
              type: $n,
              params: JSON.stringify({ titles: Array.from(e.titles().values()) }),
            })),
            "openImportConfirm",
          ),
          openDeleteConfirm: t.createCallback(
            (e, t) => ({ id: e, type: Hn, params: JSON.stringify({ title: t }) }),
            "openDeleteConfirm",
          ),
        };
      },
      { useRequires: () => ({ vehicles: Pn(), myVehicles: Mn(), filters: jn(), statistic: kn() }) },
    )),
  Xn = () => (0, wn.useContext)(Kn),
  Yn = "pending",
  Jn = "readyToSelect",
  Qn = "disabled",
  [er, tr] = ms("VehiclesInventoryProvider")(
    (e) => {
      const t = e.observableModel.primitives([
          "freeSlotsCount",
          "defaultSlotPrice",
          "slotPrice",
          "slotPriceCurrency",
          "recoverableVehicleCount",
          "currentVehicleIntCD",
          "currentVehicleInventoryId",
          "hasDiscont",
          "bpEntityValid",
          "bpStatus",
          "telecomRentStatus",
        ]),
        a = Ra.box([], { deep: !1 }),
        s = { intCD: t.currentVehicleIntCD, inventoryId: t.currentVehicleInventoryId },
        n = Pa.shallow(() => {
          const t = s.intCD.get();
          return e.requires.vehicles.model.get(t);
        }),
        r = Pa.shallow((t) => {
          if (void 0 === t) return;
          const a = s.intCD.get();
          return -1 === a ? e.requires.vehicles.model.get(t) : e.requires.vehicles.model.get(a);
        }),
        i = Pa.shallow(() => {
          const t = s.intCD.get();
          return e.requires.statistic.model.get(t);
        }),
        o = Pa.primitive(() => -1 !== s.intCD.get()),
        l = Pa.shallow((e) => f(e, (e) => c.get(String(e)))),
        c = e.requires.myVehicles.model,
        d = Pa.structural(() => e.requires.vehicles.model.list().filter((e) => e.rent.isRented)),
        u = Pa.primitive(() =>
          e.requires.vehicles.model.list().some((t) => {
            const a = e.requires.statistic.model.get(t.vehicleId);
            if (a) return "inPrebattle" === a.status;
          }),
        ),
        m = Pa.primitive(() => {
          const t = [...c.getAll()],
            a = e.requires.filters.model.computes.nationToIndex();
          return (t.sort((e, t) => yn(a, Nn, e, t)), t);
        });
      return (
        e.cleanup(
          ne(() => {
            const t = e.requires.filters.model.filters.get(),
              s = e.requires.filters.model.searchName.get(),
              n = e.requires.playlists?.model.current(),
              r = c.ids(),
              i = (n ? l(n.list) : m()).filter(
                (a) =>
                  !1 !== r.has(a.id) &&
                  !!fn(t, a, e.requires.statistic.model.get(a.id)) &&
                  vn(s, a),
              );
            ds(() => a.set(i));
          }),
        ),
        {
          vehicles: e.requires.myVehicles.model,
          vehicle: r,
          selectedVehicle: n,
          isVehicleSelected: o,
          selectedVehicleStatistics: i,
          accumulateByIds: l,
          rentVehiclesList: d,
          prebattleModeActive: u,
          current: {
            intCD: t.currentVehicleIntCD,
            inventoryId: t.currentVehicleInventoryId,
            amount: Pa.primitive(() => a.get().length),
            list: () => a.get(),
            ids: Pa.shallow(() => a.get().map((e) => e.id)),
            playlist: e.requires.playlists ? e.requires.playlists.model.current : () => {},
          },
          slots: {
            free: t.freeSlotsCount,
            price: {
              defaultValue: t.defaultSlotPrice,
              value: t.slotPrice,
              currency: t.slotPriceCurrency,
            },
            recover: t.recoverableVehicleCount,
            discount: t.hasDiscont,
          },
          bpState: { active: t.bpEntityValid, status: t.bpStatus },
          telecomRentStatus: t.telecomRentStatus,
        }
      );
    },
    (e) => ({
      select: e.externalModel.createCallback((e) => ({ id: e }), "onSelect"),
      buySlot: e.externalModel.createCallbackNoArgs("onBuySlot"),
      goBuyVehicle: e.externalModel.createCallbackNoArgs("onGoBuyVehicle"),
      goRecoverVehicle: e.externalModel.createCallbackNoArgs("onGoRecoverVehicle"),
      selectTelecomRentalVehicle: e.externalModel.createCallbackNoArgs(
        "onSelectTelecomRentalVehicle",
      ),
    }),
    {
      useRequires: () => ({
        myVehicles: Mn(),
        vehicles: Pn(),
        statistic: kn(),
        filters: jn(),
        playlists: Xn(),
      }),
    },
  ),
  [ar, sr, { Context: nr }] = ms("ManageableVehiclePlaylistsModel")(
    (e) => {
      const t = {
          ...e.observableModel.primitives({ intCD: "vehicleId" }),
          displayedVehicleId: Ra.box(-1),
          changesInPlaylistSelection: Ra.set(new Set()),
        },
        a = Pa.shallow(() =>
          e.requires.playlists.model.sortedIds().reduce((t, a) => {
            const s = e.requires.playlists.model.byIdFull(a);
            return (s ? t.push(s) : console.warn(`Missing playlist data for id = ${a}`), t);
          }, []),
        ),
        s = Pa.structural(() =>
          a().map(({ id: e, title: a, list: s }) => {
            const n = s.includes(t.displayedVehicleId.get());
            return { id: e, title: a, selected: t.changesInPlaylistSelection.has(e) ? !n : n };
          }, []),
        ),
        n = Pa.primitive(() => 0 === s().length);
      return (
        e.cleanup(
          ne(() => {
            (t.displayedVehicleId.get(), a(), ds(() => t.changesInPlaylistSelection.clear()));
          }),
        ),
        {
          ...t,
          computeds: {
            playlistItems: s,
            isVehiclePlaylistsEmpty: n,
            vehicle: Pa.shallow(() => {
              const a = t.displayedVehicleId.get(),
                s = e.requires.vehicles.model.get(a),
                n = e.requires.vehicleStatistics.model.get(a);
              if (void 0 !== s && void 0 !== n) return { ...s, elite: n.elite };
            }),
            empty: Pa.primitive(() => -1 === t.vehicleId.get()),
            sortedPlaylists: a,
            hasChanges: Pa.primitive(() => t.changesInPlaylistSelection.size > 0),
            enabled: Pa.primitive(() => e.requires.playlists.model.enabled.get()),
          },
        }
      );
    },
    (e) => ({
      setDisplayedVehicleId: $((t) => {
        e.model.displayedVehicleId.set(t);
      }),
      reset: e.externalModel.createCallbackNoArgs("onReset"),
      selectVehicle: e.externalModel.createCallback((e) => ({ id: e }), "onSelectVehicle"),
      goToCreatePlaylist: (t) => {
        e.requires.playlists.controls.create({ vehicleIds: t });
      },
      togglePlaylist: $((t) => {
        e.model.changesInPlaylistSelection.has(t)
          ? e.model.changesInPlaylistSelection.delete(t)
          : e.model.changesInPlaylistSelection.add(t);
      }),
      save: $(() => {
        const t = e.model.displayedVehicleId.get(),
          a = e.requires.playlists.model.currentId();
        for (const s of e.model.changesInPlaylistSelection) {
          const a = Rn(e.requires.playlists.model.byId(s));
          if (!a) return void console.warn(`Missing playlist data for id = ${s}`);
          (e.requires.playlists.controls.edit.sendModify(s, {
            ...a,
            modifiedAt: Date.now(),
            list: a.list.includes(t) ? a.list.filter((e) => e !== t) : [...a.list, t],
          }),
            e.requires.playlists.controls.save(s));
        }
        e.requires.playlists.controls.select(a);
      }),
      cancel: $(() => {
        e.model.changesInPlaylistSelection.clear();
      }),
    }),
    { useRequires: () => ({ vehicles: Pn(), playlists: Un(), vehicleStatistics: kn() }) },
  ),
  rr = () => (0, wn.useContext)(nr),
  ir = Ns(),
  or = (e) =>
    (0, ir.jsxs)("svg", {
      width: 24,
      height: 24,
      viewBox: "0 0 24 24",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      xmlnsXlink: "http://www.w3.org/1999/xlink",
      ...e,
      children: [
        (0, ir.jsx)("path", {
          opacity: 0.8,
          d: "M19 16H22V18H19V21H17V18H14V16H17V13H19V16Z",
          fill: "#0D0E10",
        }),
        (0, ir.jsx)("path", {
          d: "M19 15H22V17H19V20H17V17H14V15H17V12H19V15Z",
          fill: "url(#paint0_radial_111851_505980)",
        }),
        (0, ir.jsx)("g", {
          opacity: 0.8,
          children: (0, ir.jsx)("path", {
            d: "M12 16H5V15H12V16ZM15 13H5V12H15V13ZM19 10H5V9H19V10ZM19 7H5V6H19V7Z",
            fill: "url(#paint1_radial_111851_505980)",
          }),
        }),
        (0, ir.jsx)("path", {
          opacity: 0.8,
          d: "M12 17H5V16H12V17ZM15 14H5V13H15V14ZM19 11H5V10H19V11ZM19 8H5V7H19V8Z",
          fill: "#0D0E10",
        }),
        (0, ir.jsxs)("defs", {
          children: [
            (0, ir.jsxs)("radialGradient", {
              id: "paint0_radial_111851_505980",
              cx: 0,
              cy: 0,
              r: 1,
              gradientUnits: "userSpaceOnUse",
              gradientTransform: "translate(15.7778 13.6) rotate(90) scale(5.6 4.97778)",
              children: [
                (0, ir.jsx)("stop", { offset: 6.20882e-10, stopColor: "#EDE6D9" }),
                (0, ir.jsx)("stop", { offset: 1, stopColor: "#C2C7CE" }),
              ],
            }),
            (0, ir.jsxs)("radialGradient", {
              id: "paint1_radial_111851_505980",
              cx: 0,
              cy: 0,
              r: 1,
              gradientUnits: "userSpaceOnUse",
              gradientTransform: "translate(12 14.0904) rotate(180) scale(8.90909 2.42616)",
              children: [
                (0, ir.jsx)("stop", { offset: 6.20882e-10, stopColor: "#EDE6D9" }),
                (0, ir.jsx)("stop", { offset: 1, stopColor: "#C2C7CE" }),
              ],
            }),
          ],
        }),
      ],
    }),
  lr = "Buttons_937965ba",
  cr = "Buttons_right_268130b5",
  dr = "Buttons_button_aeef4019",
  ur = "Buttons_button__create_61690fd8",
  mr = "Buttons_icon_378ba619",
  pr = Bt.resolve("strings"),
  _r = ts(function () {
    const { model: e, controls: t } = sr();
    return (0, ir.jsxs)("div", {
      className: qt(lr),
      children: [
        (0, ir.jsx)(F, {
          body: pr.readOrEmpty("playlists.managaeble_playlists.buttons.create.tooltipBody"),
          children: (0, ir.jsx)(n, {
            className: qt(dr, ur),
            theme: n.themes.secondary,
            size: n.sizes.extraSmall,
            autoAlignContent: !1,
            onClick: () => {
              (t.goToCreatePlaylist([e.displayedVehicleId.get()]), t.reset());
            },
            children: (0, ir.jsx)(or, { className: mr }),
          }),
        }),
        (0, ir.jsxs)("div", {
          className: cr,
          children: [
            (0, ir.jsx)(n, {
              className: dr,
              theme: n.themes.secondary,
              size: n.sizes.extraSmall,
              onClick: () => {
                (t.cancel(), t.reset());
              },
              children: (0, ir.jsx)(pa, {
                text: pr.readOrEmpty("playlists.managaeble_playlists.buttons.cancel.title"),
              }),
            }),
            (0, ir.jsx)(n, {
              className: dr,
              theme: n.themes.primary,
              size: n.sizes.extraSmall,
              disabled: !e.computeds.hasChanges(),
              onClick: () => {
                (t.save(), t.reset());
              },
              children: (0, ir.jsx)(pa, {
                text: pr.readOrEmpty("playlists.managaeble_playlists.buttons.save.title"),
              }),
            }),
          ],
        }),
      ],
    });
  }),
  hr = "Item_itemBackground_f5007fc6",
  gr = "Item_c5163bf",
  fr = "Item_checkbox_cfffba80",
  vr = "Item_item__checked_5f6fcc69",
  br = "Item_check_a68580c8",
  xr = "Item_checkboxLabel_885d0061",
  yr = ts(function ({ id: e, title: t, checked: a }) {
    const { controls: s } = sr();
    return (0, ir.jsxs)("div", {
      className: qt(gr, a && vr),
      children: [
        (0, ir.jsx)("div", { className: hr }),
        (0, ir.jsx)(Q, {
          checked: a,
          onCheckedChange: () => s.togglePlaylist(e),
          size: gt.small,
          className: fr,
          classNames: { label: xr, check: br },
          children: (0, ir.jsx)(pa, { text: t }),
        }),
      ],
    });
  }),
  Cr = "List_152fbdf4",
  jr = "List_scrollWrapper_e69e8089",
  wr = "List_scrollContent_30662217",
  Nr = "List_scrollbar_611defd3",
  Ir = ts(function () {
    const { model: e } = sr(),
      t = e.computeds.playlistItems();
    return (0, ir.jsxs)("div", {
      className: Cr,
      children: [
        (0, ir.jsx)(te, {
          classNames: { wrapper: jr, content: wr },
          children: ws(t, ({ id: e, title: t, selected: a }) =>
            (0, ir.jsx)(yr, { id: e, title: t, checked: a }, e),
          ),
        }),
        (0, ir.jsx)(_t, { classNames: { base: Nr } }),
      ],
    });
  }),
  kr = "Vehicle_name_f5f779f6",
  Sr = "Vehicle_level_c03ad304",
  Pr = "Vehicle_type_9905a21f",
  Er = ts(function () {
    const { model: e } = sr(),
      t = e.computeds.vehicle();
    if (void 0 === t) return null;
    const a = ke(t.role);
    return (0, ir.jsxs)(g, {
      children: [
        (0, ir.jsx)(g.Level, { value: t.level, className: Sr }),
        K(t.type) &&
          (0, ir.jsx)(g.Type, {
            size: g.Type.sizes.x24x24,
            className: Pr,
            type: t.type,
            premium: t.elite,
          }),
        (0, ir.jsx)(pa, { text: t.fullName, className: kr }),
        "without_role" !== a && (0, ir.jsx)(g.Role, { size: g.Role.sizes.x16x16, roleKey: a }),
      ],
    });
  }),
  Mr = "Styles_display_f2930fa3",
  Lr = "Styles_header_dcb2494f",
  Ar = "Styles_body_504cd01f",
  Tr = "Styles_title_ece3f15e",
  Dr = Bt.resolve("strings");
function Br({ className: e }) {
  return (0, ir.jsxs)(Et.Header, {
    className: qt(Lr, e),
    children: [
      (0, ir.jsx)(Et.Title, {
        className: Tr,
        children: (0, ir.jsx)(pa, {
          text: Dr.readOrEmpty("playlists.managaeble_playlists.header.title"),
        }),
      }),
      (0, ir.jsx)(Er, {}),
    ],
  });
}
function Or({ className: e }) {
  return (0, ir.jsxs)(Et.Body, {
    className: qt(Ar, e),
    children: [
      (0, ir.jsx)(Et.Divider, {}),
      (0, ir.jsx)(ie, { children: (0, ir.jsx)(Ir, {}) }),
      (0, ir.jsx)(Et.Divider, {}),
      (0, ir.jsx)(_r, {}),
    ],
  });
}
var Vr = (0, wn.memo)(function ({ vehicleId: e, tipSize: t, className: a, children: s, ...n }) {
    return (0, ir.jsxs)(Et.Display, {
      ...n,
      className: qt(Mr, a),
      children: [(0, ir.jsx)(Et.Tip, { size: t }), (0, ir.jsx)(Et.Close, {}), s],
    });
  }),
  Rr = ts(({ children: e }) => {
    const t = $a(),
      a = Ct(),
      s = Na(),
      n = ba(),
      { model: i, controls: o } = sr(),
      l = i.vehicleId.get(),
      c = i.displayedVehicleId.get(),
      [d, u] = (0, wn.useState)(!1),
      [m, p] = (0, wn.useState)(!1),
      _ = Pt(() => {
        (p(!0), t.open(), s.run(() => p(!1), 250));
      }),
      h = Pt(() => {
        (p(!0),
          t.close(),
          s.run(() => {
            (u(!0),
              o.setDisplayedVehicleId(-1),
              n.run(() => {
                (p(!1), u(!1));
              }));
          }, 250));
      }),
      g = Pt(() => {
        (u(!0), o.setDisplayedVehicleId(l), n.run(() => u(!1)));
      });
    (0, wn.useEffect)(() => {
      a || i.computeds.empty() || t.opened || (o.reset(), h());
    }, [t.opened]);
    const f = Pt(() => {
      n.isRunning ||
        (t.opened || s.isRunning || l === c
          ? t.opened || -1 === l || -1 === c
            ? t.opened && -1 === l && -1 !== c && h()
            : s.isRunning || _()
          : g());
    });
    return (
      (0, wn.useEffect)(f, [f, l, c, t.opened, m, d]),
      r(() => {
        i.computeds.empty() || o.reset();
      }),
      e
    );
  }),
  Hr = (e) => `manageable-vehicle-playlists-model-${e}`,
  $r = ts(function ({ children: e, position: t, freeSpaceRem: a, tipSize: s }) {
    const { model: n, controls: r } = sr(),
      i = n.displayedVehicleId.get(),
      o = ea("rem"),
      l = n.vehicleId.get(),
      c = n.computeds.isVehiclePlaylistsEmpty(),
      d = Ha(l);
    return (
      (0, wn.useEffect)(() => {
        c && -1 === d && -1 !== l && (r.goToCreatePlaylist([l]), r.reset());
      }, [d, l, c, r]),
      c
        ? null
        : (0, ir.jsx)(Et, {
            id: Hr(i),
            children: (0, ir.jsxs)(Rr, {
              children: [
                (0, ir.jsx)(Et.Portal, {
                  paddingsRem: o,
                  position: t,
                  freeSpaceRem: a,
                  closeOnAnchorMove: !0,
                  children:
                    -1 !== i &&
                    (0, ir.jsxs)(
                      Vr,
                      {
                        vehicleId: i,
                        tipSize: s,
                        children: [(0, ir.jsx)(Br, {}), (0, ir.jsx)(Or, {})],
                      },
                      i,
                    ),
                }),
                e,
              ],
            }),
          })
    );
  });
function zr(e) {
  const t = rr(),
    a = Boolean(t && t.model.computeds.enabled()),
    s = !t || t.model.computeds.isVehiclePlaylistsEmpty(),
    n = Pt(() => {
      a && !s && t.model.vehicleId.get() === e && t.controls.reset();
    });
  return (0, wn.useMemo)(() => {
    if (a && !s) return { "data-popover-trigger-id": Hr(e), onMouseDown: n };
  }, [s, a, n, e]);
}
var [Fr, Wr, qr] = ms("SettingsProvider")(
  (e) => {
    const t = e.observableModel.primitives(["crewEnabled", "ttcEnabled"], "allVehicles"),
      a = Pa.primitive(() => Boolean(e.initial.selectedVehicle()));
    return {
      ...t,
      computed: {
        crewEnabled: Pa.primitive(() => a() && t.crewEnabled.get()),
        ttcEnabled: Pa.primitive(() => a() && t.ttcEnabled.get()),
        noSelectedVehicle: a,
      },
    };
  },
  (e) => {
    const t = e.externalModel.createCallback(
        (e) => ({ section: "allVehicles", key: "crewEnabled", value: e }),
        "onUpdateSetting",
      ),
      a = e.externalModel.createCallback(
        (e) => ({ section: "allVehicles", key: "ttcEnabled", value: e }),
        "onUpdateSetting",
      );
    return {
      crew: { set: t, toggle: () => t(!e.model.crewEnabled.get()) },
      ttc: { set: a, toggle: () => a(!e.model.ttcEnabled.get()) },
    };
  },
  { initial: (e) => e },
);
function Zr() {
  return (0, wn.useContext)(qr.Context);
}
var Gr = us(gs({ key: Ze(), name: Ze() })),
  Ur = gs({ value: ys([It(), Ze()]), state: Ze() }),
  Kr = (us(Ur), us(Wt(Ur))),
  Xr = "boost",
  Yr = "reduce",
  Jr = "none";
function Qr(e, t, a) {
  const s = 100 / a,
    n = e - t * s;
  return (Math.max(0, Math.min(s, n)) / s) * 100;
}
function ei(e, t, a) {
  return Array.from({ length: a }, (s, n) => {
    const r = Qr(e, n, a);
    return { currentPercent: r, modifiedPercent: Qr(t, n, a) - r };
  });
}
function ti({ currentPercent: e, modifiedPercent: t }, a) {
  return a === Yr ? [t, e] : [e, t];
}
function ai(e) {
  return ws(e, ({ value: e, name: t, tooltipID: a, ...s }) => ({
    ...s,
    tooltipId: a,
    values: Kr(e),
    kpiBonusParams: t ? Gr(t) : { key: "", name: "" },
  }));
}
function si(e, t) {
  const { key: a, name: s } = t,
    n = Bt.resolve("strings");
  return "" !== s && "" !== a
    ? n.readOr(`tank_setup.kpi.bonus.ttc.${a}.${s}`, () =>
        n.readOrEmpty(`tank_setup.kpi.bonus.${a}.${s}`),
      )
    : n.readOrEmpty(`menu.tank_params.${e}`);
}
var [ni, ri] = ms("TechParamsProvider")(
    ({ observableModel: e }) => {
      const t = { groups: e.arrayClone("groups") };
      return {
        computes: {
          sectionParams: Pa.structural((e) =>
            ws(
              t.groups.get(),
              ({ id: t, indicator: a, isOpen: s, params: n, extraParams: r, ...i }) => {
                const o = (function ({ currentPercent: e, modifiedPercent: t }) {
                  return t === e ? Jr : t > e ? Xr : Yr;
                })(a);
                return {
                  ...i,
                  type: t,
                  indicatorList: ei(...ti(a, o), e),
                  status: o,
                  opened: s,
                  params: ai(n),
                  extraParams: ai(r),
                };
              },
            ),
          ),
        },
      };
    },
    ({ externalModel: e }) => ({
      selectGroup: e.createCallback((e) => ({ groupName: e }), "onGroupClick"),
    }),
  ),
  ii = { height: 105, row: 3 },
  oi = {
    medium: { height: 136, row: 4 },
    large: { height: 145, row: 5 },
    extraLarge: { height: 183, row: 5 },
  },
  li = "top",
  ci = "bottom",
  di = "both",
  ui = "none",
  mi = (e, t) => (e || t ? (e ? (t ? ui : ci) : li) : di),
  pi = (function (e) {
    return (
      (e.None = "none"),
      (e.Increase = "increase"),
      (e.Decrease = "decrease"),
      (e.Situational = "situational"),
      e
    );
  })({}),
  _i = {
    "media-wrapper": "Detail_media-wrapper_cdd8039b",
    root: "Detail_root_cdd8039b",
    base: "Detail_98c9f049",
    base__moduleInstalled: "Detail_base__moduleInstalled_680bfdfe",
    valueContainer: "Detail_valueContainer_88910ef9",
    value: "Detail_value_ecb66043",
    value__increase: "Detail_value__increase_3e2aac8",
    value__decrease: "Detail_value__decrease_77bd45aa",
    value__situational: "Detail_value__situational_df78abf1",
    separator: "Detail_separator_629a2ec8",
    icon: "Detail_icon_9a3f3ac3",
    description: "Detail_description_f080f1e6",
  },
  hi = Bt.resolve("strings"),
  gi = Bt.resolve("images"),
  fi = Bt.resolve("aliases"),
  vi = Bt.resolve("intl");
function bi({
  id: e,
  values: t,
  rootId: a,
  moduleInstalled: s,
  kpiBonusParams: n,
  tooltipId: r,
  className: i,
}) {
  const o = wn.useMemo(() => ({ tooltipId: r, paramId: e }), [r, e]),
    l = Ge({
      resId: 0 !== a ? a : fi.read((e) => e.hangar.shared.VehicleParams("resId")),
      args: o,
    });
  return (0, ir.jsxs)("div", {
    className: qt(_i.base, s && _i.base__moduleInstalled, i),
    ...l,
    children: [
      (0, ir.jsx)("div", {
        className: _i.valueContainer,
        children: t.map(({ value: e, state: t }, a) =>
          (0, ir.jsxs)(
            wn.Fragment,
            {
              children: [
                a > 0 &&
                  (0, ir.jsx)("div", {
                    className: _i.separator,
                    children: hi.readOrEmpty("common.common.slash"),
                  }),
                (0, ir.jsx)("div", {
                  className: qt(_i.value, _i[`value__${t}`]),
                  children: vi.formatReal("woZeroDigits", e),
                }),
              ],
            },
            `${e}-${t}-${a}`,
          ),
        ),
      }),
      (0, ir.jsx)("div", {
        className: _i.icon,
        style: { backgroundImage: `url(${gi.readOrEmpty(`vehParams.small.${e}`)})` },
      }),
      (0, ir.jsx)("div", { className: _i.description, children: si(e, n) }),
    ],
  });
}
var xi = "DetailsContainer_b85372ff",
  yi = "DetailsContainer_params_9bf7e9a4",
  Ci = "DetailsContainer_separator_f28e38c",
  ji = "DetailsContainer_detail_141e9abe";
function wi(e, t) {
  return t !== pi.None && Yt(e, (e) => e.state === pi.None);
}
function Ni({ params: e, rootId: t, extraParams: a, highlightType: s, className: n }) {
  return (0, ir.jsx)("div", {
    className: qt(xi, n),
    children: (0, ir.jsxs)("div", {
      className: yi,
      children: [
        ws(e, (e) =>
          (0, wn.createElement)(bi, {
            ...e,
            rootId: t,
            key: e.id,
            className: ji,
            moduleInstalled: wi(e.values, s),
          }),
        ),
        a.length > 0 && (0, ir.jsx)("div", { className: Ci }),
        ws(a, (e) =>
          (0, wn.createElement)(bi, {
            ...e,
            rootId: t,
            key: e.id,
            className: ji,
            moduleInstalled: wi(e.values, s),
          }),
        ),
      ],
    }),
  });
}
function Ii(e, t) {
  if (0 === t.length)
    return e.map((e, t) => ({
      currentIndicator: ki({ percent: e?.currentPercent, delay: 100 * t }),
      boostIndicator: ki(),
      reduceIndicator: ki({ percent: e?.modifiedPercent, delay: 100 * t }),
    }));
  const a = aa(e, (e) => e.modifiedPercent > 0) ?? 0,
    s = (() => {
      const a = wt(t, (e) => e.currentPercent > 0) ?? 0,
        s = wt(t, (e) => e.modifiedPercent > 0) ?? a;
      return s > (wt(e, (e) => e.modifiedPercent > 0) ?? 0)
        ? s
        : (aa(t, (e) => e.modifiedPercent > 0) ?? a);
    })();
  return e.map((t, n) => {
    const r = e[n]?.currentPercent ?? 0,
      i = e[n]?.modifiedPercent ?? 0,
      o = (function (e, t, a) {
        return t > a ? (e > a ? 100 * (e - a) : 0) : t < a && e < a ? 100 * (a - e) : 0;
      })(n, a, s);
    return {
      currentIndicator: ki({ percent: r, delay: o }),
      boostIndicator: ki({ delay: o }),
      reduceIndicator: ki({ percent: i, delay: o }),
    };
  });
}
var ki = (e = {}) => ({ percent: e.percent ?? 0, delay: e.delay ?? 0 });
function Si(e, t, a) {
  return a === Xr
    ? (function (e, t) {
        const a = wt(e, (e) => e.currentPercent > 0) ?? 0,
          s = wt(t, (e) => e.currentPercent > 0) ?? 0,
          n = wt(e, (e) => e.modifiedPercent > 0) ?? 0,
          r = wt(t, (e) => e.modifiedPercent > 0) ?? a;
        return e.map((t, i) => {
          const o = e[i]?.currentPercent ?? 0,
            l = e[i]?.modifiedPercent ?? 0,
            c = (function (e, t, a, s, n) {
              return s > n
                ? e > n
                  ? 100 * (e - n)
                  : 0
                : t > a
                  ? e > a
                    ? 100 * (e - a)
                    : 0
                  : t < a && e >= t
                    ? 100 * (a - e)
                    : 0;
            })(i, n, r, a, s);
          return {
            currentIndicator: ki({ percent: o, delay: c }),
            boostIndicator: ki({ percent: l, delay: c }),
            reduceIndicator: ki({ delay: c }),
          };
        });
      })(t, e)
    : a === Yr
      ? Ii(t, e)
      : (function (e, t) {
          const a = wt(e, (e) => e.currentPercent > 0) ?? 0,
            s = wt(t, (e) => e.currentPercent > 0) ?? 0,
            n = wt(t, (e) => e.modifiedPercent > 0),
            r = aa(t, (e) => e.modifiedPercent > 0) ?? 0;
          return e.map((e, t) => {
            const i = e.currentPercent ?? 0,
              o =
                void 0 === n
                  ? 100 * Math.abs(t - s)
                  : n > a
                    ? Math.max(100 * (n - t), 0)
                    : Math.max(100 * (t - r), 0),
              l = (function (e, t, a, s) {
                return void 0 === a
                  ? 0
                  : t < a
                    ? e < a
                      ? 100 * (a - e)
                      : 0
                    : t > s && e > s
                      ? 100 * (e - s)
                      : 0;
              })(t, a, n, r);
            return {
              currentIndicator: ki({ percent: i, delay: o }),
              boostIndicator: ki({ delay: l }),
              reduceIndicator: ki({ delay: l }),
            };
          });
        })(t, e);
}
var Pi = "Indicator_be35e8ce",
  Ei = "Indicator_baseIndicator_804d6503",
  Mi = "Indicator_filledIndicatorsContainer_87d2b117",
  Li = "Indicator_currentIndicator_6d6696af",
  Ai = "Indicator_boostIndicator_1f6d9ad3",
  Ti = "Indicator_reduceIndicator_e33f4fcd",
  Di = "Indicator_layersContainer_1a6c98e2",
  Bi = "Indicator_currentIndicatorLayer_c81bba7d",
  Oi = "Indicator_reduceIndicatorLayer_d5b54d90",
  Vi = "Indicator_boostIndicatorLayer_d7d74a2f",
  Ri = (e, t) => ((t - e) / 100) * 100;
function Hi({ className: e, currentIndicator: t, reduceIndicator: a, boostIndicator: s }) {
  const n = Ha({
      currentIndicator: t.percent,
      reduceIndicator: a.percent,
      boostIndicator: s.percent,
    }) ?? { currentIndicator: 0, reduceIndicator: 0, boostIndicator: 0 },
    r = n.boostIndicator > s.percent,
    i = n.boostIndicator < s.percent,
    o = Vs({
      from: { width: `${n.reduceIndicator}%` },
      to: { width: `${a.percent}%` },
      delay: r ? a.delay + Math.abs(Ri(n.boostIndicator, s.percent)) : a.delay,
      config: {
        duration: n.boostIndicator === s.percent ? 100 : Math.abs(Ri(n.reduceIndicator, a.percent)),
      },
    }),
    l = Vs({
      from: { width: `${n.boostIndicator}%` },
      to: { width: `${s.percent}%` },
      delay: i ? s.delay + Math.abs(Ri(n.reduceIndicator, a.percent)) : s.delay,
      config: {
        duration: n.reduceIndicator === a.percent ? 100 : Math.abs(Ri(n.boostIndicator, s.percent)),
      },
    }),
    c = Vs({
      from: { width: `${n.currentIndicator}%` },
      to: { width: `${t.percent}%` },
      delay: r ? t.delay + Math.abs(Ri(n.boostIndicator, s.percent)) : t.delay,
      config: {
        duration:
          n.boostIndicator === s.percent ? 100 : Math.abs(Ri(n.currentIndicator, t.percent)),
      },
    });
  return (0, ir.jsxs)("div", {
    className: qt(Pi, e),
    children: [
      (0, ir.jsx)("div", { className: Ei }),
      (0, ir.jsxs)("div", {
        className: Mi,
        children: [
          (0, ir.jsx)(Rs.div, { className: Li, style: c }),
          (0, ir.jsx)(Rs.div, { className: Ti, style: o }),
          (0, ir.jsx)(Rs.div, { className: Ai, style: l }),
        ],
      }),
      (0, ir.jsxs)("div", {
        className: Di,
        children: [
          (0, ir.jsx)(Rs.div, { className: Bi, style: c }),
          (0, ir.jsx)(Rs.div, { className: Oi, style: o }),
          (0, ir.jsx)(Rs.div, { className: Vi, style: l }),
        ],
      }),
    ],
  });
}
var $i = "IndicatorContainer_f7506048",
  zi = "IndicatorContainer_indicator_b72c4e50";
function Fi({ indicatorList: e, status: t }) {
  const a = Si(Ha(e) ?? [], e, t);
  return (0, ir.jsx)("div", {
    className: $i,
    children: a.map((e, t) =>
      (0, wn.createElement)(Hi, {
        ...e,
        key: `${t}-${e.currentIndicator}-${e.currentIndicator}`,
        className: zi,
      }),
    ),
  });
}
var Wi = "ParamsType_d8788f0e",
  qi = "ParamsType_icon_5f8d4ad",
  Zi = "ParamsType_type_cdb8f019",
  Gi = "relativeArmor",
  Ui = "relativeCamouflage",
  Ki = "relativeMobility",
  Xi = "relativePower",
  Yi = "relativeVisibility",
  Ji = {
    [Gi]: (e) =>
      (0, ir.jsxs)("svg", {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        ...e,
        children: [
          (0, ir.jsx)("path", {
            opacity: 0.5,
            fillRule: "evenodd",
            clipRule: "evenodd",
            d: "M9.29569 9.61133V3.25977H10.6957V9.61133L16.8742 13.0464L16.1742 14.2139L9.99569 10.7789L3.81719 14.2139L3.11719 13.0464L9.29569 9.61133Z",
            fill: "#D2D0CD",
          }),
          (0, ir.jsx)("path", {
            fillRule: "evenodd",
            clipRule: "evenodd",
            d: "M5.10187 6.49957L10 3.77839L14.8989 6.5L10.0007 9.22118L5.10187 6.49957ZM4.40104 7.66692V13.11L9.30019 15.8317V10.3887L4.40104 7.66692ZM10.7012 15.831L15.599 13.11V7.66778L10.7012 10.3887V15.831ZM10 2.22168L17 6.11057V13.8883L10 17.7772L3 13.8883V6.11057L10 2.22168Z",
            fill: "#D2D0CD",
          }),
        ],
      }),
    [Ui]: (e) =>
      (0, ir.jsxs)("svg", {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        ...e,
        children: [
          (0, ir.jsxs)("g", {
            clipPath: "url(#clip0_27127_335393)",
            children: [
              (0, ir.jsx)("path", {
                d: "M10.3233 7.6932C11.6803 7.46513 12.4719 7.80724 12.4719 8.26338C12.585 9.17567 11.4043 8.93424 10.7382 9.28971C10.2387 9.55625 9.98397 10.316 10.7382 10.6581C11.4924 11.0003 11.9066 10.088 13.942 9.74585C15.1066 9.55012 17.1085 9.74585 16.9954 10.6581C16.8823 11.5704 15.5524 11.4065 14.2105 11.4065L14.1868 11.4065C13.3211 11.4065 12.4978 11.4064 11.7133 12.0845C10.9217 12.7687 10.5601 13.7456 8.83206 12.5968C8.06152 12.0845 3.18416 12.4742 6.51755 11.08C7.496 10.6707 4.92924 10.1505 4.13753 10.1505C2.89357 10.1505 2.63341 9.40375 3.53804 9.06164C4.64359 8.64355 5.23433 9.40374 6.13903 9.40374C7.04373 9.40374 7.1328 9.5223 8.06152 8.71953C8.8531 8.03531 9.24369 7.87464 10.3233 7.6932Z",
                fill: "#D2D0CD",
              }),
              (0, ir.jsx)("path", {
                d: "M14.2451 6.80456C13.9053 6.73791 13.5743 6.2496 13.1763 5.99885C12.6037 5.68234 11.5789 5.69876 10.4233 6.47163C9.44735 7.12435 8.58441 6.38277 9.67436 5.7132C11.0697 4.85603 10.1209 4.04512 11.7508 3.35035C13.0647 2.79028 13.0591 4.49009 14.724 4.23129C16.1016 4.01714 17.0189 3.57678 17.4663 3.88988C17.9139 4.20309 17.7761 4.49619 17.4734 4.86298C17.0847 5.33399 16.1039 5.01566 15.8712 5.53213C15.5417 6.26304 15.2118 6.99418 14.2451 6.80456Z",
                fill: "#D2D0CD",
              }),
              (0, ir.jsx)("path", {
                d: "M3.65677 11.8752C3.91003 12.1113 3.933 12.7008 4.13846 13.124C4.45736 13.6953 4.60039 14.1005 7.20039 14.2005C8.37263 14.2456 8.71465 15.2476 7.43548 15.2401C5.79794 15.2306 5.50039 16.3116 4.13846 16.1005C3.00039 15.9241 3.65063 14.3605 2.10039 13.7005C0.817594 13.1544 -0.403738 13.15 -0.618135 12.6478C-0.832611 12.1454 -0.560814 11.9693 -0.109992 11.8178C0.468936 11.6234 1.13336 12.4118 1.60389 12.0963C2.26977 11.6498 2.9362 11.2034 3.65677 11.8752Z",
                fill: "#D2D0CD",
              }),
              (0, ir.jsx)("path", {
                d: "M7.03325 5.49884C7.44349 5.18639 8.29271 5.25457 8.44498 4.38398C8.51764 3.96857 7.77647 3.38089 7.03453 3.85193C6.29258 4.38544 5.60339 4.08402 4.60339 3.99966C3.10339 3.49966 1.87978 3.61843 2.00096 5.49967C2.09896 7.02113 3.25358 5.4764 4.1039 5.79962C5.16166 6.2017 5.6039 7.24583 6.79672 6.89369C7.44572 6.7021 6.39614 5.98407 7.03325 5.49884Z",
                fill: "#D2D0CD",
              }),
              (0, ir.jsx)("path", {
                d: "M16.421 13.5552C17.0788 14.0132 16.9539 14.8998 15.7704 14.929C15.0745 14.9462 14.8019 15.304 14.4027 16.0748C13.9099 17.0263 13.3589 16.7857 12.4291 16.1397C11.748 15.6665 10.7038 16.5341 9.95888 16.2699C9.39692 16.0706 9.45965 14.8581 11.0309 14.9632C12.2072 15.0418 12.9269 14.5129 13.6254 14.0282C14.3239 13.5435 15.6049 12.9871 16.421 13.5552Z",
                fill: "#D2D0CD",
              }),
              (0, ir.jsx)("path", {
                d: "M9.69303 16.434C9.45979 16.1674 9.44324 15.6296 9.86155 15.2638C10.0859 15.3444 10.5541 15.507 10.6325 15.5122C10.7305 15.5188 12.312 15.4276 12.41 15.4342C12.4884 15.4394 13.2706 14.8353 13.6518 14.5326L15.6254 14.4676C14.2203 14.866 15.2005 16.4084 13.9 16.7153C12.8998 16.9513 12.7966 15.5584 11.8882 15.8915C11.0169 16.211 9.92627 16.7006 9.69303 16.434Z",
                fill: "#D2D0CD",
              }),
            ],
          }),
          (0, ir.jsx)("defs", {
            children: (0, ir.jsx)("clipPath", {
              id: "clip0_27127_335393",
              children: (0, ir.jsx)("rect", {
                width: 14,
                height: 14,
                fill: "white",
                transform: "translate(3 3)",
              }),
            }),
          }),
        ],
      }),
    [Ki]: (e) =>
      (0, ir.jsx)("svg", {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        ...e,
        children: (0, ir.jsx)("path", {
          d: "M12.0754 10.1454C12.0754 8.99248 11.1517 8.06516 10.0062 8.06516C8.86066 8.06516 7.93687 8.99248 7.93687 10.1454C7.93687 11.2982 8.86066 12.2256 10.0062 12.2256C10.2525 12.2256 10.4742 12.1754 10.6836 12.1003C15.3641 16.3734 16.5712 17 16.5712 17C16.5712 17 16.251 15.3584 11.9769 10.7594C12.0385 10.5589 12.0878 10.3584 12.0878 10.1328L12.0754 10.1454ZM10.0062 10.797C9.63664 10.797 9.34103 10.4962 9.34103 10.1328C9.34103 9.76942 9.63664 9.46867 10.0062 9.46867C10.3757 9.46867 10.6713 9.76942 10.6713 10.1328C10.6713 10.4962 10.3757 10.797 10.0062 10.797ZM10.0062 2C5.5843 2 2 5.54637 2 9.90727C2 12.3258 3.09623 14.4812 4.82063 15.9223L5.07929 15.5589C3.68745 14.0927 2.84988 12.0752 2.9361 10.0451C3.10855 5.93484 6.88992 3.41604 10.8437 4.13033C16.0785 5.07018 15.4627 10.3333 14.662 12.4386L16.6205 14.3559C17.495 13.0902 18 11.5614 18 9.90727C18 5.53383 14.4157 2 9.99384 2H10.0062Z",
          fill: "#D2D0CD",
        }),
      }),
    [Xi]: (e) =>
      (0, ir.jsx)("svg", {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        ...e,
        children: (0, ir.jsx)("path", {
          d: "M8.95 7.22333L4.69167 3L3 4.79667L7.235 8.99667L8.96167 7.22333H8.95ZM16.9883 4.79667L15.2967 3L11.0383 7.22333L12.765 8.99667L17 4.79667H16.9883ZM11.0383 12.7767L15.2967 17L16.9883 15.2033L12.7533 11.0033L11.0267 12.7767H11.0383ZM3 15.2033L4.69167 17L8.95 12.7767L7.22333 11.0033L3 15.2033Z",
          fill: "#D2D0CD",
        }),
      }),
    [Yi]: (e) =>
      (0, ir.jsx)("svg", {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        ...e,
        children: (0, ir.jsx)("path", {
          d: "M10 5C5.58552 5 2 9.25425 2 10.005C2 10.6657 5.58552 15 10 15C14.4145 15 18 10.7157 18 9.99499C18 9.27427 14.4145 5 10 5ZM10 13.8488C6.78402 13.8488 3.52809 10.4855 3.52809 9.99499C3.52809 9.44444 6.78402 6.14114 10 6.14114C13.216 6.14114 16.4719 9.46446 16.4719 9.99499C16.4719 10.5255 13.216 13.8488 10 13.8488ZM9.99001 6.86186C8.29213 6.86186 6.91386 8.26326 6.91386 9.98498C6.91386 11.7067 8.29213 13.1081 9.99001 13.1081C11.6879 13.1081 13.0762 11.7067 13.0762 9.98498C13.0762 8.26326 11.6979 6.86186 9.99001 6.86186Z",
          fill: "#D2D0CD",
        }),
      }),
  };
function Qi({ type: e }) {
  const t = Bt.resolve("strings"),
    a = Ji[e];
  if (a)
    return (0, ir.jsxs)("div", {
      className: Wi,
      children: [
        (0, ir.jsx)(a, { className: qi }),
        (0, ir.jsx)("div", { className: Zi, children: t.readOrEmpty(`menu.tank_params.${e}`) }),
      ],
    });
  console.error(`Unknown ttc param ${e}`);
}
var eo = "Section_5872c61",
  to = "Section_container_5872c61",
  ao = "Section_header_53353a5a",
  so = "Section_detailsContainer_41624a97",
  no = "Section_arrow_931be12",
  ro = "Section_arrow__opened_9ccaa82",
  io = Bt.resolve("aliases"),
  oo = ts(function ({
    indicatorList: e,
    status: t,
    type: a,
    opened: s,
    className: n,
    classNames: i,
    params: o,
    extraParams: l,
    tooltipID: c,
    ...d
  }) {
    const [u, m] = wn.useState(s),
      p = wn.useRef(0),
      { api: _ } = jt(),
      h = kt(),
      { controls: g, rootId: f } = ri();
    r(() => clearTimeout(p.current));
    const v = wn.useMemo(() => ({ tooltipId: c, paramId: a, extendedTooltip: !0 }), [a, c]),
      b = Ge({
        resId: 0 !== f ? f : io.read((e) => e.hangar.shared.VehicleParams("resId")),
        args: v,
      });
    return (0, ir.jsx)("div", {
      className: qt(eo, n),
      children: (0, ir.jsxs)(Te, {
        opened: u,
        children: [
          (0, ir.jsx)(Te.Summary, {
            onClick: function (e) {
              (m(!u),
                h.play("click", { target: "vehicle-ttc-section:accordion-summary", original: e }),
                clearTimeout(p.current),
                s || g.selectGroup(a));
            },
            onMouseEnter: function (e) {
              h.play("mouse-enter", {
                target: "vehicle-ttc-section:accordion-summary",
                original: e,
              });
            },
            className: i?.summary,
            children: (0, ir.jsxs)("div", {
              className: to,
              ...b,
              children: [
                (0, ir.jsxs)("div", {
                  className: ao,
                  children: [
                    (0, ir.jsx)(Qi, { type: a }),
                    (0, ir.jsx)(Te.Arrow, { className: qt(no, u && ro) }),
                  ],
                }),
                (0, ir.jsx)(Fi, { indicatorList: e, status: t }),
              ],
            }),
          }),
          (0, ir.jsx)(Te.AnimatedDetails, {
            className: i?.accordionDetails,
            opened: o.length + l.length > 0 && u,
            animationSettings: {
              onRest: function () {
                (clearTimeout(p.current),
                  (p.current = window.setTimeout(() => {
                    (_.recalculateContent(), !u && s && g.selectGroup(a));
                  }, 50)));
              },
            },
            children: (0, ir.jsx)(Ni, {
              ...d,
              rootId: f,
              params: o,
              extraParams: l,
              className: so,
            }),
          }),
        ],
      }),
    });
  }),
  lo = {
    "media-wrapper": "TechParams_media-wrapper_b77d0f7c",
    root: "TechParams_root_b77d0f7c",
    base: "TechParams_b3ba50e6",
    verticalBar: "TechParams_verticalBar_bd5cdb1d",
    scrollWrapper: "TechParams_scrollWrapper_5abc1570",
    scrollContent: "TechParams_scrollContent_5121345d",
    scrollContent__top: "TechParams_scrollContent__top_6469f01f",
    scrollContent__bottom: "TechParams_scrollContent__bottom_a61f5879",
    scrollContent__both: "TechParams_scrollContent__both_8e38b624",
    sections: "TechParams_sections_9dd6eaf2",
    section: "TechParams_section_301fd6a1",
  },
  co = ts(function ({ indicatorAmount: e, classNames: t }) {
    const { model: a } = ri(),
      { api: s } = jt(),
      [n, r] = Da(s);
    return (0, ir.jsxs)(ir.Fragment, {
      children: [
        (0, ir.jsx)(Ya, {
          classNames: {
            wrapper: lo.scrollWrapper,
            content: qt(lo.scrollContent, lo[`scrollContent__${mi(n, r)}`]),
          },
          children: (0, ir.jsx)("div", {
            className: lo.sections,
            children: a.computes
              .sectionParams(e)
              .map((e) =>
                (0, wn.createElement)(oo, {
                  ...e,
                  key: e.type,
                  className: lo.section,
                  classNames: t,
                }),
              ),
          }),
        }),
        (0, ir.jsx)(_t, { classNames: { base: lo.verticalBar } }),
      ],
    });
  }),
  uo = ts(function ({ indicatorAmount: e = 10, className: t, classNames: a }) {
    const { model: s } = ri(),
      n = kt();
    return (
      (0, wn.useEffect)(() => {
        n.play("animation", { target: "vehicle-ttc-section:accordion-summary" });
      }, [
        n,
        s.computes
          .sectionParams(e)
          .map(({ indicatorList: e }) => e.map((e) => Object.values(e).join(":")).join("-"))
          .join("_"),
      ]),
      (0, ir.jsx)("div", {
        className: qt(lo.base, t),
        children: (0, ir.jsx)(ie, {
          children: (0, ir.jsx)(co, { indicatorAmount: e, classNames: a }),
        }),
      })
    );
  }),
  mo = (function (e) {
    return (
      (e.Stereoscope = "stereoscope"),
      (e.Turbocharger = "turbocharger"),
      (e.EnhancedAimDrives = "enhancedAimDrives"),
      (e.CommandersView = "commandersView"),
      (e.Grousers = "grousers"),
      (e.AdditInvisibilityDevice = "additionalInvisibilityDevice"),
      (e.RadioCommunication = "improvedRadioCommunication"),
      (e.AntifragmentationLining = "antifragmentationLining"),
      (e.CamouflageNet = "camouflageNet"),
      (e.RotationMechanism = "improvedRotationMechanism"),
      (e.Ventilation = "improvedVentilation"),
      (e.HealthReserve = "extraHealthReserve"),
      (e.ImprovedSights = "improvedSights"),
      (e.Rammer = "tankRammer"),
      (e.CoatedOptics = "coatedOptics"),
      (e.AimingStabilizer = "aimingStabilizer"),
      (e.ImprovedConfiguration = "improvedConfiguration"),
      (e.ModernizedExtraHealthReserveAntifragmentationLining =
        "modernizedExtraHealthReserveAntifragmentationLining"),
      (e.ModernizedTurbochargerRotationMechanism = "modernizedTurbochargerRotationMechanism"),
      (e.ModernizedAimDrivesAimingStabilizer = "modernizedAimDrivesAimingStabilizer"),
      (e.ModernizedImprovedSightsEnhancedAimDrives = "modernizedImprovedSightsEnhancedAimDrives"),
      (e.Empty = ""),
      e
    );
  })({}),
  po = (function (e) {
    return (
      (e.Visible = "visible"),
      (e.Hidden = "hidden"),
      (e.NotSuitableVehicle = "notSuitableVehicle"),
      (e.NoDataAtAll = "noDataAtAll"),
      e
    );
  })({}),
  _o = (function (e) {
    return (
      (e[(e.NoData = 0)] = "NoData"),
      (e[(e.Normal = 1)] = "Normal"),
      (e[(e.Linked = 2)] = "Linked"),
      (e[(e.Combined = 3)] = "Combined"),
      e
    );
  })({}),
  ho = (function (e) {
    return ((e.Unknown = "unknown"), (e.Random = "random"), (e.Comp7 = "comp7"), e);
  })({}),
  go = (function (e) {
    return ((e[(e.Common = 0)] = "Common"), (e[(e.Legendary = 1)] = "Legendary"), e);
  })({}),
  [fo, vo] = ms("OptionalDevicesAssistantModel")(
    ({ observableModel: e }) => {
      const t = {
          ...e.primitives(["state"]),
          selectedPreset: e.object("selectedPreset"),
          optionalDevicesAssistantPresets: e.arrayClone("optionalDevicesAssistantPresets"),
        },
        a = () =>
          ws(t.optionalDevicesAssistantPresets.get(), (e) => ({
            ...e,
            optionalDevicesAssistantItems: ws(e.optionalDevicesAssistantItems, (e) => ({
              ...e,
              items: ws(e.items, D),
            })),
          })),
        s = (e) =>
          bs(
            t.optionalDevicesAssistantPresets.get(),
            (t, a) => {
              if (a.presetType.mType === e) {
                const e = ws(a.optionalDevicesAssistantItems, (e) => ({
                  ...e,
                  items: ws(e.items, D),
                }));
                t.push(...e);
              }
              return t;
            },
            [],
          ),
        n = Pa.primitive(() => s(1).sort((e, t) => t.popularity - e.popularity)),
        r = Pa.primitive(() => s(0).sort((e, t) => t.popularity - e.popularity));
      return {
        ...t,
        computes: {
          modeType: () => {
            const e = go.Common || go.Legendary;
            return a().find((t) => t.presetType.mType === e)?.modeType;
          },
          sortedCommonItems: r,
          sortedLegendaryItems: n,
          sourceVehicleCompDescrForPreset: (e) => {
            const t = a().find((t) => t.presetType.mType === e);
            return t ? t.sourceVehicleCompDescr : null;
          },
          optionalDevicesResultTypeForPreset: (e) => {
            const t = a().find((t) => t.presetType.mType === e);
            return t ? t.optionalDevicesResultType : 0;
          },
        },
      };
    },
    ({ externalModel: e }) => ({
      changePreset: e.createCallback((e) => ({ presetType: e }), "onPresetSelected"),
    }),
  ),
  bo = "PopularLoadouts_905d92af",
  xo = "PopularLoadouts_base__legendary_44c73d25",
  yo = "PopularLoadouts_lipsIcon_94b94918",
  Co = "PopularLoadouts_base__linked_44c73d25",
  jo = "PopularLoadouts_lips_f8140539",
  wo = "PopularLoadouts_base__noDataLegendary_44c73d25",
  No = "PopularLoadouts_row_empty_79f784c5",
  Io = "PopularLoadouts_noDataLegendary_8871a45c",
  ko = "PopularLoadouts_noData_44c73d25",
  So = "PopularLoadouts_vehicleNotAvailable_6aaecb23",
  Po = "PopularLoadouts_noData_text_44c73d25",
  Eo = "PopularLoadouts_vehicleNotAvailable_text_f6a0ffe8",
  Mo = "PopularLoadouts_scrollWrapper_f6e40aea",
  Lo = "PopularLoadouts_scroll_5547fb14",
  Ao = "PopularLoadouts_verticalBar_4b7df3ca",
  To = "PopularLoadouts_background_59528a5b",
  Do = "PopularLoadouts_onslaughtBackground_87fd615d",
  Bo = "PopularLoadouts_backgroundWrapper_ceadd975",
  Oo = "PopularLoadouts_backgroundWrapper__noData_577b30c5",
  Vo = "PopularLoadouts_border_bb3c99b0",
  Ro = "PopularLoadouts_container_7ca114a3",
  Ho = "PopularLoadouts_row_41e986f6",
  $o = "PopularLoadouts_row_images_11958d34",
  zo = "PopularLoadouts_row_images__hovered_6d465f9f",
  Fo = "PopularLoadouts_row_image_44c73d25",
  Wo = "PopularLoadouts_row_emptySlot_19879be4",
  qo = "PopularLoadouts_popularity_85b17be2",
  Zo = "PopularLoadouts_popularity__visible_99ebbe75",
  Go = "PopularLoadouts_lipsWrapper_f6e40aea",
  Uo = "PopularLoadouts_footer_e8f21254",
  Ko = "PopularLoadouts_footer_wrapper_2b5337f0",
  Xo = "PopularLoadouts_footer_wrapper_title_ddd0fc04",
  Yo = "PopularLoadouts_footer_wrapper_pagination_f70ced5f",
  Jo = "PopularLoadouts_dot1_859b9d81",
  Qo = "PopularLoadouts_dot2_290c1eaf",
  el = "PopularLoadouts_dot1__active_44c73d25",
  tl = "PopularLoadouts_dot2__active_22013c6c",
  al = "PopularLoadouts_footer_arrowWrapper_2b51cfb1",
  sl = "PopularLoadouts_footer_arrowLeft_44c73d25",
  nl = "PopularLoadouts_footer_arrowRight_f495386";
function rl(e) {
  return (t = e) !== mo.Empty &&
    t in R.images.gui.maps.icons.tanksetup.popular_loadouts.optional_devices
    ? `tanksetup.popular_loadouts.optional_devices.${e}`
    : null;
  var t;
}
function il(e) {
  return Number.isInteger(e) ? `${e}` : e.toFixed(2);
}
function ol({ popularity: e, optionalDevice: t, isHovered: a }) {
  const s = (0, wn.useMemo)(() => t.map(rl).concat(new Array(3).fill(null)).slice(0, 3), [t]),
    n = 0 === t.length;
  return (0, ir.jsxs)("div", {
    className: qt(Ho, n && No),
    children: [
      (0, ir.jsx)("div", {
        className: qt(qo, a && Zo),
        children: (0, ir.jsx)(yt, {
          upgradeLegacy: !0,
          path: "common.percentValue",
          params: { value: il(e) },
        }),
      }),
      (0, ir.jsx)("div", {
        className: qt($o, a && zo),
        children: s.map((e, t) =>
          e
            ? (0, ir.jsx)(mt, { className: Fo, path: e }, t)
            : (0, ir.jsx)("div", { className: Wo }, t),
        ),
      }),
    ],
  });
}
var ll = Bt.resolve("aliases"),
  cl = Bt.resolve("views"),
  dl = Bt.resolve("strings"),
  ul = $s(function ({
    notSuitableVehicle: e,
    noData: t,
    combined: a,
    noDataLegendary: s,
    currentPage: n,
    optionalDevicesResultType: r,
    setCurrentPage: i,
  }) {
    const o = kt(),
      [l, c] = (0, wn.useState)(!1),
      { model: d, controls: u } = vo(),
      m = d.computes.modeType() === ho.Comp7,
      p = l && !a,
      _ = d.computes.sourceVehicleCompDescrForPreset(n),
      h = d.computes.sortedCommonItems(),
      g = d.computes.sortedLegendaryItems(),
      f = n === go.Common ? h : g,
      v = (0, wn.useMemo)(
        () => Array.from({ length: 3 }, (e, t) => f[t] ?? { popularity: 0, items: [] }),
        [f],
      ),
      b = L({
        resId: ll.read((e) => e.hangar.shared.OptionalDevicesAssistant("resId")),
        contentId: cl.read((e) => e.lobby.tanksetup.tooltips.PopularLoadoutsTooltip("resId")),
        args: { sourceVehicleCompDescr: _, optionalDevicesResultType: r },
      }),
      x =
        n === go.Common
          ? dl.readOrEmpty("tank_setup.popularLoadouts.common")
          : dl.readOrEmpty("tank_setup.popularLoadouts.legendary");
    function y() {
      const e = n === go.Common ? go.Legendary : go.Common;
      (i(e), u.changePreset(e));
    }
    if (e)
      return (0, ir.jsx)("div", {
        className: So,
        children: (0, ir.jsx)("div", {
          className: Eo,
          children: dl.readOrEmpty("tank_setup.popularLoadouts.vehicleNotAvailable"),
        }),
      });
    if (t)
      return (0, ir.jsx)("div", {
        className: ko,
        children: (0, ir.jsx)("div", {
          className: Po,
          children: dl.readOrEmpty("tank_setup.popularLoadouts.noData"),
        }),
      });
    function C(e) {
      (o.play("click", { target: "loadout:popular-loadouts-content:arrow-wrapper", original: e }),
        y());
    }
    function j(e) {
      o.play("mouse-enter", {
        target: "loadout:popular-loadouts-content:arrow-wrapper",
        original: e,
      });
    }
    return (0, ir.jsxs)(ir.Fragment, {
      children: [
        (0, ir.jsx)("div", { className: Vo }),
        s &&
          (0, ir.jsx)("div", {
            className: Io,
            children: dl.readOrEmpty("tank_setup.popularLoadouts.noDataLegendary"),
          }),
        (0, ir.jsx)("div", { className: To }),
        m && (0, ir.jsx)("div", { className: Do }),
        (0, ir.jsx)("div", {
          className: Mo,
          children: (0, ir.jsxs)(ie, {
            children: [
              (0, ir.jsx)(Ya, {
                className: Lo,
                children: (0, ir.jsx)("div", {
                  className: Ro,
                  onMouseEnter: (e) => {
                    (o.play("mouse-enter", {
                      target: "loadout:popular-loadouts-content:container",
                      original: e,
                    }),
                      c(!0));
                  },
                  onMouseLeave: () => c(!1),
                  children: v.map((e, t) =>
                    (0, ir.jsx)(
                      ol,
                      { popularity: e.popularity, optionalDevice: e.items, isHovered: p },
                      t,
                    ),
                  ),
                }),
              }),
              (0, ir.jsx)(_t, { classNames: { base: Ao } }),
            ],
          }),
        }),
        (0, ir.jsx)("div", { className: Vo }),
        (0, ir.jsx)("div", { className: jo }),
        (0, ir.jsxs)("div", {
          className: Uo,
          children: [
            (0, ir.jsx)("div", {
              className: al,
              onMouseEnter: j,
              onClick: C,
              children: (0, ir.jsx)("div", { className: sl, onClick: y }),
            }),
            (0, ir.jsxs)("div", {
              className: Ko,
              children: [
                (0, ir.jsxs)("div", {
                  ...b,
                  className: Go,
                  children: [
                    (0, ir.jsx)("div", { className: yo }),
                    (0, ir.jsx)("div", { className: Xo, children: x }),
                  ],
                }),
                (0, ir.jsxs)("div", {
                  className: Yo,
                  children: [
                    (0, ir.jsx)("div", { className: qt(Jo, 0 === n && el) }),
                    (0, ir.jsx)("div", { className: qt(Qo, 1 === n && tl) }),
                  ],
                }),
              ],
            }),
            (0, ir.jsx)("div", {
              className: al,
              onMouseEnter: j,
              onClick: C,
              children: (0, ir.jsx)("div", { className: nl, onClick: y }),
            }),
          ],
        }),
      ],
    });
  }),
  ml = $s(function () {
    const { model: e } = vo(),
      [t, a] = (0, wn.useState)(e.selectedPreset.get().mType || go.Common),
      s = e.computes.optionalDevicesResultTypeForPreset(t),
      n = s === _o.Linked,
      r = s === _o.Combined,
      i = n || r,
      o = s === _o.NoData && go.Legendary,
      l = e.state.get() === po.NoDataAtAll,
      c = e.state.get() === po.NotSuitableVehicle;
    return (0, ir.jsxs)("div", {
      className: qt(bo, t === go.Legendary && xo, i && Co, o && wo),
      children: [
        (0, ir.jsx)("div", { className: qt(Bo, (l || c) && Oo) }),
        (0, ir.jsx)(ul, {
          notSuitableVehicle: c,
          noData: l,
          noDataLegendary: o,
          combined: r,
          optionalDevicesResultType: s,
          currentPage: t,
          setCurrentPage: a,
        }),
      ],
    });
  }),
  pl = "EquipmentAssistant_c5998863",
  _l = $s(function ({ className: e }) {
    const { model: t } = vo(),
      a = t.state.get() === po.Hidden;
    return (0, ir.jsx)("div", {
      className: qt(pl, e),
      "data-test-id": "equipmentAssistant",
      children: !a && (0, ir.jsx)(ml, {}),
    });
  }),
  hl = "TankInfo_5a43ab26",
  gl = "TankInfo_ttc_b7c2d1d7",
  fl = "TankInfo_techParams_3f23a8c3",
  vl = "TankInfo_text_3d2affa7",
  bl = "TankInfo_equipmentAssistant_6633e061",
  xl = "TankInfo_vehicleInfo_6633e061",
  yl = "TankInfo_summary_1066f4ee",
  Cl = "TankInfo_accordionDetails_e30a5dd6",
  jl = Bt.resolve("aliases"),
  wl = ls("LoadoutScreenTankInfo"),
  Nl = je({ summary: yl, accordionDetails: Cl }),
  Il = $s(function ({ rootId: e, className: t, children: a }) {
    const s = tr().model.selectedVehicle(),
      n = tr().model.selectedVehicleStatistics();
    if (s && n)
      return (0, ir.jsxs)(wl, {
        className: qt(hl, t),
        children: [
          (0, ir.jsxs)(g, {
            className: xl,
            children: [
              (0, ir.jsx)(g.Level, { className: vl, value: s.level }),
              K(s.type) && (0, ir.jsx)(g.Type, { type: s.type, premium: n.elite }),
              (0, ir.jsx)(g.Name, { className: vl, children: s.shortName }),
            ],
          }),
          (0, ir.jsx)("div", {
            className: gl,
            children: (0, ir.jsx)(ni, {
              options: { rootId: e ?? jl.read((e) => e.hangar.shared.VehicleParams("resId")) },
              children: (0, ir.jsx)(uo, { className: fl, classNames: Nl }),
            }),
          }),
          a,
        ],
      });
  });
function kl({ className: e }) {
  return (0, ir.jsx)(fo, {
    options: { rootId: jl.read((e) => e.hangar.shared.OptionalDevicesAssistant("resId")) },
    children: (0, ir.jsx)(_l, { className: qt(bl, e) }),
  });
}
var Sl = $s(function ({ className: e }) {
    return (0, ir.jsx)(Il, {
      className: e,
      children: Os().location.startsWith("/hangar/loadout/equipment") && (0, ir.jsx)(kl, {}),
    });
  }),
  Pl = "ScreenWrapper_39a2fe74",
  El = "ScreenWrapper_inner_f586f6da",
  Ml = "ScreenWrapper_content_42e9ccec",
  Ll = "ScreenWrapper_info_b6387d23",
  Al = "ScreenWrapper_flag_bc3e1d2e",
  Tl = Bt.resolve("aliases"),
  Dl = ls("LoadoutScreenWrapper", Pl),
  Bl = ls("ScreenWrapperInfo", Ll),
  Ol = ls("ScreenWrapperContent", Ml);
var Vl = (0, wn.createContext)({ ttcEnabled: !1 });
function Rl({ classNames: e, children: t }) {
  const a = tr().model.selectedVehicle();
  return (0, ir.jsxs)(Dl, {
    className: e?.base,
    children: [
      a &&
        (0, ir.jsx)(mt, { className: qt(Al, e?.flag), path: `flags.c_600x450.${ct(a.nationId)}` }),
      (0, ir.jsx)("div", { className: El, children: t }),
    ],
  });
}
var Hl = $s(function ({ classNames: e, children: t }) {
    const a = (function () {
        const e = tr().model.selectedVehicle(),
          t = Zr(),
          a = me(Tl.read((e) => e.hangar.shared.VehicleParams("resId")));
        return Boolean(e) && (!t || t.model.computed.ttcEnabled()) && a;
      })(),
      s = (0, wn.useMemo)(() => ({ ttcEnabled: a }), [a]);
    return (0, ir.jsx)(Vl.Provider, {
      value: s,
      children: (0, ir.jsxs)(Rl, {
        classNames: { base: e?.base, flag: e?.flag },
        children: [
          (0, ir.jsx)(Ol, { className: e?.content, children: t }),
          (0, ir.jsx)(Bl, {
            className: e?.info,
            children: a && (0, ir.jsx)(Sl, { className: e?.tankInfo }),
          }),
        ],
      }),
    });
  }),
  $l = { buySlot: "buySlot", buyTank: "buyTank", restoreTank: "restoreTank", rentTank: "rentTank" },
  zl = {
    [$l.buySlot]: "buy_slot",
    [$l.buyTank]: "buy_vehicle_new",
    [$l.restoreTank]: "restore_vehicle",
    [$l.rentTank]: "wot_plus_slot",
  },
  Fl = (e, t) => ({
    left: [...(t != Qn ? [$l.rentTank] : [])],
    right: [$l.buyTank, ...(e > 0 ? [$l.restoreTank] : []), $l.buySlot],
  }),
  Wl = (e) => e in $l;
function ql(e, t) {
  return (0, wn.useMemo)(() => {
    if (!t) return { currentIndex: -1, currentPosition: -1 };
    const a = e.indexOf(t);
    return { currentIndex: a, currentPosition: a >= 0 ? a + 1 : -1 };
  }, [e, t]);
}
function Zl(e, t, a, s, n, r) {
  const i = (0, wn.useRef)(null);
  (0, wn.useLayoutEffect)(() => {
    function o() {
      const o = e.getWrapperSize(),
        l = e.animationScroll.scrollPosition.get();
      if (!o) return;
      r && e.applyScroll(0, { immediate: !0 });
      const c = a - q(1),
        d = l,
        u = l + o,
        m = c * Math.floor(t / s),
        p = m + c,
        _ = m - (Math.floor(o / c) / 2) * c;
      if (m > d && p < u)
        return (
          i.current && n && i.current - n !== 0 && e.applyScroll(_, { immediate: !0 }),
          void (i.current = n)
        );
      ((i.current = n), e.applyScroll(_, { immediate: !0 }));
    }
    return (
      o(),
      new xe().add(e.events.on("resizeHandled", o)).add(e.events.on("recalculateContent", o))
        .dispose
    );
  }, [t, e, a, s, r, n]);
}
var Gl = "Content_7ccb81a0",
  Ul = "Content_disabledOverlay_a8908196",
  Kl = "Content_base__disabled_da09528a",
  Xl = "Content_base__selected_da09528a",
  Yl = "Content_base__empty_da09528a";
function Jl({ children: e, selected: t, disabled: a, empty: s }) {
  return (0, ir.jsxs)("div", {
    "data-name": "Content",
    className: qt(Gl, s && Yl, t && Xl, a && Kl),
    children: [e, a && (0, ir.jsx)("div", { className: Ul })],
  });
}
var Ql = "Slot_977dd8f1",
  ec = "Slot_base__wrapper_ae3081b5",
  tc = "Slot_base__disabled_334cc10f",
  ac = "Slot_base__empty_d386066c",
  sc = "Slot_content_1a27c8cf",
  nc = "Slot_base__active_71f19f5c",
  rc = "Slot_base__selected_71f19f5c",
  ic = "Slot_selected_6e9f21df",
  oc = "Slot_selected__border_e2a17304",
  lc = (0, wn.memo)(function ({
    children: e,
    selected: t = !1,
    disabled: a = !1,
    active: s,
    className: n,
    ...r
  }) {
    const i = a || void 0 === r.onClick;
    return (0, ir.jsx)("div", {
      ...r,
      "data-name": "Slot",
      className: qt(Ql, s && nc, t && rc, a && tc, i && ac, ec, n),
      children: (0, ir.jsxs)("div", {
        className: sc,
        children: [
          (0, ir.jsx)(Jl, { selected: t, disabled: a, empty: i, children: e }),
          t && (0, ir.jsx)("div", { className: qt(ic, oc) }),
          (0, ir.jsx)("div", { className: ic }),
        ],
      }),
    });
  }),
  cc = "ActionCards_wrapper_690d669a",
  dc = "ActionCards_text_cdbc926",
  uc = "ActionCards_wrapper__double_70640c01",
  mc = "ActionCards_content_a46de8cf",
  pc = "ActionCards_content__buySlot_a70e9708",
  _c = "ActionCards_icon_f8219d70",
  hc = "ActionCards_contentIcon_166df330",
  gc = "ActionCards_currency_ac7c654f",
  fc = "ActionCards_discount_967a7825",
  vc = {
    [Yn]: "menu.tankCarousel.wotPlusSelectionPending",
    [Jn]: "menu.tankCarousel.wotPlusSelectionAvailable",
  },
  bc = ts(function ({ type: e }) {
    const t = tr(),
      a = t.model.slots.price.currency.get(),
      s = t.model.slots.price.value.get(),
      n = t.model.slots.free.get(),
      r = t.model.slots.recover.get(),
      i = t.model.slots.discount.get(),
      o = t.model.telecomRentStatus.get();
    if (e === $l.buySlot)
      return (0, ir.jsx)("div", {
        className: gc,
        children: (0, ir.jsx)(Vt, {
          type: y.currency,
          size: Qe.extraSmall,
          enabled: i,
          classNames: { icon: fc },
          children: (0, ir.jsx)(ks, {
            type: a,
            size: Qe.extraSmall,
            reverse: !0,
            classNames: { base: qt(mc, pc), icon: hc },
            children: s,
          }),
        }),
      });
    if (e === $l.rentTank) {
      const e = vc[o];
      return e ? (0, ir.jsx)(yt, { className: dc, upgradeLegacy: !0, path: e }) : null;
    }
    return (0, ir.jsxs)("div", {
      className: mc,
      children: [
        e === $l.buyTank &&
          (0, ir.jsx)(yt, {
            upgradeLegacy: !0,
            path: "menu.tankCarousel.vehicleStates.buyTankEmptyCount",
            params: { count: n },
          }),
        e === $l.restoreTank &&
          (0, ir.jsx)(yt, {
            upgradeLegacy: !0,
            path: "menu.tankCarousel.vehicleStates.restoreTankCount",
            params: { count: r },
          }),
      ],
    });
  });
function xc({ type: e, width: t, height: a, doubleRow: s, className: n }) {
  const r = tr(),
    i = kt(),
    o = r.model.slots.price.value.get(),
    l = r.model.slots.price.defaultValue.get(),
    c = r.model.slots.discount.get();
  r.model.telecomRentStatus.get();
  const d = Bt.resolve("strings"),
    u = Nt(`hangar.carousel.actionCards.x48x48.${e}`, `hangar.carousel.actionCards.x96x96.${e}`),
    m = Cs({
      header: d.readOrEmpty(`tooltips.tanks_carousel.${zl[e]}.header`),
      body: d.readOrEmpty(`tooltips.tanks_carousel.${zl[e]}.body`),
    }),
    p = Je(
      "actionSlotPrice",
      (0, wn.useMemo)(() => [[o], [l]], [o, l]),
      (0, wn.useMemo)(() => ({ disabled: !c }), [c]),
    ),
    _ = c && zl[e] === zl.buySlot ? p : m;
  return (0, ir.jsx)(lc, {
    ..._,
    className: n,
    style: { width: void 0 !== t ? `${t}px` : void 0, height: void 0 !== a ? `${a}px` : void 0 },
    "data-test-id": e,
    onClick: function (t) {
      (_.onClick(), i.play("click", { target: "vehicle:action-cards", original: t }));
      const a = {
        [$l.buySlot]: r.controls.buySlot,
        [$l.buyTank]: r.controls.goBuyVehicle,
        [$l.restoreTank]: r.controls.goRecoverVehicle,
        [$l.rentTank]: r.controls.selectTelecomRentalVehicle,
      }[e];
      if ("function" != typeof a)
        return console.error(`Unknown action type ${e} in ${xc.name} handleClick`);
      a();
    },
    onMouseEnter: function (e) {
      (_.onMouseEnter(e), i.play("mouse-enter", { target: "vehicle:action-cards", original: e }));
    },
    children: (0, ir.jsxs)("div", {
      className: qt(cc, s && uc),
      children: [
        (0, ir.jsx)(mt, {
          className: _c,
          path: `hangar.carousel.actionCards.x32x32.${e}`,
          adaptive: { medium: { path: u } },
        }),
        (0, ir.jsx)("div", {
          className: dc,
          children: (0, ir.jsx)(yt, { path: `menu.tankCarousel.vehicleStates.${e}` }),
        }),
        (0, ir.jsx)(bc, { type: e }),
      ],
    }),
  });
}
var yc = "54033",
  Cc = "50705",
  jc = "56833",
  wc = "51201",
  Nc = { [yc]: "alpha", [Cc]: "alpha", [wc]: "super", [jc]: "super" },
  Ic = "ammoNotFull",
  kc = "crewNotFull",
  Sc = "exploded",
  Pc = "destroyed",
  Ec = "damaged",
  Mc = "rentable",
  Lc = "rentableAgain",
  Ac = "rentalIsOver",
  Tc = "tooHeavy",
  Dc = "unsuitableToQueue",
  Bc = "unsuitableToUnit",
  Oc = "inPrebattle",
  Vc = "battle",
  Rc = "wot_plus_exclusive_vehicle_disabled",
  Hc = {
    [Ic]: "ammo",
    [kc]: "crew",
    [Sc]: "repair",
    [Pc]: "repair",
    [Ec]: "repair",
    [Mc]: "rental",
    [Lc]: "rental",
    [Ac]: "rental",
    [Tc]: "notSuitable",
    [Dc]: "notSuitable",
    [Bc]: "notSuitable",
    [Oc]: "inPlatoon",
    [Vc]: "inBattle",
    [Rc]: "notSuitable",
  };
function $c(e, t, a) {
  return !(!e || "disabled" === t || !a) && a.status !== Dc && a.maxBpScore > 0;
}
function zc(e) {
  return e > 2;
}
var [Fc, Wc, qc] = ms()(({ observableModel: e }) => ({
    ...e.primitives([
      "isCrystalEarnEnabled",
      "isDailyMultipliedXpEnabled",
      "isInfiniteAmmo",
      "isFreeXpReserveEnabled",
    ]),
  })),
  Zc = () => (0, wn.useContext)(qc.Context),
  Gc = {
    "media-wrapper": "ProBoost_media-wrapper_7b71aa2e",
    root: "ProBoost_root_7b71aa2e",
    base: "ProBoost_7490b440",
    arrow: "ProBoost_arrow_346b5e61",
    glow: "ProBoost_glow_280ac9aa",
    base__double: "ProBoost_base__double_b53eea3f",
    base__active: "ProBoost_base__active_7b71aa2e",
    corner: "ProBoost_corner_9f13801e",
    base__activating: "ProBoost_base__activating_7b71aa2e",
    "arrow-brightness-activating": "ProBoost_arrow-brightness-activating_7b71aa2e",
    "arrow-translation-activating": "ProBoost_arrow-translation-activating_7b71aa2e",
    "glow-activating": "ProBoost_glow-activating_7b71aa2e",
    triangle: "ProBoost_triangle_ae0f2fba",
    "triangle-opacity-activating": "ProBoost_triangle-opacity-activating_7b71aa2e",
    "triangle-translation-activating": "ProBoost_triangle-translation-activating_7b71aa2e",
    triangle__1: "ProBoost_triangle__1_1cb04326",
    triangle__2: "ProBoost_triangle__2_39aff7fd",
    triangle__3: "ProBoost_triangle__3_e738f7f2",
    base__deactivating: "ProBoost_base__deactivating_7b71aa2e",
    "arrow-deactivating": "ProBoost_arrow-deactivating_7b71aa2e",
  },
  Uc = {
    inactive: Gc.base__inactive,
    activating: Gc.base__activating,
    active: Gc.base__active,
    deactivating: Gc.base__deactivating,
  };
function Kc({ className: e, doubleRow: t, state: a = "inactive", isCornerHidden: s = !1 }) {
  return "inactive" === a
    ? null
    : (0, ir.jsxs)("div", {
        className: qt(Gc.base, a && Uc[a], t && Gc.base__double, e),
        children: [
          (0, ir.jsx)("div", { className: Gc.glow }),
          !s && (0, ir.jsx)("div", { className: Gc.corner }),
          (0, ir.jsx)("div", { className: Gc.arrow }),
          [Gc.triangle__1, Gc.triangle__2, Gc.triangle__3].map((e) =>
            (0, ir.jsx)("div", { className: qt(Gc.triangle, e) }, e),
          ),
        ],
      });
}
var Xc = "Background_1089bc1c",
  Yc = "Background_wotPlus_3cf6035a",
  Jc = "Background_crystal_6112fa42",
  Qc = "Background_freeXP_6b1a03f6",
  ed = "Background_bpBonus_cf76872",
  td = "Background_multiplier_284cda6c",
  ad = "Background_flag_beb58b8",
  sd = "Background_base__double_26effab7",
  nd = "Background_flag__active_de322c1b",
  rd = "Background_vehicle_23ef6e2b",
  id = "Background_vehicle__dimmed_7f14a6c7",
  od = "Background_crystal__limit_61072361",
  ld = "Background_freeXP__limit_5753f79d",
  cd = ls("Favorite", "Background_favorite_d98f92cc", {
    variants: { active: { true: "Background_favorite__active_7f14a6c7" } },
  });
function dd({ nationId: e, selected: t, active: a, className: s }) {
  return (0, ir.jsx)(mt, {
    className: qt(ad, t || (a && nd), s),
    path: `hangar.carousel.cards.flags.x400x300.${ct(e)}`,
    position: "top left",
  });
}
var ud = ts(function ({ vehicle: e, statistic: t, validBP: a, doubleRow: s, classNames: n }) {
  const r = Zc()?.model,
    i = r?.isCrystalEarnEnabled.get() ?? !0,
    o =
      (_s(t?.numberOfCrystalEarned ?? [], 1) ?? 0) <= (_s(t?.numberOfCrystalEarned ?? [], 0) ?? 0),
    l = t?.proBoostActive,
    c = t?.fromWotPlus,
    d = i && e.crystalEarning && !c,
    u = Ha(l),
    m = (r?.isDailyMultipliedXpEnabled.get() ?? !0) && zc(Number(t?.bonusMultiplier)),
    p = (0, wn.useMemo)(
      () => (l ? (!1 === u ? "activating" : "active") : u ? "deactivating" : "inactive"),
      [l, u],
    );
  return (0, ir.jsxs)(ir.Fragment, {
    children: [
      c && (0, ir.jsx)("div", { className: qt(Yc, n?.wotPlus) }),
      (0, ir.jsx)(Kc, { state: p, className: n?.proBoostIcon, doubleRow: s, isCornerHidden: d }),
      d && (0, ir.jsx)("div", { className: qt(Jc, o && od, n?.crystal) }),
      t?.bpSpecial && a && (0, ir.jsx)("div", { className: qt(ed, n?.bpBonus) }),
      m && (0, ir.jsx)("div", { className: td }),
    ],
  });
});
function md({
  vehicle: e,
  validBP: t,
  dimmed: a,
  active: s,
  statistic: n,
  selected: r,
  doubleRow: i,
  ...o
}) {
  const l = (Zc()?.model.isFreeXpReserveEnabled.get() ?? !1) && e.freeXpReserve;
  return (0, ir.jsxs)("div", {
    ...o,
    className: qt(Xc, i && sd, o.className),
    children: [
      (0, ir.jsx)(dd, { nationId: e.nationId, active: s, selected: r }),
      l && (0, ir.jsx)("div", { className: qt(Qc, n?.isFreeXpLimitReached && ld) }),
      (0, ir.jsx)(Ls, {
        className: qt(rd, ((n?.status && "undamaged" !== n.status) || a) && id),
        name: e.name,
      }),
      (0, ir.jsx)(ud, { vehicle: e, statistic: n, validBP: t, doubleRow: i }),
      (0, ir.jsx)(cd, { active: e.favorite }),
    ],
  });
}
var pd = "Bonuses_8169b4b3",
  _d = "Bonuses_bonus_91f120c3",
  hd = "Bonuses_bonus__active_2364401e",
  gd = "Bonuses_bonusIcon_b65fb47f",
  fd = "Bonuses_bonusValue_322db074",
  vd = "Bonuses_bonusValue__highlighted_4bcc07c6",
  bd = "Bonuses_rent_ea11a7e4",
  xd = "Bonuses_base__double_ca1cd57b",
  yd = "Bonuses_icon_3991db74",
  Cd = "Bonuses_text_a556857c",
  jd = Bt.resolve("strings");
function wd({
  bonusMultiplier: e,
  vehicleId: t,
  restBonusEnabled: a,
  className: s,
  classNames: n,
}) {
  const r = zc(e),
    i = L({
      resId: R.aliases.hangar.shared.VehiclesStatistics("resId"),
      contentId: R.views.mono.rest_bonus.tooltips.rest_bonus_tooltip("resId"),
      args: { intCD: t },
      disabled: !a,
    });
  return (0, ir.jsxs)("div", {
    className: qt(_d, -1 !== e && hd, s),
    ...i,
    children: [
      (0, ir.jsx)("div", { className: qt(gd, n?.icon) }),
      (0, ir.jsx)("div", {
        className: qt(fd, n?.value, r && vd),
        children: `${jd.readOrEmpty("common.multiplierSmall")}${e}`,
      }),
    ],
  });
}
var Nd = ts(function ({ vehicle: e, statistic: t, doubleRow: a, ...s }) {
    const n = Zc()?.model.isDailyMultipliedXpEnabled.get() ?? !0;
    return (0, ir.jsxs)("div", {
      ...s,
      className: qt(pd, a && xd, s.className),
      children: [
        n &&
          t &&
          (0, ir.jsx)(wd, {
            bonusMultiplier: t.bonusMultiplier,
            vehicleId: e.vehicleId,
            restBonusEnabled: t.restBonusEnabled,
          }),
        (0, ir.jsx)(St.ShortCounter, {
          time: e.rent.leftTime,
          wins: e.rent.leftWins,
          battles: e.rent.leftBattles,
          classNames: { base: bd, icon: yd, text: Cd },
        }),
      ],
    });
  }),
  Id = {
    "media-wrapper": "Information_media-wrapper_6e8d4f26",
    root: "Information_root_6e8d4f26",
    base: "Information_dd628d50",
    info: "Information_info_b2948982",
    details: "Information_details_e5340a0c",
    base__double: "Information_base__double_6e8d4f26",
    text: "Information_text_a2b2c19b",
    text__level: "Information_text__level_e5a9014e",
    text__premium: "Information_text__premium_741ebb2f",
    truncatedText: "Information_truncatedText_ede7ae03",
    battlePass: "Information_battlePass_63749625",
    battlePass__bonus: "Information_battlePass__bonus_6e8d4f26",
    battlePass__active: "Information_battlePass__active_960b5eed",
    bpPoints: "Information_bpPoints_21ee2e63",
    points: "Information_points_b67585b1",
    points__slash: "Information_points__slash_b8c7004e",
    bpShadow: "Information_bpShadow_4248ba9f",
    bpIcon: "Information_bpIcon_a622154",
    prestige: "Information_prestige_95cc4ef2",
    prestige__active: "Information_prestige__active_960b5eed",
    identifier: "Information_identifier_1bcd619a",
    identifier__changeNation: "Information_identifier__changeNation_665b13a2",
    identifier__alpha: "Information_identifier__alpha_6e8d4f26",
    identifier__super: "Information_identifier__super_46b1ed0d",
    identifier__rent: "Information_identifier__rent_1fba5dce",
    identifierIcon: "Information_identifierIcon_3636b34b",
    identifierIcon__alpha: "Information_identifierIcon__alpha_ddf4d235",
    identifierIcon__super: "Information_identifierIcon__super_34b8f5c2",
    identifierIcon__changeNation: "Information_identifierIcon__changeNation_dfee83c8",
  },
  kd = ls("VehicleName", {
    element: (e) => (0, ir.jsx)(g.Name, { ...e }),
    className: Id.text,
    cva: { variants: { premium: { true: Id.text__premium } } },
  });
function Sd({ statistic: e, vehicle: t, className: a, status: s }) {
  const n = Bt.resolve("views"),
    r = Bt.resolve("aliases"),
    i = Bt.resolve("strings"),
    o = L({
      resId: r.read((e) => e.hangar.shared.VehiclesStatistics("resId")),
      contentId: n.read((e) =>
        "paused" !== s
          ? e.mono.battle_pass.tooltips.vehicle_bp_points("resId")
          : e.mono.battle_pass.tooltips.on_pause("resId"),
      ),
      args: { intCD: t?.vehicleId },
    });
  return (0, ir.jsxs)("div", {
    className: qt(
      Id.battlePass,
      e.maxBpScore > 0 && Id.battlePass__active,
      e.bpSpecial && Id.battlePass__bonus,
      a,
    ),
    onMouseEnter: function (e) {
      o?.onMouseEnter(e);
    },
    onMouseLeave: function (e) {
      o?.onMouseLeave();
    },
    children: [
      (0, ir.jsxs)("div", {
        className: Id.bpPoints,
        children: [
          (0, ir.jsx)("div", {
            className: Id.points,
            children: da.formatNumber("integral", e.bpProgress),
          }),
          (0, ir.jsx)("div", {
            className: qt(Id.points, Id.points__slash),
            children: i.readOrEmpty("common.common.slash"),
          }),
          (0, ir.jsx)("div", {
            className: Id.points,
            children: da.formatNumber("integral", e.maxBpScore),
          }),
          (0, ir.jsx)("div", { className: Id.bpShadow }),
        ],
      }),
      (0, ir.jsx)("div", { className: Id.bpIcon }),
    ],
  });
}
function Pd({ statistic: e, elite: t, vehicle: a, selected: s, classNames: n, className: r }) {
  return (0, ir.jsxs)("div", {
    className: qt(Id.details, r),
    children: [
      e &&
        (0, ir.jsx)(g.Prestige, {
          level: e.prestigeLevel,
          grade: e.prestigeGrade,
          type: e.prestigeType,
          direction: st.left,
          className: qt(Id.prestige, s && Id.prestige__active, n?.prestige),
        }),
      (0, ir.jsx)(g.Level, { className: qt(Id.text, Id.text__level, n?.level), value: a.level }),
      K(a.type) &&
        (0, ir.jsx)(g.Type, {
          type: a.type,
          premium: t || e?.elite,
          size: g.Type.sizes.x24x24,
          className: n?.type,
        }),
    ],
  });
}
function Ed({ vehicle: e, className: t, classNames: a }) {
  const s = Nc[e.id],
    n = e.nationChangeAvailable,
    r = e.rent.leftTime > 0 || e.rent.leftWins > 0 || e.rent.leftBattles > 0;
  return (0, ir.jsxs)("div", {
    className: qt(
      Id.identifier,
      Id[`identifier__${s}`],
      n && Id.identifier__changeNation,
      r && Id.identifier__rent,
      t,
    ),
    children: [
      (0, ir.jsx)(kd, {
        className: a?.name,
        premium: e.premium,
        children: (0, ir.jsx)(pa, { className: Id.truncatedText, text: e.shortName }),
      }),
      (s || n) &&
        (0, ir.jsx)("div", {
          className: qt(
            Id.identifierIcon,
            Id[`identifierIcon__${s}`],
            n && Id.identifierIcon__changeNation,
            a?.icon,
          ),
        }),
    ],
  });
}
var Md = ts(function ({ vehicle: e, statistic: t, selected: a, doubleRow: s, ...n }) {
    const r = tr(),
      i = r.model.bpState.active.get(),
      o = r.model.bpState.status.get();
    return (0, ir.jsxs)("div", {
      ...n,
      className: qt(Id.base, s && Id.base__double, n.className),
      children: [
        t && $c(i, o, t) && (0, ir.jsx)(Sd, { vehicle: e, statistic: t, status: o }),
        (0, ir.jsxs)(g, {
          className: Id.info,
          children: [
            (0, ir.jsx)(Pd, { vehicle: e, statistic: t, selected: a }),
            (0, ir.jsx)(Ed, { vehicle: e }),
          ],
        }),
      ],
    });
  }),
  Ld = {
    "media-wrapper": "Overlay_media-wrapper_3c7155a",
    root: "Overlay_root_3c7155a",
    base: "Overlay_ef16c91",
    alert: "Overlay_alert_db4a0e15",
    alertIcon: "Overlay_alertIcon_3d7c077a",
    base__double: "Overlay_base__double_3c7155a",
    alertText: "Overlay_alertText_ca764641",
    alertText__light: "Overlay_alertText__light_bece984e",
  };
ls("Disable", Ld.disable);
function Ad({ status: e, classNames: t, className: a }) {
  const s = Bt.resolve("images"),
    n = Nt(
      `hangar.carousel.cards.alerts.${Hc[e]}`,
      `hangar.carousel.cards.alerts.${Hc[e]}_upscale`,
    ),
    r = Nt(
      "hangar.carousel.cards.alerts.notSuitable",
      "hangar.carousel.cards.alerts.notSuitable_upscale",
    ),
    i = e === Vc || e === Oc;
  return (0, ir.jsxs)("div", {
    className: qt(Ld.alert, a),
    children: [
      (0, ir.jsx)(mt, { className: qt(Ld.alertIcon, t?.icon), path: s.has(n) ? n : r }),
      (0, ir.jsx)(yt, {
        upgradeLegacy: !0,
        className: qt(Ld.alertText, i && Ld.alertText__light, t?.text),
        path: `menu.tankCarousel.vehicleStates.${e}`,
        params: { icon: (0, ir.jsx)(mt, { path: "library.premium_small", width: 34, height: 16 }) },
      }),
    ],
  });
}
function Td({ statistic: e, doubleRow: t, locked: a, ...s }) {
  const n = "undamaged" !== e.status;
  return n || a
    ? (0, ir.jsx)("div", {
        ...s,
        className: qt(Ld.base, t && Ld.base__double, s.className),
        children: n && (0, ir.jsx)(Ad, { status: e.status }),
      })
    : null;
}
var Dd = "Card_e79008fd",
  Bd = "Card_base__double_f8b7f334",
  Od = "Card_content_a6141b08",
  Vd = "Card_border_e9cb9a85",
  Rd = Bt.resolve("views"),
  Hd = Bt.resolve("aliases"),
  $d = ts(function ({
    vehicleId: e,
    selected: t = !1,
    doubleRow: a,
    children: s,
    concurrent: n,
    ...r
  }) {
    const i = tr(),
      o = Pn().model.get(e),
      l = kn().model.get(e),
      c = kt(),
      d = i.model.current.inventoryId.get(),
      u = i.model.prebattleModeActive(),
      m = i.model.bpState.active.get(),
      p = i.model.bpState.status.get(),
      _ = u && !t;
    if (!o || !l) return (0, ir.jsx)(lc, { ...r });
    const h = n ? zd : md;
    return (0, ir.jsxs)(lc, {
      ...r,
      className: qt(!_ && "vehicle-card", r.className),
      selected: t,
      "data-test-id": `vehicleCard-${e}`,
      onMouseEnter: function (e) {
        (c.play("mouse-enter", { target: "vehicle-card", original: e }), r.onMouseEnter?.(e));
      },
      onMouseLeave: function (e) {
        r.onMouseLeave?.(e);
      },
      onClick: _
        ? void 0
        : function (e) {
            u ||
              (o && o.inventoryId === d) ||
              (c.play("click", { target: "vehicle-card", original: e }),
              i.controls.select(o.inventoryId),
              r.onClick?.(e));
          },
      children: [
        (0, ir.jsx)(h, {
          vehicle: o,
          validBP: $c(m, p, l),
          dimmed: u,
          statistic: l,
          selected: t,
          doubleRow: a,
        }),
        (0, ir.jsx)(Fd, {
          concurrent: n,
          statistic: l,
          vehicle: o,
          selected: t,
          disableContextMenu: u,
          locked: _,
          doubleRow: a,
        }),
      ],
    });
  });
function zd(e) {
  const [t, a] = (0, wn.useState)(!0),
    [, s] = (0, wn.useTransition)();
  return (
    (0, wn.useEffect)(() => {
      t && s(() => a(!1));
    }, [t]),
    t ? null : (0, ir.jsx)(md, { ...e })
  );
}
function Fd({
  vehicle: e,
  statistic: t,
  selected: a,
  doubleRow: s,
  concurrent: n,
  disableContextMenu: r,
  locked: i,
}) {
  const [o, l] = (0, wn.useState)(n),
    [, c] = (0, wn.useTransition)(),
    d = ua(
      "vehicle",
      (0, wn.useMemo)(() => ({ inventoryId: e?.inventoryId }), [e?.inventoryId]),
    ),
    u = L({
      resId: Hd.read((e) => e.hangar.shared.VehiclesInventory("resId")),
      contentId: Rd.read((e) => e.mono.hangar.vehicle_tooltip("resId")),
      args: wn.useMemo(() => ({ inventoryId: e?.inventoryId }), [e?.inventoryId]),
    });
  return (
    (0, wn.useEffect)(() => {
      o && c(() => l(!1));
    }, [o]),
    o
      ? null
      : (0, ir.jsxs)("div", {
          ...u,
          ...(!r && d),
          className: qt(Dd, s && Bd),
          children: [
            (0, ir.jsxs)("div", {
              className: Od,
              children: [
                (0, ir.jsx)(Md, { vehicle: e, selected: a, statistic: t, doubleRow: s }),
                (0, ir.jsx)(Nd, { vehicle: e, statistic: t, doubleRow: s }),
              ],
            }),
            (0, ir.jsx)(Td, { statistic: t, doubleRow: s, locked: i }),
          ],
        })
  );
}
var Wd = {
  "media-wrapper": "ActiveSlots_media-wrapper_54b124fa",
  root: "ActiveSlots_root_54b124fa",
  emptySlots: "ActiveSlots_emptySlots_a9aa2f04",
};
function qd({ cardHeight: e, className: t }) {
  return (0, ir.jsx)(lc, {
    className: t,
    style: { height: `${e}px` },
    children: (0, ir.jsx)("div", { className: Wd.vehicleSlot }),
  });
}
var Zd = ts(function ({ vehicleId: e, cardHeight: t, className: a }) {
  const s = tr().model.selectedVehicle()?.id,
    n = zr(Number(e)),
    r = (0, wn.useMemo)(() => ({ height: `${t}px` }), [t]);
  return void 0 === e
    ? (console.error("VehicleId is not defined"),
      (0, ir.jsx)(qd, { className: qt(Vd, a), cardHeight: t }))
    : "emptySlot" === e
      ? (0, ir.jsx)(qd, { className: qt(Vd, a), cardHeight: t })
      : Wl(e)
        ? (0, ir.jsx)(xc, { className: qt(Vd, a), type: e, height: t })
        : (0, ir.jsx)(k, {
            failure: () => (0, ir.jsx)(qd, { className: qt(Vd, a), cardHeight: t }),
            children: (0, ir.jsx)($d, {
              ...n,
              concurrent: !0,
              vehicleId: e,
              selected: e === s,
              className: qt(Vd, a),
              style: r,
            }),
          });
});
var Gd = {
  "media-wrapper": "VehiclesList_media-wrapper_f0d596a8",
  root: "VehiclesList_root_f0d596a8",
  content: "VehiclesList_content_14a13d69",
  scroll: "VehiclesList_scroll_82155daa",
  scroll__noUpscaleExtraLarge: "VehiclesList_scroll__noUpscaleExtraLarge_6e09ff1f",
  scrollWrapper: "VehiclesList_scrollWrapper_a183bbcc",
  scroll__top: "VehiclesList_scroll__top_f0d596a8",
  scroll__bottom: "VehiclesList_scroll__bottom_f0d596a8",
  scroll__both: "VehiclesList_scroll__both_f0d596a8",
  scrollContent: "VehiclesList_scrollContent_cad65772",
  scrollContent__empty: "VehiclesList_scrollContent__empty_b1e064f7",
  verticalBar: "VehiclesList_verticalBar_a05c0fc5",
  verticalBar__ttc: "VehiclesList_verticalBar__ttc_f6c5f8fd",
  scrollbarBar__empty: "VehiclesList_scrollbarBar__empty_eac7b312",
  card: "VehiclesList_card_c6b45a0b",
};
function Ud({ children: e, ...t }) {
  const { api: a } = jt();
  return (0, ir.jsx)(Pe, { ...t, api: a, className: Gd.content, children: e });
}
var Kd = ts(function (e) {
    const t = tr(),
      a = Xn(),
      s = Zr(),
      { api: n } = jt(),
      [r, i] = Da(n),
      { upscale: o, screenHeightRem: l } = Tt(),
      c = a?.model.current(),
      d = t.model.current.list(),
      u = c && 0 === d.length,
      m = s?.model.computed.ttcEnabled(),
      p = l > v.extraLarge.height && !o;
    return (0, ir.jsxs)("div", {
      className: qt(Gd.scroll, p && Gd.scroll__noUpscaleExtraLarge, Gd[`scroll__${mi(r, i)}`]),
      children: [
        (0, ir.jsx)(Ya, {
          ...e,
          classNames: {
            ...e.classNames,
            wrapper: Gd.scrollWrapper,
            content: qt(Gd.scrollContent, u && Gd.scrollContent__empty),
          },
          children: e.children,
        }),
        !n.disabled &&
          (0, ir.jsx)(_t, { classNames: { base: qt(Gd.verticalBar, m && Gd.verticalBar__ttc) } }),
      ],
    });
  }),
  Xd = ts(function ({ extraColumns: e = 0 }) {
    const t = tr(),
      a = Xn(),
      s = rr(),
      { api: n } = jt(),
      r = a?.model.current(),
      i = t.model.prebattleModeActive(),
      o = la(ii, oi),
      c = o.row + e,
      d = q(o.height),
      u = t.model.current.ids(),
      m = t.model.current.list(),
      p = t.model.selectedVehicle(),
      _ = t.model.telecomRentStatus.get(),
      h = p?.id,
      g = Ha(h),
      { currentIndex: f } = ql(u, h),
      v = (function (e, t, a) {
        const [s, n] = (0, wn.useState)(0);
        return (
          (0, wn.useLayoutEffect)(() => {
            function s() {
              const s = e.getWrapperSize();
              w(s) && n(Math.floor(s / t) * a);
            }
            const r = e.events.on("resizeHandled", s),
              i = e.events.on("recalculateContent", s);
            return () => {
              (r(), i());
            };
          }, [e, t, a]),
          s
        );
      })(n, d, c),
      b = Fl(t.model.slots.recover.get(), _),
      x = r ? [] : b.right,
      { activeSlotsAmount: y, activeSlotsIds: C } =
        ((j = u),
        (N = r ? [] : b.left),
        (I = x),
        (k = v),
        (S = c),
        (0, wn.useMemo)(() => {
          if (!k) return { activeSlotsAmount: 0, activeSlotsIds: [] };
          const e = j.length + N.length + I.length,
            t = ((S - (e % S)) % S) + S,
            a = Math.max(0, k + S - e);
          return {
            activeSlotsAmount: e,
            activeSlotsIds: [...N, ...j, ...I, ...Array(0 === a ? t : a).fill("emptySlot")],
          };
        }, [N, S, j, k, I]));
    var j, N, I, k, S;
    return (
      Zl(n, f, d, c, u.length),
      (function (e, t, a, s, n) {
        function r(s) {
          a(-1 !== e ? t[e + s].inventoryId : t[0].inventoryId);
        }
        const i = [
          { key: l.ARROW_DOWN, blockKey: e > t.length - (s + 1), action: () => r(s) },
          { key: l.ARROW_UP, blockKey: e < s, action: () => r(-s) },
          { key: l.ARROW_LEFT, blockKey: e % s === 0, action: () => r(-1) },
          {
            key: l.ARROW_RIGHT,
            blockKey: e % s === s - 1 || e === t.length - 1,
            action: () => r(1),
          },
          { key: l.HOME, blockKey: 0 === t.length, action: () => a(t[0].inventoryId) },
          { key: l.END, blockKey: 0 === t.length, action: () => a(t[t.length - 1].inventoryId) },
        ];
        for (const { key: o, blockKey: c, action: d } of i) {
          const e = n || c ? l.NONE : o;
          ee(e, d);
        }
      })(f, m, t.controls.select, c, 0 === u.length || i),
      (0, wn.useEffect)(() => {
        n.setDisabled(v >= y);
      }, [n, v, y]),
      (0, wn.useEffect)(() => {
        s && s.model.computeds.enabled() && h !== g && s.controls.reset();
      }, [h, g, s]),
      (0, ir.jsxs)(ir.Fragment, {
        children: [
          (0, ir.jsx)(Ia, {
            api: n,
            elementHeight: d - q(1),
            direction: "vertical",
            totalElements: C.length,
            wrappers: { Content: Ud },
            renderScroll: (e) =>
              (0, ir.jsx)(Kd, { ...e, style: { "--card-width": 100 / c + "%" } }),
            itemsPerRow: c,
            renderElement: (e) =>
              (0, ir.jsx)(Zd, { vehicleId: C[e], cardHeight: d, className: Gd.card }, C[e] ?? e),
          }),
          s &&
            s.model.computeds.enabled() &&
            (0, ir.jsx)($r, { freeSpaceRem: 0, tipSize: "32rem", position: "right" }),
        ],
      })
    );
  }),
  Yd = "EmptyStateMessage_923658c6",
  Jd = "EmptyStateMessage_title_278b22ff",
  Qd = "EmptyStateMessage_description_5a4f259e",
  eu = Bt.resolve("strings"),
  tu = ts(function (e) {
    const t = Xn(),
      a = tr(),
      s = t?.model.current();
    if (!s || 0 !== a.model.current.amount()) return null;
    const n = 0 === s?.list.length ? "empty_list" : "not_found";
    return (0, ir.jsxs)("div", {
      className: qt(Yd, e.className),
      children: [
        (0, ir.jsx)("div", {
          className: Jd,
          children: eu.readOrEmpty(`playlists.empty_state.${n}.title`),
        }),
        (0, ir.jsx)("div", {
          className: Qd,
          children: eu.readOrEmpty(`playlists.empty_state.${n}.body`),
        }),
      ],
    });
  });
function au(e) {
  return { id: e.id, tankmanId: e.tankmanId, roles: j(e.roles) };
}
var su = "disabled",
  [nu, ru] = ms("CrewModel")(
    ({ observableModel: e }) => {
      const t = {
          ...e.primitives([
            "state",
            "acceleratedTraining",
            "intensiveTraining",
            "vehicleNation",
            "vehicleType",
            "vehicleName",
          ]),
          ...e.primitives({ hasDog: "withDog" }),
          slots: e.arrayClone("slots"),
          crew: e.transform(Ss("id", Aa), "crew"),
        },
        a = Pa.structural(() => We(t.slots.get(), au)),
        s = Pa.model((e) => t.crew.get()[e]),
        n = Pa.primitive((e) => {
          const t = s(e);
          return (t?.newPerksCount ?? 0) + (t?.newBonusPerksCount ?? 0);
        }),
        r = Pa.primitive(() => t.state.get() === su);
      return { ...t, computes: { slots: a, newPerksToLearn: n, tankmanById: s, disabled: r } };
    },
    ({ externalModel: e }) => ({
      openCrew: e.createCallback((e) => ({ crewSlotId: e }), "onOpenCrew"),
      openBarracks: e.createCallback((e) => ({ crewSlotId: e }), "onOpenBarracks"),
      toggleAcceleratedTraining: e.createCallbackNoArgs("onToggleAcceleratedTraining"),
      toggleIntensiveTraining: e.createCallbackNoArgs("onToggleIntensiveTraining"),
      showDogInfo: e.createCallbackNoArgs("onDogMoreInfoClick"),
    }),
  ),
  iu = "doge_role",
  ou = (0, wn.createContext)(null);
function lu() {
  const e = (0, wn.useContext)(ou);
  return (Ds(null !== e, "You can use crew context hooks only with crew slot component"), e);
}
var cu = {
    [ia.commander]: (e) =>
      (0, ir.jsx)("svg", {
        width: 18,
        height: 18,
        viewBox: "0 0 18 18",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        ...e,
        children: (0, ir.jsx)("path", {
          fillRule: "evenodd",
          clipRule: "evenodd",
          d: "M15.8941 4.6285C15.8456 4.45146 15.7404 4.29519 15.5947 4.18358C15.449 4.07198 15.2707 4.01118 15.0871 4.0105H11.5201V4.8631H9.84012V4.0105H8.16012V4.8631H6.48012V4.0105H2.91372C2.72995 4.01092 2.55139 4.07159 2.40541 4.18322C2.25943 4.29485 2.15409 4.45126 2.10552 4.6285L0.72852 9.5191C0.642995 9.82414 0.599791 10.1395 0.600119 10.4563V15.9475C0.598522 16.1719 0.686107 16.3878 0.843622 16.5477C1.00114 16.7076 1.21569 16.7984 1.44012 16.8001H4.80012C5.02455 16.7984 5.2391 16.7076 5.39662 16.5477C5.55413 16.3878 5.64172 16.1719 5.64012 15.9475V11.6845C5.63852 11.4601 5.72611 11.2442 5.88362 11.0843C6.04114 10.9244 6.25569 10.8336 6.48012 10.8319H8.16012V11.6845H9.84012V10.8319H11.5201C11.7445 10.8336 11.9591 10.9244 12.1166 11.0843C12.2741 11.2442 12.3617 11.4601 12.3601 11.6845V15.9475C12.3585 16.1719 12.4461 16.3878 12.6036 16.5477C12.7611 16.7076 12.9757 16.7984 13.2001 16.8001H16.5601C16.7845 16.7984 16.9991 16.7076 17.1566 16.5477C17.3141 16.3878 17.4017 16.1719 17.4001 15.9475V10.4563C17.4002 10.139 17.3565 9.82327 17.2705 9.5179L15.8941 4.6285ZM8.16012 9.1285H6.48012V6.5683H8.16012V9.1285ZM11.5201 9.1285H9.84012V6.5683H11.5201V9.1285ZM13.2001 0.600098H12.3601C12.1357 0.601842 11.9211 0.692631 11.7636 0.852509C11.6061 1.01239 11.5185 1.22827 11.5201 1.4527V2.3053C11.5185 2.52973 11.6061 2.74561 11.7636 2.90549C11.9211 3.06536 12.1357 3.15615 12.3601 3.1579H13.2001C13.4245 3.15615 13.6391 3.06536 13.7966 2.90549C13.9541 2.74561 14.0417 2.52973 14.0401 2.3053V1.4527C14.0417 1.22827 13.9541 1.01239 13.7966 0.852509C13.6391 0.692631 13.4245 0.601842 13.2001 0.600098ZM5.64012 0.600098H4.80012C4.57569 0.601842 4.36114 0.692631 4.20362 0.852509C4.04611 1.01239 3.95852 1.22827 3.96012 1.4527V2.3053C3.95852 2.52973 4.04611 2.74561 4.20362 2.90549C4.36114 3.06536 4.57569 3.15615 4.80012 3.1579H5.64012C5.86455 3.15615 6.0791 3.06536 6.23662 2.90549C6.39413 2.74561 6.48172 2.52973 6.48012 2.3053V1.4527C6.48172 1.22827 6.39413 1.01239 6.23662 0.852509C6.0791 0.692631 5.86455 0.601842 5.64012 0.600098Z",
        }),
      }),
    [ia.driver]: (e) =>
      (0, ir.jsxs)("svg", {
        width: 18,
        height: 18,
        viewBox: "0 0 18 18",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        ...e,
        children: [
          (0, ir.jsx)("g", {
            clipPath: "url(#clip0_11629_273215)",
            children: (0, ir.jsx)("path", {
              fillRule: "evenodd",
              clipRule: "evenodd",
              d: "M9.0001 17.4001C7.33874 17.4001 5.71468 16.9074 4.33331 15.9844C2.95194 15.0614 1.87529 13.7495 1.23952 12.2146C0.603739 10.6797 0.437389 8.99078 0.761504 7.36134C1.08562 5.7319 1.88564 4.23516 3.0604 3.0604C4.23516 1.88564 5.7319 1.08562 7.36134 0.761504C8.99078 0.437389 10.6797 0.603739 12.2146 1.23952C13.7495 1.87529 15.0614 2.95194 15.9844 4.33331C16.9074 5.71468 17.4001 7.33874 17.4001 9.0001C17.4001 11.2279 16.5151 13.3645 14.9398 14.9398C13.3645 16.5151 11.2279 17.4001 9.0001 17.4001ZM15.6931 9.5251H10.5877C10.5041 9.77766 10.3614 10.0066 10.1714 10.1929C9.9815 10.3792 9.74983 10.5174 9.4957 10.5961V15.6721C11.093 15.5577 12.5964 14.8747 13.7334 13.7469C14.8704 12.6192 15.5656 11.1214 15.6931 9.5251ZM8.4487 15.6673V10.5805C8.20655 10.496 7.98708 10.3569 7.80729 10.174C7.62751 9.9911 7.49222 9.76927 7.4119 9.5257H2.3071C2.43395 11.1124 3.12181 12.6021 4.24737 13.7276C5.37292 14.8532 6.86258 15.5411 8.4493 15.6679L8.4487 15.6673ZM9.0001 2.2801C7.30964 2.28143 5.68177 2.91982 4.44106 4.068C3.20036 5.21619 2.43797 6.7898 2.3059 8.4751H7.4125C7.52075 8.13918 7.73277 7.84625 8.01805 7.63846C8.30333 7.43067 8.64717 7.31872 9.0001 7.31872C9.35303 7.31872 9.69687 7.43067 9.98215 7.63846C10.2674 7.84625 10.4794 8.13918 10.5877 8.4751H15.6931C15.561 6.79001 14.7988 5.21657 13.5584 4.06841C12.3179 2.92026 10.6904 2.28173 9.0001 2.2801Z",
            }),
          }),
          (0, ir.jsx)("defs", {
            children: (0, ir.jsx)("clipPath", {
              id: "clip0_11629_273215",
              children: (0, ir.jsx)("rect", { width: 18, height: 18, fill: "white" }),
            }),
          }),
        ],
      }),
    [ia.gunner]: (e) =>
      (0, ir.jsxs)("svg", {
        width: 18,
        height: 18,
        viewBox: "0 0 18 18",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        ...e,
        children: [
          (0, ir.jsx)("g", {
            clipPath: "url(#clip0_11629_273826)",
            children: (0, ir.jsx)("path", {
              fillRule: "evenodd",
              clipRule: "evenodd",
              d: "M17.1814 9.8184H16.315C16.1286 11.4773 15.3841 13.0235 14.2035 14.2038C13.023 15.384 11.4765 16.128 9.81761 16.314V17.1822C9.81745 17.399 9.73124 17.607 9.57791 17.7603C9.42457 17.9136 9.21665 17.9998 8.99981 18C8.78275 18 8.57459 17.9138 8.42111 17.7603C8.26763 17.6068 8.18141 17.3987 8.18141 17.1816V16.314C6.5225 16.128 4.97601 15.384 3.79547 14.2038C2.61494 13.0235 1.87043 11.4773 1.68401 9.8184H0.81761C0.708311 9.82136 0.599524 9.80239 0.497679 9.76261C0.395834 9.72283 0.302995 9.66304 0.224641 9.58678C0.146288 9.51052 0.084006 9.41933 0.041481 9.3186C-0.00104395 9.21787 -0.0229492 9.10964 -0.0229492 9.0003C-0.0229492 8.89096 -0.00104395 8.78273 0.041481 8.682C0.084006 8.58127 0.146288 8.49009 0.224641 8.41383C0.302995 8.33756 0.395834 8.27778 0.497679 8.23799C0.599524 8.19821 0.708311 8.17924 0.81761 8.1822H1.68401C1.8703 6.52324 2.61475 4.97681 3.7953 3.79648C4.97584 2.61615 6.52241 1.87199 8.18141 1.686V0.818399C8.18141 0.601346 8.26763 0.393183 8.42111 0.239703C8.57459 0.0862236 8.78275 0 8.99981 0C9.21686 0 9.42502 0.0862236 9.5785 0.239703C9.73198 0.393183 9.8182 0.601346 9.8182 0.818399V1.686C11.4771 1.87196 13.0236 2.61604 14.2041 3.79625C15.3847 4.97645 16.1292 6.52275 16.3156 8.1816H17.182C17.399 8.18176 17.607 8.26805 17.7603 8.42152C17.9137 8.57498 17.9998 8.78305 17.9998 9C17.9998 9.10747 17.9786 9.2139 17.9375 9.31319C17.8964 9.41248 17.8361 9.5027 17.7601 9.5787C17.6841 9.65469 17.5939 9.71497 17.4946 9.7561C17.3953 9.79723 17.2889 9.8184 17.1814 9.8184ZM8.99981 3.273C7.51916 3.26929 6.09489 3.84055 5.0272 4.8664C3.9595 5.89224 3.33176 7.29254 3.2763 8.77215C3.22083 10.2518 3.74196 11.6951 4.72985 12.798C5.71774 13.9009 7.09524 14.5772 8.57201 14.6844H9.4276C10.9044 14.5772 12.2819 13.9009 13.2698 12.798C14.2577 11.6951 14.7788 10.2518 14.7233 8.77215C14.6678 7.29254 14.0401 5.89224 12.9724 4.8664C11.9047 3.84055 10.4805 3.26929 8.99981 3.273ZM6.5452 10.6368L8.99981 7.3692L11.4544 10.6362L8.99981 9.8238L6.5452 10.6368Z",
            }),
          }),
          (0, ir.jsx)("defs", {
            children: (0, ir.jsx)("clipPath", {
              id: "clip0_11629_273826",
              children: (0, ir.jsx)("rect", { width: 18, height: 18, fill: "white" }),
            }),
          }),
        ],
      }),
    [ia.loader]: (e) =>
      (0, ir.jsx)("svg", {
        width: 18,
        height: 18,
        viewBox: "0 0 18 18",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        ...e,
        children: (0, ir.jsx)("path", {
          fillRule: "evenodd",
          clipRule: "evenodd",
          d: "M16.646 12.8005H12.8456C12.7484 11.3725 12.6938 10.1461 12.6938 9.4003C12.6938 3.8077 14.7458 0.600697 14.7458 0.600697C16.1795 3.30687 16.8873 6.33844 16.8002 9.3997C16.8002 10.1449 16.7432 11.3749 16.646 12.8005ZM7.0988 12.8005C7.0016 11.3725 6.947 10.1461 6.947 9.4003C6.947 3.8071 9.0002 0.600098 9.0002 0.600098C10.4332 3.30667 11.1402 6.33845 11.0522 9.3997C11.0522 10.1449 10.9976 11.3737 10.9004 12.7999H7.0988V12.8005ZM1.35199 12.8005C1.25479 11.3725 1.2002 10.1461 1.2002 9.4003C1.2002 3.8071 3.25219 0.600098 3.25219 0.600098C4.68517 3.30667 5.39216 6.33845 5.30419 9.3997C5.30419 10.1449 5.24899 11.3737 5.15239 12.7999H1.35199V12.8005ZM4.9328 16.6009H3.9452L3.8402 17.4001H2.6372L2.52199 16.6003H1.56859C1.44859 15.4411 1.45339 14.2741 1.37599 13.2001H5.1254C5.048 14.2747 5.0516 15.4411 4.9322 16.6003L4.9328 16.6009ZM10.679 16.6009H9.692L9.5894 17.4001H8.384L8.26879 16.6003H7.32019C7.20019 15.4411 7.20499 14.2741 7.12759 13.2001H10.8728C10.7954 14.2747 10.799 15.4411 10.6802 16.6003L10.679 16.6009ZM16.4258 16.6009H15.4382L15.3362 17.4001H14.1302L14.015 16.6003H13.0658C12.9458 15.4411 12.9506 14.2741 12.8732 13.2001H16.6202C16.5398 14.2747 16.5464 15.4411 16.427 16.6003L16.4258 16.6009Z",
        }),
      }),
    [ia.radioman]: (e) =>
      (0, ir.jsxs)("svg", {
        width: 18,
        height: 18,
        viewBox: "0 0 18 18",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        ...e,
        children: [
          (0, ir.jsx)("g", {
            clipPath: "url(#clip0_67238_249405)",
            children: (0, ir.jsx)("path", {
              fillRule: "evenodd",
              clipRule: "evenodd",
              d: "M16.7735 10.11C17.08 10.3137 17.3142 10.6091 17.4425 10.954C17.5709 11.2989 17.5868 11.6755 17.4881 12.03L16.4243 16.0212C16.3284 16.4058 16.1032 16.7456 15.7863 16.9837C15.4695 17.2218 15.0803 17.3436 14.6843 17.3286L13.8311 17.28C13.5799 17.2597 13.3363 17.1835 13.1183 17.057C12.9003 16.9304 12.7134 16.7567 12.5711 16.5486C12.428 16.3395 12.3331 16.1012 12.2933 15.8509C12.2536 15.6006 12.27 15.3446 12.3413 15.1014L13.4945 10.7724C13.5908 10.3864 13.8176 10.0455 14.1365 9.80744C14.4553 9.56941 14.8466 9.44887 15.2441 9.46624L15.3497 9.03904C15.5831 8.15825 15.5717 7.23047 15.3168 6.35568C15.0618 5.48088 14.5731 4.69221 13.9031 4.07464C12.5871 2.92363 10.8982 2.28923 9.14991 2.28923C7.4016 2.28923 5.71268 2.92363 4.39671 4.07464C3.72695 4.69234 3.23841 5.48107 2.98371 6.35586C2.72902 7.23065 2.71782 8.15835 2.95131 9.03904L3.05511 9.45904C3.42893 9.47426 3.78782 9.60998 4.07817 9.84593C4.36852 10.0819 4.57477 10.4054 4.66611 10.7682L5.81931 15.0972C5.89064 15.3404 5.90702 15.5964 5.86728 15.8467C5.82753 16.097 5.73266 16.3353 5.58951 16.5444C5.44726 16.7525 5.2603 16.9262 5.04229 17.0528C4.82429 17.1793 4.58076 17.2555 4.32951 17.2758L3.47631 17.3244C3.08025 17.3395 2.69107 17.2177 2.3742 16.9797C2.05733 16.7416 1.83208 16.4016 1.73631 16.017L0.67251 12.0258C0.566505 11.6477 0.591511 11.2449 0.743473 10.8828C0.895434 10.5207 1.16542 10.2207 1.50951 10.0314L1.36551 9.44224C1.05516 8.25749 1.07528 7.01037 1.42371 5.83626C1.77214 4.66214 2.43555 3.60592 3.34191 2.78224C4.95139 1.37422 7.01717 0.598145 9.15561 0.598145C11.2941 0.598145 13.3598 1.37422 14.9693 2.78224C15.8757 3.60592 16.5391 4.66214 16.8875 5.83626C17.2359 7.01037 17.2561 8.25749 16.9457 9.44224L16.7735 10.11Z",
            }),
          }),
          (0, ir.jsx)("defs", {
            children: (0, ir.jsx)("clipPath", {
              id: "clip0_67238_249405",
              children: (0, ir.jsx)("rect", { width: 18, height: 18, fill: "white" }),
            }),
          }),
        ],
      }),
    [iu]: (e) =>
      (0, ir.jsxs)("svg", {
        width: 14,
        height: 14,
        viewBox: "0 0 14 14",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        ...e,
        children: [
          (0, ir.jsx)("path", {
            d: "M10.3616 4.55671L8.60388 1.26575L8.88511 0.928219L8.32265 0L7.8305 0.506301V1.26575L7.19773 1.85644V4.72548L8.32265 6.16L10.3616 4.55671Z",
            fill: "#B3AFAB",
          }),
          (0, ir.jsx)("path", {
            d: "M12.0226 5.6L14 9.24L11.7062 11.0133L10.4407 9.42666V6.25333L11.1525 5.6V4.75999L11.7062 4.2L12.339 5.22666L12.0226 5.6Z",
            fill: "#B3AFAB",
          }),
          (0, ir.jsx)("path", {
            d: "M1.9774 5.6L0 9.24L2.29379 11.0133L3.55932 9.42666V6.25333L2.84746 5.6V4.76L2.29379 4.2L1.66102 5.22666L1.9774 5.6Z",
            fill: "#B3AFAB",
          }),
          (0, ir.jsx)("path", {
            d: "M5.159 1.26575L3.40131 4.55671L5.44023 6.16L6.56515 4.72548V1.85644L5.93238 1.26575V0.506301L5.44023 0L4.87777 0.928219L5.159 1.26575Z",
            fill: "#B3AFAB",
          }),
          (0, ir.jsx)("path", {
            d: "M4.61172 9.62923L2.95227 12.2331L4.90032 14L6.05472 13.2899H8.03062L9.18872 14L11.143 12.2331L9.47824 9.62923L8.53729 7.58333H5.54967L4.61172 9.62923Z",
            fill: "#B3AFAB",
          }),
        ],
      }),
  },
  du = "Profile_491a8220",
  uu = "Profile_roles_2d239199",
  mu = "Profile_role_b3df2c53",
  pu = "Profile_name_5c9b6f18",
  _u = "Profile_name__maxLevel_85270e75",
  hu = Bt.resolve("strings"),
  gu = Bt.resolve("aliases");
function fu({ role: e = "", className: t }) {
  const a = cu[e];
  if (a) return (0, ir.jsx)(a, { className: t });
  console.error(`Unknown role type ${e}`);
}
function vu({ roles: e, name: t, perksAmount: a, progress: s }) {
  const { tankmanId: n, slotId: r } = lu(),
    i = (0, wn.useMemo)(
      () => ({ tooltipId: "vehicleCrewMemberInHangar", tankmanID: n, slotIdx: r }),
      [r, n],
    );
  return (0, ir.jsxs)("div", {
    className: du,
    children: [
      (0, ir.jsx)(Ft, {
        params: { resId: gu.read((e) => e.hangar.shared.Crew("resId")), args: i },
        className: uu,
        children: ws(e, (e, t) => (0, ir.jsx)(fu, { role: e, className: mu }, t)),
      }),
      t
        ? (0, ir.jsx)(pa, { className: qt(pu, 6 === a && 100 === s && _u), text: t })
        : (0, ir.jsx)(yt, {
            upgradeLegacy: !0,
            className: pu,
            path: "crew_widget.emptySlot.chooseTankman",
            params: { role: hu.readOrEmpty(`item_types.tankman.roles.objectiveCase.${e && e[0]}`) },
          }),
    ],
  });
}
function bu({ skinId: e, customizedSkin: t }) {
  return t ? `tankmen.icons.big.crewSkins.${xt(e)}` : `tankmen.icons.big.${xt(e)}`;
}
var xu = "Tankman_content_4548f2cf",
  yu = "Tankman_94b49163",
  Cu = "Tankman_base__bonusPerk_dc2caccc",
  ju = "Tankman_content__empty_d0544ce1",
  wu = "Tankman_content__emptyRed_83bc592f",
  Nu = (0, wn.memo)(function (e) {
    const { customizedSkin: t, bonusPerk: a, skinId: s, className: n, animation: r } = e;
    return (0, ir.jsx)("div", {
      className: qt(yu, a && Cu, n),
      children: s
        ? (0, ir.jsx)(mt, {
            className: xu,
            fit: "cover",
            path: bu({ skinId: s, customizedSkin: t }),
          })
        : (0, ir.jsxs)(ir.Fragment, {
            children: [
              (0, ir.jsx)("div", { className: qt(xu, ju) }),
              (0, ir.jsx)(O.div, { className: qt(xu, wu), style: r }),
            ],
          }),
    });
  }),
  Iu = {
    "media-wrapper": "DogSlot_media-wrapper_70eec670",
    root: "DogSlot_root_70eec670",
    base: "DogSlot_5e1fe46",
    block: "DogSlot_block_99f455f8",
    info: "DogSlot_info_58d37a1c",
    roles: "DogSlot_roles_e0242348",
    role: "DogSlot_role_8e738537",
    name: "DogSlot_name_41d95cf0",
    dogDetails: "DogSlot_dogDetails_67f5b40a",
    detailsText: "DogSlot_detailsText_4dd85787",
    disabled: "DogSlot_disabled_e7b0f05e",
    disabled__active: "DogSlot_disabled__active_9672028d",
  },
  ku = Bt.resolve("strings"),
  Su = $s(function () {
    const { model: e, controls: t } = ru(),
      a = kt(),
      s = e.computes.disabled(),
      r = e.vehicleNation.get();
    return (0, ir.jsx)(Ea, {
      params: {
        header: ku.readOrEmpty(`tooltips.hangar.crew.rudy.dog.${r}.header`),
        body: ku.readOrEmpty(`tooltips.hangar.crew.rudy.dog.${r}.body`),
      },
      asChild: !0,
      children: (0, ir.jsxs)("div", {
        className: Iu.base,
        onClick: function () {
          s || a.play("click", { target: "crew-widget:dog-slot" });
        },
        onMouseEnter: function () {
          s || a.play("mouse-enter", { target: "crew-widget:dog-slot" });
        },
        children: [
          (0, ir.jsx)(Nu, { customizedSkin: !1, skinId: "ussr_dog_1" }),
          (0, ir.jsxs)("div", {
            className: Iu.block,
            children: [
              (0, ir.jsxs)("div", {
                className: Iu.info,
                children: [
                  (0, ir.jsx)("div", {
                    className: Iu.roles,
                    children: (0, ir.jsx)(fu, { role: iu, className: Iu.role }),
                  }),
                  (0, ir.jsx)("div", {
                    className: Iu.name,
                    children: ku.readOrEmpty(`menu.hangar.crew.rody.dog.${r}.name`),
                  }),
                ],
              }),
              (0, ir.jsx)(n, {
                className: Iu.dogDetails,
                theme: n.themes.secondary,
                size: n.sizes.small,
                onClick: (e) => {
                  (t.showDogInfo(), e.stopPropagation());
                },
                children: (0, ir.jsx)("div", {
                  className: Iu.detailsText,
                  children: ku.readOrEmpty("crew.dogPawTooltip.details.body"),
                }),
              }),
            ],
          }),
          (0, ir.jsx)("div", { className: qt(Iu.disabled, s && Iu.overlay__active) }),
        ],
      }),
    });
  }),
  Pu = "retrainingProgress",
  Eu = "unsuitableTankman",
  Mu = "default";
var Lu = "new_skill",
  Au = "default",
  Tu = "active",
  Du = "activeDisable",
  Bu = "disable",
  Ou = "low",
  Vu = "newFull",
  Ru = "newLow",
  Hu = "newDisableFull",
  $u = "newDisableLow",
  zu = "newActive",
  Fu = "newActiveDisable",
  Wu = [Bu, Hu, $u, Du, Fu],
  qu = [Hu, Vu];
function Zu(e) {
  return e.find((e) => 100 === e.bonus)?.name;
}
function Gu(e) {
  const {
      id: t,
      skills: a,
      newCount: s,
      trainingProgress: n,
      vehEfficacy: r,
      efficacy: i,
      role: o,
      nativeTank: l,
      vehicleBonusDetails: c,
    } = e,
    d = [];
  for (const u of a)
    d.push({
      id: t,
      name: u.name,
      state: u.state,
      vehEfficacy: r,
      efficacy: i,
      role: o,
      nativeTank: l,
      instruction: Zu(c),
    });
  for (let u = 0; u < s; u++) {
    const e = 100 !== n && u === s - 1 ? ma.learning : ma.learned;
    d.push({ id: t, name: Lu, state: e, vehEfficacy: r, efficacy: i, role: o, nativeTank: l });
  }
  return d;
}
function Uu(e) {
  const {
    id: t,
    perks: a,
    newPerksCount: s,
    trainingProgress: n,
    currentVehicleSkillsEfficiency: r,
    skillsEfficiency: i,
    role: o,
    insideNativeTank: l,
    vehicleBonusDetails: c,
  } = e;
  return Gu({
    id: t,
    skills: a,
    newCount: s,
    trainingProgress: n,
    vehEfficacy: r,
    efficacy: i,
    role: o,
    nativeTank: l,
    vehicleBonusDetails: c,
  });
}
function Ku(e) {
  const {
    id: t,
    bonusPerks: a,
    currentVehicleSkillsEfficiency: s,
    skillsEfficiency: n,
    insideNativeTank: r,
    vehicleBonusDetails: i,
  } = e;
  let o = [];
  for (const l of a)
    o = o.concat(
      Gu({
        id: t,
        skills: l.skills,
        newCount: l.newCount,
        trainingProgress: l.trainingProgress,
        vehEfficacy: s,
        efficacy: n,
        role: l.role,
        nativeTank: r,
        vehicleBonusDetails: i,
      }),
    );
  return o.sort((e, t) =>
    e.state === ma.learning && t.state !== ma.learning
      ? 1
      : e.state !== ma.learning && t.state === ma.learning
        ? -1
        : "new_skill" === e.name && "new_skill" !== t.name
          ? 1
          : "new_skill" !== e.name && "new_skill" === t.name
            ? -1
            : 0,
  );
}
function Xu({
  state: e,
  vehEfficacy: t,
  efficacy: a,
  nativeTank: s,
  newPerk: n,
  withInstruction: r,
}) {
  const i = !s && -1 === t,
    o = !i && t < 1,
    l = a.level < 1;
  return r
    ? i
      ? Tu
      : Au
    : e !== ma.learning || o || n
      ? n && e === ma.learning
        ? i
          ? Fu
          : zu
        : n && i && l
          ? $u
          : n && i && !l
            ? e === ma.learning
              ? $u
              : Hu
            : i || e === ma.irrelevant
              ? Bu
              : o && !n
                ? Ou
                : (o && n) || n
                  ? e === ma.learning
                    ? Ru
                    : Vu
                  : Au
      : i
        ? Du
        : Tu;
}
var Yu = "EfficiencyIndicator_d9560b90",
  Ju = "EfficiencyIndicator_base__bonus_a4144984",
  Qu = "EfficiencyIndicator_percent_147766be",
  em = "EfficiencyIndicator_icon_fb03a020",
  tm = Bt.resolve("intl"),
  am = Bt.resolve("aliases");
function sm({ bonusPerks: e, skillsEfficiency: t, className: a }) {
  const { tankmanId: s, slotState: n } = lu(),
    r = tm.formatNumber("integral", 100 * t),
    i = (0, wn.useMemo)(
      () => ({ tooltipId: n === Eu ? "crewSkillUntrained" : "skillsEfficiency", tankmanID: s }),
      [n, s],
    );
  return (0, ir.jsx)(Ft, {
    params: { resId: am.read((e) => e.hangar.shared.Crew("resId")), args: i },
    className: qt(Yu, e && Ju, a),
    children: (() => {
      switch (n) {
        case Eu:
          return (0, ir.jsx)("div", { className: em });
        case Pu:
          return (0, ir.jsx)("div", {
            className: Qu,
            children: (0, ir.jsx)(yt, {
              upgradeLegacy: !0,
              path: "common.percentValue",
              params: { value: r },
            }),
          });
        default:
          return;
      }
    })(),
  });
}
var nm = Bt.resolve("aliases"),
  rm = Bt.resolve("views"),
  im = Bt.resolve("strings");
function om({
  children: e,
  bonus: t,
  name: a,
  role: s,
  index: n,
  tankmanId: r,
  newPerk: i,
  className: o,
}) {
  const l = (0, wn.useMemo)(() => ({ tankmanID: r, skillIndex: n }), [r, n]),
    c = (0, wn.useMemo)(
      () => ({
        tooltipId: "crewPerkGf",
        skillName: a,
        roleName: s,
        isBonus: t,
        skillIndex: n,
        tankmanID: r,
      }),
      [t, n, a, s, r],
    );
  return i
    ? t
      ? (0, ir.jsx)(Ea, {
          params: {
            header: im.readOrEmpty("crew.matrix.skillTooltip.bonus.available.header"),
            body: im.readOrEmpty("crew.matrix.skillTooltip.bonus.available.text"),
          },
          className: o,
          children: e,
        })
      : (0, ir.jsx)(ps, {
          params: {
            contentId: rm.read((e) => e.lobby.crew.tooltips.EmptySkillTooltip("resId")),
            resId: nm.read((e) => e.hangar.shared.Crew("resId")),
            args: l,
          },
          className: o,
          children: e,
        })
    : (0, ir.jsx)(Ft, {
        params: { resId: nm.read((e) => e.hangar.shared.Crew("resId")), args: c },
        className: o,
        children: e,
      });
}
var lm = {
  "media-wrapper": "Perk_media-wrapper_e658317b",
  root: "Perk_root_e658317b",
  background: "Perk_background_c7d95a33",
  base: "Perk_b09f8e2f",
  border: "Perk_border_a0a14f61",
  base__default: "Perk_base__default_e658317b",
  base__disable: "Perk_base__disable_e658317b",
  base__active: "Perk_base__active_e658317b",
  base__activeDisable: "Perk_base__activeDisable_e658317b",
  base__newActive: "Perk_base__newActive_e658317b",
  base__newActiveDisable: "Perk_base__newActiveDisable_e658317b",
  base__low: "Perk_base__low_e658317b",
  base__newFull: "Perk_base__newFull_e658317b",
  base__newLow: "Perk_base__newLow_e658317b",
  base__newDisableFull: "Perk_base__newDisableFull_e658317b",
  base__newDisableLow: "Perk_base__newDisableLow_e658317b",
  base__bonus: "Perk_base__bonus_e658317b",
  newPerkBackground: "Perk_newPerkBackground_ce22df0b",
  icon: "Perk_icon_38ad57b2",
  disabledOverlay: "Perk_disabledOverlay_95f5f83e",
};
function cm(e) {
  const {
      name: t,
      state: a,
      vehEfficacy: s,
      efficacy: n,
      id: r,
      role: i,
      nativeTank: o,
      index: l,
      bonusPerk: c,
      instruction: d,
      className: u,
    } = e,
    m = t === Lu,
    p = Xu({
      withInstruction: t === d,
      state: a,
      vehEfficacy: s,
      efficacy: n,
      nativeTank: o,
      newPerk: m,
    });
  return (0, ir.jsxs)(om, {
    className: qt(u, lm.base, c && lm.base__bonus, lm[`base__${p}`]),
    newPerk: m,
    bonus: c,
    name: t.includes("brotherhood") ? "brotherhood" : t,
    index: l,
    role: i,
    tankmanId: r,
    children: [
      (0, ir.jsx)("div", { className: lm.background }),
      (0, ir.jsx)("div", { className: lm.border }),
      qu.includes(p) && (0, ir.jsx)("div", { className: lm.newPerkBackground }),
      m
        ? (0, ir.jsx)("div", { className: lm.icon })
        : (0, ir.jsx)(mt, { className: lm.icon, path: `tankmen.skills.big.${t}` }),
      Wu.includes(p) && (0, ir.jsx)("div", { className: lm.disabledOverlay }),
    ],
  });
}
var dm = "Row_94492f2a",
  um = "Row_training_87a055fa",
  mm = "Row_trainingIcon_478b64c1",
  pm = "Row_container_6520803b",
  _m = "Row_container__compression_f3e2cd48",
  hm = "Row_currentProgress_4c0ce954",
  gm = Bt.resolve("strings");
function fm({
  perks: e,
  bonusPerk: t = !1,
  quickTraining: a,
  trainingProgress: s = 0,
  className: n,
}) {
  const { slotState: r } = lu();
  return (0, ir.jsxs)("div", {
    className: qt(dm, n),
    children: [
      e.map((a, s) =>
        (0, ir.jsx)(
          "div",
          {
            className: qt(pm, e.length > 6 && 8 !== s && _m),
            children: (0, ir.jsx)(cm, { ...a, index: s, bonusPerk: t }),
          },
          s,
        ),
      ),
      s < 100 &&
        r !== Pu &&
        (0, ir.jsx)("div", {
          className: hm,
          children: (0, ir.jsx)(yt, {
            path: "common.percentValue",
            params: { value: s },
            upgradeLegacy: !0,
          }),
        }),
      !t &&
        a &&
        (0, ir.jsx)(Ea, {
          params: {
            header: gm.readOrEmpty("crew_widget.tooltip.buttonsBar.acceleratedTraining_on.header"),
            body: gm.readOrEmpty("crew_widget.tooltip.buttonsBar.acceleratedTraining_on.body"),
          },
          className: um,
          children: (0, ir.jsx)("div", { className: mm }),
        }),
    ],
  });
}
var vm = {
  "media-wrapper": "Perks_media-wrapper_af622154",
  root: "Perks_root_af622154",
  base: "Perks_1485306a",
  efficiency: "Perks_efficiency_bfe72b43",
  rows: "Perks_rows_2e626685",
  row__bonus: "Perks_row__bonus_f0dcd00d",
};
function bm({ tankman: e, className: t }) {
  const { slotState: a } = lu();
  return (0, ir.jsxs)("div", {
    className: qt(vm.base, t),
    children: [
      a &&
        a !== Mu &&
        (0, ir.jsx)(sm, {
          className: vm.efficiency,
          bonusPerks: e.bonusPerks.length > 0,
          skillsEfficiency: e.currentVehicleSkillsEfficiency,
        }),
      (0, ir.jsxs)("div", {
        className: vm.rows,
        children: [
          (0, ir.jsx)(fm, {
            className: vm.row,
            perks: Uu(e),
            quickTraining: e.quickTraining,
            trainingProgress: e.trainingProgress,
          }),
          e.bonusPerks.length > 0 &&
            (0, ir.jsx)(fm, {
              className: qt(vm.row, vm.row__bonus),
              perks: Ku(e),
              trainingProgress: e.bonusPerks[0] ? e.bonusPerks[0].trainingProgress : 0,
              bonusPerk: !0,
            }),
        ],
      }),
    ],
  });
}
var xm = "Slot_tooltipArea_cfc61e36",
  ym = "Slot_823ddf0",
  Cm = "Slot_base__disabled_d386066c",
  jm = "Slot_base__bonusPerk_37755a1",
  wm = "Slot_block_5a0436c4",
  Nm = "Slot_block__empty_891e9635",
  Im = "Slot_perks_658d46a",
  km = "Slot_perks__warning_de96a8ff",
  Sm = "Slot_vehicleInfo_b3de9df4",
  Pm = "Slot_vehicleInfo__active_c2f01f1b",
  Em = "Slot_overlay_a7b614c0",
  Mm = "Slot_overlay__active_4dbffa31",
  Lm = "Slot_overlay__bonusPerk_7bdbfd9e",
  Am = "Slot_overlay__hover_b85ae7f7",
  Tm = "Slot_overlay__warning_8fedfb92",
  Dm = "Slot_overlay__disabled_cd31780",
  Bm = Bt.resolve("aliases"),
  Om = $s(function ({ tankmanId: e, roles: t, id: a, tankmanAnimation: s }) {
    const [n, r] = (0, wn.useState)(!1),
      i = kt(),
      { model: o, controls: l } = ru(),
      c = o.computes.disabled(),
      d = o.vehicleType.get(),
      u = o.vehicleName.get(),
      m = -1 !== e,
      p = m ? o.computes.tankmanById(e) : void 0,
      _ = p && p?.newPerksCount + p?.perks.length,
      h = (function (e) {
        if (e)
          return e.currentVehicleSkillsEfficiency < 1
            ? e.insideNativeTank || -1 !== e.currentVehicleSkillsEfficiency
              ? Pu
              : Eu
            : Mu;
      })(p),
      g = h === Eu,
      f = ua(
        "crewMember",
        (0, wn.useMemo)(() => ({ tankmanID: e, slotIdx: a, previousViewID: null }), [e, a]),
        (0, wn.useMemo)(() => ({ disabled: !m || c }), [m, c]),
      ),
      v = (0, wn.useMemo)(() => ({ tooltipId: "tankman", tankmanID: e }), [e]);
    const b = (0, wn.useMemo)(() => ({ slotId: a, tankmanId: e, slotState: h }), [a, h, e]);
    return (0, ir.jsx)(ou.Provider, {
      value: b,
      children: (0, ir.jsxs)("div", {
        onMouseDown: f?.onMouseDown,
        onMouseEnter: function () {
          (!c && b && i.play("mouse-enter", { target: "crew-widget:slot:mouse-enter" }), r(!0));
        },
        onMouseLeave: () => r(!1),
        onClick: function () {
          c || (i.play("click", { target: "crew-widget:slot" }), l.openCrew(a));
        },
        className: qt(ym, c && Cm, t.length > 1 && jm),
        children: [
          m &&
            (0, ir.jsx)(Ft, {
              params: { resId: Bm.read((e) => e.hangar.shared.Crew("resId")), args: v },
              className: xm,
            }),
          (0, ir.jsx)("div", { className: qt(Em, Am, n && Mm) }),
          (0, ir.jsx)("div", { className: qt(Em, Tm, g && Mm) }),
          (0, ir.jsx)(Nu, {
            customizedSkin: p?.customizedSkin ?? !1,
            skinId: p?.crewSkinId.replace("tankman_", ""),
            bonusPerk: t.length > 1,
            animation: s,
          }),
          (0, ir.jsxs)("div", {
            className: qt(wm, !p && Nm),
            children: [
              (0, ir.jsx)(vu, {
                roles: t,
                name: p?.fullName,
                perksAmount: _,
                progress: p?.trainingProgress,
              }),
              p
                ? (0, ir.jsx)(bm, { tankman: p, className: qt(Im, g && km) })
                : (0, ir.jsx)(yt, {
                    upgradeLegacy: !0,
                    className: qt(Sm, n && Pm),
                    path: `crew_widget.vehicleWithName.${de(d)}`,
                    params: { name: u.replace(/<img.*?>/, "") },
                  }),
            ],
          }),
          (0, ir.jsx)("div", { className: qt(Em, Dm, c && Mm, p?.bonusPerks.length && Lm) }),
        ],
      }),
    });
  }),
  Vm = "CrewWidget_647da81c",
  Rm = "CrewWidget_divider_1cced5f6",
  Hm = $s(function ({ className: e }) {
    const { model: t } = ru(),
      a = t.withDog.get(),
      s = t.computes.slots(),
      [n, r] = ze(
        () => ({
          from: { opacity: 1 },
          to: [{ opacity: 0 }, { opacity: 1 }],
          config: { duration: 750, easing: (e) => -(Math.cos(Math.PI * e) - 1) / 2 },
          loop: !0,
        }),
        [],
      );
    return (
      (0, wn.useEffect)(() => {
        r.resume();
      }, [r]),
      (0, ir.jsxs)("div", {
        className: qt(Vm, e),
        children: [
          ws(s, (e, t) =>
            (0, ir.jsxs)(
              "div",
              {
                children: [
                  (0, ir.jsx)(
                    Om,
                    { tankmanId: e.tankmanId, roles: e.roles, id: e.id, tankmanAnimation: n },
                    -1 === e.tankmanId ? `empty_${t}` : e.tankmanId,
                  ),
                  (0, ir.jsx)("div", { className: Rm }),
                ],
              },
              e.id,
            ),
          ),
          a &&
            (0, ir.jsxs)(ir.Fragment, {
              children: [(0, ir.jsx)(Su, {}), (0, ir.jsx)("div", { className: Rm })],
            }),
        ],
      })
    );
  }),
  $m = Bt.resolve("aliases");
function zm({ className: e }) {
  return (0, ir.jsx)(nu, {
    options: { rootId: $m.read((e) => e.hangar.shared.Crew("resId")) },
    children: (0, ir.jsx)(Hm, { className: e }),
  });
}
var Fm = "Divider_9939af4b";
function Wm(e) {
  return (0, ir.jsx)(mt, { path: "ui.noise", className: qt(Fm, e.className), fit: "cover" });
}
function qm({ children: e, className: t }) {
  const a = wn.Children.toArray(e);
  return a.length <= 1
    ? e
    : (0, ir.jsx)(ir.Fragment, {
        children: a
          .filter((e) => e)
          .map((e, a) =>
            (0, ir.jsxs)(
              wn.Fragment,
              { children: [a > 0 && (0, ir.jsx)(Wm, { className: t }), e] },
              a,
            ),
          ),
      });
}
var Zm = {
  frames: {
    import_hover: {
      frame: { x: 0, y: 0, w: 46, h: 49 },
      rotated: !1,
      trimmed: !1,
      spriteSourceSize: { x: 0, y: 0, w: 46, h: 49 },
      sourceSize: { w: 46, h: 49 },
      pivot: { x: 0.5, y: 0.5 },
    },
    import: {
      frame: { x: 46, y: 0, w: 46, h: 49 },
      rotated: !1,
      trimmed: !1,
      spriteSourceSize: { x: 0, y: 0, w: 46, h: 49 },
      sourceSize: { w: 46, h: 49 },
      pivot: { x: 0.5, y: 0.5 },
    },
    alert_lg: {
      frame: { x: 0, y: 49, w: 48, h: 48 },
      rotated: !1,
      trimmed: !1,
      spriteSourceSize: { x: 0, y: 0, w: 48, h: 48 },
      sourceSize: { w: 48, h: 48 },
      pivot: { x: 0.5, y: 0.5 },
    },
    close_48: {
      frame: { x: 48, y: 49, w: 48, h: 48 },
      rotated: !1,
      trimmed: !1,
      spriteSourceSize: { x: 0, y: 0, w: 48, h: 48 },
      sourceSize: { w: 48, h: 48 },
      pivot: { x: 0.5, y: 0.5 },
    },
    alert: {
      frame: { x: 96, y: 0, w: 29, h: 27 },
      rotated: !1,
      trimmed: !1,
      spriteSourceSize: { x: 0, y: 0, w: 29, h: 27 },
      sourceSize: { w: 29, h: 27 },
      pivot: { x: 0.5, y: 0.5 },
    },
    card_close: {
      frame: { x: 96, y: 27, w: 24, h: 24 },
      rotated: !1,
      trimmed: !1,
      spriteSourceSize: { x: 0, y: 0, w: 24, h: 24 },
      sourceSize: { w: 24, h: 24 },
      pivot: { x: 0.5, y: 0.5 },
    },
    card_add_active: {
      frame: { x: 96, y: 51, w: 24, h: 24 },
      rotated: !1,
      trimmed: !1,
      spriteSourceSize: { x: 0, y: 0, w: 24, h: 24 },
      sourceSize: { w: 24, h: 24 },
      pivot: { x: 0.5, y: 0.5 },
    },
    card_add_hover: {
      frame: { x: 0, y: 97, w: 24, h: 24 },
      rotated: !1,
      trimmed: !1,
      spriteSourceSize: { x: 0, y: 0, w: 24, h: 24 },
      sourceSize: { w: 24, h: 24 },
      pivot: { x: 0.5, y: 0.5 },
    },
    add_hover: {
      frame: { x: 24, y: 97, w: 24, h: 24 },
      rotated: !1,
      trimmed: !1,
      spriteSourceSize: { x: 0, y: 0, w: 24, h: 24 },
      sourceSize: { w: 24, h: 24 },
      pivot: { x: 0.5, y: 0.5 },
    },
    card_close_active: {
      frame: { x: 48, y: 97, w: 24, h: 24 },
      rotated: !1,
      trimmed: !1,
      spriteSourceSize: { x: 0, y: 0, w: 24, h: 24 },
      sourceSize: { w: 24, h: 24 },
      pivot: { x: 0.5, y: 0.5 },
    },
    card_close_hover: {
      frame: { x: 72, y: 97, w: 24, h: 24 },
      rotated: !1,
      trimmed: !1,
      spriteSourceSize: { x: 0, y: 0, w: 24, h: 24 },
      sourceSize: { w: 24, h: 24 },
      pivot: { x: 0.5, y: 0.5 },
    },
    checked: {
      frame: { x: 96, y: 75, w: 24, h: 24 },
      rotated: !1,
      trimmed: !1,
      spriteSourceSize: { x: 0, y: 0, w: 24, h: 24 },
      sourceSize: { w: 24, h: 24 },
      pivot: { x: 0.5, y: 0.5 },
    },
    add: {
      frame: { x: 0, y: 121, w: 24, h: 24 },
      rotated: !1,
      trimmed: !1,
      spriteSourceSize: { x: 0, y: 0, w: 24, h: 24 },
      sourceSize: { w: 24, h: 24 },
      pivot: { x: 0.5, y: 0.5 },
    },
    card_add: {
      frame: { x: 24, y: 121, w: 24, h: 24 },
      rotated: !1,
      trimmed: !1,
      spriteSourceSize: { x: 0, y: 0, w: 24, h: 24 },
      sourceSize: { w: 24, h: 24 },
      pivot: { x: 0.5, y: 0.5 },
    },
    trash_can: {
      frame: { x: 48, y: 121, w: 24, h: 24 },
      rotated: !1,
      trimmed: !1,
      spriteSourceSize: { x: 0, y: 0, w: 24, h: 24 },
      sourceSize: { w: 24, h: 24 },
      pivot: { x: 0.5, y: 0.5 },
    },
    arrow_down: {
      frame: { x: 125, y: 0, w: 12, h: 12 },
      rotated: !1,
      trimmed: !1,
      spriteSourceSize: { x: 0, y: 0, w: 12, h: 12 },
      sourceSize: { w: 12, h: 12 },
      pivot: { x: 0.5, y: 0.5 },
    },
  },
  meta: { size: { w: 137, h: 145 }, scale: 1 },
};
function Gm({ value: e, ...t }) {
  return (0, ir.jsx)(ns, {
    ...t,
    sprite: Zm,
    path: "hangar.playlists.icons",
    icon: e,
    className: t.className,
  });
}
var Um = ls("IconContainer", "Icon_container_83f4dd0e"),
  Km = ts(function (e) {
    const t = tr(),
      a = Un().model.byIdUnsafe(e.id);
    Ds(void 0 !== a, `Playlist with ${e.id} is not found`);
    const s = t.model.accumulateByIds(a.list).length;
    return a.list.length <= s
      ? null
      : (0, ir.jsx)(Xm, {
          className: e.className,
          classNames: e.classNames,
          displayAmount: s,
          size: e.size,
          realAmountInPlaylist: a.list.length,
        });
  });
function Xm(e) {
  const t = Bt.resolve("strings"),
    a = Cs({
      header: t
        .readOrEmpty("playlists.validation.unavailable.title")
        .replace("{{display}}", e.displayAmount.toString())
        .replace("{{total}}", e.realAmountInPlaylist.toString()),
      body: t.readOrEmpty("playlists.validation.unavailable.body"),
    }),
    s = "lg" === e.size ? "alert_lg" : "alert";
  return (0, ir.jsx)("lg" === e.size ? Um : "div", {
    ...a,
    className: qt(e.classNames?.container, e.className),
    children: (0, ir.jsx)(Gm, { className: e.classNames?.icon, value: s }),
  });
}
var Ym = (e) =>
    (0, ir.jsxs)("svg", {
      width: 24,
      height: 24,
      viewBox: "0 0 24 24",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      xmlnsXlink: "http://www.w3.org/1999/xlink",
      ...e,
      children: [
        (0, ir.jsxs)("g", {
          opacity: 0.8,
          children: [
            (0, ir.jsx)("path", {
              d: "M6 18.9994C6.00022 19.5515 6.44784 19.9994 7 19.9994H17C17.5522 19.9994 17.9998 19.5515 18 18.9994V14.4994H19V19.2494C18.9999 19.7134 18.8153 20.1586 18.4873 20.4867C18.1591 20.8148 17.714 20.9994 17.25 20.9994H6.75C6.28596 20.9994 5.84086 20.8148 5.5127 20.4867C5.18465 20.1586 5.00011 19.7134 5 19.2494V14.4994H6V18.9994Z",
              fill: "#0D0E10",
            }),
            (0, ir.jsx)("path", {
              d: "M11.7002 4.08047C11.878 3.94714 12.122 3.94714 12.2998 4.08047L15.7998 6.70547C15.9256 6.79988 16 6.94759 16 7.10488V7.89492C15.9998 8.2993 15.5442 8.53603 15.2129 8.3041L13.1426 6.85488L13.0059 14.5521C13.0024 14.7382 12.8959 14.9073 12.7295 14.9906L11.7109 15.4994C11.3817 15.6641 10.9931 15.4281 10.9873 15.06L10.8574 6.85488L8.78711 8.3041C8.45578 8.53602 8.00017 8.29929 8 7.89492V7.10488C8.00005 6.94759 8.07438 6.79988 8.2002 6.70547L11.7002 4.08047Z",
              fill: "#0D0E10",
            }),
          ],
        }),
        (0, ir.jsxs)("g", {
          opacity: 0.9,
          children: [
            (0, ir.jsx)("path", {
              d: "M6 17.9993C6.00001 18.5516 6.44771 18.9993 7 18.9993H17C17.5523 18.9993 18 18.5516 18 17.9993V13.4993H19V18.2493C19 18.7134 18.8154 19.1584 18.4873 19.4866C18.1591 19.8148 17.7141 19.9993 17.25 19.9993H6.75C6.28587 19.9993 5.84087 19.8148 5.5127 19.4866C5.18456 19.1584 5 18.7134 5 18.2493V13.4993H6V17.9993Z",
              fill: "url(#paint0_radial_111851_505989)",
            }),
            (0, ir.jsx)("path", {
              d: "M11.7002 3.08033C11.8779 2.94718 12.1221 2.94718 12.2998 3.08033L15.7998 5.70533C15.9255 5.79967 15.9999 5.9476 16 6.10475V6.89479C15.9998 7.29917 15.5442 7.5359 15.2129 7.30397L13.1426 5.85475L13.0059 13.552C13.0025 13.7381 12.8958 13.9072 12.7295 13.9905L11.7109 14.4993C11.3816 14.664 10.9931 14.428 10.9873 14.0598L10.8574 5.85475L8.78711 7.30397C8.45578 7.5359 8.00016 7.29917 8 6.89479V6.10475C8.00017 5.9476 8.07448 5.79967 8.2002 5.70533L11.7002 3.08033Z",
              fill: "url(#paint1_radial_111851_505989)",
            }),
          ],
        }),
        (0, ir.jsxs)("defs", {
          children: [
            (0, ir.jsxs)("radialGradient", {
              id: "paint0_radial_111851_505989",
              cx: 0,
              cy: 0,
              r: 1,
              gradientUnits: "userSpaceOnUse",
              gradientTransform: "translate(12 16.7494) rotate(180) scale(8.90909 4.12906)",
              children: [
                (0, ir.jsx)("stop", { offset: 6.20882e-10, stopColor: "#EDE6D9" }),
                (0, ir.jsx)("stop", { offset: 1, stopColor: "#C2C7CE" }),
              ],
            }),
            (0, ir.jsxs)("radialGradient", {
              id: "paint1_radial_111851_505989",
              cx: 0,
              cy: 0,
              r: 1,
              gradientUnits: "userSpaceOnUse",
              gradientTransform: "translate(12 16.7494) rotate(180) scale(8.90909 4.12906)",
              children: [
                (0, ir.jsx)("stop", { offset: 6.20882e-10, stopColor: "#EDE6D9" }),
                (0, ir.jsx)("stop", { offset: 1, stopColor: "#C2C7CE" }),
              ],
            }),
          ],
        }),
      ],
    }),
  Jm = (e) =>
    (0, ir.jsxs)("svg", {
      width: 24,
      height: 24,
      viewBox: "0 0 24 24",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      xmlnsXlink: "http://www.w3.org/1999/xlink",
      ...e,
      children: [
        (0, ir.jsxs)("g", {
          opacity: 0.8,
          children: [
            (0, ir.jsx)("path", {
              d: "M6 18.999C6 19.5513 6.44771 19.999 7 19.999H17C17.5523 19.999 18 19.5513 18 18.999V14.499H19V19.249C19 19.713 18.8153 20.1581 18.4873 20.4863C18.1591 20.8145 17.7141 20.999 17.25 20.999H6.75C6.28587 20.999 5.84088 20.8145 5.5127 20.4863C5.18469 20.1581 5 19.713 5 19.249V14.499H6V18.999Z",
              fill: "#0D0E10",
            }),
            (0, ir.jsx)("path", {
              d: "M17.4688 5.1074C17.5632 5.00362 17.7316 5.0247 17.7979 5.14842L17.9043 5.34569C17.9637 5.45694 17.9559 5.59208 17.8848 5.69627L12.0205 14.289C11.8912 14.4784 11.6148 14.4873 11.4736 14.3066L7.63281 9.39256C7.55247 9.28976 7.5376 9.15 7.5957 9.03319L7.70508 8.81346C7.79981 8.62301 8.04473 8.56631 8.21387 8.6953L11.5117 11.2099C11.6515 11.3165 11.8496 11.2989 11.9678 11.1689L17.4688 5.1074Z",
              fill: "#0D0E10",
            }),
          ],
        }),
        (0, ir.jsxs)("g", {
          opacity: 0.9,
          filter: "url(#filter0_d_111851_505985)",
          children: [
            (0, ir.jsx)("path", {
              d: "M6 17.999C6 18.5513 6.44771 18.999 7 18.999H17C17.5523 18.999 18 18.5513 18 17.999V13.499H19V18.249C19 18.713 18.8153 19.1581 18.4873 19.4863C18.1591 19.8145 17.7141 19.999 17.25 19.999H6.75C6.28587 19.999 5.84088 19.8145 5.5127 19.4863C5.18469 19.1581 5 18.713 5 18.249V13.499H6V17.999Z",
              fill: "url(#paint0_radial_111851_505985)",
            }),
            (0, ir.jsx)("path", {
              d: "M17.4688 4.1074C17.5632 4.00362 17.7316 4.0247 17.7979 4.14842L17.9043 4.34569C17.9637 4.45694 17.9559 4.59208 17.8848 4.69627L12.0205 13.289C11.8912 13.4784 11.6148 13.4873 11.4736 13.3066L7.63281 8.39256C7.55247 8.28976 7.5376 8.15 7.5957 8.03319L7.70508 7.81346C7.79981 7.62301 8.04473 7.56631 8.21387 7.6953L11.5117 10.2099C11.6515 10.3165 11.8496 10.2989 11.9678 10.1689L17.4688 4.1074Z",
              fill: "url(#paint1_radial_111851_505985)",
            }),
          ],
        }),
        (0, ir.jsxs)("defs", {
          children: [
            (0, ir.jsxs)("filter", {
              id: "filter0_d_111851_505985",
              x: 5,
              y: 4.04102,
              width: 14,
              height: 16.958,
              filterUnits: "userSpaceOnUse",
              colorInterpolationFilters: "sRGB",
              children: [
                (0, ir.jsx)("feFlood", { floodOpacity: 0, result: "BackgroundImageFix" }),
                (0, ir.jsx)("feColorMatrix", {
                  in: "SourceAlpha",
                  type: "matrix",
                  values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0",
                  result: "hardAlpha",
                }),
                (0, ir.jsx)("feOffset", { dy: 1 }),
                (0, ir.jsx)("feComposite", { in2: "hardAlpha", operator: "out" }),
                (0, ir.jsx)("feColorMatrix", {
                  type: "matrix",
                  values: "0 0 0 0 0.0509804 0 0 0 0 0.054902 0 0 0 0 0.0627451 0 0 0 1 0",
                }),
                (0, ir.jsx)("feBlend", {
                  mode: "normal",
                  in2: "BackgroundImageFix",
                  result: "effect1_dropShadow_111851_505985",
                }),
                (0, ir.jsx)("feBlend", {
                  mode: "normal",
                  in: "SourceGraphic",
                  in2: "effect1_dropShadow_111851_505985",
                  result: "shape",
                }),
              ],
            }),
            (0, ir.jsxs)("radialGradient", {
              id: "paint0_radial_111851_505985",
              cx: 0,
              cy: 0,
              r: 1,
              gradientTransform: "matrix(-6.93695 6.47435 0.654517 0.610869 13.4895 9.08247)",
              gradientUnits: "userSpaceOnUse",
              children: [
                (0, ir.jsx)("stop", { offset: 6.20882e-10, stopColor: "#EDE6D9" }),
                (0, ir.jsx)("stop", { offset: 1, stopColor: "#C2C7CE" }),
              ],
            }),
            (0, ir.jsxs)("radialGradient", {
              id: "paint1_radial_111851_505985",
              cx: 0,
              cy: 0,
              r: 1,
              gradientTransform: "matrix(-6.93695 6.47435 0.654517 0.610869 13.4895 9.08247)",
              gradientUnits: "userSpaceOnUse",
              children: [
                (0, ir.jsx)("stop", { offset: 6.20882e-10, stopColor: "#EDE6D9" }),
                (0, ir.jsx)("stop", { offset: 1, stopColor: "#C2C7CE" }),
              ],
            }),
          ],
        }),
      ],
    }),
  Qm = {
    "media-wrapper": "CopyButton_media-wrapper_49d34ed8",
    root: "CopyButton_root_49d34ed8",
    base: "CopyButton_67fe8760",
    base__enabled: "CopyButton_base__enabled_49d34ed8",
    base__disabled: "CopyButton_base__disabled_4ef2eeda",
    icon: "CopyButton_icon_e339ed33",
    base__copyStatus: "CopyButton_base__copyStatus_49d34ed8",
    icon__export: "CopyButton_icon__export_49d34ed8",
    base__copiedStatus: "CopyButton_base__copiedStatus_49d34ed8",
    icon__exportDone: "CopyButton_icon__exportDone_8d5db080",
  },
  ep = Bt.resolve("strings"),
  tp = function (e) {
    const [t, a] = (0, wn.useState)("copy"),
      s = Na(),
      n = Cs({
        header: ep.readOrEmpty("playlists.share.copy_button.title"),
        body: ep.readOrEmpty("playlists.share.copy_button.body"),
      }),
      r = kt();
    return (0, ir.jsxs)("div", {
      ...n,
      "data-test-id": "copyButton",
      className: qt(
        Qm.base,
        Qm[`base__${t}Status`],
        e.disabled ? Qm.base__disabled : Qm.base__enabled,
      ),
      onClick: (t) => {
        if ((n.onClick(), e.disabled)) return;
        r.play("click", { target: "vehicle:playlists:copy_button", original: t });
        const i = e.onCopy();
        "string" == typeof i &&
          se(i)
            .then((e) => {
              (e ? a("copied") : console.error("Write to clipboard has been failure"),
                s.run(() => a("copy"), 1e3));
            })
            .catch((e) => console.error(e));
      },
      onMouseEnter: (t) => {
        (n.onMouseEnter(t),
          e.disabled ||
            r.play("mouse-enter", { target: "vehicle:playlists:copy_button", original: t }));
      },
      children: [
        (0, ir.jsx)(Ym, { className: qt(Qm.icon, Qm.icon__export) }),
        (0, ir.jsx)(Jm, { className: qt(Qm.icon, Qm.icon__exportDone) }),
      ],
    });
  },
  ap = (e) =>
    (0, ir.jsxs)("svg", {
      width: 24,
      height: 24,
      viewBox: "0 0 24 24",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      xmlnsXlink: "http://www.w3.org/1999/xlink",
      ...e,
      children: [
        (0, ir.jsxs)("g", {
          opacity: 0.8,
          children: [
            (0, ir.jsx)("path", {
              d: "M9.99805 8H5.00195L5 20H17V17H17.9961V19.5C17.9961 20.6045 17.1045 20.9999 16 21H6C4.89543 21 3.99609 20.6046 3.99609 19.5L3.99805 8.5C3.99805 7.39543 4.89348 7 5.99805 7H9.99805V8Z",
              fill: "#0D0E10",
            }),
            (0, ir.jsx)("path", {
              d: "M18.002 9.56445L12 15.5L9 16L9.5 13L15.4375 7.00977L18.002 9.56445Z",
              fill: "#0D0E10",
            }),
            (0, ir.jsx)("path", {
              d: "M20.9609 6.61133L18.9492 8.49902L16.4307 5.89941L18.3965 4.05762L20.9609 6.61133Z",
              fill: "#0D0E10",
            }),
          ],
        }),
        (0, ir.jsxs)("g", {
          opacity: 0.9,
          filter: "url(#filter0_d_111851_505977)",
          children: [
            (0, ir.jsx)("path", {
              d: "M9.99805 7H5.00195L5 19H17V16H17.9961V18.5C17.9961 19.6045 17.1045 19.9999 16 20H6C4.89543 20 3.99609 19.6046 3.99609 18.5L3.99805 7.5C3.99805 6.39543 4.89348 6 5.99805 6H9.99805V7Z",
              fill: "url(#paint0_radial_111851_505977)",
            }),
            (0, ir.jsx)("path", {
              d: "M18.002 8.56445L12 14.5L9 15L9.5 12L15.4375 6.00977L18.002 8.56445Z",
              fill: "url(#paint1_radial_111851_505977)",
            }),
            (0, ir.jsx)("path", {
              d: "M20.9609 5.61133L18.9492 7.49902L16.4307 4.89941L18.3965 3.05762L20.9609 5.61133Z",
              fill: "url(#paint2_radial_111851_505977)",
            }),
          ],
        }),
        (0, ir.jsxs)("defs", {
          children: [
            (0, ir.jsxs)("filter", {
              id: "filter0_d_111851_505977",
              x: 3.99609,
              y: 3.05762,
              width: 16.9648,
              height: 17.9424,
              filterUnits: "userSpaceOnUse",
              colorInterpolationFilters: "sRGB",
              children: [
                (0, ir.jsx)("feFlood", { floodOpacity: 0, result: "BackgroundImageFix" }),
                (0, ir.jsx)("feColorMatrix", {
                  in: "SourceAlpha",
                  type: "matrix",
                  values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0",
                  result: "hardAlpha",
                }),
                (0, ir.jsx)("feOffset", { dy: 1 }),
                (0, ir.jsx)("feComposite", { in2: "hardAlpha", operator: "out" }),
                (0, ir.jsx)("feColorMatrix", {
                  type: "matrix",
                  values: "0 0 0 0 0.0509804 0 0 0 0 0.054902 0 0 0 0 0.0627451 0 0 0 1 0",
                }),
                (0, ir.jsx)("feBlend", {
                  mode: "normal",
                  in2: "BackgroundImageFix",
                  result: "effect1_dropShadow_111851_505977",
                }),
                (0, ir.jsx)("feBlend", {
                  mode: "normal",
                  in: "SourceGraphic",
                  in2: "effect1_dropShadow_111851_505977",
                  result: "shape",
                }),
              ],
            }),
            (0, ir.jsxs)("radialGradient", {
              id: "paint0_radial_111851_505977",
              cx: 0,
              cy: 0,
              r: 1,
              gradientTransform: "matrix(-8.40602 7.33326 0.793127 0.69191 14.2835 7.63523)",
              gradientUnits: "userSpaceOnUse",
              children: [
                (0, ir.jsx)("stop", { offset: 6.20882e-10, stopColor: "#EDE6D9" }),
                (0, ir.jsx)("stop", { offset: 1, stopColor: "#C2C7CE" }),
              ],
            }),
            (0, ir.jsxs)("radialGradient", {
              id: "paint1_radial_111851_505977",
              cx: 0,
              cy: 0,
              r: 1,
              gradientTransform: "matrix(-8.40602 7.33326 0.793127 0.69191 14.2835 7.63523)",
              gradientUnits: "userSpaceOnUse",
              children: [
                (0, ir.jsx)("stop", { offset: 6.20882e-10, stopColor: "#EDE6D9" }),
                (0, ir.jsx)("stop", { offset: 1, stopColor: "#C2C7CE" }),
              ],
            }),
            (0, ir.jsxs)("radialGradient", {
              id: "paint2_radial_111851_505977",
              cx: 0,
              cy: 0,
              r: 1,
              gradientTransform: "matrix(-8.40602 7.33326 0.793127 0.69191 14.2835 7.63523)",
              gradientUnits: "userSpaceOnUse",
              children: [
                (0, ir.jsx)("stop", { offset: 6.20882e-10, stopColor: "#EDE6D9" }),
                (0, ir.jsx)("stop", { offset: 1, stopColor: "#C2C7CE" }),
              ],
            }),
          ],
        }),
      ],
    }),
  sp = "EditButton_e0942ef0",
  np = "EditButton_icon_a08c89e9",
  rp = Bt.resolve("strings");
function ip({ id: e, className: t }) {
  const a = kt(),
    s = Os(),
    n = Cs({
      header: rp.readOrEmpty("playlists.edit_button.title"),
      body: rp.readOrEmpty("playlists.edit_button.body"),
    });
  return (0, ir.jsx)("div", {
    ...n,
    className: qt(sp, t),
    "data-test-id": "editButton",
    onClick: (t) => {
      (n.onClick(),
        a.play("click", { target: "vehicle:playlists:edit_button", original: t }),
        s.push("/hangar/editVehiclePlaylists", { id: e }));
    },
    onMouseEnter: (e) => {
      (n.onMouseEnter(e),
        a.play("mouse-enter", { target: "vehicle:playlists:edit_button", original: e }));
    },
    children: (0, ir.jsx)(ap, { className: np }),
  });
}
var op = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_";
var lp = "Item_background_5cb932c1",
  cp = "Item_c5163bf",
  dp = "Item_base__selected_5f6fcc69",
  up = "Item_button_8b3e738d",
  mp = "Item_selectedIcon_eb50b3a6",
  pp = "Item_content_db9841ac",
  _p = "Item_title_3edba705",
  hp = "Item_actions_63add2d",
  gp = je({ container: "Item_alert_31c28fa6", icon: "Item_alertIcon_f872f769" }),
  fp = ts(function (e) {
    const { playlist: t } = e,
      a = Un(),
      s = $a();
    return (0, ir.jsxs)("div", {
      className: qt(cp, a.model.currentId() === e.id && dp),
      children: [
        (0, ir.jsx)("div", { className: lp }),
        (0, ir.jsxs)(Kt, {
          className: up,
          onClick: () => {
            (a.controls.select(e.id), s.close());
          },
          "data-test-id": `playlist-${t.title}`,
          children: [
            (0, ir.jsxs)("span", {
              className: pp,
              children: [
                (0, ir.jsx)(Gm, { value: "checked", className: mp }),
                (0, ir.jsx)(pa, { text: t.title, className: _p }),
                (0, ir.jsx)(Km, { id: e.id, classNames: gp }),
              ],
            }),
            (0, ir.jsxs)("span", {
              className: hp,
              onClick: (e) => e.stopPropagation(),
              children: [
                (0, ir.jsx)(tp, {
                  onCopy: function () {
                    const e = (function (e) {
                      if (0 === e.length) return Vn("EMPTY_INPUT");
                      const t = (function (e) {
                          let t = e[0] ?? 0;
                          for (let a = 0; a < e.length; a++) t = (t + e[a]) & 65535;
                          return t;
                        })(e),
                        a = new Uint8Array(5 + 5 * e.length);
                      ((a[0] = t >>> 8), (a[1] = 255 & t), (a[2] = 1));
                      let s = 5;
                      for (let l = 0; l < e.length; l++) {
                        let t = e[l];
                        for (;;) {
                          const e = 127 & t;
                          if (((t >>>= 7), 0 === t)) {
                            ((a[s] = e), s++);
                            break;
                          }
                          ((a[s] = 128 | e), s++);
                        }
                      }
                      ((a[3] = (s - 5) >>> 8), (a[4] = (s - 5) & 255));
                      let n = "",
                        r = 0n,
                        i = 0;
                      const o = a.slice(0, s);
                      for (const l of o)
                        for (r = (r << 8n) | BigInt(l), i += 8; i >= 6;) {
                          i -= 6;
                          const e = Number((r >> BigInt(i)) & 63n);
                          ((n += op[e]), (r &= (1n << BigInt(i)) - 1n));
                        }
                      if (i > 0) {
                        const e = 63 & Number(r << BigInt(6 - i));
                        n += op[e];
                      }
                      return On(n);
                    })(t.list);
                    return "error" === e.type ? console.error(e.error) : e.value;
                  },
                  disabled: 0 === t.list.length,
                }),
                (0, ir.jsx)(ip, { id: e.id }),
              ],
            }),
          ],
        }),
      ],
    });
  }),
  vp = ts(function (e) {
    const t = Un().model.byId(e.id);
    return "ok" === t.type && void 0 !== t.value
      ? (0, ir.jsx)(fp, { playlist: t.value, id: e.id })
      : null;
  }),
  bp = ts(function () {
    const e = Un(),
      t = $a();
    return (0, ir.jsxs)("div", {
      className: qt(cp, !e.model.currentId() && dp),
      children: [
        (0, ir.jsx)("div", { className: lp }),
        (0, ir.jsx)(Kt, {
          className: up,
          onClick: () => {
            (e.controls.select(void 0), t.close());
          },
          "data-test-id": "playlist-AllVehicles",
          children: (0, ir.jsxs)("span", {
            children: [
              (0, ir.jsx)(Gm, { value: "checked", className: mp }),
              Bt.resolve("strings").readOrEmpty("pages.titles.allVehicles"),
            ],
          }),
        }),
      ],
    });
  }),
  xp = "Content_divider_f0c848b4",
  yp = "Content_icon_4da9c1eb",
  Cp = "Content_trigger_4b0aad5c",
  jp = "Content_triggerText_2dc694b6",
  wp = ts(function () {
    const e = Un().model.sortedIds();
    return (0, ir.jsxs)("div", {
      children: [(0, ir.jsx)(bp, {}), e.map((e) => (0, ir.jsx)(vp, { id: e }, e))],
    });
  }),
  Np = ls("Divider", xp),
  Ip = ts(function (e) {
    const t = Un(),
      a = Bt.resolve("strings"),
      [s, n] = Fa("add");
    return (0, ir.jsxs)(e.asChild ? Zt : Kt, {
      className: Cp,
      "data-test-id": "createPlaylist",
      onMouseEnter: () => n(!0),
      onMouseLeave: () => n(!1),
      onClick: () => t.controls.create(),
      children: [
        (0, ir.jsx)(Um, { className: yp, children: (0, ir.jsx)(Gm, { value: s }) }),
        (0, ir.jsx)("span", { className: jp, children: a.readOrEmpty("playlists.list.create") }),
      ],
    });
  }),
  kp = function (e) {
    const t = Un(),
      a = Bt.resolve("strings"),
      [s, n] = Fa("import");
    return (0, ir.jsxs)(e.asChild ? Zt : Kt, {
      className: Cp,
      "data-test-id": "importPlaylist",
      onClick: t.controls.openImport,
      onMouseEnter: () => n(!0),
      onMouseLeave: () => n(!1),
      children: [
        (0, ir.jsx)(Um, { className: yp, children: (0, ir.jsx)(Gm, { value: s }) }),
        (0, ir.jsx)("span", {
          className: jp,
          children: a.readOrEmpty("playlists.imports.trigger"),
        }),
      ],
    });
  },
  Sp = "Dropdown_popover_b5203d93",
  Pp = "Dropdown_scrollContent_7363dda3",
  Ep = "Dropdown_bar_2d94e05e",
  Mp = "Dropdown_area_a34c2ecf",
  Lp = "Dropdown_area__begin_af756086",
  Ap = "Dropdown_area__end_3b89247a",
  Tp = "Dropdown_list_41b8eefe",
  Dp = "Dropdown_triggers_b8372e20",
  Bp = "Dropdown_currentTitle_11ba3707",
  Op = "Dropdown_trigger_f754201d",
  Vp = "Dropdown_currentTitleText_13099382",
  Rp = "Dropdown_alert_8195eae1",
  Hp = "Dropdown_alertIcon_61f05dd3",
  $p = "Dropdown_arrow_5a21c825",
  zp = "Dropdown_arrow__opened_ef9f7c1d",
  Fp = Bt.resolve("strings"),
  Wp = [25, 25],
  qp = je({ container: Rp, icon: Hp }),
  Zp = je({ container: Rp }),
  Gp = ts(function () {
    const { api: e } = jt(),
      [t, a] = Da(e, Wp),
      { opened: s } = $a();
    return (
      (0, wn.useEffect)(() => {
        if (s) return _(() => _(e.recalculateContent));
      }, [s, e.recalculateContent]),
      (0, ir.jsx)(Ya, {
        className: qt(Mp, !t && Lp, !a && Ap),
        classNames: { content: Pp },
        children: (0, ir.jsx)(wp, {}),
      })
    );
  }),
  Up = ts(function (e) {
    const t = Xn();
    return t && t.model.enabled.get()
      ? (0, ir.jsx)(Et.Portal, {
          position: "bottom",
          ...e,
          children: (0, ir.jsx)(Ps, {
            children: (0, ir.jsxs)(Et.Display, {
              "data-name": "playlist-dropdown-content",
              className: Sp,
              children: [
                (0, ir.jsx)(Et.Tip, {}),
                (0, ir.jsx)("div", {
                  className: Tp,
                  children: (0, ir.jsxs)(ie, {
                    children: [(0, ir.jsx)(Gp, {}), (0, ir.jsx)(_t, { classNames: { base: Ep } })],
                  }),
                }),
                (0, ir.jsx)(Np, {}),
                (0, ir.jsxs)("div", {
                  className: Dp,
                  children: [(0, ir.jsx)(Ip, {}), (0, ir.jsx)(kp, {})],
                }),
              ],
            }),
          }),
        })
      : null;
  });
function Kp(e) {
  const t = $a();
  return (0, ir.jsx)(Gm, { value: "arrow_down", className: qt($p, t.opened && zp, e.className) });
}
var Xp = ts(function (e) {
    const t = e.limit
      ? (function (e, t, a = "...") {
          return (
            Ds(
              t - a.length >= 0,
              `Incorrect tranticate config max(${t}) - rest.length(${a.length}) must be greater than 0`,
            ),
            e.length <= t ? [e, !1] : [`${e.slice(0, t - a.length)}${a}`, !0]
          );
        })(e.title, e.limit)[0]
      : e.title;
    return (0, ir.jsxs)("div", {
      className: qt(Bp, e.className),
      children: [
        (0, ir.jsx)(pa, { text: t, className: Vp }),
        e.id &&
          (0, ir.jsx)(Km, {
            classNames: "lg" === e.alertSize ? Zp : qp,
            id: e.id,
            size: e.alertSize,
          }),
      ],
    });
  }),
  Yp = ts(function (e) {
    const t = Xn(),
      a = t?.model.current(),
      s = kt(),
      n = Cs({ header: a?.title, body: Fp.readOrEmpty("playlists.trigger.explain") });
    if (!t || !1 === t.model.enabled.get()) return e.fallback;
    const r = e.asChild ? Zt : "div";
    return (0, ir.jsx)(Et.Trigger, {
      children: (t) =>
        (0, ir.jsx)(ir.Fragment, {
          children: (0, ir.jsxs)(r, {
            ...t,
            onMouseEnter: (e) => {
              (n?.onMouseEnter(e),
                s.play("mouse-enter", {
                  target: "vehicle:playlists:dropdown_trigger",
                  original: e,
                }));
            },
            onClick: (e) => {
              (n?.onClick(),
                s.play("click", { target: "vehicle:playlists:dropdown_trigger", original: e }),
                t.onClick(e));
            },
            onMouseLeave: n?.onMouseLeave,
            "data-name": "playlist-dropdown-trigger",
            "data-test-id": "playlistDropdown",
            className: qt(Op, e.className),
            children: [
              (0, ir.jsx)(ta, { children: e.children }),
              a
                ? (0, ir.jsx)(Xp, {
                    limit: e.limit,
                    id: a.id,
                    title: a.title,
                    alertSize: e.alertSize,
                  })
                : (0, ir.jsx)(Xp, { title: Fp.readOrEmpty("pages.titles.allVehicles") }),
              (0, ir.jsx)(Kp, {}),
            ],
          }),
        }),
    });
  }),
  Jp = (0, wn.createContext)(void 0);
function Qp() {
  const e = (0, wn.useContext)(Jp);
  if (!e)
    throw new Error("Can't call useFilters outside of FiltersContext Provider. Please wrap it.");
  return e;
}
var e_ = {
    "media-wrapper": "FilterPopover_media-wrapper_19a04a6d",
    root: "FilterPopover_root_19a04a6d",
    popover: "FilterPopover_popover_accae82b",
    header: "FilterPopover_header_98e6ac8",
    playlistTrigger: "FilterPopover_playlistTrigger_fd8fa4b3",
    playlistTitle: "FilterPopover_playlistTitle_595e5af4",
    playlistPortal: "FilterPopover_playlistPortal_1868cfd6",
    currentValue: "FilterPopover_currentValue_db69f42c",
    body: "FilterPopover_body_9e82b944",
    category: "FilterPopover_category_aa274a28",
    vehicleLevel: "FilterPopover_vehicleLevel_41885117",
    scroll: "FilterPopover_scroll_bce24275",
    filterButton: "FilterPopover_filterButton_8a608ce2",
    filterTrigger: "FilterPopover_filterTrigger_bec0927e",
    filterTrigger__activeFilter: "FilterPopover_filterTrigger__activeFilter_b08c0419",
    triggerContent: "FilterPopover_triggerContent_29db43f9",
    bulb: "FilterPopover_bulb_ed2e0058",
    activeFilterContent: "FilterPopover_activeFilterContent_3dc1bcaa",
    total: "FilterPopover_total_edd4808d",
    slash: "FilterPopover_slash_5ea5aa2b",
    resetIcon: "FilterPopover_resetIcon_20987c04",
    toggleContainer: "FilterPopover_toggleContainer_c7079ba8",
    toggleContainer__type: "FilterPopover_toggleContainer__type_38a25c90",
    toggle: "FilterPopover_toggle_747f4b53",
    toggle__type: "FilterPopover_toggle__type_6486dde5",
    nationWrapper: "FilterPopover_nationWrapper_c9512daf",
    nationIcon: "FilterPopover_nationIcon_2456921e",
    toggle__activated: "FilterPopover_toggle__activated_19a04a6d",
    specialsIcons: "FilterPopover_specialsIcons_5a3d8e7",
    specialsIcons__favorite: "FilterPopover_specialsIcons__favorite_c7792d3a",
    searchInputWrapper: "FilterPopover_searchInputWrapper_dc7e630e",
    search: "FilterPopover_search_19a04a6d",
    inputField: "FilterPopover_inputField_a2989dce",
    inputPlaceholder: "FilterPopover_inputPlaceholder_5ac00a5",
    footer: "FilterPopover_footer_b16000c8",
    footerButtons: "FilterPopover_footerButtons_69a472c1",
    carouselIcon: "FilterPopover_carouselIcon_a4555032",
    carouselIcon__active: "FilterPopover_carouselIcon__active_29db43f9",
    carouselChanger: "FilterPopover_carouselChanger_4432f804",
  },
  t_ = ts(function (e) {
    const t = Qp(),
      a = t.tooltipHeaderMap ?? en,
      s = t.tooltipBodyMap ?? tn,
      n = Bt.resolve("strings"),
      r =
        e.tooltip.body !== Js
          ? n.readOrEmpty(`tank_carousel_filter.tooltip.${s[e.tooltip.body]}.body`)
          : "",
      i = Cs({ header: n.readOrEmpty(`${a[e.tooltip.header]}`), body: r });
    return (0, ir.jsx)(a_, { ...e, tooltip: e.tooltip.body !== Js && i });
  }),
  a_ = ts(function (e) {
    const t = Qp(),
      a = t.filters.get(),
      s = (0, wn.useMemo)(() => {
        if ("role" === e.event.type) {
          const t = e.event.role;
          return Object.values(a).some((e) => e.some((e) => e.includes(t)));
        }
        return a[e.event.field]?.includes(e.event.value);
      }, [e.event, a]);
    return (0, ir.jsx)(Xt, {
      ...e.tooltip,
      theme: Va.primary,
      size: cs.extraSmall,
      className: qt(e_.toggle, s && e_.toggle__activated, e.className),
      activated: s,
      onClick: () => {
        (t.change(e.event), e.tooltip && e.tooltip.onClick());
      },
      children: e.children,
    });
  });
function s_(e) {
  return (0, ir.jsx)("div", {
    className: qt(e_.toggleContainer, e.className),
    children: sn.map((e) =>
      (0, ir.jsx)(
        t_,
        {
          tooltip: { header: e, body: Xs },
          event: { type: "role", role: e },
          children: (0, ir.jsx)(G, { roleKey: e, size: G.sizes.x24x24, className: e_.icon }),
        },
        e,
      ),
    ),
  });
}
function n_(e) {
  return (0, ir.jsx)("div", {
    className: qt(e_.toggleContainer, e_.toggleContainer__type, e.className),
    children: rn.map((e) =>
      (0, ir.jsx)(
        t_,
        {
          tooltip: { header: e, body: Ys },
          event: { field: ln, type: "regular", value: e },
          className: e_.toggle__type,
          children: (0, ir.jsx)(it, { type: e, size: it.sizes.x24x24 }),
        },
        e,
      ),
    ),
  });
}
function r_(e) {
  return (0, ir.jsx)("div", {
    className: qt(e_.toggleContainer, e.className),
    children: e.orderedNations.map((e) =>
      (0, ir.jsx)(
        t_,
        {
          tooltip: { header: e, body: Qs },
          event: { field: cn, type: "regular", value: e },
          children: (0, ir.jsx)("div", {
            className: e_.nationWrapper,
            children: (0, ir.jsx)(mt, { className: e_.nationIcon, path: `flags.c_60x40.${e}` }),
          }),
        },
        e,
      ),
    ),
  });
}
function i_(e) {
  return (0, ir.jsx)("div", {
    className: qt(e_.toggleContainer, e.className),
    children: on.map((e) =>
      (0, ir.jsx)(
        t_,
        {
          tooltip: { header: "tier", body: Js },
          event: { field: dn, type: "regular", value: `level_${e}` },
          children: (0, ir.jsx)(dt, { className: e_.vehicleLevel, value: e }),
        },
        e,
      ),
    ),
  });
}
function o_(e) {
  const t = Nt(
    `hangar.filter.special.${e.imagePath}`,
    `hangar.filter.special.${e.imagePath}_upscale`,
  );
  return (0, ir.jsx)(
    t_,
    {
      tooltip: { header: e.special, body: e.special },
      event: { field: un, type: "regular", value: e.special },
      children: (0, ir.jsx)(mt, {
        className: qt(e_.specialsIcons, "favorite" === e.special && e_.specialsIcons__favorite),
        path: t,
      }),
    },
    e.special,
  );
}
function l_() {
  const e = Nt(
    "hangar.filter.special.isCommonProgression",
    "hangar.filter.special.isCommonProgression_upscale",
  );
  return (0, ir.jsx)(t_, {
    tooltip: { header: an, body: an },
    event: { field: mn, type: "regular", value: an },
    children: (0, ir.jsx)(mt, { className: e_.specialsIcons, path: e }),
  });
}
var c_ = ts(function (e) {
  const t = Qp(),
    a = t.specialIds ?? nn,
    s = tr(),
    n = s.model.bpState.active.get(),
    r = s.model.rentVehiclesList(),
    i = Zc()?.model,
    o = !i || i.isCrystalEarnEnabled.get(),
    l = !i || i.isDailyMultipliedXpEnabled.get(),
    c = !!i && i.isFreeXpReserveEnabled.get(),
    d = a.filter(
      (e) =>
        (0 !== r.length || "rented" !== e) &&
        (l || "bonus" !== e) &&
        (o || "crystals" !== e) &&
        (c || "freeXpReserve" !== e),
    );
  return (0, ir.jsxs)("div", {
    className: qt(e_.toggleContainer, e.className),
    children: [
      d.map((e) => (0, ir.jsx)(o_, { imagePath: t.imagesMap?.[e] ?? e, special: e }, e)),
      n && (0, ir.jsx)(l_, {}),
      e.children,
    ],
  });
});
function d_() {
  const e = ha(),
    [t, a] = (0, wn.useState)(!1);
  return (
    (0, wn.useEffect)(() => {
      const s = e.inputRef.current;
      if (t || !s) return;
      (e.focus(), a(!0));
      const n = s.value.length;
      s.setSelectionRange(n, n);
      const r = (e) => {
        s && !s.contains(e.target) && a(!0);
      };
      return (
        document.addEventListener("mousedown", r),
        () => document.removeEventListener("mousedown", r)
      );
    }, [e, t]),
    null
  );
}
function u_({ fieldClassName: e, value: t, ...a }) {
  const s = Bt.resolve("strings");
  return (0, ir.jsxs)(es.Provider, {
    value: t,
    children: [
      (0, ir.jsx)(d_, {}),
      (0, ir.jsxs)(es.Decoration, {
        className: qt(e_.search, a.className),
        children: [
          (0, ir.jsx)(es.Icon, { icon: es.icons.search }),
          (0, ir.jsx)(es.Field, {
            ...a,
            className: e_.inputField,
            classNames: { placeholder: e_.inputPlaceholder },
            maxLength: 50,
            placeholderVisibility: Lt.value,
            children: s.readOrEmpty("tank_carousel_filter.popover.label.searchNameVehicle"),
          }),
          t.length > 0 &&
            (0, ir.jsx)(es.ClearButton, {
              onClick: () => {
                lt.tooltip.hideAll();
              },
            }),
        ],
      }),
    ],
  });
}
function m_({ current: e, total: t, className: a }) {
  const s = Bt.resolve("intl"),
    n = Bt.resolve("strings");
  return (0, ir.jsxs)(Et.Header, {
    className: qt(e_.header, a),
    children: [
      (0, ir.jsx)(Et.Title, {
        children: (0, ir.jsx)(yt, { path: "tank_carousel_filter.popover.title" }),
      }),
      (0, ir.jsx)(Et.Subtitle, {
        children: (0, ir.jsx)(yt, {
          upgradeLegacy: !0,
          path: "tank_carousel_filter.popover.counter",
          params: {
            count: (0, ir.jsxs)("span", {
              children: [
                (0, ir.jsx)("span", {
                  className: e_.currentValue,
                  children: s.formatNumber("integral", e),
                }),
                (0, ir.jsx)("span", {
                  className: e_.slash,
                  children: n.readOrEmpty("common.common.slash"),
                }),
                s.formatNumber("integral", t),
              ],
            }),
          },
        }),
      }),
    ],
  });
}
var p_ = (0, wn.memo)(function (e) {
    return (0, ir.jsxs)(__, {
      ...e,
      className: e.className ?? e_.scroll,
      children: [
        (0, ir.jsx)(yt, {
          className: e_.category,
          path: "tank_carousel_filter.popover.label.specials",
        }),
        (0, ir.jsx)(c_, { children: e.children }),
      ],
    });
  }),
  __ = (0, wn.memo)(function (e) {
    return (0, ir.jsx)(ie, {
      children: (0, ir.jsxs)(vt, {
        className: e.className,
        barClassNames: e.barClassNames,
        scrollClassNames: e.scrollClassNames,
        children: [
          (0, ir.jsx)(yt, {
            className: e_.category,
            path: "tank_carousel_filter.popover.label.vehicleTypes",
          }),
          (0, ir.jsx)(n_, {}),
          (0, ir.jsx)(yt, {
            className: e_.category,
            path: "tank_carousel_filter.popover.label.vehicleRole",
          }),
          (0, ir.jsx)(s_, {}),
          (0, ir.jsx)(yt, {
            className: e_.category,
            path: "tank_carousel_filter.popover.label.nations",
          }),
          (0, ir.jsx)(r_, { orderedNations: e.orderedNations }),
          (0, ir.jsx)(yt, {
            className: e_.category,
            path: "tank_carousel_filter.popover.label.levels",
          }),
          (0, ir.jsx)(i_, {}),
          e.children,
        ],
      }),
    });
  }),
  h_ = "vehicle:filter:filter-button:reset-icon",
  g_ = (0, wn.forwardRef)(function ({ children: e, className: t, ...a }, s) {
    return (0, ir.jsx)(n, {
      ...a,
      ref: s,
      classNames: { base: qt(e_.filterButton, t) },
      size: n.sizes.small,
      theme: a.theme,
      autoAlignContent: !1,
      children: e,
    });
  }),
  f_ = ts(
    (0, wn.forwardRef)(function ({ current: e, total: t, classNames: a, onReset: s, ...n }, r) {
      const i = Qp(),
        o = $a(),
        l = Bt.resolve("intl"),
        c = Bt.resolve("strings"),
        d = Nt("hangar.filter.filter_button", "hangar.filter.filter_button_upscale"),
        u = Nt("ui_kit.close_button.icon_small", "ui_kit.close_button.icon_medium"),
        m = i.hasFilter(),
        p = kt();
      return (0, ir.jsx)(Xt, {
        ...n,
        ref: r,
        size: cs.extraSmall,
        theme: Va.primary,
        activated: o.opened,
        "data-test-id": "vehiclesFilter",
        classNames: {
          base: qt(e_.filterTrigger, m && e_.filterTrigger__activeFilter, a?.base),
          bulb: e_.bulb,
          content: e_.triggerContent,
        },
        children:
          n.children ??
          (m
            ? (0, ir.jsxs)("div", {
                className: qt(e_.activeFilterContent, a?.content),
                children: [
                  l.formatNumber("integral", e),
                  (0, ir.jsx)("span", {
                    className: e_.slash,
                    children: c.readOrEmpty("common.common.slash"),
                  }),
                  (0, ir.jsx)("span", {
                    className: e_.total,
                    children: l.formatNumber("integral", t),
                  }),
                  (0, ir.jsx)(mt, {
                    path: u,
                    className: e_.resetIcon,
                    onClick: (e) => {
                      (p.play("close", { target: h_, original: e }),
                        e.stopPropagation(),
                        i.reset(),
                        s?.());
                    },
                    onMouseEnter: (e) => {
                      p.play("mouse-enter", { target: h_, original: e });
                    },
                  }),
                ],
              })
            : (0, ir.jsx)(mt, { path: d, width: 24, height: 24 })),
      });
    }),
  ),
  v_ = ts(function () {
    const e = jn();
    function t(e) {
      e.keyCode !== l.ESCAPE && e.stopPropagation();
    }
    return (0, ir.jsx)(u_, {
      value: e.model.searchName.get(),
      onChange: (t) => e.controls.search(t.target.value),
      onKeyDown: t,
      onKeyUp: t,
    });
  }),
  b_ = ts(function () {
    const e = tr(),
      t = e.model.vehicles.amount(),
      a = e.model.current.amount();
    return (0, ir.jsx)(m_, { current: a, total: t });
  }),
  x_ = ts(function ({ classNames: e }) {
    const t = Bt.resolve("strings"),
      a = tr(),
      s = a.model.vehicles.amount(),
      n = a.model.current.amount(),
      r = Cs({
        header: t.readOrEmpty("tank_carousel_filter.tooltip.params.header"),
        body: t.readOrEmpty("tank_carousel_filter.tooltip.params.body"),
      });
    return (0, ir.jsx)(Et.Trigger, {
      children: (t) =>
        (0, ir.jsx)(f_, {
          ...r,
          ...t,
          onClick: (e) => {
            (r?.onClick(), t?.onClick(e));
          },
          classNames: { base: e?.trigger, content: e?.content },
          onReset: r?.onClick,
          current: n,
          total: s,
        }),
    });
  }),
  y_ = ts(function ({ children: e }) {
    const t = jn(),
      a = t.model.carouselRowCount.get(),
      s = Bt.resolve("strings");
    const r = Cs({
        header: s.readOrEmpty("tank_carousel_filter.tooltip.toggleSwitchCarousel.header"),
        body: s.readOrEmpty("tank_carousel_filter.tooltip.toggleSwitchCarousel.body"),
      }),
      i = Cs({
        header: s.readOrEmpty("tank_carousel_filter.tooltip.searchInput.header"),
        body: s
          .readOrEmpty("tank_carousel_filter.tooltip.searchInput.body")
          .replace("%(count)d", String(50)),
      });
    return (0, ir.jsxs)(Et.Body, {
      className: e_.body,
      children: [
        e,
        (0, ir.jsxs)("div", {
          className: e_.footer,
          children: [
            (0, ir.jsx)(Et.Divider, {}),
            (0, ir.jsxs)("div", {
              className: e_.footerButtons,
              children: [
                (0, ir.jsx)(g_, {
                  ...r,
                  theme: n.themes.secondary,
                  className: e_.carouselChanger,
                  onClick: function () {
                    const e = 1 === a ? 2 : 1;
                    t.controls.carouselTypeChange(e);
                  },
                  children: (0, ir.jsx)(mt, {
                    className: qt(e_.carouselIcon, 2 === a && e_.carouselIcon__active),
                    path: "hangar.filter.carousel_selector",
                  }),
                }),
                (0, ir.jsx)("div", {
                  ...i,
                  className: e_.searchInputWrapper,
                  children: (0, ir.jsx)(v_, {}),
                }),
              ],
            }),
          ],
        }),
      ],
    });
  }),
  C_ = ts(function ({
    pivot: e = 0,
    position: t = "bottom",
    classNames: a,
    customFilterProps: s,
    children: n,
  }) {
    const r = jn(),
      i = Xn(),
      o = (0, wn.useMemo)(
        () => ({
          filters: r.model.filters,
          search: r.model.searchName,
          hasFilter: () => r.model.computes.hasFilters() || void 0 !== i?.model.current(),
          defaultFilters: r.model.computes.default,
          change: r.controls.change,
          reset: () => {
            (i?.controls.select(void 0), r.controls.reset());
          },
          ...s,
        }),
        [r, s, i],
      );
    return (0, ir.jsx)(Jp.Provider, {
      value: o,
      children: (0, ir.jsx)("div", {
        className: a?.base,
        children: (0, ir.jsxs)(Et, {
          children: [
            (0, ir.jsx)(x_, { classNames: { trigger: a?.trigger, content: a?.triggerContent } }),
            (0, ir.jsx)(Et.Portal, {
              lazy: !0,
              position: t,
              pivot: e,
              children: (0, ir.jsx)(Ps, {
                children: (0, ir.jsx)(Et.Display, { className: e_.popover, children: n }),
              }),
            }),
          ],
        }),
      }),
    });
  }),
  j_ = ts(function (e) {
    const t = jn().model.computes.nations();
    return (0, ir.jsxs)(C_, {
      ...e,
      children: [
        (0, ir.jsx)(Et.Tip, {}),
        (0, ir.jsx)(Et.Close, {}),
        (0, ir.jsx)(b_, {}),
        (0, ir.jsx)(w_, {}),
        (0, ir.jsx)(y_, { children: (0, ir.jsx)(p_, { orderedNations: t }) }),
      ],
    });
  }),
  w_ = ts(function () {
    const e = Xn(),
      { id: t } = $a();
    return e && !1 !== e.model.enabled.get()
      ? (0, ir.jsxs)(Et, {
          children: [
            (0, ir.jsx)(Up, {
              className: e_.playlistPortal,
              "data-popover-outside-click-whitelist-id": t,
            }),
            (0, ir.jsx)(Yp, {
              asChild: !0,
              className: e_.playlistTrigger,
              fallback: null,
              children: (0, ir.jsx)(n, {
                theme: "secondary",
                classNames: { content: e_.playlistTitle },
              }),
            }),
          ],
        })
      : null;
  }),
  N_ = (e) =>
    (0, ir.jsxs)("svg", {
      width: 24,
      height: 24,
      viewBox: "0 0 24 24",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      ...e,
      children: [
        (0, ir.jsx)("g", {
          filter: "url(#filter0_d_110732_242625)",
          children: (0, ir.jsx)("path", {
            d: "M9 12.9797C9.00034 12.8321 9.16667 12.7463 9.28613 12.8333C10.2419 13.5289 11.6261 14.5854 11.9366 14.8228C11.9747 14.852 12.0265 14.8524 12.0655 14.8244C12.8464 14.2625 14.134 13.2857 14.708 12.8489C14.8278 12.7578 14.9997 12.844 15 12.9944C15 13.1284 15 13.2755 15 13.4143C15 13.7562 15.2382 14.0514 15.5723 14.1243L18.1396 14.6838C18.6415 14.7931 18.9998 15.2377 19 15.7512C19.0001 15.9833 18.9999 16.2131 19 16.4163C19 16.4571 18.9773 16.4944 18.941 16.5132L12.335 19.9348C12.1253 20.0434 11.8757 20.0432 11.666 19.9348L5.05892 16.5132C5.02273 16.4944 5 16.4571 5 16.4163V15.7502C5 15.2373 5.35726 14.7931 5.8584 14.6838L8.42773 14.1243C8.76168 14.0514 8.9999 13.7561 9 13.4143V12.9797ZM14.5117 14.5159C14.4534 14.4867 14.3834 14.4904 14.3291 14.5266L12.4033 15.8108C12.1591 15.9736 11.8409 15.9736 11.5967 15.8108L9.6709 14.5266C9.61662 14.4904 9.54662 14.4867 9.48828 14.5159L9.06738 14.7258C8.94039 14.7893 8.93233 14.968 9.05273 15.0432L11.6143 16.6448C11.8501 16.7922 12.1499 16.7922 12.3857 16.6448L14.9482 15.0432C15.0684 14.9679 15.0595 14.7893 14.9326 14.7258L14.5117 14.5159ZM13.832 9.00513C13.9323 9.00526 14.0136 9.08655 14.0137 9.18677V11.179C14.0136 11.701 13.7872 12.1991 13.3955 12.5442C13.0635 12.8367 12.6349 13.0002 12.1924 13.0002H11.8145C11.3681 13.0002 10.9366 12.8354 10.6035 12.5383C10.2193 12.1954 9.99855 11.7056 9.99609 11.1907L9.98633 9.18286C9.9859 9.08206 10.0681 9.00011 10.1689 9.00024L13.832 9.00513ZM11.5 4.74536C11.5 4.88594 11.6143 5.00024 11.7549 5.00024H12.2451C12.3857 5.00024 12.5 4.88594 12.5 4.74536V4.10348C12.5 4.04323 12.5488 3.99439 12.6091 3.99439C12.724 3.99438 12.8452 3.99438 12.9761 3.99438C12.9918 3.99438 13.0074 3.99779 13.0217 4.00437L13.1445 4.06087C13.1832 4.07868 13.208 4.11738 13.208 4.15998V5.35181C13.2082 5.49222 13.3224 5.60571 13.4629 5.60571H13.7598C13.9001 5.60555 14.0135 5.49212 14.0137 5.35181V4.83036C14.0137 4.7409 14.1154 4.68947 14.1875 4.74253L14.3438 4.85767L15.2066 5.70515C15.2172 5.71557 15.2256 5.72805 15.2312 5.74182L15.7968 7.13056C15.8045 7.14942 15.8173 7.16576 15.8338 7.17772L16.8496 7.91431C16.9439 7.98264 16.9999 8.09181 17 8.20825V9.80493C16.9999 9.94656 16.9176 10.0755 16.7891 10.135L16.0633 10.471C16.0247 10.4888 16 10.5275 16 10.57V11.1633C15.9998 11.3698 15.8829 11.5583 15.6982 11.6506L15.1318 11.9338C15.0714 11.9641 15 11.9204 15 11.8528V8.38501C14.9999 8.18482 14.8379 8.02249 14.6377 8.02173L9.36523 8.00122C9.16386 8.00045 9 8.1641 9 8.36548V11.8528C9 11.9204 8.92861 11.9641 8.86816 11.9338L8.30176 11.6506C8.11709 11.5583 8.00015 11.3698 8 11.1633V10.57C8 10.5275 7.97531 10.4888 7.93673 10.471L7.21094 10.135C7.0824 10.0755 7.00006 9.94656 7 9.80493V8.20825C7.0001 8.09181 7.0561 7.98264 7.15039 7.91431L8.16617 7.17772C8.18267 7.16576 8.19548 7.14942 8.20316 7.13056L8.76884 5.74182C8.77445 5.72805 8.78282 5.71557 8.79343 5.70515L9.65625 4.85767L9.81143 4.74301C9.88344 4.6898 9.98535 4.74121 9.98535 4.83074V5.35181C9.98555 5.49222 10.0998 5.60571 10.2402 5.60571H10.5371C10.6774 5.60555 10.7908 5.49212 10.791 5.35181V4.1608C10.791 4.11828 10.8157 4.07964 10.8543 4.06179L10.9782 4.00447C10.9926 3.99782 11.0082 3.99438 11.024 3.99438C11.1548 3.99438 11.276 3.99438 11.3909 3.99439C11.4512 3.99439 11.5 4.04323 11.5 4.10348V4.74536Z",
            fill: "#EEEDE9",
            fillOpacity: 0.9,
            shapeRendering: "crispEdges",
          }),
        }),
        (0, ir.jsx)("defs", {
          children: (0, ir.jsxs)("filter", {
            id: "filter0_d_110732_242625",
            x: 5,
            y: 3.99438,
            width: 14,
            height: 17.0219,
            filterUnits: "userSpaceOnUse",
            colorInterpolationFilters: "sRGB",
            children: [
              (0, ir.jsx)("feFlood", { floodOpacity: 0, result: "BackgroundImageFix" }),
              (0, ir.jsx)("feColorMatrix", {
                in: "SourceAlpha",
                type: "matrix",
                values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0",
                result: "hardAlpha",
              }),
              (0, ir.jsx)("feOffset", { dy: 1 }),
              (0, ir.jsx)("feComposite", { in2: "hardAlpha", operator: "out" }),
              (0, ir.jsx)("feColorMatrix", {
                type: "matrix",
                values: "0 0 0 0 0.208872 0 0 0 0 0.213178 0 0 0 0 0.220833 0 0 0 0.6 0",
              }),
              (0, ir.jsx)("feBlend", {
                mode: "multiply",
                in2: "BackgroundImageFix",
                result: "effect1_dropShadow_110732_242625",
              }),
              (0, ir.jsx)("feBlend", {
                mode: "normal",
                in: "SourceGraphic",
                in2: "effect1_dropShadow_110732_242625",
                result: "shape",
              }),
            ],
          }),
        }),
      ],
    }),
  I_ = (e) =>
    (0, ir.jsxs)("svg", {
      width: 24,
      height: 24,
      viewBox: "0 0 24 24",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      ...e,
      children: [
        (0, ir.jsx)("g", {
          filter: "url(#filter0_d_110732_256663)",
          children: (0, ir.jsx)("path", {
            d: "M11 18.8909C11 18.9512 10.9512 19 10.8909 19H9.10909C9.04884 19 9 18.9512 9 18.8909V16.1091C9 16.0488 9.04884 16 9.10909 16H10.8909C10.9512 16 11 16.0488 11 16.1091V18.8909ZM8 17.8909C8 17.9512 7.95116 18 7.89091 18H5.10909C5.04884 18 5 17.9512 5 17.8909V17.1091C5 17.0488 5.04884 17 5.10909 17H7.89091C7.95116 17 8 17.0488 8 17.1091V17.8909ZM19 17.8909C19 17.9512 18.9512 18 18.8909 18H12.1091C12.0488 18 12 17.9512 12 17.8909V17.1091C12 17.0488 12.0488 17 12.1091 17H18.8909C18.9512 17 19 17.0488 19 17.1091V17.8909ZM16 13.8909C16 13.9512 15.9512 14 15.8909 14H14.1091C14.0488 14 14 13.9512 14 13.8909V11.1091C14 11.0488 14.0488 11 14.1091 11H15.8909C15.9512 11 16 11.0488 16 11.1091V13.8909ZM13 12.8909C13 12.9512 12.9512 13 12.8909 13H5.10909C5.04884 13 5 12.9512 5 12.8909V12.1091C5 12.0488 5.04884 12 5.10909 12H12.8909C12.9512 12 13 12.0488 13 12.1091V12.8909ZM19 12.8909C19 12.9512 18.9512 13 18.8909 13H17.1091C17.0488 13 17 12.9512 17 12.8909V12.1091C17 12.0488 17.0488 12 17.1091 12H18.8909C18.9512 12 19 12.0488 19 12.1091V12.8909ZM10 8.89091C10 8.95116 9.95116 9 9.89091 9H8.10909C8.04884 9 8 8.95116 8 8.89091V6.10909C8 6.04884 8.04884 6 8.10909 6H9.89091C9.95116 6 10 6.04884 10 6.10909V8.89091ZM7 7.89091C7 7.95116 6.95116 8 6.89091 8H5.10909C5.04884 8 5 7.95116 5 7.89091V7.10909C5 7.04884 5.04884 7 5.10909 7H6.89091C6.95116 7 7 7.04884 7 7.10909V7.89091ZM19 7.89091C19 7.95116 18.9512 8 18.8909 8H11.1091C11.0488 8 11 7.95116 11 7.89091V7.10909C11 7.04884 11.0488 7 11.1091 7H18.8909C18.9512 7 19 7.04884 19 7.10909V7.89091Z",
            fill: "#EEEDE9",
            fillOpacity: 0.9,
            shapeRendering: "crispEdges",
          }),
        }),
        (0, ir.jsx)("defs", {
          children: (0, ir.jsxs)("filter", {
            id: "filter0_d_110732_256663",
            x: 5,
            y: 6,
            width: 14,
            height: 14,
            filterUnits: "userSpaceOnUse",
            colorInterpolationFilters: "sRGB",
            children: [
              (0, ir.jsx)("feFlood", { floodOpacity: 0, result: "BackgroundImageFix" }),
              (0, ir.jsx)("feColorMatrix", {
                in: "SourceAlpha",
                type: "matrix",
                values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0",
                result: "hardAlpha",
              }),
              (0, ir.jsx)("feOffset", { dy: 1 }),
              (0, ir.jsx)("feComposite", { in2: "hardAlpha", operator: "out" }),
              (0, ir.jsx)("feColorMatrix", {
                type: "matrix",
                values: "0 0 0 0 0.0509804 0 0 0 0 0.054902 0 0 0 0 0.0627451 0 0 0 0.6 0",
              }),
              (0, ir.jsx)("feBlend", {
                mode: "normal",
                in2: "BackgroundImageFix",
                result: "effect1_dropShadow_110732_256663",
              }),
              (0, ir.jsx)("feBlend", {
                mode: "normal",
                in: "SourceGraphic",
                in2: "effect1_dropShadow_110732_256663",
                result: "shape",
              }),
            ],
          }),
        }),
      ],
    }),
  k_ = "Header_1ce47eda",
  S_ = "Header_base__ttcDisabled_bc60795e",
  P_ = "Header_title_ae11a84e",
  E_ = "Header_playlist_2dc961b7",
  M_ = "Header_toggles_ecb415bd",
  L_ = "Header_toggle_a0b149a9",
  A_ = "Header_text_aace6b88",
  T_ = "Header_icon_dbebe5f6",
  D_ = "Header_editPlaylist_86a9c19a",
  B_ = "Header_divider_696b4d0d",
  O_ = Bt.resolve("strings"),
  V_ = $s(function (e) {
    const t = Zr()?.model.computed.ttcEnabled();
    return (0, ir.jsxs)("div", {
      className: qt(k_, !t && S_, e.className),
      children: [(0, ir.jsx)(R_, {}), (0, ir.jsx)(H_, {})],
    });
  }),
  R_ = $s(function () {
    const e = Zr(),
      t = e?.model.computed.ttcEnabled(),
      a = e?.model.computed.crewEnabled(),
      s = Boolean(t && a),
      n = Xn()?.model.currentId(),
      r = sa(
        { letterLimit: s ? 6 : 18 },
        {
          medium: { letterLimit: s ? 18 : 28 },
          large: { letterLimit: s ? 28 : 33 },
          extraLarge: { letterLimit: 33 },
        },
      );
    return (0, ir.jsxs)("div", {
      className: P_,
      children: [
        (0, ir.jsx)(j_, {}),
        (0, ir.jsxs)(Et, {
          children: [
            (0, ir.jsx)(Up, {}),
            (0, ir.jsxs)(qm, {
              className: B_,
              children: [
                (0, ir.jsx)(Yp, {
                  alertSize: "lg",
                  className: E_,
                  fallback: (0, ir.jsx)(yt, { className: E_, path: "pages.titles.allVehicles" }),
                  limit: r.letterLimit,
                }),
                void 0 !== n && (0, ir.jsx)(ip, { id: n, className: D_ }),
              ],
            }),
          ],
        }),
      ],
    });
  }),
  H_ = $s(function (e) {
    const t = Zr(),
      a = t?.model.computed.noSelectedVehicle();
    return t && a
      ? (0, ir.jsxs)("div", {
          className: qt(M_, e.className),
          children: [
            (0, ir.jsxs)(Xt, {
              activated: t.model.crewEnabled.get(),
              onClick: t.controls.crew.toggle,
              className: L_,
              children: [
                (0, ir.jsx)(N_, { className: T_ }),
                (0, ir.jsx)("div", {
                  className: A_,
                  children: O_.readOrEmpty("hangar.myVehicles.buttons.crewToggle"),
                }),
              ],
            }),
            (0, ir.jsxs)(Xt, {
              activated: t.model.ttcEnabled.get(),
              onClick: t.controls.ttc.toggle,
              className: L_,
              children: [
                (0, ir.jsx)(I_, { className: T_ }),
                (0, ir.jsx)("div", {
                  className: A_,
                  children: O_.readOrEmpty("hangar.myVehicles.buttons.ttcToggle"),
                }),
              ],
            }),
          ],
        })
      : null;
  }),
  $_ = {
    "media-wrapper": "AllVehicles_media-wrapper_70836ce4",
    root: "AllVehicles_root_70836ce4",
    wrapper: "AllVehicles_wrapper_d9831b4b",
    wrapper__ttcDisabled: "AllVehicles_wrapper__ttcDisabled_327ffbc8",
    wrapper__crewDisabled: "AllVehicles_wrapper__crewDisabled_63a7cdd3",
    wrapperContent__ttc: "AllVehicles_wrapperContent__ttc_9f932689",
    wrapperInfo: "AllVehicles_wrapperInfo_48fd24eb",
    wrapperInfo__ttcDisabled: "AllVehicles_wrapperInfo__ttcDisabled_a2e10443",
    listWrapper: "AllVehicles_listWrapper_66f85e8f",
    listWrapper__empty: "AllVehicles_listWrapper__empty_ffb3f00b",
    emptyMessage: "AllVehicles_emptyMessage_93b119d2",
    crewWrapper: "AllVehicles_crewWrapper_f8ab4f75",
    content: "AllVehicles_content_41b0c11",
    crewColumn: "AllVehicles_crewColumn_fdea5dc6",
    crewWidget: "AllVehicles_crewWidget_2dd93f19",
  },
  z_ = { paths: ["/:hangar/"], exact: !1 },
  F_ = X(Fr, { rootId: Bt.resolve("aliases").read((e) => e.hangar.shared.Settings("resId")) }),
  W_ = $s(function () {
    return (
      (function (e) {
        const t = Os(),
          a = kt(),
          s = ve(t.location, e?.match ?? z_),
          n = null !== s;
        function r() {
          const e = s?.params.hangar;
          e
            ? t.push(`/${e}/{root}`)
            : console.warn(`Can't detect route on ${t.location} for ${JSON.stringify(t.location)}`);
        }
        (ft(n ? l.SPACE : l.NONE, (t) => {
          if (
            (a.play("hot-key", { target: "hangar:all_vehicles:all_vehicles", original: t }),
            e?.onKey)
          )
            return e.onKey("space", s);
          r();
        }),
          ee(n ? l.ESCAPE : l.NONE, () => {
            if (e?.onKey) return e.onKey("esc", s);
            r();
          }));
      })(),
      (0, ir.jsx)(F_, {
        initial: { selectedVehicle: tr().model.selectedVehicle },
        children: (0, ir.jsx)(G_, {
          children: (0, ir.jsxs)(Z_, {
            children: [
              (0, ir.jsx)(V_, {}),
              (0, ir.jsx)(U_, {}),
              (0, ir.jsx)(tu, { className: $_.emptyMessage }),
            ],
          }),
        }),
      })
    );
  }),
  q_ = $s(function (e) {
    return Zr()?.model.computed.crewEnabled()
      ? (0, ir.jsx)("div", {
          className: qt($_.crewColumn, e.className),
          children: (0, ir.jsx)(zm, { className: $_.crewWidget }),
        })
      : null;
  }),
  Z_ = function (e) {
    return (0, ir.jsxs)("div", {
      className: qt($_.crewWrapper, e.className),
      children: [
        (0, ir.jsx)(q_, {}),
        (0, ir.jsx)("div", { className: $_.content, children: e.children }),
      ],
    });
  },
  G_ = $s(function (e) {
    const t = Zr(),
      a = t?.model.computed.crewEnabled(),
      s = t?.model.computed.ttcEnabled();
    return (0, ir.jsx)(Hl, {
      classNames: {
        base: qt($_.wrapper, !a && $_.wrapper__crewDisabled, !s && $_.wrapper__ttcDisabled),
        info: qt($_.wrapperInfo, !s && $_.wrapperInfo__ttcDisabled),
        content: qt($_.wrapperContent, s && $_.wrapperContent__ttc),
      },
      children: e.children,
    });
  }),
  U_ = $s(function (e) {
    const t = tr().model.selectedVehicle(),
      a = Zr(),
      s = (0, wn.useContext)(Vl),
      n = (() => {
        const e = a?.model.computed.crewEnabled();
        return e && s.ttcEnabled ? 0 : e || s.ttcEnabled ? 1 : 2;
      })();
    return (0, ir.jsx)("div", {
      className: qt($_.listWrapper, !t && $_.listWrapper__empty, e.className),
      children: (0, ir.jsx)(ie, { children: (0, ir.jsx)(Xd, { extraColumns: n }) }),
    });
  });
var K_ = t(Qt(), 1),
  X_ = "emptySlot",
  Y_ = "left",
  J_ = "right",
  Q_ = "both",
  eh = "none",
  th = 189,
  ah = 245,
  sh = {
    default: { single: th, double: th },
    breakpoints: {
      medium: { single: 224 },
      large: { single: ah, double: ah },
      extraLarge: { single: 302 },
    },
  },
  nh = {
    "media-wrapper": "ActiveSlots_media-wrapper_54b124fa",
    root: "ActiveSlots_root_54b124fa",
    empty: "ActiveSlots_empty_9aab1ce1",
    doubleSlots: "ActiveSlots_doubleSlots_2ce42013",
    slot__double: "ActiveSlots_slot__double_e321ab18",
  };
function rh({ width: e, className: t }) {
  return (0, ir.jsx)("div", {
    className: nh.empty,
    children: (0, ir.jsx)(lc, {
      className: t,
      style: { width: `${e}px` },
      children: (0, ir.jsx)("div", { className: nh.vehicleSlot }),
    }),
  });
}
function ih({ slotId: e, width: t, currentVehicleId: a, double: s, className: n }) {
  const r = zr(Number(e));
  return void 0 === e
    ? null
    : Wl(e)
      ? (0, ir.jsx)(xc, { className: qt(Vd, n), type: e, width: t, doubleRow: s })
      : "emptySlot" === e
        ? (0, ir.jsx)(rh, { className: qt(Vd, n), width: t })
        : (0, ir.jsx)($d, {
            ...r,
            vehicleId: e,
            selected: e === a,
            doubleRow: s,
            className: qt(Vd, n),
            style: { width: t },
          });
}
function oh({ chunkedSlots: e, classNames: t, ...a }) {
  return void 0 === e
    ? null
    : (0, ir.jsx)("div", {
        className: nh.doubleSlots,
        children: e.map((e, s) =>
          (0, ir.jsx)(ih, { ...a, slotId: e, className: qt(nh.slot__double, t?.slot) }, s),
        ),
      });
}
var lh = {
  "media-wrapper": "ArrowButton_media-wrapper_5327085d",
  root: "ArrowButton_root_5327085d",
  button: "ArrowButton_button_7654af94",
  icon: "ArrowButton_icon_35e5294f",
  button__left: "ArrowButton_button__left_5327085d",
  background: "ArrowButton_background_5327085d",
  border: "ArrowButton_border_5327085d",
  overlay: "ArrowButton_overlay_c36cbc33",
  content: "ArrowButton_content_4666fd05",
  button__right: "ArrowButton_button__right_5327085d",
};
function ch({ direction: e, className: t, ...a }) {
  return (0, ir.jsx)(n, {
    ...a,
    classNames: {
      base: qt(lh.button, lh[`button__${e}`], t),
      background: lh.background,
      border: lh.border,
      overlay: lh.overlay,
      content: lh.content,
    },
    theme: n.themes.secondary,
    size: n.sizes.small,
    autoAlignContent: !1,
    soundTarget: "carousel:arrow_button",
    children: (0, ir.jsx)(mt, { path: "hangar.carousel.buttonArrow", className: lh.icon }),
  });
}
ch.direction = { right: "right", left: "left" };
var dh = {
  "media-wrapper": "CarouselNavButtons_media-wrapper_3f67251c",
  root: "CarouselNavButtons_root_3f67251c",
  navButtonWrapper: "CarouselNavButtons_navButtonWrapper_a13c2a68",
  navButton: "CarouselNavButtons_navButton_adcc2e9b",
  navButton__left: "CarouselNavButtons_navButton__left_5f6dc3a0",
  navButton__right: "CarouselNavButtons_navButton__right_66b4f03f",
  navButton__hidden: "CarouselNavButtons_navButton__hidden_69011a0b",
  mask: "CarouselNavButtons_mask_17bb1a0e",
  mask__both: "CarouselNavButtons_mask__both_7294632e",
  mask__left: "CarouselNavButtons_mask__left_e8bc4c90",
  mask__right: "CarouselNavButtons_mask__right_6be519f7",
};
function uh(e) {
  return ({ button: t }) => {
    0 === t && e();
  };
}
function mh({ itemWidth: e, api: t, children: a }) {
  const s = (0, wn.useRef)(null),
    [n, r] = (0, wn.useState)(!1),
    { applyScroll: i, animationScroll: o, disabled: l } = t,
    [c, d] = Da(t),
    u = c || l,
    m = d || l;
  function p(t) {
    function a() {
      i(o.scrollPosition.get() + t * e);
    }
    n || (a(), (s.current = window.setInterval(a, 100)), r(!0));
  }
  function _() {
    (null !== s.current && (clearInterval(s.current), (s.current = null)), r(!1));
  }
  return (0, ir.jsxs)("div", {
    className: dh.navButtonWrapper,
    children: [
      (0, ir.jsx)(ch, {
        direction: ch.direction.left,
        onMouseDown: uh(() => p(-1)),
        onMouseUp: _,
        onMouseLeave: _,
        className: qt(dh.navButton, dh.navButton__left, u && dh.navButton__hidden),
      }),
      (0, ir.jsx)("div", {
        className: qt(
          dh.mask,
          dh[`mask__${((h = c), (g = d), h || g ? (h ? (g ? eh : J_) : Y_) : Q_)}`],
        ),
        children: a,
      }),
      (0, ir.jsx)(ch, {
        direction: ch.direction.right,
        onMouseDown: uh(() => p(1)),
        onMouseUp: _,
        onMouseLeave: _,
        className: qt(dh.navButton, dh.navButton__right, m && dh.navButton__hidden),
      }),
    ],
  });
  var h, g;
}
var ph = {
    "media-wrapper": "CarouselScroll_media-wrapper_57c79593",
    root: "CarouselScroll_root_57c79593",
    base: "CarouselScroll_3690a837",
    areaContent: "CarouselScroll_areaContent_f5dd7772",
  },
  _h = "dragging",
  hh = "idle";
function gh({
  api: e,
  children: t,
  className: a,
  areaClassNames: s,
  staticContent: n,
  disabled: r,
  onDraggingState: o,
}) {
  const { animationScroll: l, applyScroll: c, setDisabled: d } = e,
    u = Ut(e, i.horizontal, void 0, { gapBeforeStart: 5 });
  return (
    (0, wn.useEffect)(() => {
      o?.(u.type === _h);
    }, [u.type, o]),
    (0, wn.useEffect)(() => {
      d(r);
    }, [r, d]),
    (0, wn.useEffect)(
      () =>
        _(() => {
          u.type === hh && l.scrollPosition.idle && c(l.scrollPosition.get());
        }),
      [l.scrollPosition, u, c],
    ),
    (0, ir.jsx)("div", {
      className: qt(ph.base, a),
      children: (0, ir.jsxs)(is, {
        className: s?.base,
        classNames: {
          wrapper: qt(ph.areaWrapper, s?.wrapper),
          content: qt(ph.areaContent, s?.content),
        },
        children: [t, n],
      }),
    })
  );
}
var fh = "CarouselSkeleton_1ac002e3",
  vh = "CarouselSkeleton_content_b18f8dd7",
  bh = "CarouselSkeleton_scroll_badf82c7";
function xh(e) {
  return (0, ir.jsx)("div", { ...e, className: qt(vh, e.className) });
}
function yh({
  api: e,
  widthElement: t,
  totalElements: a,
  disabled: s,
  onDraggingState: n,
  renderElement: r,
  classNames: i,
}) {
  return (0, ir.jsx)("div", {
    className: qt(fh, i?.base),
    children: (0, ir.jsx)(mh, {
      api: e,
      itemWidth: t,
      children: (0, ir.jsx)(Ia, {
        api: e,
        elementWidth: t - q(1),
        direction: "horizontal",
        totalElements: a,
        wrappers: { Content: xh },
        className: qt(bh, i?.scroll),
        renderScroll: (t) =>
          (0, ir.jsx)(gh, { ...t, api: e, disabled: s, onDraggingState: n, children: t.children }),
        renderElement: (e) => (r ? r(e) : (0, ir.jsx)(rh, { className: i?.element, width: t })),
      }),
    }),
  });
}
function Ch({ api: e, carouselRows: t }) {
  const a = (function (e) {
      const t = sa(sh.default, sh.breakpoints);
      return q(2 === e ? t.double : t.single);
    })(t),
    [s, n] = (0, wn.useState)({ carouselRows: 0, cardWidth: 0, visibleSlots: 0 });
  return (
    (0, wn.useLayoutEffect)(() => {
      function s() {
        const s = e.getWrapperSize();
        s &&
          n(
            2 !== t
              ? { visibleSlots: Math.ceil(s / a), cardWidth: a, carouselRows: t }
              : { visibleSlots: Math.ceil((s / a) * t), cardWidth: a, carouselRows: t },
          );
      }
      return (
        s(),
        new xe().add(e.events.on("resizeHandled", s)).add(e.events.on("recalculateContent", s))
          .dispose
      );
    }, [e, a, t]),
    s
  );
}
var jh = "Carousel_draggingOverlay_2ac699b0",
  wh = "Carousel_9b3e04da",
  Nh = "Carousel_base__visible_24d53d12",
  Ih = "Carousel_card_5449ec9a",
  kh = "Carousel_card__inactive_c59331d9",
  Sh = $s(function () {
    const e = rr(),
      [t, a] = (0, wn.useState)(!1),
      { api: s } = Qa(),
      n = tr(),
      r = jn().model.carouselRowCount.get(),
      i = n.model.prebattleModeActive(),
      o = n.model.telecomRentStatus.get(),
      c = n.model.current.ids(),
      d = n.model.current.list(),
      u = n.model.selectedVehicle()?.id,
      { currentIndex: m } = ql(c, u),
      p = Ha(u),
      _ = n.model.slots.recover.get(),
      { carouselRows: h, cardWidth: g, visibleSlots: f } = Ch({ api: s, carouselRows: r }),
      { activeSlotsAmount: v, activeSlotsIds: b } = (function (e, t, a, s) {
        return (0, wn.useMemo)(() => {
          if (!t) return { activeSlotsAmount: 0, activeSlotsIds: [] };
          const n = Fl(a, s),
            r = e.length + n.right.length + n.left.length,
            i = Math.max(0, t - r);
          return {
            activeSlotsAmount: r,
            activeSlotsIds: [...n.left, ...e, ...n.right, ...Array(i).fill(X_)],
          };
        }, [a, e, t, s]);
      })(c, f, _, o),
      x = (function (e) {
        return (0, wn.useMemo)(() => {
          const t = [];
          for (let a = 0; a < e.length; a += 2) t.push(e.slice(a, a + 2));
          return (1 === t.at(-1)?.length && t.at(-1)?.push(X_), t);
        }, [e]);
      })(b);
    ((0, wn.useEffect)(() => {
      const e = Ja(500, !0, () =>
        lt.contextMenu.hide(
          0,
          Bt.resolve("aliases").read((e) => e.common.contextMenu.Backport("resId")),
        ),
      );
      return (
        s.events.on("change", e),
        () => {
          (e.cancel(), s.events.off("change", e));
        }
      );
    }, [s]),
      Zl(s, m, g, h, c.length, f > v),
      (function (e, t, a, s, n) {
        const r = 2 === s;
        function i(s) {
          a(-1 !== e ? t[e + s].inventoryId : t[0].inventoryId);
        }
        const o = [
          {
            key: l.ARROW_DOWN,
            blockKey: !r || e % s === s - 1 || e === t.length - 1,
            action: () => i(1),
          },
          { key: l.ARROW_UP, blockKey: !r || e % s === 0, action: () => i(-1) },
          { key: l.ARROW_LEFT, blockKey: r ? e < s : 0 === e, action: () => i(-s) },
          {
            key: l.ARROW_RIGHT,
            blockKey: r ? e > t.length - (s + 1) : e === t.length - 1,
            action: () => i(s),
          },
          { key: l.HOME, blockKey: 0 === t.length, action: () => a(t[0].inventoryId) },
          { key: l.END, blockKey: 0 === t.length, action: () => a(t[t.length - 1].inventoryId) },
        ];
        for (const { key: c, blockKey: d, action: u } of o) {
          const e = n || d ? l.NONE : c;
          ee(e, u);
        }
      })(m, d, n.controls.select, h, 0 === c.length || i));
    const y = (function (e, t) {
      const [a, s] = (0, wn.useState)(0 === t),
        n = ba();
      return (
        (0, wn.useEffect)(() => {
          if (a || 0 === t) return s(!0);
          function r() {
            (s(!0), i.dispose(), n.clear());
          }
          n.run(r);
          const i = new xe()
            .add(n.clear)
            .add(e.events.on("resizeHandled", () => n.run(r)))
            .add(e.events.on("recalculateContent", () => n.run(r)));
          return i.dispose;
        }, [e, t, a, n]),
        a
      );
    })(s, c.length);
    return (
      (0, wn.useEffect)(() => {
        e && e.model.computeds.enabled() && u !== p && e.controls.reset();
      }, [u, p, e]),
      (0, ir.jsxs)(ir.Fragment, {
        children: [
          (0, ir.jsx)(yh, {
            api: s,
            widthElement: g,
            totalElements: 2 === h ? x.length : b.length,
            disabled: f > v,
            onDraggingState: a,
            classNames: { base: qt(wh, y && Nh), element: qt(Ih, t && kh) },
            renderElement: (e) => {
              const a = qt(Ih, t && kh);
              return 2 === h
                ? (0, ir.jsx)(k, {
                    failure: () => (0, ir.jsx)(rh, { className: a, width: g }),
                    children: (0, ir.jsx)(
                      oh,
                      {
                        chunkedSlots: x[e],
                        currentVehicleId: u,
                        width: g,
                        classNames: { slot: a },
                        double: !0,
                      },
                      e,
                    ),
                  })
                : (0, ir.jsx)(k, {
                    failure: () => (0, ir.jsx)(rh, { className: a, width: g }),
                    children: (0, ir.jsx)(
                      ih,
                      { slotId: b[e], currentVehicleId: u, width: g, className: a, double: !1 },
                      b[e] ?? e,
                    ),
                  });
            },
          }),
          e &&
            e.model.computeds.enabled() &&
            (0, ir.jsx)($r, { freeSpaceRem: 0, tipSize: "32rem" }),
          K_.createPortal(t && (0, ir.jsx)("div", { className: jh }), document.body),
        ],
      })
    );
  }),
  Ph = (0, wn.createContext)(void 0);
function Eh() {
  const e = (0, wn.useContext)(Ph);
  return (
    Ds(void 0 !== e, "To use hook useEditPlaylist() please add EditPlaylistProvider Provider"),
    e
  );
}
var Mh = ts(function ({ id: e, playlistState: t = qn, vehicleIds: a = [], children: s }) {
  const n = Un(),
    [r, i] = (0, wn.useState)(t === qn),
    o = Rn(n.model.byId(e)),
    l = (0, wn.useRef)(o);
  (0, wn.useEffect)(
    () =>
      ne(() => {
        r && !n.model.edit.dirty.get() && (l.current = o);
      }),
    [o, r, n.model, e],
  );
  const c = (0, wn.useMemo)(() => {
    if (r)
      return {
        id: e,
        playlistState: t,
        playlist: () => Rn(n.model.byId(e)),
        playlistUnsafe: () => n.model.byIdUnsafe(e),
        fullPlaylist: () => n.model.byIdFull(e),
        insert: (t, a) => {
          const r = n.model.byIdUnsafe(e);
          let i = a;
          if (void 0 !== i) {
            const e = r.list.indexOf(t);
            -1 !== e && e < i && (i -= 1);
          }
          s({
            ...r,
            list: At(
              r.list.filter((e) => e !== t),
              t,
              i,
            ),
          });
        },
        remove: (t) => {
          const a = n.model.byIdUnsafe(e);
          s({ ...a, list: a.list.filter((e) => e !== t) });
        },
        updateTitle: (t) => {
          s({
            ...n.model.byIdUnsafe(e),
            title: (t =
              0 === (t = t.trim()).length ? Dn(n.model.titles(), "playlists.unnamedTemplate") : t),
          });
        },
      };
    function a(e) {
      const t = !(
        l.current && ((a = l.current), (s = e), a.title === s.title && E.shallow(a.list, s.list))
      );
      var a, s;
      n.controls.edit.setDirty(t);
    }
    function s(t) {
      const s = { ...t, modifiedAt: Date.now() };
      (n.controls.edit.sendModify(e, s), a(s));
    }
  }, [r, e, n, t]);
  return (
    (0, wn.useEffect)(() => {
      t !== qn && o && i(!0);
    }, [e, t, o]),
    c ? (0, ir.jsx)(Ph.Provider, { value: c, children: s }) : null
  );
});
function Lh(e) {
  return (0, ir.jsx)("svg", {
    viewBox: "0 0 24 24",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    ...e,
    children: (0, ir.jsx)("path", {
      opacity: 0.9,
      fillRule: "evenodd",
      clipRule: "evenodd",
      d: "M12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22ZM14 6C14 5.44772 13.5523 5 13 5H11C10.4477 5 10 5.44772 10 6V8C10 8.55228 10.4477 9 11 9H13C13.5523 9 14 8.55228 14 8V6ZM14 12C14 11.4477 13.5523 11 13 11H11C10.4477 11 10 11.4477 10 12V18C10 18.5523 10.4477 19 11 19H13C13.5523 19 14 18.5523 14 18V12Z",
      fill: "#EEEDE9",
      fillOpacity: 0.9,
    }),
  });
}
var Ah = "PreviewCard_6db624e2",
  Th = "PreviewCard_lacksOverlay_351c6284",
  Dh = "PreviewCard_border_b785c03e",
  Bh = "PreviewCard_unknownOverlay_1039cb2e",
  Oh = "PreviewCard_unknownVehicle_90371983",
  Vh = "PreviewCard_about_a93f2c02",
  Rh = "PreviewCard_base__lacks_90371983",
  Hh = "PreviewCard_content_48ec5d54",
  $h = "PreviewCard_info_b7433b0",
  zh = "PreviewCard_icon_8d50cd85",
  Fh = "PreviewCard_aboutText_920fe732",
  Wh = "PreviewCard_overlay_10333cbb",
  qh = "PreviewCard_remove_dcd51e1a",
  Zh = Bt.resolve("strings"),
  Gh = ts(function ({ vehicleId: e, scroll: t, children: a, ...s }) {
    const r = Un(),
      i = r.model.vehicles.get(e),
      o = Eh(),
      l = kt(),
      c = r.model.myVehicles.ids().has(e.toString()),
      d = r.model.isElite(e),
      u = Nt(24, 48);
    return (0, ir.jsxs)("div", {
      ...s,
      className: qt(Ah, !c && Rh, s.className),
      onMouseEnter: function (e) {
        (l.play("mouse-enter", { target: "vehicle:playlists:edit:preview_card", original: e }),
          s.onMouseEnter?.(e));
      },
      "data-test-id": `playlistVehicle-${e}`,
      "data-item-id": e,
      children: [
        (0, ir.jsx)("div", { className: Dh }),
        i
          ? (0, ir.jsxs)("div", {
              className: Hh,
              children: [
                (0, ir.jsx)(md, { vehicle: i, doubleRow: !1, active: !0 }),
                (0, ir.jsx)(Uh, { vehicle: i, elite: d }),
              ],
            })
          : (0, ir.jsxs)("div", {
              className: Hh,
              children: [
                (0, ir.jsx)(vs, { size: "x380x304", className: Oh }),
                (0, ir.jsx)("div", {
                  className: Bh,
                  children: Zh.readOrEmpty("playlists.card.unknown"),
                }),
              ],
            }),
        (0, ir.jsx)("div", { className: Th }),
        (0, ir.jsxs)("div", {
          className: Wh,
          children: [
            (0, ir.jsx)(Kt, {
              silent: !0,
              "data-test-id": "removePlaylistVehicle",
              className: qh,
              soundTarget: "vehicle:playlists:edit:preview_card:close_button",
              onClick: (t) => {
                (l.play("click", { target: "Button", original: t }),
                  o.remove(e),
                  setTimeout(() => Ts(), 100));
              },
              children: (0, ir.jsx)(Gm, { value: "card_close" }),
            }),
            !c &&
              i &&
              (0, ir.jsxs)(n, {
                size: "small",
                theme: "secondary",
                className: Vh,
                disabled: !i.comparable,
                onClick: () => r.controls.goToAboutVehicle(e),
                children: [
                  (0, ir.jsx)(Lh, { className: zh, width: u, height: u }),
                  (0, ir.jsx)("span", {
                    className: Fh,
                    children: Zh.readOrEmpty("playlists.card.about_vehicle"),
                  }),
                ],
              }),
          ],
        }),
      ],
    });
  });
function Uh({ vehicle: e, elite: t }) {
  return (0, ir.jsxs)(g, {
    className: $h,
    children: [
      (0, ir.jsx)(Pd, { elite: t, vehicle: e }),
      (0, ir.jsx)(kd, { premium: e.premium, children: e.shortName }),
    ],
  });
}
var Kh = {
  "media-wrapper": "DraggingItem_media-wrapper_a1989865",
  root: "DraggingItem_root_a1989865",
  removeOverlay: "DraggingItem_removeOverlay_d9627e2e",
  base: "DraggingItem_7e49a15e",
  removeOverlay__show: "DraggingItem_removeOverlay__show_7befe31f",
};
var Xh = ts(function () {
    const e = (0, wn.useRef)(null),
      t = a();
    Ve(() => {
      const a = Pa.primitive(() =>
          t.state.virtualItem
            ? ((function (e) {
                const t = e.state.dropAreas.find(
                  (e) => "grid" === e.getAttribute("data-drop-area"),
                );
                if (!t) return void console.error("Grid area not found");
                const a = t.querySelector(".js-draggable-item");
                return a instanceof HTMLElement ? a.getBoundingClientRect() : void 0;
              })(t) ?? { width: q(256), height: q(158) })
            : void 0,
        ),
        s = Ra.box(void 0, { deep: !1 }),
        n = $(s.set.bind(s));
      return new xe()
        .add(
          ne(() => {
            const t = a(),
              n = s.get();
            if (!t || !n) return;
            const r = e.current;
            if (!r) return;
            const { width: i, height: o } = t;
            ((r.style.transform = `translate(${n.clientX - i / 2}px, ${n.clientY - o / 2}px)`),
              (r.style.width = `${i}px`),
              (r.style.height = `${o}px`),
              (r.style.display = "block"));
          }),
        )
        .add(
          Xa.move(([t]) => {
            e.current && n(t);
          }),
        )
        .add(
          Xa.up(([a, s]) => {
            if (e.current && "outside" === s) {
              const e = t.state;
              (t.emitter.trigger("onDrop", a, e.dragArea, t.item, e), t.reset(), n(void 0));
            }
          }),
        ).dispose;
    });
    const s = t.state;
    if (null === s.virtualItem) return null;
    const n = s.virtualItem.getAttribute("data-drop-area"),
      r = c(s.virtualItem.getAttribute("data-drop-item"));
    if (void 0 !== r)
      return (0, ir.jsxs)("div", {
        className: Kh.base,
        ref: e,
        style: { width: 0, height: 0, display: "none" },
        children: [
          (0, ir.jsx)(Gh, { vehicleId: r, className: Kh.item }),
          (0, ir.jsx)(Yh, { dnd: t }),
        ],
      });
    console.warn(`An item with the id ${r} is not found in the container ${n}`);
  }),
  Yh = ts(function (e) {
    return (0, ir.jsx)("div", {
      className: qt(Kh.removeOverlay, !e.dnd.state.overArea && Kh.removeOverlay__show),
      children: (0, ir.jsx)(Gm, { value: "close_48" }),
    });
  }),
  Jh = "Filter_18c313bf",
  Qh = "Filter_search_2ab99031",
  eg = "Filter_searchField_696a1acc",
  tg = "Filter_searchPlaceHolder_1ffe980c",
  ag = "Filter_trigger_7e59b07e",
  sg = "Filter_popover_1f6b0cd2",
  ng = "Filter_header_36310677",
  rg = "Filter_body_b75e3f7b",
  ig = "Filter_scroll_aff9469e",
  og = ts(function () {
    const e = Bt.resolve("strings"),
      t = Qp(),
      a = t.search.get();
    return (0, ir.jsx)(es.Provider, {
      value: a,
      children: (0, ir.jsxs)(es.Decoration, {
        className: Qh,
        children: [
          (0, ir.jsx)(es.Icon, { icon: es.icons.search }),
          (0, ir.jsx)(es.Field, {
            "data-test-id": "playlistSearchVehicles",
            className: eg,
            classNames: { placeholder: tg },
            onChange: (e) => t.search.set(e.currentTarget.value),
            children: e.readOrEmpty("tank_carousel_filter.popover.label.searchNameVehicle"),
          }),
          (0, ir.jsx)(es.ClearButton, { "data-test-id": "playlistClearSearchButton" }),
        ],
      }),
    });
  }),
  lg = ts(function () {
    const e = Bt.resolve("strings"),
      t = Un(),
      a = t.model.myVehicles.amount(),
      s = t.model.filteredAmount(),
      n = Cs({
        header: e.readOrEmpty("tank_carousel_filter.tooltip.params.header"),
        body: e.readOrEmpty("tank_carousel_filter.tooltip.params.body"),
      });
    return (0, ir.jsx)(Et.Trigger, {
      children: (e) =>
        (0, ir.jsx)("div", {
          ...n,
          className: ag,
          children: (0, ir.jsx)(f_, { ...e, current: s, total: a }),
        }),
    });
  }),
  cg = ts(function () {
    const e = Un().model.nationsOrder.get();
    return (0, ir.jsxs)(Et.Body, {
      className: rg,
      children: [
        (0, ir.jsx)(Et.Divider, {}),
        (0, ir.jsx)(p_, { scrollClassNames: { content: ig }, orderedNations: e }),
      ],
    });
  }),
  dg = ts(function () {
    const e = Un();
    return (0, ir.jsx)(m_, {
      className: ng,
      current: e.model.filteredAmount(),
      total: e.model.myVehicles.amount(),
    });
  }),
  ug = ts(function () {
    return (0, ir.jsxs)("div", {
      className: Jh,
      children: [
        (0, ir.jsx)(og, {}),
        (0, ir.jsx)(lg, {}),
        (0, ir.jsx)(Et.Portal, {
          position: "right",
          children: (0, ir.jsx)(Ps, {
            children: (0, ir.jsxs)(Et.Display, {
              className: sg,
              children: [
                (0, ir.jsx)(Et.Tip, {}),
                (0, ir.jsx)(Et.Close, {}),
                (0, ir.jsx)(dg, {}),
                (0, ir.jsx)(cg, {}),
              ],
            }),
          }),
        }),
      ],
    });
  }),
  mg = "Footer_66922b8b",
  pg = "Footer_base__manual_fa053ebe",
  _g = "Footer_button_5b899796",
  hg = { default: { size: n.sizes.extraSmall }, breakpoints: { medium: { size: n.sizes.small } } },
  gg = ts(function (e) {
    const t = Bt.resolve("strings"),
      a = sa(hg.default, hg.breakpoints),
      s = Un();
    return (0, ir.jsxs)("div", {
      className: qt(mg, pg, e.className),
      children: [
        (0, ir.jsx)(n, {
          "data-test-id": "savePlaylist",
          className: _g,
          autoAlignContent: !1,
          theme: n.themes.primary,
          size: a.size,
          disabled: !1 === s.model.edit.dirty.get(),
          onClick: e.onSave,
          soundTarget: "vehicle:playlists:edit:footer:save_button",
          children: t.readOrEmpty("playlists.editScreen.button.save"),
        }),
        (0, ir.jsx)(n, {
          "data-test-id": "exitPlaylist",
          className: _g,
          autoAlignContent: !1,
          theme: n.themes.secondary,
          size: a.size,
          onClick: e.onCancel,
          soundTarget: "vehicle:playlists:edit:footer:cancel_button",
          children: t.readOrEmpty("playlists.editScreen.button.exit"),
        }),
      ],
    });
  }),
  fg = { height: 110, rows: 4 },
  vg = {
    medium: { height: 136, rows: 5 },
    large: { height: 149, rows: 6 },
    extraLarge: { height: 187, rows: 7 },
  };
function bg() {
  const e = a(),
    [t, s] = (0, wn.useState)(void 0);
  return (
    (0, wn.useEffect)(() => {
      if (t)
        return new xe()
          .add(
            Me(window, "mousemove", (a) => {
              t &&
                (function (e, t) {
                  const a = t.clientX - e.clientX,
                    s = t.clientY - e.clientY;
                  return a * a + s * s;
                })(a, t) > 50 &&
                (e.start(t), s(void 0));
            }),
          )
          .add(Me(window, "mouseup", () => s(void 0))).dispose;
    }, [e, t]),
    {
      onClick: Pt((e) => {
        e.button === Xe.left && s({ ...e });
      }),
    }
  );
}
var xg = {
    "media-wrapper": "Grid_media-wrapper_bd62f59d",
    root: "Grid_root_bd62f59d",
    base: "Grid_9cc26e53",
    content: "Grid_content_2ec4d804",
    scrollWrapper: "Grid_scrollWrapper_25b8ce41",
    scroll__top: "Grid_scroll__top_bd62f59d",
    scroll__bottom: "Grid_scroll__bottom_bd62f59d",
    scroll__both: "Grid_scroll__both_bd62f59d",
    scrollContent: "Grid_scrollContent_3c749edd",
    draggableItem: "Grid_draggableItem_eed1b4d2",
    card: "Grid_card_5124f883",
    dndSeparator: "Grid_dndSeparator_4e3295f",
    stateInfo: "Grid_stateInfo_df3fdb33",
    title: "Grid_title_be284df3",
    description: "Grid_description_750b612a",
    area__begin: "Grid_area__begin_c6c72ca9",
    area__end: "Grid_area__end_89c93232",
  },
  yg = ts(function ({ id: e, children: t, disabled: s, ...n }) {
    const r = a(),
      i = bg(),
      o = r.item?.getAttribute("data-drop-item");
    return (0, ir.jsx)("div", {
      ...n,
      "data-drop-item": e,
      className: qt(xg.draggableItem, o === e && xg.draggableItem__dragging, "js-draggable-item"),
      onMouseDown: (e) => {
        s || i.onClick(e);
      },
      children: t,
    });
  }),
  Cg = Bt.resolve("strings"),
  jg = [25, 25],
  wg = ts(function (e) {
    const t = Un().model.byIdFull(e.id);
    return (
      Ds(
        void 0 !== t,
        `Grid expected to get vehicles from playlist ${e.id}, but playlist is not defined`,
      ),
      (0, ir.jsx)(ie, {
        children:
          0 === t.list.length
            ? (0, ir.jsxs)(Ig, {
                className: xg.stateInfo,
                children: [
                  (0, ir.jsx)("div", {
                    className: xg.title,
                    children: Cg.readOrEmpty("playlists.editScreen.create.title"),
                  }),
                  (0, ir.jsx)("div", {
                    className: xg.description,
                    children: Cg.readOrEmpty("playlists.editScreen.create.body"),
                  }),
                ],
              })
            : (0, ir.jsx)(Ng, { playlist: t }),
      })
    );
  }),
  Ng = ts(function (e) {
    const { api: t } = jt(),
      a = sa(fg, vg),
      [s, n] = Da(t, jg);
    return (0, ir.jsx)(Ia, {
      api: t,
      elementHeight: a.height,
      itemsPerRow: a.rows,
      direction: "vertical",
      totalElements: e.playlist.list.length,
      wrappers: { Content: Ig },
      renderScroll: (e) =>
        (0, ir.jsx)("div", {
          style: { "--card-height": `${a.height}rem` },
          "data-name": "grid-edit-playlist",
          className: xg.base,
          children: (0, ir.jsx)(vt, {
            ...e,
            areaClassName: qt(xg.area, !s && xg.area__begin, !n && xg.area__end),
            scrollClassNames: { wrapper: xg.scrollWrapper, content: xg.scrollContent },
            children: e.children,
          }),
        }),
      renderElement: (t) => {
        const a = e.playlist.list[t];
        return (0, ir.jsx)(yg, {
          id: a.toString(),
          "data-drop-area": "grid",
          children: (0, ir.jsx)(Gh, { className: xg.card, vehicleId: a }, a),
        });
      },
    });
  }),
  Ig = ts(function (e) {
    const t = a(),
      s = (0, wn.useRef)(null),
      n = (0, wn.useRef)(null),
      [r, i] = (0, wn.useState)(!1),
      o = Eh(),
      { id: l, playlist: d } = o,
      u = Un();
    return (
      (0, wn.useEffect)(() => {
        let e;
        const a = n.current;
        if (!a) return void console.error("Separator ref is not filled");
        const r = s.current;
        if (!r) return void console.error("Base ref is not filled");
        const l = () => {
            (i(!1), (e = void 0), (a.style.display = "none"));
          },
          u = (e, t, s) => {
            ((a.style.transform = `translate(${e}px,${t}px)`),
              (a.style.height = `${s}px`),
              (a.style.display = "block"));
          };
        return new xe()
          .add(
            t.emitter.on("onDrop", (e, t, a) => {
              l();
              const s = c(a?.getAttribute("data-drop-item"));
              if (void 0 === s) return;
              const n = document.elementFromPoint(e.clientX, e.clientY);
              if (!t || !n || (!r.contains(n) && n !== r)) return void o.remove(s);
              const i = c(n.getAttribute("data-item-id"));
              o.insert(s, void 0 !== i ? d().list.indexOf(i) : void 0);
            }),
          )
          .add(
            t.emitter.on("onMove", (t) => {
              const a = document.elementFromPoint(t.clientX, t.clientY);
              if (a === e || !(a instanceof HTMLDivElement)) return;
              const s = r === a || r.contains(a);
              i(s);
              const n = r.getBoundingClientRect();
              if (a.getAttribute("data-item-id")) {
                const t = a.getBoundingClientRect();
                return (u(t.x - n.x, t.y - n.y, t.height), void (e = a));
              }
              if (s) {
                const t = d()?.list.at(-1),
                  s = void 0 === t ? null : r.querySelector(`[data-item-id="${t}"]`);
                if (s) {
                  const t = s.getBoundingClientRect();
                  return (u(t.right - n.x, t.y - n.y, t.height), void (e = a));
                }
              }
              l();
            }),
          ).dispose;
      }, [o, t.emitter, l, d, u.controls]),
      (0, ir.jsxs)(De.DropArea, {
        ...e,
        ref: s,
        "data-drop-area": "grid",
        className: qt(xg.content, r && xg.content__dragging, e.className),
        children: [e.children, (0, ir.jsx)("div", { className: xg.dndSeparator, ref: n })],
      })
    );
  }),
  kg = "Background_476ee51e",
  Sg = "Background_flag_bc133c8d",
  Pg = "Background_vehicle_7973c233",
  Eg = "Background_favorite_e48910a";
function Mg({ vehicle: e }) {
  const t = Bt.resolve("images"),
    a = `vehicle.x190x152.${Un().model.vehicleImage(e.vehicleId)}`;
  return (0, ir.jsxs)("div", {
    className: qt(kg),
    children: [
      (0, ir.jsx)("div", {
        className: Sg,
        style: {
          backgroundImage: `url(${t.readOrEmpty(`hangar.carousel.cards.flags.x400x300.${ct(e.nationId)}`)})`,
        },
      }),
      (0, ir.jsx)("div", {
        className: Pg,
        style: {
          backgroundImage: `url(${t.readOrEmpty(t.has(a) ? a : "vehicle.x190x152.tank_empty")})`,
        },
      }),
      e.favorite && (0, ir.jsx)("div", { className: Eg }),
    ],
  });
}
var Lg = "VehicleInformation_b9ce6636",
  Ag = "VehicleInformation_base__selected_49aec79f",
  Tg = "VehicleInformation_vehicleInfo_3bdce6bd",
  Dg = "VehicleInformation_text_12254eae",
  Bg = "VehicleInformation_text__level_2431a30a",
  Og = "VehicleInformation_text__name_90468cf8",
  Vg = "VehicleInformation_text__premium_c5399345",
  Rg = ts(function ({ vehicle: e, selected: t }) {
    const a = Un().model.isElite(e.id),
      s = e.premium;
    return (0, ir.jsxs)("div", {
      className: qt(Lg, t && Ag),
      children: [
        (0, ir.jsx)(Mg, { vehicle: e }),
        (0, ir.jsxs)(g, {
          className: Tg,
          children: [
            (0, ir.jsx)(g.Level, { className: qt(Dg, Bg), value: e.level }),
            K(e.type) &&
              (0, ir.jsx)(g.Type, { type: e.type, premium: a, size: g.Type.sizes.x24x24 }),
            (0, ir.jsx)(g.Name, { className: qt(Dg, Og, s && Vg), children: e.shortName }),
          ],
        }),
      ],
    });
  }),
  Hg = "Card_border_aaf47988",
  $g = "Card_content_7f4f270",
  zg = "Card_actionIcon_538a4b93",
  Fg = "card_close",
  Wg = "card_add",
  qg = ls("Slot", "Card_a05790e2", {
    variants: {
      selected: { true: "Card_base__selected_f4c22d1c" },
      dragging: { true: "Card_base__dragging_f4c22d1c" },
      hover: { true: "Card_base__hover_f4c22d1c" },
      empty: { true: "Card_base__empty_9c9bc0d5" },
    },
  });
function Zg(e) {
  return (0, ir.jsx)(qg, {
    className: e.className,
    style: { height: e.height },
    empty: !0,
    children: (0, ir.jsx)("div", { className: Hg }),
  });
}
var Gg = ts(function ({
    vehicle: e,
    scroll: t,
    index: s,
    selected: n = !1,
    height: r,
    onClick: i,
    ...o
  }) {
    const l = kt(),
      [c, d] = (0, wn.useState)(!1),
      [u, m] = (0, wn.useState)(!1),
      p = a(),
      _ = e ? e.vehicleId : `emptyCard.${s}`,
      h = n ? Fg : c ? Wg : "",
      g = `${h}${u ? "_active" : c ? "_hover" : ""}`,
      f = Boolean(p.item) && p.item.getAttribute("data-drop-item") === _.toString();
    return (0, ir.jsxs)(qg, {
      ...o,
      "data-test-id": `selectVehicle-${_}`,
      selected: n,
      hover: c,
      style: { height: r },
      dragging: f,
      onMouseEnter: function (t) {
        e && (d(!0), l.play("mouse-enter", { target: "vehicle:playlists:card", original: t }));
      },
      onMouseLeave: function () {
        (d(!1), m(!1));
      },
      onMouseDown: function (e) {
        e.button === Xe.left && m(!0);
      },
      onMouseUp: function (t) {
        t.button === Xe.left &&
          (m(!1),
          e
            ? f ||
              (i?.(e.vehicleId),
              l.play(h === Fg ? "close" : "click", {
                target: "vehicle:playlists:card",
                original: t,
              }))
            : console.error("Unknown vehicle", e));
      },
      children: [
        (0, ir.jsx)("div", { className: Hg }),
        e &&
          (0, ir.jsxs)("div", {
            className: $g,
            children: [
              (0, ir.jsx)(Rg, { selected: n, vehicle: e }),
              "" !== h && (0, ir.jsx)(Gm, { className: zg, value: g }),
            ],
          }),
      ],
    });
  }),
  Ug = "List_4152ee6b",
  Kg = "List_draggableItem_b1a74246",
  Xg = "List_bar_97761f22",
  Yg = "List_base__scrollDisabled_5974b0a7",
  Jg = "List_area_b33ed98",
  Qg = "List_area__begin_daa99987",
  ef = "List_area__end_9baec685",
  tf = ts(function ({ id: e, children: t, disabled: s, soundTarget: n, ...r }) {
    const i = bg(),
      o = kt(),
      l = a(),
      c = Boolean(l.item) && l.item.getAttribute("data-drop-item") === e,
      d = Ha(c);
    return (
      (0, wn.useEffect)(() => {
        (c && !1 === d && o.play("drag", { target: n ?? "vehicle:playlists:edit:draggable_item" }),
          c ||
            !0 !== d ||
            o.play("drop", { target: n ?? "vehicle:playlists:edit:draggable_item" }));
      }, [n, o, c, d]),
      (0, ir.jsx)("div", {
        ...r,
        "data-drop-item": e,
        className: Kg,
        onMouseDown: (e) => {
          s || i.onClick(e);
        },
        children: t,
      })
    );
  });
var af = [25, 25],
  sf = ts(function (e) {
    const { api: t } = jt(),
      [a, s] = Da(t, af),
      n = Un(),
      r = n.model.byIdUnsafe(e.id),
      i = n.model.filtered(),
      o = sa({ height: 48 }, { large: { height: 64 } }),
      l = q(o.height),
      c = Eh();
    function d(e) {
      r.list.includes(e) ? c.remove(e) : c.insert(e);
    }
    !(function ({ currentIndex: e, cardSize: t, api: a }) {
      const s = ba();
      (0, wn.useLayoutEffect)(() => {
        const n = a.getWrapperSize(),
          r = a.animationScroll.scrollPosition.get();
        if (!n || void 0 === e) return;
        const i = r,
          o = r + n,
          l = t * e,
          c = l + t,
          d = l - (Math.floor(n / t) / 2) * t;
        (l > i && c < o) || s.run(() => a.applyScroll(d));
      }, []);
    })({ api: t, cardSize: l, currentIndex: n.model.firstAddedVehicleIndexByPlaylistId(e.id) });
    const [u, m] = (0, wn.useState)(0);
    return (
      (0, wn.useEffect)(() => {
        function a() {
          const a = e.baseRef.current;
          if (!a) return;
          const s = a.offsetHeight - l * i.length;
          s >= 0
            ? (t.setDisabled(!0),
              t.applyScroll(0, { immediate: !0 }),
              m(Math.ceil(s / l) + 1),
              a.classList.add(Yg))
            : (t.setDisabled(!1), m(0), a.classList.remove(Yg));
        }
        return (a(), t.events.on("recalculateContent", a));
      }, [t, l, e.baseRef, i.length]),
      (0, ir.jsx)(Ia, {
        api: t,
        elementHeight: l,
        direction: "vertical",
        totalElements: u + i.length,
        renderScroll: (e) =>
          (0, ir.jsx)(Ya, { ...e, className: qt(Jg, !a && Qg, !s && ef), children: e.children }),
        renderElement: (e) => {
          const a = i[e];
          if (!a) return (0, ir.jsx)(Zg, { height: l });
          const s = r.list.includes(a.vehicleId);
          return (0, ir.jsx)(
            tf,
            {
              disabled: s,
              id: a.id,
              "data-drop-area": a.id,
              children: (0, ir.jsx)(Gg, {
                height: l,
                onClick: d,
                index: e,
                selected: s,
                vehicle: a,
                scroll: t,
              }),
            },
            a.id,
          );
        },
      })
    );
  }),
  nf = (0, wn.memo)(function (e) {
    const t = (0, wn.useRef)(null);
    return (0, ir.jsx)("div", {
      className: Ug,
      ref: t,
      children: (0, ir.jsxs)(ie, {
        children: [
          (0, ir.jsx)(sf, { baseRef: t, id: e.id }),
          (0, ir.jsx)("div", { className: Xg, children: (0, ir.jsx)(_t, {}) }),
        ],
      }),
    });
  }),
  rf = "Name_decoration_82a70e4e",
  of = "Name_placeholder_36222a38";
function lf({ children: e }) {
  const t = kt(),
    { focus: a } = ha();
  return (0, ir.jsx)("div", {
    className: rf,
    onMouseEnter: function (e) {
      t.play("mouse-enter", { target: "vehicle:playlists:edit_name_input", original: e });
    },
    onClick: function (e) {
      (t.play("click", { target: "vehicle:playlists:edit_name_input", original: e }), a());
    },
    children: e,
  });
}
var cf = ts(function () {
    const e = Eh(),
      [t, a] = (0, wn.useState)(e.playlistUnsafe().title),
      s = Pt(() => e.updateTitle(t)),
      n = rs(s, [s], 400);
    return (0, ir.jsx)(es.Provider, {
      value: t,
      children: (0, ir.jsx)(lf, {
        children: (0, ir.jsx)(es.Field, {
          maxLength: 100,
          classNames: { placeholder: of },
          onChange: function (e) {
            (a(e.target.value), n());
          },
          "data-test-id": "playlistName",
          children: Bt.resolve("strings").readOrEmpty("playlists.editScreen.input.placeholder"),
        }),
      }),
    });
  }),
  df = "Edit_2f911444",
  uf = "Edit_side_32fb5102",
  mf = "Edit_base__manual_c860fbd9",
  pf = "Edit_topSide_a248754f",
  _f = "Edit_sideSeparator_8ffe56a3",
  hf = "Edit_main_9d89cd47",
  gf = "Edit_topMain_206241af",
  ff = "Edit_header_c18f180d",
  vf = "Edit_iconTrashCan_80d1a58c",
  bf = "Edit_grid_54c57624",
  xf = "Edit_footer_f4d6b753",
  yf = ts(function ({ className: e }) {
    const t = Un(),
      s = Eh(),
      i = s.id,
      o = s.playlist(),
      l = Bt.resolve("strings"),
      c = a();
    r(t.controls.filters.reset);
    const d = (0, wn.useMemo)(
      () => ({
        filters: t.model.filters,
        search: t.model.searchName,
        defaultFilters: t.model.defaultFilters,
        hasFilter: t.model.hasFilters,
        change: t.controls.filters.change,
        reset: t.controls.filters.reset,
      }),
      [t],
    );
    return o
      ? (0, ir.jsxs)(De.DragArea, {
          className: qt(df, mf, c.item && "dragging", e),
          children: [
            (0, ir.jsxs)("div", {
              className: uf,
              children: [
                (0, ir.jsx)("div", {
                  className: pf,
                  children: (0, ir.jsx)(Jp.Provider, {
                    value: d,
                    children: (0, ir.jsx)(Et, { children: (0, ir.jsx)(ug, {}) }),
                  }),
                }),
                (0, ir.jsx)("div", { className: _f }),
                (0, ir.jsx)(nf, { id: i }),
              ],
            }),
            (0, ir.jsxs)("div", {
              className: hf,
              children: [
                (0, ir.jsx)("div", {
                  className: gf,
                  children: (0, ir.jsxs)("div", {
                    className: ff,
                    children: [
                      (0, ir.jsx)(cf, {}),
                      (0, ir.jsxs)(n, {
                        "data-test-id": "deletePlaylist",
                        theme: "secondary",
                        onClick: () => t.controls.openDeleteConfirm(i, o.title),
                        size: "small",
                        children: [
                          (0, ir.jsx)(Gm, { className: vf, value: "trash_can" }),
                          l.readOrEmpty("playlists.list.remove"),
                        ],
                      }),
                    ],
                  }),
                }),
                (0, ir.jsx)("div", { className: bf, children: (0, ir.jsx)(wg, { id: i }) }),
                (0, ir.jsx)(gg, {
                  className: xf,
                  onSave: () => t.controls.save(i),
                  onCancel: () => t.controls.exit(i),
                }),
              ],
            }),
          ],
        })
      : (console.error(`Unknown ${i} as playlist`), null);
  }),
  Cf = ts(function ({ className: e, ...t }) {
    return (0, ir.jsx)(Mh, {
      ...t,
      children: (0, ir.jsxs)(De, {
        children: [
          (0, ir.jsx)(yf, { className: e }),
          (0, ir.jsx)(De.VirtualItem, { here: !0, children: (0, ir.jsx)(Xh, {}) }),
        ],
      }),
    });
  }),
  jf = "EditPlaylist_e665e2a0";
function wf() {
  const e = Os();
  ee(l.ESCAPE, () => {
    e.goBack();
  });
  const t = (0, wn.useMemo)(() => {
    try {
      return Dt(Zn, JSON.parse(e.params));
    } catch (t) {
      return void console.error(t);
    }
  }, [e.params]);
  return t
    ? (0, ir.jsx)(Cf, { className: jf, ...t })
    : (console.error("Expected params for Edit screen, but got", t), null);
}
var Nf = (function () {
    const e = "undefined" != typeof document && document.createElement("link").relList;
    return e && e.supports && e.supports("modulepreload") ? "modulepreload" : "preload";
  })(),
  If = {},
  kf = function (e, t, a) {
    let s = Promise.resolve();
    if (t && t.length > 0) {
      const e = document.getElementsByTagName("link"),
        r = document.querySelector("meta[property=csp-nonce]"),
        i = r?.nonce || r?.getAttribute("nonce");
      ((n = t.map((t) => {
        if (
          ((t = (function (e, t) {
            return new URL(e, t).href;
          })(t, a)),
          t in If)
        )
          return;
        If[t] = !0;
        const s = t.endsWith(".css"),
          n = s ? '[rel="stylesheet"]' : "";
        if (a)
          for (let a = e.length - 1; a >= 0; a--) {
            const n = e[a];
            if (n.href === t && (!s || "stylesheet" === n.rel)) return;
          }
        else if (document.querySelector(`link[href="${t}"]${n}`)) return;
        const r = document.createElement("link");
        return (
          (r.rel = s ? "stylesheet" : Nf),
          s || (r.as = "script"),
          (r.crossOrigin = ""),
          (r.href = t),
          i && r.setAttribute("nonce", i),
          document.head.appendChild(r),
          s
            ? new Promise((e, a) => {
                (r.addEventListener("load", e),
                  r.addEventListener("error", () =>
                    a(new Error(`Unable to preload CSS for ${t}`)),
                  ));
              })
            : void 0
        );
      })),
        (s = Promise.all(
          n.map((e) =>
            Promise.resolve(e).then(
              (e) => ({ status: "fulfilled", value: e }),
              (e) => ({ status: "rejected", reason: e }),
            ),
          ),
        )));
    }
    var n;
    function r(e) {
      const t = new Event("vite:preloadError", { cancelable: !0 });
      if (((t.payload = e), window.dispatchEvent(t), !t.defaultPrevented)) throw e;
    }
    return s.then((t) => {
      for (const e of t || []) "rejected" === e.status && r(e.reason);
      return e().catch(r);
    });
  },
  Sf = (0, wn.lazy)(() =>
    kf(() => import("../chunks/widget.js"), __vite__mapDeps([0, 1]), import.meta.url),
  );
function Pf(e) {
  const t = e.options?.rootId;
  if (t)
    return (0, ir.jsx)(V, {
      id: t,
      children: (0, ir.jsx)(wn.Suspense, { children: (0, ir.jsx)(Sf, { ...e }) }),
    });
  console.error("TeaserWidget: rootId is not given");
}
var Ef = "AllVehiclesButton_3837d663",
  Mf = "AllVehiclesButton_grid_64f1c816",
  Lf = "AllVehiclesButton_content_75d29fb4";
function Af(e) {
  const t = kt(),
    a = Bt.resolve("strings"),
    s = Os(),
    r = Nt("hangar.filter.all_vehicle_button", "hangar.filter.all_vehicle_button_upscale"),
    i = Cs({
      header: a.readOrEmpty("hangar.tooltip.filters.myVehicle.header"),
      body: a.readOrEmpty("hangar.tooltip.filters.myVehicle.body"),
    });
  function o() {
    s.push(e.route ?? "/hangar/allVehicles");
  }
  return (0, ir.jsxs)(n, {
    ...i,
    classNames: { base: Ef },
    theme: n.themes.secondary,
    size: n.sizes.small,
    autoAlignContent: !1,
    onClick: function () {
      (i.onClick(), o());
    },
    children: [
      (0, ir.jsx)(mt, { className: Mf, path: r }),
      (0, ir.jsx)(bt, {
        keyCode: l.SPACE,
        onActive: function (e) {
          (t.play("hot-key", { target: "vehicle:all_vehicles:all_vehicles_button", original: e }),
            o());
        },
        silent: !0,
        classNames: { content: Lf },
        children: (0, ir.jsx)(bt.Code, {}),
      }),
    ],
  });
}
var Tf = "/hangar/{root}",
  Df = {
    root: "/hangar/loadout",
    equipments: "/hangar/loadout/equipment",
    instructions: "/hangar/loadout/instructions",
    shells: "/hangar/loadout/shells",
    consumables: "/hangar/loadout/consumables",
    battleAbilities: "/hangar/loadout/battleAbilities",
  },
  Bf = "/hangar/allVehicles",
  Of = "/hangar/editVehiclePlaylists",
  Vf = "EntryPoint_368cd93c",
  Rf = "EntryPoint_content_ec86add3",
  Hf = (0, wn.lazy)(() =>
    kf(() => import("../chunks/entry_point.js"), __vite__mapDeps([0, 2]), import.meta.url),
  );
function $f() {
  return (0, ir.jsx)(V, {
    id: Bt.resolve("aliases").read((e) => e.hangar.shared.LootboxEntryPoint("resId")),
    children: (0, ir.jsx)(wn.Suspense, {
      children: (0, ir.jsx)("div", {
        className: Vf,
        children: (0, ir.jsx)("div", { className: Rf, children: (0, ir.jsx)(Hf, {}) }),
      }),
    }),
  });
}
var zf = (0, wn.memo)(function () {
    return (0, ir.jsxs)(ir.Fragment, {
      children: [(0, ir.jsx)(Re, { children: (0, ir.jsx)(Sh, {}) }), (0, ir.jsx)($f, {})],
    });
  }),
  Ff = "shells",
  Wf = "optDevices",
  qf = Ff,
  Zf = "consumables",
  Gf = "battleBoosters",
  Uf = "battleAbilities",
  Kf = "equipment",
  Xf = "instructions",
  Yf = "shells",
  Jf = "consumables",
  Qf = {
    Standard: "standardEquipments",
    Bounty: "bountyEquipments",
    Improved: "improvedEquipments",
    Experimental: "experimentalEquipments",
  },
  ev = {
    Firepower: "firepower",
    Survivability: "survivability",
    Stealth: "stealth",
    Mobility: "mobility",
  },
  tv = "gunner_smoothTurret",
  av = "driver_virtuoso",
  sv = "driver_smoothDriving",
  nv = "fireFighting",
  rv = "naturalCover",
  iv = "gunner_rancorous",
  ov = "loader_pedant",
  lv = "commander_practical",
  cv = "commander_enemyShotPredictor",
  dv = (e) =>
    (0, ir.jsx)("svg", {
      width: 24,
      height: 24,
      viewBox: "0 0 24 24",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      ...e,
      children: (0, ir.jsx)("path", {
        d: "M20 19H21V20H3V19H4V18H20V19ZM7 16H5V11H7V16ZM11 16H9V11H11V16ZM15 16H13V11H15V16ZM19 16H17V11H19V16ZM21 8V9H3V8L12 3L21 8Z",
        fill: "#EEEDE9",
        fillOpacity: 0.9,
        shapeRendering: "crispEdges",
      }),
    }),
  uv = Bt.resolve("strings"),
  mv = Bt.resolve("views"),
  pv = Bt.resolve("aliases");
var _v = (e) =>
    (0, ir.jsx)("svg", {
      width: 24,
      height: 24,
      viewBox: "0 0 24 24",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      ...e,
      children: (0, ir.jsx)("path", {
        d: "M4.0965 5.7193C8.197 1.61879 14.822 1.59521 18.8934 5.66657C21.5623 8.33559 22.4702 12.1016 21.6258 15.5328L23.9998 16.9283L18.452 20.0748L18.535 13.7164L20.6317 14.9488C21.2536 11.9664 20.4136 8.75031 18.1111 6.44782C14.4683 2.80537 8.54162 2.82691 4.87286 6.49567C1.20411 10.1644 1.18257 16.0911 4.82501 19.7339L4.04376 20.5162C-0.0275931 16.4448 -0.00400785 9.8198 4.0965 5.7193ZM13.2713 10.2496H18.5213L14.1463 13.7496L16.3338 18.9996L11.5213 15.9371L6.7088 18.9996L8.8963 13.7496L4.5213 10.2496H9.7713L11.5213 4.99957L13.2713 10.2496Z",
        fill: "#EEEDE9",
        fillOpacity: 0.9,
        shapeRendering: "crispEdges",
      }),
    }),
  hv = "Trainings_button_bf9590ac",
  gv = "Trainings_toggleContent_8fe22dba",
  fv = "Trainings_image_cc494d75",
  vv = "Trainings_image__on_3cef43a",
  bv = ls("Trainings", "Trainings_f0a414b9"),
  xv = $s(function (e) {
    const { model: t, controls: a } = ru(),
      s = t.state.get(),
      n = t.acceleratedTraining.get(),
      r = t.intensiveTraining.get(),
      i = s === su,
      o = i || "disabled" === n,
      l = i || "disabled" === r,
      c = (function (e) {
        const t = ((e) =>
          "disabled" === e
            ? "acceleratedTraining_disabled"
            : "on" === e
              ? "acceleratedTraining_on"
              : "acceleratedTraining_off")(e);
        return Cs({
          header: uv.readOrEmpty(`crew_widget.tooltip.buttonsBar.${t}.header`),
          body: uv.readOrEmpty(`crew_widget.tooltip.buttonsBar.${t}.body`),
        });
      })(n),
      d = L({
        resId: pv.read((e) => e.hangar.shared.Crew("resId")),
        contentId: mv.read((e) => e.lobby.crew.CrewHeaderTooltipView("resId")),
      }),
      m = u(
        () => {
          l || a.toggleIntensiveTraining();
        },
        [a, l],
        300,
      );
    return (0, ir.jsxs)(bv, {
      ...e,
      children: [
        (0, ir.jsx)("div", {
          ...c,
          className: hv,
          children: (0, ir.jsx)(Xt, {
            theme: Va.primary,
            activated: "on" === n,
            disabled: o,
            onClick: () => {
              o || a.toggleAcceleratedTraining();
            },
            classNames: { content: gv },
            children: (0, ir.jsx)(dv, { className: qt(fv, !i && "on" === n && vv) }),
          }),
        }),
        (0, ir.jsx)("div", {
          ...d,
          className: hv,
          children: (0, ir.jsx)(Xt, {
            theme: Va.primary,
            activated: "on" === r,
            disabled: l,
            onClick: m,
            classNames: { content: gv },
            children: (0, ir.jsx)(_v, { className: qt(fv, !i && "on" === r && vv) }),
          }),
        }),
      ],
    });
  }),
  yv = (function (e) {
    return (
      (e.UNKNOWN = "unknown"),
      (e.MAGAZINE_GUN = "magazineGun"),
      (e.AUTO_LOADER_GUN = "autoLoaderGun"),
      (e.AUTO_LOADER_GUN_BOOST = "autoLoaderGunBoost"),
      (e.DAMAGE_MUTABLE = "damageMutable"),
      (e.DUAL_GUN = "dualGun"),
      (e.HYDRAULIC_CHASSIS = "hydraulicChassis"),
      (e.TRACK_WITHIN_TRACK = "trackWithinTrack"),
      (e.SIEGE_MODE = "siegeMode"),
      (e.STUN = "stun"),
      (e.HYDRAULIC_WHEELED_CHASSIS = "hydraulicWheeledChassis"),
      (e.TURBOSHAFT_ENGINE = "turboshaftEngine"),
      (e.ROCKET_ACCELERATION = "rocketAcceleration"),
      (e.TARGET_DESIGNATOR = "targetDesignator"),
      (e.DUAL_ACCURACY = "dualAccuracy"),
      (e.AUTO_SHOOT_GUN = "autoShootGun"),
      (e.TWIN_GUN = "twinGun"),
      (e.IMPROVED_RAMMING = "improvedRamming"),
      (e.CONCENTRATION_MODE = "concentrationMode"),
      (e.BATTLE_FURY = "battleFury"),
      (e.EXTRA_SHOT_CLIP = "extraShotClip"),
      (e.POWER_MODE = "powerMode"),
      (e.ACCURACY_STACKS = "accuracyStacks"),
      (e.SUPPORT_WEAPON = "supportWeapon"),
      (e.PILLBOX_SIEGE_MODE = "pillboxSiegeMode"),
      (e.CHARGEABLE_BURST = "chargeableBurst"),
      (e.SHELL_CALIBRATION = "shellCalibration"),
      (e.RECHARGEABLE_NITRO = "rechargeableNitro"),
      (e.CHARGE_SHOT = "chargeShot"),
      (e.OVERHEAT_STACKS = "overheatStacks"),
      (e.REPLACEABLE_STACKS = "replaceableStacks"),
      (e.SIGHT_POINTER = "sightPointer"),
      (e.STANCE_DANCE = "stanceDance"),
      (e.AUTORELOADER_SURGE = "autoreloaderSurge"),
      (e.STATIONARY_RELOAD = "stationaryReload"),
      (e.OVERHEAT_GUN = "overheatGun"),
      (e.HEATING_ZONES_GUN = "heatingZonesGun"),
      (e.LOW_CHARGE_SHOT = "lowChargeShot"),
      (e.STAGED_JET_BOOSTERS = "stagedJetBoosters"),
      (e.PROPELLANT_GUN = "propellantAfterburnerGun"),
      (e.WHEELED_DASH = "wheeledDash"),
      (e.MOBILITY_RAMMING = "mobilityRamming"),
      (e.AUXILIARY_ROCKET_LAUNCHER = "auxiliaryRocketLauncher"),
      (e.SHELL_PARAMS_SWITCHER = "shellParamsSwitcher"),
      (e.BUSTLE_FEED = "bustleFeed"),
      (e.COMBAT_THROTTLE = "combatThrottle"),
      (e.MENACING_GAZE = "menacingGaze"),
      (e.SELF_HP_RECOVERY = "selfHPRecovery"),
      e
    );
  })({}),
  Cv = (function (e) {
    return ((e.UNDEFINED = "undefined"), (e.SILVER = "silver"), (e.GOLD = "gold"), e);
  })({});
function jv(e) {
  const t = _s(e, 0);
  if (t) return { name: t.name, special: t.rank === Cv.GOLD };
}
function wv(e) {
  return {
    currentIndex: e.currentIndex,
    id: e.groupId,
    totalCount: e.totalCount,
    states: ws(e.setupSelector.states, (e) => e),
    switchEnabled: e.setupSelector.isSwitchEnabled,
    prebattleSwitchDisabled: e.setupSelector.isPrebattleSwitchDisabled,
    sections: ws(e.sections, Nv),
  };
}
function Nv(e) {
  return {
    type: e.type,
    name: e.name,
    vehicle: e.vehicle,
    vehicleType: e.vehicleType,
    newItemsCount: e.newItemsCount,
    slots: ws(e.slots, Iv),
    warning: e.isWarning,
  };
}
function Iv(e) {
  return {
    id: e.id,
    intCD: e.intCD,
    keyName: e.keyName,
    imageName: e.imageName,
    withAttention: e.withAttention,
    installed: e.isInstalled,
    mountedMoreThanOne: e.isMountedMoreThanOne,
    itemInstalledSetupIdx: e.itemInstalledSetupIdx,
    overlayType: e.overlayType,
    highlightType: e.highlightType,
    level: e.level,
    count: e.count,
    specialization: e.specializations
      ? ((t = e.specializations.specializations),
        (a = e.specializations.isDynamic),
        ws(t, (e) =>
          (function (e, t) {
            return { dynamic: t, type: e.name, active: e.isCorrect, clickable: e.isClickable };
          })(e, a),
        ))[0]
      : void 0,
    mainMechanic: e.mechanics ? jv(e.mechanics) : void 0,
  };
  var t, a;
}
var kv = [Gf, Uf],
  [Sv, Pv] = ms("AmmunitionPanelModel")(
    (e) => {
      const { observableModel: t } = e,
        a = {
          ...t.primitives({
            isDisabled: "disabled",
            selectedSlot: "selectedSlot",
            selectedSection: "selectedSection",
            vehicleId: "vehicleId",
            hasVehSkillTree: "hasVehSkillTree",
          }),
          groups: t.arrayClone("groups"),
        },
        s = Pa.structural(() => We(a.groups.get(), (e.initial && e.initial.fromGroupModel) ?? wv)),
        n = Pa.primitive((e, t) => a.selectedSlot.get() === e && a.selectedSection.get() === t),
        r = Pa.primitive((e) => a.selectedSection.get() === e),
        i = Pa.primitive((e) => {
          for (const t of s()) for (const a of t.sections) if (a.name === e) return a.slots.length;
          return 0;
        }),
        o = Pa.primitive((e) => !kv.includes(e) && r(e) && i(e) > 1),
        l = Pa.structural(() => {
          const e = a.selectedSection.get(),
            t = a.selectedSlot.get();
          for (const a of s())
            for (const s of a.sections) {
              if (s.name !== e) continue;
              const n = s.slots[t];
              return n && -1 !== n.intCD
                ? { groupIndex: a.currentIndex, item: { intCD: n.intCD, type: n.overlayType } }
                : { groupIndex: a.currentIndex, item: void 0 };
            }
          return { groupIndex: 0, item: void 0 };
        }),
        c = Pa.model((e) => s()[e]),
        d = Pa.model((e, t) => c(e)?.sections[t]),
        u = Pa.model((e, t, a) => d(e, t)?.slots[a]);
      return {
        ...a,
        vehicleId: Pa.primitive(() => {
          const e = a.vehicleId.get();
          return "" === e ? void 0 : e;
        }),
        computes: {
          groups: s,
          isSlotSelected: n,
          isSectionSelected: r,
          selectedSlotGroupAndItem: l,
          groupByIndex: c,
          sectionByIndex: d,
          slotByIndex: u,
          sectionSize: i,
          sectionDraggable: o,
        },
      };
    },
    ({ externalModel: e }) => ({
      changePreset: e.createCallback(
        (e) => ({ args: JSON.stringify({ ...e }) }),
        "onChangeSetupIndex",
      ),
      openSlotSpecDialog: e.createCallbackNoArgs("onOpenSlotSpecDialog"),
    }),
    { initial: (e) => e },
  ),
  Ev = (function (e) {
    return ((e[(e.NORMAL = 0)] = "NORMAL"), (e[(e.WARNING = 1)] = "WARNING"), e);
  })({}),
  Mv = Bt.resolve("strings");
var Lv = {
    "media-wrapper": "PanelSwitcher_media-wrapper_a8240ce9",
    root: "PanelSwitcher_root_a8240ce9",
    base: "PanelSwitcher_5e94cb32",
    switcher: "PanelSwitcher_switcher_a8240ce9",
    switcher__warning: "PanelSwitcher_switcher__warning_a8240ce9",
    switcherOverlay: "PanelSwitcher_switcherOverlay_914ce250",
    item__warning: "PanelSwitcher_item__warning_c6581e78",
    itemIcon: "PanelSwitcher_itemIcon_484391b3",
    indicator: "PanelSwitcher_indicator_a80d3313",
    indicator__inactive: "PanelSwitcher_indicator__inactive_399f9969",
  },
  Av = "default",
  Tv = "warning",
  Dv = "selected",
  Bv = "first",
  Ov = "second";
function Vv(e, t) {
  return `loadout.switcher.${e}_item_${t}`;
}
function Rv(e, t) {
  return t.some((t, a) => t === Ev.WARNING && a !== e);
}
function Hv(e) {
  const t =
    ((a = e.groupId),
    (s = e.modifier),
    Cs({
      header: Mv.readOrEmpty("tank_setup.tooltips.prebattleSwitchIndicator.title"),
      body: Mv.readOrEmpty(`tank_setup.tooltips.prebattleSwitchIndicator.desc.c_${a}.${s}`),
    }));
  var a, s;
  const n = e.itemStates[0] === Ev.WARNING,
    r = e.itemStates[1] === Ev.WARNING,
    i = 1 === e.currentIndex;
  return (0, ir.jsxs)("div", {
    className: qt(Lv.base, e.className),
    children: [
      (0, ir.jsxs)(ht, {
        type: ht.types.vertical,
        onSwitch: function (t) {
          e.onSwitch({ groupId: e.groupId, currentIndex: t ? 1 : 0 });
        },
        disabled: e.disabled,
        size: ht.sizes.small,
        checked: i,
        classNames: {
          base: qt(Lv.switcher, Rv(e.currentIndex, e.itemStates) && Lv.switcher__warning),
          overlay: Lv.switcherOverlay,
        },
        children: [
          (0, ir.jsx)(ht.Item, {
            className: qt(Lv.item, n && Lv.item__warning),
            children: (0, ir.jsx)(mt, { path: Vv(Bv, n ? Tv : Av), className: Lv.itemIcon }),
          }),
          (0, ir.jsx)(ht.Item, {
            className: qt(Lv.item, r && Lv.item__warning),
            children: (0, ir.jsx)(mt, { path: Vv(Ov, r ? Tv : Av), className: Lv.itemIcon }),
          }),
          (0, ir.jsx)(ht.SelectedItem, {
            children: (0, ir.jsx)(mt, { path: Vv(i ? Ov : Bv, Dv), className: Lv.itemIcon }),
          }),
        ],
      }),
      (0, ir.jsx)(mt, {
        ...(e.prebattleSwitchDisabled && t),
        path: "loadout.switcher.indicator_" + (e.prebattleSwitchDisabled ? "active" : "default"),
        className: qt(Lv.indicator, !e.prebattleSwitchDisabled && Lv.indicator__inactive),
      }),
    ],
  });
}
var $v = "select",
  zv = "undo",
  Fv = "cancel",
  Wv = "swap",
  qv = "add_one",
  Zv = "drag_drop";
function Gv(e) {
  return { currency: e.name, value: e.value, enough: e.isEnough };
}
function Uv(e) {
  return ws(e, Gv);
}
function Kv(e) {
  return {
    priceID: e.priceID,
    price: Uv(e.price),
    previousPrice: Uv(e.defPrice),
    discount: Uv(e.discount),
  };
}
var Xv = (e) => ({
  canConfirm: e.canAccept,
  canCancel: e.canCancel,
  autoRenewalEnabled: e.isAutoRenewalEnabled,
  disabled: e.isDisabled,
  totalItemsInStorage: e.totalItemsInStorage,
  prices: We(e.price, (e) => Gv(e)),
});
function Yv(e) {
  return { name: e.name, correct: e.isCorrect, clickable: e.isClickable };
}
function Jv(e) {
  return { dynamic: e.isDynamic, specializations: ((t = e.specializations), ws(t, Yv)) };
  var t;
}
function Qv(e) {
  return {
    name: e.name,
    intCD: e.intCD,
    imageName: e.imageName,
    itemsInStorage: e.itemsInStorage,
    itemsInVehicle: e.itemsInVehicle,
    itemTypeID: e.itemTypeID,
    mounted: e.isMounted,
    mountedMoreThanOne: e.isMountedMoreThanOne,
    mountedInOtherSetup: e.isMountedInOtherSetup,
    disabled: e.isDisabled,
    visible: e.isVisible,
    installedSlotId: e.installedSlotId,
    itemInstalledSetupIdx: e.itemInstalledSetupIdx,
    itemInstalledSetupSlotIdx: e.itemInstalledSetupSlotIdx,
    locked: e.isLocked,
    freeToDemount: e.isFreeToDemount,
    lockReason: e.lockReason,
    overlayType: e.overlayType,
    highlightType: e.highlightType,
    price: Kv(e.price),
    specializations: Jv(e.specializations),
  };
}
function eb(e) {
  return {
    ...Qv(e),
    description: e.description,
    builtIn: e.isBuiltIn,
    itemName: e.itemName,
    buyMoreDisabled: e.isBuyMoreDisabled,
  };
}
var [tb, ab] = ms("ConsumablesModel")(
  ({ observableModel: e }) => {
    const t = {
        ...e.primitives(["autoloadEnabled", "hasChanges"]),
        consumables: e.arrayClone("consumables"),
        dealData: e.transform((e) => Xv(e), "dealPanel"),
        prices: e.transform((e) => ws(e, Gv), "dealPanel.price"),
      },
      a = Pa.structural(() => {
        const e = t.dealData.get(),
          a = [];
        return (
          e.totalItemsInStorage > 0 &&
            a.push({ enough: !0, currency: "depot", value: e.totalItemsInStorage }),
          t.prices.get().forEach((e) => a.push(e)),
          { ...e, prices: a }
        );
      }),
      s = Pa.primitive(() => We(t.consumables.get(), eb)),
      n = Pa.model((e) => oa(s(), (t) => t.intCD === e));
    return { ...t, computes: { consumables: s, consumableById: n, dealData: a } };
  },
  ({ model: e, externalModel: t }) => ({
    unmount: t.createCallback(
      (e, t) => ({ intCD: e, currentSlotId: t, actionType: zv, type: Zf }),
      "onSlotAction",
    ),
    actionSlot: t.createCallback((e) => ({ ...e, type: Zf }), "onSlotAction"),
    swapSlots: t.createCallback((e) => ({ ...e, actionType: Zv }), "onSlotAction"),
    confirm: t.createCallbackNoArgs("dealPanel.onDealConfirmed"),
    cancel: t.createCallbackNoArgs("dealPanel.onDealCancelled"),
    toggleAutoRenewal: t.createCallback(
      () => ({ value: !e.dealData.get().autoRenewalEnabled }),
      "dealPanel.onAutoRenewalChanged",
    ),
  }),
);
function sb(e) {
  return { valueKey: e.valueKey, value: e.value, valueType: e.valueType, debuff: e.isDebuff };
}
function nb(e) {
  return { localeName: e.localeName, values: ((t = e.values), ws(t, sb)) };
  var t;
}
function rb(e) {
  return { title: e.title, items: ws(e.items, nb) };
}
function ib(e) {
  return {
    ...Qv(e),
    withDescription: e.withDescription,
    trophy: e.isTrophy,
    modernized: e.isModernized,
    upgradable: e.isUpgradable,
    effect: e.effect,
    level: e.level,
    destroyTooltipBodyPath: e.destroyTooltipBodyPath,
    activeSpecsMask: e.activeSpecsMask,
    bonuses: rb(e.bonuses),
  };
}
var [ob, lb] = ms("EquipmentsModel")(
  ({ observableModel: e }) => {
    const t = {
        standardEquipments: e.transform((e) => ws(e, ib), "simpleEquipments"),
        improvedEquipments: e.transform((e) => ws(e, ib), "deluxEquipments"),
        bountyEquipments: e.transform((e) => ws(e, ib), "trophyEquipments"),
        experimentalEquipments: e.transform((e) => ws(e, ib), "modernizedEquipments"),
        ...e.primitives(["hasChanges", "equipCoinCount"]),
        ...e.primitives({
          hasModernizedEquipmentToDisassemble: "hasExperimentalEquipmentToDisassemble",
        }),
        standardEquipmentsFilters: Ra.box(new Set()),
        dealData: e.transform((e) => Xv(e), "dealPanel"),
        prices: e.transform((e) => ws(e, Gv), "dealPanel.price"),
      },
      a = Pa.structural(() => {
        const e = t.dealData.get(),
          a = [];
        return (
          e.totalItemsInStorage > 0 &&
            a.push({ enough: !0, currency: "depot", value: e.totalItemsInStorage }),
          t.prices.get().forEach((e) => a.push(e)),
          { ...e, prices: a }
        );
      }),
      s = Pa.model((e, a) => oa(t[a].get(), (t) => t.intCD === e)),
      n = Pa.model(() => {
        const e = t.standardEquipmentsFilters.get(),
          a = t.standardEquipments.get();
        return 0 === e.size
          ? a
          : (function (e, t) {
              return Wa(e, (e) => e.specializations.specializations.some((e) => t.has(e.name)));
            })(a, e);
      });
    return {
      ...t,
      computes: { equipmentsItemByIntCD: s, dealData: a, filteredStandardEquipments: n },
    };
  },
  ({ model: e, externalModel: t }) => ({
    unmount: t.createCallback(
      (e, t) => ({ intCD: e, currentSlotId: t, actionType: zv, type: Wf }),
      "onSlotAction",
    ),
    actionSlot: t.createCallback((e) => ({ ...e, type: Wf }), "onSlotAction"),
    swapSlots: t.createCallback((e) => ({ ...e, actionType: Zv }), "onSlotAction"),
    getMoreCurrency: t.createCallbackNoArgs("onGetMoreCurrency"),
    confirm: t.createCallbackNoArgs("dealPanel.onDealConfirmed"),
    cancel: t.createCallbackNoArgs("dealPanel.onDealCancelled"),
    toggleAutoRenewal: t.createCallback(
      () => ({ value: !e.dealData.get().autoRenewalEnabled }),
      "dealPanel.onAutoRenewalChanged",
    ),
    updateFilters: $((t) => {
      const a = e.standardEquipmentsFilters.get();
      (a.has(t) ? a.delete(t) : a.add(t), e.standardEquipmentsFilters.set(a));
    }),
    clearFilters: $(() => {
      e.standardEquipmentsFilters.set(new Set());
    }),
  }),
);
function cb(e) {
  return {
    ...Qv(e),
    description: e.description,
    buyMoreVisible: e.isBuyMoreVisible,
    buyMoreDisabled: e.isBuyMoreDisabled,
  };
}
var [db, ub] = ms("InstructionsModel")(
    (e) => {
      const t = {
          crewInstructions: e.observableModel.arrayClone("crewInstructions"),
          equipmentInstructions: e.observableModel.arrayClone("equipmentInstructions"),
        },
        a = {
          ...e.observableModel.primitives(["autoloadEnabled", "hasChanges"]),
          crewInstructions: Ra.box({}),
          crewInstructionsArray: Ra.box([]),
          equipmentInstructions: Ra.box({}),
          equipmentInstructionsArray: Ra.box([]),
          dealData: e.observableModel.transform((e) => Xv(e), "dealPanel"),
          prices: e.observableModel.transform((e) => ws(e, Gv), "dealPanel.price"),
        };
      (e.cleanup(
        ne(() => {
          const e = bs(t.crewInstructions.get(), (e, t) => ((e[t.intCD] = cb(t)), e), {});
          ds(() => a.crewInstructions.set(e));
        }),
      ),
        e.cleanup(
          ne(() => {
            const e = bs(t.equipmentInstructions.get(), (e, t) => ((e[t.intCD] = cb(t)), e), {});
            ds(() => a.equipmentInstructions.set(e));
          }),
        ),
        e.cleanup(
          ne(() => {
            const e = We(t.equipmentInstructions.get(), (e) => cb(e));
            ds(() => a.equipmentInstructionsArray.set(e));
          }),
        ),
        e.cleanup(
          ne(() => {
            const e = We(t.crewInstructions.get(), (e) => cb(e));
            ds(() => a.crewInstructionsArray.set(e));
          }),
        ));
      const s = Pa.structural(() => {
          const e = a.dealData.get(),
            t = [];
          return (
            e.totalItemsInStorage > 0 &&
              t.push({ enough: !0, currency: "depot", value: e.totalItemsInStorage }),
            a.prices.get().forEach((e) => t.push(e)),
            { ...e, prices: t }
          );
        }),
        n = Pa.model(
          (e) =>
            Object.values(a.equipmentInstructions.get()).find((t) => t.intCD === e) ??
            Object.values(a.crewInstructions.get()).find((t) => t.intCD === e),
        ),
        r = Pa.model((e, t) => {
          const s = Object.values(a[t].get()).find((t) => t.intCD === e);
          return (Ds(void 0 !== s, `There is no instructionItems with ${e} intCD`), s);
        });
      return { ...a, computes: { instructionById: n, instructionByIntCD: r, dealData: s } };
    },
    ({ model: e, externalModel: t }) => ({
      unmount: t.createCallback(
        (e, t) => ({ intCD: e, currentSlotId: t, actionType: zv, type: Gf }),
        "onSlotAction",
      ),
      confirm: t.createCallbackNoArgs("dealPanel.onDealConfirmed"),
      cancel: t.createCallbackNoArgs("dealPanel.onDealCancelled"),
      toggleAutoRenewal: t.createCallback(
        () => ({ value: !e.dealData.get().autoRenewalEnabled }),
        "dealPanel.onAutoRenewalChanged",
      ),
      actionSlot: t.createCallback((e) => ({ ...e, type: Gf }), "onSlotAction"),
    }),
  ),
  mb = "notMounted",
  pb = "mounted",
  _b = "mountedMoreThanOne";
function hb(e) {
  return e.isMounted ? (e.isMountedMoreThanOne ? _b : pb) : mb;
}
function gb(e, t) {
  let a = [];
  const s = _s(e, 0);
  return (
    s &&
      (a = Wa(s.values, (e) => !!e.mechanic && e.mechanic !== yv.UNKNOWN).map(
        ({ mechanic: e, state: a }) => {
          const s = oa(t, (t) => t.mechanic === e),
            n = s ? s.columnConfigs : void 0,
            r = n ? oa(n, (e) => e.state === a) : void 0;
          return {
            mechanic: e,
            state: a,
            substate: r?.subtype || void 0,
            withTextLabel: r?.withTextLabel || !1,
            withRichTooltip: r?.withRichTooltip ?? !0,
            withRankBasedIcons: r?.withRankBasedIcons || !1,
            rank: r?.rank || void 0,
            withRangeValue: r?.withRangeValue || !1,
          };
        },
      )),
    {
      columnDefs: a,
      rows: ws(e, ({ paramName: e, values: t, metricValue: a }) => ({
        paramName: e,
        metricValue: a,
        values: ws(t, ({ state: e, value: t, mechanic: a }) => ({
          state: e,
          value: t,
          mechanic: a,
        })),
      })).filter((e) => e.values.every(({ value: e }) => e)),
    }
  );
}
function fb(e) {
  return {
    intCD: e.intCD,
    inDepotCount: e.inDepotCount,
    itemsInVehicle: e.itemsCount,
    count: e.count,
    value: e.value,
    delta: e.delta,
    type: e.type,
    kind: e.kind,
    boughtCount: e.buyCount,
    itemInstalledSetupIndex: e.itemInstalledSetupIdx,
    mountedState: hb(e),
    properties: gb(e.propertiesList, e.mechanicsSubtypes),
    itemPrice: Gv(e.itemPrice),
    price: Kv(e.price),
    totalPrice: Kv(e.totalPrice),
    mainMechanic: jv(e.mechanics),
  };
}
var vb = ["shellCalibration", "replaceableStacks"],
  bb = ["shellCalibration", "lowChargeShot", "replaceableStacks", "menacingGaze"],
  [xb, yb] = ms("ShellsProvider")(
    ({ observableModel: e }) => {
      const t = {
          ...e.primitives({
            ammoMaxSize: "ammoMaxSize",
            installedCount: "installedCount",
            clip: "clip",
            hasChanges: "modified",
            autoloadEnabled: "autoloadEnabled",
          }),
          shells: e.transform((e) => ws(e, fb), "shells"),
          dealData: e.transform((e) => Xv(e), "dealPanel"),
          prices: e.transform((e) => ws(e, Gv), "dealPanel.price"),
        },
        a = Pa.structural(() => {
          const e = t.dealData.get(),
            a = [];
          return (
            e.totalItemsInStorage > 0 &&
              a.push({ enough: !0, currency: "depot", value: e.totalItemsInStorage }),
            t.prices.get().forEach((e) => a.push(e)),
            { ...e, prices: a }
          );
        }),
        s = Pa.model((e) => _s(t.shells.get(), e)),
        n = Pa.model((e) => oa(t.shells.get(), (t) => t.intCD === e)),
        r = Pa.primitive((e) => void 0 !== oa(t.shells.get(), (t) => t.intCD === e)),
        i = Pa.shallow(() => ws(t.shells.get(), (e) => e.intCD)),
        o = Pa.primitive(() =>
          Ke(
            t.shells.get(),
            ({ properties: e }) =>
              e.columnDefs.length > 0 && e.columnDefs.every((e) => !vb.includes(e.mechanic)),
          ),
        ),
        l = Pa.primitive(() =>
          Math.max(...ws(t.shells.get(), ({ properties: e }) => e.rows.length)),
        );
      return {
        ...t,
        computes: {
          shell: s,
          shellByIntCD: n,
          shellExist: r,
          shellIDs: i,
          dealData: a,
          properties: { hasColumns: o, maxCount: l },
        },
      };
    },
    ({ model: e, externalModel: t }) => ({
      swapSlots: t.createCallback((e) => ({ ...e, actionType: Wv }), "onSlotAction"),
      updateShellCount: t.createCallback((e, t) => ({ intCD: e, newCount: t }), "onShellUpdate"),
      confirm: t.createCallbackNoArgs("dealPanel.onDealConfirmed"),
      cancel: t.createCallbackNoArgs("dealPanel.onDealCancelled"),
      toggleAutoRenewal: t.createCallback(
        () => ({ value: !e.dealData.get().autoRenewalEnabled }),
        "dealPanel.onAutoRenewalChanged",
      ),
    }),
  ),
  Cb = (0, wn.createContext)(null);
var jb = "Animated_90a4d541",
  wb = function ({ children: e, index: t, id: a }) {
    const s = (0, wn.useRef)(a),
      n = (function () {
        const e = (0, wn.useContext)(Cb);
        return (Ds(null !== e, "useContext must be used with in SectionContext"), e);
      })(),
      r = (0, wn.useRef)(n.idToSlot),
      [i, o] = Vs(() => ({ from: { x: 0 }, config: { tension: 300, friction: 20 } }));
    return (
      (0, wn.useLayoutEffect)(() => {
        const e = r.current,
          i = void 0 === e[a];
        if (s.current === a) return;
        const l = e[a];
        if (-1 == a || i) return;
        if ("number" != typeof l) return;
        const c = l < t ? -1 : 1;
        o.start({ from: { x: c * q(50) }, to: { x: 0 } });
        const d = _(n.onSwiped);
        return () => {
          (d(), o.stop(), o.start({ x: 0, immediate: !0 }));
        };
      }, [o, a]),
      (0, wn.useEffect)(() => {
        ((s.current = a), (r.current = n.idToSlot));
      }, [n, a]),
      (0, ir.jsx)(Rs.div, { className: jb, style: i, children: e })
    );
  },
  Nb = "equipmentTrophy",
  Ib = "equipmentTrophyBasic",
  kb = "equipmentTrophyUpgraded",
  Sb = "battleBoosterReplace",
  Pb = "battleBooster",
  Eb = "equipmentPlus",
  Mb = "builtInEquipment",
  Lb = "equipmentModernized";
function Ab(e) {
  switch (e) {
    case qe.extraSmall:
    case qe.small:
    case qe.medium:
      return qe.small;
    case qe.large:
      return qe.large;
    default:
      return qe.extraLarge;
  }
}
var Tb = (e) => {
  switch (e) {
    case qe.extraSmall:
    case qe.small:
    case qe.medium:
      return Y.s48x48;
    case qe.large:
      return Y.s64x64;
    default:
      return Y.s80x80;
  }
};
function Db(e) {
  switch (e) {
    case Pb:
      return Ka.directiveBooster;
    case Sb:
      return Ka.directiveSubstitute;
    case Mb:
      return Ka.builtInEquipment;
    case Eb:
      return Ka.improved;
    case Lb:
      return Ka.experimental;
    case Nb:
    case Ib:
    case kb:
      return Ka.trophy;
    default:
      return Ka.none;
  }
}
var Bb = (0, wn.createContext)(void 0),
  Ob = (0, wn.createContext)(() => {}),
  Vb = ({ children: e }) => {
    const [t, a] = (0, wn.useState)(void 0),
      s = (0, wn.useCallback)((e) => {
        a(e);
      }, []);
    return (0, ir.jsx)(Ob.Provider, {
      value: s,
      children: (0, ir.jsx)(Bb.Provider, { value: t, children: e }),
    });
  },
  Rb = () => (0, wn.useContext)(Bb);
function Hb(e, t, a, s) {
  const n = e.left + t + a + s / 2,
    r = e.top + e.height / 2;
  let i = document.elementFromPoint(n, r);
  for (; i;) {
    if (i.hasAttribute("data-drop-item")) return Number(i.getAttribute("data-drop-item"));
    if (i.hasAttribute("data-drop-area")) return null;
    i = i.parentElement;
  }
}
var $b = $s(function ({ children: e, itemPosition: t, itemWidth: s, onDrop: n }) {
    const r = (0, wn.useRef)(null),
      i = (0, wn.useRef)(null),
      o = a(),
      c = o.state,
      d = fe(),
      u = (0, wn.useContext)(Ob);
    function m(e, a) {
      const n = a.getBoundingClientRect(),
        r = n.left,
        i = n.right,
        o = t - r,
        l = i - t,
        d = e - c.startPoint.x;
      return d > l - s
        ? { left: o, x: l - s }
        : d < r - t
          ? { left: o, x: r - t }
          : { left: o, x: d };
    }
    return (
      (0, wn.useEffect)(() => {
        if (o.item)
          return (
            window.addEventListener("keydown", e),
            () => {
              window.removeEventListener("keydown", e);
            }
          );
        function e(e) {
          e.keyCode === l.ESCAPE && o.reset();
        }
      }, [o.item, o.reset]),
      (0, wn.useEffect)(() => {
        const e = r.current;
        if (!e || null === c.virtualItem || !c.dragArea) return;
        const t = c.dragArea.getBoundingClientRect(),
          { x: a, left: l } = m(c.currentPosition.x * d + c.startPoint.x, c.dragArea);
        ((e.style.left = `${l}px`), (e.style.transform = `translateX(${Math.trunc(a)}px)`));
        const p = Hb(t, l, a, s) ?? null;
        return (
          i.current != p && null !== p && ((i.current = p), u(p)),
          new xe()
            .add(
              Xa.up(([e]) => {
                (o.emitter.trigger("onDrop", e, c.dragArea, o.item, c), o.reset());
              }),
            )
            .add(
              Xa.move(([e, a]) => {
                if ("outside" === a) {
                  const a = r.current;
                  if (!a || null === c.virtualItem || !c.dragArea) return;
                  const { x: n, left: o } = m(e.x, c.dragArea),
                    l = Hb(t, o, n, s) ?? null;
                  (i.current !== l && null !== l && ((i.current = l), u(l)),
                    (a.style.transform = `translateX(${Math.trunc(n)}px)`));
                }
              }),
            )
            .add(
              o.emitter.on("onDrop", (e, a, r) => {
                if (!c.dragArea) return;
                u(void 0);
                const { left: i, x: o } = m(e.x, c.dragArea),
                  l = Hb(t, i, o, s) ?? null,
                  d = Number(r?.getAttribute("data-drop-item")) ?? null;
                null !== d && null !== l && d !== Number(l) && n?.(Number(l), d);
              }),
            ).dispose
        );
      }, [c.currentPosition.x, c.dragArea, c.virtualItem, o.emitter, t, s, n, m]),
      e && null !== c.virtualItem && c.dragArea
        ? (0, ir.jsx)("div", {
            ref: r,
            style: { position: "absolute", top: 0, cursor: "grabbing", pointerEvents: "none" },
            children: e(Number(c.virtualItem.getAttribute("data-drop-item"))),
          })
        : null
    );
  }),
  zb = $s(function ({ children: e, onDrop: t, renderDraggingItem: s, dataDropArea: n }) {
    const r = a(),
      i = (0, wn.useRef)(null),
      [o, l] = (0, wn.useState)(0),
      [c, d] = (0, wn.useState)(0);
    return (
      (0, wn.useEffect)(
        () =>
          r.emitter.on("onStart", (e, t, a) => {
            (l(a.getBoundingClientRect().left), d(a.getBoundingClientRect().width));
          }),
        [r],
      ),
      (0, ir.jsxs)(ir.Fragment, {
        children: [
          (0, ir.jsx)(De.DragArea, {
            ref: i,
            children: (0, ir.jsx)(De.DropArea, { "data-drop-area": n, children: e }),
          }),
          (0, ir.jsx)(De.VirtualItem, {
            container: i.current ?? void 0,
            children: (0, ir.jsx)($b, { itemPosition: o, itemWidth: c, onDrop: t, children: s }),
          }),
        ],
      })
    );
  }),
  Fb = function ({ children: e, onDrop: t, renderDraggingItem: a, dataDropArea: s }) {
    return (0, ir.jsx)(De, {
      children: (0, ir.jsx)(zb, { onDrop: t, renderDraggingItem: a, dataDropArea: s, children: e }),
    });
  },
  Wb = "DragAndDrop_draggableItem_e7d74af8",
  qb = "DragAndDrop_draggableItem__dragging_b849a88",
  Zb = "DragAndDrop_draggableItem__undraggable_7c876195",
  Gb = "DragAndDrop_draggableItem__locked_2b4f1390",
  Ub = $s(function ({ itemId: e, undraggable: t, className: s, dataDropArea: n, children: r }) {
    const i = a();
    Ce(i.reset, [i]);
    const o = i.item?.getAttribute("data-drop-item"),
      l = void 0 !== o,
      c = Ne(o) && "" !== o && Number(o) === e;
    return (0, ir.jsx)("div", {
      "data-drop-item": e,
      className: qt(Wb, l && Gb, t && Zb, c && qb, s),
      "data-drop-area": n,
      onMouseDown: (e) => {
        e.button === Xe.left && (i.start(e), e.preventDefault());
      },
      children: r,
    });
  }),
  Kb = "UnmountButton_442d081e",
  Xb = "UnmountButton_base__hover_e2b863f3",
  Yb = "UnmountButton_image_5b9a272b";
function Jb({ onClick: e, className: t }) {
  const [a, s] = (0, wn.useState)(!1),
    n = kt();
  return (0, ir.jsx)("div", {
    onMouseEnter: function (e) {
      (n.play("mouse-enter", { target: "loadout-panel:slot:unmount-button", original: e }), s(!0));
    },
    onMouseLeave: () => s(!1),
    onClick: function (t) {
      (e(t), n.play("click", { target: "loadout-panel:slot:unmount-button", original: t }));
    },
    className: qt(Kb, a && Xb, t),
    children: (0, ir.jsx)(mt, {
      width: "42rem",
      height: "42rem",
      path: "loadout.unmount_button_" + (a ? "hover" : "default"),
      className: Yb,
    }),
  });
}
var Qb = "Consumable_98851be5",
  ex = "Consumable_slot_523f223e",
  tx = "Consumable_slot__disabled_10fdd4ec",
  ax = "Consumable_slot__grabbing_f0e6559a",
  sx = "Consumable_hotKeyLabel_a0918925",
  nx = "Consumable_text_fd7e74cf",
  rx = "Consumable_unmountButton_43731923",
  ix = "Consumable_unmountButton__hidden_250735bc",
  ox = "Consumable_selectedOverlay_fd3226e6",
  lx = Bt.resolve("strings"),
  cx = Bt.resolve("aliases"),
  dx = `${Zf}DropArea`,
  ux = $s(function ({ slot: e, disabled: t, selected: s, withKey: n = !1, onClick: r }) {
    const i = kt(),
      { model: o, controls: l } = ab(),
      c = Pv().model,
      d = Os(),
      u = Rb(),
      m = d.location.endsWith(Jf) ? o.computes.consumableById(e.intCD) : e,
      [p, _] = (0, wn.useState)(!1),
      h = sa(
        { value: qe.small },
        { large: { value: qe.large }, extraLarge: { value: qe.extraLarge } },
      ),
      g = lx.readOrEmpty(`readable_key_names.${e.keyName}`),
      f = n && g && "KEY_NONE" != e.keyName,
      v = Ge({
        resId: cx.read((e) => e.hangar.shared.Loadout("resId")),
        args: (0, wn.useMemo)(() => ({ slotId: e.id, slotType: Zf }), [e]),
      }),
      b = (0, wn.useMemo)(() => ({ disabled: t || void 0 === m?.imageName }), [m?.imageName, t]),
      x = ua(
        d.location.endsWith(Jf) ? "tankSetupConsumableSlot" : "tankSetupHangarConsumableSlot",
        (0, wn.useMemo)(
          () => ({
            intCD: e.intCD,
            slotType: Zf,
            fieldType: 1,
            installedSlotId: e.id,
            itemInstalledSetupIdx: e.itemInstalledSetupIdx,
            itemInstalledSetupSlotIdx: e.id,
            isMounted: e.installed,
            isMountedMoreThanOne: e.mountedMoreThanOne,
            emitterUID: window.subViews.get(cx.read((e) => e.hangar.shared.Consumables("resId")))
              .uid,
          }),
          [e],
        ),
        b,
      ),
      y = -1 !== e.intCD ? x : {};
    (0, wn.useEffect)(() => {
      e.installed || i.play("mount", { target: "loadout-panel:slot:consumable" });
    }, [e.installed, i]);
    const C = a(),
      j = null !== C.state.virtualItem;
    return (
      (0, wn.useEffect)(() => {
        C.item?.getAttribute("data-drop-area") === dx && _(u === e.id);
      }, [C.item, u, e.id]),
      (0, ir.jsxs)("div", {
        ...v,
        ...y,
        className: Qb,
        children: [
          (0, ir.jsx)(H, {
            className: qt(ex, t && tx, j && ax),
            classNames: { selectedOverlay: ox },
            size: Ab(h.value || qe.small),
            hovered: p,
            selected: s,
            disabled: t,
            "data-test-id": `equipmentSlot-${e.id}`,
            onClick: function (e) {
              !s && r && (r(), i.play("click", { target: "loadout-panel:slot", original: e }));
            },
            onMouseEnter: function () {
              (_(!0), j || i.play("mouse-enter", { target: "loadout-panel:slot:consumable" }));
            },
            onMouseLeave: function () {
              (void 0 !== u && C.item?.getAttribute("data-drop-area") === dx) || _(!1);
            },
            dataDropItem: e.id,
            children: (0, ir.jsx)(wb, {
              id: e.intCD,
              index: e.id,
              children: m?.imageName
                ? (0, ir.jsx)(Ub, {
                    undraggable: !c.computes.sectionDraggable(Zf),
                    itemId: e.id,
                    dataDropArea: dx,
                    children: (0, ir.jsx)(ae, {
                      name: m.imageName,
                      size: Tb(h.value || qe.small),
                      overlayType: Db(e.overlayType),
                    }),
                  })
                : (0, ir.jsx)(H.Empty, {}),
            }),
          }),
          f &&
            (0, ir.jsx)("div", {
              className: sx,
              children: (0, ir.jsx)("div", {
                className: nx,
                children: (0, ir.jsx)(pa, { text: g }),
              }),
            }),
          !e.installed &&
            (0, ir.jsx)(Jb, {
              onClick: () => l.unmount(e.intCD, e.id),
              className: qt(rx, j && ix),
            }),
        ],
      })
    );
  }),
  mx = "SpecializationType_9d3d37d7",
  px = "SpecializationType_icon_91ea8b3b",
  _x = "SpecializationType_icon__visible_ca41ac0a",
  hx = "SpecializationType_icon__active_f79ff1ce",
  gx = "stealth",
  fx = "survivability",
  vx = "firepower",
  bx = "mobility",
  xx = {
    [`${bx}On`]: (e) =>
      (0, ir.jsxs)("svg", {
        width: 48,
        height: 48,
        viewBox: "0 0 48 48",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        ...e,
        children: [
          (0, ir.jsx)("path", {
            d: "M26.4457 24.6023C26.4457 23.5263 25.5797 22.6608 24.5058 22.6608C23.4319 22.6608 22.5658 23.5263 22.5658 24.6023C22.5658 25.6784 23.4319 26.5439 24.5058 26.5439C24.7367 26.5439 24.9446 26.4971 25.1409 26.4269C29.5289 30.4152 30.6605 31 30.6605 31C30.6605 31 30.3603 29.4678 26.3533 25.1754C26.4111 24.9883 26.4573 24.8012 26.4573 24.5906L26.4457 24.6023ZM24.5058 25.2105C24.1594 25.2105 23.8822 24.9298 23.8822 24.5906C23.8822 24.2515 24.1594 23.9708 24.5058 23.9708C24.8522 23.9708 25.1293 24.2515 25.1293 24.5906C25.1293 24.9298 24.8522 25.2105 24.5058 25.2105ZM24.5058 17C20.3603 17 17 20.3099 17 24.3801C17 26.6374 18.0277 28.6491 19.6443 29.9942L19.8868 29.655C18.582 28.2865 17.7968 26.4035 17.8776 24.5088C18.0393 20.6725 21.5843 18.3216 25.291 18.9883C30.1986 19.8655 29.6212 24.7778 28.8707 26.7427L30.7067 28.5322C31.5266 27.3509 32 25.924 32 24.3801C32 20.2982 28.6397 17 24.4942 17H24.5058Z",
            fill: "url(#paint0_linear_64965_282433)",
          }),
          (0, ir.jsx)("defs", {
            children: (0, ir.jsxs)("linearGradient", {
              id: "paint0_linear_64965_282433",
              x1: 24.5,
              y1: 18.4318,
              x2: 24.5,
              y2: 27.1818,
              gradientUnits: "userSpaceOnUse",
              children: [
                (0, ir.jsx)("stop", { stopColor: "#EFE3D4" }),
                (0, ir.jsx)("stop", { offset: 1, stopColor: "#DEC8AD" }),
              ],
            }),
          }),
        ],
      }),
    [`${bx}Off`]: (e) =>
      (0, ir.jsx)("svg", {
        width: 48,
        height: 48,
        viewBox: "0 0 48 48",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        ...e,
        children: (0, ir.jsx)("path", {
          opacity: 0.7,
          d: "M26.4457 24.6023C26.4457 23.5263 25.5797 22.6608 24.5058 22.6608C23.4319 22.6608 22.5658 23.5263 22.5658 24.6023C22.5658 25.6784 23.4319 26.5439 24.5058 26.5439C24.7367 26.5439 24.9446 26.4971 25.1409 26.4269C29.5289 30.4152 30.6605 31 30.6605 31C30.6605 31 30.3603 29.4678 26.3533 25.1754C26.4111 24.9883 26.4573 24.8012 26.4573 24.5906L26.4457 24.6023ZM24.5058 25.2105C24.1594 25.2105 23.8822 24.9298 23.8822 24.5906C23.8822 24.2515 24.1594 23.9708 24.5058 23.9708C24.8522 23.9708 25.1293 24.2515 25.1293 24.5906C25.1293 24.9298 24.8522 25.2105 24.5058 25.2105ZM24.5058 17C20.3603 17 17 20.3099 17 24.3801C17 26.6374 18.0277 28.6491 19.6443 29.9942L19.8868 29.655C18.582 28.2865 17.7968 26.4035 17.8776 24.5088C18.0393 20.6725 21.5843 18.3216 25.291 18.9883C30.1986 19.8655 29.6212 24.7778 28.8707 26.7427L30.7067 28.5322C31.5266 27.3509 32 25.924 32 24.3801C32 20.2982 28.6397 17 24.4942 17H24.5058Z",
          fill: "#EEEDE9",
          fillOpacity: 0.9,
        }),
      }),
    [`${vx}On`]: (e) =>
      (0, ir.jsxs)("svg", {
        width: 48,
        height: 48,
        viewBox: "0 0 48 48",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        ...e,
        children: [
          (0, ir.jsx)("path", {
            d: "M22.95 21.2233L18.6917 17L17 18.7967L21.235 22.9967L22.9617 21.2233H22.95ZM30.9883 18.7967L29.2967 17L25.0383 21.2233L26.765 22.9967L31 18.7967H30.9883ZM25.0383 26.7767L29.2967 31L30.9883 29.2033L26.7533 25.0033L25.0267 26.7767H25.0383ZM17 29.2033L18.6917 31L22.95 26.7767L21.2233 25.0033L17 29.2033Z",
            fill: "url(#paint0_linear_64965_282431)",
          }),
          (0, ir.jsx)("defs", {
            children: (0, ir.jsxs)("linearGradient", {
              id: "paint0_linear_64965_282431",
              x1: 23.8939,
              y1: 18.4583,
              x2: 23.8939,
              y2: 30.7083,
              gradientUnits: "userSpaceOnUse",
              children: [
                (0, ir.jsx)("stop", { stopColor: "#FCF6EB" }),
                (0, ir.jsx)("stop", { offset: 1, stopColor: "#E1D3C1" }),
              ],
            }),
          }),
        ],
      }),
    [`${vx}Off`]: (e) =>
      (0, ir.jsx)("svg", {
        width: 48,
        height: 48,
        viewBox: "0 0 48 48",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        ...e,
        children: (0, ir.jsx)("g", {
          opacity: 0.7,
          children: (0, ir.jsx)("path", {
            d: "M22.95 21.2233L18.6917 17L17 18.7967L21.235 22.9967L22.9617 21.2233H22.95ZM30.9883 18.7967L29.2967 17L25.0383 21.2233L26.765 22.9967L31 18.7967H30.9883ZM25.0383 26.7767L29.2967 31L30.9883 29.2033L26.7533 25.0033L25.0267 26.7767H25.0383ZM17 29.2033L18.6917 31L22.95 26.7767L21.2233 25.0033L17 29.2033Z",
            fill: "#EEEDE9",
            fillOpacity: 0.9,
          }),
        }),
      }),
    [`${gx}On`]: (e) =>
      (0, ir.jsxs)("svg", {
        width: 50,
        height: 48,
        viewBox: "0 0 50 48",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        ...e,
        children: [
          (0, ir.jsx)("path", {
            d: "M25 18C20.0337 18 16 23.1051 16 24.006C16 24.7988 20.0337 30 25 30C29.9663 30 34 24.8589 34 23.994C34 23.1291 29.9663 18 25 18ZM25 28.6186C21.382 28.6186 17.7191 24.5826 17.7191 23.994C17.7191 23.3333 21.382 19.3694 25 19.3694C28.618 19.3694 32.2809 23.3574 32.2809 23.994C32.2809 24.6306 28.618 28.6186 25 28.6186ZM24.9888 20.2342C23.0787 20.2342 21.5281 21.9159 21.5281 23.982C21.5281 26.048 23.0787 27.7297 24.9888 27.7297C26.8989 27.7297 28.4607 26.048 28.4607 23.982C28.4607 21.9159 26.9101 20.2342 24.9888 20.2342Z",
            fill: "url(#paint0_linear_64965_282436)",
          }),
          (0, ir.jsx)("defs", {
            children: (0, ir.jsxs)("linearGradient", {
              id: "paint0_linear_64965_282436",
              x1: 25,
              y1: 19.2273,
              x2: 25,
              y2: 26.7273,
              gradientUnits: "userSpaceOnUse",
              children: [
                (0, ir.jsx)("stop", { stopColor: "#EFE3D4" }),
                (0, ir.jsx)("stop", { offset: 1, stopColor: "#DEC8AD" }),
              ],
            }),
          }),
        ],
      }),
    [`${gx}Off`]: (e) =>
      (0, ir.jsx)("svg", {
        width: 48,
        height: 48,
        viewBox: "0 0 48 48",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        ...e,
        children: (0, ir.jsx)("path", {
          opacity: 0.7,
          d: "M24 18C19.0337 18 15 23.1051 15 24.006C15 24.7988 19.0337 30 24 30C28.9663 30 33 24.8589 33 23.994C33 23.1291 28.9663 18 24 18ZM24 28.6186C20.382 28.6186 16.7191 24.5826 16.7191 23.994C16.7191 23.3333 20.382 19.3694 24 19.3694C27.618 19.3694 31.2809 23.3574 31.2809 23.994C31.2809 24.6306 27.618 28.6186 24 28.6186ZM23.9888 20.2342C22.0787 20.2342 20.5281 21.9159 20.5281 23.982C20.5281 26.048 22.0787 27.7297 23.9888 27.7297C25.8989 27.7297 27.4607 26.048 27.4607 23.982C27.4607 21.9159 25.9101 20.2342 23.9888 20.2342Z",
          fill: "#EEEDE9",
          fillOpacity: 0.9,
        }),
      }),
    [`${fx}On`]: (e) =>
      (0, ir.jsxs)("svg", {
        width: 48,
        height: 50,
        viewBox: "0 0 48 50",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        ...e,
        children: [
          (0, ir.jsx)("path", {
            opacity: 0.7,
            fillRule: "evenodd",
            clipRule: "evenodd",
            d: "M23.7379 24.2125V17.1528H25.2364V24.2125L31.8493 28.0304L31.1001 29.3281L24.4871 25.5101L17.8742 29.3281L17.125 28.0304L23.7379 24.2125Z",
            fill: "#B3AFAB",
          }),
          (0, ir.jsx)("path", {
            fillRule: "evenodd",
            clipRule: "evenodd",
            d: "M19.2494 20.755L24.4922 17.7302L29.7354 20.7552L24.4925 23.7799L19.2494 20.755ZM18.4995 22.0526V28.1021L23.7427 31.1271V25.0776L18.4995 22.0526ZM25.2423 31.1267L30.4848 28.1021V22.0531L25.2423 25.0776V31.1267ZM24.4922 16L31.9844 20.3224V28.9673L24.4922 33.2897L17 28.9673V20.3224L24.4922 16Z",
            fill: "url(#paint0_linear_64965_282432)",
          }),
          (0, ir.jsx)("defs", {
            children: (0, ir.jsxs)("linearGradient", {
              id: "paint0_linear_64965_282432",
              x1: 24.3787,
              y1: 17.801,
              x2: 24.3787,
              y2: 32.9295,
              gradientUnits: "userSpaceOnUse",
              children: [
                (0, ir.jsx)("stop", { stopColor: "#FCF6EB" }),
                (0, ir.jsx)("stop", { offset: 1, stopColor: "#E1D3C1" }),
              ],
            }),
          }),
        ],
      }),
    [`${fx}Off`]: (e) =>
      (0, ir.jsx)("svg", {
        width: 48,
        height: 48,
        viewBox: "0 0 48 48",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        ...e,
        children: (0, ir.jsxs)("g", {
          opacity: 0.7,
          children: [
            (0, ir.jsx)("path", {
              opacity: 0.7,
              fillRule: "evenodd",
              clipRule: "evenodd",
              d: "M23.7379 23.2125V16.1528H25.2364V23.2125L31.8493 27.0304L31.1001 28.3281L24.4871 24.5101L17.8742 28.3281L17.125 27.0304L23.7379 23.2125Z",
              fill: "#B3AFAB",
            }),
            (0, ir.jsx)("path", {
              fillRule: "evenodd",
              clipRule: "evenodd",
              d: "M19.2494 19.755L24.4922 16.7302L29.7354 19.7552L24.4925 22.7799L19.2494 19.755ZM18.4995 21.0526V27.1021L23.7427 30.1271V24.0776L18.4995 21.0526ZM25.2423 30.1267L30.4848 27.1021V21.0531L25.2423 24.0776V30.1267ZM24.4922 15L31.9844 19.3224V27.9673L24.4922 32.2897L17 27.9673V19.3224L24.4922 15Z",
              fill: "#EEEDE9",
              fillOpacity: 0.9,
            }),
          ],
        }),
      }),
  };
function yx({ specialization: e, active: t, classNames: a }) {
  const s = xx[`${e}On`],
    n = xx[`${e}Off`];
  if (s && n)
    return (0, ir.jsxs)("div", {
      className: qt(mx, a?.base),
      children: [
        (0, ir.jsx)(s, { className: qt(px, hx, t && _x, a?.activeIcon) }),
        (0, ir.jsx)(n, { className: qt(px, !t && _x, a?.inactiveIcon) }),
      ],
    });
  console.error(`Unknown specialization type ${e}`);
}
var Cx = "Specialization_border_1d1ddf4e",
  jx = "Specialization_borderImage_2bbc40a2",
  wx = "Specialization_576f60ad",
  Nx = "Specialization_base__button_e1e80f41",
  Ix = "Specialization_border__visible_2df74c11",
  kx = "Specialization_borderImage__visible_258796cf",
  Sx = "Specialization_icon_453cdca5",
  Px = "Specialization_base__disabled_12d00a3f",
  Ex = "Specialization_base__active_12d00a3f",
  Mx = ls("Specialization"),
  Lx = $s(function ({ specialization: e, className: t, id: a, disabled: s = !1 }) {
    const n = kt(),
      { controls: r } = Pv(),
      i = Os().location.includes("/loadout"),
      o = e.dynamic && i,
      l = (0, wn.useRef)(a);
    (0, wn.useEffect)(() => {
      if (l.current !== a)
        return (
          (l.current = a),
          e.active
            ? _(() => n.play("on", { target: "loadout-panel:slot:equipment:specialization" }))
            : void 0
        );
    }, [n, e.active, a]);
    const c = Je(
      "hangarSlotSpec",
      (0, wn.useMemo)(() => [e.type, e.dynamic, e.clickable], [e]),
    );
    return (0, ir.jsxs)(Mx, {
      className: qt(wx, o && Nx, s && Px, e.active && Ex, t),
      onClick: function (e) {
        (c.onClick(),
          o &&
            (n.play("click", { target: "loadout:panel:equipment:specialization", original: e }),
            r.openSlotSpecDialog()));
      },
      onMouseEnter: function (e) {
        (c.onMouseEnter(e),
          o &&
            n.play("mouse-enter", {
              target: "loadout:panel:equipment:specialization",
              original: e,
            }));
      },
      onMouseLeave: c.onMouseLeave,
      children: [
        (0, ir.jsx)("div", { className: qt(Cx, o && Ix) }),
        (0, ir.jsx)("div", { className: qt(jx, o && kx) }),
        (0, ir.jsx)(yx, { specialization: e.type, active: e.active, classNames: { base: Sx } }),
      ],
    });
  }),
  Ax = "Equipment_cd6073b3",
  Tx = "Equipment_slot_cd6073b3",
  Dx = "Equipment_slot__disabled_13198c7d",
  Bx = "Equipment_slot__grabbing_49feaf7f",
  Ox = "Equipment_specialization_95709e3f",
  Vx = "Equipment_unmountButton_7376ff29",
  Rx = "Equipment_unmountButton__hidden_f9f46440",
  Hx = "Equipment_selectedOverlay_866b638b",
  $x = Bt.resolve("aliases"),
  zx = `${Wf}DropArea`;
function Fx(e) {
  switch (e) {
    case ev.Mobility:
      return "loadout-panel:slot:equipment:specialization:mobility";
    case ev.Firepower:
      return "loadout-panel:slot:equipment:specialization:firepower";
    case ev.Stealth:
      return "loadout-panel:slot:equipment:specialization:stealth";
    case ev.Survivability:
      return "loadout-panel:slot:equipment:specialization:survivability";
    default:
      return (console.error("Unknown specialization type:", e), "");
  }
}
var Wx = $s(function ({ slot: e, disabled: t, selected: s, onClick: n }) {
    const { breakpoint: r } = Tt(),
      { controls: i } = lb(),
      { model: o } = Pv(),
      [l, c] = (0, wn.useState)(!1),
      d = kt(),
      u = Os(),
      m = Rb(),
      p = sa(
        { value: qe.small },
        { large: { value: qe.large }, extraLarge: { value: qe.extraLarge } },
      ),
      _ = Ge({
        resId: $x.read((e) => e.hangar.shared.Loadout("resId")),
        args: (0, wn.useMemo)(() => ({ slotId: e.id, slotType: Wf }), [e]),
      }),
      h = (0, wn.useMemo)(() => ({ disabled: t || -1 === e?.intCD }), [e?.intCD, t]),
      g = ua(
        u.location.endsWith(Kf)
          ? "tankSetupOptionalDeviceSlotWW"
          : "tankSetupHangarOptionalDeviceSlot",
        (0, wn.useMemo)(
          () => ({
            intCD: e.intCD,
            slotType: Wf,
            installedSlotId: e.id,
            isMounted: e.installed,
            fieldType: 1,
            itemInstalledSetupIdx: e.itemInstalledSetupIdx,
            itemInstalledSetupSlotIdx: e.id,
            isMountedMoreThanOne: e.mountedMoreThanOne,
            emitterUID: window.subViews.get($x.read((e) => e.hangar.shared.Equipments("resId")))
              .uid,
          }),
          [e],
        ),
        h,
      ),
      f = -1 !== e.intCD ? g : {},
      v = a(),
      b = null !== v.state.virtualItem;
    return (
      (0, wn.useEffect)(() => {
        e.installed || d.play("mount", { target: "loadout-panel:slot:equipment" });
      }, [e.installed, d]),
      (0, wn.useEffect)(() => {
        (b && _?.onMouseLeave(), !b && void 0 !== m && l && _?.onMouseEnter(null));
      }, [m, b, l, _]),
      (0, wn.useEffect)(() => {
        v.item?.getAttribute("data-drop-area") === zx && c(m === e.id);
      }, [v.item, m, e.id]),
      (0, ir.jsxs)("div", {
        className: Ax,
        children: [
          (0, ir.jsx)("div", {
            ...f,
            onMouseEnter: function (e) {
              (t || c(!0),
                b ||
                  (t ||
                    d.play("mouse-enter", { target: "loadout-panel:slot:equipment", original: e }),
                  _?.onMouseEnter(e)));
            },
            onMouseLeave: function () {
              ((void 0 !== m && v.item?.getAttribute("data-drop-area") === zx) || c(!1),
                _?.onMouseLeave());
            },
            children: (0, ir.jsx)(H, {
              className: qt(Tx, t && Dx, b && Bx),
              classNames: { selectedOverlay: Hx },
              size: Ab(p.value || qe.small),
              hovered: l,
              disabled: t,
              onClick: function (t) {
                !s &&
                  n &&
                  (n(),
                  d.play("click", { target: "loadout-panel:slot", original: t }),
                  e.specialization?.type &&
                    u.location.includes("/loadout") &&
                    d.play("click", { target: Fx(e.specialization.type), original: t }),
                  _?.onClick());
              },
              selected: s,
              "data-test-id": `deviceSlot-${e.id}`,
              dataDropItem: e.id,
              children: (0, ir.jsx)(wb, {
                index: e.id,
                id: e.intCD,
                children: e.imageName
                  ? (0, ir.jsx)(Ub, {
                      undraggable: !o.computes.sectionDraggable(Wf),
                      itemId: e.id,
                      dataDropArea: zx,
                      children: (0, ir.jsx)(ae, {
                        name: e.imageName,
                        size: Tb(r.name),
                        level: e.level,
                        overlayType: Db(e.overlayType),
                      }),
                    })
                  : (0, ir.jsx)(H.Empty, {}),
              }),
            }),
          }),
          e.specialization &&
            (0, ir.jsx)(Lx, {
              specialization: e.specialization,
              className: Ox,
              id: e.intCD,
              disabled: t,
            }),
          !e.installed &&
            (0, ir.jsx)(Jb, {
              onClick: () => i.unmount(e.intCD, e.id),
              className: qt(Vx, b && Rx),
            }),
        ],
      })
    );
  }),
  qx = "Instuction_ab7d27c7",
  Zx = "Instuction_slot_ab7d27c7",
  Gx = "Instuction_slot__disabled_179c0b6b",
  Ux = "Instuction_warningImage_138cc840",
  Kx = "Instuction_warningImage__disabled_7d252f0",
  Xx = "Instuction_selectedOverlay_f19fc301",
  Yx = "Instuction_item_e5ebc3b8",
  Jx = "Instuction_item__withAttention_80199f58",
  Qx = Bt.resolve("aliases");
function ey(e) {
  switch (e) {
    case tv:
      return "loadout-panel:slot:instruction:gunner_smoothTurret-crew_instruction";
    case av:
      return "loadout-panel:slot:instruction:driver_virtuoso-crew_instruction";
    case sv:
      return "loadout-panel:slot:instruction:driver_smoothDriving-crew_instruction";
    case nv:
      return "loadout-panel:slot:instruction:fireFighting-crew_instruction";
    case rv:
      return "loadout-panel:slot:instruction:naturalCover-crew_instruction";
    case iv:
      return "loadout-panel:slot:instruction:gunner_rancorous-crew_instruction";
    case ov:
      return "loadout-panel:slot:instruction:loader_pedant-crew_instruction";
    case lv:
      return "loadout-panel:slot:instruction:commander_practical-crew_instruction";
    case cv:
      return "loadout-panel:slot:instruction:commander_enemyShotPredictor-crew_instruction";
    default:
      return (console.error("Unknown crew instruction type:", e), "");
  }
}
var ty = $s(({ slot: e, disabled: t, selected: a, onClick: s }) => {
    const { model: n, controls: r } = ub(),
      i = a ? n.computes.instructionById(e.intCD) : e,
      [o, l] = (0, wn.useState)(!1),
      c = kt(),
      d = Os(),
      u = sa(
        { value: qe.small },
        { large: { value: qe.large }, extraLarge: { value: qe.extraLarge } },
      );
    const m = Ge({
        resId: Qx.read((e) => e.hangar.shared.Loadout("resId")),
        args: (0, wn.useMemo)(() => ({ slotId: e.id, slotType: Gf }), [e]),
      }),
      p = (0, wn.useMemo)(() => ({ disabled: t || void 0 === i?.imageName }), [i?.imageName, t]),
      _ = ua(
        d.location.endsWith(Xf) ? "tankSetupBattleBoosterSlot" : "tankSetupHangarBattleBoosterSlot",
        (0, wn.useMemo)(
          () => ({
            intCD: e.intCD,
            slotType: Gf,
            fieldType: 1,
            installedSlotId: e.id,
            itemInstalledSetupIdx: e.itemInstalledSetupIdx,
            itemInstalledSetupSlotIdx: e.id,
            isMounted: e.installed,
            isMountedMoreThanOne: e.mountedMoreThanOne,
            emitterUID: window.subViews.get(Qx.read((e) => e.hangar.shared.Instructions("resId")))
              .uid,
          }),
          [e],
        ),
        p,
      ),
      h = -1 !== e.intCD ? _ : {};
    return (
      (0, wn.useEffect)(() => {
        e.installed ||
          (c.play("mount", { target: "loadout-panel:slot:instruction" }),
          i?.imageName &&
            "battleBoosterReplace" === e.overlayType &&
            c.play("on", { target: ey(i.imageName) }),
          e?.withAttention && c.play("warn", { target: "loadout-panel:slot:instruction" }));
      }, [i?.imageName, e.installed, e.overlayType, e?.withAttention, c]),
      (0, ir.jsxs)("div", {
        ...m,
        ...h,
        className: qx,
        children: [
          (0, ir.jsx)(H, {
            className: qt(Zx, t && Gx),
            classNames: { selectedOverlay: Xx },
            onMouseEnter: function (e) {
              (l(!0),
                c.play("mouse-enter", { target: "loadout-panel:slot:instruction", original: e }));
            },
            onMouseLeave: () => l(!1),
            onClick: function (e) {
              !a && s && (s(), c.play("click", { target: "loadout-panel:slot", original: e }));
            },
            hovered: o,
            selected: a,
            disabled: t,
            size: Ab(u.value || qe.small),
            "data-test-id": `instructionSlot-${e.id}`,
            children:
              i?.imageName &&
              (0, ir.jsx)(ae, {
                className: qt(Yx, e.withAttention && Jx),
                name: i.imageName,
                size: Tb(u.value || qe.small),
                overlayType: Db(e?.overlayType),
              }),
          }),
          i?.imageName &&
            e.withAttention &&
            (0, ir.jsx)(mt, {
              width: "48rem",
              height: "48rem",
              path: "loadout.alert_48",
              className: qt(Ux, t && Kx),
            }),
          !e.installed && (0, ir.jsx)(Jb, { onClick: () => r.unmount(e.intCD, e.id) }),
        ],
      })
    );
  }),
  ay = "Shell_hoverOverlay_714f24ee",
  sy = "Shell_4f8ed17c",
  ny = "Shell_icon_229c2d6f",
  ry = "Shell_base__locked_7aaeeab0",
  iy = "Shell_base__selected_7aaeeab0",
  oy = "Shell_icon__dragging_7aaeeab0",
  ly = "Shell_container_cd11209e",
  cy = "Shell_container__key_d0643ec3",
  dy = "Shell_container__count_25e66fc6",
  uy = "Shell_container__disabled_d9eea9c4",
  my = "Shell_text_d3fedf21",
  py = "Shell_text__empty_7aaeeab0",
  _y = "Shell_text__disabled_7aaeeab0",
  hy = "Shell_shellMechanic_9bc785c8",
  gy = "Shell_shellMechanicPosition_bbe64f90",
  fy = "x20x20",
  vy = "x24x24",
  by = "x40x40";
function xy({ mechanic: e, className: t }) {
  const a = Nt(sa({ size: fy }, { extraLarge: { size: vy } }).size, by);
  return (0, ir.jsx)("div", {
    className: qt(hy, t),
    style: {
      backgroundImage: `url(R.images.gui.maps.icons.loadout.shell_mechanics.${e.name}.${a}.loadout_panel_icon)`,
    },
  });
}
var yy = Bt.resolve("aliases"),
  Cy = "small",
  jy = "x64x64",
  wy = "medium",
  Ny = $s(function ({
    disabled: e = !1,
    selected: t = !1,
    withKey: s = !1,
    empty: n = !0,
    className: r,
    slot: i,
    shellsCounts: o,
  }) {
    const { model: l } = yb(),
      c = Os(),
      d = void 0 !== a().item?.getAttribute("data-drop-item"),
      u = Ge({
        resId: yy.read((e) => e.hangar.shared.Loadout("resId")),
        args: (0, wn.useMemo)(() => ({ slotId: i.id, slotType: qf }), [i.id]),
      }),
      m = sa({ value: Cy }, { large: { value: jy }, extraLarge: { value: wy } }).value,
      p = (0, wn.useMemo)(() => ({ disabled: e }), [e]),
      _ = ua(
        c.location.endsWith(Yf) ? "tankSetupShellItem" : "tankSetupHangarShellSlot",
        (0, wn.useMemo)(
          () => ({
            intCD: i.intCD,
            slotType: qf,
            fieldType: 1,
            installedSlotId: i.id,
            itemInstalledSetupIdx: i.itemInstalledSetupIdx,
            itemInstalledSetupSlotIdx: i.id,
            isMounted: i.installed,
            isMountedMoreThanOne: i.mountedMoreThanOne,
            emitterUID: tt(yy.read((e) => e.hangar.shared.Shells("resId"))).uid,
            shellsCounts: o,
          }),
          [i, o],
        ),
        p,
      ),
      h = t ? l.computes.shell(i.id) : i;
    if (!h) return;
    const g = Bt.resolve("strings").readOrEmpty(`readable_key_names.${i.keyName}`),
      f = s && g && "KEY_NONE" !== i.keyName;
    return (0, ir.jsxs)("div", {
      ...u,
      ..._,
      className: qt(sy, d && ry, t && iy, r),
      "data-test-id": `shellSlot-${i.id}`,
      children: [
        f &&
          (0, ir.jsx)("div", {
            className: qt(ly, cy),
            children: (0, ir.jsx)("div", { className: my, children: (0, ir.jsx)(pa, { text: g }) }),
          }),
        (0, ir.jsxs)(wb, {
          id: i.intCD,
          index: i.id,
          children: [
            (0, ir.jsx)(Ub, {
              undraggable: !t,
              itemId: i.id,
              dataDropArea: "shellsDropArea",
              children: (0, ir.jsxs)(mt, {
                path: `shell.${m}.${i.imageName}`,
                className: ny,
                children: [
                  (0, ir.jsx)("div", { className: ay }),
                  h.mainMechanic &&
                    !bb.includes(h.mainMechanic.name) &&
                    (0, ir.jsx)(xy, { mechanic: h.mainMechanic, className: gy }),
                ],
              }),
            }),
            void 0 !== h.count && (0, ir.jsx)(Iy, { count: h.count, empty: n, disabled: e }),
          ],
        }),
      ],
    });
  }),
  Iy = function ({ count: e, empty: t, disabled: a }) {
    return (0, ir.jsx)("div", {
      className: qt(ly, dy, a && uy),
      children: (0, ir.jsx)("div", { className: qt(my, a && _y, t && py), children: e }),
    });
  },
  ky = {
    "media-wrapper": "Shells_media-wrapper_2b3abaa5",
    root: "Shells_root_2b3abaa5",
    warningOverlay: "Shells_warningOverlay_caf70c8d",
    warningOverlayPattern: "Shells_warningOverlayPattern_1ee78337",
    base: "Shells_31052845",
    slot: "Shells_slot_b00f7c4f",
    slot__customBackground: "Shells_slot__customBackground_c8785d51",
    shell: "Shells_shell_6d8f9392",
    content: "Shells_content_8e80e668",
    warningOverlay__hover: "Shells_warningOverlay__hover_2b3abaa5",
    selectedOverlay: "Shells_selectedOverlay_3e68bca2",
    selectedSlotOverlay: "Shells_selectedSlotOverlay_b0aea0d4",
  };
function Sy({ hovered: e, selected: t }) {
  return (0, ir.jsxs)(ir.Fragment, {
    children: [
      t && (0, ir.jsx)("div", { className: ky.selectedOverlay }),
      (0, ir.jsx)(mt, {
        fit: "cover",
        path: "loadout.shells_warning_glow",
        className: ky.warningGlow,
      }),
      (0, ir.jsx)("div", { className: qt(ky.warningOverlay, e && !t && ky.warningOverlay__hover) }),
    ],
  });
}
function Py({
  shells: e,
  section: t,
  groupId: a,
  withKey: s = !1,
  disabled: n = !1,
  selected: r = !1,
  onClick: i,
}) {
  const [o, l] = (0, wn.useState)(!1),
    c = kt(),
    d = sa(
      { value: qe.small },
      { large: { value: qe.large }, extraLarge: { value: qe.extraLarge } },
    ),
    u = (0, wn.useMemo)(() => e.map((e) => ({ intCD: e.intCD, count: e.count })), [e]),
    m = !e.some((e) => e.count && e.count > 0);
  return (0, ir.jsxs)(H, {
    classNames: {
      slot: qt(ky.slot, t.warning && !n && ky.slot__customBackground),
      content: ky.content,
      selectedOverlay: ky.selectedSlotOverlay,
    },
    size: Ab(d.value || qe.small),
    hovered: o && !n && !t.warning,
    selected: r && !t.warning,
    disabled: n,
    onClick: function (e) {
      r ||
        n ||
        !i ||
        (i(t.type, { slotIndex: 0, groupId: a, sectionName: t.name }),
        c.play("click", { target: "loadout-panel:slot", original: e }));
    },
    onMouseEnter: function () {
      (l(!0), n || r || c.play("mouse-enter", { target: "loadout-panel:slot:shells" }));
    },
    onMouseLeave: () => l(!1),
    children: [
      t.warning && (0, ir.jsx)(Sy, { hovered: o && !n, selected: r }),
      e.map((e) =>
        (0, ir.jsx)(
          Ny,
          {
            className: ky.shell,
            selected: r,
            disabled: n,
            withKey: s,
            slot: e,
            empty: m,
            shellsCounts: u,
          },
          e.id,
        ),
      ),
      t.warning && (0, ir.jsx)("div", { className: ky.warningOverlay }),
    ],
  });
}
var Ey = $s(function ({
    groupIndex: e,
    sectionIndex: t,
    withKey: a,
    disabled: s,
    selected: n,
    onClick: r,
  }) {
    const { model: i } = Pv(),
      { controls: o } = yb(),
      l = i.computes.sectionByIndex(e, t),
      c = i.computes.groupByIndex(e),
      d = sa({ value: Cy }, { large: { value: jy }, extraLarge: { value: wy } }).value;
    if (!l) return null;
    const u = Wa(l.slots ?? [], (e) => e.intCD > 0);
    return (0, ir.jsx)("div", {
      className: ky.base,
      children: (0, ir.jsx)(Fb, {
        dataDropArea: `${qf}DropArea`,
        onDrop: (e, t) => o.swapSlots({ leftID: e, rightID: t }),
        renderDraggingItem: (e) =>
          (0, ir.jsxs)(mt, {
            path: `shell.${d}.${u[e].imageName}`,
            className: qt(ny, oy),
            children: [
              (0, ir.jsx)("div", { className: ay }),
              u[e]?.mainMechanic &&
                !bb.includes(u[e].mainMechanic.name) &&
                (0, ir.jsx)(xy, { mechanic: u[e].mainMechanic, className: gy }),
            ],
          }),
        children: (0, ir.jsx)(Py, {
          shells: u,
          section: l,
          groupId: c.id,
          withKey: a,
          disabled: s,
          selected: n,
          onClick: r,
        }),
      }),
    });
  }),
  My = "Divider_44f20b3a",
  Ly = "Divider_dividerImage_9dcc5cfc";
function Ay({ className: e }) {
  return (0, ir.jsx)("div", {
    className: qt(My, e),
    children: (0, ir.jsx)(mt, {
      path: "loadout.panel_border",
      repeat: "repeat",
      fit: "auto",
      width: "100%",
      height: "100%",
      className: Ly,
    }),
  });
}
var Ty = $s(function ({
    index: e,
    sectionType: t,
    groupIndex: a,
    sectionIndex: s,
    slotToComponent: n,
    onClick: r,
  }) {
    const { model: i } = Pv(),
      o = i.disabled.get(),
      l = i.computes.isSlotSelected(e, t),
      c = i.computes.slotByIndex(a, s, e);
    if (void 0 === c) return null;
    const d = (function ({ slotToComponent: e = Zy, sectionType: t = "default" }) {
      return e[t] ?? e.default;
    })({ slotToComponent: n, sectionType: t });
    return d
      ? (0, ir.jsx)(d, {
          slot: c,
          disabled: o,
          selected: l,
          withKey: t === Zf && i.computes.isSectionSelected(t),
          onClick: r,
        })
      : null;
  }),
  Dy = "AmmunitionPanel_border_5210db3e",
  By = "AmmunitionPanel_borderImage_a7e374e",
  Oy = "AmmunitionPanel_ammunitionPanel_1e2712ac",
  Vy = "AmmunitionPanel_group_a19909f2",
  Ry = "AmmunitionPanel_section_60fd0117",
  Hy = "AmmunitionPanel_section__battleBoosters_7bbb51d8",
  $y = "AmmunitionPanel_presetWrapper_8dedcfb5",
  zy = "AmmunitionPanel_slots_d69454c1",
  Fy = $s(function ({ groupIndex: e, sectionIndex: t, slotToComponent: a, onClick: s }) {
    const { controls: n } = ab(),
      { controls: r } = lb(),
      { breakpoint: i } = Tt(),
      o = sa(
        { value: qe.small },
        { large: { value: qe.large }, extraLarge: { value: qe.extraLarge } },
      ),
      { model: l } = Pv(),
      c = l.computes.sectionByIndex(e, t),
      d = l.computes.groupByIndex(e);
    return c && d
      ? (0, ir.jsx)("div", {
          className: zy,
          children: (0, ir.jsx)(Fb, {
            dataDropArea: `${c.type}DropArea`,
            onDrop: (e, t) => {
              c.type === Zf
                ? n.swapSlots({ leftID: t, rightID: e })
                : c.type === Wf && r.swapSlots({ leftID: t, rightID: e });
            },
            renderDraggingItem: (e) => {
              const t = c.slots[e];
              if (t)
                return c.type === Zf
                  ? (0, ir.jsx)(ae, {
                      name: t.imageName,
                      size: Tb(o.value || qe.small),
                      overlayType: Db(t.overlayType),
                    })
                  : c.type === Wf
                    ? (0, ir.jsx)(ae, {
                        name: t.imageName,
                        size: Tb(i.name),
                        level: t.level,
                        overlayType: Db(t.overlayType),
                      })
                    : void 0;
            },
            children: (0, ir.jsx)("div", {
              style: { display: "flex" },
              children: c.slots.map((n, r) =>
                (0, ir.jsxs)(
                  wn.Fragment,
                  {
                    children: [
                      r > 0 && (0, ir.jsx)(Ay, {}),
                      (0, ir.jsx)(Ty, {
                        index: r,
                        sectionType: c.type,
                        groupIndex: e,
                        sectionIndex: t,
                        slotToComponent: a,
                        onClick: () =>
                          s?.(c.type, { slotIndex: n.id, groupId: d.id, sectionName: c.name }),
                      }),
                    ],
                  },
                  n.id,
                ),
              ),
            }),
          }),
        })
      : null;
  }),
  Wy = Bt.resolve("aliases"),
  qy = { [qf]: Ey, default: Fy },
  Zy = { [Zf]: ux, [Gf]: ty, [Wf]: Wx },
  Gy = (e) => ({ options: { rootId: e } }),
  Uy = {
    providersData: [
      { provider: tb, props: Gy(Wy.read((e) => e.hangar.shared.Consumables("resId"))) },
      { provider: db, props: Gy(Wy.read((e) => e.hangar.shared.Instructions("resId"))) },
      { provider: ob, props: Gy(Wy.read((e) => e.hangar.shared.Equipments("resId"))) },
      {
        provider: Sv,
        props: {
          options: { rootId: Wy.read((e) => e.hangar.shared.Loadout("resId")) },
          initial: {},
        },
      },
      { provider: xb, props: Gy(Wy.read((e) => e.hangar.shared.Shells("resId"))) },
    ],
    sectionToComponent: qy,
    slotToComponent: Zy,
  },
  Ky = (0, wn.createContext)(Uy);
function Xy({
  sectionToComponent: e = Uy.sectionToComponent,
  slotToComponent: t = Uy.slotToComponent,
  providersData: a = Uy.providersData,
  children: s,
}) {
  const n = (0, wn.useMemo)(() => ({ sectionToComponent: e, slotToComponent: t }), [e, t]),
    r = new ss().add(Vb).addWithProps(Ky.Provider, { value: n });
  return (
    a.forEach((e) => {
      void 0 === e.props ? r.add(e.provider) : r.addWithProps(e.provider, e.props);
    }),
    r.render(s)
  );
}
var Yy = $s(function ({ index: e, vehicleId: t, groupIndex: a, onSectionClick: s }) {
    const n = (0, wn.useContext)(Ky),
      { model: r } = Pv(),
      i = r.disabled.get(),
      o = r.computes.sectionByIndex(a, e),
      l = Pt((e, t) => {
        const a = r.computes.isSectionSelected(e);
        (!s && a) || s?.(e, t);
      }),
      c = kt(),
      d = (0, wn.useMemo)(() => {
        function e() {
          c.play("swipe", { target: "loadout-panel:ammunition_panel:section" });
        }
        return o
          ? {
              idToSlot: o.slots.reduce((e, t) => (t.intCD < 0 || (e[t.intCD] = t.id), e), {}),
              type: o.type,
              vehicleId: t,
              onSwiped: Ta(30, e),
            }
          : { idToSlot: {}, onSwiped: e };
      }, [o, c, t]);
    if (void 0 === o) return null;
    const u = (function ({ sectionToComponent: e = qy, sectionType: t = "default" }) {
      return e[t] ?? e.default;
    })({ sectionToComponent: n.sectionToComponent, sectionType: o.type });
    return (0, ir.jsxs)("div", {
      className: qt(Ry, o.type === Gf && Hy),
      children: [
        (0, ir.jsx)("div", { className: Dy }),
        (0, ir.jsx)("div", { className: By }),
        u &&
          (0, ir.jsx)(Cb.Provider, {
            value: d,
            children: (0, ir.jsx)(u, {
              groupIndex: a,
              sectionIndex: e,
              withKey: r.computes.isSectionSelected(o.type),
              disabled: i,
              selected: r.computes.isSectionSelected(o.type),
              onClick: l,
              slotToComponent: n.slotToComponent,
            }),
          }),
      ],
    });
  }),
  Jy = "field",
  Qy = "progression",
  eC = $s(function ({ className: e, onSectionClick: t, vehicleId: a }) {
    const { model: s, controls: n } = Pv(),
      r = s.computes.groups(),
      i = s.hasVehSkillTree.get() ? Qy : Jy;
    return (0, ir.jsx)("div", {
      className: qt(Oy, e),
      children: r.map(
        (
          {
            id: e,
            sections: r,
            currentIndex: o,
            totalCount: l,
            states: c,
            switchEnabled: d,
            prebattleSwitchDisabled: u,
          },
          m,
        ) =>
          (0, ir.jsxs)(
            "div",
            {
              className: Vy,
              children: [
                Ma(
                  r,
                  (e) => e.slots.length > 0,
                  (e, s) =>
                    (0, ir.jsx)(
                      Yy,
                      { index: s, groupIndex: m, vehicleId: a, onSectionClick: t },
                      `${s}-${o}`,
                    ),
                ),
                d &&
                  l > 1 &&
                  (0, ir.jsx)(Hv, {
                    groupId: e,
                    modifier: i,
                    currentIndex: o,
                    onSwitch: n.changePreset,
                    itemStates: c,
                    disabled: s.disabled.get(),
                    prebattleSwitchDisabled: u,
                    className: $y,
                  }),
              ],
            },
            e,
          ),
      ),
    });
  }),
  tC = (e) =>
    (0, ir.jsxs)("svg", {
      width: 14,
      height: 14,
      viewBox: "0 0 14 14",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      ...e,
      children: [
        (0, ir.jsx)("path", {
          d: "M10.3616 4.55671L8.60388 1.26575L8.88511 0.928219L8.32265 0L7.8305 0.506301V1.26575L7.19773 1.85644V4.72548L8.32265 6.16L10.3616 4.55671Z",
          fill: "#B3AFAB",
        }),
        (0, ir.jsx)("path", {
          d: "M12.0226 5.6L14 9.24L11.7062 11.0133L10.4407 9.42666V6.25333L11.1525 5.6V4.75999L11.7062 4.2L12.339 5.22666L12.0226 5.6Z",
          fill: "#B3AFAB",
        }),
        (0, ir.jsx)("path", {
          d: "M1.9774 5.6L0 9.24L2.29379 11.0133L3.55932 9.42666V6.25333L2.84746 5.6V4.76L2.29379 4.2L1.66102 5.22666L1.9774 5.6Z",
          fill: "#B3AFAB",
        }),
        (0, ir.jsx)("path", {
          d: "M5.159 1.26575L3.40131 4.55671L5.44023 6.16L6.56515 4.72548V1.85644L5.93238 1.26575V0.506301L5.44023 0L4.87777 0.928219L5.159 1.26575Z",
          fill: "#B3AFAB",
        }),
        (0, ir.jsx)("path", {
          d: "M4.61172 9.62923L2.95227 12.2331L4.90032 14L6.05472 13.2899H8.03062L9.18872 14L11.143 12.2331L9.47824 9.62923L8.53729 7.58333H5.54967L4.61172 9.62923Z",
          fill: "#B3AFAB",
        }),
      ],
    }),
  aC = "DogPaw_84e7ee48",
  sC = "DogPaw_icon_5261d625",
  nC = Bt.resolve("strings");
function rC({ onClick: e }) {
  const t = Cs({ body: nC.readOrEmpty("crew.dogPawTooltip.details.body") });
  return (0, ir.jsx)(n, {
    ...t,
    theme: n.themes.secondary,
    size: n.sizes.small,
    className: aC,
    onClick: function () {
      (t?.onClick(), e());
    },
    children: (0, ir.jsx)(tC, { className: sC }),
  });
}
var iC = "NoTankmanBackground_e7a5353b",
  oC = "NoTankmanBackground_base__hover_be4aa02",
  lC = "NoTankmanBackground_selectedOverlay_6eff1022",
  cC = "NoTankmanBackground_selectedOverlayPattern_313f5cd4",
  dC = "NoTankmanBackground_pattern_f007ac5a";
function uC({ hover: e, selected: t }) {
  return (0, ir.jsxs)("div", {
    className: qt(iC, e && oC),
    children: [
      t &&
        (0, ir.jsxs)(ir.Fragment, {
          children: [(0, ir.jsx)("div", { className: lC }), (0, ir.jsx)("div", { className: cC })],
        }),
      (0, ir.jsx)(mt, { path: "loadout.crew.no_tankman_pattern", className: dC }),
    ],
  });
}
var mC = {
    "media-wrapper": "Tankman_media-wrapper_ca952550",
    root: "Tankman_root_ca952550",
    disabledOverlay: "Tankman_disabledOverlay_499f6513",
    selectedOverlay: "Tankman_selectedOverlay_4ea49654",
    selectedOverlayPattern: "Tankman_selectedOverlayPattern_3198d61b",
    warningOverlay: "Tankman_warningOverlay_cb2d69fe",
    noTankmanOverlay: "Tankman_noTankmanOverlay_6949c1e9",
    warningGlow: "Tankman_warningGlow_89019411",
    content: "Tankman_content_4548f2cf",
    base: "Tankman_29fe409a",
    base__noTankman: "Tankman_base__noTankman_ca952550",
    base__warning: "Tankman_base__warning_ca952550",
    base__selected: "Tankman_base__selected_827ddd42",
    base__hover: "Tankman_base__hover_836d326d",
    base__disabled: "Tankman_base__disabled_69c04b96",
    content__disabled: "Tankman_content__disabled_4f56139c",
    content__disabledWarning: "Tankman_content__disabledWarning_19fa3b76",
  },
  pC = "disabled",
  _C = "warning",
  hC = "noTankman",
  gC = "selected",
  fC = "default";
function vC({ skinId: e, customizedSkin: t }) {
  return e
    ? t
      ? `tankmen.icons.big.crewSkins.${xt(e)}`
      : `tankmen.icons.big.${xt(e)}`
    : "loadout.crew.no_tankman_red";
}
var bC = ls("Tankman", mC.base),
  xC = (0, wn.memo)(function ({
    skinId: e,
    customizedSkin: t,
    disabled: a,
    selected: s,
    warning: n,
    noTankman: r,
    hovered: i,
    className: o,
    ...l
  }) {
    const c = a ? pC : r ? hC : n ? _C : s ? gC : fC,
      d = !e;
    return (0, ir.jsxs)(bC, {
      ...l,
      className: qt(o, mC[`base__${c}`], i && !a && e && mC.base__hover),
      children: [
        a && (0, ir.jsx)("div", { className: mC.disabledOverlay }),
        s &&
          (0, ir.jsxs)(ir.Fragment, {
            children: [
              (0, ir.jsx)("div", { className: mC.selectedOverlay }),
              (0, ir.jsx)("div", { className: mC.selectedOverlayPattern }),
            ],
          }),
        n && (0, ir.jsx)("div", { className: mC.warningOverlay }),
        d && !a && (0, ir.jsx)(uC, { hover: i, selected: s }),
        (0, ir.jsx)(mt, {
          fit: "cover",
          className: qt(
            mC.content,
            a && (n || !e ? mC.content__disabledWarning : mC.content__disabled),
          ),
          path: vC({ skinId: e, customizedSkin: t }),
        }),
        d && !a && (0, ir.jsx)("div", { className: mC.noTankmanOverlay }),
        n &&
          (0, ir.jsx)(mt, {
            className: mC.warningGlow,
            fit: "cover",
            path: "loadout.crew.alert_glow",
          }),
      ],
    });
  }),
  yC = "Slot_154c229b",
  CC = "Slot_base__noState_71f19f5c",
  jC = "Slot_base__disabled_d386066c",
  wC = "Slot_base__dog_d386066c",
  NC = "Slot_statusBlock_ccea62a7",
  IC = "Slot_statusBlock__dogPaw_1bc38cf2",
  kC = "Slot_statusBlock__disabled_1d609e12",
  SC = "Slot_statusOverlay_e74c1f89",
  PC = "Slot_statusIcon_fe4620f1",
  EC = "Slot_statusIcon__role_3c0a5c22",
  MC = "Slot_statusIcon__untrainedPenalty_2d3a3a74",
  LC = "Slot_retrainingProgress_10d488a1",
  AC = "Slot_newPerk_88d9a967",
  TC = "Slot_newPerk__disabled_1d609e12",
  DC = "Slot_glowBg_e3e687b5",
  BC = Bt.resolve("strings"),
  OC = "DogSlot",
  VC = ls("DogSlot", qt(yC, wC), { variants: { state: { true: jC } } }),
  RC = $s(function () {
    const [e, t] = (0, wn.useState)(!1),
      a = kt(),
      { model: s, controls: n } = ru(),
      r = s.computes.disabled(),
      i = s.vehicleNation.get(),
      o = Cs({
        header: BC.readOrEmpty(`tooltips.hangar.crew.rudy.dog.${i}.header`),
        body: BC.readOrEmpty(`tooltips.hangar.crew.rudy.dog.${i}.body`),
      });
    const l = rs(() => n.showDogInfo(), [n], 400);
    return (0, ir.jsxs)(VC, {
      state: r,
      children: [
        (0, ir.jsx)(xC, {
          disabled: r,
          warning: !1,
          noTankman: !1,
          hovered: e,
          customizedSkin: !1,
          skinId: "ussr_dog_1",
          onClick: function () {
            (r || a.play("dog-slot-click", { target: OC }), o?.onClick());
          },
          onMouseEnter: function (e) {
            (r || (t(!0), a.play("mouse-enter", { target: OC })), o?.onMouseEnter(e));
          },
          onMouseLeave: function () {
            (t(!1), o?.onMouseLeave());
          },
        }),
        (0, ir.jsx)("div", {
          className: qt(NC, IC, r && kC),
          children: (0, ir.jsx)(rC, { onClick: l }),
        }),
      ],
    });
  }),
  HC = "TankmanRole_3bb08c81",
  $C = {
    [ia.commander]: (e) =>
      (0, ir.jsx)("svg", {
        width: 18,
        height: 18,
        viewBox: "0 0 18 18",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        ...e,
        children: (0, ir.jsx)("path", {
          fillRule: "evenodd",
          clipRule: "evenodd",
          d: "M15.8941 4.6285C15.8456 4.45146 15.7404 4.29519 15.5947 4.18358C15.449 4.07198 15.2707 4.01118 15.0871 4.0105H11.5201V4.8631H9.84012V4.0105H8.16012V4.8631H6.48012V4.0105H2.91372C2.72995 4.01092 2.55139 4.07159 2.40541 4.18322C2.25943 4.29485 2.15409 4.45126 2.10552 4.6285L0.72852 9.5191C0.642995 9.82414 0.599791 10.1395 0.600119 10.4563V15.9475C0.598522 16.1719 0.686107 16.3878 0.843622 16.5477C1.00114 16.7076 1.21569 16.7984 1.44012 16.8001H4.80012C5.02455 16.7984 5.2391 16.7076 5.39662 16.5477C5.55413 16.3878 5.64172 16.1719 5.64012 15.9475V11.6845C5.63852 11.4601 5.72611 11.2442 5.88362 11.0843C6.04114 10.9244 6.25569 10.8336 6.48012 10.8319H8.16012V11.6845H9.84012V10.8319H11.5201C11.7445 10.8336 11.9591 10.9244 12.1166 11.0843C12.2741 11.2442 12.3617 11.4601 12.3601 11.6845V15.9475C12.3585 16.1719 12.4461 16.3878 12.6036 16.5477C12.7611 16.7076 12.9757 16.7984 13.2001 16.8001H16.5601C16.7845 16.7984 16.9991 16.7076 17.1566 16.5477C17.3141 16.3878 17.4017 16.1719 17.4001 15.9475V10.4563C17.4002 10.139 17.3565 9.82327 17.2705 9.5179L15.8941 4.6285ZM8.16012 9.1285H6.48012V6.5683H8.16012V9.1285ZM11.5201 9.1285H9.84012V6.5683H11.5201V9.1285ZM13.2001 0.600098H12.3601C12.1357 0.601842 11.9211 0.692631 11.7636 0.852509C11.6061 1.01239 11.5185 1.22827 11.5201 1.4527V2.3053C11.5185 2.52973 11.6061 2.74561 11.7636 2.90549C11.9211 3.06536 12.1357 3.15615 12.3601 3.1579H13.2001C13.4245 3.15615 13.6391 3.06536 13.7966 2.90549C13.9541 2.74561 14.0417 2.52973 14.0401 2.3053V1.4527C14.0417 1.22827 13.9541 1.01239 13.7966 0.852509C13.6391 0.692631 13.4245 0.601842 13.2001 0.600098ZM5.64012 0.600098H4.80012C4.57569 0.601842 4.36114 0.692631 4.20362 0.852509C4.04611 1.01239 3.95852 1.22827 3.96012 1.4527V2.3053C3.95852 2.52973 4.04611 2.74561 4.20362 2.90549C4.36114 3.06536 4.57569 3.15615 4.80012 3.1579H5.64012C5.86455 3.15615 6.0791 3.06536 6.23662 2.90549C6.39413 2.74561 6.48172 2.52973 6.48012 2.3053V1.4527C6.48172 1.22827 6.39413 1.01239 6.23662 0.852509C6.0791 0.692631 5.86455 0.601842 5.64012 0.600098Z",
        }),
      }),
    [ia.driver]: (e) =>
      (0, ir.jsxs)("svg", {
        width: 18,
        height: 18,
        viewBox: "0 0 18 18",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        ...e,
        children: [
          (0, ir.jsx)("g", {
            clipPath: "url(#clip0_11629_273215)",
            children: (0, ir.jsx)("path", {
              fillRule: "evenodd",
              clipRule: "evenodd",
              d: "M9.0001 17.4001C7.33874 17.4001 5.71468 16.9074 4.33331 15.9844C2.95194 15.0614 1.87529 13.7495 1.23952 12.2146C0.603739 10.6797 0.437389 8.99078 0.761504 7.36134C1.08562 5.7319 1.88564 4.23516 3.0604 3.0604C4.23516 1.88564 5.7319 1.08562 7.36134 0.761504C8.99078 0.437389 10.6797 0.603739 12.2146 1.23952C13.7495 1.87529 15.0614 2.95194 15.9844 4.33331C16.9074 5.71468 17.4001 7.33874 17.4001 9.0001C17.4001 11.2279 16.5151 13.3645 14.9398 14.9398C13.3645 16.5151 11.2279 17.4001 9.0001 17.4001ZM15.6931 9.5251H10.5877C10.5041 9.77766 10.3614 10.0066 10.1714 10.1929C9.9815 10.3792 9.74983 10.5174 9.4957 10.5961V15.6721C11.093 15.5577 12.5964 14.8747 13.7334 13.7469C14.8704 12.6192 15.5656 11.1214 15.6931 9.5251ZM8.4487 15.6673V10.5805C8.20655 10.496 7.98708 10.3569 7.80729 10.174C7.62751 9.9911 7.49222 9.76927 7.4119 9.5257H2.3071C2.43395 11.1124 3.12181 12.6021 4.24737 13.7276C5.37292 14.8532 6.86258 15.5411 8.4493 15.6679L8.4487 15.6673ZM9.0001 2.2801C7.30964 2.28143 5.68177 2.91982 4.44106 4.068C3.20036 5.21619 2.43797 6.7898 2.3059 8.4751H7.4125C7.52075 8.13918 7.73277 7.84625 8.01805 7.63846C8.30333 7.43067 8.64717 7.31872 9.0001 7.31872C9.35303 7.31872 9.69687 7.43067 9.98215 7.63846C10.2674 7.84625 10.4794 8.13918 10.5877 8.4751H15.6931C15.561 6.79001 14.7988 5.21657 13.5584 4.06841C12.3179 2.92026 10.6904 2.28173 9.0001 2.2801Z",
            }),
          }),
          (0, ir.jsx)("defs", {
            children: (0, ir.jsx)("clipPath", {
              id: "clip0_11629_273215",
              children: (0, ir.jsx)("rect", { width: 18, height: 18, fill: "white" }),
            }),
          }),
        ],
      }),
    [ia.gunner]: (e) =>
      (0, ir.jsxs)("svg", {
        width: 18,
        height: 18,
        viewBox: "0 0 18 18",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        ...e,
        children: [
          (0, ir.jsx)("g", {
            clipPath: "url(#clip0_11629_273826)",
            children: (0, ir.jsx)("path", {
              fillRule: "evenodd",
              clipRule: "evenodd",
              d: "M17.1814 9.8184H16.315C16.1286 11.4773 15.3841 13.0235 14.2035 14.2038C13.023 15.384 11.4765 16.128 9.81761 16.314V17.1822C9.81745 17.399 9.73124 17.607 9.57791 17.7603C9.42457 17.9136 9.21665 17.9998 8.99981 18C8.78275 18 8.57459 17.9138 8.42111 17.7603C8.26763 17.6068 8.18141 17.3987 8.18141 17.1816V16.314C6.5225 16.128 4.97601 15.384 3.79547 14.2038C2.61494 13.0235 1.87043 11.4773 1.68401 9.8184H0.81761C0.708311 9.82136 0.599524 9.80239 0.497679 9.76261C0.395834 9.72283 0.302995 9.66304 0.224641 9.58678C0.146288 9.51052 0.084006 9.41933 0.041481 9.3186C-0.00104395 9.21787 -0.0229492 9.10964 -0.0229492 9.0003C-0.0229492 8.89096 -0.00104395 8.78273 0.041481 8.682C0.084006 8.58127 0.146288 8.49009 0.224641 8.41383C0.302995 8.33756 0.395834 8.27778 0.497679 8.23799C0.599524 8.19821 0.708311 8.17924 0.81761 8.1822H1.68401C1.8703 6.52324 2.61475 4.97681 3.7953 3.79648C4.97584 2.61615 6.52241 1.87199 8.18141 1.686V0.818399C8.18141 0.601346 8.26763 0.393183 8.42111 0.239703C8.57459 0.0862236 8.78275 0 8.99981 0C9.21686 0 9.42502 0.0862236 9.5785 0.239703C9.73198 0.393183 9.8182 0.601346 9.8182 0.818399V1.686C11.4771 1.87196 13.0236 2.61604 14.2041 3.79625C15.3847 4.97645 16.1292 6.52275 16.3156 8.1816H17.182C17.399 8.18176 17.607 8.26805 17.7603 8.42152C17.9137 8.57498 17.9998 8.78305 17.9998 9C17.9998 9.10747 17.9786 9.2139 17.9375 9.31319C17.8964 9.41248 17.8361 9.5027 17.7601 9.5787C17.6841 9.65469 17.5939 9.71497 17.4946 9.7561C17.3953 9.79723 17.2889 9.8184 17.1814 9.8184ZM8.99981 3.273C7.51916 3.26929 6.09489 3.84055 5.0272 4.8664C3.9595 5.89224 3.33176 7.29254 3.2763 8.77215C3.22083 10.2518 3.74196 11.6951 4.72985 12.798C5.71774 13.9009 7.09524 14.5772 8.57201 14.6844H9.4276C10.9044 14.5772 12.2819 13.9009 13.2698 12.798C14.2577 11.6951 14.7788 10.2518 14.7233 8.77215C14.6678 7.29254 14.0401 5.89224 12.9724 4.8664C11.9047 3.84055 10.4805 3.26929 8.99981 3.273ZM6.5452 10.6368L8.99981 7.3692L11.4544 10.6362L8.99981 9.8238L6.5452 10.6368Z",
            }),
          }),
          (0, ir.jsx)("defs", {
            children: (0, ir.jsx)("clipPath", {
              id: "clip0_11629_273826",
              children: (0, ir.jsx)("rect", { width: 18, height: 18, fill: "white" }),
            }),
          }),
        ],
      }),
    [ia.loader]: (e) =>
      (0, ir.jsx)("svg", {
        width: 18,
        height: 18,
        viewBox: "0 0 18 18",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        ...e,
        children: (0, ir.jsx)("path", {
          fillRule: "evenodd",
          clipRule: "evenodd",
          d: "M16.646 12.8005H12.8456C12.7484 11.3725 12.6938 10.1461 12.6938 9.4003C12.6938 3.8077 14.7458 0.600697 14.7458 0.600697C16.1795 3.30687 16.8873 6.33844 16.8002 9.3997C16.8002 10.1449 16.7432 11.3749 16.646 12.8005ZM7.0988 12.8005C7.0016 11.3725 6.947 10.1461 6.947 9.4003C6.947 3.8071 9.0002 0.600098 9.0002 0.600098C10.4332 3.30667 11.1402 6.33845 11.0522 9.3997C11.0522 10.1449 10.9976 11.3737 10.9004 12.7999H7.0988V12.8005ZM1.35199 12.8005C1.25479 11.3725 1.2002 10.1461 1.2002 9.4003C1.2002 3.8071 3.25219 0.600098 3.25219 0.600098C4.68517 3.30667 5.39216 6.33845 5.30419 9.3997C5.30419 10.1449 5.24899 11.3737 5.15239 12.7999H1.35199V12.8005ZM4.9328 16.6009H3.9452L3.8402 17.4001H2.6372L2.52199 16.6003H1.56859C1.44859 15.4411 1.45339 14.2741 1.37599 13.2001H5.1254C5.048 14.2747 5.0516 15.4411 4.9322 16.6003L4.9328 16.6009ZM10.679 16.6009H9.692L9.5894 17.4001H8.384L8.26879 16.6003H7.32019C7.20019 15.4411 7.20499 14.2741 7.12759 13.2001H10.8728C10.7954 14.2747 10.799 15.4411 10.6802 16.6003L10.679 16.6009ZM16.4258 16.6009H15.4382L15.3362 17.4001H14.1302L14.015 16.6003H13.0658C12.9458 15.4411 12.9506 14.2741 12.8732 13.2001H16.6202C16.5398 14.2747 16.5464 15.4411 16.427 16.6003L16.4258 16.6009Z",
        }),
      }),
    [ia.radioman]: (e) =>
      (0, ir.jsxs)("svg", {
        width: 18,
        height: 18,
        viewBox: "0 0 18 18",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        ...e,
        children: [
          (0, ir.jsx)("g", {
            clipPath: "url(#clip0_67238_249405)",
            children: (0, ir.jsx)("path", {
              fillRule: "evenodd",
              clipRule: "evenodd",
              d: "M16.7735 10.11C17.08 10.3137 17.3142 10.6091 17.4425 10.954C17.5709 11.2989 17.5868 11.6755 17.4881 12.03L16.4243 16.0212C16.3284 16.4058 16.1032 16.7456 15.7863 16.9837C15.4695 17.2218 15.0803 17.3436 14.6843 17.3286L13.8311 17.28C13.5799 17.2597 13.3363 17.1835 13.1183 17.057C12.9003 16.9304 12.7134 16.7567 12.5711 16.5486C12.428 16.3395 12.3331 16.1012 12.2933 15.8509C12.2536 15.6006 12.27 15.3446 12.3413 15.1014L13.4945 10.7724C13.5908 10.3864 13.8176 10.0455 14.1365 9.80744C14.4553 9.56941 14.8466 9.44887 15.2441 9.46624L15.3497 9.03904C15.5831 8.15825 15.5717 7.23047 15.3168 6.35568C15.0618 5.48088 14.5731 4.69221 13.9031 4.07464C12.5871 2.92363 10.8982 2.28923 9.14991 2.28923C7.4016 2.28923 5.71268 2.92363 4.39671 4.07464C3.72695 4.69234 3.23841 5.48107 2.98371 6.35586C2.72902 7.23065 2.71782 8.15835 2.95131 9.03904L3.05511 9.45904C3.42893 9.47426 3.78782 9.60998 4.07817 9.84593C4.36852 10.0819 4.57477 10.4054 4.66611 10.7682L5.81931 15.0972C5.89064 15.3404 5.90702 15.5964 5.86728 15.8467C5.82753 16.097 5.73266 16.3353 5.58951 16.5444C5.44726 16.7525 5.2603 16.9262 5.04229 17.0528C4.82429 17.1793 4.58076 17.2555 4.32951 17.2758L3.47631 17.3244C3.08025 17.3395 2.69107 17.2177 2.3742 16.9797C2.05733 16.7416 1.83208 16.4016 1.73631 16.017L0.67251 12.0258C0.566505 11.6477 0.591511 11.2449 0.743473 10.8828C0.895434 10.5207 1.16542 10.2207 1.50951 10.0314L1.36551 9.44224C1.05516 8.25749 1.07528 7.01037 1.42371 5.83626C1.77214 4.66214 2.43555 3.60592 3.34191 2.78224C4.95139 1.37422 7.01717 0.598145 9.15561 0.598145C11.2941 0.598145 13.3598 1.37422 14.9693 2.78224C15.8757 3.60592 16.5391 4.66214 16.8875 5.83626C17.2359 7.01037 17.2561 8.25749 16.9457 9.44224L16.7735 10.11Z",
            }),
          }),
          (0, ir.jsx)("defs", {
            children: (0, ir.jsx)("clipPath", {
              id: "clip0_67238_249405",
              children: (0, ir.jsx)("rect", { width: 18, height: 18, fill: "white" }),
            }),
          }),
        ],
      }),
  };
function zC({ role: e = "", className: t }) {
  const a = $C[e];
  if (a) return (0, ir.jsx)(a, { className: qt(HC, t) });
  console.error(`Unknown role type ${e}`);
}
var FC = "NewPerk_count_dccb920a",
  WC = "NewPerk_iconPlus_4dc7d532",
  qC = "NewPerk_iconGlow_2e9bc817",
  ZC = ls("NewPerk", "NewPerk_2d8eff13");
function GC({ className: e, count: t, baseRef: a }) {
  return (0, ir.jsxs)(ZC, {
    ref: a,
    className: e,
    children: [
      t > 1 && (0, ir.jsx)("div", { className: FC, children: t }),
      (0, ir.jsx)("div", { className: WC, "data-test-id": "newPerk" }),
      (0, ir.jsx)(mt, {
        path: "loadout.crew.plus_perks_glow",
        width: 65,
        height: 68,
        className: qC,
      }),
    ],
  });
}
var UC = (e) =>
    (0, ir.jsxs)("svg", {
      width: 18,
      height: 18,
      viewBox: "0 0 18 18",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      ...e,
      children: [
        (0, ir.jsx)("path", { d: "M4 12L9 15L14 12V10L9 13L4 10V12Z", fill: "#FFC6C3" }),
        (0, ir.jsx)("path", { d: "M4 8L9 11L14 8V6L9 9L4 6V8Z", fill: "#FFC6C3" }),
        (0, ir.jsx)("path", { d: "M4 4L9 7L14 4V2L9 5L4 2V4Z", fill: "#FFC6C3" }),
      ],
    }),
  KC = "RetrainingProgress_7ce4f314",
  XC = "RetrainingProgress_background_accc6ddf",
  YC = "RetrainingProgress_content_b4685fd0",
  JC = "RetrainingProgress_icon_f4b2dc6",
  QC = Bt.resolve("intl"),
  ej = ls("RetrainingProgress", KC);
function tj({ value: e, className: t }) {
  const a = QC.formatNumber("integral", 100 * e);
  return (0, ir.jsxs)(ej, {
    className: t,
    children: [
      (0, ir.jsx)("div", { className: XC }),
      (0, ir.jsxs)("div", {
        className: YC,
        children: [
          (0, ir.jsx)(UC, { className: JC }),
          (0, ir.jsx)(yt, { upgradeLegacy: !0, path: "common.percentValue", params: { value: a } }),
        ],
      }),
    ],
  });
}
var aj = {
    "media-wrapper": "TankmanLevel_media-wrapper_55629cb9",
    root: "TankmanLevel_root_55629cb9",
    border: "TankmanLevel_border_7a3d6e33",
    borderImage: "TankmanLevel_borderImage_f52e6b8f",
    base: "TankmanLevel_888fe938",
    perk: "TankmanLevel_perk_390beec8",
    borderImage__noise: "TankmanLevel_borderImage__noise_e53df2b",
  },
  sj = Bt.resolve("images"),
  nj = ls("Perk");
function rj({ value: e, main: t, ...a }) {
  const s = t ? "components.button.default_border_pattern_radius_4" : "loadout.crew.dashed_border";
  return (0, ir.jsxs)(nj, {
    ...a,
    children: [
      t && (0, ir.jsx)("div", { className: aj.border }),
      (0, ir.jsx)("div", {
        className: qt(aj.borderImage, t && aj.borderImage__noise),
        style: { borderImageSource: `url(${sj.readOrEmpty(s)})` },
      }),
      e,
    ],
  });
}
var ij = ls("TankmanLevel", aj.base);
function oj({ perkValue: e, bonusPerkValue: t }) {
  return (0, ir.jsxs)(ij, {
    children: [
      (0, ir.jsx)(rj, { className: aj.perk, value: e, main: !0 }),
      void 0 !== t &&
        (0, ir.jsx)(rj, { className: qt(aj.perk, aj.perk__bonus), value: t, main: !1 }),
    ],
  });
}
var lj = (e) =>
    (0, ir.jsxs)("svg", {
      width: 48,
      height: 48,
      viewBox: "0 0 48 48",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      xmlnsXlink: "http://www.w3.org/1999/xlink",
      ...e,
      children: [
        (0, ir.jsxs)("g", {
          opacity: 0.1,
          children: [
            (0, ir.jsx)("mask", {
              id: "mask0_416_14088",
              style: { maskType: "alpha" },
              maskUnits: "userSpaceOnUse",
              x: 3,
              y: 3,
              width: 42,
              height: 42,
            }),
            (0, ir.jsx)("g", {
              mask: "url(#mask0_416_14088)",
              children: (0, ir.jsx)("circle", {
                cx: 24,
                cy: 24,
                r: 21,
                fill: "url(#paint0_radial_416_14088)",
              }),
            }),
          ],
        }),
        (0, ir.jsx)("g", {
          children: (0, ir.jsx)("path", {
            fillRule: "evenodd",
            clipRule: "evenodd",
            d: "M31.3461 16.9126L30.2948 15.9658L27.0732 18.8672L26.4351 18.5699H24.2253L23.336 18H21.7758L20.6478 19.0423H19.9247C19.7228 19.2709 19.546 19.5333 19.371 19.7931C19.2897 19.9137 19.2088 20.0338 19.126 20.1496L18.6748 21.6955L20.3893 23.1169H17.4115C17.4115 23.1169 16.0129 22.4536 15.0654 22.7379C14.118 23.0221 14 24.1067 14 24.1067C14 24.1067 14 25.9596 14.5234 26.8833C14.5986 26.952 14.7147 27.11 14.8619 27.3104C15.1767 27.739 15.6338 28.3613 16.1369 28.7163L14.5253 30.1677L15.5766 31.1145L31.3461 16.9126ZM27.4688 28.998C25.357 28.9963 22.4075 28.9939 19.7941 28.9927L29.6854 20.0847H36V21.0322H29.5933C29.5945 21.2753 29.4321 21.5574 29.2712 21.8368C29.1277 22.086 28.9855 22.333 28.9617 22.5484C28.5951 22.7934 27.9771 23.0957 27.5812 23.2844L29.4276 23.2436L29.3769 23.7892L33.0222 24.0645L33.4734 24.5383C33.5016 24.9992 33.5016 25.5934 33.4734 26.0544C33.1684 26.5673 31.2175 29 30.2249 29C29.9068 29 28.8774 28.9992 27.479 28.998L27.4752 28.998L27.4688 28.998Z",
            fill: "#FFC6C3",
          }),
        }),
        (0, ir.jsx)("defs", {
          children: (0, ir.jsxs)("radialGradient", {
            id: "paint0_radial_416_14088",
            cx: 0,
            cy: 0,
            r: 1,
            gradientUnits: "userSpaceOnUse",
            gradientTransform: "translate(24 24) rotate(90) scale(21)",
            children: [
              (0, ir.jsx)("stop", { stopColor: "#D9D9D9" }),
              (0, ir.jsx)("stop", { offset: 1, stopColor: "#D9D9D9", stopOpacity: 0 }),
            ],
          }),
        }),
      ],
    }),
  cj = Bt.resolve("views"),
  dj = "CrewSlot",
  uj = {
    retrainingProgress: "retrainingProgress",
    withPerks: "withPerks",
    unsuitableTankman: "unsuitableTankman",
    default: "default",
  };
var mj = $s(function ({
    index: e,
    tankmanId: t,
    id: a,
    role: s,
    selected: n = !1,
    setSelectedSlot: r,
    tooltipShowDelay: i,
  }) {
    const [o, l] = (0, wn.useState)(!1),
      c = kt(),
      { model: d, controls: u } = ru(),
      m = d.computes.disabled(),
      p = -1 !== t,
      _ = p ? d.computes.tankmanById(t) : void 0,
      h = d.computes.newPerksToLearn(t),
      g = (0, wn.useMemo)(
        () =>
          (function (e) {
            if (e?.bonusPerks?.length) return e.bonusPerks.reduce((e, t) => e + t.skills.length, 0);
          })(_),
        [_],
      ),
      f = (function (e, t) {
        if (e)
          return e.currentVehicleSkillsEfficiency < 1
            ? e.insideNativeTank || -1 !== e.currentVehicleSkillsEfficiency
              ? uj.retrainingProgress
              : uj.unsuitableTankman
            : e.perks.length > 0 || (t && t > 0)
              ? uj.withPerks
              : uj.default;
      })(_, g),
      v = f === uj.retrainingProgress || f === uj.unsuitableTankman,
      b = _ && h > 0,
      [y, C] = pt();
    const j = ua(
        "crewMember",
        (0, wn.useMemo)(() => ({ tankmanID: t, slotIdx: a, previousViewID: null }), [t, a]),
        (0, wn.useMemo)(() => ({ disabled: !p || m }), [p, m]),
      ),
      w = x(
        "crew_info",
        (0, wn.useMemo)(
          () => ({ tankman: _ ?? {}, resId: cj.read((e) => e.mono.hangar.tooltips("resId")) }),
          [_],
        ),
        { disabled: !_, showDelay: i },
      );
    return (0, ir.jsxs)("div", {
      "data-name": "Slot",
      onMouseDown: function (e) {
        y(e) || j?.onMouseDown(e);
      },
      onMouseEnter: function (e) {
        (w.onMouseEnter(e), m || (l(!0), n || c.play("mouse-enter", { target: dj })));
      },
      onMouseLeave: function () {
        (w.onMouseLeave(), l(!1));
      },
      onClick: function () {
        (w.onClick(), m || (c.play("crew-slot-click", { target: dj }), u.openCrew(a), r && r(e)));
      },
      className: qt(yC, m && jC, (!f || f === uj.default || !uj[f]) && CC),
      "data-test-id": `crewSlot-${e}`,
      children: [
        b &&
          (0, ir.jsxs)(ir.Fragment, {
            children: [
              (0, ir.jsx)(GC, { baseRef: C, count: h, className: qt(AC, m && TC) }),
              !m && (0, ir.jsx)("div", { className: DC }),
            ],
          }),
        (0, ir.jsx)(xC, {
          hovered: o && !n,
          selected: n,
          disabled: m,
          warning: v,
          noTankman: !p,
          skinId: _?.crewSkinId.replace("tankman_", ""),
          customizedSkin: _?.customizedSkin ?? !1,
        }),
        f !== uj.default &&
          (0, ir.jsx)("div", {
            className: qt(NC, m && kC),
            children: (() => {
              if (!_)
                return (
                  void 0 !== s &&
                  (0, ir.jsxs)(ir.Fragment, {
                    children: [
                      (0, ir.jsx)("div", { className: SC }),
                      (0, ir.jsx)(zC, { className: qt(PC, EC), role: s }),
                    ],
                  })
                );
              switch (f) {
                case uj.unsuitableTankman:
                  return (0, ir.jsxs)(ir.Fragment, {
                    children: [
                      (0, ir.jsx)("div", { className: SC }),
                      (0, ir.jsx)(lj, { className: qt(PC, MC) }),
                    ],
                  });
                case uj.retrainingProgress:
                  return (0, ir.jsx)(tj, {
                    value: _.currentVehicleSkillsEfficiency,
                    className: LC,
                  });
                case uj.withPerks:
                  return (0, ir.jsx)(oj, { perkValue: _.perks.length, bonusPerkValue: g });
                default:
                  return (console.error("Unknown crew slot display state: ", f), null);
              }
            })(),
          }),
      ],
    });
  }),
  pj = "CrewPanel_border_2ccbfb54",
  _j = "CrewPanel_borderImage_50acd0ba",
  hj = "CrewPanel_slots_57c050b6",
  gj = "CrewPanel_slotWrapper_acbcfc00",
  fj = ls("CrewPanel", "CrewPanel_82d22bfe"),
  vj = $s(
    (0, wn.forwardRef)(function (e, t) {
      const [a, s] = (0, wn.useState)(!1),
        { model: n } = ru(),
        r = n.computes.slots(),
        i = n.withDog.get();
      return (0, ir.jsxs)(fj, {
        ...e,
        ref: t,
        onMouseEnter: (t) => {
          (e.onMouseEnter?.(t), s(!0));
        },
        onMouseLeave: (t) => {
          (e.onMouseLeave?.(t), s(!1));
        },
        children: [
          (0, ir.jsx)("div", { className: pj }),
          (0, ir.jsx)("div", { className: _j }),
          (0, ir.jsxs)("div", {
            className: hj,
            children: [
              r.map((e, t) =>
                (0, ir.jsxs)(
                  "div",
                  {
                    className: gj,
                    children: [
                      t > 0 && (0, ir.jsx)(Ay, {}),
                      (0, ir.jsx)(
                        mj,
                        {
                          index: t,
                          tankmanId: e.tankmanId,
                          id: e.id,
                          role: e.roles[0],
                          tooltipShowDelay: a ? 50 : 150,
                        },
                        -1 === e.tankmanId ? `empty_${t}` : e.tankmanId,
                      ),
                    ],
                  },
                  e.id,
                ),
              ),
              i &&
                (0, ir.jsxs)("div", {
                  className: gj,
                  children: [(0, ir.jsx)(Ay, {}), (0, ir.jsx)(RC, {})],
                }),
            ],
          }),
        ],
      });
    }),
  ),
  bj = { "crew-slot-click": Ot("yes1"), "dog-slot-click": Ot("rudy") },
  xj = ls("LoadoutPanel"),
  yj = (0, wn.forwardRef)(function ({ children: e, className: t, ...a }, s) {
    return (0, ir.jsx)(xj, { className: t, ref: s, ...a, children: e });
  }),
  Cj = "battleAbilities";
function jj(e) {
  return { name: e.name, rankValues: ((t = e.rankValues), ws(t, String)) };
  var t;
}
function wj(e) {
  return {
    ...Qv(e),
    level: e.level,
    cost: e.cost,
    targetSlotId: e.targetSlotId,
    skillId: e.skillId,
    description: e.description,
    rank: e.rank,
    category: e.category,
    ranks: ws(e.ranks, String),
    abilitiesByRank: ws(e.abilitiesByRank, jj),
  };
}
var [Nj, Ij] = ms()(
    ({ observableModel: e }) => {
      const t = {
          ...e.primitives(["modeState"]),
          slots: e.arrayClone("slots"),
          categoriesOrder: e.arrayClone("categoriesOrder"),
          keyNames: e.arrayClone("keyNames"),
        },
        a = Pa.primitive(() =>
          We(t.slots.get(), wj)
            .filter((e) => -1 !== e.installedSlotId)
            .sort((e, a) => {
              const s = t.categoriesOrder.get();
              return s.indexOf(e.category) - s.indexOf(a.category);
            }),
        );
      return { ...t, computes: { slots: a } };
    },
    ({ externalModel: e }) => ({
      actionSlot: e.createCallback(
        (e, t, a) => ({ intCD: e, currentSlotId: t, actionType: a }),
        "onSlotAction",
      ),
    }),
  ),
  kj = "AbilitySlot_1ab0f1c8",
  Sj = "AbilitySlot_slot_1ab0f1c8",
  Pj = "AbilitySlot_icon_df0d34df",
  Ej = "AbilitySlot_rank_66378d47",
  Mj = "AbilitySlot_rank__disabled_29c0b2b7",
  Lj = "AbilitySlot_unmountButton_899c51e",
  Aj = "AbilitySlot_hotKeyLabel_62f1366",
  Tj = "AbilitySlot_text_4c669b80",
  Dj = "AbilitySlot_categoryWrapper_22b1884c",
  Bj = "AbilitySlot_categoryIcon_9ed01598",
  Oj = Bt.resolve("aliases"),
  Vj = Bt.resolve("views"),
  Rj = Bt.resolve("strings"),
  Hj = $s(function ({
    idx: e,
    intCD: t,
    keyName: a,
    unmountHandler: s,
    selectHandler: n,
    item: r,
  }) {
    const { model: i } = Pv(),
      { model: o } = Ij(),
      l = kt(),
      c = Os(),
      [d, u] = (0, wn.useState)(!1),
      m = i.computes.isSlotSelected(e, Uf),
      p = i.computes.isSectionSelected(Uf),
      _ = o.modeState.get() === zs,
      h = o.modeState.get() === Fs,
      g = i.disabled.get() || _ || h,
      f = Rj.readOrEmpty(`readable_key_names.${a}`),
      v = L(
        _ || h
          ? {
              resId: Oj.read((e) => e.hangar.shared.Loadout("resId")),
              contentId: Vj.read((e) =>
                e.common.tooltip_window.simple_tooltip_content.SimpleTooltipContent("resId"),
              ),
              decoratorId: Vj.read((e) =>
                e.common.tooltip_window.tooltip_window.TooltipWindow("resId"),
              ),
              args: {
                header: "",
                body: _
                  ? Rj.readOrEmpty("fl_tooltips.commonTooltip.descriptionEnded")
                  : Rj.readOrEmpty("fl_tooltips.commonTooltip.eventStartSoon"),
              },
            }
          : {
              resId: Oj.read((e) => e.hangar.shared.Loadout("resId")),
              contentId: Vj.read((e) =>
                e.frontline.mono.lobby.tooltips.battle_ability_tooltip("resId"),
              ),
              args: { intCD: t, tooltipId: Cj },
            },
      ),
      b = L({
        resId: Oj.read((e) => e.frontline.loadout.BattleAbilities("resId")),
        contentId: Vj.read((e) => e.frontline.mono.lobby.tooltips.skill_order_tooltip("resId")),
      }),
      x = sa(
        { value: qe.small },
        { large: { value: qe.large }, extraLarge: { value: qe.extraLarge } },
      );
    return (0, ir.jsxs)("div", {
      className: kj,
      children: [
        (0, ir.jsx)("div", {
          ...v,
          children: (0, ir.jsx)(H, {
            className: Sj,
            size: Ab(x.value),
            hovered: d,
            selected: m,
            disabled: g,
            onMouseEnter: function () {
              (u(!0), l.play("mouse-enter", { target: "loadout-panel:slot:consumable" }));
            },
            onMouseLeave: () => u(!1),
            onClick: function (t) {
              m ||
                (l.play("click", { target: "loadout-panel:slot", original: t }),
                n(r.intCD, e),
                c.push(Df.battleAbilities, { slotIndex: e, groupId: 0, sectionName: Cj }));
            },
            children:
              r.imageName &&
              (0, ir.jsx)("div", {
                className: Pj,
                style: {
                  backgroundImage: `url(${R.images.frontline.gui.maps.icons.loadout.battleAbilities.c_80x80.$dyn(r.imageName)})`,
                },
              }),
          }),
        }),
        p &&
          f &&
          (0, ir.jsx)("div", {
            className: Aj,
            children: (0, ir.jsx)("div", { className: Tj, children: (0, ir.jsx)(pa, { text: f }) }),
          }),
        Boolean(r.rank) &&
          (0, ir.jsx)("div", {
            style: {
              backgroundImage: `url(${R.images.frontline.gui.maps.icons.ranksSilver.c_24x24.$dyn(`rank_${r.rank}`)})`,
            },
            className: qt(Ej, g && Mj),
          }),
        !r.mounted && (0, ir.jsx)(Jb, { onClick: () => s(r.intCD, e), className: Lj }),
        (0, ir.jsx)("div", {
          ...b,
          className: Dj,
          children: (0, ir.jsx)("div", {
            className: Bj,
            style: {
              backgroundImage: `url(${R.images.frontline.gui.maps.icons.loadout.categories.c_48x48.$dyn(r.category)})`,
            },
          }),
        }),
      ],
    });
  }),
  $j = "BattleAbilitiesPanel_border_73c2089c",
  zj = "BattleAbilitiesPanel_borderImage_a3404be6",
  Fj = "BattleAbilitiesPanel_567f62aa",
  Wj = "BattleAbilitiesPanel_section_be72563f",
  qj = "BattleAbilitiesPanel_slots_e4530691",
  Zj = $s(function () {
    const { model: e, controls: t } = Ij(),
      a = e.computes.slots(),
      s = e.keyNames.get();
    return (0, ir.jsx)("div", {
      className: Fj,
      children: (0, ir.jsxs)("div", {
        className: Wj,
        children: [
          (0, ir.jsx)("div", { className: $j }),
          (0, ir.jsx)("div", { className: zj }),
          (0, ir.jsx)("div", {
            className: qj,
            children: ws(a, (e, a) =>
              (0, ir.jsxs)(
                wn.Fragment,
                {
                  children: [
                    a > 0 && (0, ir.jsx)(Ay, {}),
                    (0, ir.jsx)(
                      Hj,
                      {
                        idx: a,
                        intCD: e.intCD,
                        keyName: s[a],
                        item: e,
                        selectHandler: (e, a) => t.actionSlot(e, a, $v),
                        unmountHandler: (e, a) => t.actionSlot(e, a, zv),
                      },
                      a,
                    ),
                  ],
                },
                a,
              ),
            ),
          }),
        ],
      }),
    });
  }),
  Gj = "LoadoutPanel_loadoutPanel_4c5b5911",
  Uj = "LoadoutPanel_loadoutPanel__screenMode_5e77d807",
  Kj = "LoadoutPanel_panel_ec4752fe",
  Xj = "LoadoutPanel_crewPanel_b90a22ab",
  Yj = "LoadoutPanel_ammunitionPanel_baf41791",
  Jj = new ss().addWithProps(ra, { overrides: bj }),
  Qj = { [Gf]: Df.instructions, [Zf]: Df.consumables, [Wf]: Df.equipments, [qf]: Df.shells },
  ew = Bt.resolve("aliases").read((e) => e.hangar.shared.Crew("resId")),
  tw = { rootId: ew };
function aw({ screenModeEnabled: e, className: t }) {
  const a = Os(),
    s = tr().model.selectedVehicle(),
    n = Pt((e, t) => {
      const s = xs(Qj, e);
      s && a.push(s, t);
    });
  return (0, ir.jsx)(V, {
    id: ew,
    fallback: () => (0, ir.jsx)(ot, {}),
    children: (0, ir.jsx)("div", {
      className: qt(Gj, e && Uj, t),
      children: (0, ir.jsxs)(yj, {
        className: Kj,
        children: [
          Jj.render(
            (0, ir.jsxs)(nu, {
              options: tw,
              children: [(0, ir.jsx)(xv, {}), (0, ir.jsx)(vj, { className: Xj })],
            }),
          ),
          (0, ir.jsxs)(Xy, {
            children: [
              (0, ir.jsx)(eC, { className: Yj, onSectionClick: n }, s ? s.id : "-1"),
              (0, ir.jsx)(Nj, {
                options: { rootId: R.aliases.frontline.loadout.BattleAbilities("resId") },
                children: (0, ir.jsx)(Zj, {}),
              }),
            ],
          }),
        ],
      }),
    }),
  });
}
var sw = Bt.resolve("aliases"),
  nw = "small",
  rw = "large",
  iw = "vehicle",
  ow = "crew",
  lw = "customization",
  cw = {
    nationChange: "nationChange",
    aboutVehicle: "aboutVehicle",
    repairs: "repairs",
    fieldModification: "fieldModification",
    vehSkillTree: "vehSkillTree",
    compare: "compare",
    research: "research",
    armorInspector: "armorInspector",
    easyEquip: "easyEquip",
    crewRetrain: "crewRetrain",
    quickTraining: "quickTraining",
    crewOut: "crewOut",
    crewBack: "crewBack",
    crewAutoReturn: "crewAutoReturn",
    customization: "customization",
    proBoost: "proBoost",
  },
  dw = ["locked", "active", "lockedActive", "incompatibleVehicle", "incompatibleMode"],
  uw = {
    [cw.nationChange]: sw.read((e) => e.vehicle_menu.default.NationChange("resId")),
    [cw.aboutVehicle]: sw.read((e) => e.vehicle_menu.default.AboutVehicle("resId")),
    [cw.repairs]: sw.read((e) => e.vehicle_menu.default.Repairs("resId")),
    [cw.fieldModification]: sw.read((e) => e.vehicle_menu.default.FieldModification("resId")),
    [cw.vehSkillTree]: sw.read((e) => e.vehicle_menu.default.VehSkillTree("resId")),
    [cw.compare]: sw.read((e) => e.vehicle_menu.default.Compare("resId")),
    [cw.research]: sw.read((e) => e.vehicle_menu.default.Research("resId")),
    [cw.armorInspector]: sw.read((e) => e.vehicle_menu.default.ArmorInspector("resId")),
    [cw.easyEquip]: sw.read((e) => e.vehicle_menu.default.EasyEquip("resId")),
    [cw.crewRetrain]: sw.read((e) => e.vehicle_menu.default.CrewRetrain("resId")),
    [cw.quickTraining]: sw.read((e) => e.vehicle_menu.default.QuickTraining("resId")),
    [cw.crewOut]: sw.read((e) => e.vehicle_menu.default.CrewOut("resId")),
    [cw.crewBack]: sw.read((e) => e.vehicle_menu.default.CrewBack("resId")),
    [cw.crewAutoReturn]: sw.read((e) => e.vehicle_menu.default.CrewAutoReturn("resId")),
    [cw.customization]: sw.read((e) => e.vehicle_menu.default.Customization("resId")),
    [cw.proBoost]: sw.read((e) => e.vehicle_menu.default.ProBoost("resId")),
  },
  mw = Object.values(cw);
var pw = {
    vehicleChassis: "track",
    vehicleEngine: "engine",
    vehicleGun: "gun",
    vehicleWheels: "wheel",
    vehicleTurret: "turret",
    vehicleRadio: "radio",
  },
  _w = {
    vehicleGun: 0,
    vehicleTurret: 1,
    vehicleRadio: 2,
    vehicleEngine: 3,
    vehicleChassis: 4,
    vehicleWheels: 5,
  };
function hw(e) {
  return _w[e] ?? 0;
}
var gw = "warning",
  fw = "critical",
  vw = "enabled",
  bw = "disabled",
  xw = "unavailable",
  yw = [ow, iw, lw],
  Cw = {
    vehicle: [
      uw.nationChange,
      uw.aboutVehicle,
      uw.repairs,
      uw.fieldModification,
      uw.vehSkillTree,
      uw.compare,
      uw.research,
      uw.armorInspector,
      uw.easyEquip,
      uw.proBoost,
    ],
    crew: [uw.crewRetrain, uw.quickTraining, uw.crewOut, uw.crewBack],
  };
var jw = gs({
    state: Ze(),
    counter: It(),
    stateReason: Es(Ze()),
    researchItems: Es(Wt(Ze())),
    params: Es(
      gs({
        tooltipKey: Es(Ze()),
        expirationTimestamp: Es(It()),
        vehicle: Es(Ze()),
        isActive: Es(Jt()),
      }),
    ),
  }),
  [ww, Nw] = ms("VehicleMenuModel")(
    ({ observableModel: e, requires: { vehicleInfo: t } }) => {
      const a = { opened: Ra.box(!1), screenID: Ra.box(null), menuItems: e.dict("menuEntries") },
        s = Pa.structural((e) => {
          const t = a.menuItems.get(e);
          if (!t)
            return (
              console.error(`Error getting menuItem with id: ${e}`),
              { state: bw, counter: -1 }
            );
          try {
            return Dt(jw, JSON.parse(t));
          } catch (s) {
            return (console.error(s), { state: bw, counter: -1 });
          }
        }),
        n = Pa.shallow(() => {
          const { researchItems: e } = s(uw.research);
          return e ? P(e, (e, t) => hw(e) - hw(t))[0] : void 0;
        }),
        r = Pa.shallow((e) => {
          if (t.model.selectedVehicleStatistics()?.status === Vc) return bw;
          const a = [];
          let n = !1;
          for (const t of e) {
            const e = s(t);
            if ((a.push(e.state), e.state === fw)) return fw;
            e.state === gw && (n = !0);
          }
          const r = a.every((e) => e === bw);
          return ((i = r), n ? gw : i ? bw : vw);
          var i;
        });
      return { ...a, computes: { getMenuItem: s, getButtonState: r, researchItem: n } };
    },
    ({ externalModel: e, model: t }) => ({
      open: $((e) => {
        (t.opened.set(!0), t.screenID.set(e));
      }),
      close: $(() => {
        (t.opened.set(!1), t.screenID.set(null));
      }),
      navigateTo: e.createCallback((e) => ({ entry: e }), "onNavigate"),
    }),
    { useRequires: () => ({ vehicleInfo: tr() }) },
  ),
  [Iw, kw] = ms("KeyBindingsProvider")((e) => ({
    vehicleMenu: {
      ...e.observableModel.primitives({ upgrades: cw.vehSkillTree }, "vehicleMenu"),
      ...e.observableModel.primitives(
        {
          retrainCrew: cw.crewRetrain,
          quickTraining: cw.quickTraining,
          returnCrew: cw.crewBack,
          aboutVehicle: cw.aboutVehicle,
          upgrades: cw.fieldModification,
          compare: cw.compare,
          research: cw.research,
          armor: cw.armorInspector,
          quickService: cw.easyEquip,
          customization: cw.customization,
        },
        "vehicleMenu",
      ),
    },
  })),
  Sw = "MenuButton_base__disabled_2d840da1",
  Pw = "MenuButton_base__opened_d9d84dd",
  Ew = "MenuButton_background_80afe673",
  Mw = "MenuButton_background__hidden_a0ead688",
  Lw = "MenuButton_overlay_fdbd550d",
  Aw = "MenuButton_arrow_5a0b183c",
  Tw = "MenuButton_icon_e994a077",
  Dw = ls("MenuButton", {
    element: "div",
    className: "MenuButton_3f57027c",
    cva: { variants: { state: { [bw]: Sw, opened: Pw } } },
  }),
  Bw = Bt.resolve("strings"),
  Ow = Bt.resolve("views"),
  Vw = $s(function ({
    type: e,
    opened: t,
    buttonState: a,
    crewBackWarning: s,
    iconPostfix: n,
    size: r = nw,
    onMouseEnter: i,
    onClick: o,
    classNames: l,
    className: c,
    ...d
  }) {
    const u = kw(),
      [m, p] = (0, wn.useState)(!1),
      _ = kt(),
      h = Ha(t),
      { model: g } = Nw(),
      f = u.model.vehicleMenu?.[e]?.get(),
      v = f ? le(f) : void 0,
      { stateReason: b } = g.computes.getMenuItem(uw.crewBack),
      y = a === bw,
      C = t ? "opened" : a,
      j = Nt(r, "upscale"),
      w = (e === ow && s) || y ? vw : a,
      N = y ? vw : w,
      I = Cs({ body: Bw.readOrEmpty("crew_operations.return.error.noPrevious") }),
      k = x(
        "simple",
        (0, wn.useMemo)(
          () => ({
            resId: Ow.read((e) => e.mono.tooltips.tooltips("resId")),
            header: Bw.readOrEmpty(`hangar.vehicleMenu.menuButton.tooltip.${e}.header`),
            body: Bw.readOrEmpty(`hangar.vehicleMenu.menuButton.tooltip.${e}.body`),
            keyButtonCode: v,
            keyButtonTitle: Bw.readOrEmpty("hangar.vehicleMenu.menuButton.tooltip.hotkey.title"),
          }),
          [e, v],
        ),
      );
    (0, wn.useEffect)(() => {
      t && !1 === h && _.play("expand", { target: "vehicle-menu-widget:button" });
    }, [t, h, _]);
    const S = y && e === ow && "battleNeeded" === b ? I : y ? void 0 : k;
    return (0, ir.jsxs)(Dw, {
      ...d,
      ...S,
      state: C,
      onMouseEnter: function (e) {
        (S?.onMouseEnter(e),
          y ||
            (_.play("mouse-enter", { target: "vehicle-menu-widget:button", original: e }),
            p(!0),
            i?.(e)));
      },
      onMouseLeave: function () {
        (p(!1), S?.onMouseLeave());
      },
      onClick: function (t) {
        (S?.onClick(),
          y || (_.play("click", { target: "vehicle-menu-widget:button", original: t }), o(e)));
      },
      "data-test-id": e,
      className: l?.base,
      children: [
        !y &&
          (0, ir.jsxs)(ir.Fragment, {
            children: [
              (0, ir.jsx)(mt, {
                path: `hangar.vehicleMenu.${j}.btn_${w}`,
                className: qt(Ew, (m || t) && Mw, l?.background),
              }),
              (0, ir.jsx)(mt, {
                path: `hangar.vehicleMenu.${j}.btn_${w}_opened`,
                className: qt(Ew, !t && Mw, l?.backgroundOpened),
              }),
              !t &&
                (0, ir.jsx)(mt, {
                  path: `hangar.vehicleMenu.${j}.btn_${w}_hover`,
                  className: qt(Ew, !m && Mw, l?.backgroundHovered),
                }),
            ],
          }),
        e !== lw &&
          !t &&
          (0, ir.jsx)(mt, {
            path: `hangar.vehicleMenu.${j}.arrow_${N}`,
            className: qt(Aw, l?.arrow),
          }),
        (!t || y) &&
          (0, ir.jsx)(mt, {
            path: `hangar.vehicleMenu.${j}.${e}_${n}`,
            className: qt(Tw, l?.icon),
          }),
        y &&
          (0, ir.jsx)(mt, {
            path: `hangar.vehicleMenu.${j}.btn_disabled`,
            className: qt(Lw, l?.overlay),
          }),
      ],
    });
  }),
  Rw = {
    "media-wrapper": "MenuItem_media-wrapper_28be5e00",
    root: "MenuItem_root_28be5e00",
    hover: "MenuItem_hover_344959e8",
    disabledOverlay: "MenuItem_disabledOverlay_f4ce8f15",
    sideBorders: "MenuItem_sideBorders_52632696",
    base: "MenuItem_37b3ba75",
    inner: "MenuItem_inner_7b3a0c1",
    inner__disabled: "MenuItem_inner__disabled_be62900b",
    sideBorder: "MenuItem_sideBorder_7c07d72d",
    inner__warning: "MenuItem_inner__warning_28be5e00",
    sideBorder__left: "MenuItem_sideBorder__left_3188559f",
    inner__critical: "MenuItem_inner__critical_28be5e00",
    sideBorder__right: "MenuItem_sideBorder__right_b63d0a05",
    icon: "MenuItem_icon_cfe743f0",
    iconImage: "MenuItem_iconImage_5c399bab",
    title: "MenuItem_title_4f50bf02",
    title__hasHotkey: "MenuItem_title__hasHotkey_f656354b",
    counter: "MenuItem_counter_700c76dd",
    hotKey: "MenuItem_hotKey_5db2e99",
    hotKeyBackground: "MenuItem_hotKeyBackground_a1365519",
    hotKeyBorder: "MenuItem_hotKeyBorder_f7c4ab4c",
    hotKeyContent: "MenuItem_hotKeyContent_8c7bbb86",
    warningIcon: "MenuItem_warningIcon_9a54d136",
  },
  Hw = Bt.resolve("strings"),
  $w = Bt.resolve("intl"),
  zw = (e) => {
    const [t, a] = Ba(Sa($t(e), as()), ["h", "m"]);
    return `${((e) => String(Math.max(parseInt(e), 0)).padStart(2, "0"))(t)}:${((e) => String(Math.max(parseInt(e, 10) || 0, 1)).padStart(2, "0"))(a)}`;
  },
  Fw = $s(function ({ id: e, size: t = nw, researchItem: a, onClick: s }) {
    const n = kt(),
      { model: r } = Nw(),
      { state: i, stateReason: o, counter: l, params: c } = r.computes.getMenuItem(e),
      d = Nt(t, "upscale"),
      u = kw().model.vehicleMenu,
      m = (function (e) {
        const t = mw.find((t) => uw[t] === e);
        return (Ds(void 0 !== t, `Unknown menu item id = ${e}`), t);
      })(e),
      p = u?.[m]?.get(),
      _ = p ? le(p) : void 0,
      h = Cs({ body: Hw.readOrEmpty("crew_operations.return.error.noPrevious") }),
      g = Cs({
        body: Hw.readOrEmpty("crew_operations.return.warning.memberDemobilized.tooltip.body"),
      }),
      f = c?.expirationTimestamp,
      v = c?.tooltipKey,
      b = e === uw.proBoost && v && ((e) => dw.includes(e))(v),
      x = f ? zw(f) : "",
      y = Cs({
        header: b ? Hw.readOrEmpty(`hangar.vehicleMenu.proBoostTooltips.${v}.header`) : "",
        body: b
          ? ka(Hw.readOrEmpty(`hangar.vehicleMenu.proBoostTooltips.${v}.body`), {
              time: x,
              vehicle: c?.vehicle ?? "",
            })
          : "",
      });
    if (i === xw) return null;
    return (0, ir.jsx)("div", {
      className: Rw.base,
      ...(e === uw.crewBack &&
        (i === bw && "battleNeeded" === o
          ? h
          : i === vw && "crewMembersRetired" === o
            ? g
            : void 0)),
      ...(b && y),
      children: (0, ir.jsxs)("div", {
        className: qt(Rw.inner, Rw[`inner__${i}`]),
        onClick: function (t) {
          i !== bw && (n.play("click", { target: "vehicle-menu-widget:item", original: t }), s(e));
        },
        onMouseEnter: function (e) {
          i !== bw && n.play("mouse-enter", { target: "vehicle-menu-widget:item", original: e });
        },
        "data-test-id": m,
        children: [
          (0, ir.jsx)("div", { className: Rw.hover }),
          (0, ir.jsxs)("div", {
            className: Rw.sideBorders,
            children: [
              (0, ir.jsx)("div", { className: qt(Rw.sideBorder, Rw.sideBorder__left) }),
              (0, ir.jsx)("div", { className: qt(Rw.sideBorder, Rw.sideBorder__right) }),
            ],
          }),
          (0, ir.jsx)("div", {
            className: Rw.icon,
            children: (0, ir.jsx)(mt, {
              path: `hangar.vehicleMenu.${d}.${m}${i === gw && a && e === uw.research ? `_${pw[a]}` : i === vw || i === bw ? "" : `_${i}`}`,
              className: Rw.iconImage,
            }),
          }),
          (0, ir.jsxs)("div", {
            className: qt(Rw.title, _ && Rw.title__hasHotkey),
            children: [
              (0, ir.jsx)(yt, {
                path: `hangar.vehicleMenu.menuItem.${m}.title`,
                params:
                  e === uw.proBoost
                    ? c?.isActive
                      ? {
                          activeOrCountdown: Hw.readOrEmpty(
                            "hangar.vehicleMenu.menuItem.proBoost.active",
                          ),
                        }
                      : c?.expirationTimestamp
                        ? { activeOrCountdown: `[${x}]` }
                        : { activeOrCountdown: "" }
                    : {},
              }),
              l > 0 &&
                (0, ir.jsx)(yt, {
                  path: "hangar.vehicleMenu.menuItem.counter",
                  params: { count: $w.formatNumber("integral", l) },
                  className: Rw.counter,
                }),
              _ &&
                (0, ir.jsx)(bt, {
                  silent: !0,
                  idle: !0,
                  keyCode: _,
                  classNames: {
                    base: Rw.hotKey,
                    background: Rw.hotKeyBackground,
                    border: Rw.hotKeyBorder,
                    content: Rw.hotKeyContent,
                  },
                  children: (0, ir.jsx)(bt.Code, {}),
                }),
            ],
          }),
          e === uw.crewBack &&
            i === vw &&
            "crewMembersRetired" === o &&
            (0, ir.jsx)(mt, { path: "hangar.vehicleMenu.icon_alert", className: Rw.warningIcon }),
          i === bw && (0, ir.jsx)("div", { className: Rw.disabledOverlay }),
        ],
      }),
    });
  }),
  Ww = "MenuList_border_478c22c4",
  qw = "MenuList_bottom_c28a1943",
  Zw = "MenuList_cea03bfd",
  Gw = "MenuList_content_102c53c8",
  Uw = "MenuList_checkbox_d5741047",
  Kw = "MenuList_label_8b8f8c2a",
  Xw = "MenuList_checkbox__checked_5a4f974e",
  Yw = "MenuList_checkbox__disabled_5a4f974e",
  Jw = "MenuList_topItem_6a7889e4",
  Qw = "MenuList_autoReturn_841be836",
  eN = "MenuList_divider_af7e286c",
  tN = "MenuList_bottomBorder_bad1a96",
  aN = "MenuList_notch_265b362a",
  sN = $s(function ({ buttonState: e, size: t, className: a }) {
    const { model: s, controls: n } = Nw(),
      r = s.opened.get(),
      i = s.screenID.get(),
      o = s.computes.researchItem(),
      l = Bt.resolve("strings"),
      c = Cs({ body: l.readOrEmpty("crew_operations.return.error.noPrevious") }),
      d = at(r, {
        from: { opacity: 0 },
        enter: { opacity: 1 },
        leave: { opacity: 0 },
        config: ue.stiff,
      });
    if (!i) return;
    const { state: u, stateReason: m } = s.computes.getMenuItem(uw.crewAutoReturn),
      p = u === xw;
    const _ = e === fw || e === gw ? e : "default",
      h = u === vw;
    return (
      i !== lw &&
      d(
        (e, s) =>
          s &&
          (0, ir.jsxs)(O.div, {
            className: qt(Zw, a),
            style: e,
            children: [
              (0, ir.jsxs)("div", {
                className: Gw,
                children: [
                  i === ow &&
                    (0, ir.jsxs)("div", {
                      className: Jw,
                      children: [
                        (0, ir.jsx)("div", {
                          className: Qw,
                          ...(p && "battleNeeded" === m && c),
                          children: (0, ir.jsx)(Q, {
                            checked: h,
                            disabled: p,
                            onCheckedChange: () => n.navigateTo(uw.crewAutoReturn),
                            size: gt.small,
                            className: qt(Uw, h && Xw, p && Yw),
                            classNames: { label: Kw },
                            children: l.readOrEmpty(
                              "hangar.vehicleMenu.menuItem.crewAutoReturn.title",
                            ),
                          }),
                        }),
                        (0, ir.jsx)("div", { className: eN }),
                      ],
                    }),
                  ws(Cw[i], (e) =>
                    (0, ir.jsx)(
                      Fw,
                      {
                        id: e,
                        size: t,
                        onClick: (e) => {
                          (n.navigateTo(e), n.close());
                        },
                        researchItem: o,
                      },
                      e,
                    ),
                  ),
                ],
              }),
              (0, ir.jsx)("div", { className: Ww }),
              (0, ir.jsxs)("div", {
                className: qw,
                children: [
                  (0, ir.jsx)(mt, {
                    path: `hangar.vehicleMenu.menu_bottom_left_${_}`,
                    className: tN,
                  }),
                  (0, ir.jsx)("div", { className: aN }),
                  (0, ir.jsx)(mt, {
                    path: `hangar.vehicleMenu.menu_bottom_right_${_}`,
                    className: tN,
                  }),
                ],
              }),
            ],
          }),
      )
    );
  }),
  nN = new Set(["text", "search", "url", "tel", "email", "password", "number"]);
var rN = $s(function () {
    const e = kw().model.vehicleMenu,
      t = kt(),
      { model: a, controls: s } = Nw(),
      n = a.opened.get();
    (ee(n ? "Escape" : "NONE", s.close), ee(n ? "Space" : "NONE", s.close));
    for (const [r, i] of Object.entries(e)) {
      const e = le(i.get()),
        o = uw[r],
        { state: l } = a.computes.getMenuItem(o);
      ft(l === bw || l === xw ? "NONE" : e, (e) => {
        var a;
        e.shiftKey ||
          e.altKey ||
          e.ctrlKey ||
          (document.activeElement &&
            !((a = document.activeElement) instanceof HTMLTextAreaElement
              ? a.disabled || a.readOnly
              : !(a instanceof HTMLInputElement
                  ? !a.disabled && !a.readOnly && nN.has(a.type)
                  : a instanceof HTMLElement && a.isContentEditable))) ||
          (t.play("hot-key", { target: "wehicle_menu_widget:screen", original: e }),
          lt.contextMenu.hideAll(),
          s.navigateTo(o),
          n && s.close());
      });
    }
    return (
      Ve(() =>
        Xa.down(([e, t]) => {
          "outside" === t && s.close();
        }),
      ),
      null
    );
  }),
  iN = {
    "media-wrapper": "VehicleMenuWidget_media-wrapper_de68ce43",
    root: "VehicleMenuWidget_root_de68ce43",
    base: "VehicleMenuWidget_80bb906f",
    menu: "VehicleMenuWidget_menu_54752133",
    menu__vehicle: "VehicleMenuWidget_menu__vehicle_6691c8cb",
    menu__crew: "VehicleMenuWidget_menu__crew_9d49d2d3",
    menu__customization: "VehicleMenuWidget_menu__customization_7cda5bdd",
  },
  oN = { rootId: Bt.resolve("aliases").read((e) => e.hangar.shared.KeyBindings("resId")) },
  lN = $s(function ({ className: e, keyBindingsProviderOptions: t = oN }) {
    const { model: a, controls: s } = Nw(),
      n = a.screenID.get(),
      r = a.computes.getButtonState,
      i = a.computes.researchItem(),
      { state: o } = a.computes.getMenuItem(uw.crewAutoReturn),
      { state: l } = a.computes.getMenuItem(uw.crewBack),
      { state: c } = a.computes.getMenuItem(uw.fieldModification),
      { state: d } = a.computes.getMenuItem(uw.vehSkillTree),
      { state: u } = a.computes.getMenuItem(uw.easyEquip),
      { state: m } = a.computes.getMenuItem(uw.quickTraining),
      { state: p } = a.computes.getMenuItem(uw.customization),
      { state: _ } = a.computes.getMenuItem(uw.proBoost),
      h = Ua(
        (0, wn.useCallback)(() => {
          s.close();
        }, [s]),
      ),
      g = sa({ value: nw }, { large: { value: rw } }),
      f = r(Cw[ow]),
      v = { [iw]: r(Cw[iw]), [ow]: f, [lw]: p };
    function b(e) {
      if (e === iw) {
        const e = v[iw] === bw ? "_disable" : "";
        if (v[iw] === fw) return v[iw];
        if (u === gw) return `${cw.easyEquip}${e}`;
        if (i) return `${pw[i]}${e}`;
        if (c === gw) return `${cw.fieldModification}${e}`;
        if (d === gw) return `${cw.vehSkillTree}${e}`;
        if (_ === gw) return `${cw.proBoost}${e}`;
      } else if (e === ow) {
        if (m === gw) return gw;
        if (l === fw || l === gw) return "default";
        if (o === vw && v[ow] !== gw) return "autoReturn";
      }
      return "default";
    }
    function x(e) {
      e !== lw ? (n === e ? s.close() : s.open(e)) : s.navigateTo(uw.customization);
    }
    return (
      (0, wn.useEffect)(() => {
        n === ow && f === bw && s.close();
      }, [n, f, s]),
      (0, ir.jsx)(Iw, {
        options: t,
        children: (0, ir.jsxs)("div", {
          ref: h,
          className: qt(iN.base, e),
          children: [
            n !== lw &&
              (0, ir.jsx)("div", {
                className: qt(iN.menu, n && iN[`menu__${n}`]),
                children: (0, ir.jsx)(sN, { buttonState: n ? r(Cw[n]) : vw, size: g.value }),
              }),
            yw.map((e) =>
              (0, ir.jsx)(
                Vw,
                {
                  type: e,
                  opened: n === e,
                  buttonState: v[e],
                  crewBackWarning: m !== gw && (l === fw || l === gw),
                  iconPostfix: b(e),
                  size: g.value,
                  onClick: x,
                },
                e,
              ),
            ),
            (0, ir.jsx)(rN, {}),
          ],
        }),
      })
    );
  }),
  cN = "VehicleMenu_menu_2b35ec",
  dN = "VehicleMenu_menu__screenMode_bf623a9b",
  uN = { rootId: Bt.resolve("aliases").read((e) => e.hangar.shared.VehicleMenu("resId")) };
function mN({ className: e, screenModeEnabled: t }) {
  return (0, ir.jsx)(ww, {
    options: uN,
    children: (0, ir.jsx)("div", { className: qt(cN, t && dN, e), children: (0, ir.jsx)(lN, {}) }),
  });
}
var pN = (e) => {
  const t = e?.showDelay || 400,
    a = (0, wn.useRef)({ ...e.args }),
    s = (0, wn.useRef)(null),
    n = Na(),
    r = L({ ...e, showDelay: 0, args: a.current });
  return {
    containerRef: s,
    tooltipProps: {
      ...r,
      onMouseEnter: (i) => {
        n.run(() => {
          if (s.current) {
            const t = s.current.getBoundingClientRect(),
              n = s.current.parentElement?.getBoundingClientRect();
            (Object.assign(a.current, e.args),
              (a.current.positionY = Math.floor(rt(t.y)) - 13),
              (a.current.positionX = Math.floor(rt(n?.x || t.x)) - 10));
          }
          r.onMouseEnter(i);
        }, t);
      },
      onMouseLeave: () => {
        (n.clear(), r.onMouseLeave());
      },
    },
  };
};
function _N() {
  const { screenWidthRem: e } = Tt();
  return e < v.large.width;
}
var hN = wn.createContext(void 0);
function gN() {
  const e = (0, wn.useContext)(hN);
  return (Ds(void 0 !== e, "WidgetAnimationContext is undefined"), e);
}
var fN = "small",
  vN = "big",
  bN = "full",
  xN = "medium",
  yN = "small",
  CN = "appear",
  jN = "fadeIn",
  wN = "slideUpIn",
  NN = "battlePass",
  IN = "missions",
  kN = "personalMissions",
  SN = { from: { y: 0, x: 0, opacity: 0, height: 0, width: 0 } };
function PN(e, t) {
  return e >= 2
    ? (function (e) {
        return 4 === e ? xN : 5 === e ? yN : bN;
      })(t)
    : bN;
}
function EN(e) {
  const t = new Map();
  for (let a = 0; a <= e.length; a++) {
    const s = e[a];
    t.set(s, { rowIndex: a, columnIndex: 0, size: bN });
  }
  return t;
}
function MN(e) {
  return -(Math.cos(Math.PI * e) - 1) / 2;
}
var LN = { duration: 400, easing: MN };
new Map([
  [NN, { position: 0 }],
  [
    "events",
    {
      position: 100,
      layoutCreator: function (e) {
        const t = new Map();
        for (let a = 0; a <= e.length; a++) {
          const s = e[a];
          t.set(s, {
            rowIndex: Math.min(a, 2),
            columnIndex: Math.max(a - 2, 0),
            size: PN(a, e.length),
          });
        }
        return t;
      },
    },
  ],
  [
    "missionsSlider",
    {
      position: 150,
      adaptive: { [fN]: { gap: 7, cardHeight: 28 }, [vN]: { gap: 10, cardHeight: 28 } },
    },
  ],
  [
    IN,
    {
      position: 200,
      adaptive: { [fN]: { gap: 7, maxRowsAmount: 3 }, [vN]: { gap: 10, maxRowsAmount: 3 } },
    },
  ],
  [
    kN,
    {
      position: 300,
      adaptive: {
        [fN]: {
          layoutCreator: function (e, t) {
            if (1 === e.length || t.breakpoint.weight >= v.medium.weight) return EN(e);
            const a = new Map();
            for (let s = 0; s < e.length; s++) {
              const t = e[s];
              a.set(t, { rowIndex: Math.floor(s / 2), columnIndex: s % 2, size: xN });
            }
            return a;
          },
        },
      },
    },
  ],
]);
var AN = { duration: 200, easing: MN };
function TN(e, t, a, s = !0) {
  const n = a.getCardAnimationProps(e),
    r = a.getCardRow(e),
    i = a.getMaxCardRow(t),
    o = a.getVisibleRowsAmount(),
    l = s ? LN.duration : 0,
    c = t.includes(e);
  return {
    from: c ? { ...n, opacity: 0 } : {},
    to: n,
    delay: c ? l + Math.max(100 * (o - i), 0) : Math.max(100 * (o - i - r), 0),
    config: LN,
  };
}
function DN(e) {
  return { to: { x: q(rt(e) + 100), opacity: 0 }, config: { duration: 300, easing: MN } };
}
function BN(e, t, a) {
  const s = e.dataset.id,
    n = t.getCard(s),
    r = t.getCardHeight(s);
  if (!n || !r) return "";
  const i = rt(n.getPropValue("opacity")),
    o = rt(n.getPropValue("height"));
  if (o < r || 0 === i) return "";
  const l = rt(n.getPropValue("width")),
    c = rt(n.getPropValue("y")),
    d = rt(n.getPropValue("x")),
    u = t.getCardSize(s) !== bN,
    m = Math.round(d),
    p = Math.round(d + l) - 1,
    _ = Math.round(c),
    h = {
      top: `H${m}x${_}`,
      bottom: `H${m}x${Math.round(c + o) - 1}`,
      left: `V${_}x${m}`,
      right: `V${_}x${p}`,
    },
    g = {};
  return (
    Object.keys(h).forEach((e) => {
      const t = !a.has(h[e]) || (u && ("top" === e || "bottom" === e));
      (t && a.add(h[e]), (g[e] = t));
    }),
    (function (e) {
      return [e?.top, e?.right, e?.bottom, e?.left]
        .map((e) => (void 0 === e || e ? "1rem" : "0"))
        .join(" ");
    })(g)
  );
}
var ON = {
    [fN]: { gap: 0, cardHeight: 74, cardWidth: 241 },
    [vN]: { gap: 0, cardHeight: 74, cardWidth: 319 },
  },
  VN = { [bN]: 1, [xN]: 0.5, [yN]: 1 / 3 };
function RN(e, t) {
  return { ...ON[e], ...t?.[e] };
}
var HN = class {
    _widgetConfig;
    _sortedGroupsCache;
    _cards = new Map();
    _cachedLayout;
    _sliders;
    constructor(e) {
      this._widgetConfig = e;
    }
    get _layout() {
      return (
        void 0 === this._cachedLayout && (this._cachedLayout = this._buildLayout()),
        this._cachedLayout
      );
    }
    get _sortedGroups() {
      return (
        void 0 === this._sortedGroupsCache &&
          (this._sortedGroupsCache = (function (e, t) {
            return Array.from(e.entries()).sort(
              (e, a) => (t?.get(e[0]) ?? e[1].position) - (t?.get(a[0]) ?? a[1].position),
            );
          })(this._widgetConfig.groups, this._groupPositionOverride)),
        this._sortedGroupsCache
      );
    }
    get _groupPositionOverride() {
      return new Map(
        this.sliders.reduce((e, { sliderId: t, items: a }) => {
          const s = this._widgetConfig.groups.get(t).position + 1;
          return (a.forEach(({ id: t }) => e.push([t, s])), e);
        }, []),
      );
    }
    _buildLayout() {
      const e = {
          sortedCards: [],
          animationProps: new Map(),
          groupCardIds: new Map(),
          cardToRow: new Map(),
          cardSizes: new Map(),
          rowsAmountByGroup: new Map(),
          visibleRowsAmount: 0,
        },
        t = new Map(
          this.sliders.reduce(
            (e, { selectedSlideId: t, items: a }) => (
              a.forEach(({ id: a }) => e.push([a, t === a])),
              e
            ),
            [],
          ),
        ),
        a = this._widgetConfig.visibleRowsAmount + this.sliders.length,
        s = this._groupPositionOverride;
      var n;
      ((e.sortedCards = Array.from(this._cards).sort(([, e], [, t]) => {
        if (e.groupId !== t.groupId) {
          const a = this._widgetConfig.groups.get(e.groupId),
            n = this._widgetConfig.groups.get(t.groupId);
          if (a && n) return (s.get(e.groupId) ?? a.position) - (s.get(t.groupId) ?? n.position);
        }
        return e.position - t.position;
      })),
        (n = e.groupCardIds),
        e.sortedCards.forEach(([e, { groupId: t }]) => {
          (n.has(t) || n.set(t, []), n.get(t)?.push(e));
        }));
      let r = 0,
        i = 0;
      return (
        this._sortedGroups.forEach(([s, n]) => {
          const o = e.groupCardIds.get(s);
          if (!o || !1 === t.get(s)) return;
          const {
            gap: l,
            cardHeight: c,
            cardWidth: d,
            maxRowsAmount: u,
            layoutCreator: m,
          } = RN(this._widgetConfig.size, n.adaptive);
          r > 0 && !t.has(s) && l && (r += q(l));
          const p = q(c),
            _ = o.filter((e) => this._cards.get(e)?.visible),
            h = (m || n.layoutCreator || EN)(_, this._widgetConfig.media);
          let g = 0;
          for (const t of o) {
            const s = h.get(t);
            if (!s) {
              e.animationProps.set(t, SN.from);
              continue;
            }
            const { rowIndex: n, columnIndex: o, size: l } = s,
              c = Math.ceil(d * VN[l]),
              m = n + 1,
              _ = i + m,
              f = void 0 === u || m <= u;
            (e.cardToRow.set(t, _),
              e.cardSizes.set(t, l),
              e.animationProps.set(t, {
                height: p,
                width: q(c),
                opacity: f && a >= _ ? 1 : 0,
                x: q(o * (c - 1)),
                y: r + n * (p - 1),
              }),
              f && (g = Math.max(m, g)));
          }
          ((r += (p - 1) * g), (i += g), e.rowsAmountByGroup.set(s, g));
        }),
        (e.visibleRowsAmount = i),
        e
      );
    }
    _buildSlidersCache() {
      const e = (e) =>
        Array.from(this.getRegisteredCards().entries()).some(
          ([, t]) => t.visible && t.groupId === e,
        );
      return Array.from(this.getWidgetConfig().groups.entries())
        .filter(
          ([, { slider: t }]) => void 0 !== t && t.items.filter(({ id: t }) => e(t)).length > 1,
        )
        .map(([t, { slider: a }]) => {
          const s = a.items.filter(({ id: t }) => e(t)).sort((e, t) => e.weight - t.weight);
          return {
            sliderId: t,
            selectedSlideId:
              a.selectedSlideId && e(a.selectedSlideId) ? a.selectedSlideId : s[0].id,
            items: s,
          };
        });
    }
    clearGroupsCache() {
      this._sortedGroupsCache = void 0;
    }
    clearCachedLayout() {
      this._cachedLayout = void 0;
    }
    clearSliderCache() {
      this._sliders = void 0;
    }
    clearCache() {
      (this.clearCachedLayout(), this.clearSliderCache(), this.clearGroupsCache());
    }
    register(e, t) {
      (this._cards.set(e, t), this.clearCache());
    }
    updateCard(e, t) {
      const a = this._cards.get(e);
      a && (Object.assign(a, t), this.clearCache());
    }
    unregister(e) {
      (this._cards.delete(e), this.clearCache());
    }
    getRegisteredCards() {
      return this._cards;
    }
    getWidgetConfig() {
      return this._widgetConfig;
    }
    updateWidgetConfig(e) {
      (Object.assign(this._widgetConfig, e), this.clearCache());
    }
    getCard(e) {
      return this._cards.get(e);
    }
    getCardAnimationProps(e) {
      return this._layout.animationProps.get(e) || SN.from;
    }
    getCardRow(e) {
      return this._layout.cardToRow.get(e) || 0;
    }
    getCardSize(e) {
      return this._layout.cardSizes.get(e) || bN;
    }
    getCardHeight(e) {
      const t = this.getCard(e)?.groupId;
      if (!t) return;
      const a = this._widgetConfig.groups.get(t);
      return RN(this._widgetConfig.size, a?.adaptive).cardHeight;
    }
    getMaxCardRow(e) {
      return Math.max(...e.map((e) => this.getCardRow(e)));
    }
    getVisibleRowsAmount() {
      return this._layout.visibleRowsAmount;
    }
    getGroupCardIds(e) {
      return this._layout.groupCardIds.get(e) || [];
    }
    getSliderById(e) {
      return this.sliders.find((t) => e === t.sliderId);
    }
    get sliders() {
      return (
        void 0 === this._sliders && (this._sliders = this._buildSlidersCache()),
        this._sliders
      );
    }
    get cardPositionsInLayout() {
      return new Map(this._layout.sortedCards.map(([e], t) => [e, t]));
    }
    findMaxVisibleRowsInGroup(e) {
      const t = this._widgetConfig.groups.get(e);
      if (!t) return 0;
      let a = 0;
      for (let s = 0; s < this._sortedGroups.length; s++) {
        const [n] = this._sortedGroups[s];
        if (n === e) {
          const { maxRowsAmount: e } = RN(this._widgetConfig.size, t.adaptive),
            s = this._widgetConfig.visibleRowsAmount - a;
          return e ? Math.min(s, e) : s;
        }
        const r = this._layout.rowsAmountByGroup.get(n);
        r && (a += r);
      }
      return 0;
    }
    isCardDisplaying(e) {
      return void 0 !== this._layout.cardToRow.get(e);
    }
    async runCardAnimations(e) {
      await Promise.all(
        this._layout.sortedCards.map(async ([t, a]) => {
          const s = e(t, a);
          s && (await a.startLayoutAnimation(s));
        }),
      );
    }
  },
  $N = "Card_82475c",
  zN = "Card_borderHelper_9f37b536",
  FN = "Card_border_a649c143",
  WN = "Card_card__enabled_4c476d8b",
  qN = {
    [CN]: function (e, t, a) {
      const s = TN(e, t, a, !1);
      return { ...s, from: t.includes(e) ? { ...s.from, height: 0 } : s.from };
    },
    [jN]: TN,
    [wN]: function (e, t, a) {
      const s = TN(e, t, a, !1);
      if (t.includes(e)) {
        const t = a.getCardAnimationProps(e).y + q(a.getCardHeight(e));
        return { ...s, from: { ...s.from, y: t } };
      }
      return s;
    },
  };
function ZN({
  children: e,
  groups: t,
  maxVisibleRowsAmount: a,
  onSlideChanged: s,
  slidersConfig: n,
  autostart: r = !0,
}) {
  const i = _N() ? fN : vN,
    o = Tt(),
    l = a ?? ((c = o.screenHeightRem) > 900 ? (c > 1016 ? 7 : 6) : 5);
  var c;
  const { enqueue: d, runDequeue: u } = (function () {
      const e = (0, wn.useRef)([]),
        t = (0, wn.useRef)(!1),
        a = (0, wn.useRef)(!1),
        s = Pt(() => {
          if (t.current || !a.current) return;
          const n = e.current.shift();
          n &&
            ((t.current = !0),
            n
              .promise()
              .then(() => {
                ((t.current = !1), n.resolve(), s());
              })
              .catch(() => {
                ((t.current = !1), n.reject(), s());
              }));
        });
      return {
        enqueue: Pt(
          (t) =>
            new Promise((a, n) => {
              (e.current.push({ promise: t, resolve: a, reject: n }), s());
            }),
        ),
        runDequeue: Pt(() => {
          ((a.current = !0), s());
        }),
      };
    })(),
    m = (0, wn.useRef)(null),
    p = (0, wn.useRef)(r),
    _ = (0, wn.useRef)(!1),
    h = (0, wn.useRef)({}),
    g = (0, wn.useRef)(new HN({ size: i, visibleRowsAmount: l, groups: t, media: o })),
    f = (0, wn.useRef)(new Map()),
    v = Pt((e) => {
      const t = m.current?.querySelectorAll(`.${zN}`);
      t &&
        (function (e, t, a) {
          const s = new Set();
          a && (a.style.borderImageWidth = BN(a, t, s));
          const n = t.cardPositionsInLayout;
          Array.from(e)
            .sort((e, t) => {
              const a = n.get(e.dataset.id) ?? 0;
              return (n.get(t.dataset.id) ?? 0) - a;
            })
            .forEach((e) => {
              e !== a && (e.style.borderImageWidth = BN(e, t, s));
            });
        })(t, g.current, e);
    }),
    b = Pt(async (e) => {
      (v(),
        await g.current.runCardAnimations((t, a) => {
          const s = e({ id: t, settings: a });
          if (void 0 !== s) return { ...s, onChange: () => v() };
        }),
        v());
    }),
    x = Pt(async (e = !0) => {
      if (!p.current) return;
      let t = 0,
        a = 0;
      await b(({ id: s, settings: n }) => {
        const r = g.current.getCardAnimationProps(s),
          i = r.y,
          o = n.getPropGoalValue("y");
        let l = 0;
        return (
          o !== i && (0 === n.getPropGoalValue("x") && (o > i ? t++ : a++), (l = o > i ? t : a)),
          { delay: e ? 0 : 100 * l, to: r, immediate: e, config: LN }
        );
      });
    }),
    y = Pt(async (e, t = CN) => {
      const a = e.filter((e) => {
        const t = g.current.getCard(e);
        return void 0 !== t && !t.visible;
      });
      if (!a.length) return;
      a.forEach((e) => {
        g.current.updateCard(e, { visible: !0 });
      });
      const s = qN[t];
      await b((e) => s(e.id, a, g.current));
    }),
    C = Pt((e, t = !0) => !(t && !g.current.getCard(e)?.visible) && g.current.isCardDisplaying(e)),
    j = Gt(),
    w = Pt((e, t) => {
      const a = g.current.getSliderById(e),
        n = f.current.get(e) || a?.selectedSlideId;
      if (!a || !a.items.some(({ id: e }) => t === e) || n === t) return;
      const r = n,
        i =
          a.items.findIndex(({ id: e }) => e === r) < a.items.findIndex(({ id: e }) => e === t)
            ? "left"
            : "right",
        o = (e, t) =>
          Array.from(g.current.getRegisteredCards().entries())
            .filter(([, t]) => t.groupId === e)
            .forEach(([e]) => t(e)),
        l = f.current.has(e);
      (f.current.set(e, t),
        j.trigger("change", e, t, r, i),
        s?.(e, t),
        l ||
          d(async () => {
            const t = new Map(g.current.getWidgetConfig().groups),
              a = t.get(e);
            if (!a || !a.slider) return;
            const s = f.current.get(e);
            if ((f.current.delete(e), s === a.slider.selectedSlideId)) return;
            const n = new Map();
            (o(r, (e) =>
              n.set(
                e,
                (function (e, t, a) {
                  const s = a.getCardAnimationProps(e);
                  if (1 !== s.opacity) return;
                  const n = "left" === t ? -1 : 1;
                  return { to: { x: s.x + q(50 * n), opacity: 0 }, config: AN };
                })(e, i, g.current),
              ),
            ),
              (a.slider.selectedSlideId = s),
              g.current.updateWidgetConfig({ groups: t }),
              o(s, (e) =>
                n.set(
                  e,
                  (function (e, t, a) {
                    const s = a.getCardAnimationProps(e);
                    if (1 !== s.opacity) return;
                    const n = "left" === t ? -1 : 1;
                    return {
                      from: { ...s, x: s.x - q(50 * n), opacity: 0 },
                      to: { x: s.x, opacity: 1 },
                      delay: AN.duration,
                      config: AN,
                    };
                  })(e, i, g.current),
                ),
              ),
              await b((e) => n.get(e.id)));
          }));
    }),
    N = Pt(() => {
      (p.current ? console.warn("Animations loop already started") : ((p.current = !0), x()),
        _.current || ((_.current = !0), u()));
    }),
    I = (0, wn.useMemo)(() => {
      const e = (e, t) => {
          const a = new Map(g.current.getWidgetConfig().groups);
          (a.set(e, t), g.current.updateWidgetConfig({ groups: a }));
        },
        t = (e) => {
          const t = new Map(g.current.getWidgetConfig().groups);
          (t.delete(e), g.current.updateWidgetConfig({ groups: t }));
        },
        a = (e, t) => {
          const a = g.current.getSliderById(e);
          void 0 === a || t < 0 || a.items.length <= t || w(e, a.items[t].id);
        },
        s = (e) => {
          h.current[e] || (h.current[e] = { init: _e(), mount: _e() });
        };
      return {
        getImmutableGroupsConfig: () => new Map(g.current.getWidgetConfig().groups),
        updateGroupsConfig: (e) => {
          const t = new Map(g.current.getWidgetConfig().groups);
          (Array.from(e.entries()).forEach((e) => t.set(...e)),
            g.current.updateWidgetConfig({ groups: t }));
        },
        registerCard: (e, t) => {
          g.current.register(e, t);
        },
        unregisterCard: (e) => {
          g.current.unregister(e);
        },
        updateCard: (e, t) => {
          g.current.updateCard(e, t);
        },
        isVisible: (e) => Boolean(g.current.getCard(e)?.visible),
        isUnmounting: (e) => Boolean(g.current.getCard(e)?.unmounting),
        isDisplaying: C,
        isCardRegistered: (e) => void 0 !== g.current.getCard(e),
        findMaxVisibleRowsInGroup: (e) => g.current.findMaxVisibleRowsInGroup(e),
        applyLayout: x,
        appear: y,
        addGroupConfig: e,
        removeGroupConfig: t,
        slider: {
          addSlider: (t, a) => {
            (e(t, a), j.trigger("configUpdated"));
          },
          removeSlider: (e) => {
            void 0 !== g.current.getWidgetConfig().groups.get(e)?.slider
              ? (t(e), j.trigger("configUpdated"))
              : console.warn(`Trying to remove regular group ${e} from removeSlider`);
          },
          changeSlide: w,
          addSlide: (e, t, a = !0) => {
            if (a && !n?.get(e)?.items.some(({ id: e }) => e === t.id))
              return void console.warn(`Slide ${t.id} is disabled`);
            const s = g.current.getWidgetConfig().groups.get(e);
            void 0 !== s?.slider
              ? s.slider.items.some(({ id: e }) => e === t.id)
                ? console.warn(`Slide ${t.id} already exists`)
                : (s.slider.items.push(t), g.current.clearCache(), j.trigger("configUpdated"))
              : console.warn(`No slider with id ${e}`);
          },
          removeSlide: (e, t) => {
            const a = g.current.getWidgetConfig().groups.get(e);
            if (void 0 === a?.slider) return;
            const s = a.slider.items.findIndex(({ id: e }) => e === t);
            -1 !== s &&
              (a.slider.items.splice(s, 1), g.current.clearCache(), j.trigger("configUpdated"));
          },
          slideToIndex: a,
          slideNext: (e) => {
            const t = g.current.getSliderById(e);
            if (void 0 === t) return;
            const s = f.current.get(e) || t.selectedSlideId;
            if (void 0 === s) return void a(e, 1);
            const n = t.items.findIndex(({ id: e }) => e === s);
            -1 !== n && a(e, (n + 1) % t.items.length);
          },
          slidePrev: (e) => {
            const t = g.current.getSliderById(e);
            if (void 0 === t) return;
            const s = f.current.get(e) || t.selectedSlideId;
            if (void 0 === s) return void a(e, t.items.length - 1);
            const n = t.items.findIndex(({ id: e }) => e === s);
            -1 !== n && a(e, (n + t.items.length - 1) % t.items.length);
          },
          rebuild: () => {
            (g.current.clearCache(), j.trigger("configUpdated"));
          },
          getSliders: () => g.current.sliders,
          events: { on: j.on, off: j.off },
        },
        disappear: async (e) => {
          (g.current.updateCard(e, { visible: !1 }),
            await b((t) => {
              if (e === t.id) return DN(t.settings.getPropGoalValue("x"));
            }));
        },
        disappearGroups: async (e) => {
          const t = [];
          (e.forEach((e) => {
            for (const a of g.current.getGroupCardIds(e)) t.push(a);
          }),
            t.forEach((e) => g.current.updateCard(e, { visible: !1, unmounting: !0 })),
            await b((e) => {
              const a = t.indexOf(e.id);
              if (-1 !== a)
                return { ...DN(e.settings.getPropGoalValue("x")), delay: 100 * (t.length - a) };
            }));
        },
        plugins: {
          waitForInitialization: async (e) => {
            (s(e), await h.current[e]?.init);
          },
          waitForMount: async (e) => {
            (s(e), await h.current[e]?.mount);
          },
          markAsMounted: (e) => {
            (s(e), h.current[e]?.mount.resolve());
          },
          markAsInited: (e) => {
            (s(e), h.current[e]?.init.resolve());
          },
          markAsDestroyed: (e) => {
            (h.current[e]?.init.resolve(), h.current[e]?.mount.resolve(), delete h.current[e]);
          },
        },
        updateBorders: v,
        readyForAnimations: _,
        enqueue: d,
        start: N,
      };
    }, [C, x, y, v, d, N, b, w, j, n]);
  return (
    (0, wn.useEffect)(() => {
      (g.current.updateWidgetConfig({ size: i, visibleRowsAmount: l, media: o }), x());
    }, [x, i, l, o]),
    (0, wn.useEffect)(() => {
      const e = g.current.getWidgetConfig().groups;
      void 0 !== n &&
        (Array.from(n.entries()).forEach(([t, a]) => {
          const s = e.get(t);
          s && (s.slider = { ...a });
        }),
        g.current.clearCache(),
        j.trigger("configUpdated"));
    }, [n, j]),
    (0, wn.useEffect)(() => {
      p.current && !_.current && ((_.current = !0), u());
    }),
    (0, wn.useEffect)(
      () =>
        J(() => {
          (g.current.clearCache(), x());
        }),
      [x],
    ),
    (0, ir.jsx)(hN.Provider, { value: I, children: (0, ir.jsx)("div", { ref: m, children: e }) })
  );
}
var [GN, UN] = ms()(
    ({ observableModel: e }) => {
      const t = {
          ...e.primitives(["selectedSlide"]),
          plugins: e.dict("plugins"),
          slides: e.array("slides"),
          visibleGroups: e.array("visibleGroups"),
        },
        a = Pa.structural(() =>
          t.plugins.values().map((e) => {
            const { url: t, dependencies: a } = e.get();
            return { url: t, dependencies: j(a) };
          }),
        ),
        s = Pa.primitive(() => t.selectedSlide.get());
      return {
        ...t,
        computes: {
          pathToPlugins: a,
          selectedSlide: s,
          isGroupVisible: (e) => j(t.visibleGroups.get()).includes(e),
          isSlideActive: (e) => j(t.slides.get()).some((t) => t.id === e),
        },
      };
    },
    ({ externalModel: e }) => ({
      onSlideChanged: e.createCallback((e, t) => ({ sliderId: e, slideId: t }), "onSlideChanged"),
    }),
  ),
  KN = {
    umg_widget_quest_progress: "umg_widget_quest_progress",
    umg_widget_quest_complete: "umg_widget_quest_complete",
    umg_widget_quest_reward: "umg_widget_quest_reward",
    umg_widget_quest_disappear: "umg_widget_quest_disappear",
    umg_widget_block_move: "umg_widget_block_move",
    umg_widget_block_stop: "umg_widget_block_stop",
    umg_widget_quest_complete_secondary: "umg_widget_quest_complete_secondary",
    umg_widget_quest_reward_secondary: "umg_widget_quest_reward_secondary",
    umg_widget_quest_disappear_secondary: "umg_widget_quest_disappear_secondary",
    umg_widget_quest_complete_all: "umg_widget_quest_complete_all",
    umg_widget_quest_progress_secondary: "umg_widget_quest_progress_secondary",
    umg_widget_quest_backlog: "umg_widget_quest_backlog",
    umg_widget_event_appear: "umg_widget_event_appear",
    umg_widget_event_hover_loop: "umg_widget_event_hover_loop",
    umg_widget_event_hover_loop_stop: "umg_widget_event_hover_loop_stop",
    umg_widget_event_timer: "umg_widget_event_timer",
    umg_widget_event_inactive: "umg_widget_event_inactive",
    umg_widget_event_reward: "umg_widget_event_reward",
    umg_widget_event_timer_simple: "umg_widget_event_timer_simple",
  },
  XN = Object.values(KN).reduce((e, t) => ({ ...e, [t]: Ot(t) }), {}),
  YN = (0, wn.createContext)(null);
function JN() {
  const e = (0, wn.useContext)(YN);
  return (Ds(null !== e, "AnimationsContext is null"), e);
}
function QN(e, t, a = e) {
  return e + "+" + t + "+" + a;
}
function eI(e, t, ...a) {
  let s = e.current;
  if (0 == a.length) return !1;
  for (let n = 0; n < a.length - 1; n++) {
    const e = a[n];
    ((s[e] = s[e] ?? {}), (s = s[e]));
  }
  return ((s[a[a.length - 1]] = t), !0);
}
function tI(e, ...t) {
  const a = (e, s) => {
    if (s === t.length) return et(e);
    const n = t[s];
    return n in e && ((s === t.length - 1 || a(e[n], s + 1)) && delete e[n], et(e));
  };
  return a(e.current, 0);
}
function aI(e, ...t) {
  let a = e.current;
  return t.reduce((e, t) => e?.[t], a);
}
function sI(e, ...t) {
  let a = e.current;
  return void 0 !== t.reduce((e, t) => e?.[t], a);
}
function nI(e, t, a, s) {
  Object.entries(t).forEach(([t, n]) => {
    et(n)
      ? sI(a, e, t, e) && s(t, e)
      : Object.entries(n).forEach(([n, r]) => {
          const i = n || e;
          sI(a, e, t, i) && s(t, i, r);
        });
  });
}
function rI({ storage: e, id: t, emitter: a, providerCfg: s }) {
  sI(e, t) || iI({ id: t, emitter: a, providerCfg: s });
}
function iI({ id: e, emitter: t, providerCfg: a }) {
  const s = a?.triggerId || e;
  (t.trigger(s, { id: e, ...a?.triggerParams }),
    a?.triggerCallback?.({ id: e, ...a?.triggerParams }));
}
function oI({ sound: e, soundCfg: t }) {
  e && t && ("string" == typeof t ? e.play(t) : e.play(t.eventName, t?.event));
}
function lI({ children: e }) {
  const t = Gt(),
    a = (0, wn.useRef)({}),
    s = (0, wn.useRef)({}),
    n = (0, wn.useRef)({}),
    r = fs(),
    i = Pt(({ id: e, animName: t, elementId: s = e }) => sI(a, e, t, s)),
    o = Pt((e, t, s = e) => {
      tI(a, e, t, s);
    }),
    l = Pt(
      ({ id: e, animName: t, config: s, elementId: n = e }) => (
        eI(a, s, e, t, n),
        () => o(e, t, n)
      ),
    ),
    c = Pt(
      ({
        id: e,
        animName: t,
        elementId: s = e,
        animCallParams: n,
        providerCfg: i,
        soundCfg: o,
      }) => {
        const l = aI(a, e, t, s);
        (l &&
          (i?.skip
            ? l.skip({ ...n, ...i?.animCallParams })
            : l.start({ ...n, ...i?.animCallParams })),
          oI({ sound: r, soundCfg: o }));
      },
    ),
    d = Pt(({ id: e, animName: a, elementId: n = e, providerCfg: r = {} }) => {
      const i = t.on(QN(e, a, n), () => {
        (tI(s, e, a, n), rI({ storage: s, id: e, emitter: t, providerCfg: r }), i());
      });
      eI(s, !0, e, a, n);
    }),
    u = Pt(({ complexId: e, id: a, animName: s, elementId: r = a, providerCfg: i }) => {
      const o = t.on(QN(a, s, r), function () {
          (!(function ({
            storage: e,
            complexId: t,
            groupId: a,
            animName: s,
            elementId: n,
            emitter: r,
            providerCfg: i,
          }) {
            let o = aI(e, t, a, s);
            o &&
              (o.delete(n),
              o.size || tI(e, t, a, s),
              rI({ storage: e, id: t, emitter: r, providerCfg: i }));
          })({
            storage: n,
            complexId: e,
            groupId: a,
            animName: s,
            elementId: r,
            emitter: t,
            providerCfg: i,
          }),
            o());
        }),
        l = aI(n, e, a, s);
      l ? l.add(r) : eI(n, new Set().add(r), e, a, s);
    }),
    m = Pt(({ groupId: e, groupCfg: n, providerCfg: i, soundCfg: o }) => {
      (tI(s, e),
        i?.skip ||
          i?.skipTrigger ||
          nI(e, n, a, (t, a) => {
            d({ id: e, animName: t, elementId: a, providerCfg: i });
          }),
        nI(e, n, a, (t, a, s) => {
          c({ id: e, animName: t, elementId: a, animCallParams: s, providerCfg: i });
        }),
        oI({ sound: r, soundCfg: o }),
        i?.skip && !i?.skipTrigger && iI({ id: e, emitter: t, providerCfg: i }));
    }),
    p = Pt(({ complexId: e, complexCfg: s, providerCfg: i, soundCfg: o }) => {
      if ((tI(n, e), !i?.skip && !i?.skipTrigger))
        for (let [t, n] of Object.entries(s))
          nI(t, n, a, (a, s) => {
            u({ complexId: e, id: t, animName: a, elementId: s, providerCfg: i });
          });
      for (let [t, n] of Object.entries(s))
        nI(t, n, a, (e, a, s) => {
          c({ id: t, animName: e, elementId: a, animCallParams: s, providerCfg: i });
        });
      (oI({ sound: r, soundCfg: o }),
        i?.skip && !i?.skipTrigger && iI({ id: e, emitter: t, providerCfg: i }));
    }),
    _ = (0, wn.useMemo)(
      () => ({
        registerAnimation: l,
        unRegistrateAnimation: o,
        startAnimation: c,
        startGroupAnimation: m,
        startComplexAnimation: p,
        checkRegisteredInStorage: i,
        emitter: t,
      }),
      [i, t, l, c, p, m, o],
    );
  return (0, ir.jsx)(YN.Provider, { value: _, children: e });
}
var cI = "battlePass",
  dI = "progression",
  uI = "battleAbilities",
  mI = "rentalTanks",
  pI = new Map([
    [cI, { position: 0 }],
    [
      dI,
      {
        position: 1,
        adaptive: { [fN]: { gap: 10, cardHeight: 147 }, [vN]: { gap: 10, cardHeight: 147 } },
      },
    ],
    [uI, { position: 2, adaptive: { [fN]: { cardHeight: 44 }, [vN]: { cardHeight: 44 } } }],
    [
      mI,
      {
        position: 3,
        adaptive: { [fN]: { gap: 10, cardHeight: 44 }, [vN]: { gap: 10, cardHeight: 44 } },
      },
    ],
  ]);
var _I = (function (e) {
    return ((e.Intro = "intro"), (e.Progression = "progression"), (e.Completed = "completed"), e);
  })({}),
  hI = (function (e) {
    return ((e.Waiting = "waiting"), (e.Ready = "ready"), (e.Played = "played"), e);
  })({}),
  gI = t(_a(), 1),
  fI = (0, wn.forwardRef)(function (
    {
      children: e,
      id: t,
      groupId: a,
      position: s,
      isDisabled: n = !1,
      visible: i = !1,
      className: o,
      classNames: l,
      onMouseEnter: c,
      onMouseLeave: d,
      ...u
    },
    m,
  ) {
    const p = gN(),
      [_, h] = ze(() => SN, []),
      g = (0, wn.useRef)(null),
      f = (0, wn.useRef)(U),
      v = (0, wn.useRef)(null),
      b = Pt((e) => {
        v.current && g.current && !n && p.updateBorders(e ? v.current : void 0);
      }),
      x = Pt((e) => _[e].get()),
      y = Pt((e) => _[e].goal),
      C = Pt(async (e) => {
        await new Promise((t) => {
          ((f.current = t),
            Promise.all(h.start(e)).then(() => {
              (t(), (f.current = U));
            }));
        });
      });
    return (
      Ve(() => {
        p.registerCard(t, {
          position: s,
          groupId: a,
          getPropValue: x,
          getPropGoalValue: y,
          startLayoutAnimation: C,
          visible: i,
        });
      }),
      r(() => {
        (f.current?.(), p.unregisterCard(t));
      }),
      (0, ir.jsxs)(O.div, {
        ...u,
        style: {
          ..._,
          pointerEvents: _.opacity.to((e) => (1 === e ? "auto" : "none")),
          ...u?.style,
        },
        className: (0, gI.default)($N, !n && WN, o),
        ref: zt([m, g]),
        onMouseEnter: (e) => {
          (b(!0), c?.(e));
        },
        onMouseLeave: (e) => {
          (b(!1), d?.(e));
        },
        children: [
          (0, ir.jsx)("div", { className: (0, gI.default)(FN, l?.border) }),
          e,
          (0, ir.jsx)("div", {
            className: (0, gI.default)(zN, l?.borderHelper),
            "data-id": t,
            ref: v,
          }),
        ],
      })
    );
  });
function vI(e, t) {
  (0, wn.useEffect)(() => {
    e && t();
  });
}
function bI({ registerAnimation: e, id: t, animName: a, elementId: s = t, config: n }) {
  (0, wn.useLayoutEffect)(
    () => e?.({ id: t, animName: a, elementId: s, config: n }),
    [t, a, n, s, e],
  );
}
var xI = { from: { opacity: 0 }, config: { duration: 400, easing: MN } },
  yI = { from: { opacity: 0 }, to: { opacity: 1 } };
var CI = {
    "media-wrapper": "BorderAnimation_media-wrapper_389afe4",
    root: "BorderAnimation_root_389afe4",
    helperContainer: "BorderAnimation_helperContainer_fe323668",
    base: "BorderAnimation_2d8409c9",
    base__medium: "BorderAnimation_base__medium_47492bdb",
    base__small: "BorderAnimation_base__small_67aa3793",
    border_animation: "BorderAnimation_389afe4",
    helper: "BorderAnimation_helper_fcc3c5b0",
    helper__one: "BorderAnimation_helper__one_df08a331",
    helper__two: "BorderAnimation_helper__two_9bfa23dc",
    helper__three: "BorderAnimation_helper__three_e87e7b8e",
  },
  jI = "widgetCardBorderFadeIn",
  wI = (0, wn.memo)(function ({ id: e, elementId: t, size: a = bN, className: s }) {
    const { registerAnimation: n, emitter: r } = JN(),
      { baseSpring: i, config: o } = (function (e) {
        const [t, a] = ze(() => xI),
          s = Pt(({ immediate: t }) => {
            a.start({ ...yI, immediate: t, onRest: e });
          });
        return { baseSpring: t, config: (0, wn.useMemo)(() => ({ start: s, skip: U }), [s]) };
      })(Pt(() => r.trigger(QN(e, jI, t), e, t)));
    return (
      bI({ id: e, elementId: t, registerAnimation: n, animName: jI, config: o }),
      (0, ir.jsx)(O.div, {
        style: i,
        className: qt(CI.base, CI[`base__${a}`], s),
        children: (0, ir.jsxs)("div", {
          className: CI.helperContainer,
          children: [
            (0, ir.jsx)("div", { className: qt(CI.helper, CI.helper__one) }),
            (0, ir.jsx)("div", { className: qt(CI.helper, CI.helper__two) }),
            (0, ir.jsx)("div", { className: qt(CI.helper, CI.helper__three) }),
          ],
        }),
      })
    );
  }),
  NI = { to: { val: 100 }, config: { duration: 1e3, easing: MN } },
  II = { from: { val: 100 }, to: { val: 0 } };
function kI(e) {
  return `brightness(${1 + e / 100}) contrast(${1 + (e / 100) * 0.5})`;
}
var SI = "bgContrastAnimation";
var PI = { from: { val: 0 }, config: { duration: 600, easing: MN } },
  EI = { from: { val: 0 }, to: { val: 50 } };
function MI(e) {
  return `${50 + e}% ${50 + e}%`;
}
var LI = "maskAnimation";
var AI = "maskAppearAnimationHook",
  TI = { [SI]: {}, [LI]: {}, [jI]: {} };
function DI({ id: e, elementId: t, onComplete: a }) {
  const { startGroupAnimation: s, registerAnimation: n, emitter: r } = JN(),
    i = (0, wn.useCallback)(() => r.trigger(QN(e, SI, t), e, t), [t, r, e]),
    o = (0, wn.useCallback)(() => r.trigger(QN(e, LI, t), e, t), [t, r, e]),
    l = (0, wn.useCallback)(
      async ({ immediate: s }) => {
        (await a?.(s), r.trigger(QN(e, AI, t), e, t));
      },
      [t, r, e, a],
    ),
    { backgroundContrast: c, config: d } = (function (e) {
      const t = (0, wn.useCallback)(() => e?.(), [e]),
        [a, s] = ze(() => ({ ...NI, onRest: t })),
        n = (0, wn.useCallback)((e) => s.start({ ...II, immediate: e }), [s]),
        r = Pt(({ immediate: e }) => n(e));
      return { backgroundContrast: a, config: (0, wn.useMemo)(() => ({ start: r, skip: U }), [r]) };
    })(i),
    { maskPosition: u, config: m } = (function (e) {
      const t = (0, wn.useCallback)(() => e?.(), [e]),
        [a, s] = ze(() => ({ ...PI, onRest: t })),
        n = (0, wn.useCallback)((e) => s.start({ ...EI, immediate: e }), [s]),
        r = Pt(({ immediate: e }) => n(e));
      return { maskPosition: a, config: (0, wn.useMemo)(() => ({ start: r, skip: U }), [r]) };
    })(o),
    p = Pt(async (t) => {
      s({
        groupId: e,
        groupCfg: TI,
        providerCfg: { triggerParams: t, animCallParams: t, triggerCallback: l },
      });
    });
  return (
    bI({
      id: e,
      elementId: t,
      registerAnimation: n,
      animName: AI,
      config: (0, wn.useMemo)(() => ({ start: p, skip: U }), [p]),
    }),
    bI({ id: e, elementId: t, registerAnimation: n, animName: SI, config: d }),
    bI({ id: e, elementId: t, registerAnimation: n, animName: LI, config: m }),
    (0, wn.useMemo)(() => ({ maskPosition: u, backgroundContrast: c }), [c, u])
  );
}
var BI = "battlePassCardId",
  OI = {
    "media-wrapper": "Emblem_media-wrapper_9b4d607c",
    root: "Emblem_root_9b4d607c",
    base__x60x60: "Emblem_base__x60x60_d8756e36",
    base__x100x100: "Emblem_base__x100x100_547cf3ad",
    base__x160x160: "Emblem_base__x160x160_c9c06954",
    base__x200x200: "Emblem_base__x200x200_2ddeb5ee",
    base__x240x240: "Emblem_base__x240x240_308c1aa9",
    base__x360x360: "Emblem_base__x360x360_98f20cf9",
    shield: "Emblem_shield_451cf2c9",
    icon: "Emblem_icon_73d84087",
    shield__x74x74: "Emblem_shield__x74x74_a298d905",
    shield__x120x120: "Emblem_shield__x120x120_c8aa5234",
    shield__x200x200: "Emblem_shield__x200x200_f1ed9db0",
    shield__x260x260: "Emblem_shield__x260x260_ef1c262b",
    shield__x300x300: "Emblem_shield__x300x300_7c6d6f97",
    shield__x456x456: "Emblem_shield__x456x456_c818292e",
    icon__x28x28: "Emblem_icon__x28x28_6ea3e635",
    icon__x48x48: "Emblem_icon__x48x48_f2526f88",
    icon__x60x60: "Emblem_icon__x60x60_628dbf9a",
    icon__x80x80: "Emblem_icon__x80x80_34079478",
    icon__x100x100: "Emblem_icon__x100x100_e8181a63",
    icon__x120x120: "Emblem_icon__x120x120_c8aa5234",
    icon__x160x160: "Emblem_icon__x160x160_aec06e5c",
  },
  VI = "x60x60",
  RI = "x74x74",
  HI = "x120x120",
  $I = "x200x200",
  zI = "x260x260",
  FI = "x300x300",
  WI = "x456x456",
  qI = "x600x600",
  ZI = "x912x912",
  GI = "x28x28",
  UI = "x48x48",
  KI = "x60x60",
  XI = "x80x80",
  YI = "x100x100",
  JI = "x120x120",
  QI = "x160x160",
  ek = "x240x240",
  tk = "x320x320",
  ak = Bt.resolve("images"),
  sk = function ({
    iconSize: e,
    shieldSize: t,
    containerSize: a,
    chapterID: s,
    bpPurchased: n,
    className: r = "",
  }) {
    const i = n ? "purchased" : "basic",
      o = String(s).slice(-1),
      l = t === RI ? HI : t === HI ? zI : t === $I ? WI : t === zI || t === FI ? qI : ZI,
      c =
        e === GI
          ? KI
          : e === UI
            ? YI
            : e === KI
              ? JI
              : e === XI
                ? QI
                : e === YI || e === JI
                  ? ek
                  : tk,
      d =
        ak.readOrEmpty(`battlePass.emblem.shield.c_${s}.${i}.${Nt(t, l)}`, "silent") ||
        ak.readOrEmpty(`battlePass.emblem.shield.default.${i}.${t}`),
      u =
        ak.readOrEmpty(`battlePass.emblem.icon.c_${s}.${i}.${Nt(e, c)}`, "silent") ||
        ak.readOrEmpty(`battlePass.emblem.icon.default_${o}.${i}.${e}`);
    return (0, ir.jsxs)("div", {
      className: qt(OI.base, OI[`base__${a}`], r),
      children: [
        (0, ir.jsx)("div", {
          className: qt(OI.shield, OI[`shield__${t}`]),
          style: { backgroundImage: `url(${d})` },
        }),
        (0, ir.jsx)("div", {
          className: qt(OI.icon, OI[`icon__${e}`]),
          style: {
            backgroundImage: `url(${s > 0 ? u : ak.readOrEmpty(`battlePass.emblem.icon.not_chosen.${Nt(e, KI)}`)})`,
          },
        }),
      ],
    });
  };
function nk(e, t) {
  const [a, s] = ze(() => ({
      from: { opacity: 0 },
      config: { duration: 400, easing: MN },
      onRest: t,
    })),
    n = Pt(({ immediate: t }) => {
      s.start({ from: { opacity: 0 }, to: { opacity: 1 }, delay: t ? 0 : e, immediate: t });
    });
  return { spring: a, config: (0, wn.useMemo)(() => ({ start: n, skip: U }), [n]) };
}
var [rk, ik] = ms()(
    ({ observableModel: e }) => {
      const t = {
          ...e.primitives([
            "widgetState",
            "level",
            "tooltipID",
            "chapterID",
            "season",
            "isBought",
            "isExtraChapter",
            "isHoliday",
            "isPaused",
            "hasExtraChapter",
            "isExtraChapterHighlighted",
            "appearAnimationState",
            "timeLeft",
            "pointsEarned",
            "levelPoints",
            "rewardsHash",
          ]),
          lastSeenState: e.object("lastSeenState"),
        },
        a = Pa.primitive(() => t.widgetState.get() === _I.Completed);
      return { ...t, computes: { isCompleted: a } };
    },
    ({ externalModel: e }) => ({
      openBattlePass: e.createCallbackNoArgs("onOpenBattlePass"),
      notifyIntroAnimationPlayed: e.createCallbackNoArgs("onIntroAnimationPlayed"),
      widgetUnmounted: e.createCallbackNoArgs("onWidgetUnmounted"),
    }),
  ),
  ok = "Emblem_6b62c957",
  lk = "Emblem_base__paused_e22ad928",
  ck = "Emblem_4187dd4f",
  dk = "emblemFadeInAnimation",
  uk = $s(function ({ id: e, elementId: t, className: a }) {
    const { model: s } = ik(),
      n = s.chapterID.get(),
      r = s.isBought.get(),
      { registerAnimation: i, emitter: o } = JN(),
      { spring: l, config: c } = nk(
        0,
        Pt(() => o.trigger(QN(e, dk, t), e, t)),
      );
    return (
      bI({ id: e, elementId: t, registerAnimation: i, animName: dk, config: c }),
      (0, ir.jsx)("div", {
        className: qt(ok, s.isPaused.get() && lk, a),
        children: (0, ir.jsx)(O.div, {
          style: l,
          children: (0, ir.jsx)(sk, {
            iconSize: GI,
            shieldSize: RI,
            containerSize: VI,
            bpPurchased: r,
            chapterID: n,
            className: ck,
          }),
        }),
      })
    );
  });
function mk(e, t) {
  const { readyForAnimations: a } = gN();
  (0, wn.useEffect)(() => {
    if (a.current) return e();
  }, t);
}
var pk = Bt.resolve("images"),
  _k = Bt.resolve("views"),
  hk = Bt.resolve("strings"),
  gk = Bt.resolve("aliases"),
  fk = Bt.resolve("videos"),
  vk = (0, wn.createContext)(!1);
function bk(e, t, a, s, n, r) {
  const i = `${t}${a ? "_extra" : ""}${s ? "_holiday" : ""}${r ? "_small" : ""}`;
  return { seasonPath: `${e}.season_${n}.${i}`, defaultPath: `${e}.default.${i}` };
}
function xk(e, t, a, s, n) {
  const { seasonPath: r, defaultPath: i } = bk("battlePass.widget.background", e, t, a, s, n);
  return pk.has(r) ? r : i;
}
function yk() {
  return (0, wn.useContext)(vk);
}
function Ck(e, t) {
  return e && (t === _I.Intro || t === _I.Progression);
}
var jk = $s(function ({ useAdaptiveFormat: e = !0 }) {
    const { model: t } = ik(),
      a = _N(),
      s = a ? W.format.compact : W.format.default,
      n = t.timeLeft.get();
    return (0, ir.jsx)(
      W,
      { start: n, size: a ? W.size.x16x16 : W.size.x24x24, format: e ? s : W.format.default },
      n,
    );
  }),
  wk = "Labels_e5066e86",
  Nk = "Labels_title_d94e713e",
  Ik = "Labels_subTitleWrapper_79f4007c",
  kk = "Labels_subTitleItem_b9fe06e5",
  Sk = "Labels_subTitle_c850cc3d",
  Pk = "Labels_lockIcon_c336fd47",
  Ek = "Labels_descriptionText_1d25fcad",
  Mk = Bt.resolve("strings"),
  Lk = "labelsFadeInAnimation",
  Ak = $s(function ({ id: e, elementId: t, className: a }) {
    const { model: s } = ik(),
      n =
        ((r = s.hasExtraChapter.get()),
        (i = s.isHoliday.get()),
        s.computes.isCompleted()
          ? "completed"
          : i
            ? "see_new_progression"
            : r
              ? "activate_extra_chapter"
              : "select_chapter");
    var r, i;
    const { registerAnimation: o, emitter: l } = JN(),
      { spring: c, config: d } = nk(
        1e3,
        Pt(() => l.trigger(QN(e, Lk, t), e, t)),
      );
    bI({ id: e, elementId: t, registerAnimation: o, animName: Lk, config: d });
    const {
      labelStyle: u,
      countdownStyle: m,
      lockStyle: p,
    } = (function () {
      const e = yk(),
        { model: t } = ik(),
        a = t.widgetState.get(),
        s = t.isPaused.get(),
        n = Ck(e, a),
        r = (0, wn.useRef)(n),
        i = (0, wn.useRef)(s),
        o = { duration: 400, easing: MN },
        [l, c] = ze(() => ({ from: { opacity: s ? 1 : 0, x: 0 }, config: o })),
        [d, u] = ze(() => ({ from: { opacity: n && !s ? 1 : 0, x: 0 }, config: o })),
        [m, p] = ze(() => ({ from: { opacity: n || s ? 0 : 1, x: 0 }, config: o }));
      return (
        mk(() => {
          if (i.current === s && r.current === n) return;
          const e = (e, t) => (e ? c : t ? u : p),
            t = e(i.current, r.current),
            a = e(s, n),
            o = [u, c, p];
          (Promise.all(t.start({ from: { opacity: 1, x: 0 }, to: { opacity: 0, x: q(40) } })).then(
            () => {
              (o.forEach((e) => {
                e.start({ from: { opacity: 0 }, immediate: !0 });
              }),
                a.start({ from: { opacity: 0, x: q(-20) }, to: { opacity: 1, x: 0 } }));
            },
          ),
            (r.current = n),
            (i.current = s));
        }, [u, c, p, s, n, a]),
        { countdownStyle: d, lockStyle: l, labelStyle: m }
      );
    })();
    return s.widgetState.get() !== _I.Progression || s.isPaused.get()
      ? (0, ir.jsxs)(O.div, {
          style: c,
          className: qt(wk, a),
          children: [
            (0, ir.jsx)("div", {
              className: Nk,
              children: Mk.read("user_missions.battle_pass_widget.title"),
            }),
            (0, ir.jsxs)("div", {
              className: Ik,
              children: [
                (0, ir.jsxs)(O.div, {
                  style: p,
                  className: qt(kk, Sk),
                  children: [
                    (0, ir.jsx)("div", { className: Pk }),
                    Mk.read("user_missions.battle_pass_widget.sub_title.unavailable"),
                  ],
                }),
                (0, ir.jsx)(O.div, {
                  style: m,
                  className: kk,
                  children: (0, ir.jsx)(jk, { useAdaptiveFormat: !1 }),
                }),
                (0, ir.jsx)(O.div, {
                  style: u,
                  className: qt(kk, Sk),
                  children: (0, ir.jsx)(z, {
                    text: Mk.read(`user_missions.battle_pass_widget.sub_title.${n}`),
                    classMix: qt(Ek),
                    isTruncationAvailable: !0,
                  }),
                }),
              ],
            }),
          ],
        })
      : null;
  }),
  Tk = { [jI]: {}, [Lk]: {}, [dk]: {}, [AI]: {} };
async function Dk(e, t = !1) {
  await new Promise((a) => {
    e({
      groupId: BI,
      providerCfg: { triggerCallback: a, animCallParams: { immediate: t } },
      groupCfg: Tk,
    });
  });
}
function Bk(e, t, a, s, n) {
  e.isUnmounting("battlePassCardId") ||
    (t === hI.Ready
      ? e
          .enqueue(async () => {
            (a(KN.umg_widget_event_appear), await e.appear([BI]), await Dk(n));
          })
          .then(() => {
            s();
          })
      : t === hI.Played &&
        (e.updateCard(BI, { visible: !0 }), Dk(n, !0), e.enqueue(async () => e.applyLayout())));
}
var Ok = { duration: 700, easing: MN },
  Vk = { from: { translateX: "-160%" }, config: Ok },
  Rk = { from: { opacity: 0 }, config: Ok },
  Hk = { from: { translateX: "-160%" }, to: { translateX: "160%" } },
  $k = { from: { opacity: 0 }, to: [{ opacity: 1 }, { opacity: 0, config: { duration: 1e3 } }] };
var zk = "HighlightAnimation_splashContainer_6f7161d2",
  Fk = "HighlightAnimation_helperContainer_67199b30",
  Wk = "HighlightAnimation_a926f19b",
  qk = "HighlightAnimation_helper_ab64de86",
  Zk = "HighlightAnimation_helper__one_bf874504",
  Gk = "HighlightAnimation_helper__two_5ddebb7f",
  Uk = "HighlightAnimation_helper__three_e838fe5d",
  Kk = "widgetCardHighlight",
  Xk = (0, wn.memo)(function ({
    id: e,
    elementId: t,
    withOverlaySplash: a = !1,
    children: s,
    className: n,
  }) {
    const { registerAnimation: r, emitter: i } = JN(),
      {
        highlightStyles: o,
        splashStyles: l,
        config: c,
      } = (function (e) {
        const [t, a] = ze(() => Vk),
          [s, n] = ze(() => Rk),
          r = Pt(() => {
            (a.start({ ...Hk, reset: !0 }), n.start({ ...$k, reset: !0, onRest: e }));
          });
        return (0, wn.useMemo)(
          () => ({ highlightStyles: t, splashStyles: s, config: { start: r, skip: U } }),
          [t, s, r],
        );
      })(Pt(() => i.trigger(QN(e, Kk, t), e, t)));
    return (
      bI({ id: e, elementId: t, registerAnimation: r, animName: Kk, config: c }),
      (0, ir.jsxs)(ir.Fragment, {
        children: [
          a && (0, ir.jsx)(O.div, { style: l, className: zk, children: s }),
          (0, ir.jsx)("div", {
            className: qt(Wk, n),
            children: (0, ir.jsxs)(O.div, {
              style: o,
              className: Fk,
              children: [
                (0, ir.jsx)("div", { className: qt(qk, Zk) }),
                (0, ir.jsx)("div", { className: qt(qk, Gk) }),
                (0, ir.jsx)("div", { className: qt(qk, Uk) }),
              ],
            }),
          }),
        ],
      })
    );
  });
var Yk = Bt.resolve("strings"),
  Jk = "progressionLabelsAnimation",
  Qk = $s(function ({ className: e, id: t, elementId: a }) {
    const { spring: s, config: n } = (function () {
        const [e, t] = ze(() => ({
            from: { x: 0, opacity: 0 },
            config: { duration: 400, easing: MN },
          })),
          a = (0, wn.useCallback)(
            (e, a) => {
              e
                ? t.start({
                    from: { opacity: 0, x: q(-20) },
                    to: { opacity: 1, x: 0 },
                    delay: 400,
                    immediate: a,
                  })
                : t.start({
                    from: { opacity: 1, x: 0 },
                    to: { opacity: 0, x: q(40) },
                    immediate: a,
                  });
            },
            [t],
          ),
          s = Pt(({ isPaused: e }) => {
            a(e);
          }),
          n = Pt(({ isPaused: e }) => {
            a(e, !0);
          });
        return (0, wn.useMemo)(() => ({ spring: e, config: { start: s, skip: n } }), [n, e, s]);
      })(),
      { registerAnimation: r } = JN();
    return (
      bI({ id: t, elementId: a, registerAnimation: r, animName: Jk, config: n }),
      (0, ir.jsxs)(O.div, {
        style: s,
        className: qt(wk, e),
        children: [
          (0, ir.jsx)("div", {
            className: Nk,
            children: Yk.read("user_missions.battle_pass_widget.title"),
          }),
          (0, ir.jsx)("div", {
            className: Ik,
            children: (0, ir.jsxs)("div", {
              className: qt(kk, Sk),
              children: [
                (0, ir.jsx)("div", { className: Pk }),
                Yk.read("user_missions.battle_pass_widget.sub_title.unavailable"),
              ],
            }),
          }),
        ],
      })
    );
  }),
  eS = { pointsEarned: 0, deltaLeft: 0, deltaWidth: 0, level: 0, immediate: !0 },
  tS = { from: { opacity: 1, x: 0 }, config: { duration: 400, easing: MN } },
  aS = { from: { opacity: 0 }, config: { duration: 200, easing: MN } },
  sS = {
    init: { from: { opacity: 1, x: 0 }, config: { duration: 400, easing: MN } },
    paused: { from: { opacity: 1, x: 0 }, to: { opacity: 0, x: q(40) } },
    unPaused: { from: { opacity: 0, x: q(-20) }, to: { opacity: 1, x: 0 }, delay: 400 },
  },
  nS = "progressOpacity";
var rS = "progressAnimation";
var iS = "SelectRewardIcon_79dc47ef",
  oS = "SelectRewardIcon_animatedIcon_7df05741",
  lS = "rewardIconAnimation",
  cS = { to: 1, config: { duration: 750 } },
  dS = { to: 0, config: { duration: 500 } },
  uS = {
    from: { opacity: 0 },
    to: [{ opacity: 1 }, { opacity: 0 }, { opacity: 1 }, { opacity: 0 }],
    config: { duration: 1e3 },
    pause: !0,
  },
  mS = (0, wn.memo)(function ({ id: e, className: t }) {
    const { registerAnimation: a } = JN(),
      { play: s } = kt(),
      { opacity: n, config: r } = (function (e, t) {
        const a = h(e, { onRest: Pt(() => t?.()) }),
          s = Pt((e) => {
            e?.to != a.get() ? a.start({ ...e }) : t?.();
          }),
          n = Pt((e) => {
            a.start({ ...e, delay: 0, immediate: !0, config: { duration: 0 } });
          });
        return (0, wn.useMemo)(() => ({ opacity: a, config: { start: s, skip: n } }), [a, n, s]);
      })(0),
      [i, o] = ze(() => uS),
      l = Pt(({ isPaused: e }) => {
        e
          ? r.start(dS)
          : (s(KN.umg_widget_event_reward), r.start(cS), o.start({ ...uS, pause: !1, reset: !0 }));
      }),
      c = Pt(({ isPaused: e }) => {
        e ? r.skip(dS) : r.skip(cS);
      });
    return (
      bI({
        registerAnimation: a,
        id: e,
        animName: lS,
        config: (0, wn.useMemo)(() => ({ start: l, skip: c }), [c, l]),
      }),
      (0, ir.jsx)(O.div, {
        style: { opacity: n },
        className: qt(iS, t),
        children: (0, ir.jsx)(O.div, { style: i, className: oS }),
      })
    );
  });
function pS({ current: e, earned: t, max: a, level: s }) {
  return {
    pointsEarned: e + t,
    level: s,
    deltaLeft: ja(e, a),
    deltaWidth: ja(t, a),
    config: { duration: 50 * t },
  };
}
function _S(e, t, a, s) {
  const n = t != e.level,
    r = s - e.pointsEarned,
    i = a - e.pointsEarned,
    o = { phase_1: pS({ current: e.pointsEarned, earned: n ? r : i, max: s, level: e.level }) };
  return (n && (o.phase_2 = pS({ current: 0, earned: a, max: s, level: t })), o);
}
var hS = { highlight: { id: BI, animName: Kk }, rewardIcon: { id: BI, animName: lS } };
function gS() {
  const e = Ct(),
    t = gN(),
    { model: a, controls: s } = ik(),
    { play: n } = kt(),
    r = a.isPaused.get(),
    i = a.level.get(),
    o = a.pointsEarned.get(),
    l = a.levelPoints.get(),
    c = a.rewardsHash.get(),
    d = a.isExtraChapterHighlighted.get(),
    u = a.appearAnimationState.get(),
    m = a.lastSeenState.get(),
    p = a.widgetState.get(),
    _ = a.chapterID.get();
  (!(function ({
    lastSeenState: e,
    level: t,
    pointsEarned: a,
    levelPoints: s,
    rewardsHash: n,
    isPaused: r,
    api: i,
    appearAnimationState: o,
    notifyIntroAnimationPlayed: l,
    play: c,
  }) {
    const { startAnimation: d, startGroupAnimation: u } = JN();
    Ve(() => {
      const m = n > 0,
        p = m && n != e.rewardsHash;
      (t != e.level || a != e.pointsEarned
        ? d({ id: BI, animName: rS, animCallParams: _S(e, t, a, s) })
        : p && !r && d({ id: BI, animName: Kk }),
        m && d({ ...hS.rewardIcon, providerCfg: { skip: !p }, animCallParams: { isPaused: r } }),
        d({ id: BI, animName: nS, animCallParams: { isPaused: r }, providerCfg: { skip: !0 } }),
        d({ id: BI, animName: Jk, animCallParams: { isPaused: r }, providerCfg: { skip: !0 } }),
        Bk(i, o, c, l, u));
    });
  })({
    level: i,
    pointsEarned: o,
    levelPoints: l,
    rewardsHash: c,
    lastSeenState: m,
    isPaused: r,
    play: n,
    api: t,
    notifyIntroAnimationPlayed: s.notifyIntroAnimationPlayed,
    appearAnimationState: u,
  }),
    (function ({
      isFirstRender: e,
      appearAnimationState: t,
      isExtraChapterHighlighted: a,
      widgetState: s,
      api: n,
      notifyIntroAnimationPlayed: r,
      play: i,
    }) {
      const { startGroupAnimation: o } = JN(),
        l = Ha(t),
        c = Ha(a),
        d = Ha(s);
      (vI(!e, () => {
        (a === c && d === s) ||
          n.enqueue(async () => {
            (i(KN.umg_widget_event_appear), await Dk(o));
          });
      }),
        vI(!e, () => {
          t !== l && Bk(n, t, i, r, o);
        }));
    })({
      api: t,
      appearAnimationState: u,
      isExtraChapterHighlighted: d,
      widgetState: p,
      isFirstRender: e,
      notifyIntroAnimationPlayed: s.notifyIntroAnimationPlayed,
      play: n,
    }),
    (function ({
      isFirstRender: e,
      lastSeenState: t,
      level: a,
      pointsEarned: s,
      levelPoints: n,
      chapterID: r,
    }) {
      const { startAnimation: i } = JN(),
        o = Ha(r);
      vI(!e && r > 0 && -1 != o, () => {
        const e = s != t.pointsEarned || a != t.level,
          l = r !== o;
        e && !l
          ? i({ id: BI, animName: rS, animCallParams: _S(t, a, s, n) })
          : l && i(hS.highlight);
      });
    })({
      isFirstRender: e,
      lastSeenState: m,
      level: i,
      pointsEarned: o,
      levelPoints: l,
      chapterID: _,
    }),
    (function ({ isFirstRender: e, rewardsHash: t, isPaused: a }) {
      const { startAnimation: s } = JN(),
        n = Ha(t),
        r = Ha(a);
      vI(!e, () => {
        const e = a != r,
          i = t > 0 && t != n;
        (e &&
          (s({ id: BI, animName: nS, animCallParams: { isPaused: a } }),
          s({ id: BI, animName: Jk, animCallParams: { isPaused: a } })),
          (i || e) && s({ ...hS.rewardIcon, animCallParams: { isPaused: a } }),
          i && !a && s(hS.highlight),
          e && !a && s({ id: BI, animName: jI }));
      });
    })({ isFirstRender: e, rewardsHash: c, isPaused: r }));
}
var fS = $s(function ({ className: e }) {
    const { model: t } = ik();
    return t.isPaused.get() ? null : (0, ir.jsx)(wI, { id: BI, className: e });
  }),
  vS = "IntroOverlay_glow_5fc31c94",
  bS = "IntroOverlay_hoverHelper_9cec2539",
  xS = "IntroOverlay_8d89d328",
  yS = "IntroOverlay_base__extraChapter_d35cc3d4",
  CS = "IntroOverlay_base__holiday_2f0d6d76",
  jS = "IntroOverlay_hoverHelper__withOverlay_ce4fe777",
  wS = "IntroOverlay_borderNoise_3087bf34",
  NS = $s(function ({ className: e, withOverlay: t = !0 }) {
    const { model: a } = ik();
    if (a.isPaused.get()) return null;
    const s =
        a.widgetState.get() === _I.Intro
          ? a.hasExtraChapter.get()
          : a.isExtraChapter.get() || a.isExtraChapterHighlighted.get(),
      n = a.isHoliday.get();
    return (0, ir.jsxs)("div", {
      className: qt(xS, s && yS, n && CS, e),
      children: [
        (0, ir.jsx)("div", { className: vS }),
        (0, ir.jsx)("div", { className: qt(bS, t && jS) }),
        (0, ir.jsx)("div", { className: wS }),
      ],
    });
  }),
  IS = $s(function ({ id: e, elementId: t, className: a }) {
    const { model: s } = ik(),
      { startAnimation: n } = JN(),
      r = yk(),
      i = s.isExtraChapterHighlighted.get(),
      o = s.widgetState.get(),
      l = !i && o === _I.Progression;
    return (
      mk(() => {
        Ck(r, o) &&
          n({
            id: e,
            animName: Kk,
            soundCfg: o === _I.Intro ? KN.umg_widget_event_timer : KN.umg_widget_event_timer_simple,
          });
      }, [r, o]),
      (0, ir.jsx)(Xk, {
        id: e,
        elementId: t,
        withOverlaySplash: l,
        className: a,
        children:
          l &&
          (0, ir.jsxs)(ir.Fragment, {
            children: [
              (0, ir.jsx)(NS, { id: e, className: a, withOverlay: !1 }),
              (0, ir.jsx)(fS, { id: e, className: a }),
            ],
          }),
      })
    );
  }),
  kS = "CompletedOverlay_b04581f5";
var SS = "Intro_backgroundWrapper_dc209870",
  PS = "Intro_background_e3bffd74",
  ES = "Intro_2a905b68",
  MS = "Intro_base__paused_129a2cdc",
  LS = "Intro_backgroundSize_6e0dec55",
  AS = "Intro_icon_946c0059",
  TS = $s(function ({ id: e, elementId: t, className: a }) {
    const { model: s } = ik(),
      n = s.isPaused.get(),
      r = s.isHoliday.get(),
      { imagePath: i, videoPath: o } = (function (e = "bg") {
        const { model: t } = ik(),
          a = _N(),
          { seasonPath: s } = bk(
            "battle_pass.widget.background",
            e,
            t.hasExtraChapter.get(),
            t.isHoliday.get(),
            t.season.get(),
            a,
          );
        return {
          imagePath: xk(e, t.hasExtraChapter.get(), t.isHoliday.get(), t.season.get(), a),
          videoPath: fk.read(s),
        };
      })(),
      [l, c] = ze(() => ({ from: { opacity: 0 }, config: { duration: 400, easing: MN } })),
      { maskPosition: d, backgroundContrast: u } = DI({
        id: e,
        elementId: t,
        onComplete: (0, wn.useCallback)(
          async (e) => {
            await Promise.all(c.start({ to: { opacity: 1 }, immediate: e }));
          },
          [c],
        ),
      });
    return (0, ir.jsxs)(O.div, {
      style: { maskPosition: d.val.to((e) => MI(-e)), filter: u.val.to(kI) },
      className: qt(ES, n && MS, a),
      children: [
        (0, ir.jsx)(O.div, {
          style: { maskPosition: d.val.to(MI) },
          className: SS,
          children: o
            ? (0, ir.jsx)("div", {
                className: LS,
                children: (0, ir.jsx)(nt, { src: o, className: PS, autoplay: !0, loop: !0 }, o),
              })
            : (0, ir.jsx)(mt, { path: i, className: PS }),
        }),
        !r &&
          (0, ir.jsx)(O.div, {
            style: l,
            children: (0, ir.jsx)(mt, {
              path: "battlePass.widget.not_chosen",
              className: AS,
              width: 60,
              height: 60,
            }),
          }),
      ],
    });
  }),
  DS = "Index_f505a04a",
  BS = (0, wn.memo)(function (e) {
    return (0, ir.jsx)(p, { ...e, classNames: { background: DS } });
  }),
  OS = { from: { opacity: 1, x: 0 }, config: { duration: 400, easing: MN } },
  VS = { from: { opacity: 0, x: q(-20) }, to: { opacity: 1, x: 0 } };
var RS = "Progression_de15ce34",
  HS = "Progression_label_67b446d",
  $S = "Progression_levelWrapper_20ffa2cd",
  zS = "Progression_countdownWrapper_32ed00dc",
  FS = "Progression_countdownSeparator_8d7ba9e7",
  WS = "Progression_progress_f05295ff",
  qS = "Progression_pointsEarned_f0502458",
  ZS = "Progression_progressSeparator_9c752d50",
  GS = "Progression_progressBar_9c5d3f74",
  US = "Progression_levelPoints_f1c3b9c0",
  KS = "Progression_delta_2b36b7f6",
  XS = "Progression_glow_bdccbc96",
  YS = $s(function ({ id: e, elementId: t, className: a }) {
    const { model: s } = ik(),
      n = yk(),
      r = s.levelPoints.get(),
      { pointsEarned: i, level: o } = s.lastSeenState.get(),
      l = (function () {
        const e = yk(),
          { model: t } = ik(),
          [a, s] = ze(() => OS),
          n = Ck(e, t.widgetState.get());
        return (
          mk(() => {
            n && s.start(VS);
          }, [n, s]),
          a
        );
      })(),
      { baseSpring: c } = (function ({ id: e, elementId: t }) {
        const { registerAnimation: a } = JN(),
          [s, n] = ze(() => sS.init),
          r = Pt((e) => {
            e.isPaused ? n.start({ ...sS.paused }) : n.start({ ...sS.unPaused });
          }),
          i = Pt((e) => {
            e.isPaused
              ? n.start({ ...sS.paused, immediate: !0 })
              : n.start({ ...sS.unPaused, delay: 0, immediate: !0 });
          });
        return (
          bI({
            id: e,
            elementId: t,
            registerAnimation: a,
            animName: nS,
            config: (0, wn.useMemo)(() => ({ start: r, skip: i }), [i, r]),
          }),
          (0, wn.useMemo)(() => ({ baseSpring: s }), [s])
        );
      })({ id: e, elementId: t }),
      {
        pointsEarnedSpring: d,
        progressPoints: u,
        deltaGlowSpring: m,
        levelSpring: p,
      } = (function ({ id: e, elementId: t, pointsEarned: a, level: s, levelPoints: n }) {
        const { startAnimation: r, registerAnimation: i } = JN(),
          [o, l] = (0, wn.useState)(a),
          [c, d] = ze(() => ({ ...tS })),
          [u, m] = ze(() => ({ ...aS })),
          [p, _] = ze(() => ({
            from: { pointsEarned: a, level: s, deltaLeft: ja(a, n), deltaWidth: 0 },
          })),
          h = Pt((e) => {
            const { phase_1: t, phase_2: a } = e;
            (m.start({ opacity: 1 }),
              _.start({
                to: async (e) => {
                  (await e({ deltaWidth: 0, deltaLeft: t.deltaLeft, immediate: !0 }),
                    await ce(500),
                    await e(t),
                    l(t.pointsEarned),
                    a &&
                      (await e({ ...eS, level: t.level }),
                      l(0),
                      await Promise.all(
                        d.start({
                          to: async (t) => {
                            (await t({ x: q(40), opacity: 0 }),
                              await t({ x: q(-20), opacity: 0, immediate: !0 }),
                              r({ id: BI, animName: Kk }),
                              await e({ level: a.level, immediate: !0 }),
                              await t({ x: 0, opacity: 1 }));
                          },
                        }),
                      ),
                      await e(a),
                      l(a.pointsEarned)),
                    m.start({ opacity: 0 }));
                },
              }));
          });
        return (
          bI({
            id: e,
            elementId: t,
            registerAnimation: i,
            animName: rS,
            config: (0, wn.useMemo)(() => ({ start: h, skip: U }), [h]),
          }),
          (0, wn.useMemo)(
            () => ({
              pointsEarnedSpring: p,
              progressPoints: o,
              deltaGlowSpring: u,
              levelSpring: c,
            }),
            [u, c, p, o],
          )
        );
      })({ id: e, elementId: t, pointsEarned: i, level: o, levelPoints: r });
    return (0, ir.jsxs)(O.div, {
      style: c,
      className: qt(RS, a),
      children: [
        (0, ir.jsxs)("div", {
          className: HS,
          children: [
            (0, ir.jsxs)("div", {
              className: $S,
              children: [
                (0, ir.jsx)(O.div, {
                  style: p,
                  children: (0, ir.jsx)(yt, {
                    path: "user_missions.battle_pass_widget.stage",
                    params: {
                      level: (0, ir.jsx)(O.div, { children: d.level.to((e) => Math.ceil(e)) }),
                    },
                  }),
                }),
                n &&
                  (0, ir.jsxs)(O.div, {
                    style: l,
                    className: zS,
                    children: [
                      (0, ir.jsx)(yt, {
                        className: FS,
                        path: "user_missions.battle_pass_widget.countdownSeparator",
                      }),
                      (0, ir.jsx)(jk, {}),
                    ],
                  }),
              ],
            }),
            (0, ir.jsx)(yt, {
              className: WS,
              path: "user_missions.battle_pass_widget.progress",
              params: {
                pointsEarned: (0, ir.jsx)(O.div, {
                  className: qS,
                  children: d.pointsEarned.to((e) => Math.round(e) % r),
                }),
                levelPoints: (0, ir.jsx)("div", { className: US, children: r }),
                progressSeparatorClass: ZS,
              },
            }),
          ],
        }),
        r > 0 &&
          (0, ir.jsx)(BS, {
            size: "small",
            className: GS,
            value: u,
            maxValue: r,
            children: (0, ir.jsx)(O.div, {
              style: {
                width: d.deltaWidth.to((e) => `${e}%`),
                left: d.deltaLeft.to((e) => `${e}%`),
              },
              className: KS,
              children: (0, ir.jsx)(O.div, { style: m, className: XS }),
            }),
          }),
      ],
    });
  }),
  JS = "ProgressionOverlay_3554586a",
  QS = "ProgressionOverlay_wrapper_db2f9b96",
  eP = "ProgressionOverlay_base__paused_ecd0a7ba",
  tP = "ProgressionOverlay_hoverHelper_9949a6b8",
  aP = $s(function ({ className: e, id: t }) {
    const { model: a } = ik(),
      s = a.isExtraChapterHighlighted.get(),
      n = h(s ? 1 : 0, { config: { duration: 400, easing: MN } });
    return (
      mk(() => {
        n.start(s ? 1 : 0);
      }, [s, n]),
      (0, ir.jsxs)("div", {
        className: (0, gI.default)(JS, a.isPaused.get() && eP),
        children: [
          (0, ir.jsxs)(O.div, {
            style: { opacity: n },
            className: QS,
            children: [
              (0, ir.jsx)(NS, { id: t, className: e, withOverlay: !1 }),
              (0, ir.jsx)(fS, { id: t, className: e }),
            ],
          }),
          (0, ir.jsx)(O.div, {
            style: { opacity: n.to((e) => 1 - e) },
            className: (0, gI.default)(e, tP),
          }),
        ],
      })
    );
  }),
  sP = "BattlePass_layer_1bbff8f0",
  nP = "BattlePass_96294458",
  rP = "BattlePass_base__enabled_8ccab86c",
  iP = "BattlePass_rewardIcon_25776ae1",
  oP = new Map([
    [_I.Intro, [TS, NS, Ak, fS]],
    [_I.Progression, [YS, aP, Qk, uk]],
    [
      _I.Completed,
      [
        Ak,
        function ({ className: e }) {
          return (0, ir.jsx)("div", { className: (0, gI.default)(kS, e) });
        },
        uk,
      ],
    ],
  ]),
  lP = $s(function () {
    const { model: e, controls: t } = ik();
    gS();
    const { play: a } = kt(),
      n = e.widgetState.get(),
      i = e.timeLeft.get(),
      o = e.isPaused.get(),
      l = Ha(o),
      c = Ct(),
      d = (0, wn.useRef)(!1),
      u = e.rewardsHash.get(),
      { containerRef: m, tooltipProps: p } = pN(
        (function (e, t) {
          const a = gk.read((e) => e.user_missions.hangarWidget.BattlePass("resId"));
          return t
            ? {
                resId: a,
                contentId: _k.read((e) =>
                  e.common.tooltip_window.simple_tooltip_content.SimpleTooltipContent("resId"),
                ),
                decoratorId: _k.read((e) =>
                  e.common.tooltip_window.tooltip_window.TooltipWindow("resId"),
                ),
                args: {
                  body: hk.read("battle_pass.tooltips.entryPoint.disabled.body"),
                  header: hk.read("battle_pass.tooltips.entryPoint.disabled.header"),
                },
              }
            : { resId: a, contentId: e };
        })(e.tooltipID.get(), o),
      ),
      _ = i - 259200,
      [h, g] = (0, wn.useState)(i > 0 && _ <= 0),
      f = () => {
        d.current && ((d.current = !1), a(KN.umg_widget_event_hover_loop_stop));
      };
    ((0, wn.useEffect)(() => {
      if (_ > 0) {
        g(!1);
        const e = window.setTimeout(
          () => {
            g(!0);
          },
          Math.min(_ * s, Ie),
        );
        return () => window.clearTimeout(e);
      }
      i > 0 && g(!0);
    }, [_, i]),
      (0, wn.useEffect)(() => {
        c || (o && !l && a(KN.umg_widget_event_inactive));
      }),
      r(() => {
        (f(), t.widgetUnmounted());
      }));
    const v = oP.get(n);
    return (0, ir.jsxs)(fI, {
      ...p,
      id: BI,
      groupId: NN,
      position: 0,
      className: qt(nP, !o && rP),
      isDisabled: o,
      onClick: () => {
        (p.onClick(), o || (a("click"), f(), t.openBattlePass()));
      },
      onMouseEnter: (e) => {
        (p.onMouseEnter(e),
          o ||
            (a("mouse-enter"),
            n === _I.Intro && ((d.current = !0), a(KN.umg_widget_event_hover_loop))));
      },
      onMouseLeave: () => {
        (p.onMouseLeave(), f());
      },
      ref: m,
      children: [
        (0, ir.jsxs)(vk.Provider, {
          value: h,
          children: [
            v &&
              v.map((e, t) =>
                (0, ir.jsx)(e, { id: "battlePassCardId", className: sP }, `${n}-${t}`),
              ),
            (0, ir.jsx)(IS, { id: BI, className: sP }),
          ],
        }),
        u > 0 && (0, ir.jsx)(mS, { id: "battlePassCardId", className: iP }),
      ],
    });
  }),
  cP = {
    rootId: Bt.resolve("aliases").read((e) => e.user_missions.hangarWidget.BattlePass("resId")),
  },
  dP = (0, wn.memo)(function () {
    return (0, ir.jsx)(rk, { options: cP, children: (0, ir.jsx)(lP, {}) });
  }),
  [uP, mP] = ms()(
    ({ observableModel: e }) => ({
      ...e.primitives([
        "currentTier",
        "currentProgress",
        "totalProgress",
        "combatReservesPoints",
        "rewardsHash",
        "lastSeenRewardsHash",
        "isRentHighlighted",
        "rentalVehicleLevel",
        "isCurrentCycleActive",
        "modeState",
        "isMaxLevel",
        "isSelectedSuitableVehicle",
      ]),
    }),
    ({ externalModel: e }) => ({
      goToProgressionScreen: e.createCallbackNoArgs("goToProgressionScreen"),
      goToCombatReservesScreen: e.createCallbackNoArgs("goToCombatReservesScreen"),
      goToSpecialVehicleRentScreen: e.createCallbackNoArgs("goToSpecialVehicleRentScreen"),
    }),
  ),
  pP = "BattleAbilities_background_ec130f50",
  _P = "BattleAbilities_d35c647c",
  hP = "BattleAbilities_base__disabled_67dfe09c",
  gP = "BattleAbilities_content_5fc4b974",
  fP = "BattleAbilities_tokenIcon_e4df06a0",
  vP = "BattleAbilities_price_2677eb93",
  bP = "BattleAbilities_priceBlock_ba6f26ce",
  xP = "BattleAbilities_text_a1bcf9fc",
  yP = "BattleAbilities_glow_66715a1c",
  CP = Bt.resolve("aliases"),
  jP = Bt.resolve("views"),
  wP = Bt.resolve("strings"),
  NP = $s(function () {
    const { model: e, controls: t } = mP(),
      { play: a } = kt(),
      s = !(e.isCurrentCycleActive.get() && e.isSelectedSuitableVehicle.get()),
      n = e.modeState.get(),
      r = n === zs,
      i = n === Fs,
      { containerRef: o, tooltipProps: l } = pN({
        contentId: jP.read((e) =>
          e.common.tooltip_window.simple_tooltip_content.SimpleTooltipContent("resId"),
        ),
        resId: CP.read((e) => e.user_missions.hangarWidget.Events("resId")),
        decoratorId: jP.read((e) => e.common.tooltip_window.tooltip_window.TooltipWindow("resId")),
        args:
          r || i
            ? {
                header: "",
                body: r
                  ? wP.readOrEmpty("fl_tooltips.commonTooltip.descriptionEnded")
                  : wP.readOrEmpty("fl_tooltips.commonTooltip.eventStartSoon"),
              }
            : s
              ? {
                  header: "",
                  body: wP.readOrEmpty("fl_tooltips.battleAbilities.incompatibleVehicle"),
                }
              : {
                  header: wP.readOrEmpty("fl_tooltips.battleAbilities.points.header"),
                  body: wP.readOrEmpty("fl_tooltips.battleAbilities.points.body"),
                },
      });
    return (0, ir.jsxs)(fI, {
      ref: o,
      position: 2,
      id: Cj,
      groupId: uI,
      className: qt(_P, s && hP),
      visible: !0,
      ...l,
      onClick: () => {
        s || (l.onClick(), t.goToCombatReservesScreen(), a("click"));
      },
      onMouseEnter: () => {
        (l.onMouseEnter(), a("mouse-enter"));
      },
      children: [
        (0, ir.jsx)("div", { className: pP }),
        (0, ir.jsx)("div", {
          className: gP,
          children: (0, ir.jsx)(Oe, {
            params: {
              value: (0, ir.jsxs)("div", {
                className: bP,
                children: [
                  (0, ir.jsx)("div", { className: yP }),
                  (0, ir.jsx)("div", { className: vP, children: e.combatReservesPoints.get() }),
                  (0, ir.jsx)("div", { className: fP }),
                ],
              }),
            },
            text: wP.readOrEmpty("fl_battle_abilities_setup.header.points"),
            className: xP,
          }),
        }),
      ],
    });
  }),
  IP = "BorderAnimation_layer_c811b5eb",
  kP = "BorderAnimation_490e40d3",
  SP = "BorderAnimation_border_a443d5de",
  PP = "BorderAnimation_borderImage_a901acf8",
  EP = "BorderAnimation_borderAnimation_1a02c9de",
  MP = { to: { opacity: 1 }, config: { duration: 300, easing: MN } },
  LP = { to: { opacity: 0 }, config: { duration: 600, easing: MN } },
  AP = { delay: 2700, from: { opacity: 1 }, to: { opacity: 0 } },
  TP = { delay: 800, from: { opacity: 0 }, to: [{ opacity: 1 }, { opacity: 0, delay: 100 }] },
  DP = "flBorderHighlight";
function BP({ id: e, elementId: t, className: a }) {
  const [s, n] = ze(() => MP),
    [r, i] = ze(() => LP),
    { registerAnimation: o, startAnimation: l } = JN();
  return (
    bI({
      id: e,
      elementId: t,
      registerAnimation: o,
      animName: DP,
      config: (0, wn.useMemo)(
        () => ({
          start: () => {
            (l({ id: e, animName: jI }), n.start(AP), i.start(TP));
          },
          skip: U,
        }),
        [e, l, n, i],
      ),
    }),
    (0, ir.jsxs)(O.div, {
      style: s,
      className: qt(kP, a),
      children: [
        (0, ir.jsx)(O.div, { style: r, className: qt(IP, SP) }),
        (0, ir.jsx)(O.div, { style: r, className: qt(IP, PP) }),
        (0, ir.jsx)(wI, { id: e, className: qt(IP, EP) }),
      ],
    })
  );
}
var OP = "Progression_background_2466805d",
  VP = "Progression_layer_61efd8f5",
  RP = "Progression_55f058b0",
  HP = "Progression_base__disabled_61efd8f5",
  $P = "Progression_video_359eee1b",
  zP = "Progression_content_773ac668",
  FP = "Progression_progressBar_304c076e",
  WP = "Progression_currentPoints_c8cb6fb1",
  qP = "Progression_separator_61efd8f5",
  ZP = "Progression_needPoints_546057a2",
  GP = "Progression_upIcon_ff69537b",
  UP = "Progression_pointsContainer_a7ebc01a",
  KP = "Progression_progressHolder_28c84f1c",
  XP = "Progression_rewardIcon_522eed51",
  YP = "Progression_topContainer_e5e4b24d",
  JP = "Progression_base__maxTier_61efd8f5",
  QP = "Progression_messageHolder_634a6697",
  eE = "Progression_textShadow_e8ff0ae6",
  tE = "Progression_message_8e75feb3",
  aE = "progression",
  sE = Bt.resolve("strings"),
  nE = Bt.resolve("intl"),
  rE = Bt.resolve("views"),
  iE = Bt.resolve("aliases"),
  oE = Bt.resolve("videos"),
  lE = $s(function () {
    !(function () {
      const { model: e } = mP(),
        { startAnimation: t } = JN(),
        a = e.rewardsHash.get(),
        s = e.lastSeenRewardsHash.get(),
        n = a > 0,
        r = n && a !== s;
      (Ve(() => {
        n &&
          t({ id: aE, animName: lS, animCallParams: { isPaused: !1 }, providerCfg: { skip: !r } });
      }),
        (0, wn.useEffect)(() => {
          r &&
            (t({ id: aE, animName: lS, animCallParams: { isPaused: !1 } }),
            t({ id: aE, animName: Kk }),
            t({ id: aE, animName: DP }));
        }));
    })();
    const { play: e } = kt(),
      { model: t, controls: a } = mP(),
      s = t.isMaxLevel.get(),
      n = t.currentProgress.get(),
      r = t.totalProgress.get(),
      i = t.isCurrentCycleActive.get(),
      o = t.modeState.get(),
      l = o === zs,
      c = o === Fs,
      d = t.currentTier.get(),
      u = t.rewardsHash.get(),
      m = l
        ? ""
        : i
          ? s
            ? sE.readOrEmpty("fl_common.widget.maxTier")
            : ""
          : sE.readOrEmpty("fl_common.widget.eventStartSoon"),
      { containerRef: p, tooltipProps: _ } = pN(
        l && !u
          ? {
              resId: iE.read((e) => e.user_missions.hangarWidget.Events("resId")),
              contentId: rE.read((e) =>
                e.common.tooltip_window.simple_tooltip_content.SimpleTooltipContent("resId"),
              ),
              decoratorId: rE.read((e) =>
                e.common.tooltip_window.tooltip_window.TooltipWindow("resId"),
              ),
              args: {
                header: "",
                body: sE.readOrEmpty("fl_tooltips.commonTooltip.descriptionEnded"),
              },
            }
          : {
              resId: iE.read((e) => e.user_missions.hangarWidget.Events("resId")),
              contentId: rE.read((e) => e.frontline.mono.lobby.tooltips.banner_tooltip("resId")),
            },
      );
    return (0, ir.jsxs)(fI, {
      ref: p,
      ..._,
      visible: !0,
      position: 1,
      id: aE,
      groupId: dI,
      className: qt(RP, !i && HP, s && JP),
      onClick: () => {
        (a.goToProgressionScreen(), e("click"));
      },
      onMouseEnter: () => {
        (_.onMouseEnter(), e("mouse-enter"));
      },
      children: [
        (0, ir.jsx)("div", {
          className: OP,
          children: (0, ir.jsx)(nt, {
            loop: !0,
            autoplay: !0,
            src: oE.readOrEmpty("flHangarWidget.bg_meta"),
            className: $P,
          }),
        }),
        (0, ir.jsxs)("div", {
          className: zP,
          children: [
            (0, ir.jsxs)("div", {
              className: YP,
              children: [
                (0, ir.jsx)(qs, {
                  level: (l || c) && d <= 1 ? 0 : d,
                  showAnimation: s,
                  size: Ws.x110,
                }),
                (s || !i) &&
                  (0, ir.jsxs)("div", {
                    className: QP,
                    children: [
                      !i && (0, ir.jsx)("div", { className: eE }),
                      (0, ir.jsx)(z, { isTruncationAvailable: !0, text: m, classMix: tE }),
                    ],
                  }),
              ],
            }),
            !s &&
              (i || l) &&
              (0, ir.jsxs)("div", {
                className: KP,
                children: [
                  (0, ir.jsxs)("div", {
                    className: UP,
                    children: [
                      (0, ir.jsx)("div", {
                        className: WP,
                        children: nE.formatNumber("integral", n),
                      }),
                      (0, ir.jsx)("div", {
                        className: qP,
                        children: sE.readOrEmpty("common.common.slash"),
                      }),
                      (0, ir.jsx)("div", { className: ZP, children: nE.formatNumber("gold", r) }),
                      (0, ir.jsx)("div", { className: GP }),
                    ],
                  }),
                  (0, ir.jsx)(BS, { className: FP, value: n, maxValue: r }),
                ],
              }),
          ],
        }),
        u > 0 &&
          (0, ir.jsxs)(ir.Fragment, {
            children: [
              (0, ir.jsx)(BP, { id: "progression", className: VP }, u),
              (0, ir.jsx)(Xk, { id: "progression", className: VP }),
              (0, ir.jsx)(mS, { id: "progression", className: XP }),
            ],
          }),
      ],
    });
  }),
  cE = "HighlightAnimation_borderAnimationWrapper_6f7161d2",
  dE = "HighlightAnimation_border_207cb800",
  uE = "HighlightAnimation_borderAnimation_bd928e02",
  mE = "HighlightAnimation_borderAnimationHelperContainer_1002ca02",
  pE = "HighlightAnimation_glow_5a20066d",
  _E = "HighlightAnimation_glowWrapper_77f60791",
  hE = "HighlightAnimation_6b2dee1f",
  gE = "HighlightAnimation_borderAnimationHelper_c3afc7b9",
  fE = "HighlightAnimation_borderAnimationHelper__one_d8fb32c",
  vE = "HighlightAnimation_borderAnimationHelper__two_ebca39c8",
  bE = "HighlightAnimation_borderAnimationHelper__three_4b0794ad",
  xE = "HighlightAnimation_glowLine_ab64de86",
  yE = "HighlightAnimation_glowLine__one_bf874504",
  CE = "HighlightAnimation_glowLine__two_5ddebb7f",
  jE = "HighlightAnimation_glowLine__three_4b0794ad",
  wE = { to: { opacity: 0 }, config: { duration: 300, easing: MN } },
  NE = { delay: 3e3, from: { opacity: 0 }, to: { opacity: 1 } };
function IE({ className: e }) {
  const [t, a] = ze(() => wE),
    { play: s } = kt();
  return (
    (0, wn.useEffect)(() => {
      a.start({
        ...NE,
        onStart: () => {
          s(KN.umg_widget_event_timer);
        },
      });
    }, [a, s]),
    (0, ir.jsxs)(O.div, {
      style: t,
      className: qt(hE, e),
      children: [
        (0, ir.jsxs)("div", {
          className: cE,
          children: [
            (0, ir.jsx)("div", { className: dE }),
            (0, ir.jsx)("div", {
              className: uE,
              children: (0, ir.jsxs)("div", {
                className: mE,
                children: [
                  (0, ir.jsx)("div", { className: qt(gE, fE) }),
                  (0, ir.jsx)("div", { className: qt(gE, vE) }),
                  (0, ir.jsx)("div", { className: qt(gE, bE) }),
                ],
              }),
            }),
          ],
        }),
        (0, ir.jsx)("div", {
          className: pE,
          children: (0, ir.jsxs)("div", {
            className: _E,
            children: [
              (0, ir.jsx)("div", { className: qt(xE, yE) }),
              (0, ir.jsx)("div", { className: qt(xE, CE) }),
              (0, ir.jsx)("div", { className: qt(xE, jE) }),
            ],
          }),
        }),
      ],
    })
  );
}
var kE = "RentalTanks_highlight_fbb41243",
  SE = "RentalTanks_background_7f28206b",
  PE = "RentalTanks_a8cdde8f",
  EE = "RentalTanks_base__disabled_dc6483fa",
  ME = "RentalTanks_content_87d92422",
  LE = Bt.resolve("aliases"),
  AE = Bt.resolve("views"),
  TE = Bt.resolve("strings"),
  DE = $s(function () {
    const { model: e, controls: t } = mP(),
      { play: a } = kt(),
      s = e.isCurrentCycleActive.get(),
      n = e.modeState.get(),
      r = n === zs,
      i = n === Fs,
      { containerRef: o, tooltipProps: l } = pN({
        contentId: AE.read((e) =>
          e.common.tooltip_window.simple_tooltip_content.SimpleTooltipContent("resId"),
        ),
        decoratorId: AE.read((e) => e.common.tooltip_window.tooltip_window.TooltipWindow("resId")),
        resId: LE.read((e) => e.user_missions.hangarWidget.Events("resId")),
        args:
          r || i
            ? {
                header: "",
                body: r
                  ? TE.readOrEmpty("fl_tooltips.commonTooltip.descriptionEnded")
                  : TE.readOrEmpty("fl_tooltips.commonTooltip.eventStartSoon"),
              }
            : {
                header: TE.readOrEmpty("fl_info_page.addons.cellRent.header"),
                body: ka(TE.readOrEmpty("fl_info_page.addons.cellRent.text_10"), {
                  vehiclesLevel: e.rentalVehicleLevel.get(),
                }),
              },
      });
    return (0, ir.jsxs)(fI, {
      ref: o,
      position: 2,
      id: "rentalTanks",
      groupId: mI,
      className: qt(PE, !s && EE),
      visible: !0,
      ...l,
      onClick: () => {
        s && (l.onClick(), t.goToSpecialVehicleRentScreen(), a("click"));
      },
      onMouseEnter: () => {
        (l.onMouseEnter(), a("mouse-enter"));
      },
      children: [
        (0, ir.jsx)("div", { className: SE }),
        (0, ir.jsx)("div", {
          className: ME,
          children: TE.readOrEmpty("fl_info_page.addons.cellRent.header"),
        }),
        e.isRentHighlighted.get() && (0, ir.jsx)(IE, { className: kE }),
      ],
    });
  }),
  BE = "HangarWidget_3b2c10a",
  OE = { rootId: Bt.resolve("aliases").read((e) => e.user_missions.hangarWidget.Events("resId")) },
  VE = $s(({ className: e }) => {
    const { model: t } = UN(),
      a = (function (e) {
        const t = gN(),
          a = (0, wn.useRef)([]),
          s = (0, wn.useRef)(!1),
          [n, r] = (0, wn.useState)(e);
        return (
          (0, wn.useEffect)(() => {
            E.shallow(n, e) || a.current.push(e);
          }),
          (0, wn.useEffect)(() => {
            if (s.current) return;
            const e = a.current.shift();
            if (!e) return;
            s.current = !0;
            const i = Ma(
              Object.entries(e),
              ([e, t]) => n[e] && !t,
              ([e]) => e,
            );
            t.enqueue(async () => {
              i.length && (await t.disappearGroups(i), await t.applyLayout(!1));
            }).then(() => {
              ((s.current = !1), r(e));
            });
          }),
          n
        );
      })({ [cI]: t.computes.isGroupVisible(cI) });
    return (0, ir.jsxs)("div", {
      className: qt(BE, e),
      children: [
        a.battlePass && (0, ir.jsx)(k, { children: (0, ir.jsx)(dP, {}) }),
        (0, ir.jsxs)(uP, {
          options: OE,
          children: [(0, ir.jsx)(lE, {}), (0, ir.jsx)(NP, {}), (0, ir.jsx)(DE, {})],
        }),
      ],
    });
  }),
  RE = { rootId: Bt.resolve("aliases").read((e) => e.frontline.shared.UserMissions("resId")) },
  HE = ({ className: e }) =>
    (0, ir.jsx)(Mt, {
      soundsOverrides: XN,
      children: (0, ir.jsx)(hs, {
        children: (0, ir.jsx)(lI, {
          children: (0, ir.jsx)(ZN, {
            groups: pI,
            maxVisibleRowsAmount: _N() ? 4 : 6,
            children: (0, ir.jsx)(GN, { options: RE, children: (0, ir.jsx)(VE, { className: e }) }),
          }),
        }),
      }),
    }),
  $E = "HeroTankMarker_7a1c486d",
  zE = "HeroTankMarker_base__visible_d8b5c003",
  FE = "HeroTankMarker_vehicleName_a789e6e5",
  WE = "HeroTankMarker_vehicleType_d8b5c003",
  qE = ls("HeroTankInfo"),
  ZE = $s(
    (0, wn.forwardRef)(function (e, t) {
      const { model: a } = Gs(),
        s = a.type.get(),
        n = (0, wn.useRef)(null),
        [r, i] = (0, wn.useState)(!1);
      return (
        (0, wn.useEffect)(
          () =>
            ne(() => {
              const e = a.heroTankMarker.get();
              i(e.isVisible);
              const t = n.current;
              if (!t) return null;
              t.style.transform = `translate(${q(e.posx)}px, ${q(e.posy)}px) translate(-50%, -50%)`;
            }),
          [a.heroTankMarker],
        ),
        (0, ir.jsxs)(qE, {
          ...e,
          ref: zt([t, n]),
          className: qt($E, r && zE),
          children: [
            (0, ir.jsx)("div", { className: FE, children: a.name.get() }),
            (0, ir.jsx)("div", {
              className: WE,
              children:
                s && (0, ir.jsx)(mt, { path: `vehicleTypes.gold.${xt(s)}`, width: 32, height: 32 }),
            }),
          ],
        })
      );
    }),
  ),
  GE = "shop",
  UE = "storage",
  KE = "techtree",
  XE = "barracks",
  YE = "tournament",
  JE = "clans",
  QE = "clan",
  eM = "missions",
  tM = "personalMissions",
  aM = "modeSelector",
  sM = "achievements",
  nM = "replays",
  rM = {
    [GE]: "shop",
    [UE]: "storage",
    [KE]: "techtree",
    [XE]: "barracks",
    [YE]: "tournament",
    [JE]: "clans",
    [QE]: "clan",
    [eM]: "missions",
    [tM]: "personalMissions",
    [aM]: "modeSelector",
    [sM]: "profile",
    [nM]: "replays",
  },
  iM = (e) =>
    (0, ir.jsx)("svg", {
      width: 7,
      height: 18,
      viewBox: "0 0 7 18",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      ...e,
      children: (0, ir.jsx)("path", {
        d: "M6.5 0H4.04686L0 9L4.04686 18H6.5L2.5 9L6.5 0Z",
        fill: "#EEEDE9",
        fillOpacity: 0.9,
      }),
    }),
  oM = {
    "media-wrapper": "MenuItem_media-wrapper_28be5e00",
    root: "MenuItem_root_28be5e00",
    base: "MenuItem_92bbc5da",
    base__modeSelectorName: "MenuItem_base__modeSelectorName_28be5e00",
    base__enabledState: "MenuItem_base__enabledState_6f88d3d1",
    modeSelector: "MenuItem_modeSelector_1c338d85",
    modeIcon: "MenuItem_modeIcon_cfd63447",
    label: "MenuItem_label_8c0d77ba",
    base__disabledState: "MenuItem_base__disabledState_28be5e00",
    titleWrapper: "MenuItem_titleWrapper_cf46ff6b",
    title: "MenuItem_title_8d412cc5",
    arrow: "MenuItem_arrow_da9a9320",
    modeName: "MenuItem_modeName_36c0339e",
    clanEmblem: "MenuItem_clanEmblem_fe5255ab",
  },
  lM = "forts",
  cM = Bt.resolve("intl"),
  dM = Bt.resolve("strings"),
  uM = {
    [aM]: "tooltips.header.battleType",
    [YE]: "tooltips.header.buttons.tournaments",
    [sM]: "tooltips.header.buttons.profile",
  },
  mM = {
    [JE]: "tooltips.header.buttons.clans.turnedOff",
    [tM]: "tooltips.header.buttons.personalMissionsDisabled",
    [lM]: "tooltips.header.buttons.forts.turnedOff",
  };
function pM(e) {
  return cM.toUpperCase(
    dM.readOrEmpty(`menu.headerButtons.${rM[e]}`) ||
      dM.readOrEmpty(`menu.headerButtons.${e}`) ||
      `{${e}}`,
  );
}
function _M({
  name: e,
  state: t,
  modeName: a,
  modeId: s,
  techTreeEvents: n,
  clanEmblem: r,
  onClick: i,
  modeIconPath: o,
  battleTypesPath: l = "R.images.gui.maps.icons",
}) {
  const c = kt(),
    d = e === JE && r,
    u = Cs(
      (0, wn.useMemo)(
        () =>
          (function (e, t) {
            const a = ((t && mM[e]) || uM[e]) ?? `tooltips.header.buttons.${e}`;
            return { header: dM.readOrEmpty(`${a}.header`), body: dM.readOrEmpty(`${a}.body`) };
          })(d ? lM : e, "disabled" === t),
        [e, t, d],
      ),
    ),
    m = Je("techtreeDiscount"),
    p = n && "techtree" === e ? m : u;
  const _ = o ?? `${l}.battleTypes.c_64x64.${s}`;
  return (0, ir.jsx)("div", {
    ...p,
    className: qt(oM.base, oM[`base__${t}State`], oM[`base__${e}Name`]),
    "data-test-id": e,
    onMouseEnter: function (e) {
      (p.onMouseEnter(e),
        "disabled" !== t &&
          c.play("mouse-enter", { target: "main-menu-widget:menu-item", original: e }));
    },
    onClick: function (a) {
      (p.onClick(),
        "disabled" !== t &&
          (i(e), c.play("click", { target: "main-menu-widget:menu-item", original: a })));
    },
    children: (() => {
      switch (e) {
        case aM:
          return (0, ir.jsxs)(ir.Fragment, {
            children: [
              (0, ir.jsxs)("div", {
                className: oM.modeSelector,
                children: [
                  (0, ir.jsx)("div", { className: oM.label, children: pM(e) }),
                  a && (0, ir.jsx)("div", { className: oM.modeName, children: cM.toUpperCase(a) }),
                  (0, ir.jsx)("div", {
                    className: oM.modeIcon,
                    style: { backgroundImage: `url(${_})` },
                  }),
                ],
              }),
              (0, ir.jsx)(iM, { className: oM.arrow }),
            ],
          });
        case JE:
          return (0, ir.jsxs)("div", {
            className: oM.titleWrapper,
            children: [
              r &&
                (0, ir.jsx)("div", {
                  style: { backgroundImage: `url(${r})` },
                  className: oM.clanEmblem,
                }),
              (0, ir.jsx)("div", { className: oM.title, children: pM(d ? "clan" : e) }),
            ],
          });
        default:
          return (0, ir.jsx)("div", {
            className: oM.titleWrapper,
            children: (0, ir.jsx)("div", { className: oM.title, children: pM(e) }),
          });
      }
    })(),
  });
}
var [hM, gM] = ms()(
    ({ observableModel: e }) => ({
      menuItems: e.arrayClone("menuItems"),
      ...e.primitives(["modeName", "modeId", "hasTechTreeEvents", "clanEmblem"]),
    }),
    ({ externalModel: e }) => ({
      navigateTo: e.createCallback((e) => ({ name: e }), "onNavigate"),
    }),
  ),
  fM = "MainMenu_222da7b7",
  vM = $s(function ({ className: e, battleTypesPath: t, modeIconPath: a }) {
    const { model: s, controls: n } = gM(),
      r = s.menuItems.get(),
      i = s.modeName.get(),
      o = s.modeId.get(),
      l = s.hasTechTreeEvents.get(),
      c = s.clanEmblem.get();
    return (0, ir.jsx)("div", {
      className: qt(fM, e),
      children: ws(r, (e) =>
        (0, wn.createElement)(_M, {
          ...e,
          key: e.name,
          battleTypesPath: t,
          modeIconPath: a,
          onClick: n.navigateTo,
          modeName: i,
          modeId: o,
          techTreeEvents: l,
          clanEmblem: c,
        }),
      ),
    });
  });
function bM(e) {
  const { className: t, battleTypesPath: a, modeIconPath: s, ...n } = e;
  return (0, ir.jsx)(hM, {
    ...n,
    children: (0, ir.jsx)(vM, { className: t, battleTypesPath: a, modeIconPath: s }),
  });
}
function xM({ className: e }) {
  const { controls: t } = Ks();
  return (0, ir.jsx)("div", {
    className: e,
    children: (0, ir.jsx)(As, {
      moveSpace: t.sceneWrapper.onMoveSpace,
      onMouseOver3dScene: t.sceneWrapper.onMouseOver3dScene,
    }),
  });
}
var yM = "VehicleInfoWidget_b24b193a",
  CM = "VehicleInfoWidget_info_8571b16b",
  jM = "VehicleInfoWidget_info__active_e94ce8a",
  wM = "VehicleInfoWidget_text_ff05c9a6",
  NM = "VehicleInfoWidget_role_141182a4",
  IM = "VehicleInfoWidget_currency_9c6f2463",
  kM = "VehicleInfoWidget_currencyIcon_59fc1b6d",
  SM = $s(function () {
    const e = tr().model.selectedVehicle(),
      t = tr().model.selectedVehicleStatistics(),
      { breakpoint: a } = Tt(),
      s =
        ((n = e?.vehicleId),
        I(
          "vehicleRoles",
          (0, wn.useMemo)(() => [n], [n]),
        ));
    var n;
    if (e && t)
      return (0, ir.jsxs)("div", {
        className: yM,
        children: [
          (0, ir.jsxs)(g, {
            ...(1 === e.role && s),
            className: qt(CM, 1 === e.role && jM),
            children: [
              (0, ir.jsx)(g.Level, { className: wM, value: e.level }),
              K(e.type) &&
                (0, ir.jsx)(g.Type, {
                  type: e.type,
                  premium: t.elite,
                  size: a.weight <= v.large.weight ? g.Type.sizes.x48x48 : g.Type.sizes.x64x64,
                }),
              (0, ir.jsx)(g.Name, { className: wM, children: e.shortName }),
              0 !== e.role &&
                1 !== e.role &&
                (0, ir.jsx)(g.Role, {
                  ...s,
                  classNames: { base: NM },
                  roleKey: ke(e.role),
                  size: a.weight <= v.large.weight ? g.Role.sizes.x16x16 : g.Role.sizes.x24x24,
                }),
            ],
          }),
          (0, ir.jsx)(ks, {
            classNames: { base: IM, icon: kM },
            type: t.elite ? A.eliteXp : A.tankXP,
            reverse: !0,
            size: Qe.extraSmall,
            children: t.xp,
          }),
        ],
      });
  }),
  [PM, EM] = ms("PetObjectTooltipModel")(({ observableModel: e }) => ({ root: e.object() }), U),
  MM = Bt.resolve("aliases"),
  LM = Bt.resolve("views"),
  AM = MM.read((e) => e.hangar.shared.PetObjectTooltip("resId")),
  TM = LM.read((e) => e.mono.pet_system.tooltips.pet_storage_tooltip("resId")),
  DM = LM.read((e) => e.common.tooltip_window.simple_tooltip_content.SimpleTooltipContent("resId")),
  BM = ts(function () {
    const { model: e } = EM(),
      { isStorageTooltipVisible: t, is3dObjectTooltipVisible: a } = e.root.get();
    return (
      (0, wn.useEffect)(() => {
        a
          ? lt.tooltip.open(AM, DM)
          : t
            ? lt.tooltip.open(AM, TM)
            : (lt.tooltip.hide(AM, DM), lt.tooltip.hide(AM, TM));
      }, [t, a]),
      null
    );
  }),
  [OM, VM] = ms()(
    ({ observableModel: e }) => ({ ...e.primitives(["message", "buttonLabel"]) }),
    ({ externalModel: e }) => ({ click: e.createCallbackNoArgs("onClick") }),
  ),
  RM = "AlertMessage_57819f00",
  HM = "AlertMessage_background_ef2212c5",
  $M = "AlertMessage_icon_188622a9",
  zM = "AlertMessage_message_bbb181cc",
  FM = "AlertMessage_button_3f36d33f",
  WM = "AlertMessage_buttonContent_b0e073ed",
  qM = $s(function () {
    const { model: e, controls: t } = VM(),
      a = e.message.get();
    return (0, ir.jsxs)("div", {
      className: RM,
      children: [
        (0, ir.jsx)("div", { className: HM }),
        (0, ir.jsx)("div", { className: $M }),
        (0, ir.jsx)(oe, {
          text: a,
          classMix: zM,
          binding: {
            button: (0, ir.jsx)(n, {
              theme: "secondary",
              size: "small",
              classNames: { base: FM, content: qt(WM) },
              onClick: t.click,
              autoAlignContent: !1,
              children: e.buttonLabel.get(),
            }),
          },
        }),
      ],
    });
  }),
  ZM = "HangarScreen_261a5d2",
  GM = "HangarScreen_sceneWrapper_c15ed7d7",
  UM = "HangarScreen_vignette_50c67f89",
  KM = "HangarScreen_hangarPage_51660504",
  XM = "HangarScreen_widgetsSection_89a30ed0",
  YM = "HangarScreen_vehicleInfo_efe7737f",
  JM = "HangarScreen_vehicleInfo__withAlert_9fd52100",
  QM = "HangarScreen_mainMenu_13b3e69c",
  eL = "HangarScreen_userMissions_e8fa3ea3",
  tL = Bt.resolve("aliases"),
  aL = tL.read((e) => e.hangar.shared.HeroTank("resId")),
  sL = tL.read((e) => e.hangar.shared.PetObjectTooltip("resId")),
  nL = { rootId: tL.read((e) => e.hangar.shared.MainMenu("resId")) },
  rL = $s(function () {
    const e = -1 !== tr().model.current.intCD.get(),
      t = Boolean(VM().model.message.get());
    return (0, ir.jsxs)("div", {
      className: ZM,
      children: [
        (0, ir.jsx)(V, { id: aL, children: (0, ir.jsx)(ZE, {}) }),
        (0, ir.jsx)(V, {
          id: sL,
          children: (0, ir.jsx)(PM, { options: { rootId: sL }, children: (0, ir.jsx)(BM, {}) }),
        }),
        (0, ir.jsx)("div", { className: UM }),
        (0, ir.jsx)(xM, { className: GM }),
        (0, ir.jsxs)("div", {
          className: KM,
          children: [
            (0, ir.jsx)(bM, { className: QM, options: nL }),
            (0, ir.jsxs)("div", {
              className: XM,
              children: [
                t && (0, ir.jsx)(qM, {}),
                e &&
                  (0, ir.jsx)("div", { className: qt(YM, t && JM), children: (0, ir.jsx)(SM, {}) }),
              ],
            }),
            (0, ir.jsx)(HE, { className: eL }),
          ],
        }),
      ],
    });
  }),
  iL = "ConfirmationPanel_afa99a14",
  oL = "ConfirmationPanel_currencies_7544112d",
  lL = "ConfirmationPanel_plus_335af158",
  cL = "ConfirmationPanel_buttons_ad07fa9b",
  dL = (e) => e > 0,
  uL = ls("LeftBlock", "ConfirmationPanel_leftBlock_798f4c44"),
  mL = ls("Currencies", oL),
  pL = ls("Buttons", cL),
  _L = ls("ConfirmationPanel", iL);
function hL(e) {
  return (0, ir.jsx)(mL, {
    className: e.className,
    children: wn.Children.map(e.children, (e, t) =>
      (0, ir.jsxs)(ir.Fragment, { children: [dL(t) && (0, ir.jsx)("div", { className: lL }), e] }),
    ),
  });
}
_L.Left = uL;
var gL = "DealPanel_leftBlock_e9fb0b4a",
  fL = "DealPanel_leftBlock__active_53e6aee9",
  vL = "DealPanel_checkbox_869cfc83",
  bL = "DealPanel_checkbox__active_53e6aee9",
  xL = "DealPanel_checkboxLabel_7df5996",
  yL = "DealPanel_icon_f0ce4668",
  CL = "DealPanel_value_438c7871",
  jL = "DealPanel_buttonWrapper_e6c7f6fe",
  wL = "DealPanel_button_d186abe4",
  NL = "DealPanel_buttonContent_25d6c73c";
function IL(e, t) {
  return t === A.gold ? da.formatNumber("gold", e) : da.formatNumber("integral", e);
}
var kL = (0, wn.memo)(function ({ type: e, price: t }) {
    const a = sa({ value: Qe.small }, { large: { value: Qe.medium } });
    return (0, ir.jsxs)(ks, {
      ...Cs({
        body: Bt.resolve("strings").readOrEmpty(
          `tank_setup.dealPanel.tooltip.purchasedWith.${t.currency}`,
        ),
      }),
      reverse: !0,
      type: e ?? "formattedCurrency",
      size: a.value,
      classNames: { icon: yL, base: CL },
      enough: t.enough,
      children: [
        void 0 === e &&
          (0, ir.jsx)(mt, {
            className: yL,
            path: `library.currency.${t.currency}_${js[a.value]}x${js[a.value]}`,
            width: js[a.value],
            height: js[a.value],
          }),
        IL(t.value, e),
      ],
    });
  }),
  SL = Bt.resolve("strings"),
  PL = "general",
  EL = "consumables",
  ML = "shells",
  LL = "boosters",
  AL = "repair";
function TL(e) {
  if (e && Ue.includes(e)) return e;
}
var DL = { [Xf]: LL, [Yf]: ML, [Jf]: EL },
  BL = $s(function ({ type: e, className: t }) {
    const a = sa({ value: gt.small }, { large: { value: gt.medium } }),
      { model: s, controls: r } = ab(),
      { model: i, controls: o } = ub(),
      { model: l, controls: c } = lb(),
      { model: d, controls: u } = yb(),
      { controls: m, model: p } = (() => {
        switch (e) {
          case Kf:
            return { controls: c, model: l };
          case Xf:
            return { controls: o, model: i };
          case Jf:
            return { controls: r, model: s };
          case Yf:
            return { controls: u, model: d };
          default:
            return (
              console.error(`AmmunitionType ${e} is not supported`),
              {
                controls: {
                  cancel: () => console.error(`AmmunitionType ${e} is not supported`),
                  confirm: () => console.error(`AmmunitionType ${e} is not supported`),
                  toggleAutoRenewal: () => console.error(`AmmunitionType ${e} is not supported`),
                },
                model: null,
              }
            );
        }
      })(),
      _ = Cs({ body: SL.readOrEmpty("tank_setup.dealPanel.tooltip.notEnough") }),
      h = DL[e],
      g = Cs(
        (0, wn.useMemo)(
          () =>
            h === AL
              ? {
                  header: SL.readOrEmpty(`tank_setup.tooltip.autoRenewal.header.${h}`),
                  body: SL.readOrEmpty(`tank_setup.tooltip.autoRenewal.body.${h}`),
                }
              : h && h !== PL
                ? {
                    header: SL.readOrEmpty("tank_setup.tooltip.autoRenewal.header.general"),
                    body: SL.readOrEmpty(`tank_setup.tooltip.autoRenewal.body.${h}`),
                  }
                : {
                    header: SL.readOrEmpty("tank_setup.tooltip.autoRenewal.header.general"),
                    body: void 0,
                  },
          [h],
        ),
      ),
      f = p ? p.computes.dealData() : null,
      v = !!p && (f.canConfirm || f.prices.length > 0),
      b = Ha(v),
      x = void 0 !== h,
      y = kt();
    return (
      (0, wn.useEffect)(() => {
        (v && !1 === b && y.play("expand", { target: "loadout:deal-panel" }),
          v || !0 !== b || y.play("collapse", { target: "loadout:deal-panel" }));
      }, [y, v, b]),
      p && f
        ? (0, ir.jsxs)(_L, {
            className: t,
            children: [
              (0, ir.jsx)(Q, {
                ...(x && g),
                className: qt(vL, h && bL),
                classNames: { label: xL },
                checked: x && f.autoRenewalEnabled,
                size: a.value,
                onCheckedChange: m.toggleAutoRenewal,
                children: SL.readOrEmpty("tank_setup.dealPanel.autoRenew"),
              }),
              (0, ir.jsxs)(_L.Left, {
                className: qt(gL, v && fL),
                children: [
                  (0, ir.jsx)(hL, {
                    children: f.prices.map((e, t) =>
                      (0, ir.jsx)(kL, { type: TL(e.currency), price: e }, t),
                    ),
                  }),
                  (0, ir.jsxs)(pL, {
                    children: [
                      (0, ir.jsx)("div", {
                        ...(f.disabled && _),
                        className: jL,
                        children: (0, ir.jsx)(n, {
                          className: wL,
                          classNames: { content: NL },
                          disabled: (!f.canConfirm || f.disabled) && v,
                          onClick: m.confirm,
                          theme: Oa.primary,
                          size: a.value,
                          "data-test-id": "dealPanelApply",
                          children: SL.readOrEmpty("tank_setup.dealPanel.button.apply"),
                        }),
                      }),
                      (0, ir.jsx)("div", {
                        className: jL,
                        children: (0, ir.jsx)(n, {
                          className: wL,
                          classNames: { content: NL },
                          disabled: !f.canCancel,
                          onClick: m.cancel,
                          theme: Oa.secondary,
                          size: a.value,
                          "data-test-id": "dealPanelCancel",
                          soundTarget: "loadout:deal-panel:cancel_button",
                          children: SL.readOrEmpty("tank_setup.dealPanel.button.cancel"),
                        }),
                      }),
                    ],
                  }),
                ],
              }),
            ],
          })
        : null
    );
  }),
  OL = "Counter_20fd03c5",
  VL = "Counter_current_2e9b96d1",
  RL = "Counter_total_7d9a1992";
function HL({ current: e, total: t, className: a }) {
  const s = Bt.resolve("intl");
  return (0, ir.jsx)(yt, {
    className: qt(OL, a),
    path: "common.progress",
    upgradeLegacy: !0,
    split: !0,
    params: {
      current: (0, ir.jsx)("span", { className: VL, children: s.formatNumber("integral", e) }),
      total: (0, ir.jsx)("span", { className: RL, children: s.formatNumber("integral", t) }),
    },
  });
}
var $L = "Depot_dots_e22e1616",
  zL = "Depot_17898b99",
  FL = "Depot_value_929a2cc5",
  WL = "Depot_value__name_243cc0f1",
  qL = "Depot_value__count_c6469680",
  ZL = "Depot_valueContainer_7c59dac8",
  GL = "Depot_slash_13b22cce",
  UL = Bt.resolve("strings"),
  KL = ({ inDepotCount: e, itemsInVehicle: t }) => {
    const a = t >= 0;
    return (0, ir.jsxs)("div", {
      className: zL,
      children: [
        (0, ir.jsxs)("div", {
          className: qt(FL, WL),
          children: [
            (0, ir.jsx)(pa, { text: UL.readOrEmpty("tank_setup.shells.specification.inStorage") }),
            a &&
              (0, ir.jsxs)(ir.Fragment, {
                children: [
                  " ",
                  (0, ir.jsx)(yt, { path: "common.common.slash" }),
                  " ",
                  (0, ir.jsx)(pa, {
                    text: UL.readOrEmpty("tank_setup.shells.specification.inVehicle"),
                  }),
                  (0, ir.jsx)("div", { className: ZL }),
                ],
              }),
          ],
        }),
        (0, ir.jsx)("div", { className: $L }),
        (0, ir.jsxs)("div", {
          className: qt(FL, qL),
          children: [
            e,
            a &&
              (0, ir.jsxs)(ir.Fragment, {
                children: [
                  " ",
                  (0, ir.jsx)(yt, { path: "common.common.slash", className: GL }),
                  " ",
                  t,
                ],
              }),
          ],
        }),
      ],
    });
  },
  XL = (function (e) {
    return ((e.Default = ""), (e.On = "on"), (e.Off = "off"), e);
  })({}),
  YL = "MechanicHeader_200c7176",
  JL = "MechanicHeader_textLabel_4f093ea6",
  QL = Bt.resolve("strings"),
  eA = Bt.resolve("images"),
  tA = Bt.resolve("views"),
  aA = "x16x16",
  sA = "x24x24",
  nA = "x32x32";
function rA({
  className: e,
  mechanic: t,
  state: a,
  substate: s,
  withTextLabel: n,
  withRichTooltip: r,
  withRankBasedIcons: i,
  rank: o,
}) {
  const l = Nt(sa({ size: aA }, { extraLarge: { size: sA } }).size, nA),
    c = n ? QL.readOrEmpty(`tank_setup.tooltips.shellMechanics.${t}.${a}Label`) : "",
    d = (function (e, t, a) {
      const s = `loadout.shell_mechanics.${e}.properties`;
      return t && a === Cv.GOLD ? `${s}.special` : s;
    })(t, i, o),
    u = n ? "" : eA.readOrEmpty(`${d}.${l}.${s || a}`),
    m = Cs({ body: QL.readOrEmpty(`tank_setup.tooltips.shellMechanics.${t}.${a}`) }),
    p = x(
      "image",
      (0, wn.useMemo)(
        () => ({
          image: { default: `${d}.x60x60.${s}`, upscaled: `${d}.x120x120.${s}` },
          header: QL.readOrEmpty(`tank_setup.tooltips.shellMechanics.${t}.${a}`),
          body:
            r && s
              ? QL.readOrEmpty(`tank_setup.tooltips.shellMechanics.${t}.${s}.description`)
              : "",
          resId: tA.read((e) => e.mono.tooltips.tooltips("resId")),
        }),
        [d, t, a, s, r],
      ),
    );
  return (0, ir.jsx)("div", {
    ...(r && s ? p : m),
    className: qt(YL, n && JL, e),
    style: n ? void 0 : { backgroundImage: `url(${u})` },
    children: n && c,
  });
}
var iA = "ParamNameInfo_aa238861",
  oA = Bt.resolve("strings"),
  lA = "x16x16",
  cA = "x24x24",
  dA = "x32x32",
  uA = [
    "normalizationAngle",
    "ricochetAngle",
    "criticalHitChance",
    "penetrationLoss",
    "detonationType",
    "shieldPenetration",
  ];
function mA({ className: e, paramName: t }) {
  const a = Nt(sa({ size: lA }, { extraLarge: { size: cA } }).size, dA);
  return (0, ir.jsx)("div", {
    ...x(
      "simple",
      (0, wn.useMemo)(
        () => ({
          header: oA.readOrEmpty(`menu.moduleInfo.params.${t}`),
          body: oA.readOrEmpty(`tooltips.moduleInfo.params.${t}`),
          resId: R.views.mono.tooltips.tooltips("resId"),
        }),
        [t],
      ),
    ),
    className: qt(iA, e),
    style: { backgroundImage: `url(R.images.gui.maps.icons.loadout.info.${a})` },
  });
}
var pA = e({ default: () => _A }),
  _A = (e) =>
    (0, ir.jsx)("svg", {
      xmlns: "http://w3.org",
      viewBox: "0 0 24 24",
      width: 24,
      height: 24,
      ...e,
    }),
  hA = e({ default: () => gA }),
  gA = (e) =>
    (0, ir.jsxs)("svg", {
      width: 32,
      height: 32,
      viewBox: "0 0 32 32",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      ...e,
      children: [
        (0, ir.jsx)("path", {
          d: "M28 12L24 16L16 9.97561L8 16L4 12L16 3L28 12Z",
          fill: "#EEEDE9",
          fillOpacity: 0.5,
        }),
        (0, ir.jsx)("path", {
          d: "M27.999 24L23.999 28L15.999 21.9756L7.99902 28L3.99902 24L15.999 15L27.999 24Z",
          fill: "#EEEDE9",
          fillOpacity: 0.5,
        }),
      ],
    }),
  fA = Object.fromEntries(
    Object.entries(
      Object.assign({
        "./special_mechanics_images/replaceable_stacks.svg": pA,
        "./special_mechanics_images/shell_calibration.svg": hA,
      }),
    ).map(([e, t]) => [
      Be(e.replace("./special_mechanics_images/", "").replace(".svg", "")),
      t.default,
    ]),
  );
function vA({ name: e, ...t }) {
  const a = fA[e];
  return a
    ? (0, ir.jsx)(a, { ...t })
    : (console.warn(`Special mechanic's icon "${e}" not found.`), null);
}
var bA = {
    "media-wrapper": "Properties_media-wrapper_ad438feb",
    root: "Properties_root_ad438feb",
    dots: "Properties_dots_1fc83e37",
    info: "Properties_info_b62adb3a",
    metric: "Properties_metric_269f11b0",
    values: "Properties_values_54b5f963",
    value: "Properties_value_65a0ce0",
    value__multi: "Properties_value__multi_35bc3052",
    value__range: "Properties_value__range_b1785fb1",
    value__special: "Properties_value__special_7baac271",
    name: "Properties_name_fc42a225",
    truncatedName: "Properties_truncatedName_2b410a3c",
    headerWrapper: "Properties_headerWrapper_27aba2b1",
    header: "Properties_header_d09b008a",
    rangeLabel: "Properties_rangeLabel_85e2ce11",
    rangeIcon: "Properties_rangeIcon_93d0bf8d",
    paramNameInfo: "Properties_paramNameInfo_723b6284",
    verticalBar: "Properties_verticalBar_367d6054",
    truncatedValue: "Properties_truncatedValue_88807181",
    specialIconContainer: "Properties_specialIconContainer_aed45a13",
    separator__slash: "Properties_separator__slash_91dcf656",
    specialIcon: "Properties_specialIcon_791f2310",
  },
  xA = Bt.resolve("strings"),
  yA = { shellCalibration: "slash", replaceableStacks: "dash" };
function CA({ item: e, columnDefsLength: t, intCD: a, rangeColumnState: s }) {
  const n = vb.find((t) => e.values.some((e) => e.mechanic === t)),
    r = (n && yA[n]) || "slash",
    i = n
      ? (function (e) {
          const t = new Set();
          return e.filter((e) => !t.has(e.value) && (t.add(e.value), !0));
        })(e.values)
      : e.values,
    o = void 0 !== n && i.length > 1,
    l = Je(
      o ? "hangarShell" : void 0,
      (0, wn.useMemo)(() => [a], [a]),
    );
  return (0, ir.jsxs)("div", {
    className: bA.info,
    children: [
      (0, ir.jsxs)("div", {
        className: bA.name,
        children: [
          (0, ir.jsx)(pa, {
            className: bA.truncatedName,
            text: xA.readOrEmpty(`menu.moduleInfo.params.${e.paramName}`),
          }),
          (0, ir.jsx)("div", { className: bA.metric, children: e.metricValue }),
          uA.includes(e.paramName) &&
            (0, ir.jsx)(mA, { paramName: e.paramName, className: bA.paramNameInfo }),
        ],
      }),
      (0, ir.jsx)("div", { className: bA.dots }),
      (0, ir.jsxs)("div", {
        ...l,
        className: bA.values,
        children: [
          ws(i, ({ value: e, state: a }, n) =>
            (0, ir.jsxs)(
              "div",
              {
                className: qt(
                  bA.value,
                  a === s ? bA.value__range : t > 1 && bA.value__multi,
                  o && bA.value__special,
                ),
                children: [
                  (0, ir.jsx)(pa, { className: bA.truncatedValue, text: e }),
                  o &&
                    n < i.length - 1 &&
                    (0, ir.jsx)("span", {
                      className: qt(bA.separator, bA[`separator__${r}`]),
                      children: xA.readOrEmpty(`common.common.${r}`),
                    }),
                ],
              },
              n,
            ),
          ),
          o &&
            (0, ir.jsx)("div", {
              className: bA.specialIconContainer,
              children: (0, ir.jsx)(vA, { name: n, className: bA.specialIcon }),
            }),
        ],
      }),
    ],
  });
}
function jA(e, t) {
  return e ? (t ? bA.rangeLabel : bA.rangeIcon) : bA.header;
}
var wA = $s(function ({ properties: e, intCD: t }) {
    const a = (0, wn.useRef)(null),
      s = (0, wn.useRef)(0),
      n = (0, wn.useRef)(null),
      { screenHeightRem: r } = Tt(),
      i = sa({ margin: 300 }, { large: { margin: 400 } }),
      { model: o } = yb(),
      l = o.computes.properties.maxCount(),
      c = e.columnDefs.find(({ withRangeValue: e, state: t }) => e && t === XL.On)?.state;
    return (
      (0, wn.useEffect)(() => {
        if (!a.current || !n.current) return;
        const t = n.current.getBoundingClientRect().height / e.rows.length;
        ((s.current = rt(Math.min(0.3 * (q(r) - i.margin), t * l))),
          (a.current.style.height = `${s.current}rem`));
      }, [i.margin, r, e.rows.length, l]),
      (0, ir.jsxs)(ir.Fragment, {
        children: [
          o.computes.properties.hasColumns() &&
            (0, ir.jsx)("div", {
              className: bA.headerWrapper,
              children: ws(
                e.columnDefs,
                ({
                  mechanic: e,
                  state: t,
                  substate: a,
                  withTextLabel: s,
                  withRichTooltip: n,
                  withRankBasedIcons: r,
                  rank: i,
                }) =>
                  (0, ir.jsx)(
                    rA,
                    {
                      mechanic: e,
                      state: t,
                      substate: a,
                      withRankBasedIcons: r,
                      rank: i,
                      className: jA(void 0 !== c, s),
                      withTextLabel: s,
                      withRichTooltip: n,
                    },
                    `${e}_${t}`,
                  ),
              ),
            }),
          (0, ir.jsx)("div", {
            ref: a,
            style: { height: `${s.current}rem` },
            children: (0, ir.jsx)(ie, {
              children: (0, ir.jsx)(vt, {
                barClassNames: { base: bA.verticalBar },
                children: (0, ir.jsx)("div", {
                  ref: n,
                  children: ws(e.rows, (a) =>
                    (0, ir.jsx)(
                      CA,
                      {
                        item: a,
                        columnDefsLength: e.columnDefs.length,
                        intCD: t,
                        rangeColumnState: c,
                      },
                      a.paramName,
                    ),
                  ),
                }),
              }),
            }),
          }),
        ],
      })
    );
  }),
  NA = "Purchase_dots_d9d3457f",
  IA = "Purchase_af8f3130",
  kA = "Purchase_name_65a91ea1",
  SA = "Purchase_truncatedName_1a1b569e",
  PA = "Purchase_price_ab5543a2",
  EA = "Purchase_result_30cf04b6",
  MA = "Purchase_value_42fc81c7",
  LA = "Purchase_value__noPurchase_6a393ee1",
  AA = "Purchase_sign_f12fc5e",
  TA = "Purchase_sign__multiplier_ad4260a8",
  DA = "Purchase_sign__equals_7a1985a2",
  BA = "Purchase_discountWrapper_6bf4ebbd",
  OA = "Purchase_discountWrapper__withoutDiscount_f38adfdd",
  VA = "Purchase_icon_76ffe763",
  RA = "Purchase_icon__currency_d2625764",
  HA = "Purchase_icon__withDiscount_2c2820e6",
  $A = Bt.resolve("strings"),
  zA = $s(({ shell: e }) => {
    const { boughtCount: t, totalPrice: a, price: s, itemPrice: n } = e,
      r = e.price.previousPrice[0],
      i = void 0 !== r,
      o = sa({ value: Qe.extraSmall }, { extraLarge: { value: Qe.small } }),
      l = Je(
        "priceDiscount",
        (0, wn.useMemo)(() => (n && r ? [n.value, r.value, n.currency] : void 0), [n, r]),
        (0, wn.useMemo)(() => ({ disabled: !i }), [i]),
      );
    return (0, ir.jsxs)("div", {
      className: IA,
      children: [
        (0, ir.jsx)("div", {
          className: kA,
          children: (0, ir.jsx)(pa, {
            className: SA,
            text: $A.readOrEmpty("tank_setup.shells.specification.price"),
          }),
        }),
        (0, ir.jsx)("div", { className: NA }),
        (0, ir.jsxs)("div", {
          className: EA,
          children: [
            (0, ir.jsx)("div", { className: qt(MA, LA), children: t }),
            (0, ir.jsx)("div", {
              className: qt(AA, TA),
              children: (0, ir.jsx)(yt, { path: "common.multiplierSmall" }),
            }),
            (0, ir.jsxs)("div", {
              ...l,
              className: PA,
              children: [
                s.price.map((e, t) =>
                  (0, ir.jsx)(
                    Vt,
                    {
                      type: y.currency,
                      enabled: i,
                      size: o.value,
                      classNames: { base: qt(BA, !i && OA), discount: qt(VA, i && HA) },
                      children: (0, ir.jsx)(ks, {
                        reverse: !0,
                        size: Qe.small,
                        classNames: { base: MA, icon: qt(VA, RA) },
                        type: e.currency,
                        enough: e.enough,
                        children: e.value,
                      }),
                    },
                    t,
                  ),
                ),
                (0, ir.jsx)("div", {
                  className: qt(AA, DA),
                  children: (0, ir.jsx)(yt, { path: "readable_key_names.KEY_EQUALS" }),
                }),
              ],
            }),
            t > 0
              ? a.price.map((e, t) =>
                  (0, ir.jsx)(
                    ks,
                    {
                      reverse: !0,
                      size: Qe.small,
                      classNames: { base: MA, icon: qt(VA, RA) },
                      type: e.currency,
                      enough: e.enough,
                      children: e.value,
                    },
                    t,
                  ),
                )
              : (0, ir.jsx)(ks, {
                  reverse: !0,
                  size: Qe.small,
                  classNames: { base: qt(MA, LA), icon: qt(VA, RA) },
                  type: A.credits,
                  children: 0,
                }),
          ],
        }),
      ],
    });
  }),
  FA = "ShellMechanicOverlay_f424d415",
  WA = Bt.resolve("views"),
  qA = Bt.resolve("strings"),
  ZA = "x32x32",
  GA = "x48x48",
  UA = "x64x64";
function KA({ mechanic: e, className: t }) {
  const a = Nt(sa({ size: ZA }, { extraLarge: { size: GA } }).size, UA),
    s = x(
      "image",
      (0, wn.useMemo)(
        () => ({
          image: {
            default: `vehicle_hub.mechanics.${e.special ? "special." : ""}x68x68.${e.name}`,
            upscaled: `vehicle_hub.mechanics.${e.special ? "special." : ""}x128x128.${e.name}`,
          },
          header: qA.readOrEmpty(`vehicle_hub.abilities.special.name.${e.name}`),
          body: qA.readOrEmpty(`tank_setup.tooltips.shellMechanics.${e.name}.description`),
          resId: WA.read((e) => e.mono.tooltips.tooltips("resId")),
        }),
        [e],
      ),
    );
  return (0, ir.jsx)("div", {
    className: qt(FA, t),
    style: {
      backgroundImage: `url(R.images.gui.maps.icons.loadout.shell_mechanics.${e.name}.${a}.shell_setup_icon)`,
    },
    ...s,
  });
}
var XA = "Shell_fullArea_7aaeeab0",
  YA = "Shell_controls_fbdd51bb",
  JA = "Shell_dc4438ed",
  QA = "Shell_mainInfo_cf4a5ca0",
  eT = "Shell_icon_5ea0be74",
  tT = "Shell_counter_ce287a95",
  aT = "Shell_counter__dimmed_42079d5d",
  sT = "Shell_name_2544fef6",
  nT = "Shell_grow_fa2782e5",
  rT = "Shell_detailedInfo_5686c3ac",
  iT = "Shell_slider_4d24fb7c",
  oT = "Shell_thumb_5a51073f",
  lT = "Shell_shellMechanic_1edd0a97",
  cT = Bt.resolve("aliases"),
  dT = Bt.resolve("images"),
  uT = Bt.resolve("strings"),
  mT = Bt.resolve("intl"),
  pT = "big",
  _T = "large",
  hT = ls("Shell", JA),
  gT = $s(({ value: e, index: t }) => {
    const { model: a, controls: s } = yb(),
      n = a.ammoMaxSize.get() - a.installedCount.get() + e.count,
      r = mT.toUpperCase(uT.readOrEmpty(`item_types.shell.kinds.${e.kind}`)),
      i = Je(
        "hangarShell",
        (0, wn.useMemo)(() => [e.intCD], [e.intCD]),
      ),
      o = ua(
        "tankSetupShellItem",
        (0, wn.useMemo)(
          () => ({
            intCD: e.intCD,
            slotType: Ff,
            fieldType: 0,
            installedSlotId: t,
            itemInstalledSetupIdx: e.itemInstalledSetupIndex,
            itemInstalledSetupSlotIdx: t,
            isMounted: e.mountedState !== mb,
            isMountedMoreThanOne: e.mountedState === _b,
            emitterUID: window.subViews.get(cT.read((e) => e.hangar.shared.Shells("resId"))).uid,
          }),
          [t, e.intCD, e.itemInstalledSetupIndex, e.mountedState],
        ),
      ),
      l = sa({ value: pT }, { large: { value: _T } }),
      c = sa({ value: pe.small }, { medium: { value: pe.medium } }),
      d = (0, wn.useCallback)((e, t) => s.updateShellCount(e, t), [s]);
    return (0, ir.jsxs)(hT, {
      children: [
        (0, ir.jsxs)("div", {
          ...i,
          ...o,
          className: QA,
          children: [
            (0, ir.jsx)("div", {
              className: eT,
              style: { backgroundImage: `url(${dT.readOrEmpty(`shell.${l.value}.${e.type}`)})` },
            }),
            (0, ir.jsx)("div", { className: qt(tT, 0 === e.count && aT), children: e.count }),
            (0, ir.jsx)("div", { className: sT, children: r }),
          ],
        }),
        e.mainMechanic &&
          !bb.includes(e.mainMechanic.name) &&
          (0, ir.jsx)(KA, { mechanic: e.mainMechanic, className: lT }),
        (0, ir.jsxs)(ga, {
          soundTarget: "loadout:shells_setup:screen",
          step: a.clip.get(),
          className: iT,
          value: e.count,
          maxValue: a.ammoMaxSize.get(),
          limit: n,
          size: c.value,
          onValueChange: (t) => d(e.intCD, t),
          children: [
            c.value === pe.medium && (0, ir.jsx)(ga.Controls, { className: YA }),
            (0, ir.jsx)(ga.LimitationArea, { className: XA }),
            (0, ir.jsx)(ga.Thumb, { className: oT }),
            (0, ir.jsx)(ga.InteractiveArea, { className: XA }),
          ],
        }),
        (0, ir.jsxs)("div", {
          className: rT,
          children: [
            (0, ir.jsx)(wA, { properties: e.properties, intCD: e.intCD }),
            (0, ir.jsx)("div", { className: nT }),
            (0, ir.jsx)(KL, { inDepotCount: e.inDepotCount, itemsInVehicle: e.itemsInVehicle }),
            (0, ir.jsx)(zA, { shell: e }),
          ],
        }),
      ],
    });
  }),
  fT = "ShellTransition_e18df2a",
  vT = $s(function ({
    index: e,
    intCD: t,
    swapping: a,
    onAnimationEnd: s,
    onSwappingEnd: n,
    leftID: r,
  }) {
    const [i, o] = (0, wn.useState)(!1),
      { model: l } = yb(),
      c = l.computes.shellByIntCD(t),
      d = Ha(c?.intCD),
      u = r === e;
    (0, wn.useEffect)(() => {
      d && d !== t && l.computes.shellExist(d) && o(!0);
    }, [t, d, l.computes]);
    const m = Vs({
      transform: a ? `translateX(${i ? (u ? 60 : -60) : 0}rem)` : "translateX(0rem)",
      config: { duration: 200 },
      onRest: () => {
        a ? (n(), o(!1)) : s();
      },
    });
    if (c)
      return (0, ir.jsx)(Rs.div, {
        className: fT,
        style: m,
        children: (0, ir.jsx)(gT, { value: c, index: e }),
      });
  }),
  bT = "SwapButton_20088d5c",
  xT = "SwapButton_icon_cd2823d0";
function yT({ index: e, onSwap: t }) {
  return (0, ir.jsx)(n, {
    theme: n.themes.secondary,
    id: `swap-${e}`,
    onClick: function () {
      t(e);
    },
    className: bT,
    autoAlignContent: !1,
    children: (0, ir.jsx)("div", { className: xT }),
  });
}
var CT = "ShellsSetup_fc3cf257",
  jT = "ShellsSetup_counter_107998e7",
  wT = "ShellsSetup_container_eef616b1";
function NT(e, t) {
  if (!t) return -1;
  const a = e.find((e, a) => t[a] !== e);
  return void 0 !== a ? e.indexOf(a) : -1;
}
var IT = $s(function () {
    const { model: e, controls: t } = yb(),
      a = e.computes.shellIDs(),
      s = Ha(a),
      [n, r] = (0, wn.useState)(!1),
      [i, o] = (0, wn.useState)(NT(a, s));
    function l(e) {
      n || t.swapSlots({ leftID: e, rightID: e + 1 });
    }
    (0, wn.useEffect)(() => {
      s && a !== s && s[0] && a.includes(s[0]) && (o(NT(a, s)), r(!0));
    }, [a, s]);
    const c = rs(() => Ts(), [], 150);
    function d() {
      r(!1);
    }
    return (0, ir.jsxs)("div", {
      className: CT,
      children: [
        (0, ir.jsx)(HL, {
          className: jT,
          current: e.installedCount.get(),
          total: e.ammoMaxSize.get(),
        }),
        (0, ir.jsx)("div", {
          className: wT,
          children: ws(a, (t, s) =>
            (0, ir.jsxs)(
              wn.Fragment,
              {
                children: [
                  e.computes.shellExist(t) &&
                    (0, ir.jsx)(vT, {
                      index: s,
                      intCD: t,
                      onAnimationEnd: c,
                      onSwappingEnd: d,
                      leftID: i,
                      swapping: n,
                    }),
                  s < a.length - 1 && (0, ir.jsx)(yT, { index: s, onSwap: l }),
                ],
              },
              s,
            ),
          ),
        }),
      ],
    });
  }),
  kT = "Standard",
  ST = "Bounty",
  PT = "Improved",
  ET = "Experimental",
  MT = "Equipment",
  LT = "Crew",
  AT = {
    smallRepairkit: 1,
    smallMedkit: 2,
    handExtinguishers: 3,
    largeRepairkit: 4,
    builtinRepairkit: 5,
    largeMedkit: 6,
    autoExtinguishers: 7,
    qualityFuel: 8,
    excellentFuel: 9,
    ration: 10,
    chocolate: 11,
    cocacola: 12,
    hotCoffee: 13,
    ration_uk: 14,
    ration_czech: 15,
    ration_china: 16,
    ration_japan: 17,
    ration_poland: 18,
    ration_sweden: 19,
    ration_italy: 20,
  };
var TT = "Action_ab2a2b2e",
  DT = "Action_base__disabled_b9b41a41",
  BT = "Action_button_4133ceee",
  OT = "Action_icon_f3030341",
  VT = Bt.resolve("images"),
  RT = Bt.resolve("strings"),
  HT = ["cancel", "undo"],
  $T = (e, t) => (2 === t ? `${e}_last_modernized` : `${e}_modernized`),
  zT = (0, wn.forwardRef)(function (
    {
      actionType: e,
      imageSource: t,
      modernized: a,
      level: s,
      freeToDemount: r,
      disabledTooltipText: i,
      disabled: o = !1,
      tooltipBodyPath: l,
      className: c,
      onClick: d,
    },
    u,
  ) {
    const m = a ? $T(e, s) : e,
      p = o && "cancel" !== e,
      _ = (0, wn.useMemo)(
        () => ({
          backgroundImage: `url(${t || VT.readOr(`loadout.actions.${m}`, () => VT.readOrEmpty(`tanksetup.actions.${m}`))})`,
        }),
        [m, t],
      );
    return (0, ir.jsx)("div", {
      ...Cs(
        (0, wn.useMemo)(() => {
          if (p) return { body: i };
          const t = ((e, t, a, s) => (a ? "demount_plus" : s ? $T(e, t) : e))(e, s, r, a);
          return {
            header: RT.readOrEmpty(`tank_setup.tooltips.action.title.${t}`),
            body: HT.includes(t)
              ? void 0
              : RT.readOrEmpty(`tank_setup.tooltips.action.description.${l || t}`),
          };
        }, [e, p, i, r, a, s, l]),
      ),
      className: qt(TT, p && DT, c),
      children: (0, ir.jsx)(n, {
        ref: u,
        autoAlignContent: !1,
        theme: Oa.secondary,
        className: BT,
        disabled: p,
        "data-test-id": e,
        onClick: function (t) {
          (t.stopPropagation(), p || d(e));
        },
        children: (0, ir.jsx)("div", { className: OT, style: _ }),
      }),
    });
  }),
  FT = {
    "media-wrapper": "Actions_media-wrapper_9b5544a9",
    root: "Actions_root_9b5544a9",
    base: "Actions_a97dca87",
    base__hidden: "Actions_base__hidden_6a4e6a7d",
    "options-hide": "Actions_options-hide_9b5544a9",
    base__shown: "Actions_base__shown_b7ebaba7",
    "options-show": "Actions_options-show_9b5544a9",
    actionItem: "Actions_actionItem_7ebdfdac",
  },
  WT = Bt.resolve("strings");
function qT({ availableActions: e, buyMoreDisabled: t, onActionClick: a, className: s }) {
  return (0, ir.jsxs)("div", {
    className: qt(FT.base, FT["base__" + (e.length ? "shown" : "hidden")], s),
    children: [
      e.includes("add_one") &&
        (0, ir.jsx)(zT, {
          actionType: "add_one",
          disabled: t,
          onClick: a,
          className: FT.actionItem,
          disabledTooltipText: WT.readOrEmpty("tank_setup.dealPanel.tooltip.notEnough"),
        }),
      e.includes("cancel") &&
        (0, ir.jsx)(zT, { actionType: "cancel", onClick: a, className: FT.actionItem }),
      e.includes("undo") &&
        (0, ir.jsx)(zT, { actionType: "undo", onClick: a, className: FT.actionItem }),
    ],
  });
}
function ZT(e) {
  switch (e) {
    case Pb:
      return Ka.directiveBooster;
    case Sb:
      return Ka.directiveSubstitute;
    case Mb:
      return Ka.builtInEquipment;
    case Eb:
      return Ka.improved;
    case Lb:
      return Ka.experimental;
    case Nb:
    case Ib:
    case kb:
      return Ka.trophy;
    default:
      return Ka.none;
  }
}
function GT(e, t, a) {
  const s =
    /(?:%\(|{)(\w*?)(?:_?[Oo]pen|_?Start)(?:\)s|})([\s\S]*?)(?:%\(|{)\w*?(?:_?[Cc]lose|_?End)(?:\)s|})/g;
  let n = s.exec(e),
    r = e,
    i = 0;
  const o = {};
  for (; n;) {
    const l = n[0],
      c = n[1] ?? "",
      d = n[2] ?? "",
      u = "binding" + i++;
    ((r = r.replace(l, `{${u}}`)),
      (o[u] = (0, ir.jsx)(Oe, {
        style: { color: t[c], alignItems: "flex-start" },
        upgradeLegacy: !0,
        text: d,
        params: a,
      })),
      (n = s.exec(e)));
  }
  return [r, o];
}
var UT = "Price_c00fc2b8",
  KT = "Price_icon_10cf08bf",
  XT = "Price_icon__reverse_74b70497",
  YT = "Price_value_7bb80c7b";
function JT({
  price: e,
  previousPrice: t,
  withZeroValue: a,
  ignoreDiscount: s,
  valueFirst: n,
  priceSeparator: r,
}) {
  const i = sa({ value: Qe.extraSmall }, { small: { value: Qe.small } });
  return (0, ir.jsx)("div", {
    className: UT,
    children: e.map(
      ({ value: e, currency: o, enough: l }, c) =>
        (a || e > 0) &&
        (0, ir.jsxs)(
          wn.Fragment,
          {
            children: [
              c > 0 && r,
              (0, ir.jsx)(Vt, {
                size: i.value,
                enabled: !s && t.length > 0,
                type: y.currency,
                children: (0, ir.jsx)(ks, {
                  type: o,
                  reverse: n,
                  enough: l,
                  classNames: { icon: qt(KT, n && XT), base: YT },
                  children: e,
                }),
              }),
            ],
          },
          c,
        ),
    ),
  });
}
var QT = "Storage_icon_f8835a96",
  eD = "Storage_icon__reverse_aada9c9e",
  tD = "Storage_value_edb11ec6";
function aD({ itemsInStorage: e, valueFirst: t }) {
  return (0, ir.jsx)(ks, {
    type: A.depot,
    reverse: t,
    size: Qe.small,
    enough: Boolean(e),
    classNames: { base: tD, icon: qt(QT, t && eD) },
    children: e,
  });
}
var sD = {
  "media-wrapper": "Options_media-wrapper_6818b5da",
  root: "Options_root_6818b5da",
  base: "Options_945d8a9e",
  base__hidden: "Options_base__hidden_1ab7a478",
  "options-hide": "Options_options-hide_6818b5da",
  base__shown: "Options_base__shown_620b2679",
  "options-show": "Options_options-show_6818b5da",
};
function nD({
  price: e,
  mounted: t,
  possibleZeroCount: a,
  show: s,
  itemsInStorage: n,
  className: r,
}) {
  const i = n || a,
    o = Nt("loadout.installed_on_vehicle", "loadout.installed_on_vehicle_upscale");
  return (0, ir.jsx)("div", {
    className: qt(sD.base, sD["base__" + (s ? "shown" : "hidden")], r),
    children: t
      ? (0, ir.jsx)(mt, { path: o, width: 24, height: 24 })
      : i
        ? (0, ir.jsx)(aD, { itemsInStorage: n })
        : e && (0, ir.jsx)(JT, { ...e, valueFirst: !0 }),
  });
}
var rD = "LoadoutItem_49fa5e5c",
  iD = "LoadoutItem_base__hoverless_a07e4977",
  oD = "LoadoutItem_content_b29d68c8",
  lD = "LoadoutItem_base__disabled_404624aa",
  cD = "LoadoutItem_image_2b6b3694",
  dD = "LoadoutItem_nameWrapper_ac53f36d",
  uD = "LoadoutItem_name_f6b620d8",
  mD = "LoadoutItem_specializations_8e86b08",
  pD = "LoadoutItem_options_fe0297a6",
  _D = "LoadoutItem_actions_bfa3b2fd",
  hD = "LoadoutItem_text_b7eb40cc",
  gD = "LoadoutItem_text__short_192105ec",
  fD = [Wv, zv, Fv, $v],
  vD = ls("ConsumablesItem", rD),
  bD = { colorTag: "#64ba21", whiteSpanish: "rgba(var(--color-general-primary-rgb), 0.9)" },
  xD = function ({ intCD: e, selected: t, item: a, controls: s }) {
    const {
        name: n,
        imageName: r,
        overlayType: i,
        description: o,
        builtIn: l,
        buyMoreDisabled: c,
        installedSlotId: d,
        disabled: u,
        mounted: m,
        itemsInStorage: p,
        mountedInOtherSetup: _,
        price: h,
      } = a,
      g = d > -1,
      f = (0, wn.useMemo)(() => {
        const e = new Set();
        return u || !g
          ? e
          : (t || e.add(Wv), l || (e.add(qv), (p > 0 || m) && !_ ? e.add(Fv) : e.add(zv)), e);
      }, [u, g, t, l, p, m, _]),
      v = (0, wn.useCallback)(
        (t) => {
          s.actionSlot({ actionType: t, intCD: e, currentSlotId: d });
        },
        [s, e, d],
      );
    const [b, x] = GT(o, bD);
    return (0, ir.jsx)(vD, {
      className: qt(u && lD, (("builtInEquipment" === i && t) || u) && iD),
      onClick: function () {
        ("builtInEquipment" === i && t) || u || v(fD.find((e) => f.has(e)) || "select");
      },
      children: (0, ir.jsxs)("div", {
        className: oD,
        children: [
          (0, ir.jsx)("div", {
            className: cD,
            children: (0, ir.jsx)(ae, { name: r, overlayType: ZT(i), size: ae.sizes.s180x135 }),
          }),
          (0, ir.jsx)("div", {
            className: dD,
            children: (0, ir.jsx)("div", { className: uD, children: n }),
          }),
          (0, ir.jsx)(re, {
            className: qt(hD, f.size > 0 && gD),
            text: b,
            upgradeLegacy: !0,
            params: x,
          }),
          (0, ir.jsx)(nD, {
            show: 0 === f.size,
            itemsInStorage: p,
            mounted: m || _,
            price: h,
            className: pD,
          }),
          (0, ir.jsx)(qT, {
            className: _D,
            onActionClick: v,
            buyMoreDisabled: c,
            availableActions: Array.from(f),
          }),
        ],
      }),
    });
  },
  yD = $s((e) => {
    const { model: t, controls: a } = ab(),
      s = t.computes.consumableById(e.intCD);
    if (s) return (0, ir.jsx)(xD, { ...e, item: s, controls: a });
  }),
  CD = Bt.resolve("images");
function jD({
  modernized: e,
  level: t,
  onActionClick: a,
  freeToDemount: s,
  mouseOverCard: n,
  installed: r,
  destroyTooltipBodyPath: i,
  availableActions: o,
  className: l,
}) {
  const c = (n || r) && o.includes("upgrade"),
    d = o.length && ("upgrade" !== o[0] || c);
  return (0, ir.jsxs)("div", {
    className: qt(FT.base, FT["base__" + (d ? "shown" : "hidden")], l),
    children: [
      o.includes("cancel") &&
        (0, ir.jsx)(zT, { actionType: "cancel", onClick: a, className: FT.actionItem }),
      o.includes("undo") &&
        (0, ir.jsx)(zT, { actionType: "undo", onClick: a, className: FT.actionItem }),
      c &&
        (0, ir.jsx)(zT, {
          actionType: "upgrade",
          level: t,
          onClick: a,
          className: FT.actionItem,
          modernized: e,
        }),
      o.includes("demount") &&
        (0, ir.jsx)(zT, {
          actionType: "demount",
          onClick: a,
          className: FT.actionItem,
          freeToDemount: s,
        }),
      o.includes("demount_from_setup") &&
        (0, ir.jsx)(zT, {
          actionType: "demount_from_setup",
          onClick: a,
          className: FT.actionItem,
          freeToDemount: s,
          imageSource: CD.readOrEmpty("loadout.actions.demount"),
        }),
      o.includes("demount_from_setups") &&
        (0, ir.jsx)(zT, {
          actionType: "demount_from_setups",
          onClick: a,
          className: FT.actionItem,
        }),
      (e || !s) &&
        o.includes("destroy") &&
        (0, ir.jsx)(zT, {
          actionType: "destroy",
          onClick: a,
          className: FT.actionItem,
          modernized: e,
          tooltipBodyPath: i,
        }),
    ],
  });
}
var wD = Bt.resolve("strings"),
  ND = { calcValue: 0, isPositive: !0, valueKey: "default" };
function ID({ values: e, localeName: t }) {
  const a = Wa(e, ({ valueKey: e }) => e === t).pop();
  if (!a) return ND;
  const { value: s, valueType: n, valueKey: r } = a,
    i = "mul" === n ? 100 * (s - 1) : s;
  return { calcValue: i, isPositive: i > 0, valueKey: r };
}
function kD(e) {
  const { calcValue: t, isPositive: a, valueKey: s } = ID(e),
    n = a ? "+" : "",
    r = os(t, 1),
    i = wD.readOrEmpty("tank_setup.kpi.bonus.valueTypes.default"),
    o = wD.readOr(`tank_setup.kpi.bonus.valueTypes.${s}`, () => i);
  return `${n}${o !== i ? `${r} ${o}` : `${r}${o}`}`;
}
function SD(e, t = !1) {
  return t || ID(e).isPositive
    ? wD.readOrEmpty(`tank_setup.kpi.bonus.positive.${e.localeName}`)
    : wD.readOrEmpty(`tank_setup.kpi.bonus.negative.${e.localeName}`);
}
var PD = "Bonuses_2e425c2b",
  ED = "Bonuses_bonus_1137ce2e",
  MD = "Bonuses_effect_9904936e",
  LD = "Bonuses_text_3e69479c",
  AD = "Bonuses_unit_dd3c8074",
  TD = "Bonuses_base__special_ca1cd57b",
  DD = "Bonuses_icon_bf2ddda6",
  BD = Bt.resolve("strings");
function OD({ effect: e, special: t, bonuses: a }) {
  const s = sa({ value: e ? 2 : 3 }, { large: { value: e ? 3 : 4 } });
  return (0, ir.jsxs)("div", {
    className: qt(PD, t && TD),
    children: [
      e &&
        (0, ir.jsxs)("div", {
          className: ED,
          children: [
            (0, ir.jsxs)("span", {
              className: MD,
              children: [
                (0, ir.jsx)("span", { className: DD }),
                BD.readOrEmpty("tank_setup.effects.name"),
              ],
            }),
            (0, ir.jsx)(pa, { text: e, className: LD }),
          ],
        }),
      ws(
        a.items,
        (e, t) =>
          t < s.value &&
          (0, ir.jsxs)(
            "div",
            {
              className: ED,
              children: [
                (0, ir.jsx)("span", { className: AD, children: kD(e) }),
                (0, ir.jsx)(pa, { text: SD(e), className: LD }),
              ],
            },
            t,
          ),
      ),
    ],
  });
}
var VD = "Specializations_c4673376",
  RD = "Specializations_item_64ba5e4a",
  HD = "Specializations_specializationType_b4c7a75d",
  $D = "Specializations_inactiveIcon_45a44cf7",
  zD = ls("Specializations");
function FD({ specializations: e, className: t }) {
  return (0, ir.jsx)(zD, {
    className: qt(VD, t),
    children: ws(e, ({ name: e, correct: t }, a) =>
      (0, ir.jsx)(
        "div",
        {
          className: RD,
          children: (0, ir.jsx)(yx, {
            specialization: e,
            active: t,
            classNames: { base: HD, inactiveIcon: t ? void 0 : $D },
          }),
        },
        `${e}${a}`,
      ),
    ),
  });
}
function WD(e) {
  switch (e) {
    case "equipmentTrophyBasic":
      return 1;
    case "equipmentTrophyUpgraded":
      return 2;
    default:
      return 0;
  }
}
var qD = ls("EquipmentsItem", rD),
  ZD = function ({ intCD: e, selected: t, item: a, controls: s }) {
    const {
        activeSpecsMask: n,
        name: r,
        imageName: i,
        specializations: l,
        level: c,
        effect: d,
        bonuses: u,
        trophy: m,
        overlayType: p,
        modernized: _,
        installedSlotId: h,
        disabled: g,
        mounted: f,
        mountedMoreThanOne: v,
        itemsInStorage: b,
        mountedInOtherSetup: x,
        upgradable: y,
        freeToDemount: C,
        lockReason: j,
        destroyTooltipBodyPath: w,
        price: N,
      } = a,
      I = h > -1,
      k = o(),
      S = g && "similar_device_already_installed" === j,
      { availableActions: P } = (0, wn.useMemo)(() => {
        const e = new Set();
        var a;
        return (
          I &&
            !g &&
            (t || e.add(Wv),
            f
              ? (((a = v), a ? ["demount_from_setup", "demount_from_setups"] : ["demount"]).forEach(
                  (t) => {
                    e.add(t);
                  },
                ),
                e.add("destroy"))
              : e.add(((e, t, a) => ((e > 0 || t) && !a ? Fv : zv))(b, f, x))),
          y && !g && e.add("upgrade"),
          { availableActions: e }
        );
      }, [I, g, y, t, f, v, b, x]),
      E = (0, wn.useCallback)(
        (t) => {
          s.actionSlot({ actionType: t, intCD: e, currentSlotId: h });
        },
        [s, e, h],
      ),
      M = (0, wn.useCallback)(() => {
        if (g) return;
        const e = P.values().next().value;
        E(void 0 !== e && "upgrade" !== e ? e : $v);
      }, [P, E, g]),
      L = P.values().next().value;
    return (0, ir.jsx)(qD, {
      className: qt(g && lD, g && iD),
      onClick: M,
      children: (0, ir.jsxs)("div", {
        className: oD,
        children: [
          (0, ir.jsx)("div", {
            className: cD,
            children: (0, ir.jsx)(ae, {
              name: i,
              overlayType: ZT(p),
              size: ae.sizes.s180x135,
              level: m ? WD(p) : c,
            }),
          }),
          (0, ir.jsx)("div", {
            className: dD,
            children: (0, ir.jsx)("div", { className: uD, children: r }),
          }),
          u && (0, ir.jsx)(OD, { effect: d ?? void 0, bonuses: u, special: n > 0 }),
          (0, ir.jsx)(nD, {
            mounted: f || x,
            itemsInStorage: b,
            price: N,
            possibleZeroCount: m || _ || 0 === N.price.length,
            className: pD,
            show: 0 === P.size || ("upgrade" === L && !k.hover && !k.selected && !I),
          }),
          (0, ir.jsx)(jD, {
            className: _D,
            modernized: _,
            level: c,
            onActionClick: E,
            availableActions: Array.from(P),
            freeToDemount: C,
            installed: I,
            mouseOverCard: k.hover || k.selected,
            destroyTooltipBodyPath: w,
          }),
          !S && (0, ir.jsx)(FD, { specializations: l.specializations, className: mD }),
        ],
      }),
    });
  },
  GD = $s((e) => {
    const { model: t, controls: a } = lb(),
      s = t.computes.equipmentsItemByIntCD(e.intCD, e.type);
    if (s) return (0, ir.jsx)(ZD, { ...e, item: s, controls: a });
    console.error("Unable to render equipment item", e.intCD, e.type);
  }),
  UD = ls("InstructionsItem", rD),
  KD = { Equipment: "equipmentInstructions", Crew: "crewInstructions" },
  XD = { colorTag: "#64ba21", whiteSpanish: "rgba(var(--color-general-primary-rgb), 0.9)" },
  YD = function ({ intCD: e, item: t, controls: a }) {
    const {
        name: s,
        imageName: n,
        overlayType: r,
        description: i,
        buyMoreVisible: o,
        buyMoreDisabled: l,
        installedSlotId: c,
        disabled: d,
        mounted: u,
        itemsInStorage: m,
        mountedInOtherSetup: p,
        price: _,
      } = t,
      h = c > -1,
      g = (0, wn.useMemo)(() => {
        const e = new Set();
        return (d || !h || (o && e.add(qv), (m > 0 || u) && !p ? e.add(Fv) : e.add(zv)), e);
      }, [d, h, o, m, u, p]),
      f = (0, wn.useCallback)(
        (t) => {
          a.actionSlot({ actionType: t, intCD: e, currentSlotId: c });
        },
        [a, e, c],
      ),
      v = (0, wn.useCallback)(() => {
        d || (g.has("undo") ? f(zv) : g.has("cancel") ? f(Fv) : f($v));
      }, [g, f, d]),
      [b, x] = GT(i, XD);
    return (0, ir.jsx)(UD, {
      className: qt(d && lD, d && iD),
      onClick: v,
      children: (0, ir.jsxs)("div", {
        className: oD,
        children: [
          (0, ir.jsx)("div", {
            className: cD,
            children: (0, ir.jsx)(ae, { name: n, overlayType: ZT(r), size: ae.sizes.s180x135 }),
          }),
          (0, ir.jsx)("div", {
            className: dD,
            children: (0, ir.jsx)("div", { className: uD, children: s }),
          }),
          (0, ir.jsx)(re, {
            className: qt(hD, g.size > 0 && gD),
            text: b,
            upgradeLegacy: !0,
            params: x,
          }),
          (0, ir.jsx)(nD, {
            show: 0 === g.size,
            itemsInStorage: m,
            possibleZeroCount: 0 === _.price.length,
            mounted: u || p,
            price: _,
            className: pD,
          }),
          (0, ir.jsx)(qT, {
            className: _D,
            onActionClick: f,
            buyMoreDisabled: l,
            availableActions: Array.from(g),
          }),
        ],
      }),
    });
  },
  JD = $s((e) => {
    const { model: t, controls: a } = ub(),
      s = e.type && t.computes.instructionByIntCD(e.intCD, e.type);
    if (s) return (0, ir.jsx)(YD, { ...e, item: s, controls: a });
  });
var QD = {
    "media-wrapper": "AmmunitionCard_media-wrapper_32904bc2",
    root: "AmmunitionCard_root_32904bc2",
    card: "AmmunitionCard_card_2bd54c54",
  },
  eB = Bt.resolve("aliases");
var tB = $s(function ({ card: e, type: t, currentTab: a, className: s }) {
    const { model: n } = Pv(),
      {
        mounted: r,
        disabled: i,
        installedSlotId: o,
        intCD: l,
        lockReason: c,
        locked: d,
        mountedMoreThanOne: u,
        itemInstalledSetupIdx: m,
        itemInstalledSetupSlotIdx: p,
      } = e,
      _ = n.selectedSlot.get(),
      h = d ? S.alert : -1 !== o ? S.done : void 0,
      g = -1 !== o && _ === o,
      f = !r && -1 !== o && _ !== o,
      v = Je(
        t === Xf ? "battleBoosterBlock" : "hangarCardModule",
        (0, wn.useMemo)(() => [l, _], [l, _]),
        (0, wn.useMemo)(() => ({ resId: eB.read((e) => e.hangar.shared.Loadout("resId")) }), []),
      ),
      b = Ge({
        resId: eB.read((e) => e.hangar.shared.Loadout("resId")),
        args: (0, wn.useMemo)(
          () => ({ intCD: l, slotId: _, slotType: Jf, tooltipId: "hangarCardModule" }),
          [l, _],
        ),
      }),
      x = (0, wn.useMemo)(
        () =>
          (function (e, t, a, s, n, r, i, o) {
            const { id: l, ...c } = (() => {
              switch (e) {
                case Jf:
                  return {
                    id: -1 === t ? "tankSetupConsumableItem" : "tankSetupConsumableSlot",
                    slotType: Zf,
                    emitterUID: window.subViews.get(
                      eB.read((e) => e.hangar.shared.Consumables("resId")),
                    ).uid,
                  };
                case Xf:
                  return {
                    id: -1 === t ? "tankSetupBattleBoosterItem" : "tankSetupBattleBoosterSlot",
                    slotType: Gf,
                    emitterUID: window.subViews.get(
                      eB.read((e) => e.hangar.shared.Instructions("resId")),
                    ).uid,
                  };
                default:
                  return {
                    id: -1 === t ? "tankSetupOptionalDeviceItem" : "tankSetupOptionalDeviceSlotWW",
                    slotType: Wf,
                    emitterUID: window.subViews.get(
                      eB.read((e) => e.hangar.shared.Equipments("resId")),
                    ).uid,
                  };
              }
            })();
            return {
              id: l,
              args: {
                ...c,
                isDisabled: a,
                fieldType: 0,
                intCD: s,
                installedSlotId: t,
                itemInstalledSetupSlotIdx: n,
                itemInstalledSetupIdx: r,
                isMounted: i,
                isMountedMoreThanOne: o,
              },
            };
          })(t, o, i, l, p, m, r, u),
        [t, o, i, l, p, m, r, u],
      ),
      y = t === Jf ? b : v,
      C = ua(x.id, x.args),
      j = (function ({ intCD: e, selected: t, ammunitionType: a, currentTab: s = "" }) {
        switch (a) {
          case Kf: {
            const a = xs(Qf, s);
            return a ? (0, ir.jsx)(GD, { intCD: e, selected: t, type: a }) : null;
          }
          case Jf:
            return (0, ir.jsx)(yD, { intCD: e, selected: t });
          case Xf: {
            const t = xs(KD, s);
            return t ? (0, ir.jsx)(JD, { intCD: e, type: t }) : null;
          }
          default:
            return null;
        }
      })({ intCD: l, selected: g, ammunitionType: t, currentTab: a });
    if (j)
      return (0, ir.jsx)("div", {
        ...y,
        className: s,
        children: (0, ir.jsx)(we, {
          ...C,
          className: QD.card,
          classNames: { status: { icon: QD.statusIcon } },
          status: h,
          statusReason: t !== Jf ? c : void 0,
          active: f,
          selected: g,
          disabled: i,
          "data-test-id": l,
          children: j,
        }),
      });
  }),
  aB = {
    "media-wrapper": "Content_media-wrapper_da09528a",
    root: "Content_root_da09528a",
    scrollContainer: "Content_scrollContainer_c90e13ef",
    scrollWrapper: "Content_scrollWrapper_249a7ad2",
    scrollContainer__top: "Content_scrollContainer__top_da09528a",
    scrollContainer__bottom: "Content_scrollContainer__bottom_da09528a",
    scrollContainer__both: "Content_scrollContainer__both_da09528a",
    scrollContent: "Content_scrollContent_725888f1",
    container: "Content_container_41594150",
    card: "Content_card_70d8499",
    statusIcon: "Content_statusIcon_de80483f",
    verticalBar: "Content_verticalBar_17a90908",
  };
function sB({ cards: e, currentTab: t, type: a }) {
  const s = ya();
  return (
    (0, wn.useEffect)(() => _(s.recalculate), [e?.length, s.recalculate]),
    (0, ir.jsx)(ir.Fragment, {
      children: e.map((e) =>
        (0, ir.jsx)(tB, { className: aB.card, card: e, type: a, currentTab: t }, e.intCD),
      ),
    })
  );
}
var nB = t(Hs()),
  rB = {
    "media-wrapper": "Introduction_media-wrapper_bc1537e2",
    root: "Introduction_root_bc1537e2",
    base: "Introduction_7257ae29",
    description: "Introduction_description_7c2607f0",
    title: "Introduction_title_7e63aa60",
    message: "Introduction_message_845b2bb5",
    currency: "Introduction_currency_1092ef06",
    icon: "Introduction_icon_740fcef0",
    "icon__currency-modernized": "Introduction_icon__currency-modernized_1dfb6dcf",
  },
  iB = { [ST]: "trophy", [ET]: "modernized" };
function oB({ introductionType: e }) {
  const t = iB[e],
    a = Bt.resolve("strings");
  return (0, ir.jsx)(yt, {
    split: !0,
    upgradeLegacy: !0,
    params: {
      currencyName:
        e !== ST
          ? (0, ir.jsx)("span", {
              className: rB.currency,
              children: a.readOrEmpty(`tank_setup.introduction.currency.${t}`),
            })
          : "",
      currencyIcon: (0, ir.jsx)("span", {
        className: (0, nB.default)(rB.icon, rB[`icon__currency-${t}`]),
      }),
    },
    path: `tank_setup.introduction.message.${t}`,
    className: rB.message,
  });
}
var lB = { [ST]: "trophy", [ET]: "modernized" },
  cB = { [ST]: "modules.trophyOverlay", [ET]: "modules.modernizedOverlay" };
function dB({ introductionType: e }) {
  const t = Bt.resolve("strings").readOrEmpty(
      `tank_setup.introduction.title.withoutEquipments.${lB[e]}`,
    ),
    a = cB[e];
  return (0, ir.jsxs)("div", {
    className: rB.base,
    children: [
      (0, ir.jsx)(mt, {
        path: a,
        width: 350,
        height: 250,
        adaptive: { large: { width: 600, height: 450, path: `${a}Big` } },
      }),
      (0, ir.jsxs)("div", {
        className: rB.description,
        children: [
          (0, ir.jsx)("div", { className: rB.title, children: t }),
          (0, ir.jsx)(oB, { introductionType: e }),
        ],
      }),
    ],
  });
}
var uB = "top",
  mB = "bottom",
  pB = "both",
  _B = "none";
var hB = $s(function ({ currentTab: e, type: t, className: a }) {
  const [s, n] = wn.useState(_B),
    { api: r } = jt();
  wn.useLayoutEffect(() => {
    const e = () => {
      var e, t, a;
      n(
        ((e = r.getContainerSize() ?? 0),
        (t = r.getWrapperSize() ?? 0),
        (a = r.animationScroll.scrollPosition.get()),
        e <= t ? _B : a <= 10 ? mB : t + a >= e - 10 ? uB : pB),
      );
    };
    return (
      r.events.on("change", e),
      r.events.on("recalculateContent", e),
      r.events.on("resizeHandled", e),
      () => {
        (r.events.off("resizeHandled", e),
          r.events.off("change", e),
          r.events.off("recalculateContent", e));
      }
    );
  }, [r]);
  const i = Ha(e),
    o = Ha(t),
    l = Pt(() => {
      ((o && t !== o) || (t === Kf && i && e !== i)) && r.applyScroll(0, { immediate: !0 });
    });
  wn.useEffect(() => {
    l();
  }, [l, t, e]);
  const c = (function (e, t) {
    const { model: a } = ab(),
      { model: s } = ub(),
      { model: n } = lb();
    switch (e) {
      case Jf:
        return a.computes
          .consumables()
          .sort((e, t) => (AT[e.itemName] ?? 1 / 0) - (AT[t.itemName] ?? 1 / 0));
      case Xf:
        switch (t) {
          case MT:
            return s.equipmentInstructionsArray.get();
          case LT:
            return s.crewInstructionsArray.get();
        }
        break;
      case Kf:
        switch (t) {
          case kT:
            return n.computes.filteredStandardEquipments();
          case ST:
            return n.bountyEquipments.get();
          case PT:
            return n.improvedEquipments.get();
          case ET:
            return n.experimentalEquipments.get();
        }
    }
    return [];
  })(t, e);
  return (0, ir.jsxs)("div", {
    className: qt(aB.scrollContainer, aB[`scrollContainer__${s}`], a),
    children: [
      (0, ir.jsx)(Ya, {
        classNames: { wrapper: aB.scrollWrapper, content: aB.scrollContent },
        children:
          c && 0 !== c.length
            ? (0, ir.jsx)(C, {
                className: aB.container,
                threshold: `${t}-${e}`,
                children: (0, ir.jsx)(sB, { cards: c, currentTab: e, type: t }),
              })
            : t !== Kf || (e !== ET && e !== ST)
              ? void 0
              : (0, ir.jsx)(dB, { introductionType: e }),
      }),
      (0, ir.jsx)(_t, { classNames: { base: aB.verticalBar } }),
    ],
  });
});
function gB(e) {
  return (0, ir.jsx)(ie, { children: (0, ir.jsx)(hB, { ...e }) });
}
var fB = "SpecializationFilter_48673c87",
  vB = "SpecializationFilter_content_f790a5c2",
  bB = Bt.resolve("strings"),
  xB = {
    [ev.Firepower]: "loadout:ammunition_setup:specialization-filter:firepower",
    [ev.Survivability]: "loadout:ammunition_setup:specialization-filter:survivability",
    [ev.Stealth]: "loadout:ammunition_setup:specialization-filter:stealth",
    [ev.Mobility]: "loadout:ammunition_setup:specialization-filter:mobility",
  },
  yB = $s(function ({ specialization: e, className: t }) {
    const a = kt(),
      { model: s, controls: n } = lb(),
      r = s.standardEquipmentsFilters.get().has(e),
      i = Ha(r),
      o = Cs({
        header: bB.readOrEmpty(`tank_setup.categories.${e}`),
        body: bB.readOrEmpty(`tank_setup.categories.body.${e}`),
      }),
      l = rs(() => n.updateFilters(e), [n, e], 400);
    return (
      (0, wn.useEffect)(() => {
        (r && !1 === i && a.play("on", { target: xB[e] }),
          r ||
            !0 !== i ||
            a.play("off", { target: "loadout:ammunition_setup:specialization-filter" }));
      }, [r, i, a, e]),
      (0, ir.jsx)(Xt, {
        ...o,
        className: qt(fB, t),
        classNames: { content: vB },
        fullSizeContent: !0,
        theme: Va.primary,
        size: cs.extraSmall,
        activated: r,
        onClick: l,
        children: (0, ir.jsx)(yx, { specialization: e, active: r }),
      })
    );
  }),
  CB = Bt.resolve("aliases"),
  jB = Bt.resolve("views"),
  wB = Bt.resolve("intl"),
  NB = "simple",
  IB = "trophy",
  kB = "deluxe",
  SB = "modernized",
  PB = { [kT]: NB, [ST]: IB, [PT]: kB, [ET]: SB };
function EB({ id: e, label: t, className: a }) {
  const s = PB[e],
    n = L(
      (0, wn.useMemo)(
        () => ({
          contentId: jB.read((e) => e.lobby.tanksetup.tooltips.SetupTabTooltipView("resId")),
          resId: CB.read((e) => e.hangar.shared.Equipments("resId")),
          disabled: !s,
          args: { name: s },
        }),
        [s],
      ),
    );
  return (0, ir.jsx)(be.Tab, {
    ...(s && n),
    tabId: e,
    className: a,
    children: (0, ir.jsx)(pa, { text: wB.toUpperCase(t) }),
  });
}
var MB = "TabsNavigation_tabsNavigation_f7e0f60f",
  LB = "TabsNavigation_tabsSwitcher_d52f26be",
  AB = "TabsNavigation_tab_48ab20da",
  TB = "TabsNavigation_tab__active_676bc101",
  DB = ({
    tabsList: e,
    activeTab: t,
    theme: a,
    size: s,
    onChangeActiveTab: n,
    className: r,
    ...i
  }) =>
    (0, ir.jsx)("div", {
      className: qt(MB, r),
      children: (0, ir.jsx)(be, {
        ...i,
        active: t,
        theme: a,
        size: s,
        onActiveChange: (e) => n(String(e)),
        children: (0, ir.jsx)(be.Switcher, {
          className: LB,
          children: e.map(({ id: e, label: a }) =>
            (0, ir.jsx)(EB, { id: e, label: a, className: qt(AB, t === a && TB) }, e),
          ),
        }),
      }),
    }),
  BB = {
    "media-wrapper": "WorkbenchPanel_media-wrapper_7651396d",
    root: "WorkbenchPanel_root_7651396d",
    workbenchPanel: "WorkbenchPanel_workbenchPanel_f8c32bc5",
    currency: "WorkbenchPanel_currency_7d4b8be",
    button: "WorkbenchPanel_button_853070e2",
    buttonContent: "WorkbenchPanel_buttonContent_24857913",
  },
  OB = Bt.resolve("strings"),
  VB = $s(({ className: e }) => {
    const { model: t, controls: a } = lb(),
      s = Je("equipCoinInfo"),
      r = Cs({
        body: t.hasExperimentalEquipmentToDisassemble.get()
          ? OB.readOrEmpty(
              "tank_setup.tooltips.experimentalEquipCoinBlock.actions.button.notDisabled.text",
            )
          : OB.readOrEmpty(
              "tank_setup.tooltips.experimentalEquipCoinBlock.actions.button.disabled.text",
            ),
      });
    return (0, ir.jsxs)("div", {
      className: qt(BB.workbenchPanel, e),
      children: [
        (0, ir.jsx)(ks, {
          ...s,
          reverse: !0,
          type: A.equipCoin,
          classNames: { base: BB.currency, icon: BB.currencyIcon },
          children: t.equipCoinCount.get(),
        }),
        (0, ir.jsx)("div", {
          ...r,
          children: (0, ir.jsx)(n, {
            className: BB.button,
            classNames: { content: BB.buttonContent },
            disabled: !t.hasExperimentalEquipmentToDisassemble.get(),
            theme: n.themes.secondary,
            size: n.sizes.small,
            onClick: t.hasExperimentalEquipmentToDisassemble.get() ? a.getMoreCurrency : void 0,
            children: OB.readOrEmpty("tank_setup.experimentalEquipCoinBlock.name"),
          }),
        }),
      ],
    });
  }),
  RB = "AmmunitionSetup_14321dac",
  HB = "AmmunitionSetup_ammunitionHeader_7df5ac92",
  $B = "AmmunitionSetup_dealPanel_64ad50ed",
  zB = "AmmunitionSetup_tabsNavigation_4504ff3c",
  FB = "AmmunitionSetup_tabsNavigation__hidden_a99bfa94",
  WB = "AmmunitionSetup_specializationFilters_35de8d81",
  qB = "AmmunitionSetup_specializationFilter_38bef0cf",
  ZB = {
    [Kf]: [
      { id: kT, labelKey: "tank_setup.tabs.simple" },
      { id: ST, labelKey: "tank_setup.tabs.trophy" },
      { id: PT, labelKey: "tank_setup.tabs.deluxe" },
      { id: ET, labelKey: "tank_setup.tabs.modernized" },
    ],
    [Xf]: [
      { id: MT, labelKey: "tank_setup.tabs.optDevice" },
      { id: LT, labelKey: "tank_setup.tabs.crew" },
    ],
  },
  GB = { [Kf]: kT, [Xf]: MT },
  UB = Bt.resolve("strings");
function KB(e) {
  switch (e) {
    case Pb:
      return MT;
    case Sb:
      return LT;
    case Eb:
      return PT;
    case Lb:
      return ET;
    case Nb:
    case Ib:
    case kb:
      return ST;
    default:
      return;
  }
}
var XB = Object.values(ev),
  YB = $s(function ({ type: e }) {
    const t = kt(),
      { model: a } = Pv(),
      { controls: s } = lb(),
      { groupIndex: n, item: i } = a.computes.selectedSlotGroupAndItem(),
      o = a.selectedSlot.get(),
      l = a.selectedSection.get(),
      c = (0, wn.useRef)(!1),
      d = (0, wn.useRef)(0),
      [u, m] = (0, wn.useState)(KB(i?.type) || GB[e]),
      p = Ha(o),
      _ = Ha(l),
      h = Ha(n),
      g = Ha(u),
      f = Ha(e);
    ((0, wn.useEffect)(() => {
      (_ !== l || (i && (p !== o || n !== h))) && m(KB(i?.type) || GB[e]);
    }, [p, _, h, i, o, l, n, e]),
      (0, wn.useEffect)(() => {
        s.clearFilters();
      }, [e, s]),
      (0, wn.useEffect)(() => {
        if ((u !== g && u && g) || (e !== f && e && f)) {
          if (c.current) return;
          ((c.current = !0),
            (d.current = window.setTimeout(() => (c.current = !1), 100)),
            t.play("switch", { target: "loadout:ammunition_setup" }));
        }
      }, [u, g, e, f, t]),
      r(() => clearTimeout(d.current)));
    const v = (0, wn.useMemo)(
        () =>
          (function (e) {
            return (
              ZB[e]?.map(({ id: e, labelKey: t }) => ({ id: e, label: UB.readOrEmpty(t) })) ?? []
            );
          })(e),
        [e],
      ),
      b = sa({ size: Ee.small }, { large: { size: Ee.medium }, extraLarge: { size: Ee.large } });
    return (0, ir.jsxs)("div", {
      className: RB,
      children: [
        e === Yf
          ? (0, ir.jsx)(IT, {})
          : (0, ir.jsxs)(ir.Fragment, {
              children: [
                (0, ir.jsxs)("div", {
                  className: HB,
                  children: [
                    (0, ir.jsx)(DB, {
                      tabsList: v,
                      activeTab: u ?? "",
                      onChangeActiveTab: (e) => m(e),
                      theme: T.primary,
                      size: b.size,
                      className: qt(zB, 0 === v.length && FB),
                    }),
                    (() => {
                      switch (u) {
                        case kT:
                          return (0, ir.jsx)("div", {
                            className: WB,
                            children: XB.map((e, t) =>
                              (0, ir.jsx)(yB, { specialization: e, className: qB }, t),
                            ),
                          });
                        case ET:
                          return (0, ir.jsx)(VB, {});
                      }
                    })(),
                  ],
                }),
                (0, ir.jsx)(gB, { currentTab: u, type: e }),
              ],
            }),
        (0, ir.jsx)(BL, { className: $B, type: e }),
      ],
    });
  });
function JB(e) {
  return { id: e.id, valueTemplate: e.valueTemplate, value: e.value, name: e.name, sign: e.sign };
}
function QB(e) {
  return { id: e.id, params: ws(e.params, JB) };
}
var [eO, tO] = ms("BattleAbilitiesSetupModel")(
    ({ observableModel: e }) => {
      const t = {
          ...e.primitives(["isTypeSelected", "vehicleType", "pointsAmount", "totalPurchasePrice"]),
          categoriesOrder: e.array("categoriesOrder"),
          slots: e.arrayClone("slots"),
          detailsData: e.transform(
            (e) =>
              (function (e) {
                return {
                  intCD: e.intCD,
                  name: e.name,
                  category: e.category,
                  description: e.description,
                  selectedLevel: e.selectedLevel,
                  isActivated: e.isActivated,
                  levelInfos: ws(e.levelInfos, QB),
                };
              })(e),
            "details",
          ),
          dealData: e.transform((e) => Xv(e), "dealPanel"),
          filterCategories: qa.array([]),
        },
        a = Pa.model(() => ws(t.categoriesOrder.get(), String)),
        s = Pa.primitive(() => {
          const e = We(t.slots.get(), wj),
            s = a(),
            n = t.filterCategories.slice(),
            r = e.filter((e) => 0 === n.length || n.includes(e.category)),
            i = r.reduce((e, t) => {
              const a = t.category;
              return ((n.length > 0 && !n.includes(a)) || (e[a] || (e[a] = []), e[a].push(t)), e);
            }, {});
          for (const t of s) {
            const e = i[t];
            e && e.sort((e, t) => e.cost - t.cost);
          }
          const o = [],
            l = r.length;
          for (; o.length < l;)
            for (const e of s) {
              const t = i[e]?.shift();
              t && o.push(t);
            }
          return o;
        }),
        n = Pa.model((e) => oa(s(), (t) => t.intCD === e)),
        r = Pa.primitive((e) => t.filterCategories.includes(e));
      return {
        ...t,
        computes: {
          sortedBattleAbilities: s,
          battleAbilityById: n,
          categoriesOrdered: a,
          isFilterCategorySelected: r,
        },
      };
    },
    ({ model: e, externalModel: t }) => ({
      actionSlot: t.createCallback((e) => ({ ...e }), "onSlotAction"),
      toggleApplyToType: t.createCallback(
        () => ({ value: !e.isTypeSelected.get() }),
        "onApplyToTypeChanged",
      ),
      levelChange: t.createCallback((e) => ({ level: e }), "onCurrentAbilityLevelChanged"),
      confirm: t.createCallbackNoArgs("dealPanel.onDealConfirmed"),
      cancel: t.createCallbackNoArgs("dealPanel.onDealCancelled"),
      toggleFilterCategory: Rt((t) => {
        const a = e.filterCategories.indexOf(t);
        -1 !== a ? e.filterCategories.splice(a, 1) : e.filterCategories.push(t);
      }),
    }),
  ),
  aO = "BattleAbilityItem_8c0b3819",
  sO = "BattleAbilityItem_category_9e366ce0",
  nO = "BattleAbilityItem_icon_9c888719",
  rO = "BattleAbilityItem_base__inactive_feccaa80",
  iO = "BattleAbilityItem_content_a4b5d509",
  oO = "BattleAbilityItem_name_7f8f0d9a",
  lO = "BattleAbilityItem_description_a22c728b",
  cO = "BattleAbilityItem_priceBlock_ed62fed2",
  dO = "BattleAbilityItem_price_9ac1931b",
  uO = "BattleAbilityItem_tokenIcon_10649342",
  mO = "BattleAbilityItem_mountedIcon_7dab3d7e",
  pO = $s(({ intCD: e, selected: t, inactive: a }) => {
    const { model: s, controls: n } = tO(),
      {
        name: r,
        imageName: i,
        description: o,
        category: l,
        targetSlotId: c,
        cost: d,
        mounted: u,
        disabled: m,
      } = s.computes.battleAbilityById(e),
      p = "R.images.frontline.gui.maps.icons.loadout",
      _ = t ? "_selected" : "",
      h = Se(200),
      g = (0, wn.useCallback)(
        (t) => {
          h.call(() => {
            n.actionSlot({ actionType: t, intCD: e, currentSlotId: c });
          });
        },
        [n, e, c, h],
      );
    return (0, ir.jsxs)("div", {
      className: qt(aO, a && rO),
      onClick: () => g($v),
      children: [
        (0, ir.jsx)("div", {
          style: { backgroundImage: `url(${p}.categories.c_52x52.${l + _})` },
          className: sO,
        }),
        (0, ir.jsxs)("div", {
          className: iO,
          children: [
            (0, ir.jsx)(ae, {
              className: nO,
              size: Y.s180x135,
              path: `${p}.battleAbilities.c_180x135.${i}`,
              name: r,
            }),
            (0, ir.jsx)("div", { className: oO, children: r }),
            (0, ir.jsx)(re, { className: lO, text: o, upgradeLegacy: !0, split: !0 }),
            m &&
              (0, ir.jsxs)("div", {
                className: cO,
                children: [
                  (0, ir.jsx)("div", { className: dO, children: d }),
                  (0, ir.jsx)("div", { className: uO }),
                ],
              }),
            u && (0, ir.jsx)("div", { className: mO }),
          ],
        }),
      ],
    });
  }),
  _O = "BattleAbilityCard_card_d58548ac",
  hO = "BattleAbilityCard_card__inactive_bbf99946",
  gO = Bt.resolve("aliases"),
  fO = Bt.resolve("views"),
  vO = $s(function ({ card: e, className: t }) {
    const { model: a } = Pv(),
      { model: s } = tO(),
      { cost: n, installedSlotId: r, intCD: i, disabled: o } = e,
      l = a.selectedSlot.get(),
      c = -1 !== r,
      d = c && l === r,
      u = c && l !== r,
      m = s.pointsAmount.get() < n && o;
    return (0, ir.jsx)("div", {
      ...L({
        resId: gO.read((e) => e.hangar.shared.Loadout("resId")),
        contentId: fO.read((e) => e.frontline.mono.lobby.tooltips.battle_ability_tooltip("resId")),
        args: (0, wn.useMemo)(() => ({ intCD: i, slotId: l, tooltipId: Cj }), [i, l]),
      }),
      className: t,
      children: (0, ir.jsx)(we, {
        className: qt(_O, m && hO),
        status: d || u ? S.done : void 0,
        active: u,
        selected: d,
        disabled: m,
        "data-test-id": i,
        children: (0, ir.jsx)(pO, { intCD: i, selected: d, inactive: m }),
      }),
    });
  }),
  bO = {
    "media-wrapper": "Content_media-wrapper_da09528a",
    root: "Content_root_da09528a",
    scrollContainer: "Content_scrollContainer_c90e13ef",
    scrollWrapper: "Content_scrollWrapper_249a7ad2",
    scrollContainer__top: "Content_scrollContainer__top_da09528a",
    scrollContainer__bottom: "Content_scrollContainer__bottom_da09528a",
    scrollContainer__both: "Content_scrollContainer__both_da09528a",
    scrollContent: "Content_scrollContent_725888f1",
    container: "Content_container_41594150",
    card: "Content_card_aba96b26",
    verticalBar: "Content_verticalBar_17a90908",
  },
  xO = "top",
  yO = "bottom",
  CO = "both",
  jO = "none";
var wO = $s(function () {
  const { model: e } = tO(),
    t = e.computes.sortedBattleAbilities(),
    [a, s] = wn.useState(jO),
    { api: n } = jt();
  return (
    wn.useLayoutEffect(() => {
      const e = () => {
        var e, t, a;
        s(
          ((e = n.getContainerSize() ?? 0),
          (t = n.getWrapperSize() ?? 0),
          (a = n.animationScroll.scrollPosition.get()),
          e <= t ? jO : a <= 10 ? yO : t + a >= e - 10 ? xO : CO),
        );
      };
      return (
        n.events.on("change", e),
        n.events.on("recalculateContent", e),
        n.events.on("resizeHandled", e),
        () => {
          (n.events.off("resizeHandled", e),
            n.events.off("change", e),
            n.events.off("recalculateContent", e));
        }
      );
    }, [n]),
    (0, ir.jsxs)("div", {
      className: qt(bO.scrollContainer, bO[`scrollContainer__${a}`]),
      children: [
        (0, ir.jsx)(Ya, {
          classNames: { wrapper: bO.scrollWrapper, content: bO.scrollContent },
          children: (0, ir.jsx)(C, {
            className: bO.container,
            children: t.map((e) => (0, ir.jsx)(vO, { className: bO.card, card: e }, e.intCD)),
          }),
        }),
        (0, ir.jsx)(_t, { classNames: { base: bO.verticalBar } }),
      ],
    })
  );
});
function NO() {
  return (0, ir.jsx)(ie, { children: (0, ir.jsx)(wO, {}) });
}
var IO = "DealPanel_leftBlock_e9fb0b4a",
  kO = "DealPanel_leftBlock__active_53e6aee9",
  SO = "DealPanel_checkbox_c6267a54",
  PO = "DealPanel_checkbox__active_edd6c82d",
  EO = "DealPanel_checkboxLabel_7df5996",
  MO = "DealPanel_buttonWrapper_e6c7f6fe",
  LO = "DealPanel_button_d186abe4",
  AO = "DealPanel_buttonContent_25d6c73c",
  TO = "DealPanel_vehicleIcon_3efdae6d",
  DO = "DealPanel_vehicleIcon__checked_36b0a221",
  BO = "DealPanel_points_aa7b5655",
  OO = "DealPanel_pointsAmountLabel_7a52448f",
  VO = "DealPanel_pointsAmountLabel__notEnough_cf06c872",
  RO = "DealPanel_pointsIcon_d6a0c845",
  HO = "DealPanel_glow_2b356996",
  $O = Bt.resolve("strings"),
  zO = $s(function ({ className: e }) {
    const t = sa({ value: gt.small }, { large: { value: gt.medium } }),
      { model: a, controls: s } = tO(),
      r = xt(a.vehicleType.get()),
      i = a.isTypeSelected.get(),
      o = a.totalPurchasePrice.get(),
      l = o > 0,
      c = o > a.pointsAmount.get(),
      d = l || a.dealData.get().canConfirm,
      u = Ha(d),
      m = kt(),
      p = Cs({ body: $O.readOrEmpty(`fl_tooltips.battleAbilities.checkbox.${r}`) }),
      _ = Cs({ body: $O.readOrEmpty("fl_tooltips.battleAbilities.button.notEnough") });
    return (
      (0, wn.useEffect)(() => {
        d !== u && m.play(u ? "collapse" : "expand", { target: "loadout:deal-panel" });
      }, [m, d, u]),
      (0, ir.jsxs)(_L, {
        className: e,
        children: [
          (0, ir.jsx)(Q, {
            ...p,
            className: qt(SO, d && PO),
            classNames: { label: EO },
            checked: i,
            size: t.value,
            onCheckedChange: s.toggleApplyToType,
            children: (0, ir.jsx)(yt, {
              path: "fl_battle_abilities_setup.dealPanel.applyToType",
              params: {
                icon: (0, ir.jsx)(mt, {
                  path: `vehicleTypes.c_24x24.${r}`,
                  className: qt(TO, i && DO),
                }),
                type: $O.readOrEmpty(`menu.classes.short.${r}`),
              },
            }),
          }),
          (0, ir.jsxs)(_L.Left, {
            className: qt(IO, d && kO),
            children: [
              l &&
                (0, ir.jsxs)("div", {
                  className: BO,
                  children: [
                    (0, ir.jsx)("div", { className: HO }),
                    (0, ir.jsx)("div", { className: qt(OO, c && VO), children: String(o) }),
                    (0, ir.jsx)("div", { className: RO }),
                  ],
                }),
              (0, ir.jsxs)(pL, {
                children: [
                  (0, ir.jsx)("div", {
                    ...(c && _),
                    className: MO,
                    children: (0, ir.jsx)(n, {
                      className: LO,
                      classNames: { content: AO },
                      disabled: c,
                      onClick: () => !c && s.confirm(),
                      theme: Oa.primary,
                      size: t.value,
                      children: $O.readOrEmpty("tank_setup.dealPanel.button.apply"),
                    }),
                  }),
                  (0, ir.jsx)("div", {
                    className: MO,
                    children: (0, ir.jsx)(n, {
                      className: LO,
                      classNames: { content: AO },
                      onClick: s.cancel,
                      theme: Oa.secondary,
                      size: t.value,
                      soundTarget: "loadout:deal-panel:cancel_button",
                      children: $O.readOrEmpty("tank_setup.dealPanel.button.cancel"),
                    }),
                  }),
                ],
              }),
            ],
          }),
        ],
      })
    );
  }),
  FO = "CategoryFilter_46392f33",
  WO = "CategoryFilter_toggle_e4db16bd",
  qO = "CategoryFilter_icon_1c04c3d6",
  ZO = Bt.resolve("strings"),
  GO = function ({ category: e, onClick: t, isActive: a }) {
    const s = Cs({
        header: ZO.readOrEmpty(`fl_tooltips.battleAbilityFilter.${e}.header`),
        body: ZO.readOrEmpty(`fl_tooltips.battleAbilityFilter.${e}.body`),
      }),
      n = a ? "_selected" : "";
    return (0, ir.jsx)("div", {
      className: FO,
      children: (0, ir.jsx)(Xt, {
        ...s,
        className: WO,
        fullSizeContent: !0,
        theme: Va.primary,
        size: cs.extraSmall,
        activated: a,
        onClick: () => t(e),
        children: (0, ir.jsx)("div", {
          className: qO,
          style: {
            backgroundImage: `url(R.images.frontline.gui.maps.icons.loadout.categories.c_52x52.${e + n})`,
          },
        }),
      }),
    });
  },
  UO = "Header_927dbff8",
  KO = "Header_points_190eee97",
  XO = "Header_pointsLabel_324a32ee",
  YO = "Header_pointsAmountLabel_7ece16da",
  JO = "Header_pointsIcon_e3e9c8ec",
  QO = "Header_glow_deb8ac55",
  eV = "Header_filters_c4dbdf68",
  tV = Bt.resolve("strings"),
  aV = $s(function () {
    const { model: e, controls: t } = tO(),
      a = Cs({
        header: tV.readOrEmpty("fl_tooltips.battleAbilities.points.header"),
        body: tV.readOrEmpty("fl_tooltips.battleAbilities.points.body"),
      });
    return (0, ir.jsxs)("div", {
      className: UO,
      children: [
        (0, ir.jsxs)("div", {
          ...a,
          className: KO,
          children: [
            (0, ir.jsx)("div", { className: QO }),
            (0, ir.jsx)(yt, {
              path: "fl_battle_abilities_setup.header.points",
              params: {
                value: (0, ir.jsx)("div", { className: YO, children: e.pointsAmount.get() }),
              },
              className: XO,
            }),
            (0, ir.jsx)("div", { className: JO }),
          ],
        }),
        (0, ir.jsx)("div", {
          className: eV,
          children: e.computes
            .categoriesOrdered()
            .map((a) =>
              (0, ir.jsx)(
                GO,
                {
                  category: a,
                  isActive: e.computes.isFilterCategorySelected(a),
                  onClick: t.toggleFilterCategory,
                },
                a,
              ),
            ),
        }),
      ],
    });
  }),
  sV = "BattleAbilitiesSetup_d7b0f5ac",
  nV = "BattleAbilitiesSetup_content_819f3d82",
  rV = "BattleAbilitiesSetup_dealPanel_55f12f67";
function iV() {
  return (0, ir.jsxs)("div", {
    className: sV,
    children: [
      (0, ir.jsxs)("div", { className: nV, children: [(0, ir.jsx)(aV, {}), (0, ir.jsx)(NO, {})] }),
      (0, ir.jsx)(zO, { className: rV }),
    ],
  });
}
var oV = {
    "media-wrapper": "LevelTab_media-wrapper_4aeb28e8",
    root: "LevelTab_root_4aeb28e8",
    base: "LevelTab_863d008c",
    base__active: "LevelTab_base__active_67fe2136",
    label: "LevelTab_label_6484b458",
    arrow: "LevelTab_arrow_dc16e675",
    arrow__active: "LevelTab_arrow__active_3c22cb28",
  },
  lV = "none",
  cV = "default",
  dV = "active",
  uV = Bt.resolve("sounds");
function mV({ isActive: e, index: t, arrowType: a, onClick: s, className: n }) {
  return (0, ir.jsxs)("div", {
    className: qt(oV.base, e && oV.base__active, n),
    onClick: () => {
      (uV.play("play"), s(t));
    },
    onMouseEnter: () => uV.play("highlight"),
    children: [
      (0, ir.jsx)("div", { className: oV.label, children: Le(t + 1) }),
      a !== lV && (0, ir.jsx)("div", { className: qt(oV.arrow, oV[`arrow__${a}`]) }),
    ],
  });
}
var pV = "SkillParam_337d5af9",
  _V = "SkillParam_labelsWrapper_daed8ee8",
  hV = "SkillParam_nameLabel_4bdd1a20",
  gV = "SkillParam_valueWrapper_11f2545e",
  fV = "SkillParam_diff_525eeefd",
  vV = "SkillParam_diffValueLabel_f10f7b4c",
  bV = "SkillParam_valueLabel_df9e7597",
  xV = "SkillParam_progress_77e4b0f9",
  yV = "SkillParam_progressValueLine_82f4b8bc",
  CV = "SkillParam_progressValue_bc9e0ecb",
  jV = "SkillParam_darkenLine_6f217dca",
  wV = "SkillParam_progressDelta_e5501f5d";
function NV({ currentParam: e, firstParam: t, lastParam: a }) {
  const s = Number(e.value),
    n = Number(t.value),
    r = Number(a.value),
    i = n < r,
    o = (() => {
      if (!isNaN(s) && !isNaN(n)) {
        const e = s - n;
        return 0 === e ? null : e;
      }
      return null;
    })(),
    l = { width: ((100 * n) / r).toString() + "%" },
    c = { width: ((100 * (s - n)) / r).toString() + "%" };
  return (0, ir.jsxs)("div", {
    className: pV,
    children: [
      (0, ir.jsxs)("div", {
        className: _V,
        children: [
          (0, ir.jsx)("div", { className: hV, children: t.name }),
          (0, ir.jsxs)("div", {
            className: gV,
            children: [
              o &&
                (0, ir.jsx)(yt, {
                  path: "fl_battle_abilities_setup.infoPanel.paramDiff",
                  params: (() => {
                    if (!o) return {};
                    const t = {
                      sign: o < 0 ? "-" : "+",
                      value: da.formatReal("woZeroDigits", Math.abs(o)),
                    };
                    return {
                      diff: (0, ir.jsx)(Oe, { text: e.valueTemplate, params: t, className: vV }),
                    };
                  })(),
                  className: fV,
                }),
              (0, ir.jsx)(Oe, {
                text: e.valueTemplate,
                params: (() => {
                  const e = !isNaN(n),
                    a = e && n < 0 ? "-" : "";
                  return {
                    sign: t.sign || a,
                    value: e ? da.formatNumber("gold", Math.abs(n)) : t.value,
                  };
                })(),
                className: bV,
              }),
            ],
          }),
        ],
      }),
      i &&
        (0, ir.jsxs)("div", {
          className: xV,
          children: [
            (0, ir.jsxs)("div", {
              className: CV,
              style: l,
              children: [
                (0, ir.jsx)("div", { className: yV }),
                (0, ir.jsx)("div", { className: jV }),
              ],
            }),
            (0, ir.jsx)("div", { className: wV, style: c }),
          ],
        }),
    ],
  });
}
var IV = "Levels_5c605e6b",
  kV = "Levels_tabsWrapper_3a62d1d",
  SV = "Levels_tabsBorder_50017379",
  PV = "Levels_tabsBorder__top_f8c8b953",
  EV = "Levels_tabsBorder__bottom_57e6b53",
  MV = "Levels_tabsLabel_de21aa65",
  LV = "Levels_tabs_4285b7dc",
  AV = "Levels_tab_d96685dc",
  TV = "Levels_caret_7b3e7929",
  DV = "Levels_params_e874639",
  BV = "Levels_infoIcon_121b814f",
  OV = Bt.resolve("views"),
  VV = Bt.resolve("strings"),
  RV = $s(function () {
    const { model: e, controls: t } = tO(),
      { selectedLevel: a, levelInfos: s } = e.detailsData.get(),
      n = s.length - 1,
      r = s[0]?.params,
      i = s[s.length - 1]?.params,
      o = s[a]?.params,
      l = { left: 60 * a + 12 + "rem" },
      c = L({
        contentId: OV.read((e) => e.frontline.mono.lobby.tooltips.level_reserves_tooltip("resId")),
      }),
      d = (0, wn.useCallback)((e) => t.levelChange(e), [t]);
    return (0, ir.jsxs)("div", {
      className: IV,
      children: [
        (0, ir.jsxs)("div", {
          className: kV,
          children: [
            (0, ir.jsx)("div", { className: qt(SV, PV) }),
            (0, ir.jsx)("div", { className: qt(SV, EV) }),
            (0, ir.jsx)("div", { ...c, className: BV }),
            (0, ir.jsx)("div", {
              className: MV,
              children: VV.readOrEmpty("fl_battle_abilities_setup.infoPanel.level"),
            }),
            (0, ir.jsxs)("div", {
              className: LV,
              children: [
                s.map((e, t) =>
                  (0, ir.jsx)(
                    mV,
                    {
                      index: t,
                      isActive: t <= a,
                      arrowType: t < n ? (t < a ? dV : cV) : lV,
                      onClick: d,
                      className: AV,
                    },
                    e.id,
                  ),
                ),
                (0, ir.jsx)("div", { className: TV, style: l }),
              ],
            }),
          ],
        }),
        (0, ir.jsx)("div", {
          className: DV,
          children: o?.map((e, t) =>
            (0, ir.jsx)(NV, { firstParam: r?.[t], lastParam: i?.[t], currentParam: e }, e.id),
          ),
        }),
      ],
    });
  }),
  HV = "InfoPanel_ac0bfa8f",
  $V = "InfoPanel_vehicleWrapper_d3f89dd7",
  zV = "InfoPanel_vehicleContent_c6d7efa7",
  FV = "InfoPanel_vehicleInfo_7bd318a8",
  WV = "InfoPanel_name_700a0d0",
  qV = "InfoPanel_scrollWrapper_b1e8355d",
  ZV = "InfoPanel_scrollContent_3bd9245f",
  GV = "InfoPanel_description_96ed7ec7",
  UV = "InfoPanel_statusTitle_72fe2105",
  KV = "InfoPanel_statusDescription_b3ccccae",
  XV = "InfoPanel_categoryBlock_52ae4bcf",
  YV = "InfoPanel_category_e35fb229",
  JV = "InfoPanel_categoryIcon_98b22eb8",
  QV = "InfoPanel_statusTitleBlock_43c4c2bf",
  eR = "InfoPanel_statusTitle__activated_8fc81958",
  tR = "InfoPanel_alertIcon_16544f44",
  aR = "InfoPanel_verticalBar_bb1c4e09",
  sR = $s(function () {
    const { model: e } = tO(),
      t = tr().model.selectedVehicle(),
      a = tr().model.selectedVehicleStatistics();
    if (!t || !a) return;
    const { name: s, description: n, category: r, isActivated: i } = e.detailsData.get(),
      o = R.strings.fl_battle_abilities_setup.infoPanel,
      l = i ? o.status.unlocked() : o.status.locked(),
      c = i ? o.description.unlocked() : o.description.locked();
    return (0, ir.jsxs)("div", {
      className: HV,
      children: [
        (0, ir.jsx)("div", {
          className: $V,
          children: (0, ir.jsxs)(g, {
            className: zV,
            children: [
              (0, ir.jsx)(g.Level, { className: FV, value: t.level }),
              K(t.type) && (0, ir.jsx)(g.Type, { type: t.type, premium: t.premium || a.elite }),
              (0, ir.jsx)(g.Name, { className: FV, children: t.shortName }),
            ],
          }),
        }),
        (0, ir.jsx)("div", {
          className: qV,
          children: (0, ir.jsxs)(ie, {
            children: [
              (0, ir.jsxs)(Ya, {
                classNames: { content: ZV },
                children: [
                  (0, ir.jsx)(Oe, { text: s, className: WV }),
                  (0, ir.jsx)(Oe, { text: n, className: GV }),
                  (0, ir.jsx)(Oe, {
                    text: o.category.title(),
                    params: {
                      icon: (0, ir.jsx)("div", {
                        style: {
                          backgroundImage: `url(${R.images.frontline.gui.maps.icons.loadout.categories.c_16x16.$dyn(r)})`,
                        },
                        className: JV,
                      }),
                      category: (0, ir.jsx)("div", { className: YV, children: o.category.$dyn(r) }),
                    },
                    className: XV,
                  }),
                  (0, ir.jsx)(RV, {}),
                  (0, ir.jsxs)("div", {
                    className: QV,
                    children: [
                      !i && (0, ir.jsx)("div", { className: tR }),
                      (0, ir.jsx)(Oe, { text: l, className: qt(UV, i && eR) }),
                    ],
                  }),
                  (0, ir.jsx)(Oe, { text: c, split: !0, className: KV }),
                ],
              }),
              (0, ir.jsx)(_t, { classNames: { base: aR } }),
            ],
          }),
        }),
      ],
    });
  }),
  nR = "ScreenWrapper_inner_f586f6da",
  rR = "ScreenWrapper_content_42e9ccec",
  iR = "ScreenWrapper_info_1c5f8ae5",
  oR = "ScreenWrapper_flag_bc3e1d2e",
  lR = ls("LoadoutScreenWrapper", "ScreenWrapper_39a2fe74"),
  cR = $s(function ({ classNames: e }) {
    const t = tr().model.selectedVehicle();
    return (0, ir.jsxs)(lR, {
      className: e?.base,
      children: [
        t &&
          (0, ir.jsx)(mt, {
            className: qt(oR, e?.flag),
            path: `flags.c_600x450.${ct(t.nationId)}`,
          }),
        (0, ir.jsxs)("div", {
          className: nR,
          children: [
            (0, ir.jsx)("div", { className: qt(rR, e?.content), children: (0, ir.jsx)(iV, {}) }),
            (0, ir.jsx)("div", { className: qt(iR, e?.info), children: (0, ir.jsx)(sR, {}) }),
          ],
        }),
      ],
    });
  }),
  dR = "LoadoutScreen_b66d9141",
  uR = "LoadoutScreen_info_1918746a",
  mR = Bt.resolve("aliases");
function pR(e, t) {
  return { options: { rootId: t.read(e) } };
}
var _R = new ss()
  .addWithProps(
    tb,
    pR((e) => e.hangar.shared.Consumables("resId"), mR),
  )
  .addWithProps(
    db,
    pR((e) => e.hangar.shared.Instructions("resId"), mR),
  )
  .addWithProps(
    ob,
    pR((e) => e.hangar.shared.Equipments("resId"), mR),
  )
  .addWithProps(
    xb,
    pR((e) => e.hangar.shared.Shells("resId"), mR),
  );
function hR(e) {
  const t = Os();
  ee(l.ESCAPE, () => {
    t.push(Tf, void 0);
  });
  const { page: a } = e.params,
    s = { base: dR, info: uR };
  return (0, ir.jsx)(Sv, {
    options: { rootId: R.aliases.hangar.shared.Loadout("resId") },
    children:
      "battleAbilities" === a
        ? (0, ir.jsx)(eO, {
            options: { rootId: R.aliases.frontline.loadout.BattleAbilities("resId") },
            children: (0, ir.jsx)(cR, { classNames: s }),
          })
        : (0, ir.jsx)(Hl, {
            classNames: s,
            children: void 0 !== a && _R.render((0, ir.jsx)(YB, { type: a })),
          }),
  });
}
var gR = "Page_c86c7327",
  fR = "Page_carousel_2e3eb473",
  vR = "Page_carousel__double_b4782e51",
  bR = "Page_carouselButtons_4148fb",
  xR = "Page_filterPopover_f4402d4f",
  yR = "Page_filterTrigger_9d14c53b",
  CR = "Page_filterTriggerContent_fe0f376c",
  jR = "Page_teaserWidget_ab2c33e0",
  wR = { rootId: Bt.resolve("aliases").read((e) => e.hangar.shared.Teaser("resId")) },
  NR = [Df.equipments, Df.instructions, Df.shells, Df.consumables, Df.battleAbilities, Bf, Tf],
  IR = [Bf, Tf],
  kR = $s(function () {
    const e = Os(),
      t = jn(),
      a = tr().model.selectedVehicle(),
      s = t.model.carouselRowCount.get(),
      n = void 0 === a,
      r = NR.includes(e.location) && !n,
      i = IR.includes(e.location) && !n,
      o = e.location === Tf,
      l = !o;
    return (0, ir.jsx)(ir.Fragment, {
      children: (0, ir.jsxs)("div", {
        className: gR,
        children: [
          l && (0, ir.jsx)(ut, {}),
          (0, ir.jsxs)(xa, {
            children: [
              (0, ir.jsx)(m, { path: Tf, component: rL, exact: !0 }),
              (0, ir.jsx)(m, { path: `${Df.root}/:page`, component: hR }),
              (0, ir.jsx)(m, { path: Of, component: wf }),
              (0, ir.jsx)(m, { path: Bf, component: W_ }),
            ],
          }),
          i && (0, ir.jsx)(mN, { screenModeEnabled: e.location.endsWith(Bf) }),
          r && (0, ir.jsx)(aw, { screenModeEnabled: !o }),
          o &&
            (0, ir.jsxs)("div", {
              className: qt(fR, 2 === s && vR),
              children: [
                (0, ir.jsxs)("div", {
                  className: bR,
                  children: [
                    (0, ir.jsx)(j_, { classNames: { base: xR, trigger: yR, triggerContent: CR } }),
                    (0, ir.jsx)(Af, {}),
                  ],
                }),
                (0, ir.jsx)(zf, {}),
              ],
            }),
          o && (0, ir.jsx)(Pf, { className: jR, options: wR }),
        ],
      }),
    });
  }),
  SR = "Hangar_39962005";
function PR() {
  return (0, ir.jsx)("div", { className: SR, children: (0, ir.jsx)(kR, {}) });
}
var ER = Bt.resolve("aliases");
function MR(e, t) {
  return { options: { rootId: t.read(e) } };
}
var LR = Ms([
  {
    click: {
      "loadout:popular-loadouts-content:arrow-wrapper": "arrow",
      "loadout:deal-panel:cancel_button": "cancelcloseno",
      "loadout-panel:slot:unmount-button": "cancelcloseno",
      "loadout-panel:slot:equipment:specialization:firepower": "cons_equipment_slot_firepower",
      "loadout-panel:slot:equipment:specialization:survivability":
        "cons_equipment_slot_survivability",
      "loadout-panel:slot:equipment:specialization:stealth": "cons_equipment_slot_stealth",
      "loadout-panel:slot:equipment:specialization:mobility": "cons_equipment_slot_mobility",
      "loadout-panel:slot": "yes1",
    },
    expand: { "loadout:deal-panel": "cons_select_view" },
    collapse: { "loadout:deal-panel": "cons_select_view" },
    switch: { "loadout:ammunition_setup": "cons_select_view" },
    on: {
      "loadout:ammunition_setup:specialization-filter:firepower":
        "cons_equipment_filter_on_firepower",
      "loadout:ammunition_setup:specialization-filter:survivability":
        "cons_equipment_filter_on_survivability",
      "loadout:ammunition_setup:specialization-filter:stealth": "cons_equipment_filter_on_stealth",
      "loadout:ammunition_setup:specialization-filter:mobility":
        "cons_equipment_filter_on_mobility",
      "loadout-panel:slot:equipment:specialization": "cons_equipment_bonus",
      "loadout-panel:slot:instruction:gunner_smoothTurret-crew_instruction":
        "cons_instructions_steady_hand",
      "loadout-panel:slot:instruction:driver_virtuoso-crew_instruction":
        "cons_instructions_combat_course",
      "loadout-panel:slot:instruction:driver_smoothDriving-crew_instruction":
        "cons_instructions_gearbox_intricacy",
      "loadout-panel:slot:instruction:fireFighting-crew_instruction":
        "cons_instructions_firefighters",
      "loadout-panel:slot:instruction:naturalCover-crew_instruction":
        "cons_instructions_natural_cover",
      "loadout-panel:slot:instruction:gunner_rancorous-crew_instruction":
        "cons_instructions_focus_target",
      "loadout-panel:slot:instruction:loader_pedant-crew_instruction":
        "cons_instructions_shell_organizer",
      "loadout-panel:slot:instruction:commander_practical-crew_instruction":
        "cons_instructions_thorough_preparations",
      "loadout-panel:slot:instruction:commander_enemyShotPredictor-crew_instruction":
        "cons_instructions_heightened_vigilance",
    },
    off: { "loadout:ammunition_setup:specialization-filter": "cons_equipment_filter_off" },
    mount: {
      "loadout-panel:slot:equipment": "cons_equipment_mount",
      "loadout-panel:slot:instruction": "cons_instructions_mount",
      "loadout-panel:slot:consumable": "cons_consumables_mount",
    },
    warn: { "loadout-panel:slot:instruction": "cons_instructions_equip_not_suitable" },
    swipe: { "loadout-panel:ammunition_panel:section": "cons_equipment_swipe" },
    increaseAmount: { "loadout:shells_setup:screen": "cons_ammo_single_plus" },
    decreaseAmount: { "loadout:shells_setup:screen": "cons_ammo_single_minus" },
    increaseAmountRoll: { "loadout:shells_setup:screen": "cons_ammo_roll_plus" },
    decreaseAmountRoll: { "loadout:shells_setup:screen": "cons_ammo_roll_minus" },
  },
  {
    "mouse-enter": { "main-menu-widget:menu-item": "highlightx" },
    click: {
      "main-menu-widget:menu-item": "yes1",
      "vehicle-menu-widget:button": "yes1",
      "carousel:arrow_button": "carouselButton",
      "crew-widget:dog-slot": "rudy",
      "crew-widget:slot": "yes1",
    },
    expand: { "vehicle-menu-widget:button": "gui_vehicle_menu_open" },
  },
  {
    "mouse-enter": { "vehicle-card": "carousel", "vehicle:playlists:card": "carousel" },
    click: {
      "vehicle:action-cards": "yes1",
      "vehicle-card": "tank_selection",
      "vehicle:playlists:dropdown_trigger": "tabs",
      "vehicle:playlists:copy_button": "tabb",
      "vehicle:playlists:edit_button": "tabb",
      "vehicle:playlists:card": "carouselButton",
      "vehicle:playlists:edit:footer:save_button": "yes1",
      "vehicle:playlists:edit:footer:cancel_button": "cancelcloseno",
      "vehicle:playlists:edit:preview_card:close_button": "cancelcloseno",
      "vehicle:playlists:overlay:submit_button": "yes1",
      "vehicle:playlists:overlay:cancel_button": "cancelcloseno",
    },
    animation: { "vehicle-ttc-section:accordion-summary": "gui_ttc_start" },
    drag: { "vehicle:playlists:edit:draggable_item": "play" },
    drop: { "vehicle:playlists:edit:draggable_item": "tank_selection" },
  },
]);
za(
  new ss()
    .addWithProps(Mt, { soundsOverrides: LR })
    .add(Fe)
    .addWithProps(
      Cn,
      MR((e) => e.hangar.shared.VehicleFilters("resId"), ER),
    )
    .addWithProps(
      In,
      MR((e) => e.hangar.shared.VehiclesStatistics("resId"), ER),
    )
    .addWithProps(
      Sn,
      MR((e) => e.hangar.shared.VehiclesInfo("resId"), ER),
    )
    .addWithProps(
      Us,
      MR((e) => e.hangar.shared.SpaceInteraction("resId"), ER),
    )
    .addWithProps(
      Zs,
      MR((e) => e.hangar.shared.HeroTank("resId"), ER),
    )
    .add(En)
    .addWithProps(
      Gn,
      MR((e) => e.hangar.shared.VehiclePlaylists("resId"), ER),
    )
    .addWithProps(
      er,
      MR((e) => e.hangar.shared.VehiclesInventory("resId"), ER),
    )
    .addWithProps(
      ar,
      MR((e) => e.hangar.shared.ManageableVehiclePlaylists("resId"), ER),
    )
    .addWithProps(
      OM,
      MR((e) => e.frontline.shared.AlertMessage("resId"), ER),
    )
    .render((0, ir.jsx)(PR, {})),
  { fullScreen: !0 },
);
