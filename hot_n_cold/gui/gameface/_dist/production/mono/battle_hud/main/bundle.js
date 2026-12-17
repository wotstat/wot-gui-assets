const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "../chunks/lib.css",
      "../chunks/entry.css",
      "../chunks/entry2.css",
      "../chunks/drum.css",
    ]),
) => i.map((i) => d[i]);
import {
  $ as e,
  A as t,
  C as a,
  E as r,
  F as i,
  H as o,
  I as n,
  K as l,
  L as d,
  M as s,
  P as _,
  Q as c,
  R as b,
  S as v,
  V as u,
  W as f,
  Y as h,
  Z as g,
  _ as C,
  at as p,
  c as S,
  ct as m,
  d as y,
  et as H,
  f as L,
  g as N,
  h as I,
  i as A,
  it as w,
  j as P,
  k,
  l as E,
  nt as R,
  p as T,
  q as O,
  t as W,
  v as B,
  w as V,
  y as D,
  z as M,
} from "../chunks/lib.js";
var x = (function (e) {
    return (
      (e[(e.Undefined = 0)] = "Undefined"),
      (e[(e.Arcade = 1)] = "Arcade"),
      (e[(e.Sniper = 2)] = "Sniper"),
      (e[(e.Strategic = 3)] = "Strategic"),
      (e[(e.Postmortem = 4)] = "Postmortem"),
      e
    );
  })({}),
  Z = {
    [x.Undefined]: "Undefined",
    [x.Arcade]: "Arcade",
    [x.Sniper]: "Sniper",
    [x.Strategic]: "Strategic",
    [x.Postmortem]: "Postmortem",
  },
  [$, Y] = C("CrosshairStateProvider")((e) => {
    const t = B(e);
    return {
      type: t.crosshairType,
      zoom: t.zoomFactor,
      typeAsString: () => Z[t.crosshairType()],
      isCurrentType: (e) => t.crosshairType() === e,
    };
  }),
  F = a(
    $,
    D,
    I(() => ({
      rootId: _.resolve("aliases").read((e) => e.battle.shared.crosshair_state("resId")),
    })),
  ),
  [U, G] = C("GunStateProvider")((e) => ({ root: B(e), reloadTimer: B(e, "reloadTimer") })),
  j = a(
    U,
    D,
    I(() => ({ rootId: _.resolve("aliases").read((e) => e.battle.shared.gun_state("resId")) })),
  ),
  [z, K] = C("HudStateProvider")((e) => ({
    battle: B(e, "battle"),
    overlays: B(e, "overlays"),
    notifications: B(e, "notifications"),
  })),
  q = a(
    z,
    D,
    I(() => ({ rootId: _.resolve("aliases").read((e) => e.battle.shared.hud_state("resId")) })),
  ),
  [X, Q] = C("VehicleStateProvider")((e) => B(e)),
  J = a(
    X,
    D,
    I(() => ({ rootId: _.resolve("aliases").read((e) => e.battle.shared.vehicle_state("resId")) })),
  ),
  ee = new Set([x.Undefined, x.Postmortem]);
function te(e) {
  return h(y, {
    get children() {
      return e.children;
    },
  });
}
var ae = (function (e) {
    return (
      (e.PRE_BATTLE = "preBattle"),
      (e.NOT_READY = "notReady"),
      (e.READY = "ready"),
      (e.COOLDOWN = "cooldown"),
      (e.DISABLED = "disabled"),
      (e.DEPLOYING = "deploying"),
      e
    );
  })({}),
  re = _.resolve("images");
function ie(e, t, a) {
  return `url(${re.readOrEmpty(`battle.mechanics.${e}.state.${t}.${a}`)})`;
}
var oe = {
    base: "StateIcon_31ef9ff8",
    disabled: "StateIcon_disabled_93a8fc2a",
    ring: "StateIcon_ring_5668079c",
    core: "StateIcon_core_5668079c",
    core__init: "StateIcon_core__init_f012b4c1",
  },
  ne = o("<div><div></div><div></div></div>");
function le(t) {
  return (
    (a = ne()),
    (r = a.firstChild),
    (o = r.nextSibling),
    e(
      (e) => {
        var n = s(oe.base, t.class),
          l = oe.ring,
          d = ie(t.mechanicType, "ring", t.ring),
          _ = s(oe.core, t.classCore, oe[`core__${t.core}`]),
          c = ie(t.mechanicType, "core", t.core);
        return (
          n !== e.e && i(a, (e.e = n)),
          l !== e.t && i(r, (e.t = l)),
          d !== e.a && M(r, "background-image", (e.a = d)),
          _ !== e.o && i(o, (e.o = _)),
          c !== e.i && M(o, "background-image", (e.i = c)),
          e
        );
      },
      { e: void 0, t: void 0, a: void 0, o: void 0, i: void 0 },
    ),
    a
  );
  var a, r, o;
}
var de = {
    base: "AbilityWidget_3cce7c68",
    container: "AbilityWidget_container_b82e5787",
    base__disabled: "AbilityWidget_base__disabled_21add7eb",
    shake: "AbilityWidget_shake_21add7eb",
    composition: "AbilityWidget_composition_56ea6cec",
    glow: "AbilityWidget_glow_c1e5ef",
    base__ready: "AbilityWidget_base__ready_21add7eb",
    base__notReady: "AbilityWidget_base__notReady_21add7eb",
    base__activated: "AbilityWidget_base__activated_21add7eb",
    fadeOut: "AbilityWidget_fadeOut_21add7eb",
    shadow: "AbilityWidget_shadow_96e3351d",
    flash: "AbilityWidget_flash_f523b0f2",
    flashPulse: "AbilityWidget_flashPulse_21add7eb",
    pulse: "AbilityWidget_pulse_b61d34d5",
    pulse__activated: "AbilityWidget_pulse__activated_d9f05f38",
    pulseActivated: "AbilityWidget_pulseActivated_21add7eb",
    pulse__available: "AbilityWidget_pulse__available_3be1240b",
    pulseAvailable: "AbilityWidget_pulseAvailable_21add7eb",
    default: "AbilityWidget_default_e82a2814",
    base__preBattle: "AbilityWidget_base__preBattle_21add7eb",
    base__cooldown: "AbilityWidget_base__cooldown_21add7eb",
    base__deploying: "AbilityWidget_base__deploying_21add7eb",
    init: "AbilityWidget_init_950847d8",
    fadeIn: "AbilityWidget_fadeIn_21add7eb",
  },
  se = o("<div><div><div></div><div><div></div><div></div></div></div></div>"),
  _e = {
    [ae.PRE_BATTLE]: { core: "init", ring: "init" },
    [ae.DEPLOYING]: { core: "init", ring: "init" },
    [ae.NOT_READY]: { core: "ready", ring: "init" },
    [ae.READY]: { core: "ready", ring: "init" },
    [ae.COOLDOWN]: { core: "init", ring: "init" },
    [ae.DISABLED]: { core: "disabled", ring: "disabled" },
  };
function ce(t) {
  const a = () => t.state === ae.COOLDOWN && !t.isRunning,
    r = () => (a() ? ae.READY : t.state);
  return (
    (o = se()),
    (l = o.firstChild),
    (d = l.firstChild),
    (_ = d.nextSibling),
    (c = _.firstChild),
    (b = c.nextSibling),
    n(
      _,
      h(le, {
        get core() {
          return _e[r()].core;
        },
        get ring() {
          return _e[r()].ring;
        },
        get mechanicType() {
          return t.mechanicType;
        },
        get classCore() {
          return s(
            de.pulse,
            (t.state === ae.NOT_READY || t.state === ae.READY) && de.pulse__available,
            a() && de.pulse__activated,
          );
        },
        get class() {
          return de.default;
        },
      }),
      b,
    ),
    n(
      _,
      h(le, {
        core: "init",
        get mechanicType() {
          return t.mechanicType;
        },
        get class() {
          return de.init;
        },
        ring: "init",
      }),
      b,
    ),
    n(_, () => t.children, b),
    n(
      _,
      h(S, {
        get state() {
          return t.hotKey.state;
        },
        get key() {
          return t.hotKey.key;
        },
        get pressTime() {
          return t.hotKey.pressTime;
        },
      }),
      null,
    ),
    e(
      (e) => {
        var n = s(de.base, de[`base__${r()}`], a() && de.base__activated, t?.class),
          v = de.container,
          u = de.shadow,
          f = de.composition,
          h = de.glow,
          g = de.flash;
        return (
          n !== e.e && i(o, (e.e = n)),
          v !== e.t && i(l, (e.t = v)),
          u !== e.a && i(d, (e.a = u)),
          f !== e.o && i(_, (e.o = f)),
          h !== e.i && i(c, (e.i = h)),
          g !== e.n && i(b, (e.n = g)),
          e
        );
      },
      { e: void 0, t: void 0, a: void 0, o: void 0, i: void 0, n: void 0 },
    ),
    o
  );
  var o, l, d, _, c, b;
}
var be = {
  [ae.PRE_BATTLE]: E.unavailable,
  [ae.READY]: E.default,
  [ae.NOT_READY]: E.unavailable,
  [ae.COOLDOWN]: E.hidden,
  [ae.DEPLOYING]: E.hidden,
  [ae.DISABLED]: E.hidden,
};
function ve(e) {
  if (e.hidden) return E.hidden;
  const t = be[e.state];
  return e.unassigned && t !== E.hidden ? E.unassigned : t;
}
var [ue, fe] = C("MenacingGazeAbilityProviderRaw")((e) => {
    const t = B(e),
      a = N(e, "hotKeys"),
      r = () => a.find((e) => "activate" === e.command),
      i = () => r()?.keyName ?? "";
    return {
      ...t,
      cooldownTimer: B(e, "cooldownTimer"),
      cooldown: () => t.state() === ae.COOLDOWN || t.state() === ae.DEPLOYING,
      hotKey: () => ({
        key: i(),
        state: ve({ state: t.state(), hidden: !t.hotKeyVisible(), unassigned: "" === i() }),
        pressTime: r()?.pressTime ?? 0,
      }),
    };
  }),
  he = a(
    ue,
    D,
    I(() => ({
      rootId: _.resolve("aliases").read((e) =>
        e.battle.shared.vehicle_mechanics.menacing_gaze.ability("resId"),
      ),
    })),
  ),
  [ge, Ce] = C("MenacingGazeProgressProviderRaw")((e) => {
    const t = B(e),
      a = N(e, "buffs");
    return { ...t, timer: B(e, "timer"), buffs: a };
  }),
  pe = a(
    ge,
    D,
    I(() => ({
      rootId: _.resolve("aliases").read((e) =>
        e.battle.shared.vehicle_mechanics.menacing_gaze.progress("resId"),
      ),
    })),
  ),
  Se = (function () {
    const e = "undefined" != typeof document && document.createElement("link").relList;
    return e && e.supports && e.supports("modulepreload") ? "modulepreload" : "preload";
  })(),
  me = {},
  ye = function (e, t, a) {
    let r = Promise.resolve();
    if (t && t.length > 0) {
      const e = document.getElementsByTagName("link"),
        o = document.querySelector("meta[property=csp-nonce]"),
        n = o?.nonce || o?.getAttribute("nonce");
      ((i = t.map((t) => {
        if (
          ((t = (function (e, t) {
            return new URL(e, t).href;
          })(t, a)),
          t in me)
        )
          return;
        me[t] = !0;
        const r = t.endsWith(".css"),
          i = r ? '[rel="stylesheet"]' : "";
        if (a)
          for (let a = e.length - 1; a >= 0; a--) {
            const i = e[a];
            if (i.href === t && (!r || "stylesheet" === i.rel)) return;
          }
        else if (document.querySelector(`link[href="${t}"]${i}`)) return;
        const o = document.createElement("link");
        return (
          (o.rel = r ? "stylesheet" : Se),
          r || (o.as = "script"),
          (o.crossOrigin = ""),
          (o.href = t),
          n && o.setAttribute("nonce", n),
          document.head.appendChild(o),
          r
            ? new Promise((e, a) => {
                (o.addEventListener("load", e),
                  o.addEventListener("error", () =>
                    a(new Error(`Unable to preload CSS for ${t}`)),
                  ));
              })
            : void 0
        );
      })),
        (r = Promise.all(
          i.map((e) =>
            Promise.resolve(e).then(
              (e) => ({ status: "fulfilled", value: e }),
              (e) => ({ status: "rejected", reason: e }),
            ),
          ),
        )));
    }
    var i;
    function o(e) {
      const t = new Event("vite:preloadError", { cancelable: !0 });
      if (((t.payload = e), window.dispatchEvent(t), !t.defaultPrevented)) throw e;
    }
    return r.then((t) => {
      for (const e of t || []) "rejected" === e.status && o(e.reason);
      return e().catch(o);
    });
  },
  He = R(() => ye(() => import("../chunks/entry.js"), __vite__mapDeps([0, 1]), import.meta.url)),
  Le = R(() => ye(() => import("../chunks/entry2.js"), __vite__mapDeps([0, 2]), import.meta.url));
var Ne = { inactive: 0, ready: 1, penetrationBonus: 3, nonPenetrationBonus: 5, waitingResult: 8 },
  [Ie, Ae] = C("ShellCalibrationClipProvider")((e) => {
    const t = B(e),
      a = G();
    return {
      ...t,
      isOverpower() {
        return this.stateIs("penetrationBonus") || this.stateIs("nonPenetrationBonus");
      },
      stateIs(e) {
        const a = t.calibrationState(),
          r = Ne[e];
        return (a & r) === r;
      },
      reloadStatus: a.root.reloadStatus,
      reloadTimer: a.reloadTimer,
    };
  }),
  we = a(
    Ie,
    D,
    I(() => ({
      rootId: _.resolve("aliases").read((e) => e.battle.shared.clip.shell_calibration("resId")),
    })),
  ),
  Pe = R(() => ye(() => import("../chunks/drum.js"), __vite__mapDeps([0, 3]), import.meta.url));
function ke(e) {
  return h(we, {
    get initialOptions() {
      return d(() => !!e.rootId)() ? { rootId: e.rootId } : void 0;
    },
    get children() {
      return h(O, {
        get children() {
          return h(Pe, {});
        },
      });
    },
  });
}
function Ee() {
  (!(function ({
    rootId: e,
    anchor: t = document.getElementById("crosshair"),
    position: a = "append",
  } = {}) {
    T(() => h(ke, { rootId: e }), { anchor: t, position: a });
  })(),
    T(
      () =>
        h(he, {
          get children() {
            return h(O, {
              get children() {
                return h(He, {});
              },
            });
          },
        }),
      { anchor: document.getElementById("mechanicsSlotRight"), position: "append" },
    ),
    T(
      () =>
        h(pe, {
          get children() {
            return h(O, {
              get children() {
                return h(Le, {});
              },
            });
          },
        }),
      { anchor: document.getElementById("centralSlot"), position: "append" },
    ));
}
function Re() {
  return (Ee(), null);
}
function Te() {
  const e = Q();
  return h(l, {
    get when() {
      return d(() => !!e.isAlive())() && e.isFPV();
    },
    get children() {
      return h(Re, {});
    },
  });
}
function Oe() {
  return (
    (function () {
      const e = document.getElementById("crosshair");
      if (!e) return null;
      const t = Y();
      e.classList.forEach((t) => {
        t.startsWith("crosshair__type-") && e.classList.remove(t);
      });
      const a = (e) => `crosshair__type-${e}`;
      (g(
        w(t.typeAsString, (t, r) => {
          (r && e.classList.remove(a(r)), e.classList.add(a(t)));
        }),
      ),
        g(() => {
          ee.has(t.type()) ? (e.style.display = "none") : e.style.removeProperty("display");
        }));
    })(),
    h(J, {
      get children() {
        return h(Te, {});
      },
    })
  );
}
function We() {
  const e = K();
  return (
    g(() => {
      !e.overlays.isGuiVisible() || e.battle.isLoading()
        ? (document.body.style.display = "none")
        : document.body.style.removeProperty("display");
    }),
    null
  );
}
function Be() {
  return ((document.body.style.display = "none"), null);
}
function Ve() {
  return h(q, {
    get fallback() {
      return h(Be, {});
    },
    get children() {
      return [
        h(We, {}),
        h(F, {
          get children() {
            return h(j, {
              get children() {
                return h(Oe, {});
              },
            });
          },
        }),
      ];
    },
  });
}
function De() {
  return h(te, {
    get children() {
      return h(Ve, {});
    },
  });
}
var Me = "teamBasesPanelUI",
  [xe, Ze] = C("HotNColdStateProvider")((e) => ({
    ...B(e),
    onHeatLockRibbonFadedOut: e.createCallbackNoArgs("onHeatLockRibbonFadedOut"),
  })),
  $e = a(
    xe,
    D,
    I(() => ({
      rootId: _.resolve("aliases").read((e) => e.hot_n_cold.battle.hot_n_cold_state("resId")),
    })),
  ),
  Ye = "FrostVignette_6818c65a",
  Fe = "FrostVignette_base__shown_fe32384c",
  Ue = o("<div></div>"),
  Ge = !0;
function je() {
  const t = Ze(),
    a = c(() => 0 === t.level()),
    [r, o] = H(!1),
    n = !Ge;
  return (
    (Ge = !1),
    g(
      w(a, (e, t) => {
        if (!e) return void o(!1);
        const a = setTimeout(() => o(!0), void 0 === t && n ? 0 : 2e3);
        p(() => clearTimeout(a));
      }),
    ),
    (l = Ue()),
    e(() => i(l, s(Ye, r() && Fe))),
    l
  );
  var l;
}
var ze = "HeatLockRibbon_a5b013aa",
  Ke = "HeatLockRibbon_base__shown_34558169",
  qe = "HeatLockRibbon_base__ally_205b0002",
  Xe = "HeatLockRibbon_base__colorBlind_75820605",
  Qe = "HeatLockRibbon_base__enemy_8d629e91",
  Je = o("<div></div>"),
  et = _.resolve("strings");
function tt() {
  const t = Ze();
  return (
    g(
      w(t.isHeatLockRibbonShown, (e, a) => {
        if (e || !a) return;
        const r = setTimeout(() => t.onHeatLockRibbonFadedOut(), 500);
        p(() => clearTimeout(r));
      }),
    ),
    (a = Je()),
    n(a, () =>
      et.readOrEmpty(
        t.isHeatLockRibbonAlly() ? "hot_n_cold.hud.heatLock.ally" : "hot_n_cold.hud.heatLock.enemy",
      ),
    ),
    e(() =>
      i(
        a,
        s(
          ze,
          t.isHeatLockRibbonShown() && Ke,
          t.isHeatLockRibbonAlly() ? qe : Qe,
          t.isColorBlind() && Xe,
        ),
      ),
    ),
    a
  );
  var a;
}
var at = {
    base: "HotVignette_bb56b079",
    level: "HotVignette_level_b37da004",
    corner: "HotVignette_corner_69a9f6",
    base__hidden: "HotVignette_base__hidden_712e943d",
    level__shown: "HotVignette_level__shown_712e943d",
    corner__topLeft: "HotVignette_corner__topLeft_2d709856",
    corner__topRight: "HotVignette_corner__topRight_e1e4719e",
    corner__bottomRight: "HotVignette_corner__bottomRight_ae040d67",
    corner__bottomLeft: "HotVignette_corner__bottomLeft_ffcd1cc3",
    level__1: "HotVignette_level__1_712e943d",
    level__2: "HotVignette_level__2_712e943d",
    level__3: "HotVignette_level__3_712e943d",
    level__4: "HotVignette_level__4_712e943d",
  },
  rt = o("<div></div>"),
  it = ["topLeft", "topRight", "bottomRight", "bottomLeft"];
function ot(t) {
  return (
    (a = rt()),
    n(
      a,
      h(f, {
        each: it,
        children: (t) => {
          return ((a = rt()), e(() => i(a, s(at.corner, at[`corner__${t}`]))), a);
          var a;
        },
      }),
    ),
    e(() => i(a, s(at.level, at[`level__${t.level}`], t.isShown && at.level__shown))),
    a
  );
  var a;
}
function nt() {
  const t = Ze(),
    a = c(() => v(0, 4, t.level())),
    r = () => 0 === a(),
    [o, l] = H([m(a) || 1, 1]),
    [d, _] = H(0);
  g(
    w(
      a,
      (e) => {
        const t = m(d);
        if (0 === e || e === m(o)[t]) return;
        const a = 0 === t ? 1 : 0;
        (l((t) => (0 === a ? [e, t[1]] : [t[0], e])), _(a));
      },
      { defer: !0 },
    ),
  );
  const b = (e) => !r() && d() === e;
  return (
    (u = rt()),
    n(
      u,
      h(ot, {
        get level() {
          return o()[0];
        },
        get isShown() {
          return b(0);
        },
      }),
      null,
    ),
    n(
      u,
      h(ot, {
        get level() {
          return o()[1];
        },
        get isShown() {
          return b(1);
        },
      }),
      null,
    ),
    e(() => i(u, s(at.base, r() && at.base__hidden))),
    u
  );
  var u;
}
var lt =
    "M344.27 0.64L323.56 0.87C272.85 1.44 239.84 1.74 177.3 1.74C159.69 1.74 142.16 1.72 124.72 1.67C99.95 1.61 75.35 1.49 50.96 1.34L29.06 1.18L17.06 1.09L7.6 14.01L23.78 40.5H102.61L86.43 13.87L85.97 13.12L86.86 13.11C93.36 13.01 99.91 12.93 106.48 12.87C122.35 12.81 137.3 12.77 153.32 12.76L153.59 12.75L153.74 12.99L167.28 34.5H206.72L220.24 13.03L220.38 12.8H220.66C245.5 12.9 264.08 13.15 287.26 13.52L288.14 13.53L287.68 14.28L271.69 40.5H350.52L366.41 14.58L356.11 0.5L344.27 0.64Z",
  dt =
    "M366.06 14.1C291.85 13.21 255.7 12.74 177.3 12.74C119.92 12.74 63.41 12.99 7.99 13.47L17.06 1.09C69.57 1.52 123.04 1.74 177.3 1.74C252.22 1.74 284.76 1.32 356.11 0.5Z",
  st =
    "M4.2 3.75C4.56 3.2 4.91 2.95 5.23 3.01C6.07 3.18 6.68 5.41 6.85 6.29C6.01 8.93 6.17 12.46 6.25 13.56C2.79 9.38 4.11 4.07 4.2 3.75ZM18.39 3.01C18.71 2.95 19.05 3.2 19.41 3.74C19.5 4.07 20.82 9.38 17.36 13.55C17.44 12.45 17.6 8.92 16.76 6.29C16.94 5.41 17.55 3.18 18.39 3.01ZM9.55 3.82C10.59 3.82 11.49 4.56 11.7 5.56V8.55C11.67 8.81 11.54 9.05 11.35 9.22C11.16 9.4 10.9 9.49 10.64 9.49H8.19C7.65 9.49 7.2 9.08 7.14 8.55V5.58C7.24 5.08 7.52 4.64 7.91 4.32C8.3 4 8.79 3.82 9.29 3.82ZM14.32 3.82C15.36 3.82 16.27 4.56 16.47 5.55V8.55C16.44 8.8 16.32 9.04 16.13 9.22C15.93 9.39 15.68 9.49 15.42 9.49H12.97C12.43 9.49 11.97 9.08 11.92 8.55V5.58C12.02 5.08 12.29 4.63 12.68 4.31C13.07 3.99 13.56 3.82 14.07 3.82ZM7.02 20.99C6.81 21.03 6.58 20.87 6.33 20.49C6.26 20.22 5.37 16.58 7.71 13.67C7.65 14.54 7.57 16.92 8.14 18.71C8.02 19.33 7.59 20.88 7.02 20.99ZM10.21 20.43H10.03C9.31 20.43 8.68 19.91 8.54 19.23V17.12C8.58 16.76 8.89 16.48 9.25 16.48H10.98C11.35 16.48 11.65 16.76 11.69 17.11V19.21C11.62 19.55 11.44 19.86 11.16 20.08C10.89 20.3 10.56 20.42 10.21 20.43ZM13.58 20.43H13.4C12.68 20.43 12.05 19.91 11.91 19.23V17.12C11.95 16.76 12.26 16.49 12.62 16.49H14.35C14.72 16.49 15.03 16.76 15.06 17.11V19.21C14.99 19.55 14.81 19.86 14.54 20.08C14.27 20.3 13.93 20.42 13.58 20.43ZM17.28 20.49C17.03 20.87 16.8 21.03 16.59 20.99C16.02 20.89 15.59 19.34 15.47 18.71C16.04 16.92 15.96 14.54 15.9 13.67C18.23 16.58 17.35 20.22 17.28 20.49Z",
  _t = {
    background: "HotNColdState_background_8085b43e",
    barStroke: "HotNColdState_barStroke_8085b43e",
    flares: "HotNColdState_flares_8085b43e",
    lifeStealIconWrapper: "HotNColdState_lifeStealIconWrapper_909fc681",
    base: "HotNColdState_47ba0f6d",
    backgroundBase: "HotNColdState_backgroundBase_3d909b31",
    backgroundCorners: "HotNColdState_backgroundCorners_c67efcaf",
    barStrokeLine: "HotNColdState_barStrokeLine_c51c5efe",
    bar: "HotNColdState_bar_5260e572",
    barCanvas: "HotNColdState_barCanvas_a4f36129",
    base__paint_0: "HotNColdState_base__paint_0_8085b43e",
    barFill: "HotNColdState_barFill_9d33a670",
    base__colorBlind: "HotNColdState_base__colorBlind_8085b43e",
    base__paint_1: "HotNColdState_base__paint_1_8085b43e",
    base__paint_2: "HotNColdState_base__paint_2_8085b43e",
    base__paint_3: "HotNColdState_base__paint_3_8085b43e",
    base__paint_4: "HotNColdState_base__paint_4_8085b43e",
    flaresLayer: "HotNColdState_flaresLayer_771e4eed",
    flaresLayer__amber: "HotNColdState_flaresLayer__amber_d51a000d",
    flaresLayer__red: "HotNColdState_flaresLayer__red_6e346aa",
    base__level_1: "HotNColdState_base__level_1_8085b43e",
    flaresLayer__core: "HotNColdState_flaresLayer__core_f60b8fce",
    "flare-1-core": "HotNColdState_flare-1-core_8085b43e",
    "flare-1-amber": "HotNColdState_flare-1-amber_8085b43e",
    "flare-1-red": "HotNColdState_flare-1-red_8085b43e",
    base__level_2: "HotNColdState_base__level_2_8085b43e",
    "flare-2-core": "HotNColdState_flare-2-core_8085b43e",
    "flare-2-amber": "HotNColdState_flare-2-amber_8085b43e",
    "flare-2-red": "HotNColdState_flare-2-red_8085b43e",
    base__level_3: "HotNColdState_base__level_3_8085b43e",
    "flare-3-core": "HotNColdState_flare-3-core_8085b43e",
    "flare-3-amber": "HotNColdState_flare-3-amber_8085b43e",
    "flare-3-red": "HotNColdState_flare-3-red_8085b43e",
    base__level_4: "HotNColdState_base__level_4_8085b43e",
    "flare-4-core": "HotNColdState_flare-4-core_8085b43e",
    "flare-4-amber": "HotNColdState_flare-4-amber_8085b43e",
    "flare-4-red": "HotNColdState_flare-4-red_8085b43e",
    level: "HotNColdState_level_226cd321",
    readout: "HotNColdState_readout_ff8e805a",
    base__cold: "HotNColdState_base__cold_8085b43e",
    level__fadeIn: "HotNColdState_level__fadeIn_7ed87daa",
    "level-fade": "HotNColdState_level-fade_8085b43e",
    level__prev: "HotNColdState_level__prev_59a2daa3",
    readout__hidden: "HotNColdState_readout__hidden_c8f6c065",
    infinity: "HotNColdState_infinity_ab19e61b",
    infinity__shown: "HotNColdState_infinity__shown_7d228d6a",
    lifeSteal: "HotNColdState_lifeSteal_53f9b3cf",
    lifeStealPercentWrapper: "HotNColdState_lifeStealPercentWrapper_846f2afc",
    lifeStealPercent: "HotNColdState_lifeStealPercent_d1564ea2",
    lifeSteal__active: "HotNColdState_lifeSteal__active_8085b43e",
    lifeStealPercent__bright: "HotNColdState_lifeStealPercent__bright_86d6a704",
    lifeSteal__boosted: "HotNColdState_lifeSteal__boosted_8085b43e",
    lifeStealIcon: "HotNColdState_lifeStealIcon_aeb0a5aa",
    lifeStealIcon__bright: "HotNColdState_lifeStealIcon__bright_67d3d748",
  },
  ct = o(
    '<div><svg><path></path><path></path></svg><div><svg><path></path></svg></div><svg><path></path></svg><svg><path></path><path></path><path></path></svg><div></div><svg viewBox="0 0 16 8"><path></path></svg><div><div><div></div><div></div></div><div><svg viewBox="0 0 24 24"><path></path></svg><svg viewBox="0 0 24 24"><path></path></svg></div></div></div>',
  ),
  bt = o("<div></div>");
function vt() {
  const a = Ze(),
    o = (function () {
      const [e, t] = H(V()[Me]);
      return (W(Me, { onUpdated: (...e) => t(e[e.length - 1]), onRemoved: () => t(void 0) }), e);
    })(),
    d = _.resolve("intl"),
    f = _.resolve("strings").readOrEmpty("common.percentValue"),
    C = c(() => v(0, 4, a.level())),
    S = () => 0 === C(),
    y = c(() => !S() && a.duration() > 0),
    L = () => {
      const e = o();
      return e && { top: `${r(e.y + e.height)}rem` };
    },
    [N, I] = H(0),
    [E, R] = H(1),
    [T, O] = H(m(C)),
    B = { startMs: -1 / 0, from: 1 };
  let D = B;
  const x = A(),
    Z = (e) => {
      const t = a.duration(),
        r = v(0, t, t - (e - a.startTime()));
      I(r);
      const i = v(0, 1, r / Math.max(1, Math.min(t, a.startTime() + t - (D.startMs + 300)))),
        o = v(0, 1, (e - D.startMs) / 300);
      (R(D.from + (i - D.from) * P.easeOutCubic(o)), 1 === o && O(C()));
    };
  (g(
    w(
      () => [C(), a.startTime(), a.duration()],
      ([e], t) => {
        void 0 !== t && a.isStateChange() && 0 !== t[0] && 0 !== e && y()
          ? (D = { startMs: x.now(), from: t[2] > 0 ? E() : 1 })
          : ((D = B), O(e));
      },
    ),
  ),
    g(() => {
      y() && (m(() => Z(x.now())), x.run((e, t) => m(() => Z(t))), p(x.pause));
    }));
  const $ = () => 360 * (1 - v(0, 1, y() ? E() : 1)),
    Y = c(() => Math.ceil(N() / 100)),
    F = c(() => d.formatReal("fractional", Y() / 10, 1)),
    U = c(w(C, (e, t) => ({ current: e, prev: t }))),
    G = () => k(t(f, { value: a.lifestealPercentage() }));
  return (
    (j = ct()),
    (z = j.firstChild),
    (K = z.firstChild),
    (q = K.nextSibling),
    (X = z.nextSibling),
    (Q = X.firstChild),
    (J = Q.firstChild),
    (ee = X.nextSibling),
    (te = ee.firstChild),
    (ae = ee.nextSibling),
    (re = ae.firstChild),
    (ie = re.nextSibling),
    (oe = ie.nextSibling),
    (ne = ae.nextSibling),
    (le = ne.nextSibling),
    (de = le.firstChild),
    (se = le.nextSibling),
    (_e = se.firstChild),
    (ce = _e.firstChild),
    (be = ce.nextSibling),
    (ve = _e.nextSibling),
    (ue = ve.firstChild),
    (fe = ue.firstChild),
    (he = ue.nextSibling),
    (ge = he.firstChild),
    b(z, "viewBox", "0 0 372 46"),
    b(K, "d", lt),
    b(
      q,
      "d",
      "M32.25 44.53L32.87 45.53H19.43L3.84 21.01C4.23 21.01 4.63 21 5.02 21L19.98 44.53H32.25ZM341.62 44.53L341 45.53H354.44L370.03 21.01C369.64 21.01 369.24 21 368.85 21L353.89 44.53H341.62ZM164.14 38.53H176.41L177.03 39.53H163.59L149.58 17.5H150.77L164.14 38.53ZM208.9 38.53H196.63L196 39.53H209.44L223.45 17.5H222.27L208.9 38.53Z",
    ),
    M(X, "left", "7rem"),
    M(X, "width", "360rem"),
    M(X, "height", "15rem"),
    b(Q, "viewBox", "7 0 360 15"),
    b(J, "d", dt),
    b(ee, "viewBox", "0 0 372 46"),
    b(te, "d", dt),
    b(ae, "viewBox", "0 0 372 46"),
    b(re, "d", lt),
    b(ie, "d", lt),
    b(oe, "d", lt),
    n(
      j,
      h(l, {
        get when() {
          return U();
        },
        keyed: !0,
        children: (t) => {
          return [
            ((r = bt()),
            n(r, () => t.current),
            e(() => i(r, s(_t.level, void 0 !== t.prev && _t.level__fadeIn))),
            r),
            ((a = bt()), n(a, () => t.prev), e(() => i(a, s(_t.level, _t.level__prev))), a),
          ];
          var a, r;
        },
      }),
      ne,
    ),
    n(ne, F),
    b(
      de,
      "d",
      "M1.62 4.03C1.62 4.74 1.81 5.31 2.2 5.73C2.6 6.14 3.12 6.35 3.77 6.35C4.48 6.35 5.1 6.14 5.61 5.71C6.12 5.28 6.57 4.73 6.96 4.06C6.63 3.5 6.19 2.96 5.66 2.43C5.15 1.91 4.54 1.65 3.82 1.65C3.18 1.65 2.65 1.88 2.23 2.35C1.82 2.82 1.62 3.38 1.62 4.03ZM12.26 6.35C12.9 6.35 13.42 6.14 13.8 5.71C14.2 5.26 14.41 4.7 14.41 4.03C14.41 3.32 14.21 2.75 13.83 2.32C13.46 1.87 12.96 1.65 12.32 1.65C11.6 1.65 11.01 1.87 10.53 2.32C10.05 2.77 9.56 3.34 9.04 4.03C9.56 4.66 10.03 5.21 10.47 5.68C10.93 6.13 11.53 6.35 12.26 6.35ZM3.6 8C2.52 8 1.65 7.65 0.99 6.94C0.33 6.21 0 5.24 0 4.03C0 3.3 0.16 2.63 0.47 2.01C0.8 1.4 1.25 0.91 1.81 0.56C2.4 0.19 3.07 0 3.82 0C4.46 0 5.04 0.15 5.55 0.45C6.08 0.75 6.55 1.12 6.96 1.57C7.38 2.01 7.73 2.47 8.03 2.94C8.63 2.12 9.26 1.43 9.9 0.87C10.56 0.29 11.4 0 12.43 0C13.53 0 14.4 0.37 15.04 1.12C15.68 1.86 16 2.83 16 4.03C16 4.76 15.84 5.43 15.53 6.04C15.22 6.64 14.78 7.11 14.21 7.47C13.64 7.82 12.98 8 12.21 8C11.31 8 10.53 7.71 9.87 7.13C9.21 6.54 8.6 5.88 8.03 5.17C7.61 5.68 7.18 6.14 6.76 6.57C6.36 7 5.9 7.35 5.39 7.61C4.89 7.87 4.3 8 3.6 8Z",
    ),
    n(ce, G),
    n(be, G),
    b(fe, "d", st),
    b(ge, "d", st),
    n(j, h(tt, {}), null),
    e(
      (e) => {
        var t = s(
            _t.base,
            _t[`base__level_${C()}`],
            _t[`base__paint_${T()}`],
            S() && _t.base__cold,
            a.isColorBlind() && _t.base__colorBlind,
          ),
          r = { width: "372rem", height: "46rem", ...L() },
          o = _t.background,
          n = _t.backgroundBase,
          l = _t.backgroundCorners,
          d = _t.bar,
          _ = `translateX(${-$()}rem)`,
          c = _t.barCanvas,
          v = `translateX(${$()}rem)`,
          f = _t.barFill,
          h = _t.barStroke,
          g = _t.barStrokeLine,
          p = _t.flares,
          m = s(_t.flaresLayer, _t.flaresLayer__red),
          H = s(_t.flaresLayer, _t.flaresLayer__amber),
          N = s(_t.flaresLayer, _t.flaresLayer__core),
          I = s(_t.readout, !y() && _t.readout__hidden),
          A = s(_t.infinity, !y() && _t.infinity__shown),
          w = s(
            _t.lifeSteal,
            a.lifestealPercentage() > 0 && _t.lifeSteal__active,
            a.isLifestealBoosted() && _t.lifeSteal__boosted,
          ),
          P = _t.lifeStealPercentWrapper,
          k = _t.lifeStealPercent,
          E = s(_t.lifeStealPercent, _t.lifeStealPercent__bright),
          R = _t.lifeStealIconWrapper,
          O = _t.lifeStealIcon,
          W = s(_t.lifeStealIcon, _t.lifeStealIcon__bright);
        return (
          t !== e.e && i(j, (e.e = t)),
          (e.t = u(j, r, e.t)),
          o !== e.a && b(z, "class", (e.a = o)),
          n !== e.o && b(K, "class", (e.o = n)),
          l !== e.i && b(q, "class", (e.i = l)),
          d !== e.n && i(X, (e.n = d)),
          _ !== e.s && M(X, "transform", (e.s = _)),
          c !== e.h && b(Q, "class", (e.h = c)),
          v !== e.r && M(Q, "transform", (e.r = v)),
          f !== e.d && b(J, "class", (e.d = f)),
          h !== e.l && b(ee, "class", (e.l = h)),
          g !== e.u && b(te, "class", (e.u = g)),
          p !== e.c && b(ae, "class", (e.c = p)),
          m !== e.w && b(re, "class", (e.w = m)),
          H !== e.m && b(ie, "class", (e.m = H)),
          N !== e.f && b(oe, "class", (e.f = N)),
          I !== e.y && i(ne, (e.y = I)),
          A !== e.g && b(le, "class", (e.g = A)),
          w !== e.p && i(se, (e.p = w)),
          P !== e.b && i(_e, (e.b = P)),
          k !== e.T && i(ce, (e.T = k)),
          E !== e.A && i(be, (e.A = E)),
          R !== e.O && i(ve, (e.O = R)),
          O !== e.I && b(ue, "class", (e.I = O)),
          W !== e.S && b(he, "class", (e.S = W)),
          e
        );
      },
      {
        e: void 0,
        t: void 0,
        a: void 0,
        o: void 0,
        i: void 0,
        n: void 0,
        s: void 0,
        h: void 0,
        r: void 0,
        d: void 0,
        l: void 0,
        u: void 0,
        c: void 0,
        w: void 0,
        m: void 0,
        f: void 0,
        y: void 0,
        g: void 0,
        p: void 0,
        b: void 0,
        T: void 0,
        A: void 0,
        O: void 0,
        I: void 0,
        S: void 0,
      },
    ),
    j
  );
  var j, z, K, q, X, Q, J, ee, te, ae, re, ie, oe, ne, le, de, se, _e, ce, be, ve, ue, fe, he, ge;
}
function ut() {
  return h($e, {
    get children() {
      return [h(je, {}), h(nt, {}), h(vt, {})];
    },
  });
}
var ft = document.getElementById("root");
(L(() => h(De, {}), { root: ft }), T(() => h(ut, {}), { anchor: ft, position: "append" }));
export { ce as i, Ce as n, fe as r, Ae as t };
