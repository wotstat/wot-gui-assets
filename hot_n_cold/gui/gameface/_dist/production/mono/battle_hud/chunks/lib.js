var e = {
  context: void 0,
  registry: void 0,
  effects: void 0,
  done: !1,
  getContextId() {
    return t(this.context.count);
  },
  getNextContextId() {
    return t(this.context.count++);
  },
};
function t(t) {
  const n = String(t),
    r = n.length - 1;
  return e.context.id + (r ? String.fromCharCode(96 + r) : "") + n;
}
function n(t) {
  e.context = t;
}
var r = Symbol("solid-proxy"),
  s = "function" == typeof Proxy,
  i = Symbol("solid-track"),
  o = { equals: (e, t) => e === t },
  a = Y,
  u = 1,
  l = 2,
  c = { owned: null, cleanups: null, context: null, owner: null },
  d = {},
  h = null,
  f = null,
  p = null,
  m = null,
  g = null,
  y = null,
  v = null,
  b = 0;
function w(e, t) {
  const n = g,
    r = h,
    s = 0 === e.length,
    i = void 0 === t ? r : t,
    o = s ? c : { owned: null, cleanups: null, context: i ? i.context : null, owner: i },
    a = s ? e : () => e(() => O(() => J(o)));
  ((h = o), (g = null));
  try {
    return X(a, !0);
  } finally {
    ((g = n), (h = r));
  }
}
function S(e, t) {
  const n = {
    value: e,
    observers: null,
    observerSlots: null,
    comparator: (t = t ? Object.assign({}, o, t) : o).equals || void 0,
  };
  return [
    U.bind(n),
    (e) => (
      "function" == typeof e && (e = f && f.running && f.sources.has(n) ? e(n.tValue) : e(n.value)),
      K(n, e)
    ),
  ];
}
function A(e, t, n) {
  const r = z(e, t, !0, u);
  p && f && f.running ? y.push(r) : q(r);
}
function x(e, t, n) {
  const r = z(e, t, !1, u);
  p && f && f.running ? y.push(r) : q(r);
}
function k(e, t, n) {
  a = G;
  const r = z(e, t, !1, u),
    s = F && I(F);
  (s && (r.suspense = s), (n && n.render) || (r.user = !0), v ? v.push(r) : q(r));
}
function T(e, t, n) {
  n = n ? Object.assign({}, o, n) : o;
  const r = z(e, t, !0, 0);
  return (
    (r.observers = null),
    (r.observerSlots = null),
    (r.comparator = n.equals || void 0),
    p && f && f.running ? ((r.tState = u), y.push(r)) : q(r),
    U.bind(r)
  );
}
function M(e) {
  return X(e, !1);
}
function O(e) {
  if (!m && null === g) return e();
  const t = g;
  g = null;
  try {
    return m ? m.untrack(e) : e();
  } finally {
    g = t;
  }
}
function C(e, t, n) {
  const r = Array.isArray(e);
  let s,
    i = n && n.defer;
  return (n) => {
    let o;
    if (r) {
      o = Array(e.length);
      for (let t = 0; t < e.length; t++) o[t] = e[t]();
    } else o = e();
    if (i) return ((i = !1), n);
    const a = O(() => t(o, s, n));
    return ((s = o), a);
  };
}
function E(e) {
  k(() => O(e));
}
function P(e) {
  return (null === h || (null === h.cleanups ? (h.cleanups = [e]) : h.cleanups.push(e)), e);
}
function V() {
  return g;
}
function $() {
  return h;
}
function D(e, t) {
  const n = h,
    r = g;
  ((h = e), (g = null));
  try {
    return X(t, !0);
  } catch (s) {
    ne(s);
  } finally {
    ((h = n), (g = r));
  }
}
var F,
  [j, _] = S(!1);
function N(e, t) {
  const n = Symbol("context");
  return { id: n, Provider: se(n), defaultValue: e };
}
function I(e) {
  let t;
  return h && h.context && void 0 !== (t = h.context[e.id]) ? t : e.defaultValue;
}
function B(e) {
  const t = T(e),
    n = T(() => re(t()));
  return (
    (n.toArray = () => {
      const e = n();
      return Array.isArray(e) ? e : null != e ? [e] : [];
    }),
    n
  );
}
function L() {
  return F || (F = N());
}
function U() {
  const e = f && f.running;
  if (this.sources && (e ? this.tState : this.state))
    if ((e ? this.tState : this.state) === u) q(this);
    else {
      const e = y;
      ((y = null), X(() => Z(this), !1), (y = e));
    }
  if (g) {
    const e = this.observers;
    if (!e || e[e.length - 1] !== g) {
      const t = e ? e.length : 0;
      (g.sources
        ? (g.sources.push(this), g.sourceSlots.push(t))
        : ((g.sources = [this]), (g.sourceSlots = [t])),
        e
          ? (e.push(g), this.observerSlots.push(g.sources.length - 1))
          : ((this.observers = [g]), (this.observerSlots = [g.sources.length - 1])));
    }
  }
  return e && f.sources.has(this) ? this.tValue : this.value;
}
function K(e, t, n) {
  let r = f && f.running && f.sources.has(e) ? e.tValue : e.value;
  if (!e.comparator || !e.comparator(r, t)) {
    if (f) {
      const r = f.running;
      ((r || (!n && f.sources.has(e))) && (f.sources.add(e), (e.tValue = t)), r || (e.value = t));
    } else e.value = t;
    e.observers &&
      e.observers.length &&
      X(() => {
        for (let t = 0; t < e.observers.length; t += 1) {
          const n = e.observers[t],
            r = f && f.running;
          (r && f.disposed.has(n)) ||
            ((r ? n.tState : n.state) || (n.pure ? y.push(n) : v.push(n), n.observers && Q(n)),
            r ? (n.tState = u) : (n.state = u));
        }
        if (y.length > 1e6) throw ((y = []), new Error());
      }, !1);
  }
  return t;
}
function q(e) {
  if (!e.fn) return;
  J(e);
  const t = b;
  (W(e, f && f.running && f.sources.has(e) ? e.tValue : e.value, t),
    f &&
      !f.running &&
      f.sources.has(e) &&
      queueMicrotask(() => {
        X(() => {
          (f && (f.running = !0), (g = h = e), W(e, e.tValue, t), (g = h = null));
        }, !1);
      }));
}
function W(e, t, n) {
  let r;
  const s = h,
    i = g;
  g = h = e;
  try {
    r = e.fn(t);
  } catch (o) {
    return (
      e.pure &&
        (f && f.running
          ? ((e.tState = u), e.tOwned && e.tOwned.forEach(J), (e.tOwned = void 0))
          : ((e.state = u), e.owned && e.owned.forEach(J), (e.owned = null))),
      (e.updatedAt = n + 1),
      ne(o)
    );
  } finally {
    ((g = i), (h = s));
  }
  (!e.updatedAt || e.updatedAt <= n) &&
    (null != e.updatedAt && "observers" in e
      ? K(e, r, !0)
      : f && f.running && e.pure
        ? (f.sources.has(e) || (e.value = r), f.sources.add(e), (e.tValue = r))
        : (e.value = r),
    (e.updatedAt = n));
}
function z(e, t, n, r = u, s) {
  const i = {
    fn: e,
    state: r,
    updatedAt: null,
    owned: null,
    sources: null,
    sourceSlots: null,
    cleanups: null,
    value: t,
    owner: h,
    context: h ? h.context : null,
    pure: n,
  };
  if (
    (f && f.running && ((i.state = 0), (i.tState = r)),
    null === h ||
      (h !== c &&
        (f && f.running && h.pure
          ? h.tOwned
            ? h.tOwned.push(i)
            : (h.tOwned = [i])
          : h.owned
            ? h.owned.push(i)
            : (h.owned = [i]))),
    m && i.fn)
  ) {
    const e = i.fn,
      [t, n] = S(void 0, { equals: !1 }),
      r = m.factory(e, n);
    let s;
    P(() => r.dispose());
    const o = () =>
      (function (e) {
        if (f && f.running) return (e(), f.done);
        const t = g,
          n = h;
        return Promise.resolve().then(() => {
          let r;
          return (
            (g = t),
            (h = n),
            (p || F) &&
              ((r =
                f ||
                (f = {
                  sources: new Set(),
                  effects: [],
                  promises: new Set(),
                  disposed: new Set(),
                  queue: new Set(),
                  running: !0,
                })),
              r.done || (r.done = new Promise((e) => (r.resolve = e))),
              (r.running = !0)),
            X(e, !1),
            (g = h = null),
            r ? r.done : void 0
          );
        });
      })(n).then(() => {
        s && (s.dispose(), (s = void 0));
      });
    i.fn = (n) => (t(), f && f.running ? (s || (s = m.factory(e, o)), s.track(n)) : r.track(n));
  }
  return i;
}
function H(e) {
  const t = f && f.running;
  if (0 === (t ? e.tState : e.state)) return;
  if ((t ? e.tState : e.state) === l) return Z(e);
  if (e.suspense && O(e.suspense.inFallback)) return e.suspense.effects.push(e);
  const n = [e];
  for (; (e = e.owner) && (!e.updatedAt || e.updatedAt < b);) {
    if (t && f.disposed.has(e)) return;
    (t ? e.tState : e.state) && n.push(e);
  }
  for (let r = n.length - 1; r >= 0; r--) {
    if (((e = n[r]), t)) {
      let t = e,
        s = n[r + 1];
      for (; (t = t.owner) && t !== s;) if (f.disposed.has(t)) return;
    }
    if ((t ? e.tState : e.state) === u) q(e);
    else if ((t ? e.tState : e.state) === l) {
      const t = y;
      ((y = null), X(() => Z(e, n[0]), !1), (y = t));
    }
  }
}
function X(e, t) {
  if (y) return e();
  let n = !1;
  (t || (y = []), v ? (n = !0) : (v = []), b++);
  try {
    const t = e();
    return (
      (function (e) {
        y &&
          (p && f && f.running
            ? (function (e) {
                for (let t = 0; t < e.length; t++) {
                  const n = e[t],
                    r = f.queue;
                  r.has(n) ||
                    (r.add(n),
                    p(() => {
                      (r.delete(n),
                        X(() => {
                          ((f.running = !0), H(n));
                        }, !1),
                        f && (f.running = !1));
                    }));
                }
              })(y)
            : Y(y),
          (y = null));
        if (e) return;
        let t;
        if (f)
          if (f.promises.size || f.queue.size) {
            if (f.running)
              return ((f.running = !1), f.effects.push.apply(f.effects, v), (v = null), void _(!0));
          } else {
            const e = f.sources,
              n = f.disposed;
            (v.push.apply(v, f.effects), (t = f.resolve));
            for (const t of v) ("tState" in t && (t.state = t.tState), delete t.tState);
            ((f = null),
              X(() => {
                for (const e of n) J(e);
                for (const t of e) {
                  if (((t.value = t.tValue), t.owned))
                    for (let e = 0, n = t.owned.length; e < n; e++) J(t.owned[e]);
                  (t.tOwned && (t.owned = t.tOwned),
                    delete t.tValue,
                    delete t.tOwned,
                    (t.tState = 0));
                }
                _(!1);
              }, !1));
          }
        const n = v;
        ((v = null), n.length && X(() => a(n), !1));
        t && t();
      })(n),
      t
    );
  } catch (r) {
    (n || (v = null), (y = null), ne(r));
  }
}
function Y(e) {
  for (let t = 0; t < e.length; t++) H(e[t]);
}
function G(t) {
  let r,
    s = 0;
  for (r = 0; r < t.length; r++) {
    const e = t[r];
    e.user ? (t[s++] = e) : H(e);
  }
  if (e.context) {
    if (e.count) return (e.effects || (e.effects = []), void e.effects.push(...t.slice(0, s)));
    n();
  }
  for (
    !e.effects ||
      (!e.done && e.count) ||
      ((t = [...e.effects, ...t]), (s += e.effects.length), delete e.effects),
      r = 0;
    r < s;
    r++
  )
    H(t[r]);
}
function Z(e, t) {
  const n = f && f.running;
  n ? (e.tState = 0) : (e.state = 0);
  for (let r = 0; r < e.sources.length; r += 1) {
    const s = e.sources[r];
    if (s.sources) {
      const e = n ? s.tState : s.state;
      e === u ? s !== t && (!s.updatedAt || s.updatedAt < b) && H(s) : e === l && Z(s, t);
    }
  }
}
function Q(e) {
  const t = f && f.running;
  for (let n = 0; n < e.observers.length; n += 1) {
    const r = e.observers[n];
    (t ? r.tState : r.state) ||
      (t ? (r.tState = l) : (r.state = l), r.pure ? y.push(r) : v.push(r), r.observers && Q(r));
  }
}
function J(e) {
  let t;
  if (e.sources)
    for (; e.sources.length;) {
      const t = e.sources.pop(),
        n = e.sourceSlots.pop(),
        r = t.observers;
      if (r && r.length) {
        const e = r.pop(),
          s = t.observerSlots.pop();
        n < r.length && ((e.sourceSlots[s] = n), (r[n] = e), (t.observerSlots[n] = s));
      }
    }
  if (e.tOwned) {
    for (t = e.tOwned.length - 1; t >= 0; t--) J(e.tOwned[t]);
    delete e.tOwned;
  }
  if (f && f.running && e.pure) ee(e, !0);
  else if (e.owned) {
    for (t = e.owned.length - 1; t >= 0; t--) J(e.owned[t]);
    e.owned = null;
  }
  if (e.cleanups) {
    for (t = e.cleanups.length - 1; t >= 0; t--) e.cleanups[t]();
    e.cleanups = null;
  }
  f && f.running ? (e.tState = 0) : (e.state = 0);
}
function ee(e, t) {
  if ((t || ((e.tState = 0), f.disposed.add(e)), e.owned))
    for (let n = 0; n < e.owned.length; n++) ee(e.owned[n]);
}
function te(e) {
  return e instanceof Error
    ? e
    : new Error("string" == typeof e ? e : "Unknown error", { cause: e });
}
function ne(e, t = h) {
  const n = te(e);
  throw n;
}
function re(e) {
  if ("function" == typeof e && !e.length) return re(e());
  if (Array.isArray(e)) {
    const t = [];
    for (let n = 0; n < e.length; n++) {
      const r = re(e[n]);
      if (Array.isArray(r))
        if (r.length < 32768) t.push.apply(t, r);
        else for (let e = 0; e < r.length; e++) t.push(r[e]);
      else t.push(r);
    }
    return t;
  }
  return e;
}
function se(e, t) {
  return function (t) {
    let n;
    return (
      x(
        () => (n = O(() => ((h.context = { ...h.context, [e]: t.value }), B(() => t.children)))),
        void 0,
      ),
      n
    );
  };
}
var ie = Symbol("fallback");
function oe(e) {
  for (let t = 0; t < e.length; t++) e[t]();
}
function ae(e, t) {
  return O(() => e(t || {}));
}
function ue() {
  return !0;
}
var le = {
  get: (e, t, n) => (t === r ? n : e.get(t)),
  has: (e, t) => t === r || e.has(t),
  set: ue,
  deleteProperty: ue,
  getOwnPropertyDescriptor: (e, t) => ({
    configurable: !0,
    enumerable: !0,
    get: () => e.get(t),
    set: ue,
    deleteProperty: ue,
  }),
  ownKeys: (e) => e.keys(),
};
function ce(e) {
  return (e = "function" == typeof e ? e() : e) ? e : {};
}
function de() {
  for (let e = 0, t = this.length; e < t; ++e) {
    const t = this[e]();
    if (void 0 !== t) return t;
  }
}
function he(...e) {
  let t = !1;
  for (let s = 0; s < e.length; s++) {
    const n = e[s];
    ((t = t || (!!n && r in n)), (e[s] = "function" == typeof n ? ((t = !0), T(n)) : n));
  }
  if (s && t)
    return new Proxy(
      {
        get(t) {
          for (let n = e.length - 1; n >= 0; n--) {
            const r = ce(e[n])[t];
            if (void 0 !== r) return r;
          }
        },
        has(t) {
          for (let n = e.length - 1; n >= 0; n--) if (t in ce(e[n])) return !0;
          return !1;
        },
        keys() {
          const t = [];
          for (let n = 0; n < e.length; n++) t.push(...Object.keys(ce(e[n])));
          return [...new Set(t)];
        },
      },
      le,
    );
  const n = {},
    i = Object.create(null);
  for (let r = e.length - 1; r >= 0; r--) {
    const t = e[r];
    if (!t) continue;
    const s = Object.getOwnPropertyNames(t);
    for (let e = s.length - 1; e >= 0; e--) {
      const r = s[e];
      if ("__proto__" === r || "constructor" === r) continue;
      const o = Object.getOwnPropertyDescriptor(t, r);
      if (i[r]) {
        const e = n[r];
        e && (o.get ? e.push(o.get.bind(t)) : void 0 !== o.value && e.push(() => o.value));
      } else
        i[r] = o.get
          ? { enumerable: !0, configurable: !0, get: de.bind((n[r] = [o.get.bind(t)])) }
          : void 0 !== o.value
            ? o
            : void 0;
    }
  }
  const o = {},
    a = Object.keys(i);
  for (let r = a.length - 1; r >= 0; r--) {
    const e = a[r],
      t = i[e];
    t && t.get ? Object.defineProperty(o, e, t) : (o[e] = t ? t.value : void 0);
  }
  return o;
}
function fe(e, ...t) {
  const n = t.length;
  if (s && r in e) {
    const r = n > 1 ? t.flat() : t[0],
      s = t.map(
        (t) =>
          new Proxy(
            {
              get: (n) => (t.includes(n) ? e[n] : void 0),
              has: (n) => t.includes(n) && n in e,
              keys: () => t.filter((t) => t in e),
            },
            le,
          ),
      );
    return (
      s.push(
        new Proxy(
          {
            get: (t) => (r.includes(t) ? void 0 : e[t]),
            has: (t) => !r.includes(t) && t in e,
            keys: () => Object.keys(e).filter((e) => !r.includes(e)),
          },
          le,
        ),
      ),
      s
    );
  }
  const i = [];
  for (let r = 0; r <= n; r++) i[r] = {};
  for (const r of Object.getOwnPropertyNames(e)) {
    let s = n;
    for (let e = 0; e < t.length; e++)
      if (t[e].includes(r)) {
        s = e;
        break;
      }
    const o = Object.getOwnPropertyDescriptor(e, r);
    !o.get && !o.set && o.enumerable && o.writable && o.configurable
      ? (i[s][r] = o.value)
      : Object.defineProperty(i[s], r, o);
  }
  return i;
}
function pe(t) {
  let r, s;
  const i = (i) => {
    const o = e.context;
    if (o) {
      const [i, a] = S();
      (e.count || (e.count = 0),
        e.count++,
        (s || (s = t())).then((t) => {
          (!e.done && n(o), e.count--, a(() => t.default), n());
        }),
        (r = i));
    } else if (!r) {
      const [n] = (function (t, n, r) {
        let s, i, o;
        "function" == typeof n
          ? ((s = t), (i = n), (o = r || {}))
          : ((s = !0), (i = t), (o = n || {}));
        let a = null,
          u = d,
          l = null,
          c = !1,
          p = !1,
          m = "initialValue" in o,
          y = "function" == typeof s && T(s);
        const v = new Set(),
          [b, w] = (o.storage || S)(o.initialValue),
          [x, k] = S(void 0),
          [M, C] = S(void 0, { equals: !1 }),
          [E, P] = S(m ? "ready" : "unresolved");
        function R(e, t, n, r) {
          return (
            a === e &&
              ((a = null),
              void 0 !== r && (m = !0),
              (e !== u && t !== u) ||
                !o.onHydrated ||
                queueMicrotask(() => o.onHydrated(r, { value: t })),
              (u = d),
              f && e && c
                ? (f.promises.delete(e),
                  (c = !1),
                  X(() => {
                    ((f.running = !0), V(t, n));
                  }, !1))
                : V(t, n)),
            t
          );
        }
        function V(e, t) {
          X(() => {
            (void 0 === t && w(() => e),
              P(void 0 !== t ? "errored" : m ? "ready" : "unresolved"),
              k(t));
            for (const e of v.keys()) e.decrement();
            v.clear();
          }, !1);
        }
        function $() {
          const e = F && I(F),
            t = b(),
            n = x();
          if (void 0 !== n && !a) throw n;
          return (
            g &&
              !g.user &&
              e &&
              A(() => {
                (M(),
                  a &&
                    (e.resolved && f && c
                      ? f.promises.add(a)
                      : v.has(e) || (e.increment(), v.add(e))));
              }),
            t
          );
        }
        function j(e = !0) {
          if (!1 !== e && p) return;
          p = !1;
          const t = y ? y() : s;
          if (((c = f && f.running), null == t || !1 === t)) return void R(a, O(b));
          let n;
          f && a && f.promises.delete(a);
          const r =
            u !== d
              ? u
              : O(() => {
                  try {
                    return i(t, { value: b(), refetching: e });
                  } catch (r) {
                    n = r;
                  }
                });
          var o;
          if (void 0 === n)
            return (o = r) && "object" == typeof o && "then" in o
              ? ((a = r),
                "v" in r
                  ? (1 === r.s ? R(a, r.v, void 0, t) : R(a, void 0, te(r.v), t), r)
                  : ((p = !0),
                    queueMicrotask(() => (p = !1)),
                    X(() => {
                      (P(m ? "refreshing" : "pending"), C());
                    }, !1),
                    r.then(
                      (e) => R(r, e, void 0, t),
                      (e) => R(r, void 0, te(e), t),
                    )))
              : (R(a, r, void 0, t), r);
          R(a, void 0, te(n), t);
        }
        (e.context &&
          ((l = e.getNextContextId()),
          "initial" === o.ssrLoadFrom
            ? (u = o.initialValue)
            : e.load && e.has(l) && (u = e.load(l))),
          Object.defineProperties($, {
            state: { get: () => E() },
            error: { get: () => x() },
            loading: {
              get() {
                const e = E();
                return "pending" === e || "refreshing" === e;
              },
            },
            latest: {
              get() {
                if (!m) return $();
                const e = x();
                if (e && !a) throw e;
                return b();
              },
            },
          }));
        let _ = h;
        return (
          y ? A(() => ((_ = h), j(!1))) : j(!1),
          [$, { refetch: (e) => D(_, () => j(e)), mutate: w }]
        );
      })(() => (s || (s = t())).then((e) => e.default));
      r = n;
    }
    let a;
    return T(() =>
      (a = r())
        ? O(() => {
            if (!o || e.done) return a(i);
            const t = e.context;
            n(o);
            const r = a(i);
            return (n(t), r);
          })
        : "",
    );
  };
  return ((i.preload = () => s || ((s = t()).then((e) => (r = () => e.default)), s)), i);
}
var me = 0;
function ge() {
  return e.context ? e.getNextContextId() : "cl-" + me++;
}
var ye = (e) => `Stale read from <${e}>.`;
function ve(e) {
  const t = "fallback" in e && { fallback: () => e.fallback };
  return T(
    (function (e, t, n = {}) {
      let r = [],
        s = [],
        o = [],
        a = 0,
        u = t.length > 1 ? [] : null;
      return (
        P(() => oe(o)),
        () => {
          let l,
            c,
            d = e() || [],
            h = d.length;
          return (
            d[i],
            O(() => {
              let e, t, i, p, m, g, y, v, b;
              if (0 === h)
                (0 !== a && (oe(o), (o = []), (r = []), (s = []), (a = 0), u && (u = [])),
                  n.fallback &&
                    ((r = [ie]), (s[0] = w((e) => ((o[0] = e), n.fallback()))), (a = 1)));
              else if (0 === a) {
                for (s = new Array(h), c = 0; c < h; c++) ((r[c] = d[c]), (s[c] = w(f)));
                a = h;
              } else {
                for (
                  i = new Array(h),
                    p = new Array(h),
                    u && (m = new Array(h)),
                    g = 0,
                    y = Math.min(a, h);
                  g < y && r[g] === d[g];
                  g++
                );
                for (y = a - 1, v = h - 1; y >= g && v >= g && r[y] === d[v]; y--, v--)
                  ((i[v] = s[y]), (p[v] = o[y]), u && (m[v] = u[y]));
                for (e = new Map(), t = new Array(v + 1), c = v; c >= g; c--)
                  ((b = d[c]), (l = e.get(b)), (t[c] = void 0 === l ? -1 : l), e.set(b, c));
                for (l = g; l <= y; l++)
                  ((b = r[l]),
                    (c = e.get(b)),
                    void 0 !== c && -1 !== c
                      ? ((i[c] = s[l]), (p[c] = o[l]), u && (m[c] = u[l]), (c = t[c]), e.set(b, c))
                      : o[l]());
                for (c = g; c < h; c++)
                  c in i
                    ? ((s[c] = i[c]), (o[c] = p[c]), u && ((u[c] = m[c]), u[c](c)))
                    : (s[c] = w(f));
                ((s = s.slice(0, (a = h))), (r = d.slice(0)));
              }
              return s;
            })
          );
          function f(e) {
            if (((o[c] = e), u)) {
              const [e, n] = S(c);
              return ((u[c] = n), t(d[c], e));
            }
            return t(d[c]);
          }
        }
      );
    })(() => e.each, e.children, t || void 0),
  );
}
function be(e) {
  const t = e.keyed,
    n = T(() => e.when, void 0, void 0),
    r = t ? n : T(n, void 0, { equals: (e, t) => !e == !t });
  return T(
    () => {
      const s = r();
      if (s) {
        const i = e.children;
        return "function" == typeof i && i.length > 0
          ? O(() =>
              i(
                t
                  ? s
                  : () => {
                      if (!O(r)) throw ye("Show");
                      return n();
                    },
              ),
            )
          : i;
      }
      return e.fallback;
    },
    void 0,
    void 0,
  );
}
function we(e) {
  const t = B(() => e.children),
    n = T(() => {
      const e = t(),
        n = Array.isArray(e) ? e : [e];
      let r = () => {};
      for (let t = 0; t < n.length; t++) {
        const e = t,
          s = n[t],
          i = r,
          o = T(() => (i() ? void 0 : s.when), void 0, void 0),
          a = s.keyed ? o : T(o, void 0, { equals: (e, t) => !e == !t });
        r = () => i() || (a() ? [e, o, s] : void 0);
      }
      return r;
    });
  return T(
    () => {
      const t = n()();
      if (!t) return e.fallback;
      const [r, s, i] = t,
        o = i.children;
      return "function" == typeof o && o.length > 0
        ? O(() =>
            o(
              i.keyed
                ? s()
                : () => {
                    if (O(n)()?.[0] !== r) throw ye("Match");
                    return s();
                  },
            ),
          )
        : o;
    },
    void 0,
    void 0,
  );
}
function Se(e) {
  return e;
}
var Ae = N();
function xe(t) {
  let r,
    s,
    i,
    o,
    a,
    u = 0;
  const [l, c] = S(!1),
    d = L(),
    h = {
      increment: () => {
        1 === ++u && c(!0);
      },
      decrement: () => {
        0 === --u && c(!1);
      },
      inFallback: l,
      effects: [],
      resolved: !1,
    },
    f = $();
  if (e.context && e.load) {
    const t = e.getContextId();
    let r = e.load(t);
    if ((r && ("object" != typeof r || 1 !== r.s ? (i = r) : e.gather(t)), i && "$$f" !== i)) {
      const [r, u] = S(void 0, { equals: !1 });
      ((o = r),
        i.then(
          () => {
            if (e.done) return u();
            (e.gather(t), n(s), u(), n());
          },
          (e) => {
            ((a = e), u());
          },
        ));
    }
  }
  const p = I(Ae);
  let m;
  return (
    p && (r = p.register(h.inFallback)),
    P(() => m && m()),
    ae(d.Provider, {
      value: h,
      get children() {
        return T(() => {
          if (a) throw a;
          if (((s = e.context), o)) return (o(), void (o = void 0));
          s && "$$f" === i && n();
          const u = T(() => t.children);
          return T((e) => {
            const o = h.inFallback(),
              { showContent: a = !0, showFallback: l = !0 } = r ? r() : {};
            return (!o || (i && "$$f" !== i)) && a
              ? ((h.resolved = !0),
                m && m(),
                (m = s = i = void 0),
                (c = h.effects),
                v.push.apply(v, c),
                (c.length = 0),
                u())
              : l
                ? m
                  ? e
                  : w(
                      (e) => (
                        (m = e),
                        s && (n({ id: s.id + "F", count: 0 }), (s = void 0)),
                        t.fallback
                      ),
                      f,
                    )
                : void 0;
            var c;
          });
        });
      },
    })
  );
}
var ke = new Set([
    "className",
    "value",
    "readOnly",
    "noValidate",
    "formNoValidate",
    "isMap",
    "noModule",
    "playsInline",
    "adAuctionHeaders",
    "allowFullscreen",
    "browsingTopics",
    "defaultChecked",
    "defaultMuted",
    "defaultSelected",
    "disablePictureInPicture",
    "disableRemotePlayback",
    "preservesPitch",
    "shadowRootClonable",
    "shadowRootCustomElementRegistry",
    "shadowRootDelegatesFocus",
    "shadowRootSerializable",
    "sharedStorageWritable",
    "allowfullscreen",
    "async",
    "alpha",
    "autofocus",
    "autoplay",
    "checked",
    "controls",
    "default",
    "disabled",
    "formnovalidate",
    "hidden",
    "indeterminate",
    "inert",
    "ismap",
    "loop",
    "multiple",
    "muted",
    "nomodule",
    "novalidate",
    "open",
    "playsinline",
    "readonly",
    "required",
    "reversed",
    "seamless",
    "selected",
    "adauctionheaders",
    "browsingtopics",
    "credentialless",
    "defaultchecked",
    "defaultmuted",
    "defaultselected",
    "defer",
    "disablepictureinpicture",
    "disableremoteplayback",
    "preservespitch",
    "shadowrootclonable",
    "shadowrootcustomelementregistry",
    "shadowrootdelegatesfocus",
    "shadowrootserializable",
    "sharedstoragewritable",
  ]),
  Te = new Set(["innerHTML", "textContent", "innerText", "children"]),
  Me = Object.assign(Object.create(null), { className: "class", htmlFor: "for" }),
  Oe = Object.assign(Object.create(null), {
    class: "className",
    novalidate: { $: "noValidate", FORM: 1 },
    formnovalidate: { $: "formNoValidate", BUTTON: 1, INPUT: 1 },
    ismap: { $: "isMap", IMG: 1 },
    nomodule: { $: "noModule", SCRIPT: 1 },
    playsinline: { $: "playsInline", VIDEO: 1 },
    readonly: { $: "readOnly", INPUT: 1, TEXTAREA: 1 },
    adauctionheaders: { $: "adAuctionHeaders", IFRAME: 1 },
    allowfullscreen: { $: "allowFullscreen", IFRAME: 1 },
    browsingtopics: { $: "browsingTopics", IMG: 1 },
    defaultchecked: { $: "defaultChecked", INPUT: 1 },
    defaultmuted: { $: "defaultMuted", AUDIO: 1, VIDEO: 1 },
    defaultselected: { $: "defaultSelected", OPTION: 1 },
    disablepictureinpicture: { $: "disablePictureInPicture", VIDEO: 1 },
    disableremoteplayback: { $: "disableRemotePlayback", AUDIO: 1, VIDEO: 1 },
    preservespitch: { $: "preservesPitch", AUDIO: 1, VIDEO: 1 },
    shadowrootclonable: { $: "shadowRootClonable", TEMPLATE: 1 },
    shadowrootdelegatesfocus: { $: "shadowRootDelegatesFocus", TEMPLATE: 1 },
    shadowrootserializable: { $: "shadowRootSerializable", TEMPLATE: 1 },
    sharedstoragewritable: { $: "sharedStorageWritable", IFRAME: 1, IMG: 1 },
  });
var Ce = new Set([
    "beforeinput",
    "click",
    "dblclick",
    "contextmenu",
    "focusin",
    "focusout",
    "input",
    "keydown",
    "keyup",
    "mousedown",
    "mousemove",
    "mouseout",
    "mouseover",
    "mouseup",
    "pointerdown",
    "pointermove",
    "pointerout",
    "pointerover",
    "pointerup",
    "touchend",
    "touchmove",
    "touchstart",
  ]),
  Ee = { xlink: "http://www.w3.org/1999/xlink", xml: "http://www.w3.org/XML/1998/namespace" },
  Pe = (e) => T(() => e());
var Re = "_$DX_DELEGATE";
function Ve(e, t, n, r = {}) {
  let s;
  return (
    w((r) => {
      ((s = r), t === document ? e() : Be(t, e(), t.firstChild ? null : void 0, n));
    }, r.owner),
    () => {
      (s(), (t.textContent = ""));
    }
  );
}
function $e(e, t, n, r) {
  let s;
  const i = () => {
      const t = r
        ? document.createElementNS("http://www.w3.org/1998/Math/MathML", "template")
        : document.createElement("template");
      return (
        (t.innerHTML = e),
        n ? t.content.firstChild.firstChild : r ? t.firstChild : t.content.firstChild
      );
    },
    o = t
      ? () => O(() => document.importNode(s || (s = i()), !0))
      : () => (s || (s = i())).cloneNode(!0);
  return ((o.cloneNode = o), o);
}
function De(e, t, n) {
  Le(e) || (null == n ? e.removeAttribute(t) : e.setAttribute(t, n));
}
function Fe(e, t) {
  Le(e) || (null == t ? e.removeAttribute("class") : (e.className = t));
}
function je(e, t, n) {
  if (!t) return n ? De(e, "style") : t;
  const r = e.style;
  if ("string" == typeof t) return (r.cssText = t);
  let s, i;
  for (i in ("string" == typeof n && (r.cssText = n = void 0), n || (n = {}), t || (t = {}), n))
    (t[i] ?? r.removeProperty(i), delete n[i]);
  for (i in t) ((s = t[i]), s !== n[i] && (r.setProperty(i, s), (n[i] = s)));
  return n;
}
function _e(e, t, n) {
  null != n ? e.style.setProperty(t, n) : e.style.removeProperty(t);
}
function Ne(e, t = {}, n, r) {
  const s = {};
  return (
    r || x(() => (s.children = We(e, t.children, s.children))),
    x(() => "function" == typeof t.ref && Ie(t.ref, e)),
    x(() =>
      (function (e, t, n, r, s = {}, i = !1) {
        t || (t = {});
        for (const o in s)
          if (!(o in t)) {
            if ("children" === o) continue;
            s[o] = Ke(e, o, null, s[o], n, i, t);
          }
        for (const o in t) {
          if ("children" === o) {
            r || We(e, t.children);
            continue;
          }
          const a = t[o];
          s[o] = Ke(e, o, a, s[o], n, i, t);
        }
      })(e, t, n, !0, s, !0),
    ),
    s
  );
}
function Ie(e, t, n) {
  return O(() => e(t, n));
}
function Be(e, t, n, r) {
  if ((void 0 === n || r || (r = []), "function" != typeof t)) return We(e, t, r, n);
  x((r) => We(e, t(), r, n), r);
}
function Le(t) {
  return !!e.context && !e.done && (!t || t.isConnected);
}
function Ue(e, t, n) {
  const r = t.trim().split(/\s+/);
  for (let s = 0, i = r.length; s < i; s++) e.classList.toggle(r[s], n);
}
function Ke(e, t, n, r, s, i, o) {
  let a, u, l, c, d;
  if ("style" === t) return je(e, n, r);
  if ("classList" === t)
    return (function (e, t, n = {}) {
      const r = Object.keys(t || {}),
        s = Object.keys(n);
      let i, o;
      for (i = 0, o = s.length; i < o; i++) {
        const r = s[i];
        r && "undefined" !== r && !t[r] && (Ue(e, r, !1), delete n[r]);
      }
      for (i = 0, o = r.length; i < o; i++) {
        const s = r[i],
          o = !!t[s];
        s && "undefined" !== s && n[s] !== o && o && (Ue(e, s, !0), (n[s] = o));
      }
      return n;
    })(e, n, r);
  if (n === r) return r;
  if ("ref" === t) i || n(e);
  else if ("on:" === t.slice(0, 3)) {
    const s = t.slice(3);
    (r && e.removeEventListener(s, r, "function" != typeof r && r),
      n && e.addEventListener(s, n, "function" != typeof n && n));
  } else if ("oncapture:" === t.slice(0, 10)) {
    const s = t.slice(10);
    (r && e.removeEventListener(s, r, !0), n && e.addEventListener(s, n, !0));
  } else if ("on" === t.slice(0, 2)) {
    const s = t.slice(2).toLowerCase(),
      i = Ce.has(s);
    if (!i && r) {
      const t = Array.isArray(r) ? r[0] : r;
      e.removeEventListener(s, t);
    }
    (i || n) &&
      ((function (e, t, n, r) {
        if (r)
          Array.isArray(n) ? ((e[`$$${t}`] = n[0]), (e[`$$${t}Data`] = n[1])) : (e[`$$${t}`] = n);
        else if (Array.isArray(n)) {
          const r = n[0];
          e.addEventListener(t, (n[0] = (t) => r.call(e, n[1], t)));
        } else e.addEventListener(t, n, "function" != typeof n && n);
      })(e, s, n, i),
      i &&
        (function (e, t = window.document) {
          const n = t[Re] || (t[Re] = new Set());
          for (let r = 0, s = e.length; r < s; r++) {
            const s = e[r];
            n.has(s) || (n.add(s), t.addEventListener(s, qe));
          }
        })([s]));
  } else if ("attr:" === t.slice(0, 5)) De(e, t.slice(5), n);
  else if ("bool:" === t.slice(0, 5))
    !(function (e, t, n) {
      Le(e) || (n ? e.setAttribute(t, "") : e.removeAttribute(t));
    })(e, t.slice(5), n);
  else if (
    (d = "prop:" === t.slice(0, 5)) ||
    (l = Te.has(t)) ||
    (!s &&
      ((c = (function (e, t) {
        const n = Oe[e];
        return "object" == typeof n ? (n[t] ? n.$ : void 0) : n;
      })(t, e.tagName)) ||
        (u = ke.has(t)))) ||
    (a = e.nodeName.includes("-") || "is" in o)
  ) {
    if (d) ((t = t.slice(5)), (u = !0));
    else if (Le(e)) return n;
    "class" === t || "className" === t
      ? Fe(e, n)
      : !a || u || l
        ? (e[c || t] = n)
        : (e[((h = t), h.toLowerCase().replace(/-([a-z])/g, (e, t) => t.toUpperCase()))] = n);
  } else {
    const r = s && t.indexOf(":") > -1 && Ee[t.split(":")[0]];
    r
      ? (function (e, t, n, r) {
          Le(e) || (null == r ? e.removeAttributeNS(t, n) : e.setAttributeNS(t, n, r));
        })(e, r, t, n)
      : De(e, Me[t] || t, n);
  }
  var h;
  return n;
}
function qe(t) {
  if (e.registry && e.events && e.events.find(([e, n]) => n === t)) return;
  let n = t.target;
  const r = `$$${t.type}`,
    s = t.target,
    i = t.currentTarget,
    o = (e) => Object.defineProperty(t, "target", { configurable: !0, value: e }),
    a = () => {
      const e = n[r];
      if (e && !n.disabled) {
        const s = n[`${r}Data`];
        if ((void 0 !== s ? e.call(n, s, t) : e.call(n, t), t.cancelBubble)) return;
      }
      return (
        n.host && "string" != typeof n.host && !n.host._$host && n.contains(t.target) && o(n.host),
        !0
      );
    },
    u = () => {
      for (; a() && (n = n._$host || n.parentNode || n.host););
    };
  if (
    (Object.defineProperty(t, "currentTarget", { configurable: !0, get: () => n || document }),
    e.registry && !e.done && (e.done = _$HY.done = !0),
    t.composedPath)
  ) {
    const e = t.composedPath();
    o(e[0]);
    for (let t = 0; t < e.length - 2 && ((n = e[t]), a()); t++) {
      if (n._$host) {
        ((n = n._$host), u());
        break;
      }
      if (n.parentNode === i) break;
    }
  } else u();
  o(s);
}
function We(e, t, n, r, s) {
  const i = Le(e);
  if (i) {
    !n && (n = [...e.childNodes]);
    let t = [];
    for (let e = 0; e < n.length; e++) {
      const r = n[e];
      8 === r.nodeType && "!$" === r.data.slice(0, 2) ? r.remove() : t.push(r);
    }
    n = t;
  }
  for (; "function" == typeof n;) n = n();
  if (t === n) return n;
  const o = typeof t,
    a = void 0 !== r;
  if (((e = (a && n[0] && n[0].parentNode) || e), "string" === o || "number" === o)) {
    if (i) return n;
    if ("number" === o && (t = t.toString()) === n) return n;
    if (a) {
      let s = n[0];
      (s && 3 === s.nodeType ? s.data !== t && (s.data = t) : (s = document.createTextNode(t)),
        (n = Xe(e, n, r, s)));
    } else n = "" !== n && "string" == typeof n ? (e.firstChild.data = t) : (e.textContent = t);
  } else if (null == t || "boolean" === o) {
    if (i) return n;
    n = Xe(e, n, r);
  } else {
    if ("function" === o)
      return (
        x(() => {
          let s = t();
          for (; "function" == typeof s;) s = s();
          n = We(e, s, n, r);
        }),
        () => n
      );
    if (Array.isArray(t)) {
      const o = [],
        u = n && Array.isArray(n);
      if (ze(o, t, n, s)) return (x(() => (n = We(e, o, n, r, !0))), () => n);
      if (i) {
        if (!o.length) return n;
        if (void 0 === r) return (n = [...e.childNodes]);
        let t = o[0];
        if (t.parentNode !== e) return n;
        const s = [t];
        for (; (t = t.nextSibling) !== r;) s.push(t);
        return (n = s);
      }
      if (0 === o.length) {
        if (((n = Xe(e, n, r)), a)) return n;
      } else
        u
          ? 0 === n.length
            ? He(e, o, r)
            : (function (e, t, n) {
                let r = n.length,
                  s = t.length,
                  i = r,
                  o = 0,
                  a = 0,
                  u = t[s - 1].nextSibling,
                  l = null;
                for (; o < s || a < i;)
                  if (t[o] !== n[a]) {
                    for (; t[s - 1] === n[i - 1];) (s--, i--);
                    if (s === o) {
                      const t = i < r ? (a ? n[a - 1].nextSibling : n[i - a]) : u;
                      for (; a < i;) e.insertBefore(n[a++], t);
                    } else if (i === a) for (; o < s;) ((l && l.has(t[o])) || t[o].remove(), o++);
                    else if (t[o] === n[i - 1] && n[a] === t[s - 1]) {
                      const r = t[--s].nextSibling;
                      (e.insertBefore(n[a++], t[o++].nextSibling),
                        e.insertBefore(n[--i], r),
                        (t[s] = n[i]));
                    } else {
                      if (!l) {
                        l = new Map();
                        let e = a;
                        for (; e < i;) l.set(n[e], e++);
                      }
                      const r = l.get(t[o]);
                      if (null != r)
                        if (a < r && r < i) {
                          let u,
                            c = o,
                            d = 1;
                          for (; ++c < s && c < i && null != (u = l.get(t[c])) && u === r + d;) d++;
                          if (d > r - a) {
                            const s = t[o];
                            for (; a < r;) e.insertBefore(n[a++], s);
                          } else e.replaceChild(n[a++], t[o++]);
                        } else o++;
                      else t[o++].remove();
                    }
                  } else (o++, a++);
              })(e, n, o)
          : (n && Xe(e), He(e, o));
      n = o;
    } else if (t.nodeType) {
      if (i && t.parentNode) return (n = a ? [t] : t);
      if (Array.isArray(n)) {
        if (a) return (n = Xe(e, n, r, t));
        Xe(e, n, null, t);
      } else
        null != n && "" !== n && e.firstChild ? e.replaceChild(t, e.firstChild) : e.appendChild(t);
      n = t;
    }
  }
  return n;
}
function ze(e, t, n, r) {
  let s = !1;
  for (let i = 0, o = t.length; i < o; i++) {
    let o,
      a = t[i],
      u = n && n[e.length];
    if (null == a || !0 === a || !1 === a);
    else if ("object" == (o = typeof a) && a.nodeType) e.push(a);
    else if (Array.isArray(a)) s = ze(e, a, u) || s;
    else if ("function" === o)
      if (r) {
        for (; "function" == typeof a;) a = a();
        s = ze(e, Array.isArray(a) ? a : [a], Array.isArray(u) ? u : [u]) || s;
      } else (e.push(a), (s = !0));
    else {
      const t = String(a);
      u && 3 === u.nodeType && u.data === t ? e.push(u) : e.push(document.createTextNode(t));
    }
  }
  return s;
}
function He(e, t, n = null) {
  for (let r = 0, s = t.length; r < s; r++) e.insertBefore(t[r], n);
}
function Xe(e, t, n, r) {
  if (void 0 === n) return (e.textContent = "");
  const s = r || document.createTextNode("");
  if (t.length) {
    let r = !1;
    for (let i = t.length - 1; i >= 0; i--) {
      const o = t[i];
      if (s !== o) {
        const t = o.parentNode === e;
        r || i ? t && o.remove() : t ? e.replaceChild(s, o) : e.insertBefore(s, n);
      } else r = !0;
    }
  } else e.insertBefore(s, n);
  return [s];
}
var Ye = class extends Error {
    constructor(e) {
      (super(e),
        Object.defineProperty(this, "message", { enumerable: !1, value: e }),
        Object.defineProperty(this, "name", { enumerable: !1, value: this.constructor.name }),
        "captureStackTrace" in Error
          ? Error.captureStackTrace(this, this.constructor)
          : Object.defineProperty(this, "stack", {
              enumerable: !1,
              value: Error(e).stack,
              writable: !0,
              configurable: !0,
            }));
    }
  },
  Ge = class extends Ye {},
  Ze = class e extends Ge {
    constructor(e, t, n, r) {
      super(`${e}: expected ${t} to be ${n}, but got ${r}.`);
    }
    static assert(t, n, r, s, i) {
      if (!t) throw new e(n, r, s, i);
      return t;
    }
  },
  Qe = class extends Ge {
    constructor(e, t, n) {
      const r = e.toString(),
        s = t.map(({ name: e }) => e.toString());
      s.push(r);
      let i = `Could not resolve '${r}'.`;
      (n && (i += ` ${n}`), (i += "\n\n"), (i += `Resolution path: ${s.join(" -> ")}`), super(i));
    }
  },
  Je = class extends Ge {
    constructor(e, t) {
      let n = `Could not register '${e.toString()}'.`;
      (t && (n += ` ${t}`), super(n));
    }
  },
  et = "PROXY",
  tt = "CLASSIC",
  nt = "SINGLETON",
  rt = "TRANSIENT",
  st = "SCOPED";
function it(e) {
  const t = e.length;
  let n = 0,
    r = "EOF",
    s = "",
    i = 0,
    o = 0,
    a = 0;
  return {
    next: function (e = 0) {
      return ((i = e), u(), f());
    },
    done: function () {
      return "EOF" === r;
    },
  };
  function u() {
    for (s = "", r = "EOF"; ;) {
      if (n >= t) return (r = "EOF");
      const s = e.charAt(n);
      if (ot(s)) n++;
      else
        switch (s) {
          case "(":
            return (n++, o++, (r = s));
          case ")":
            return (n++, a++, (r = s));
          case "*":
          case ",":
            return (n++, (r = s));
          case "=":
            return (n++, 1 & i || c(), (r = s));
          case "/": {
            n++;
            const t = e.charAt(n);
            ("/" === t && (d((e) => "\n" === e, !0), n++),
              "*" === t &&
                (d((t) => {
                  const r = e.charAt(n + 1);
                  return "*" === t && "/" === r;
                }, !0),
                n++));
            break;
          }
          default:
            if (ct(s)) return (l(), r);
            n++;
        }
    }
  }
  function l() {
    const t = e.charAt(n),
      i = ++n;
    for (; dt(e.charAt(n));) n++;
    return (
      (s = "" + t + e.substring(i, n)),
      (r = "function" === s || "class" === s ? s : "ident"),
      "ident" !== r && (s = ""),
      s
    );
  }
  function c() {
    d((e) => {
      const t = o === a + 1;
      return !("," !== e || !t) || ("(" === e ? (o++, !1) : !(")" !== e || (a++, !t)));
    });
  }
  function d(t, r = !1) {
    for (; n < e.length;) {
      const s = e.charAt(n);
      if (t(s)) return;
      if (!r) {
        if (ot(s)) {
          n++;
          continue;
        }
        if (at(s)) {
          h();
          continue;
        }
      }
      n++;
    }
  }
  function h() {
    const t = e.charAt(n);
    for (n++; n < e.length;) {
      const r = e.charAt(n),
        s = e.charAt(n - 1);
      if (r === t && "\\" !== s) return void n++;
      ("`" === t &&
        "$" === e.charAt(n + 1) &&
        "{" === e.charAt(n + 2) &&
        ((n += 2), d((e) => "}" === e)),
        n++);
    }
  }
  function f() {
    return s ? { value: s, type: r } : { type: r };
  }
}
function ot(e) {
  switch (e) {
    case "\r":
    case "\n":
    case " ":
      return !0;
  }
  return !1;
}
function at(e) {
  switch (e) {
    case "'":
    case '"':
    case "`":
      return !0;
  }
  return !1;
}
var ut = /^[_$a-zA-Z\xA0-\uFFFF]$/,
  lt = /^[?._$a-zA-Z0-9\xA0-\uFFFF]$/;
function ct(e) {
  return ut.test(e);
}
function dt(e) {
  return lt.test(e);
}
function ht(e) {
  if ("function" != typeof e) return !1;
  const t = it(e.toString()),
    n = t.next();
  if ("class" === n.type) return !0;
  const r = t.next();
  return !("function" !== n.type || !r.value || r.value[0] !== r.value[0].toUpperCase());
}
function ft(e) {
  return "function" == typeof e;
}
var pt = Symbol("Awilix Resolver Config");
function mt(e) {
  return { resolve: () => e, isLeakSafe: !0 };
}
function gt(e, t) {
  if (!ft(e)) throw new Ze("asFunction", "fn", "function", e);
  return ((t = St({ lifetime: rt }, t, e[pt])), bt(vt({ resolve: kt(e), ...t })));
}
function yt(e, t) {
  if (!ft(e)) throw new Ze("asClass", "Type", "class", e);
  t = St({ lifetime: rt }, t, e[pt]);
  const n = kt(function (...t) {
    return Reflect.construct(e, t);
  }, e);
  return bt(vt({ ...t, resolve: n }));
}
function vt(e) {
  function t(e) {
    return vt({ ...this, lifetime: e });
  }
  function n(e) {
    return vt({ ...this, injectionMode: e });
  }
  return At(e, {
    setLifetime: t,
    inject: function (e) {
      return vt({ ...this, injector: e });
    },
    transient: wt(t, rt),
    scoped: wt(t, st),
    singleton: wt(t, nt),
    setInjectionMode: n,
    proxy: wt(n, et),
    classic: wt(n, tt),
  });
}
function bt(e) {
  return At(e, {
    disposer: function (e) {
      return bt({ ...this, dispose: e });
    },
  });
}
function wt(e, t) {
  return function () {
    return e.call(this, t);
  };
}
function St(e, ...t) {
  return Object.assign({}, e, ...t);
}
function At(e, t) {
  return { ...e, ...t };
}
function xt(e, t) {
  const n = t(e),
    r = ((s = [...Reflect.ownKeys(e.cradle), ...Reflect.ownKeys(n)]), Array.from(new Set(s)));
  var s;
  return new Proxy(
    {},
    {
      get: (t, r) =>
        r === Symbol.iterator
          ? function* () {
              for (const t in e.cradle) yield t;
              for (const e in n) yield e;
            }
          : r in n
            ? n[r]
            : e.resolve(r),
      ownKeys: () => r,
      getOwnPropertyDescriptor(e, t) {
        if (r.indexOf(t) > -1) return { enumerable: !0, configurable: !0 };
      },
    },
  );
}
function kt(e, t) {
  t || (t = e);
  const n = Tt(t);
  return function (t) {
    if ((this.injectionMode || t.options.injectionMode || et) !== tt)
      return e(this.injector ? xt(t, this.injector) : t.cradle);
    if (n.length > 0) {
      const r = this.injector
        ? (function (e, t) {
            return function (n, r) {
              return n in t ? t[n] : e.resolve(n, r);
            };
          })(t, this.injector(t))
        : t.resolve;
      return e(...n.map((e) => r(e.name, { allowUnregistered: e.optional })));
    }
    return e();
  };
}
function Tt(e) {
  const t = (function (e) {
    const { next: t, done: n } = it(e),
      r = [];
    let s = null;
    for (u(); !n();)
      switch (s.type) {
        case "class":
          if (!o()) return null;
          break;
        case "function": {
          const e = u();
          ("ident" !== e.type && "*" !== e.type) || u();
          break;
        }
        case "(":
          i();
          break;
        case ")":
          return r;
        case "ident": {
          const e = { name: s.value, optional: !1 };
          if ("async" === s.value) {
            const e = u();
            if (e && "=" !== e.type) break;
          }
          return (r.push(e), r);
        }
        default:
          throw l();
      }
    return r;
    function i() {
      let e = { name: "", optional: !1 };
      for (; !n();)
        switch ((u(), s.type)) {
          case "ident":
            e.name = s.value;
            break;
          case "=":
            e.optional = !0;
            break;
          case ",":
            (r.push(e), (e = { name: "", optional: !1 }));
            break;
          case ")":
            return void (e.name && r.push(e));
          default:
            throw l();
        }
    }
    function o() {
      for (; !n();) {
        if (a()) {
          if ((u(1), "(" !== s.type)) continue;
          return !0;
        }
        u(1);
      }
      return !1;
    }
    function a() {
      return "ident" === s.type && "constructor" === s.value;
    }
    function u(e = 0) {
      return ((s = t(e)), s);
    }
    function l() {
      return new SyntaxError(
        `Parsing parameter list, did not expect ${s.type} token${s.value ? ` (${s.value})` : ""}`,
      );
    }
  })(e.toString());
  if (!t) {
    const t = Object.getPrototypeOf(e);
    return "function" == typeof t && t !== Function.prototype ? Tt(t) : [];
  }
  return t;
}
var Mt = Symbol("familyTree"),
  Ot = Symbol("rollUpRegistrations");
function Ct(e = {}) {
  return Et(e);
}
function Et(e, t, n) {
  e = { injectionMode: et, strict: !1, ...e };
  const r = n ?? [],
    s = {},
    i = new Proxy(
      {},
      {
        get: (e, t) => p(t),
        set: (e, t) => {
          throw new Error(
            `Attempted setting property "${t}" on container cradle - this is not allowed.`,
          );
        },
        ownKeys: () => Array.from(i),
        getOwnPropertyDescriptor(e, t) {
          const n = c();
          if (Object.getOwnPropertyDescriptor(n, t)) return { enumerable: !0, configurable: !0 };
        },
      },
    ),
    o = {
      options: e,
      cradle: i,
      inspect: function () {
        return `[AwilixContainer (${t ? "scoped, " : ""}registrations: ${Object.keys(o.registrations).length})]`;
      },
      cache: new Map(),
      loadModules: () => {
        throw new Error("loadModules is not supported in the browser.");
      },
      createScope: function () {
        return Et(e, o, r);
      },
      register: function (n, r) {
        const i = (function (e, t) {
            const n = e;
            return "string" == typeof n || "symbol" == typeof n ? { [e]: t } : n;
          })(n, r),
          a = [...Object.keys(i), ...Object.getOwnPropertySymbols(i)];
        for (const o of a) {
          const n = i[o];
          if (e.strict && n.lifetime === nt && t)
            throw new Je(o, "Cannot register a singleton on a scoped container.");
          s[o] = n;
        }
        return o;
      },
      build: function (e, t) {
        if (e && e.resolve) return e.resolve(o);
        const n = "build",
          r = "targetOrResolver";
        return (
          Ze.assert(e, n, r, "a registration, function or class", e),
          Ze.assert("function" == typeof e, n, r, "a function or class", e),
          (ht(e) ? yt(e, t) : gt(e, t)).resolve(o)
        );
      },
      resolve: p,
      hasRegistration: function (e) {
        return !!f(e);
      },
      dispose: function () {
        const e = Array.from(o.cache.entries());
        return (
          o.cache.clear(),
          Promise.all(
            e.map(([, e]) => {
              const { resolver: t, value: n } = e,
                r = t;
              return r.dispose ? Promise.resolve().then(() => r.dispose(n)) : Promise.resolve();
            }),
          ).then(() => {})
        );
      },
      getRegistration: f,
      [Ot]: c,
      get registrations() {
        return c();
      },
    },
    a = t ? [o].concat(t[Mt]) : [o];
  o[Mt] = a;
  const u = (l = a)[l.length - 1];
  var l;
  return o;
  function c() {
    return { ...(t && t[Ot]()), ...s };
  }
  function* d() {
    const e = c();
    for (const t in e) yield t;
  }
  function h() {
    return Object.prototype.toString.call(i);
  }
  function f(e) {
    const n = s[e];
    return n || (t ? t.getRegistration(e) : null);
  }
  function p(t, n) {
    n = n || {};
    try {
      const s = f(t);
      if (r.some(({ name: e }) => e === t)) throw new Qe(t, r, "Cyclic dependencies detected.");
      if ("toJSON" === t) return h;
      if ("constructor" === t) return Ct;
      if (!s) {
        switch (t) {
          case "inspect":
          case "toString":
            return h;
          case Symbol.toStringTag:
            return "AwilixContainerCradle";
          case "then":
            return;
          case Symbol.iterator:
            return d;
        }
        if (n.allowUnregistered) return;
        throw new Qe(t, r);
      }
      const i = s.lifetime || rt;
      if (e.strict && !s.isLeakSafe) {
        const e = r.findIndex(({ lifetime: e }) => {
          return ((n = i), ((t = e) === nt && n !== nt) || (t === st && n === rt));
          var t, n;
        });
        if (e > -1)
          throw new Qe(
            t,
            r,
            `Dependency '${t.toString()}' has a shorter lifetime than its ancestor: '${r[e].name.toString()}'`,
          );
      }
      let a, l;
      switch ((r.push({ name: t, lifetime: i }), i)) {
        case rt:
          l = s.resolve(o);
          break;
        case nt:
          ((a = u.cache.get(t)),
            a
              ? (l = a.value)
              : ((l = s.resolve(e.strict ? u : o)), u.cache.set(t, { resolver: s, value: l })));
          break;
        case st:
          if (((a = o.cache.get(t)), void 0 !== a)) {
            l = a.value;
            break;
          }
          ((l = s.resolve(o)), o.cache.set(t, { resolver: s, value: l }));
          break;
        default:
          throw new Qe(t, r, `Unknown lifetime "${s.lifetime}"`);
      }
      return (r.pop(), l);
    } catch (s) {
      throw ((r.length = 0), s);
    }
  }
}
var Pt = Ct();
function Rt(e, t) {
  return e && e.length > 0 ? `${e}.${t}` : t;
}
function Vt(e, t) {
  switch (t) {
    case "error":
      console.error(e);
      break;
    case "warn":
      console.warn(e);
      break;
    case "info":
      console.info(e);
      break;
    case "debug":
      console.debug(e);
      break;
    default:
      console.warn("Unknown severity log type:", t);
  }
}
var $t = class {
    root;
    prefix;
    constructor(e = window.R.images, t) {
      ((this.root = e), (this.prefix = t));
    }
    read(e) {
      return this.readOr(e, () => {});
    }
    readOr(e, t, n = "silent") {
      const r = e.startsWith("R.images") ? e : Rt(this.prefix, e),
        s = (function (e, t) {
          const n = t.split(".");
          if (window.R && window.R.images) {
            const t = n[n.length - 1];
            if (!t) return;
            const r = n.slice(0, -1).reduce((e, t) => {
              if ("object" == typeof e?.[t]) return e[t];
            }, e);
            if (!r) return;
            return "function" == typeof r[t] ? r[t]() : void 0;
          }
          throw new Error("R class with images field is not defined");
        })(e.startsWith("R.images") ? window : this.root, r);
      return void 0 === s ? ("silent" !== n && Vt(`Resource not found: ${r}`, n), t()) : s;
    }
    readOrEmpty(e, t = "warn") {
      return this.readOr(e, () => "", t);
    }
    readOrThrow(e) {
      const t = this.read(e);
      if (void 0 === t) throw new Error(`Resource not found: ${this.prefix} ${e}`);
      return t;
    }
    has(e) {
      return void 0 !== this.read(e);
    }
  },
  Dt = (function (e) {
    return (
      (e.DayMonthNumeric = "dayMonthNumeric"),
      (e.DayMonthFull = "dayMonthFull"),
      (e.DayMonthFullTime = "dayMonthFullTime"),
      (e.DayMonthAbbreviated = "dayMonthAbbreviated"),
      (e.DayMonthAbbreviatedTime = "dayMonthAbbreviatedTime"),
      (e.ShortDate = "shortDate"),
      (e.ShortTime = "ShortTime"),
      (e.ShortDateTime = "ShortDateTime"),
      (e.FullDate = "fullDate"),
      (e.FullTime = "fullTime"),
      (e.FullDateTime = "fullDateTime"),
      e
    );
  })({}),
  Ft = { integral: 0, gold: 1 },
  jt = { fractional: 0, woZeroDigits: 1 },
  _t = Object.keys(Ft),
  Nt = Object.keys(jt);
var It = { full: Dt.FullTime, short: Dt.ShortTime };
function Bt(e) {
  const t = new Date(1e3 * e);
  return {
    year: t.getFullYear(),
    month: t.getMonth() + 1,
    hours: t.getHours(),
    minutes: t.getMinutes(),
    seconds: t.getSeconds(),
  };
}
var Lt = {
  isNumberFormat: function (e) {
    return e in Ft;
  },
  formatNumber: function (e, t) {
    return window.formatters.getNumberFormat(t, Ft[e]);
  },
  numberFormats: _t,
  isRealFormat: function (e) {
    return e in jt;
  },
  formatReal: function (e, t, n = 2) {
    return window.formatters.getRealFormat(t, jt[e], n);
  },
  realFormats: Nt,
  formatDateTime: function (e, t, n = !0) {
    return window.regionalDateTime.getRegionalDateTime(t, e, n);
  },
  dateTimeFormats: Dt,
  formatTime: function (e, t, n = !0) {
    return window.regionalDateTime.getRegionalDateTime(t, e, n);
  },
  timeFormats: Object.keys(It),
  formatRange: function (e, t) {
    const n = (function (e, t) {
        const n = e.year === t.year;
        var r, s;
        return [
          "datetime_formats",
          "dateRange",
          "dateWithYear",
          n ? "sameYear" : "differentYear",
          n && e.month === t.month ? "sameMonth" : "differentMonth",
          ((s = t),
          (r = e).hours === s.hours && r.minutes === s.minutes && r.seconds === s.seconds
            ? "sameTime"
            : "differentTime"),
        ].join(".");
      })(Bt(e), Bt(t)),
      r = Pt.resolve("strings");
    return {
      start: window.regionalDateTime.getFormattedDateTime(e, r.readOrEmpty(`${n}.start`), !0),
      end: window.regionalDateTime.getFormattedDateTime(t, r.readOrEmpty(`${n}.end`), !0),
    };
  },
  toUpperCase: (e) => window.systemLocale.toUpperCase(e),
  toLowerCase: (e) => window.systemLocale.toLowerCase(e),
};
function Ut(e, t, n) {
  const r = e.split("."),
    s = r[r.length - 1];
  if (!s) return;
  const i = r.slice(0, -1).reduce((e, t) => {
    if ("object" == typeof e?.[t]) return e[t];
  }, n);
  return i && "function" == typeof i[s] ? (t ? i[s](t) : i[s]()) : void 0;
}
var Kt = class {
  root;
  prefix;
  constructor(e = window.R.strings, t) {
    ((this.root = e), (this.prefix = t));
  }
  read(e) {
    return this.readOr(e, () => {});
  }
  readOr(e, t, n = "silent") {
    const r = e.startsWith("R.strings") ? e : Rt(this.prefix, e),
      s = Ut(r, void 0, e.startsWith("R.strings") ? window : this.root);
    return void 0 === s ? ("silent" !== n && Vt(`Resource not found: ${r}`, n), t()) : s;
  }
  readOrEmpty(e, t = "warn") {
    return this.readOr(e, () => "", t);
  }
  readOrThrow(e) {
    const t = e.startsWith("R.strings") ? e : Rt(this.prefix, e),
      n = Ut(t, void 0, e.startsWith("R.strings") ? window : this.root);
    if (void 0 === n) throw new Error(`Resource not found: ${t}`);
    return n;
  }
  plural(e, t) {
    return this.pluralOr(e, t, () => {});
  }
  pluralOr(e, t, n, r = "silent") {
    const s = e.startsWith("R.strings") ? e : Rt(this.prefix, e),
      i = Ut(s, t, e.startsWith("R.strings") ? window : this.root);
    return void 0 === i ? ("silent" !== r && Vt(`Resource not found: ${s}`, r), n()) : i;
  }
  pluralOrEmpty(e, t, n = "warn") {
    return this.pluralOr(e, t, () => "", n);
  }
};
var qt = class {
  root;
  prefix;
  constructor(e = window.R.videos, t) {
    ((this.root = e), (this.prefix = t));
  }
  read(e) {
    return this.readOr(e, () => {});
  }
  readOr(e, t, n = "silent") {
    const r = e.startsWith("R.videos") ? e : Rt(this.prefix, e),
      s = (function (e, t) {
        const n = t.split(".");
        if (window.R && window.R.videos) {
          const t = n[n.length - 1];
          if (!t) return;
          const r = n.slice(0, -1).reduce((e, t) => {
            if ("object" == typeof e?.[t]) return e[t];
          }, e);
          if (!r) return;
          return "function" == typeof r[t] ? r[t]() : void 0;
        }
        throw new Error("R class with videos field is not defined");
      })(e.startsWith("R.videos") ? window : this.root, r);
    return void 0 === s ? ("silent" !== n && Vt(`Resource not found: ${e}`, n), t()) : s;
  }
  readOrEmpty(e, t = "warn") {
    return this.readOr(e, () => "", t);
  }
  readOrThrow(e) {
    const t = this.read(e);
    if (void 0 === t) throw new Error(`Resource not found: ${e}`);
    return t;
  }
  has(e) {
    return void 0 !== this.read(e);
  }
};
Pt.register({
  strings: gt(() => new Kt()).singleton(),
  images: gt(() => new $t(window.R.images.gui.maps.icons)).singleton(),
  atlases: gt(() => new $t(window.R.atlases)).singleton(),
  videos: gt(() => new qt(window.R.videos)).singleton(),
  views: yt(
    class {
      read(e) {
        return e(window.R.views);
      }
    },
  ).singleton(),
  aliases: yt(
    class {
      read(e) {
        return e(window.R.aliases);
      }
    },
  ).singleton(),
  sounds: yt(
    class {
      play(e) {
        const t = window.R.sounds[e];
        "function" == typeof t
          ? engine.call("PlaySound", t.apply(window.R.sounds))
          : Vt(`Sound not found: ${e}`, "warn");
      }
    },
  ).singleton(),
  langCode: mt(R.strings.settings.LANGUAGE_CODE()),
  intl: mt(Lt),
});
var Wt = Symbol("store-raw"),
  zt = Symbol("store-node"),
  Ht = Symbol("store-has"),
  Xt = Symbol("store-self");
function Yt(e) {
  let t = e[r];
  if (!t && (Object.defineProperty(e, r, { value: (t = new Proxy(e, tn)) }), !Array.isArray(e))) {
    const n = Object.keys(e),
      r = Object.getOwnPropertyDescriptors(e),
      s = Object.getPrototypeOf(e),
      i =
        null !== s &&
        null !== e &&
        "object" == typeof e &&
        !Array.isArray(e) &&
        s !== Object.prototype;
    if (i) {
      const e = Object.getOwnPropertyDescriptors(s);
      (n.push(...Object.keys(e)), Object.assign(r, e));
    }
    for (let o = 0, a = n.length; o < a; o++) {
      const s = n[o];
      (i && "constructor" === s) ||
        (r[s].get &&
          Object.defineProperty(e, s, {
            configurable: !0,
            enumerable: r[s].enumerable,
            get: r[s].get.bind(t),
          }));
    }
  }
  return t;
}
function Gt(e) {
  let t;
  return (
    null != e &&
    "object" == typeof e &&
    (e[r] || !(t = Object.getPrototypeOf(e)) || t === Object.prototype || Array.isArray(e))
  );
}
function Zt(e, t = new Set()) {
  let n, r, s, i;
  if ((n = null != e && e[Wt])) return n;
  if (!Gt(e) || t.has(e)) return e;
  if (Array.isArray(e)) {
    Object.isFrozen(e) ? (e = e.slice(0)) : t.add(e);
    for (let n = 0, i = e.length; n < i; n++) ((s = e[n]), (r = Zt(s, t)) !== s && (e[n] = r));
  } else {
    Object.isFrozen(e) ? (e = Object.assign({}, e)) : t.add(e);
    const n = Object.keys(e),
      o = Object.getOwnPropertyDescriptors(e);
    for (let a = 0, u = n.length; a < u; a++)
      ((i = n[a]), o[i].get || ((s = e[i]), (r = Zt(s, t)) !== s && (e[i] = r)));
  }
  return e;
}
function Qt(e, t) {
  let n = e[t];
  return (n || Object.defineProperty(e, t, { value: (n = Object.create(null)) }), n);
}
function Jt(e, t, n) {
  if (e[t]) return e[t];
  const [r, s] = S(n, { equals: !1, internal: !0 });
  return ((r.$ = s), (e[t] = r));
}
function en(e) {
  V() && Jt(Qt(e, zt), Xt)();
}
var tn = {
  get(e, t, n) {
    if (t === Wt) return e;
    if (t === r) return n;
    if (t === i) return (en(e), n);
    const s = Qt(e, zt),
      o = s[t];
    let a = o ? o() : e[t];
    if (t === zt || t === Ht || "__proto__" === t) return a;
    if (!o) {
      const n = Object.getOwnPropertyDescriptor(e, t);
      !V() ||
        ("function" == typeof a && !e.hasOwnProperty(t)) ||
        (n && n.get) ||
        (a = Jt(s, t, a)());
    }
    return Gt(a) ? Yt(a) : a;
  },
  has: (e, t) =>
    t === Wt ||
    t === r ||
    t === i ||
    t === zt ||
    t === Ht ||
    "__proto__" === t ||
    (V() && Jt(Qt(e, Ht), t)(), t in e),
  set: () => !0,
  deleteProperty: () => !0,
  ownKeys: function (e) {
    return (en(e), Reflect.ownKeys(e));
  },
  getOwnPropertyDescriptor: function (e, t) {
    const n = Reflect.getOwnPropertyDescriptor(e, t);
    return n && !n.get && n.configurable && t !== r && t !== zt
      ? (delete n.value, delete n.writable, (n.get = () => e[r][t]), n)
      : n;
  },
};
function nn(e, t, n, r = !1) {
  if ("__proto__" === t) return;
  if (!r && e[t] === n) return;
  const s = e[t],
    i = e.length;
  void 0 === n
    ? (delete e[t], e[Ht] && e[Ht][t] && void 0 !== s && e[Ht][t].$())
    : ((e[t] = n), e[Ht] && e[Ht][t] && void 0 === s && e[Ht][t].$());
  let o,
    a = Qt(e, zt);
  if (((o = Jt(a, t, s)) && o.$(() => n), Array.isArray(e) && e.length !== i)) {
    for (let t = e.length; t < i; t++) (o = a[t]) && o.$();
    (o = Jt(a, "length", i)) && o.$(e.length);
  }
  (o = a[Xt]) && o.$();
}
function rn(e, t) {
  const n = Object.keys(t);
  for (let r = 0; r < n.length; r += 1) {
    const s = n[r];
    sn(s) || nn(e, s, t[s]);
  }
}
function sn(e) {
  return "__proto__" === e || "constructor" === e || "prototype" === e;
}
function on(e, t, n = []) {
  let r,
    s = e;
  if (t.length > 1) {
    r = t.shift();
    const i = typeof r,
      o = Array.isArray(e);
    if ("string" === i && ("__proto__" === r || (t.length > 1 && sn(r)))) return;
    if (Array.isArray(r)) {
      for (let s = 0; s < r.length; s++) on(e, [r[s]].concat(t), n);
      return;
    }
    if (o && "function" === i) {
      for (let s = 0; s < e.length; s++) r(e[s], s) && on(e, [s].concat(t), n);
      return;
    }
    if (o && "object" === i) {
      const { from: s = 0, to: i = e.length - 1, by: o = 1 } = r;
      for (let r = s; r <= i; r += o) on(e, [r].concat(t), n);
      return;
    }
    if (t.length > 1) return void on(e[r], t, [r].concat(n));
    ((s = e[r]), (n = [r].concat(n)));
  }
  let i = t[0];
  ("function" == typeof i && ((i = i(s, n)), i === s)) ||
    (void 0 === r && null == i) ||
    ((i = Zt(i)), void 0 === r || (Gt(s) && Gt(i) && !Array.isArray(i)) ? rn(s, i) : nn(e, r, i));
}
function an(...[e, t]) {
  const n = Zt(e || {}),
    r = Array.isArray(n);
  return [
    Yt(n),
    function (...e) {
      M(() => {
        r && 1 === e.length
          ? (function (e, t) {
              if (("function" == typeof t && (t = t(e)), (t = Zt(t)), Array.isArray(t))) {
                if (e === t) return;
                let n = 0,
                  r = t.length;
                for (; n < r; n++) {
                  const r = t[n];
                  e[n] !== r && nn(e, n, r);
                }
                nn(e, "length", r);
              } else rn(e, t);
            })(n, e[0])
          : on(n, e);
      });
    },
  ];
}
var un = Symbol("store-root");
function ln(e) {
  return "__proto__" === e || "constructor" === e || "prototype" === e;
}
function cn(e, t, n, r, s) {
  if (ln(n)) return;
  const i = t[n];
  if (e === i) return;
  const o = Array.isArray(e);
  if (n !== un && (!Gt(e) || !Gt(i) || o !== Array.isArray(i) || (s && e[s] !== i[s])))
    return void nn(t, n, e);
  if (o) {
    if (e.length && i.length && (!r || (s && e[0] && null != e[0][s]))) {
      let t, n, o, a, u, l, c, d;
      for (
        o = 0, a = Math.min(i.length, e.length);
        o < a && (i[o] === e[o] || (s && i[o] && e[o] && i[o][s] && i[o][s] === e[o][s]));
        o++
      )
        cn(e[o], i, o, r, s);
      const h = new Array(e.length),
        f = new Map();
      for (
        a = i.length - 1, u = e.length - 1;
        a >= o &&
        u >= o &&
        (i[a] === e[u] || (s && i[a] && e[u] && i[a][s] && i[a][s] === e[u][s]));
        a--, u--
      )
        h[u] = i[a];
      if (o > u || o > a) {
        for (n = o; n <= u; n++) nn(i, n, e[n]);
        for (; n < e.length; n++) (nn(i, n, h[n]), cn(e[n], i, n, r, s));
        return void (i.length > e.length && nn(i, "length", e.length));
      }
      for (c = new Array(u + 1), n = u; n >= o; n--)
        ((l = e[n]),
          (d = s && l ? l[s] : l),
          (t = f.get(d)),
          (c[n] = void 0 === t ? -1 : t),
          f.set(d, n));
      for (t = o; t <= a; t++)
        ((l = i[t]),
          (d = s && l ? l[s] : l),
          (n = f.get(d)),
          void 0 !== n && -1 !== n && ((h[n] = i[t]), (n = c[n]), f.set(d, n)));
      for (n = o; n < e.length; n++)
        n in h ? (nn(i, n, h[n]), cn(e[n], i, n, r, s)) : nn(i, n, e[n]);
    } else for (let t = 0, n = e.length; t < n; t++) cn(e[t], i, t, r, s);
    return void (i.length > e.length && nn(i, "length", e.length));
  }
  const a = Object.keys(e);
  for (let l = 0, c = a.length; l < c; l++) ln(a[l]) || cn(e[a[l]], i, a[l], r, s);
  const u = Object.keys(i);
  for (let l = 0, c = u.length; l < c; l++) void 0 === e[u[l]] && nn(i, u[l], void 0);
}
function dn(e, t = {}) {
  const { merge: n, key: r = "id" } = t,
    s = Zt(e);
  return (e) => {
    if (!Gt(e) || !Gt(s)) return s;
    const t = cn(s, { [un]: e }, un, n, r);
    return void 0 === t ? e : t;
  };
}
function hn(e) {
  var t,
    n,
    r = "";
  if ("string" == typeof e || "number" == typeof e) r += e;
  else if ("object" == typeof e)
    if (Array.isArray(e)) {
      var s = e.length;
      for (t = 0; t < s; t++) e[t] && (n = hn(e[t])) && (r && (r += " "), (r += n));
    } else for (n in e) e[n] && (r && (r += " "), (r += n));
  return r;
}
function fn() {
  for (var e, t, n = 0, r = "", s = arguments.length; n < s; n++)
    (e = arguments[n]) && (t = hn(e)) && (r && (r += " "), (r += t));
  return r;
}
var pn = {
  linear: (e) => e,
  easeInQuad: (e) => e * e,
  easeOutQuad: (e) => e * (2 - e),
  easeInOutQuad: (e) => (e < 0.5 ? 2 * e * e : (4 - 2 * e) * e - 1),
  easeInCubic: (e) => e * e * e,
  easeOutCubic: (e) => --e * e * e + 1,
  easeInOutCubic: (e) => (e < 0.5 ? 4 * e * e * e : (e - 1) * (2 * e - 2) * (2 * e - 2) + 1),
  easeInQuart: (e) => e * e * e * e,
  easeOutQuart: (e) => 1 - --e * e * e * e,
  easeInOutQuart: (e) => (e < 0.5 ? 8 * e * e * e * e : 1 - 8 * --e * e * e * e),
  easeInQuint: (e) => e * e * e * e * e,
  easeOutQuint: (e) => 1 + --e * e * e * e * e,
  easeInOutQuint: (e) => (e < 0.5 ? 16 * e * e * e * e * e : 1 + 16 * --e * e * e * e * e),
  easeInCirc: (e) => 1 - Math.sqrt(1 - Math.pow(e, 2)),
  easeOutCirc: (e) => Math.sqrt(1 - Math.pow(e - 1, 2)),
  easeInOutSine: (e) => (1 - Math.cos(Math.PI * e)) / 2,
  easeInOutCirc(e) {
    const t = Math.sqrt,
      n = Math.pow;
    return e < 0.5 ? (1 - t(1 - n(2 * e, 2))) / 2 : (t(1 - n(-2 * e + 2, 2)) + 1) / 2;
  },
  reverseEaseInOutCirc: (e) => 1 - pn.easeInOutCirc(1 - e),
  easeOutBack: (e) => 1 + 2.70158 * Math.pow(e - 1, 3) + 1.70158 * Math.pow(e - 1, 2),
  bezier: (e, t, n, r) => (s) =>
    (1 - s) * (1 - s) * (1 - s) * e +
    3 * (1 - s) * (1 - s) * s * t +
    3 * (1 - s) * s * s * n +
    s * s * s * r,
  cubicBezier: (e, t, n, r) => (s) => {
    const i = (function (e, t, n, r = 1e-5) {
      let s = e;
      for (let i = 0; i < 8; i++) {
        const i = mn(s, t, n) - e;
        if (Math.abs(i) < r) return s;
        const o = gn(s, t, n);
        if (Math.abs(o) < r) break;
        s -= i / o;
      }
      return s;
    })(s, e, n);
    return 3 * t * (1 - i) ** 2 * i + 3 * r * (1 - i) * i ** 2 + i ** 3;
  },
};
function mn(e, t, n) {
  return 3 * t * (1 - e) ** 2 * e + 3 * n * (1 - e) * e ** 2 + e ** 3;
}
function gn(e, t, n) {
  return 9 * t * (1 - e) ** 2 + 6 * (n - t) * (1 - e) * e + 3 * (1 - n) * e ** 2;
}
function yn(e) {
  return function (t, n) {
    switch (arguments.length) {
      case 1:
        return function (n) {
          return e(t, n);
        };
      case 2:
        return e(t, n);
    }
  };
}
var vn = Symbol("Duration");
function bn(e) {
  return { [vn]: vn, value: e, unit: "millis" };
}
bn(0);
var wn = {
  millis: (e) => e,
  seconds: (e) => 1e3 * e,
  minutes: (e) => 1e3 * e * 60,
  hours: (e) => 1e3 * e * 60 * 60,
  days: (e) => 1e3 * e * 60 * 60 * 24,
  weeks: (e) => 1e3 * e * 60 * 60 * 24 * 7,
};
function Sn(e) {
  return (0, wn[e.unit])(e.value);
}
(yn(function (e, t) {
  return bn(Sn(e) + Sn(t));
}),
  yn(function (e, t) {
    return bn(Sn(e) - Sn(t));
  }),
  yn(function (e, t) {
    return bn(Sn(e) * t);
  }),
  yn(function (e, t) {
    return bn(Sn(e) / t);
  }),
  yn(function (e, t) {
    return Sn(e) - Sn(t);
  }),
  yn(function (e, t) {
    return Sn(e) === Sn(t);
  }),
  yn(function (e, t) {
    return Sn(e) > Sn(t);
  }),
  yn(function (e, t) {
    return Sn(e) >= Sn(t);
  }),
  yn(function (e, t) {
    return Sn(e) < Sn(t);
  }),
  yn(function (e, t) {
    return Sn(e) <= Sn(t);
  }),
  Date.now());
var An = (e) => e.replace(/&nbsp;/g, " ");
function xn(e, t) {
  return e.replace(/\{\w+\}/g, (e) => String(t[e.slice(1, -1)]));
}
function kn(e) {
  return (t) => (
    engine.on(e, t),
    () => {
      engine.off(e, t);
    }
  );
}
function Tn(e) {
  viewEnv.setTrackMouseOnStage(e);
}
(kn("clientResized"), kn("self.onScaleUpdated"), kn("clientMinimized"));
var Mn = { down: kn("mousedown"), up: kn("mouseup"), move: kn("mousemove") };
!(function () {
  const e = { listeners: 0, enabled: !0, initialized: !1 };
  function t() {
    e.enabled && Tn(!1);
  }
  function n() {
    e.enabled && Tn(!0);
  }
  function r() {
    e.enabled
      ? e.listeners < 1
        ? ((e.initialized = !1),
          document.body.removeEventListener("mouseenter", t),
          document.body.removeEventListener("mouseleave", n),
          Tn(!1))
        : e.initialized ||
          ((e.initialized = !0),
          document.body.addEventListener("mouseenter", t),
          document.body.addEventListener("mouseleave", n))
      : Tn(!1);
  }
  ["down", "up", "move"].reduce(
    (t, n) => (
      (t[n] = (function (t) {
        return (n) => {
          e.listeners += 1;
          const s = `mouse${t}`,
            i = Mn[t]((e) => n([e, "outside"]));
          function o(e) {
            n([e, "inside"]);
          }
          return (
            window.addEventListener(s, o),
            r(),
            () => {
              (i(), window.removeEventListener(s, o), (e.listeners -= 1), r());
            }
          );
        };
      })(n)),
      t
    ),
    {},
  );
})();
function On(e) {
  engine.call("PlaySound", e);
}
var Cn = { highlight: "highlight", click: "play", yes1: "yes1" },
  En = { ...Object.keys(Cn).reduce((e, t) => ((e[t] = () => On(Cn[t])), e), {}), sound: On },
  Pn =
    ((() => {
      let e = 0;
    })(),
    { notReady: 0, ready: 1, showing: 2, shown: 3, hiding: 4, hidden: 5 });
(kn("self.onTextureFrozen"),
  kn("self.onTextureReady"),
  kn("self.onDomBuilt"),
  kn("self.onLoaded"),
  (() => {
    const e = new Set(),
      t = (t, n) => {
        for (const r of e.values())
          if (r(t)) {
            n.value = !1;
            break;
          }
      };
  })(),
  kn("self.onShowingStatusChanged"),
  kn("self.onFocusChanged"),
  kn("self.onPaddingsUpdated"),
  kn("children.onAdded"),
  kn("children.onLoaded"),
  kn("children.onRemoved"),
  kn("children.onAttached"),
  kn("children.onTextureReady"),
  kn("children.requestPosition"));
function Rn() {
  return window.subViews.ids();
}
var Vn = { type: "added" },
  $n = { type: "removed" },
  Dn = new Map();
function Fn(e) {
  e.forEach((e) => {
    const t = Dn.get(e);
    t && t.forEach((e) => e(Vn));
  });
}
function jn(e) {
  e.forEach((e) => {
    const t = Dn.get(e);
    t && t.forEach((e) => e($n));
  });
}
var _n = (() => {
  let e = !1;
  return function () {
    if (e && 0 === Dn.size)
      return (
        engine.off("subViews.onAdded", Fn),
        engine.off("subViews.onRemoved", jn),
        void (e = !1)
      );
    !1 === e &&
      Dn.size > 0 &&
      (engine.on("subViews.onAdded", Fn), engine.on("subViews.onRemoved", jn), (e = !0));
  };
})();
function Nn(e, t) {
  return (
    (function (e) {
      const t = Dn.get(e);
      if (t) return t;
      const n = new Set();
      return (Dn.set(e, n), n);
    })(e).add(t),
    _n(),
    () => {
      !(function (e, t) {
        const n = Dn.get(e);
        n ? (n.delete(t), n.size || Dn.delete(e), _n()) : console.error(`No subscribers for ${e}`);
      })(e, t);
    }
  );
}
function In(e) {
  return viewEnv.pxToRem(e);
}
function Bn(e) {
  return viewEnv.remToPx(e);
}
Object.keys(Pn).reduce((e, t) => ((e[t] = () => viewEnv.getShowingStatus() === Pn[t]), e), {});
var Ln = () => window.viewEnv.getGameTime(),
  Un = window.sharedLayout,
  Kn = () => Un.getNodes(),
  qn = "layoutNodeUpdated",
  Wn = "layoutNodeRemoved";
function zn(e) {
  const t = { callbacks: new Map(), callbackId: void 0 };
  function n(e, ...n) {
    const r = t.callbacks.get(e);
    if (r) for (let t = 0; t < r.length; t++) r[t](...n);
  }
  return function (r, s) {
    void 0 === t.callbackId && (t.callbackId = engine.on(e, n));
    const i = (function (e) {
      const n = t.callbacks.get(e);
      if (n) return n;
      const r = [];
      return (t.callbacks.set(e, r), r);
    })(r);
    return (
      -1 === i.indexOf(s) && i.push(s),
      () =>
        (function (r, s) {
          const i = t.callbacks.get(r);
          if (!i) return console.warn(`Can't unsubscribe ${r} because no subscribers was found`);
          const o = i.indexOf(s);
          if (o < 0)
            return console.warn(`Can't unsubscribe ${String(r)} because callback was not found`);
          (i.splice(o, 1),
            0 === i.length && t.callbacks.delete(r),
            0 === t.callbacks.size &&
              void 0 !== t.callbackId &&
              (engine.off(e, n), (t.callbackId = void 0)));
        })(r, s)
    );
  };
}
var Hn = { nodeAdded: zn("layoutNodeAdded"), nodeUpdated: zn(qn), nodeRemoved: zn(Wn) };
function Xn(e, t, n, r, s, i, o, a, u) {
  switch (arguments.length) {
    case 1:
      return e;
    case 2:
      return t(e);
    case 3:
      return n(t(e));
    case 4:
      return r(n(t(e)));
    case 5:
      return s(r(n(t(e))));
    case 6:
      return i(s(r(n(t(e)))));
    case 7:
      return o(i(s(r(n(t(e))))));
    case 8:
      return a(o(i(s(r(n(t(e)))))));
    case 9:
      return u(a(o(i(s(r(n(t(e))))))));
    default: {
      let e = arguments[0];
      for (let t = 1; t < arguments.length; t++) e = arguments[t](e);
      return e;
    }
  }
}
function Yn(e, t, n, r, s, i, o, a, u) {
  switch (arguments.length) {
    case 1:
      return e;
    case 2:
      return function () {
        return t(e.apply(this, arguments));
      };
    case 3:
      return function () {
        return n(t(e.apply(this, arguments)));
      };
    case 4:
      return function () {
        return r(n(t(e.apply(this, arguments))));
      };
    case 5:
      return function () {
        return s(r(n(t(e.apply(this, arguments)))));
      };
    case 6:
      return function () {
        return i(s(r(n(t(e.apply(this, arguments))))));
      };
    case 7:
      return function () {
        return o(i(s(r(n(t(e.apply(this, arguments)))))));
      };
    case 8:
      return function () {
        return a(o(i(s(r(n(t(e.apply(this, arguments))))))));
      };
    case 9:
      return function () {
        return u(a(o(i(s(r(n(t(e.apply(this, arguments)))))))));
      };
  }
}
var Gn = class {
  listeners = new Set();
  on(e) {
    return (this.listeners.add(e), () => this.off(e));
  }
  off(e) {
    this.listeners.delete(e);
  }
  emit(e) {
    this.listeners.forEach((t) => t(e));
  }
};
function Zn(e, t = []) {
  return "object" != typeof e || null === e
    ? e
    : new Proxy(e, {
        get: (e, n) => ("function" == typeof e[n] ? e[n].bind(e) : Zn(e[n], [...t, n])),
      });
}
var Qn = (e) => (0 === e ? window : window.subViews.get(e));
function Jn(
  {
    initializer: e = !0,
    rootId: t = 0,
    getRoot: n = "true" === {}.PUBLIC_DEBUG_MODEL_ACCESS ? Yn(Qn, Zn) : Qn,
    context: r = "model",
  } = {},
  { name: s = "DataLayer" } = {},
) {
  const i = new Map(),
    o = { subscribersNotified: new Gn() },
    a = engine.whenReady.then(() => {
      function e(e, t, n) {
        (n.forEach((n) => {
          const r = i.get(n);
          void 0 !== r && r(e, t);
        }),
          o.subscribersNotified.emit());
      }
      const t = [];
      return (
        engine.on("viewEnv.onDataChanged", e),
        t.push(() => engine.off("viewEnv.onDataChanged", e)),
        () => {
          t.forEach((e) => e());
        }
      );
    });
  function u() {
    try {
      const e = n(t);
      return r.split(".").reduce((e, t) => e[t], e);
    } catch (e) {
      throw new Error(`Failure get root of ${s}. Root id: ${t}. Context: ${r}`);
    }
  }
  const l = (e) => {
    const n = u();
    if ("string" != typeof e || 0 === e.length) return n;
    try {
      return e.split(".").reduce((e, t) => {
        if (!(t in e)) throw new Error(`Key "${t}" doesn't exists in part of model`);
        const n = e[t];
        return "function" == typeof n ? n.bind(e) : n;
      }, n);
    } catch (i) {
      throw new Error(`Failure readByPath in ${s}. Root id: ${t}. Context: ${r}:\n${i}\n`);
    }
  };
  function c(e) {
    viewEnv.removeDataChangedCallback(e, t)
      ? i.delete(e)
      : console.error("Can't remove callback by id:", e);
  }
  return {
    subscribe: (n, s) => {
      const o = (function (e, t, n) {
        return viewEnv.addDataChangedCallback(e, t, n);
      })("string" == typeof s ? `${r}.${s}` : r, t, !0);
      return (i.set(o, n), e && n(l(s), []), o);
    },
    readByPath: l,
    readSafeByPath: (e) => {
      const t = u();
      return "string" != typeof e || 0 === e.length
        ? t
        : e.split(".").reduce((e, t) => {
            const n = e?.[t];
            return "function" == typeof n ? n.bind(e) : n;
          }, t);
    },
    createCallback: (e, t) => {
      const n = l(t);
      return (...t) => {
        n(e(...t));
      };
    },
    createCallbackNoArgs: (e) => {
      const t = l(e);
      return () => {
        t();
      };
    },
    dispose: function () {
      if (0 === t || Rn().includes(t)) for (const e of i.keys()) c(e);
      a.then((e) => e());
    },
    unsubscribe: c,
    events: o,
  };
}
var er = (e, t, n) => (n < e ? e : n > t ? t : n),
  tr = new Set(["number", "string", "boolean", "bigint", "undefined"]),
  nr = new Set(["number", "string", "boolean", "bigint"]),
  rr = new Set(["Dict"]);
function sr(e, { shallow: t = !0, depth: n = 0, maxDepth: r = 32 } = {}) {
  const s = e,
    i = typeof e;
  if (n > r) throw new Error(`Too deeply nested to copy. Max is ${r}.`);
  if (tr.has(i)) return s;
  if ("function" === i) return;
  if (null === s) return s;
  const o = { depth: n + 1, maxDepth: r };
  if (Array.isArray(s)) return s.map((e) => sr(e, o));
  if ("object" === i) {
    const r = s.constructor?.name ?? "UNKNOWN";
    if ("CoherentArrayProxy" === r) return e.map((e) => sr(e.value, o));
    if ("Dict" === r) return;
    if ("UNKNOWN" === r) return;
    if (r.includes(":ViewModel:") || "Object" === r) {
      if (t && 0 === n) {
        const e = {};
        for (const t in s) {
          const n = s[t];
          nr.has(typeof n) && (e[t] = n);
        }
        return e;
      }
      {
        const e = {};
        for (const t in s) {
          const n = s[t],
            r = n?.constructor?.name ?? "UNKNOWN";
          rr.has(r) || "function" == typeof n || (e[t] = sr(n, o));
        }
        return e;
      }
    }
    const i = {};
    for (const e of Object.keys(s)) "function" != typeof s[e] && (i[e] = sr(s[e], o));
    return i;
  }
  return (console.error("Incorrect value to clone model", s), s);
}
function ir(e) {
  return { r: (e >> 16) & 255, g: (e >> 8) & 255, b: 255 & e };
}
function or(e) {
  return "#" + (e >>> 0).toString(16).padStart(6, "0");
}
function ar(e, t, n) {
  ((e /= 255), (t /= 255), (n /= 255));
  const r = Math.max(e, t, n),
    s = Math.min(e, t, n),
    i = r - s;
  let o = 0;
  const a = (r + s) / 2,
    u = 0 === i ? 0 : i / (1 - Math.abs(2 * a - 1));
  if (0 !== i) {
    switch (r) {
      case e:
        o = ((t - n) / i) % 6;
        break;
      case t:
        o = (n - e) / i + 2;
        break;
      case n:
        o = (e - t) / i + 4;
    }
    ((o *= 60), o < 0 && (o += 360));
  }
  return { h: o, s: u, l: a };
}
function ur(e, t, n) {
  return (
    n < 0 && (n += 1),
    n > 1 && (n -= 1),
    n < 1 / 6 ? e + 6 * (t - e) * n : n < 0.5 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e
  );
}
function lr(e) {
  Number.isFinite(e) ||
    (console.error("@wg/toolkit hueRotateToColorMatrix: Invalid argument 'deg': ", e), (e = 0));
  const t = (e * Math.PI) / 180,
    n = Math.cos(t),
    r = Math.sin(t);
  return [
    0.213 + 0.787 * n - 0.213 * r,
    0.715 - 0.715 * n - 0.715 * r,
    0.072 - 0.072 * n + 0.928 * r,
    0,
    0,
    0.213 - 0.213 * n + 0.143 * r,
    0.715 + 0.285 * n + 0.14 * r,
    0.072 - 0.072 * n - 0.283 * r,
    0,
    0,
    0.213 - 0.213 * n - 0.787 * r,
    0.715 - 0.715 * n + 0.715 * r,
    0.072 + 0.928 * n + 0.072 * r,
    0,
    0,
    0,
    0,
    0,
    1,
    0,
  ].join(", ");
}
var cr = { ally: 4572210, enemy: 13369344, platoon: 16762880 };
function dr(e) {
  return `--colorblind-${e}-correction`;
}
function hr(e) {
  const { r: t, g: n, b: r } = ir(e);
  return ar(t, n, r).h;
}
var fr = ["ally", "enemy", "platoon"];
function pr(e = {}) {
  const t = { ally: 0, enemy: 0, platoon: 0 },
    n = { ally: 0, enemy: 0, platoon: 0 },
    r = { ally: 0, enemy: 0, platoon: 0 },
    s = { ally: "", enemy: "", platoon: "" };
  function i(e) {
    return s[e];
  }
  return (
    fr.forEach((i) => {
      const o = cr[i],
        a = e[i] ?? o;
      ((t[i] = hr(o)), (n[i] = hr(a)), (r[i] = n[i] - t[i]), (s[i] = lr(r[i])));
    }),
    {
      hex: function (e, t) {
        const { r: n, g: s, b: i } = ir(t),
          o = ar(n, s, i);
        return (function ({ r: e, g: t, b: n }) {
          return (e << 16) | (t << 8) | n;
        })(
          (function (e, t, n) {
            let r, s, i;
            if (((e = ((e % 360) + 360) % 360), (e /= 360), 0 === t)) r = s = i = n;
            else {
              const o = n < 0.5 ? n * (1 + t) : n + t - n * t,
                a = 2 * n - o;
              ((r = ur(a, o, e + 1 / 3)), (s = ur(a, o, e)), (i = ur(a, o, e - 1 / 3)));
            }
            const o = (e) => Math.min(1, Math.max(0, e));
            return {
              r: Math.round(255 * o(r)),
              g: Math.round(255 * o(s)),
              b: Math.round(255 * o(i)),
            };
          })(o.h + r[e], o.s, o.l),
        );
      },
      matrix: function (e, t) {
        return lr(n[e] - hr(t));
      },
      cssVarName: dr,
      cssVarValue: i,
      cssVarsStyle: function (e) {
        const t = {};
        return (
          (e ?? fr).forEach((e) => {
            t[dr(e)] = i(e);
          }),
          t
        );
      },
      hexNumToStr: or,
    }
  );
}
function mr() {}
function gr(e) {
  return e;
}
function yr(e, t) {
  return e.reduce((e, n) => ({ ...e, [`${t}_${n}`.toUpperCase()]: `${t}${n}` }), {});
}
("symbol" != typeof Symbol.dispose &&
  Object.defineProperty(Symbol, "dispose", { value: Symbol.for("dispose") }),
  "symbol" != typeof Symbol.asyncDispose &&
    Object.defineProperty(Symbol, "asyncDispose", { value: Symbol.for("asyncDispose") }),
  (function () {
    if (!self.fetch) {
      ((o.prototype.append = function (e, t) {
        ((e = s(e)), (t = i(t)));
        var n = this.map[e];
        (n || ((n = []), (this.map[e] = n)), n.push(t));
      }),
        (o.prototype.delete = function (e) {
          delete this.map[s(e)];
        }),
        (o.prototype.get = function (e) {
          var t = this.map[s(e)];
          return t ? t[0] : null;
        }),
        (o.prototype.getAll = function (e) {
          return this.map[s(e)] || [];
        }),
        (o.prototype.has = function (e) {
          return this.map.hasOwnProperty(s(e));
        }),
        (o.prototype.set = function (e, t) {
          this.map[s(e)] = [i(t)];
        }),
        (o.prototype.forEach = function (e) {
          var t = this;
          Object.getOwnPropertyNames(this.map).forEach(function (n) {
            e(n, t.map[n]);
          });
        }));
      var e =
          "FileReader" in self &&
          "Blob" in self &&
          (function () {
            try {
              return (new Blob(), !0);
            } catch (e) {
              return !1;
            }
          })(),
        t = "FormData" in self,
        n = ["DELETE", "GET", "HEAD", "OPTIONS", "POST", "PUT"],
        r = !(
          "undefined" == typeof window ||
          !window.ActiveXObject ||
          (window.XMLHttpRequest && new XMLHttpRequest().dispatchEvent)
        );
      (c.call(d.prototype),
        c.call(p.prototype),
        (self.Headers = o),
        (self.Request = d),
        (self.Response = p),
        (self.fetch = function (t, n) {
          var s;
          return (
            (s = d.prototype.isPrototypeOf(t) && !n ? t : new d(t, n)),
            new fetch.Promise(function (t, n) {
              var i = (function () {
                return r && !/^(get|post|head|put|delete|options)$/i.test(this.method)
                  ? ((this.usingActiveXhr = !0), new ActiveXObject("Microsoft.XMLHTTP"))
                  : new XMLHttpRequest();
              })();
              function o() {
                if (4 === i.readyState) {
                  var e = 1223 === i.status ? 204 : i.status;
                  if (e < 100 || e > 599) n(new TypeError("Network request failed"));
                  else {
                    var r = {
                      status: e,
                      statusText: i.statusText,
                      headers: f(i),
                      url:
                        "responseURL" in i
                          ? i.responseURL
                          : /^X-Request-URL:/m.test(i.getAllResponseHeaders())
                            ? i.getResponseHeader("X-Request-URL")
                            : void 0,
                    };
                    t(new p("response" in i ? i.response : i.responseText, r));
                  }
                }
              }
              ("cors" === s.credentials && (i.withCredentials = !0),
                (i.onreadystatechange = o),
                self.usingActiveXhr ||
                  ((i.onload = o),
                  (i.onerror = function () {
                    n(new TypeError("Network request failed"));
                  })),
                i.open(s.method, s.url, !0),
                "responseType" in i && e && (i.responseType = "blob"),
                s.headers.forEach(function (e, t) {
                  t.forEach(function (t) {
                    i.setRequestHeader(e, t);
                  });
                }),
                i.send(void 0 === s._bodyInit ? null : s._bodyInit));
            })
          );
        }),
        (fetch.Promise = self.Promise),
        (self.fetch.polyfill = !0));
    }
    function s(e) {
      if (("string" != typeof e && (e = e.toString()), /[^a-z0-9\-#$%&'*+.\^_`|~]/i.test(e)))
        throw new TypeError("Invalid character in header field name");
      return e.toLowerCase();
    }
    function i(e) {
      return ("string" != typeof e && (e = e.toString()), e);
    }
    function o(e) {
      this.map = {};
      var t = this;
      e instanceof o
        ? e.forEach(function (e, n) {
            n.forEach(function (n) {
              t.append(e, n);
            });
          })
        : e &&
          Object.getOwnPropertyNames(e).forEach(function (n) {
            t.append(n, e[n]);
          });
    }
    function a(e) {
      if (e.bodyUsed) return fetch.Promise.reject(new TypeError("Already read"));
      e.bodyUsed = !0;
    }
    function u(e) {
      return new fetch.Promise(function (t, n) {
        ((e.onload = function () {
          t(e.result);
        }),
          (e.onerror = function () {
            n(e.error);
          }));
      });
    }
    function l(e) {
      var t = new FileReader();
      return (t.readAsArrayBuffer(e), u(t));
    }
    function c() {
      return (
        (this.bodyUsed = !1),
        (this._initBody = function (n) {
          if (((this._bodyInit = n), "string" == typeof n)) this._bodyText = n;
          else if (e && Blob.prototype.isPrototypeOf(n)) this._bodyBlob = n;
          else if (t && FormData.prototype.isPrototypeOf(n)) this._bodyFormData = n;
          else {
            if (n) throw new Error("unsupported BodyInit type");
            this._bodyText = "";
          }
        }),
        e
          ? ((this.blob = function () {
              var e = a(this);
              if (e) return e;
              if (this._bodyBlob) return fetch.Promise.resolve(this._bodyBlob);
              if (this._bodyFormData) throw new Error("could not read FormData body as blob");
              return fetch.Promise.resolve(new Blob([this._bodyText]));
            }),
            (this.arrayBuffer = function () {
              return this.blob().then(l);
            }),
            (this.text = function () {
              var e,
                t,
                n = a(this);
              if (n) return n;
              if (this._bodyBlob)
                return ((e = this._bodyBlob), (t = new FileReader()).readAsText(e), u(t));
              if (this._bodyFormData) throw new Error("could not read FormData body as text");
              return fetch.Promise.resolve(this._bodyText);
            }))
          : (this.text = function () {
              var e = a(this);
              return e || fetch.Promise.resolve(this._bodyText);
            }),
        t &&
          (this.formData = function () {
            return this.text().then(h);
          }),
        (this.json = function () {
          return this.text().then(function (e) {
            return JSON.parse(e);
          });
        }),
        this
      );
    }
    function d(e, t) {
      var r, s;
      if (
        ((t = t || {}),
        (this.url = e),
        (this.credentials = t.credentials || "omit"),
        (this.headers = new o(t.headers)),
        (this.method = ((r = t.method || "GET"), (s = r.toUpperCase()), n.indexOf(s) > -1 ? s : r)),
        (this.mode = t.mode || null),
        (this.referrer = null),
        ("GET" === this.method || "HEAD" === this.method) && t.body)
      )
        throw new TypeError("Body not allowed for GET or HEAD requests");
      this._initBody(t.body);
    }
    function h(e) {
      var t = new FormData();
      return (
        e
          .trim()
          .split("&")
          .forEach(function (e) {
            if (e) {
              var n = e.split("="),
                r = n.shift().replace(/\+/g, " "),
                s = n.join("=").replace(/\+/g, " ");
              t.append(decodeURIComponent(r), decodeURIComponent(s));
            }
          }),
        t
      );
    }
    function f(e) {
      var t = new o();
      return (
        e
          .getAllResponseHeaders()
          .trim()
          .split("\n")
          .forEach(function (e) {
            var n = e.trim().split(":"),
              r = n.shift().trim(),
              s = n.join(":").trim();
            t.append(r, s);
          }),
        t
      );
    }
    function p(e, t) {
      (t || (t = {}),
        this._initBody(e),
        (this.type = "default"),
        (this.url = null),
        (this.status = t.status),
        (this.ok = this.status >= 200 && this.status < 300),
        (this.statusText = t.statusText),
        (this.headers = t.headers instanceof o ? t.headers : new o(t.headers)),
        (this.url = t.url || ""));
    }
  })());
var vr,
  br = {
    NONE: "NONE",
    ...((vr = [
      "Escape",
      "Enter",
      "Space",
      "Delete",
      "Backspace",
      "Tab",
      "Home",
      "Slash",
      "Backslash",
      "Period",
      "Comma",
      "Quote",
      "Semicolon",
      "Insert",
      "End",
      "Minus",
    ]),
    vr.reduce((e, t) => ({ ...e, [`${t}`.toUpperCase()]: t }), {})),
    ...yr(
      [
        "A",
        "B",
        "C",
        "D",
        "E",
        "F",
        "G",
        "H",
        "I",
        "J",
        "K",
        "L",
        "M",
        "N",
        "O",
        "P",
        "Q",
        "R",
        "S",
        "T",
        "U",
        "V",
        "W",
        "X",
        "Y",
        "Z",
      ],
      "Key",
    ),
    ...yr(["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"], "Digit"),
    ...yr(["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"], "NumPad"),
    ...yr(["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"], "F"),
    ...yr(["Multiply", "Divide", "Add", "Subtract", "Decimal"], "Numpad"),
    ...yr(["Left", "Right", "Up", "Down"], "Arrow"),
    ...yr(["Up", "Down"], "Page"),
    ...yr(["Left", "Right"], "Bracket"),
  };
new Set(Object.values(br));
function wr(e, t) {
  e || console.error(t || "Assertion failed");
}
function Sr(e, t, n) {
  return "function" == typeof t
    ? Ar(0, e, t)
    : (wr(void 0 !== n, "fn must be defined"), Ar(e, t, n));
}
function Ar(e, t, n) {
  const r = new Array(t - e);
  for (let s = e; s < t; s++) r[s] = n(s);
  return r;
}
wr.log = function (e, t) {
  e || console.error(t || "Assertion failed");
};
["ko", "no"].includes(Pt.resolve("langCode"));
function xr(e) {
  return function (t) {
    const n = (function (e) {
        const [t, n] = S(!1);
        return (
          k(() => {
            (n(Rn().includes(e())),
              P(
                Nn(e(), (e) => {
                  n("added" === e.type);
                }),
              ));
          }),
          t
        );
      })(() => {
        const e = t.initialOptions?.rootId;
        return "number" != typeof e
          ? (console.warn("You've forgotten the rootId option pass"), -1)
          : e;
      }),
      [r, s] = fe(t, ["fallback"]);
    return ae(be, {
      get when() {
        return n();
      },
      get fallback() {
        return r.fallback;
      },
      get children() {
        return ae(e, s);
      },
    });
  };
}
var kr = new (class {
  queue = [];
  isScheduled = !1;
  notify(e) {
    (this.queue.push(e),
      this.isScheduled ||
        ((this.isScheduled = !0),
        setTimeout(() => {
          this.flush();
        }, 0)));
  }
  flush() {
    const e = this.queue.splice(0, this.queue.length);
    ((this.isScheduled = !1),
      e.length > 0 &&
        M(() => {
          for (let t = 0; t < e.length; t++) e[t]();
        }));
  }
})();
function Tr(e, t) {
  const { obj: n, update: r } = (function (e) {
      const t = Object.keys(e).filter((t) => {
          const n = e[t];
          return "object" != typeof n && "function" != typeof n;
        }),
        n = t.reduce((t, n) => {
          const [r, s] = S(e[n]);
          return ((t[n] = r), (t[n].set = s), t);
        }, {});
      return {
        obj: n,
        update: function (e) {
          for (let r = 0; r < t.length; r++) {
            const s = t[r];
            n[s].set(e[s]);
          }
        },
      };
    })(e.readByPath(t)),
    s = e.subscribe((e) => kr.notify(() => r(e)), t);
  return (P(() => e.unsubscribe(s)), n);
}
var Mr = { shallow: !1 },
  Or = { key: null, merge: !0 };
function Cr(e, t) {
  const [n, r] = an(sr(e.readByPath(t), Mr));
  let s,
    i = !1;
  const o = e.subscribe((e) => {
    ((s = sr(e, Mr)),
      i ||
        ((i = !0),
        kr.notify(() => {
          const e = s;
          ((s = void 0), (i = !1), r(dn(e, Or)));
        })));
  }, t);
  return (P(() => e.unsubscribe(o)), n);
}
function Er(e) {
  return (t) => {
    const n = N();
    return [
      function (e) {
        return ae(n.Provider, {
          get value() {
            return t(Jn(e.initialOptions, { name: t.name }));
          },
          get children() {
            return e.children;
          },
        });
      },
      function () {
        const t = I(n);
        return (wr(void 0 !== t, `Can't get datalayer model ${e} without provider`), t);
      },
      function () {
        return I(n);
      },
    ];
  };
}
var Pr = (e) => (t) =>
  (function (e, t) {
    return function (n) {
      const r = T(() => ({ ...t(), ...n.initialOptions }));
      return ae(
        e,
        he(n, {
          get initialOptions() {
            return r();
          },
        }),
      );
    };
  })(t, e);
function Rr(e, t) {
  return () => {
    const n = I(e);
    if (void 0 === n) throw new Error(`Can't use context of ${t} without wrapping via provider`);
    return n;
  };
}
!(function () {
  const e = (t = window.model, { depth: n = 16, convertArrays: r = !0 } = {}) => {
    if (n < 0)
      return (
        console.warn(
          "Depth limit has been reached.\n                You can change the limit with second argument.\n                Use _showModel(model, { depth = <number> }) for this. 16 is default.",
        ),
        "Depth limit has been reached"
      );
    if (null === t) return null;
    switch (typeof t) {
      case "number":
      case "string":
      case "boolean":
      case "bigint":
      case "undefined":
        return t;
      case "function":
        return "function";
      case "object": {
        const s = { depth: n - 1, convertArrays: r },
          i = t.constructor?.name ?? "UNKNOWN";
        switch (!0) {
          case i.includes("CoherentArrayProxy"):
            return [...t.values()].map((t) => e(s.convertArrays ? t.value : t, s));
          case "Dict" === i:
            return [...t.entries()].reduce((t, [n, r]) => ((t[n] = e(r, s)), t), {
              $$type: "Dict",
            });
          case "UNKNOWN" === i:
            return "UNKNOWN_TYPE";
          case i.includes("ViewModel"):
          default: {
            const n = {};
            for (const r in t) Object.prototype.hasOwnProperty.call(t, r) && (n[r] = e(t[r], s));
            return n;
          }
        }
      }
      default:
        return `Unknown: ${String(t)}`;
    }
  };
  ((window._showModel = e),
    (window._debugs = {
      subViews: function () {
        const t = {};
        for (const n of window.subViews.ids()) {
          const r = window.subViews.get(n);
          t[n] = {
            id: n,
            uid: r.uid,
            path: r.path,
            get model() {
              return e(r.model);
            },
          };
        }
        return t;
      },
      showModel: e,
      showModelById: (t) => e(window.subViews.get(t).model),
    }));
})();
var Vr =
  window?.engine?.whenReady ??
  Promise.resolve().then(() => {
    document.documentElement.setAttribute("lang", Pt.resolve("langCode"));
  });
function $r(e, t, n, r) {
  if (t) return (r && viewEnv.useUserBackground(!0), Ve(n ? () => D(n, e) : e, t));
  console.warn("Root was not found", t);
}
async function Dr(
  e,
  { root: t = null, owner: n = null, awaitReady: r = !0, useUserBackground: s = !0 } = {},
) {
  return (r && (await Vr), $r(e, t, n, s));
}
function Fr(e, { anchor: t, updateAnchor: n = gr, position: r = "inject", owner: s = null } = {}) {
  if (!t) return;
  s = s ?? $();
  const i = (function (e, t, n) {
      if ("inject" === n) return t(e);
      const r = t(document.createElement("div"));
      switch (n) {
        case "append":
          e.appendChild(r);
          break;
        case "prepend":
          e.prepend(r);
          break;
        case "before":
          e.before(r);
          break;
        case "after":
          e.after(r);
      }
      return r;
    })(t, n, r),
    o = $r(e, i, s, !0);
  s &&
    D(s, () =>
      P(function () {
        (o?.(), "inject" !== r && i.remove());
      }),
    );
}
var jr = N(null);
function _r(e) {
  const [t, n] = S(e.initialOverrides ?? {}),
    r = T(() => pr(t()));
  k(() => {
    e.applyToRoot &&
      P(
        (function (e) {
          const t = e.cssVarsStyle(),
            n = document.documentElement;
          return (
            Object.entries(t).forEach(([e, t]) => {
              n.style.setProperty(e, t);
            }),
            () => {
              Object.keys(t).forEach((e) => {
                n.style.removeProperty(e);
              });
            }
          );
        })(r()),
      );
  });
  const s = {
    overrides: t,
    colors: r,
    hex: (e, t) => r().hex(e, t),
    matrix: (e, t) => r().matrix(e, t),
    asColorMatrix: (e, t) => `coh-color-matrix(${r().matrix(e, t)})`,
    hexAsStr: (e, t) => or(r().hex(e, t)),
    hexAsRgb: (e, t) => ir(r().hex(e, t)),
    hexAsRgbStr(e, t) {
      return `${((n = r().hex(e, t)) >> 16) & 255}, ${(n >> 8) & 255}, ${255 & n}`;
      var n;
    },
    setOverride(e, t) {
      n((n) =>
        (function (e, t, n) {
          if (null === n) {
            if (!(t in e)) return e;
            const n = { ...e };
            return (delete n[t], n);
          }
          return { ...e, [t]: n };
        })(n, e, t),
      );
    },
    setOverrides(e) {
      n(e);
    },
  };
  return ae(jr.Provider, {
    value: s,
    get children() {
      return e.children;
    },
  });
}
var Nr = $e("<img>"),
  Ir = {
    background:
      "linear-gradient(45deg, #ccc 25%, transparent 25%),\nlinear-gradient(-45deg, #ccc 25%, transparent 25%),\nlinear-gradient(45deg, transparent 75%, #ccc 75%),\nlinear-gradient(-45deg, transparent 75%, #ccc 75%)",
    "background-size": "20rem 20rem",
    "background-position": "0 0, 0 10rem, 10rem -10rem, -10rem 0rem",
    "background-color": "#000",
  },
  Br = () => {};
function Lr(e) {
  const [t, n] = fe(e, ["path", "images", "unknownStyle", "style", "width", "height"]),
    r = T(() => {
      const e = t.images ?? Pt.resolve("images");
      {
        const n = t.path ? e.readOr(t.path, Br, "warn") : void 0;
        return n ? { src: n, unknown: !1 } : { src: "", unknown: !0 };
      }
    }),
    s = T(() => (r().unknown ? { ...Ir, ...(t.unknownStyle ?? {}), ...(t.style ?? {}) } : t.style));
  return (
    Ne(
      (i = Nr()),
      he(n, {
        get src() {
          return r().src;
        },
        get width() {
          return t.width;
        },
        get height() {
          return t.height;
        },
        get style() {
          return s();
        },
      }),
      !1,
      !1,
    ),
    i
  );
  var i;
}
function Ur(e, t) {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}
var Kr = (e, t, n) => (n > t ? t : n < e ? e : n),
  qr = {},
  Wr = (e) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(e),
  zr = (e) => /^0[^.\s]+$/u.test(e);
function Hr(e) {
  let t;
  return () => (void 0 === t && (t = e()), t);
}
var Xr = (e) => e,
  Yr = (...e) => e.reduce((e, t) => (n) => t(e(n))),
  Gr = (e, t, n) => {
    const r = t - e;
    return r ? (n - e) / r : 1;
  },
  Zr = class {
    constructor() {
      this.subscriptions = [];
    }
    add(e) {
      var t, n;
      return (
        (t = this.subscriptions),
        (n = e),
        -1 === t.indexOf(n) && t.push(n),
        () => Ur(this.subscriptions, e)
      );
    }
    notify(e, t, n) {
      const r = this.subscriptions.length;
      if (r)
        if (1 === r) this.subscriptions[0](e, t, n);
        else
          for (let s = 0; s < r; s++) {
            const r = this.subscriptions[s];
            r && r(e, t, n);
          }
    }
    getSize() {
      return this.subscriptions.length;
    }
    clear() {
      this.subscriptions.length = 0;
    }
  },
  Qr = (e) => 1e3 * e,
  Jr = (e) => e / 1e3,
  es = (e, t) => (t ? e * (1e3 / t) : 0),
  ts = (e, t, n) => (((1 - 3 * n + 3 * t) * e + (3 * n - 6 * t)) * e + 3 * t) * e;
function ns(e, t, n, r) {
  if (e === t && n === r) return Xr;
  const s = (t) =>
    (function (e, t, n, r, s) {
      let i,
        o,
        a = 0;
      do {
        ((o = t + (n - t) / 2), (i = ts(o, r, s) - e), i > 0 ? (n = o) : (t = o));
      } while (Math.abs(i) > 1e-7 && ++a < 12);
      return o;
    })(t, 0, 1, e, n);
  return (e) => (0 === e || 1 === e ? e : ts(s(e), t, r));
}
var rs = (e) => (t) => (t <= 0.5 ? e(2 * t) / 2 : (2 - e(2 * (1 - t))) / 2),
  ss = (e) => (t) => 1 - e(1 - t),
  is = ns(0.33, 1.53, 0.69, 0.99),
  os = ss(is),
  as = rs(os),
  us = (e) => (e >= 1 ? 1 : (e *= 2) < 1 ? 0.5 * os(e) : 0.5 * (2 - Math.pow(2, -10 * (e - 1)))),
  ls = (e) => 1 - Math.sin(Math.acos(e)),
  cs = ss(ls),
  ds = rs(ls),
  hs = ns(0.42, 0, 1, 1),
  fs = ns(0, 0, 0.58, 1),
  ps = ns(0.42, 0, 0.58, 1),
  ms = (e) => Array.isArray(e) && "number" != typeof e[0];
function gs(e, t) {
  return ms(e)
    ? e[
        ((e, t, n) => {
          const r = t - e;
          return ((((n - e) % r) + r) % r) + e;
        })(0, e.length, t)
      ]
    : e;
}
var ys = (e) => Array.isArray(e) && "number" == typeof e[0],
  vs = {
    linear: Xr,
    easeIn: hs,
    easeInOut: ps,
    easeOut: fs,
    circIn: ls,
    circInOut: ds,
    circOut: cs,
    backIn: os,
    backInOut: as,
    backOut: is,
    anticipate: us,
  },
  bs = (e) => {
    if (ys(e)) {
      e.length;
      const [t, n, r, s] = e;
      return ns(t, n, r, s);
    }
    return "string" == typeof e ? vs[e] : e;
  },
  ws = [
    "setup",
    "read",
    "resolveKeyframes",
    "preUpdate",
    "update",
    "preRender",
    "render",
    "postRender",
  ];
function Ss(e, t) {
  let n = !1,
    r = !0;
  const s = { delta: 0, timestamp: 0, isProcessing: !1 },
    i = () => (n = !0),
    o = ws.reduce(
      (e, t) => (
        (e[t] = (function (e) {
          let t = new Set(),
            n = new Set(),
            r = !1,
            s = !1;
          const i = new WeakSet();
          let o = { delta: 0, timestamp: 0, isProcessing: !1 };
          function a(t) {
            (i.has(t) && (u.schedule(t), e()), t(o));
          }
          const u = {
            schedule: (e, s = !1, o = !1) => {
              const a = o && r ? t : n;
              return (s && i.add(e), a.add(e), e);
            },
            cancel: (e) => {
              (n.delete(e), i.delete(e));
            },
            process: (e) => {
              if (((o = e), r)) return void (s = !0);
              r = !0;
              const i = t;
              ((t = n), (n = i), t.forEach(a), t.clear(), (r = !1), s && ((s = !1), u.process(e)));
            },
          };
          return u;
        })(i)),
        e
      ),
      {},
    ),
    {
      setup: a,
      read: u,
      resolveKeyframes: l,
      preUpdate: c,
      update: d,
      preRender: h,
      render: f,
      postRender: p,
    } = o,
    m = () => {
      const i = qr.useManualTiming,
        o = i ? s.timestamp : performance.now();
      ((n = !1),
        i || (s.delta = r ? 1e3 / 60 : Math.max(Math.min(o - s.timestamp, 40), 1)),
        (s.timestamp = o),
        (s.isProcessing = !0),
        a.process(s),
        u.process(s),
        l.process(s),
        c.process(s),
        d.process(s),
        h.process(s),
        f.process(s),
        p.process(s),
        (s.isProcessing = !1),
        n && t && ((r = !1), e(m)));
    };
  return {
    schedule: ws.reduce((t, i) => {
      const a = o[i];
      return (
        (t[i] = (t, i = !1, o = !1) => (
          n || ((n = !0), (r = !0), s.isProcessing || e(m)),
          a.schedule(t, i, o)
        )),
        t
      );
    }, {}),
    cancel: (e) => {
      for (let t = 0; t < ws.length; t++) o[ws[t]].cancel(e);
    },
    state: s,
    steps: o,
  };
}
var As,
  {
    schedule: xs,
    cancel: ks,
    state: Ts,
    steps: Ms,
  } = Ss("undefined" != typeof requestAnimationFrame ? requestAnimationFrame : Xr, !0);
function Os() {
  As = void 0;
}
var Cs = {
    now: () => (
      void 0 === As &&
        Cs.set(Ts.isProcessing || qr.useManualTiming ? Ts.timestamp : performance.now()),
      As
    ),
    set: (e) => {
      ((As = e), queueMicrotask(Os));
    },
  },
  Es = (e) => (t) => "string" == typeof t && t.startsWith(e),
  Ps = Es("--"),
  Rs = Es("var(--"),
  Vs = (e) => !!Rs(e) && $s.test(e.split("/*")[0].trim()),
  $s = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
function Ds(e) {
  return "string" == typeof e && e.split("/*")[0].includes("var(--");
}
var Fs = { test: (e) => "number" == typeof e, parse: parseFloat, transform: (e) => e },
  js = { ...Fs, transform: (e) => Kr(0, 1, e) },
  _s = { ...Fs, default: 1 },
  Ns = (e) => Math.round(1e5 * e) / 1e5,
  Is = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
var Bs =
    /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,
  Ls = (e, t) => (n) =>
    Boolean(
      ("string" == typeof n && Bs.test(n) && n.startsWith(e)) ||
      (t &&
        !(function (e) {
          return null == e;
        })(n) &&
        Object.prototype.hasOwnProperty.call(n, t)),
    ),
  Us = (e, t, n) => (r) => {
    if ("string" != typeof r) return r;
    const [s, i, o, a] = r.match(Is);
    return {
      [e]: parseFloat(s),
      [t]: parseFloat(i),
      [n]: parseFloat(o),
      alpha: void 0 !== a ? parseFloat(a) : 1,
    };
  },
  Ks = { ...Fs, transform: (e) => Math.round(((e) => Kr(0, 255, e))(e)) },
  qs = {
    test: Ls("rgb", "red"),
    parse: Us("red", "green", "blue"),
    transform: ({ red: e, green: t, blue: n, alpha: r = 1 }) =>
      "rgba(" +
      Ks.transform(e) +
      ", " +
      Ks.transform(t) +
      ", " +
      Ks.transform(n) +
      ", " +
      Ns(js.transform(r)) +
      ")",
  };
var Ws = {
    test: Ls("#"),
    parse: function (e) {
      let t = "",
        n = "",
        r = "",
        s = "";
      return (
        e.length > 5
          ? ((t = e.substring(1, 3)),
            (n = e.substring(3, 5)),
            (r = e.substring(5, 7)),
            (s = e.substring(7, 9)))
          : ((t = e.substring(1, 2)),
            (n = e.substring(2, 3)),
            (r = e.substring(3, 4)),
            (s = e.substring(4, 5)),
            (t += t),
            (n += n),
            (r += r),
            (s += s)),
        {
          red: parseInt(t, 16),
          green: parseInt(n, 16),
          blue: parseInt(r, 16),
          alpha: s ? parseInt(s, 16) / 255 : 1,
        }
      );
    },
    transform: qs.transform,
  },
  zs = (e) => ({
    test: (t) => "string" == typeof t && t.endsWith(e) && 1 === t.split(" ").length,
    parse: parseFloat,
    transform: (t) => `${t}${e}`,
  }),
  Hs = zs("deg"),
  Xs = zs("%"),
  Ys = zs("px"),
  Gs = zs("vh"),
  Zs = zs("vw"),
  Qs = (() => ({
    ...Xs,
    parse: (e) => Xs.parse(e) / 100,
    transform: (e) => Xs.transform(100 * e),
  }))(),
  Js = {
    test: Ls("hsl", "hue"),
    parse: Us("hue", "saturation", "lightness"),
    transform: ({ hue: e, saturation: t, lightness: n, alpha: r = 1 }) =>
      "hsla(" +
      Math.round(e) +
      ", " +
      Xs.transform(Ns(t)) +
      ", " +
      Xs.transform(Ns(n)) +
      ", " +
      Ns(js.transform(r)) +
      ")",
  },
  ei = {
    test: (e) => qs.test(e) || Ws.test(e) || Js.test(e),
    parse: (e) => (qs.test(e) ? qs.parse(e) : Js.test(e) ? Js.parse(e) : Ws.parse(e)),
    transform: (e) =>
      "string" == typeof e ? e : e.hasOwnProperty("red") ? qs.transform(e) : Js.transform(e),
    getAnimatableNone: (e) => {
      const t = ei.parse(e);
      return ((t.alpha = 0), ei.transform(t));
    },
  },
  ti =
    /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;
var ni = "number",
  ri = "color",
  si =
    /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
function ii(e) {
  const t = e.toString(),
    n = [],
    r = { color: [], number: [], var: [] },
    s = [];
  let i = 0;
  return {
    values: n,
    split: t
      .replace(
        si,
        (e) => (
          ei.test(e)
            ? (r.color.push(i), s.push(ri), n.push(ei.parse(e)))
            : e.startsWith("var(")
              ? (r.var.push(i), s.push("var"), n.push(e))
              : (r.number.push(i), s.push(ni), n.push(parseFloat(e))),
          ++i,
          "${}"
        ),
      )
      .split("${}"),
    indexes: r,
    types: s,
  };
}
function oi({ split: e, types: t }) {
  const n = e.length;
  return (r) => {
    let s = "";
    for (let i = 0; i < n; i++)
      if (((s += e[i]), void 0 !== r[i])) {
        const e = t[i];
        s += e === ni ? Ns(r[i]) : e === ri ? ei.transform(r[i]) : r[i];
      }
    return s;
  };
}
var ai = (e, t) => {
  return "number" == typeof e
    ? t?.trim().endsWith("/")
      ? e
      : 0
    : "number" == typeof (n = e)
      ? 0
      : ei.test(n)
        ? ei.getAnimatableNone(n)
        : n;
  var n;
};
var ui = {
  test: function (e) {
    return (
      isNaN(e) &&
      "string" == typeof e &&
      (e.match(Is)?.length || 0) + (e.match(ti)?.length || 0) > 0
    );
  },
  parse: function (e) {
    return ii(e).values;
  },
  createTransformer: function (e) {
    return oi(ii(e));
  },
  getAnimatableNone: function (e) {
    const t = ii(e);
    return oi(t)(t.values.map((e, n) => ai(e, t.split[n])));
  },
};
function li(e, t, n) {
  return (
    n < 0 && (n += 1),
    n > 1 && (n -= 1),
    n < 1 / 6 ? e + 6 * (t - e) * n : n < 0.5 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e
  );
}
function ci(e, t) {
  return (n) => (n > 0 ? t : e);
}
var di = (e, t, n) => e + (t - e) * n,
  hi = (e, t, n) => {
    const r = e * e,
      s = n * (t * t - r) + r;
    return s < 0 ? 0 : Math.sqrt(s);
  },
  fi = [Ws, qs, Js];
function pi(e) {
  const t = ((n = e), fi.find((e) => e.test(n)));
  var n;
  if ((Boolean(t), !Boolean(t))) return !1;
  let r = t.parse(e);
  return (
    t === Js &&
      (r = (function ({ hue: e, saturation: t, lightness: n, alpha: r }) {
        ((e /= 360), (n /= 100));
        let s = 0,
          i = 0,
          o = 0;
        if ((t /= 100)) {
          const r = n < 0.5 ? n * (1 + t) : n + t - n * t,
            a = 2 * n - r;
          ((s = li(a, r, e + 1 / 3)), (i = li(a, r, e)), (o = li(a, r, e - 1 / 3)));
        } else s = i = o = n;
        return {
          red: Math.round(255 * s),
          green: Math.round(255 * i),
          blue: Math.round(255 * o),
          alpha: r,
        };
      })(r)),
    r
  );
}
var mi = (e, t) => {
    const n = pi(e),
      r = pi(t);
    if (!n || !r) return ci(e, t);
    const s = { ...n };
    return (e) => (
      (s.red = hi(n.red, r.red, e)),
      (s.green = hi(n.green, r.green, e)),
      (s.blue = hi(n.blue, r.blue, e)),
      (s.alpha = di(n.alpha, r.alpha, e)),
      qs.transform(s)
    );
  },
  gi = new Set(["none", "hidden"]);
function yi(e, t) {
  return (n) => di(e, t, n);
}
function vi(e) {
  return "number" == typeof e
    ? yi
    : "string" == typeof e
      ? Vs(e)
        ? ci
        : ei.test(e)
          ? mi
          : Si
      : Array.isArray(e)
        ? bi
        : "object" == typeof e
          ? ei.test(e)
            ? mi
            : wi
          : ci;
}
function bi(e, t) {
  const n = [...e],
    r = n.length,
    s = e.map((e, n) => vi(e)(e, t[n]));
  return (e) => {
    for (let t = 0; t < r; t++) n[t] = s[t](e);
    return n;
  };
}
function wi(e, t) {
  const n = { ...e, ...t },
    r = {};
  for (const s in n) void 0 !== e[s] && void 0 !== t[s] && (r[s] = vi(e[s])(e[s], t[s]));
  return (e) => {
    for (const t in r) n[t] = r[t](e);
    return n;
  };
}
var Si = (e, t) => {
  const n = ui.createTransformer(t),
    r = ii(e),
    s = ii(t);
  return r.indexes.var.length === s.indexes.var.length &&
    r.indexes.color.length === s.indexes.color.length &&
    r.indexes.number.length >= s.indexes.number.length
    ? (gi.has(e) && !s.values.length) || (gi.has(t) && !r.values.length)
      ? (function (e, t) {
          return gi.has(e) ? (n) => (n <= 0 ? e : t) : (n) => (n >= 1 ? t : e);
        })(e, t)
      : Yr(
          bi(
            (function (e, t) {
              const n = [],
                r = { color: 0, var: 0, number: 0 };
              for (let s = 0; s < t.values.length; s++) {
                const i = t.types[s],
                  o = e.indexes[i][r[i]];
                ((n[s] = e.values[o] ?? 0), r[i]++);
              }
              return n;
            })(r, s),
            s.values,
          ),
          n,
        )
    : ci(e, t);
};
function Ai(e, t, n) {
  return "number" == typeof e && "number" == typeof t && "number" == typeof n
    ? di(e, t, n)
    : vi(e)(e, t);
}
var xi = (e) => {
    const t = ({ timestamp: t }) => e(t);
    return {
      start: (e = !0) => xs.update(t, e),
      stop: () => ks(t),
      now: () => (Ts.isProcessing ? Ts.timestamp : Cs.now()),
    };
  },
  ki = (e, t, n = 10) => {
    let r = "";
    const s = Math.max(Math.round(t / n), 2);
    for (let i = 0; i < s; i++) r += Math.round(1e4 * e(i / (s - 1))) / 1e4 + ", ";
    return `linear(${r.substring(0, r.length - 2)})`;
  };
function Ti(e) {
  let t = 0;
  let n = e.next(t);
  for (; !n.done && t < 2e4;) ((t += 50), (n = e.next(t)));
  return t >= 2e4 ? 1 / 0 : t;
}
function Mi(e, t = 100, n) {
  const r = n({ ...e, keyframes: [0, t] }),
    s = Math.min(Ti(r), 2e4);
  return { type: "keyframes", ease: (e) => r.next(s * e).value / t, duration: Jr(s) };
}
var Oi = 100,
  Ci = 10,
  Ei = 1,
  Pi = 0,
  Ri = 800,
  Vi = 0.3,
  $i = 0.3,
  Di = { granular: 0.01, default: 2 },
  Fi = { granular: 0.005, default: 0.5 },
  ji = 0.01,
  _i = 10,
  Ni = 0.05,
  Ii = 1;
function Bi(e, t) {
  return e * Math.sqrt(1 - t * t);
}
var Li = ["duration", "bounce"],
  Ui = ["stiffness", "damping", "mass"];
function Ki(e, t) {
  return t.some((t) => void 0 !== e[t]);
}
function qi(e) {
  let t = { velocity: Pi, stiffness: Oi, damping: Ci, mass: Ei, isResolvedFromDuration: !1, ...e };
  if (!Ki(e, Ui) && Ki(e, Li))
    if (((t.velocity = 0), e.visualDuration)) {
      const n = e.visualDuration,
        r = (2 * Math.PI) / (1.2 * n),
        s = r * r,
        i = 2 * Kr(0.05, 1, 1 - (e.bounce || 0)) * Math.sqrt(s);
      t = { ...t, mass: Ei, stiffness: s, damping: i };
    } else {
      const n = (function ({ duration: e = Ri, bounce: t = Vi, velocity: n = Pi, mass: r = Ei }) {
        let s, i;
        Qr(_i);
        let o = 1 - t;
        ((o = Kr(Ni, Ii, o)),
          (e = Kr(ji, _i, Jr(e))),
          o < 1
            ? ((s = (t) => {
                const r = t * o,
                  s = r * e;
                return 0.001 - ((r - n) / Bi(t, o)) * Math.exp(-s);
              }),
              (i = (t) => {
                const r = t * o * e,
                  i = r * n + n,
                  a = Math.pow(o, 2) * Math.pow(t, 2) * e,
                  u = Math.exp(-r),
                  l = Bi(Math.pow(t, 2), o);
                return ((0.001 - s(t) > 0 ? -1 : 1) * ((i - a) * u)) / l;
              }))
            : ((s = (t) => Math.exp(-t * e) * ((t - n) * e + 1) - 0.001),
              (i = (t) => Math.exp(-t * e) * (e * e * (n - t)))));
        const a = (function (e, t, n) {
          let r = n;
          for (let s = 1; s < 12; s++) r -= e(r) / t(r);
          return r;
        })(s, i, 5 / e);
        if (((e = Qr(e)), isNaN(a))) return { stiffness: Oi, damping: Ci, duration: e };
        {
          const t = Math.pow(a, 2) * r;
          return { stiffness: t, damping: 2 * o * Math.sqrt(r * t), duration: e };
        }
      })({ ...e, velocity: 0 });
      ((t = { ...t, ...n, mass: Ei }), (t.isResolvedFromDuration = !0));
    }
  return t;
}
function Wi(e = $i, t = Vi) {
  const n = "object" != typeof e ? { visualDuration: e, keyframes: [0, 1], bounce: t } : e;
  let { restSpeed: r, restDelta: s } = n;
  const i = n.keyframes[0],
    o = n.keyframes[n.keyframes.length - 1],
    a = { done: !1, value: i },
    {
      stiffness: u,
      damping: l,
      mass: c,
      duration: d,
      velocity: h,
      isResolvedFromDuration: f,
    } = qi({ ...n, velocity: -Jr(n.velocity || 0) }),
    p = h || 0,
    m = l / (2 * Math.sqrt(u * c)),
    g = o - i,
    y = Jr(Math.sqrt(u / c)),
    v = Math.abs(g) < 5;
  let b, w, S, A, x, k;
  if ((r || (r = v ? Di.granular : Di.default), s || (s = v ? Fi.granular : Fi.default), m < 1))
    ((S = Bi(y, m)),
      (A = (p + m * y * g) / S),
      (b = (e) => o - Math.exp(-m * y * e) * (A * Math.sin(S * e) + g * Math.cos(S * e))),
      (x = m * y * A + g * S),
      (k = m * y * g - A * S),
      (w = (e) => Math.exp(-m * y * e) * (x * Math.sin(S * e) + k * Math.cos(S * e))));
  else if (1 === m) {
    b = (e) => o - Math.exp(-y * e) * (g + (p + y * g) * e);
    const e = p + y * g;
    w = (t) => Math.exp(-y * t) * (y * e * t - p);
  } else {
    const e = y * Math.sqrt(m * m - 1);
    b = (t) => {
      const n = Math.exp(-m * y * t),
        r = Math.min(e * t, 300);
      return o - (n * ((p + m * y * g) * Math.sinh(r) + e * g * Math.cosh(r))) / e;
    };
    const t = (p + m * y * g) / e,
      n = m * y * t - g * e,
      r = m * y * g - t * e;
    w = (t) => {
      const s = Math.exp(-m * y * t),
        i = Math.min(e * t, 300);
      return s * (n * Math.sinh(i) + r * Math.cosh(i));
    };
  }
  const T = {
    calculatedDuration: (f && d) || null,
    velocity: (e) => Qr(w(e)),
    next: (e) => {
      if (!f && m < 1) {
        const t = Math.exp(-m * y * e),
          n = Math.sin(S * e),
          i = Math.cos(S * e),
          u = o - t * (A * n + g * i),
          l = Qr(t * (x * n + k * i));
        return ((a.done = Math.abs(l) <= r && Math.abs(o - u) <= s), (a.value = a.done ? o : u), a);
      }
      const t = b(e);
      if (f) a.done = e >= d;
      else {
        const n = Qr(w(e));
        a.done = Math.abs(n) <= r && Math.abs(o - t) <= s;
      }
      return ((a.value = a.done ? o : t), a);
    },
    toString: () => {
      const e = Math.min(Ti(T), 2e4),
        t = ki((t) => T.next(e * t).value, e, 30);
      return e + "ms " + t;
    },
    toTransition: () => {},
  };
  return T;
}
Wi.applyToOptions = (e) => {
  const t = Mi(e, 100, Wi);
  return ((e.ease = t.ease), (e.duration = Qr(t.duration)), (e.type = "keyframes"), e);
};
function zi(e, t, n) {
  const r = Math.max(t - 5, 0);
  return es(n - e(r), t - r);
}
function Hi({
  keyframes: e,
  velocity: t = 0,
  power: n = 0.8,
  timeConstant: r = 325,
  bounceDamping: s = 10,
  bounceStiffness: i = 500,
  modifyTarget: o,
  min: a,
  max: u,
  restDelta: l = 0.5,
  restSpeed: c,
}) {
  const d = e[0],
    h = { done: !1, value: d },
    f = (e) => (void 0 === a ? u : void 0 === u || Math.abs(a - e) < Math.abs(u - e) ? a : u);
  let p = n * t;
  const m = d + p,
    g = void 0 === o ? m : o(m);
  g !== m && (p = g - d);
  const y = (e) => -p * Math.exp(-e / r),
    v = (e) => g + y(e),
    b = (e) => {
      const t = y(e),
        n = v(e);
      ((h.done = Math.abs(t) <= l), (h.value = h.done ? g : n));
    };
  let w, S;
  const A = (e) => {
    var t;
    ((t = h.value), (void 0 !== a && t < a) || (void 0 !== u && t > u)) &&
      ((w = e),
      (S = Wi({
        keyframes: [h.value, f(h.value)],
        velocity: zi(v, e, h.value),
        damping: s,
        stiffness: i,
        restDelta: l,
        restSpeed: c,
      })));
  };
  return (
    A(0),
    {
      calculatedDuration: null,
      next: (e) => {
        let t = !1;
        return (
          S || void 0 !== w || ((t = !0), b(e), A(e)),
          void 0 !== w && e >= w ? S.next(e - w) : (!t && b(e), h)
        );
      },
    }
  );
}
function Xi(e, t, { clamp: n = !0, ease: r, mixer: s } = {}) {
  const i = e.length;
  if ((t.length, 1 === i)) return () => t[0];
  if (2 === i && t[0] === t[1]) return () => t[1];
  const o = e[0] === e[1];
  e[0] > e[i - 1] && ((e = [...e].reverse()), (t = [...t].reverse()));
  const a = (function (e, t, n) {
      const r = [],
        s = n || qr.mix || Ai,
        i = e.length - 1;
      for (let o = 0; o < i; o++) {
        let n = s(e[o], e[o + 1]);
        (t && (n = Yr(Array.isArray(t) ? t[o] || Xr : t, n)), r.push(n));
      }
      return r;
    })(t, r, s),
    u = a.length,
    l = (n) => {
      if (o && n < e[0]) return t[0];
      let r = 0;
      if (u > 1) for (; r < e.length - 2 && !(n < e[r + 1]); r++);
      const s = Gr(e[r], e[r + 1], n);
      return a[r](s);
    };
  return n ? (t) => l(Kr(e[0], e[i - 1], t)) : l;
}
function Yi(e, t) {
  const n = e[e.length - 1];
  for (let r = 1; r <= t; r++) {
    const s = Gr(0, t, r);
    e.push(di(n, 1, s));
  }
}
function Gi(e) {
  const t = [0];
  return (Yi(t, e.length - 1), t);
}
function Zi(e, t) {
  return e.map(() => t || ps).splice(0, e.length - 1);
}
function Qi({ duration: e = 300, keyframes: t, times: n, ease: r = "easeInOut" }) {
  const s = ms(r) ? r.map(bs) : bs(r),
    i = { done: !1, value: t[0] },
    o = Xi(
      (function (e, t) {
        return e.map((e) => e * t);
      })(n && n.length === t.length ? n : Gi(t), e),
      t,
      { ease: Array.isArray(s) ? s : Zi(t, s) },
    );
  return { calculatedDuration: e, next: (t) => ((i.value = o(t)), (i.done = t >= e), i) };
}
var Ji = (e) => null !== e;
function eo(e, { repeat: t, repeatType: n = "loop" }, r, s = 1) {
  const i = e.filter(Ji),
    o = s < 0 || (t && "loop" !== n && t % 2 == 1) ? 0 : i.length - 1;
  return o && void 0 !== r ? r : i[o];
}
var to = { decay: Hi, inertia: Hi, tween: Qi, keyframes: Qi, spring: Wi };
function no(e) {
  "string" == typeof e.type && (e.type = to[e.type]);
}
var ro = class {
    constructor() {
      this.updateFinished();
    }
    get finished() {
      return this._finished;
    }
    updateFinished() {
      this._finished = new Promise((e) => {
        this.resolve = e;
      });
    }
    notifyFinished() {
      this.resolve();
    }
    then(e, t) {
      return this.finished.then(e, t);
    }
  },
  so = (e) => e / 100,
  io = class extends ro {
    constructor(e) {
      (super(),
        (this.state = "idle"),
        (this.startTime = null),
        (this.isStopped = !1),
        (this.currentTime = 0),
        (this.holdTime = null),
        (this.playbackSpeed = 1),
        (this.delayState = { done: !1, value: void 0 }),
        (this.stop = () => {
          const { motionValue: e } = this.options;
          (e && e.updatedAt !== Cs.now() && this.tick(Cs.now()),
            (this.isStopped = !0),
            "idle" !== this.state && (this.teardown(), this.options.onStop?.()));
        }),
        (this.options = e),
        this.initAnimation(),
        this.play(),
        !1 === e.autoplay && this.pause());
    }
    initAnimation() {
      const { options: e } = this;
      no(e);
      const { type: t = Qi, repeat: n = 0, repeatDelay: r = 0, repeatType: s, velocity: i = 0 } = e;
      let { keyframes: o } = e;
      const a = t || Qi;
      a !== Qi &&
        "number" != typeof o[0] &&
        ((this.mixKeyframes = Yr(so, Ai(o[0], o[1]))), (o = [0, 100]));
      const u = a({ ...e, keyframes: o });
      ("mirror" === s &&
        (this.mirroredGenerator = a({ ...e, keyframes: [...o].reverse(), velocity: -i })),
        null === u.calculatedDuration && (u.calculatedDuration = Ti(u)));
      const { calculatedDuration: l } = u;
      ((this.calculatedDuration = l),
        (this.resolvedDuration = l + r),
        (this.totalDuration = this.resolvedDuration * (n + 1) - r),
        (this.generator = u));
    }
    updateTime(e) {
      const t = Math.round(e - this.startTime) * this.playbackSpeed;
      null !== this.holdTime ? (this.currentTime = this.holdTime) : (this.currentTime = t);
    }
    tick(e, t = !1) {
      const {
        generator: n,
        totalDuration: r,
        mixKeyframes: s,
        mirroredGenerator: i,
        resolvedDuration: o,
        calculatedDuration: a,
      } = this;
      if (null === this.startTime) return n.next(0);
      const {
        delay: u = 0,
        keyframes: l,
        repeat: c,
        repeatType: d,
        repeatDelay: h,
        type: f,
        onUpdate: p,
        finalKeyframe: m,
      } = this.options;
      (this.speed > 0
        ? (this.startTime = Math.min(this.startTime, e))
        : this.speed < 0 && (this.startTime = Math.min(e - r / this.speed, this.startTime)),
        t ? (this.currentTime = e) : this.updateTime(e));
      const g = this.currentTime - u * (this.playbackSpeed >= 0 ? 1 : -1),
        y = this.playbackSpeed >= 0 ? g < 0 : g > r;
      ((this.currentTime = Math.max(g, 0)),
        "finished" === this.state && null === this.holdTime && (this.currentTime = r));
      let v,
        b = this.currentTime,
        w = n;
      if (c) {
        const e = Math.min(this.currentTime, r) / o;
        let t = Math.floor(e),
          n = e % 1;
        (!n && e >= 1 && (n = 1),
          1 === n && t--,
          (t = Math.min(t, c + 1)),
          Boolean(t % 2) &&
            ("reverse" === d ? ((n = 1 - n), h && (n -= h / o)) : "mirror" === d && (w = i)),
          (b = Kr(0, 1, n) * o));
      }
      (y ? ((this.delayState.value = l[0]), (v = this.delayState)) : (v = w.next(b)),
        s && !y && (v.value = s(v.value)));
      let { done: S } = v;
      y ||
        null === a ||
        (S = this.playbackSpeed >= 0 ? this.currentTime >= r : this.currentTime <= 0);
      const A =
        null === this.holdTime && ("finished" === this.state || ("running" === this.state && S));
      return (
        A && f !== Hi && (v.value = eo(l, this.options, m, this.speed)),
        p && p(v.value),
        A && this.finish(),
        v
      );
    }
    then(e, t) {
      return this.finished.then(e, t);
    }
    get duration() {
      return Jr(this.calculatedDuration);
    }
    get iterationDuration() {
      const { delay: e = 0 } = this.options || {};
      return this.duration + Jr(e);
    }
    get time() {
      return Jr(this.currentTime);
    }
    set time(e) {
      ((e = Qr(e)),
        (this.currentTime = e),
        null === this.startTime || null !== this.holdTime || 0 === this.playbackSpeed
          ? (this.holdTime = e)
          : this.driver && (this.startTime = this.driver.now() - e / this.playbackSpeed),
        this.driver
          ? this.driver.start(!1)
          : ((this.startTime = 0), (this.state = "paused"), (this.holdTime = e), this.tick(e)));
    }
    getGeneratorVelocity() {
      const e = this.currentTime;
      if (e <= 0) return this.options.velocity || 0;
      if (this.generator.velocity) return this.generator.velocity(e);
      return zi((e) => this.generator.next(e).value, e, this.generator.next(e).value);
    }
    get speed() {
      return this.playbackSpeed;
    }
    set speed(e) {
      const t = this.playbackSpeed !== e;
      (t && this.driver && this.updateTime(Cs.now()),
        (this.playbackSpeed = e),
        t && this.driver && (this.time = Jr(this.currentTime)));
    }
    play() {
      if (this.isStopped) return;
      const { driver: e = xi, startTime: t } = this.options;
      (this.driver || (this.driver = e((e) => this.tick(e))), this.options.onPlay?.());
      const n = this.driver.now();
      ("finished" === this.state
        ? (this.updateFinished(), (this.startTime = n))
        : null !== this.holdTime
          ? (this.startTime = n - this.holdTime)
          : this.startTime || (this.startTime = t ?? n),
        "finished" === this.state && this.speed < 0 && (this.startTime += this.calculatedDuration),
        (this.holdTime = null),
        (this.state = "running"),
        this.driver.start());
    }
    pause() {
      ((this.state = "paused"), this.updateTime(Cs.now()), (this.holdTime = this.currentTime));
    }
    complete() {
      ("running" !== this.state && this.play(), (this.state = "finished"), (this.holdTime = null));
    }
    finish() {
      (this.notifyFinished(),
        this.teardown(),
        (this.state = "finished"),
        this.options.onComplete?.());
    }
    cancel() {
      ((this.holdTime = null),
        (this.startTime = 0),
        this.tick(0),
        this.teardown(),
        this.options.onCancel?.());
    }
    teardown() {
      ((this.state = "idle"), this.stopDriver(), (this.startTime = this.holdTime = null));
    }
    stopDriver() {
      this.driver && (this.driver.stop(), (this.driver = void 0));
    }
    sample(e) {
      return ((this.startTime = 0), this.tick(e, !0));
    }
    attachTimeline(e) {
      return (
        this.options.allowFlatten &&
          ((this.options.type = "keyframes"), (this.options.ease = "linear"), this.initAnimation()),
        this.driver?.stop(),
        e.observe(this)
      );
    }
  };
var oo = (e) => (180 * e) / Math.PI,
  ao = (e) => lo(oo(Math.atan2(e[1], e[0]))),
  uo = {
    x: 4,
    y: 5,
    translateX: 4,
    translateY: 5,
    scaleX: 0,
    scaleY: 3,
    scale: (e) => (Math.abs(e[0]) + Math.abs(e[3])) / 2,
    rotate: ao,
    rotateZ: ao,
    skewX: (e) => oo(Math.atan(e[1])),
    skewY: (e) => oo(Math.atan(e[2])),
    skew: (e) => (Math.abs(e[1]) + Math.abs(e[2])) / 2,
  },
  lo = (e) => ((e %= 360) < 0 && (e += 360), e),
  co = (e) => Math.sqrt(e[0] * e[0] + e[1] * e[1]),
  ho = (e) => Math.sqrt(e[4] * e[4] + e[5] * e[5]),
  fo = {
    x: 12,
    y: 13,
    z: 14,
    translateX: 12,
    translateY: 13,
    translateZ: 14,
    scaleX: co,
    scaleY: ho,
    scale: (e) => (co(e) + ho(e)) / 2,
    rotateX: (e) => lo(oo(Math.atan2(e[6], e[5]))),
    rotateY: (e) => lo(oo(Math.atan2(-e[2], e[0]))),
    rotateZ: ao,
    rotate: ao,
    skewX: (e) => oo(Math.atan(e[4])),
    skewY: (e) => oo(Math.atan(e[1])),
    skew: (e) => (Math.abs(e[1]) + Math.abs(e[4])) / 2,
  };
function po(e) {
  return e.includes("scale") ? 1 : 0;
}
function mo(e, t) {
  if (!e || "none" === e) return po(t);
  const n = e.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);
  let r, s;
  if (n) ((r = fo), (s = n));
  else {
    const t = e.match(/^matrix\(([-\d.e\s,]+)\)$/u);
    ((r = uo), (s = t));
  }
  if (!s) return po(t);
  const i = r[t],
    o = s[1].split(",").map(go);
  return "function" == typeof i ? i(o) : o[i];
}
function go(e) {
  return parseFloat(e.trim());
}
var yo = [
    "transformPerspective",
    "x",
    "y",
    "z",
    "translateX",
    "translateY",
    "translateZ",
    "scale",
    "scaleX",
    "scaleY",
    "rotate",
    "rotateX",
    "rotateY",
    "rotateZ",
    "skew",
    "skewX",
    "skewY",
  ],
  vo = (() => new Set([...yo, "pathRotation"]))(),
  bo = (e) => e === Fs || e === Ys,
  wo = new Set(["x", "y", "z"]),
  So = yo.filter((e) => !wo.has(e));
var Ao = {
  width: ({ x: e }, { paddingLeft: t = "0", paddingRight: n = "0", boxSizing: r }) => {
    const s = e.max - e.min;
    return "border-box" === r ? s : s - parseFloat(t) - parseFloat(n);
  },
  height: ({ y: e }, { paddingTop: t = "0", paddingBottom: n = "0", boxSizing: r }) => {
    const s = e.max - e.min;
    return "border-box" === r ? s : s - parseFloat(t) - parseFloat(n);
  },
  top: (e, { top: t }) => parseFloat(t),
  left: (e, { left: t }) => parseFloat(t),
  bottom: ({ y: e }, { top: t }) => parseFloat(t) + (e.max - e.min),
  right: ({ x: e }, { left: t }) => parseFloat(t) + (e.max - e.min),
  x: (e, { transform: t }) => mo(t, "x"),
  y: (e, { transform: t }) => mo(t, "y"),
};
((Ao.translateX = Ao.x), (Ao.translateY = Ao.y));
var xo = new Set(),
  ko = !1,
  To = !1,
  Mo = !1;
function Oo() {
  if (To) {
    const e = Array.from(xo).filter((e) => e.needsMeasurement),
      t = new Set(e.map((e) => e.element)),
      n = new Map();
    (t.forEach((e) => {
      const t = (function (e) {
        const t = [];
        return (
          So.forEach((n) => {
            const r = e.getValue(n);
            void 0 !== r && (t.push([n, r.get()]), r.set(n.startsWith("scale") ? 1 : 0));
          }),
          t
        );
      })(e);
      t.length && (n.set(e, t), e.render());
    }),
      e.forEach((e) => e.measureInitialState()),
      t.forEach((e) => {
        e.render();
        const t = n.get(e);
        t &&
          t.forEach(([t, n]) => {
            e.getValue(t)?.set(n);
          });
      }),
      e.forEach((e) => e.measureEndState()),
      e.forEach((e) => {
        void 0 !== e.suspendedScrollY && window.scrollTo(0, e.suspendedScrollY);
      }));
  }
  ((To = !1), (ko = !1), xo.forEach((e) => e.complete(Mo)), xo.clear());
}
function Co() {
  xo.forEach((e) => {
    (e.readKeyframes(), e.needsMeasurement && (To = !0));
  });
}
var Eo = class {
  constructor(e, t, n, r, s, i = !1) {
    ((this.state = "pending"),
      (this.isAsync = !1),
      (this.needsMeasurement = !1),
      (this.unresolvedKeyframes = [...e]),
      (this.onComplete = t),
      (this.name = n),
      (this.motionValue = r),
      (this.element = s),
      (this.isAsync = i));
  }
  scheduleResolve() {
    ((this.state = "scheduled"),
      this.isAsync
        ? (xo.add(this), ko || ((ko = !0), xs.read(Co), xs.resolveKeyframes(Oo)))
        : (this.readKeyframes(), this.complete()));
  }
  readKeyframes() {
    const { unresolvedKeyframes: e, name: t, element: n, motionValue: r } = this;
    if (null === e[0]) {
      const s = r?.get(),
        i = e[e.length - 1];
      if (void 0 !== s) e[0] = s;
      else if (n && t) {
        const r = n.readValue(t, i);
        null != r && (e[0] = r);
      }
      (void 0 === e[0] && (e[0] = i), r && void 0 === s && r.set(e[0]));
    }
    !(function (e) {
      for (let t = 1; t < e.length; t++) e[t] ?? (e[t] = e[t - 1]);
    })(e);
  }
  setFinalKeyframe() {}
  measureInitialState() {}
  renderEndStyles() {}
  measureEndState() {}
  complete(e = !1) {
    ((this.state = "complete"),
      this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, e),
      xo.delete(this));
  }
  cancel() {
    "scheduled" === this.state && (xo.delete(this), (this.state = "pending"));
  }
  resume() {
    "pending" === this.state && this.scheduleResolve();
  }
};
function Po(e, t, n) {
  ((e) => e.startsWith("--"))(t) ? e.style.setProperty(t, n) : (e.style[t] = n);
}
var Ro = {};
function Vo(e, t) {
  const n = Hr(e);
  return () => Ro[t] ?? n();
}
var $o = Vo(() => void 0 !== window.ScrollTimeline, "scrollTimeline"),
  Do = Vo(() => {
    try {
      document.createElement("div").animate({ opacity: 0 }, { easing: "linear(0, 1)" });
    } catch (e) {
      return !1;
    }
    return !0;
  }, "linearEasing"),
  Fo = ([e, t, n, r]) => `cubic-bezier(${e}, ${t}, ${n}, ${r})`,
  jo = {
    linear: "linear",
    ease: "ease",
    easeIn: "ease-in",
    easeOut: "ease-out",
    easeInOut: "ease-in-out",
    circIn: Fo([0, 0.65, 0.55, 1]),
    circOut: Fo([0.55, 0, 1, 0.45]),
    backIn: Fo([0.31, 0.01, 0.66, -0.59]),
    backOut: Fo([0.33, 1.53, 0.69, 0.99]),
  };
function _o(e, t) {
  return e
    ? "function" == typeof e
      ? Do()
        ? ki(e, t)
        : "ease-out"
      : ys(e)
        ? Fo(e)
        : Array.isArray(e)
          ? e.map((e) => _o(e, t) || jo.easeOut)
          : jo[e]
    : void 0;
}
function No(
  e,
  t,
  n,
  {
    delay: r = 0,
    duration: s = 300,
    repeat: i = 0,
    repeatType: o = "loop",
    ease: a = "easeOut",
    times: u,
  } = {},
  l = void 0,
) {
  const c = { [t]: n };
  u && (c.offset = u);
  const d = _o(a, s);
  Array.isArray(d) && (c.easing = d);
  const h = {
    delay: r,
    duration: s,
    easing: Array.isArray(d) ? "linear" : d,
    fill: "both",
    iterations: i + 1,
    direction: "reverse" === o ? "alternate" : "normal",
  };
  return (l && (h.pseudoElement = l), e.animate(c, h));
}
function Io(e) {
  return "function" == typeof e && "applyToOptions" in e;
}
var Bo = class extends ro {
    constructor(e) {
      if (
        (super(),
        (this.finishedTime = null),
        (this.isStopped = !1),
        (this.manualStartTime = null),
        !e)
      )
        return;
      const {
        element: t,
        name: n,
        keyframes: r,
        pseudoElement: s,
        allowFlatten: i = !1,
        finalKeyframe: o,
        onComplete: a,
      } = e;
      ((this.isPseudoElement = Boolean(s)), (this.allowFlatten = i), (this.options = e), e.type);
      const u = (function ({ type: e, ...t }) {
        return Io(e) && Do()
          ? e.applyToOptions(t)
          : (t.duration ?? (t.duration = 300), t.ease ?? (t.ease = "easeOut"), t);
      })(e);
      ((this.animation = No(t, n, r, u, s)),
        !1 === u.autoplay && this.animation.pause(),
        (this.animation.onfinish = () => {
          if (((this.finishedTime = this.time), !s)) {
            const e = eo(r, this.options, o, this.speed);
            (this.updateMotionValue && this.updateMotionValue(e),
              Po(t, n, e),
              this.animation.cancel());
          }
          (a?.(), this.notifyFinished());
        }));
    }
    play() {
      this.isStopped ||
        ((this.manualStartTime = null),
        this.animation.play(),
        "finished" === this.state && this.updateFinished());
    }
    pause() {
      this.animation.pause();
    }
    complete() {
      this.animation.finish?.();
    }
    cancel() {
      try {
        this.animation.cancel();
      } catch (e) {}
    }
    stop() {
      if (this.isStopped) return;
      this.isStopped = !0;
      const { state: e } = this;
      "idle" !== e &&
        "finished" !== e &&
        (this.updateMotionValue ? this.updateMotionValue() : this.commitStyles(),
        this.isPseudoElement || this.cancel());
    }
    commitStyles() {
      const e = this.options?.element;
      !this.isPseudoElement && e?.isConnected && this.animation.commitStyles?.();
    }
    get duration() {
      const e = this.animation.effect?.getComputedTiming?.().duration || 0;
      return Jr(Number(e));
    }
    get iterationDuration() {
      const { delay: e = 0 } = this.options || {};
      return this.duration + Jr(e);
    }
    get time() {
      return Jr(Number(this.animation.currentTime) || 0);
    }
    set time(e) {
      const t = null !== this.finishedTime;
      ((this.manualStartTime = null),
        (this.finishedTime = null),
        (this.animation.currentTime = Qr(e)),
        t && this.animation.pause());
    }
    get speed() {
      return this.animation.playbackRate;
    }
    set speed(e) {
      (e < 0 && (this.finishedTime = null), (this.animation.playbackRate = e));
    }
    get state() {
      return null !== this.finishedTime ? "finished" : this.animation.playState;
    }
    get startTime() {
      return this.manualStartTime ?? Number(this.animation.startTime);
    }
    set startTime(e) {
      this.manualStartTime = this.animation.startTime = e;
    }
    attachTimeline({ timeline: e, rangeStart: t, rangeEnd: n, observe: r }) {
      return (
        this.allowFlatten && this.animation.effect?.updateTiming({ easing: "linear" }),
        (this.animation.onfinish = null),
        e && $o()
          ? ((this.animation.timeline = e),
            t && (this.animation.rangeStart = t),
            n && (this.animation.rangeEnd = n),
            Xr)
          : r(this)
      );
    }
  },
  Lo = { anticipate: us, backInOut: as, circInOut: ds };
function Uo(e) {
  "string" == typeof e.ease && e.ease in Lo && (e.ease = Lo[e.ease]);
}
var Ko = class extends Bo {
    constructor(e) {
      (Uo(e),
        no(e),
        super(e),
        void 0 !== e.startTime && !1 !== e.autoplay && (this.startTime = e.startTime),
        (this.options = e));
    }
    updateMotionValue(e) {
      const { motionValue: t, onUpdate: n, onComplete: r, element: s, ...i } = this.options;
      if (!t) return;
      if (void 0 !== e) return void t.set(e);
      const o = new io({ ...i, autoplay: !1 }),
        a = Math.max(10, Cs.now() - this.startTime),
        u = Kr(0, 10, a - 10),
        l = o.sample(a).value,
        { name: c } = this.options;
      (s && c && Po(s, c, l),
        t.setWithVelocity(o.sample(Math.max(0, a - u)).value, l, u),
        o.stop());
    }
  },
  qo = (e, t) =>
    "zIndex" !== t &&
    (!("number" != typeof e && !Array.isArray(e)) ||
      !("string" != typeof e || (!ui.test(e) && "0" !== e) || e.startsWith("url(")));
function Wo(e) {
  ((e.duration = 0), (e.type = "keyframes"));
}
var zo = new Set(["opacity", "clipPath", "filter", "transform", "backgroundColor"]),
  Ho = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;
var Xo = new Set([
    "color",
    "backgroundColor",
    "outlineColor",
    "fill",
    "stroke",
    "borderColor",
    "borderTopColor",
    "borderRightColor",
    "borderBottomColor",
    "borderLeftColor",
  ]),
  Yo = Hr(() => Object.hasOwnProperty.call(Element.prototype, "animate"));
function Go(e) {
  const {
      motionValue: t,
      name: n,
      repeatDelay: r,
      repeatType: s,
      damping: i,
      type: o,
      keyframes: a,
    } = e,
    u = t?.owner?.current;
  if (!(u instanceof HTMLElement || u instanceof SVGElement)) return !1;
  const { onUpdate: l, transformTemplate: c } = t.owner.getProps();
  return (
    Yo() &&
    n &&
    (zo.has(n) ||
      (Xo.has(n) &&
        (function (e) {
          for (let t = 0; t < e.length; t++)
            if ("string" == typeof e[t] && Ho.test(e[t])) return !0;
          return !1;
        })(a))) &&
    ("transform" !== n || !c) &&
    !l &&
    !r &&
    "mirror" !== s &&
    0 !== i &&
    "inertia" !== o
  );
}
var Zo = class extends ro {
    constructor({
      autoplay: e = !0,
      delay: t = 0,
      type: n = "keyframes",
      repeat: r = 0,
      repeatDelay: s = 0,
      repeatType: i = "loop",
      keyframes: o,
      name: a,
      motionValue: u,
      element: l,
      ...c
    }) {
      (super(),
        (this.stop = () => {
          (this._animation && (this._animation.stop(), this.stopTimeline?.()),
            this.keyframeResolver?.cancel());
        }),
        (this.createdAt = Cs.now()));
      const d = {
          autoplay: e,
          delay: t,
          type: n,
          repeat: r,
          repeatDelay: s,
          repeatType: i,
          name: a,
          motionValue: u,
          element: l,
          ...c,
        },
        h = l?.KeyframeResolver || Eo;
      ((this.keyframeResolver = new h(
        o,
        (e, t, n) => this.onKeyframesResolved(e, t, d, !n),
        a,
        u,
        l,
      )),
        this.keyframeResolver?.scheduleResolve());
    }
    onKeyframesResolved(e, t, n, r) {
      this.keyframeResolver = void 0;
      const { name: s, type: i, velocity: o, delay: a, isHandoff: u, onUpdate: l } = n;
      this.resolvedAt = Cs.now();
      let c = !0;
      (function (e, t, n, r) {
        const s = e[0];
        if (null === s) return !1;
        if ("display" === t || "visibility" === t) return !0;
        const i = e[e.length - 1],
          o = qo(s, t),
          a = qo(i, t);
        return (
          !(!o || !a) &&
          ((function (e) {
            const t = e[0];
            if (1 === e.length) return !0;
            for (let n = 0; n < e.length; n++) if (e[n] !== t) return !0;
          })(e) ||
            (("spring" === n || Io(n)) && r))
        );
      })(e, s, i, o) ||
        ((c = !1),
        (!qr.instantAnimations && a) || l?.(eo(e, n, t)),
        (e[0] = e[e.length - 1]),
        Wo(n),
        (n.repeat = 0));
      const d = {
          startTime: r
            ? this.resolvedAt && this.resolvedAt - this.createdAt > 40
              ? this.resolvedAt
              : this.createdAt
            : void 0,
          finalKeyframe: t,
          ...n,
          keyframes: e,
        },
        h = c && !u && Go(d),
        f = d.motionValue?.owner?.current;
      let p;
      if (h)
        try {
          p = new Ko({ ...d, element: f });
        } catch {
          p = new io(d);
        }
      else p = new io(d);
      (p.finished
        .then(() => {
          this.notifyFinished();
        })
        .catch(Xr),
        this.pendingTimeline &&
          ((this.stopTimeline = p.attachTimeline(this.pendingTimeline)),
          (this.pendingTimeline = void 0)),
        (this._animation = p));
    }
    get finished() {
      return this._animation ? this.animation.finished : this._finished;
    }
    then(e, t) {
      return this.finished.finally(e).then(() => {});
    }
    get animation() {
      return (
        this._animation || (this.keyframeResolver?.resume(), (Mo = !0), Co(), Oo(), (Mo = !1)),
        this._animation
      );
    }
    get duration() {
      return this.animation.duration;
    }
    get iterationDuration() {
      return this.animation.iterationDuration;
    }
    get time() {
      return this.animation.time;
    }
    set time(e) {
      this.animation.time = e;
    }
    get speed() {
      return this.animation.speed;
    }
    get state() {
      return this.animation.state;
    }
    set speed(e) {
      this.animation.speed = e;
    }
    get startTime() {
      return this.animation.startTime;
    }
    attachTimeline(e) {
      return (
        this._animation
          ? (this.stopTimeline = this.animation.attachTimeline(e))
          : (this.pendingTimeline = e),
        () => this.stop()
      );
    }
    play() {
      this.animation.play();
    }
    pause() {
      this.animation.pause();
    }
    complete() {
      this.animation.complete();
    }
    cancel() {
      (this._animation && this.animation.cancel(), this.keyframeResolver?.cancel());
    }
  },
  Qo = class {
    constructor(e) {
      ((this.stop = () => this.runAll("stop")), (this.animations = e.filter(Boolean)));
    }
    get finished() {
      return Promise.all(this.animations.map((e) => e.finished));
    }
    getAll(e) {
      return this.animations[0][e];
    }
    setAll(e, t) {
      for (let n = 0; n < this.animations.length; n++) this.animations[n][e] = t;
    }
    attachTimeline(e) {
      const t = this.animations.map((t) => t.attachTimeline(e));
      return () => {
        t.forEach((e, t) => {
          (e && e(), this.animations[t].stop());
        });
      };
    }
    get time() {
      return this.getAll("time");
    }
    set time(e) {
      this.setAll("time", e);
    }
    get speed() {
      return this.getAll("speed");
    }
    set speed(e) {
      this.setAll("speed", e);
    }
    get state() {
      return this.getAll("state");
    }
    get startTime() {
      return this.getAll("startTime");
    }
    get duration() {
      return Jo(this.animations, "duration");
    }
    get iterationDuration() {
      return Jo(this.animations, "iterationDuration");
    }
    runAll(e) {
      this.animations.forEach((t) => t[e]());
    }
    play() {
      this.runAll("play");
    }
    pause() {
      this.runAll("pause");
    }
    cancel() {
      this.runAll("cancel");
    }
    complete() {
      this.runAll("complete");
    }
  };
function Jo(e, t) {
  let n = 0;
  for (let r = 0; r < e.length; r++) {
    const s = e[r][t];
    null !== s && s > n && (n = s);
  }
  return n;
}
var ea = class extends Qo {
    then(e, t) {
      return this.finished.finally(e).then(() => {});
    }
  },
  ta = { current: void 0 },
  na = class {
    constructor(e, t = {}) {
      ((this.canTrackVelocity = null),
        (this.events = {}),
        (this.updateAndNotify = (e) => {
          const t = Cs.now();
          if (
            (this.updatedAt !== t && this.setPrevFrameValue(),
            (this.prev = this.current),
            this.setCurrent(e),
            this.current !== this.prev &&
              (this.events.change?.notify(this.current), this.dependents))
          )
            for (const n of this.dependents) n.dirty();
        }),
        (this.hasAnimated = !1),
        this.setCurrent(e),
        (this.owner = t.owner));
    }
    setCurrent(e) {
      var t;
      ((this.current = e),
        (this.updatedAt = Cs.now()),
        null === this.canTrackVelocity &&
          void 0 !== e &&
          (this.canTrackVelocity = ((t = this.current), !isNaN(parseFloat(t)))));
    }
    setPrevFrameValue(e = this.current) {
      ((this.prevFrameValue = e), (this.prevUpdatedAt = this.updatedAt));
    }
    onChange(e) {
      return this.on("change", e);
    }
    on(e, t) {
      this.events[e] || (this.events[e] = new Zr());
      const n = this.events[e].add(t);
      return "change" === e
        ? () => {
            (n(),
              xs.read(() => {
                this.events.change.getSize() || this.stop();
              }));
          }
        : n;
    }
    clearListeners() {
      for (const e in this.events) this.events[e].clear();
    }
    attach(e, t) {
      ((this.passiveEffect = e), (this.stopPassiveEffect = t));
    }
    set(e) {
      this.passiveEffect ? this.passiveEffect(e, this.updateAndNotify) : this.updateAndNotify(e);
    }
    setWithVelocity(e, t, n) {
      (this.set(t),
        (this.prev = void 0),
        (this.prevFrameValue = e),
        (this.prevUpdatedAt = this.updatedAt - n));
    }
    jump(e, t = !0) {
      (this.updateAndNotify(e),
        (this.prev = e),
        (this.prevUpdatedAt = this.prevFrameValue = void 0),
        t && this.stop(),
        this.stopPassiveEffect && this.stopPassiveEffect());
    }
    dirty() {
      this.events.change?.notify(this.current);
    }
    addDependent(e) {
      (this.dependents || (this.dependents = new Set()), this.dependents.add(e));
    }
    removeDependent(e) {
      this.dependents && this.dependents.delete(e);
    }
    get() {
      return (ta.current && ta.current.push(this), this.current);
    }
    getPrevious() {
      return this.prev;
    }
    getVelocity() {
      const e = Cs.now();
      if (!this.canTrackVelocity || void 0 === this.prevFrameValue || e - this.updatedAt > 30)
        return 0;
      const t = Math.min(this.updatedAt - this.prevUpdatedAt, 30);
      return es(parseFloat(this.current) - parseFloat(this.prevFrameValue), t);
    }
    start(e) {
      return (
        this.stop(),
        new Promise((t) => {
          ((this.hasAnimated = !0),
            (this.animation = e(t)),
            this.events.animationStart && this.events.animationStart.notify());
        }).then(() => {
          (this.events.animationComplete && this.events.animationComplete.notify(),
            this.clearAnimation());
        })
      );
    }
    stop() {
      (this.animation &&
        (this.animation.stop(),
        this.events.animationCancel && this.events.animationCancel.notify()),
        this.clearAnimation());
    }
    isAnimating() {
      return !!this.animation;
    }
    clearAnimation() {
      delete this.animation;
    }
    destroy() {
      (this.dependents?.clear(),
        this.events.destroy?.notify(),
        this.clearListeners(),
        this.stop(),
        this.stopPassiveEffect && this.stopPassiveEffect());
    }
  };
function ra(e, t) {
  return new na(e, t);
}
function sa(e, t) {
  if (e?.inherit && t) {
    const { inherit: n, ...r } = e;
    return { ...t, ...r };
  }
  return e;
}
function ia(e, t) {
  const n = e?.[t] ?? e?.default ?? e;
  return n !== e ? sa(n, e) : n;
}
var oa = { type: "spring", stiffness: 500, damping: 25, restSpeed: 10 },
  aa = { type: "keyframes", duration: 0.8 },
  ua = { type: "keyframes", ease: [0.25, 0.1, 0.35, 1], duration: 0.3 },
  la = (e, { keyframes: t }) =>
    t.length > 2
      ? aa
      : vo.has(e)
        ? e.startsWith("scale")
          ? {
              type: "spring",
              stiffness: 550,
              damping: 0 === t[1] ? 2 * Math.sqrt(550) : 30,
              restSpeed: 10,
            }
          : oa
        : ua,
  ca = new Set([
    "when",
    "delay",
    "delayChildren",
    "staggerChildren",
    "staggerDirection",
    "repeat",
    "repeatType",
    "repeatDelay",
    "from",
    "elapsed",
  ]);
var da =
    (e, t, n, r = {}, s, i) =>
    (o) => {
      const a = ia(r, e) || {},
        u = a.delay || r.delay || 0;
      let { elapsed: l = 0 } = r;
      l -= Qr(u);
      const c = {
        keyframes: Array.isArray(n) ? n : [null, n],
        ease: "easeOut",
        velocity: t.getVelocity(),
        ...a,
        delay: -l,
        onUpdate: (e) => {
          (t.set(e), a.onUpdate && a.onUpdate(e));
        },
        onComplete: () => {
          (o(), a.onComplete && a.onComplete());
        },
        name: e,
        motionValue: t,
        element: i ? void 0 : s,
      };
      ((function (e) {
        for (const t in e) if (!ca.has(t)) return !0;
        return !1;
      })(a) || Object.assign(c, la(e, c)),
        c.duration && (c.duration = Qr(c.duration)),
        c.repeatDelay && (c.repeatDelay = Qr(c.repeatDelay)),
        void 0 !== c.from && (c.keyframes[0] = c.from));
      let d = !1;
      if (
        ((!1 === c.type || (0 === c.duration && !c.repeatDelay)) &&
          (Wo(c), 0 === c.delay && (d = !0)),
        (qr.instantAnimations ||
          qr.skipAnimations ||
          s?.shouldSkipAnimations ||
          a.skipAnimations) &&
          ((d = !0), Wo(c), (c.delay = 0)),
        (c.allowFlatten = !a.type && !a.ease),
        d && !i && void 0 !== t.get())
      ) {
        const e = eo(c.keyframes, a);
        if (void 0 !== e)
          return void xs.update(() => {
            (c.onUpdate(e), c.onComplete());
          });
      }
      return a.isSync ? new io(c) : new Zo(c);
    },
  ha = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;
function fa(e, t, n = 1) {
  const [r, s] = (function (e) {
    const t = ha.exec(e);
    if (!t) return [,];
    const [, n, r, s] = t;
    return [`--${n ?? r}`, s];
  })(e);
  if (!r) return;
  const i = window.getComputedStyle(t).getPropertyValue(r);
  if (i) {
    const e = i.trim();
    return Wr(e) ? parseFloat(e) : e;
  }
  return Vs(s) ? fa(s, t, n + 1) : s;
}
function pa(e) {
  const t = [{}, {}];
  return (
    e?.values.forEach((e, n) => {
      ((t[0][n] = e.get()), (t[1][n] = e.getVelocity()));
    }),
    t
  );
}
function ma(e, t, n, r) {
  if ("function" == typeof t) {
    const [s, i] = pa(r);
    t = t(void 0 !== n ? n : e.custom, s, i);
  }
  if (("string" == typeof t && (t = e.variants && e.variants[t]), "function" == typeof t)) {
    const [s, i] = pa(r);
    t = t(void 0 !== n ? n : e.custom, s, i);
  }
  return t;
}
var ga = new Set(["width", "height", "top", "left", "right", "bottom", ...yo]);
function ya(e, t, n) {
  e.hasValue(t) ? e.getValue(t).set(n) : e.addValue(t, ra(n));
}
function va(e) {
  return ((e) => Array.isArray(e))(e) ? e[e.length - 1] || 0 : e;
}
function ba(e, t) {
  let {
    transitionEnd: n = {},
    transition: r = {},
    ...s
  } = (function (e, t, n) {
    const r = e.getProps();
    return ma(r, t, void 0 !== n ? n : r.custom, e);
  })(e, t) || {};
  s = { ...s, ...n };
  for (const i in s) ya(e, i, va(s[i]));
}
var wa = (e) => Boolean(e && e.getVelocity);
function Sa(e, t) {
  const n = e.getValue("willChange");
  if (((r = n), Boolean(wa(r) && r.add))) return n.add(t);
  if (!n && qr.WillChange) {
    const n = new qr.WillChange("auto");
    (e.addValue("willChange", n), n.add(t));
  }
  var r;
}
function Aa(e) {
  return e.replace(/([A-Z])/g, (e) => `-${e.toLowerCase()}`);
}
var xa = "data-" + Aa("framerAppearId");
function ka(e) {
  return e.props[xa];
}
function Ta({ protectedKeys: e, needsAnimating: t }, n) {
  const r = e.hasOwnProperty(n) && !0 !== t[n];
  return ((t[n] = !1), r);
}
function Ma(e, t, { delay: n = 0, transitionOverride: r, type: s } = {}) {
  let { transition: i, transitionEnd: o, ...a } = t;
  const u = e.getDefaultTransition();
  i = i ? sa(i, u) : u;
  const l = i?.reduceMotion,
    c = i?.skipAnimations;
  r && (i = r);
  const d = [],
    h = s && e.animationState && e.animationState.getState()[s],
    f = i?.path;
  f && f.animateVisualElement(e, a, i, n, d);
  for (const p in a) {
    const t = e.getValue(p, e.latestValues[p] ?? null),
      r = a[p];
    if (void 0 === r || (h && Ta(h, p))) continue;
    const s = { delay: n, ...ia(i || {}, p) };
    c && (s.skipAnimations = !0);
    const o = t.get();
    if (void 0 !== o && !t.isAnimating() && !Array.isArray(r) && r === o && !s.velocity) {
      xs.update(() => t.set(r));
      continue;
    }
    let u = !1;
    if (window.MotionHandoffAnimation) {
      const t = ka(e);
      if (t) {
        const e = window.MotionHandoffAnimation(t, p, xs);
        null !== e && ((s.startTime = e), (u = !0));
      }
    }
    Sa(e, p);
    const f = l ?? e.shouldReduceMotion;
    t.start(da(p, t, r, f && ga.has(p) ? { type: !1 } : s, e, u));
    const m = t.animation;
    m && d.push(m);
  }
  if (o) {
    const t = () =>
      xs.update(() => {
        o && ba(e, o);
      });
    d.length ? Promise.all(d).then(t) : t();
  }
  return d;
}
var Oa = (e) => (t) => t.test(e),
  Ca = [Fs, Ys, Xs, Hs, Zs, Gs, { test: (e) => "auto" === e, parse: (e) => e }],
  Ea = (e) => Ca.find(Oa(e));
function Pa(e) {
  return "number" == typeof e ? 0 === e : null === e || "none" === e || "0" === e || zr(e);
}
var Ra = new Set(["brightness", "contrast", "saturate", "opacity"]);
function Va(e) {
  const [t, n] = e.slice(0, -1).split("(");
  if ("drop-shadow" === t) return e;
  const [r] = n.match(Is) || [];
  if (!r) return e;
  const s = n.replace(r, "");
  let i = Ra.has(t) ? 1 : 0;
  return (r !== n && (i *= 100), t + "(" + i + s + ")");
}
var $a = /\b([a-z-]*)\(.*?\)/gu,
  Da = {
    ...ui,
    getAnimatableNone: (e) => {
      const t = e.match($a);
      return t ? t.map(Va).join(" ") : e;
    },
  },
  Fa = {
    ...ui,
    getAnimatableNone: (e) => {
      const t = ui.parse(e);
      return ui.createTransformer(e)(
        t.map((e) => ("number" == typeof e ? 0 : "object" == typeof e ? { ...e, alpha: 1 } : e)),
      );
    },
  },
  ja = { ...Fs, transform: Math.round },
  _a = {
    borderWidth: Ys,
    borderTopWidth: Ys,
    borderRightWidth: Ys,
    borderBottomWidth: Ys,
    borderLeftWidth: Ys,
    borderRadius: Ys,
    borderTopLeftRadius: Ys,
    borderTopRightRadius: Ys,
    borderBottomRightRadius: Ys,
    borderBottomLeftRadius: Ys,
    width: Ys,
    maxWidth: Ys,
    height: Ys,
    maxHeight: Ys,
    top: Ys,
    right: Ys,
    bottom: Ys,
    left: Ys,
    inset: Ys,
    insetBlock: Ys,
    insetBlockStart: Ys,
    insetBlockEnd: Ys,
    insetInline: Ys,
    insetInlineStart: Ys,
    insetInlineEnd: Ys,
    padding: Ys,
    paddingTop: Ys,
    paddingRight: Ys,
    paddingBottom: Ys,
    paddingLeft: Ys,
    paddingBlock: Ys,
    paddingBlockStart: Ys,
    paddingBlockEnd: Ys,
    paddingInline: Ys,
    paddingInlineStart: Ys,
    paddingInlineEnd: Ys,
    margin: Ys,
    marginTop: Ys,
    marginRight: Ys,
    marginBottom: Ys,
    marginLeft: Ys,
    marginBlock: Ys,
    marginBlockStart: Ys,
    marginBlockEnd: Ys,
    marginInline: Ys,
    marginInlineStart: Ys,
    marginInlineEnd: Ys,
    fontSize: Ys,
    backgroundPositionX: Ys,
    backgroundPositionY: Ys,
    ...{
      rotate: Hs,
      pathRotation: Hs,
      rotateX: Hs,
      rotateY: Hs,
      rotateZ: Hs,
      scale: _s,
      scaleX: _s,
      scaleY: _s,
      scaleZ: _s,
      skew: Hs,
      skewX: Hs,
      skewY: Hs,
      distance: Ys,
      translateX: Ys,
      translateY: Ys,
      translateZ: Ys,
      x: Ys,
      y: Ys,
      z: Ys,
      perspective: Ys,
      transformPerspective: Ys,
      opacity: js,
      originX: Qs,
      originY: Qs,
      originZ: Ys,
    },
    zIndex: ja,
    fillOpacity: js,
    strokeOpacity: js,
    numOctaves: ja,
  },
  Na = {
    ..._a,
    color: ei,
    backgroundColor: ei,
    outlineColor: ei,
    fill: ei,
    stroke: ei,
    borderColor: ei,
    borderTopColor: ei,
    borderRightColor: ei,
    borderBottomColor: ei,
    borderLeftColor: ei,
    filter: Da,
    WebkitFilter: Da,
    mask: Fa,
    WebkitMask: Fa,
  },
  Ia = (e) => Na[e],
  Ba = new Set([Da, Fa]);
function La(e, t) {
  let n = Ia(e);
  return (Ba.has(n) || (n = ui), n.getAnimatableNone ? n.getAnimatableNone(t) : void 0);
}
var Ua = new Set(["auto", "none", "0"]);
var Ka = class extends Eo {
  constructor(e, t, n, r, s) {
    super(e, t, n, r, s, !0);
  }
  readKeyframes() {
    const { unresolvedKeyframes: e, element: t, name: n } = this;
    if (!t || !t.current) return;
    super.readKeyframes();
    for (let a = 0; a < e.length; a++) {
      let n = e[a];
      if ("string" == typeof n && ((n = n.trim()), Vs(n))) {
        const r = fa(n, t.current);
        (void 0 !== r && (e[a] = r), a === e.length - 1 && (this.finalKeyframe = n));
      }
    }
    if ((this.resolveNoneKeyframes(), !ga.has(n) || 2 !== e.length)) return;
    const [r, s] = e,
      i = Ea(r),
      o = Ea(s);
    if (Ds(r) !== Ds(s) && Ao[n]) this.needsMeasurement = !0;
    else if (i !== o)
      if (bo(i) && bo(o))
        for (let a = 0; a < e.length; a++) {
          const t = e[a];
          "string" == typeof t && (e[a] = parseFloat(t));
        }
      else Ao[n] && (this.needsMeasurement = !0);
  }
  resolveNoneKeyframes() {
    const { unresolvedKeyframes: e, name: t } = this,
      n = [];
    for (let r = 0; r < e.length; r++) (null === e[r] || Pa(e[r])) && n.push(r);
    n.length &&
      (function (e, t, n) {
        let r,
          s = 0;
        for (; s < e.length && !r;) {
          const t = e[s];
          ("string" == typeof t && !Ua.has(t) && ii(t).values.length && (r = e[s]), s++);
        }
        if (r && n) for (const i of t) e[i] = La(n, r);
      })(e, n, t);
  }
  measureInitialState() {
    const { element: e, unresolvedKeyframes: t, name: n } = this;
    if (!e || !e.current) return;
    ("height" === n && (this.suspendedScrollY = window.pageYOffset),
      (this.measuredOrigin = Ao[n](e.measureViewportBox(), window.getComputedStyle(e.current))),
      (t[0] = this.measuredOrigin));
    const r = t[t.length - 1];
    void 0 !== r && e.getValue(n, r).jump(r, !1);
  }
  measureEndState() {
    const { element: e, name: t, unresolvedKeyframes: n } = this;
    if (!e || !e.current) return;
    const r = e.getValue(t);
    r && r.jump(this.measuredOrigin, !1);
    const s = n.length - 1,
      i = n[s];
    ((n[s] = Ao[t](e.measureViewportBox(), window.getComputedStyle(e.current))),
      null !== i && void 0 === this.finalKeyframe && (this.finalKeyframe = i),
      this.removedTransforms?.length &&
        this.removedTransforms.forEach(([t, n]) => {
          e.getValue(t).set(n);
        }),
      this.resolveNoneKeyframes());
  }
};
var qa = (e, t) => (t && "number" == typeof e ? t.transform(e) : e),
  { schedule: Wa, cancel: za } = Ss(queueMicrotask, !1);
function Ha(e) {
  return "object" == typeof (t = e) && null !== t && "ownerSVGElement" in e;
  var t;
}
var Xa = [...Ca, ei, ui],
  Ya = () => ({ x: { min: 0, max: 0 }, y: { min: 0, max: 0 } }),
  Ga = new WeakMap();
var Za = [
  "initial",
  "animate",
  "whileInView",
  "whileFocus",
  "whileHover",
  "whileTap",
  "whileDrag",
  "exit",
];
function Qa(e) {
  return (
    (null !== (t = e.animate) && "object" == typeof t && "function" == typeof t.start) ||
    Za.some((t) =>
      (function (e) {
        return "string" == typeof e || Array.isArray(e);
      })(e[t]),
    )
  );
  var t;
}
var Ja = { current: null },
  eu = { current: !1 },
  tu = "undefined" != typeof window;
var nu = [
    "AnimationStart",
    "AnimationComplete",
    "Update",
    "BeforeLayoutMeasure",
    "LayoutMeasure",
    "LayoutAnimationStart",
    "LayoutAnimationComplete",
  ],
  ru = {},
  su = class {
    scrapeMotionValuesFromProps(e, t, n) {
      return {};
    }
    constructor(
      {
        parent: e,
        props: t,
        presenceContext: n,
        reducedMotionConfig: r,
        skipAnimations: s,
        blockInitialAnimation: i,
        visualState: o,
      },
      a = {},
    ) {
      ((this.current = null),
        (this.children = new Set()),
        (this.isVariantNode = !1),
        (this.isControllingVariants = !1),
        (this.shouldReduceMotion = null),
        (this.shouldSkipAnimations = !1),
        (this.values = new Map()),
        (this.KeyframeResolver = Eo),
        (this.features = {}),
        (this.valueSubscriptions = new Map()),
        (this.prevMotionValues = {}),
        (this.hasBeenMounted = !1),
        (this.events = {}),
        (this.propEventSubscriptions = {}),
        (this.notifyUpdate = () => this.notify("Update", this.latestValues)),
        (this.render = () => {
          this.current &&
            (this.triggerBuild(),
            this.renderInstance(this.current, this.renderState, this.props.style, this.projection));
        }),
        (this.renderScheduledAt = 0),
        (this.scheduleRender = () => {
          const e = Cs.now();
          this.renderScheduledAt < e &&
            ((this.renderScheduledAt = e), xs.render(this.render, !1, !0));
        }));
      const { latestValues: u, renderState: l } = o;
      ((this.latestValues = u),
        (this.baseTarget = { ...u }),
        (this.initialValues = t.initial ? { ...u } : {}),
        (this.renderState = l),
        (this.parent = e),
        (this.props = t),
        (this.presenceContext = n),
        (this.depth = e ? e.depth + 1 : 0),
        (this.reducedMotionConfig = r),
        (this.skipAnimationsConfig = s),
        (this.options = a),
        (this.blockInitialAnimation = Boolean(i)),
        (this.isControllingVariants = Qa(t)),
        (this.isVariantNode = (function (e) {
          return Boolean(Qa(e) || e.variants);
        })(t)),
        this.isVariantNode && (this.variantChildren = new Set()),
        (this.manuallyAnimateOnMount = Boolean(e && e.current)));
      const { willChange: c, ...d } = this.scrapeMotionValuesFromProps(t, {}, this);
      for (const h in d) {
        const e = d[h];
        void 0 !== u[h] && wa(e) && e.set(u[h]);
      }
    }
    mount(e) {
      if (this.hasBeenMounted)
        for (const t in this.initialValues)
          (this.values.get(t)?.jump(this.initialValues[t]),
            (this.latestValues[t] = this.initialValues[t]));
      ((this.current = e),
        Ga.set(e, this),
        this.projection && !this.projection.instance && this.projection.mount(e),
        this.parent &&
          this.isVariantNode &&
          !this.isControllingVariants &&
          (this.removeFromVariantTree = this.parent.addVariantChild(this)),
        this.values.forEach((e, t) => this.bindToMotionValue(t, e)),
        "never" === this.reducedMotionConfig
          ? (this.shouldReduceMotion = !1)
          : "always" === this.reducedMotionConfig
            ? (this.shouldReduceMotion = !0)
            : (eu.current ||
                (function () {
                  if (((eu.current = !0), tu))
                    if (window.matchMedia) {
                      const e = window.matchMedia("(prefers-reduced-motion)"),
                        t = () => (Ja.current = e.matches);
                      (e.addEventListener("change", t), t());
                    } else Ja.current = !1;
                })(),
              (this.shouldReduceMotion = Ja.current)),
        (this.shouldSkipAnimations = this.skipAnimationsConfig ?? !1),
        this.parent?.addChild(this),
        this.update(this.props, this.presenceContext),
        (this.hasBeenMounted = !0));
    }
    unmount() {
      (this.projection && this.projection.unmount(),
        ks(this.notifyUpdate),
        ks(this.render),
        this.valueSubscriptions.forEach((e) => e()),
        this.valueSubscriptions.clear(),
        this.removeFromVariantTree && this.removeFromVariantTree(),
        this.parent?.removeChild(this));
      for (const e in this.events) this.events[e].clear();
      for (const e in this.features) {
        const t = this.features[e];
        t && (t.unmount(), (t.isMounted = !1));
      }
      this.current = null;
    }
    addChild(e) {
      (this.children.add(e),
        this.enteringChildren ?? (this.enteringChildren = new Set()),
        this.enteringChildren.add(e));
    }
    removeChild(e) {
      (this.children.delete(e), this.enteringChildren && this.enteringChildren.delete(e));
    }
    bindToMotionValue(e, t) {
      if (
        (this.valueSubscriptions.has(e) && this.valueSubscriptions.get(e)(),
        t.accelerate && zo.has(e) && this.current instanceof HTMLElement)
      ) {
        const { factory: n, keyframes: r, times: s, ease: i, duration: o } = t.accelerate,
          a = new Bo({
            element: this.current,
            name: e,
            keyframes: r,
            times: s,
            ease: i,
            duration: Qr(o),
          }),
          u = n(a);
        return void this.valueSubscriptions.set(e, () => {
          (u(), a.cancel());
        });
      }
      const n = vo.has(e);
      n && this.onBindTransform && this.onBindTransform();
      const r = t.on("change", (t) => {
        ((this.latestValues[e] = t),
          this.props.onUpdate && xs.preRender(this.notifyUpdate),
          n && this.projection && (this.projection.isTransformDirty = !0),
          this.scheduleRender());
      });
      let s;
      ("undefined" != typeof window &&
        window.MotionCheckAppearSync &&
        (s = window.MotionCheckAppearSync(this, e, t)),
        this.valueSubscriptions.set(e, () => {
          (r(), s && s());
        }));
    }
    sortNodePosition(e) {
      return this.current && this.sortInstanceNodePosition && this.type === e.type
        ? this.sortInstanceNodePosition(this.current, e.current)
        : 0;
    }
    updateFeatures() {
      let e = "animation";
      for (e in ru) {
        const t = ru[e];
        if (!t) continue;
        const { isEnabled: n, Feature: r } = t;
        if (
          (!this.features[e] && r && n(this.props) && (this.features[e] = new r(this)),
          this.features[e])
        ) {
          const t = this.features[e];
          t.isMounted ? t.update() : (t.mount(), (t.isMounted = !0));
        }
      }
    }
    triggerBuild() {
      this.build(this.renderState, this.latestValues, this.props);
    }
    measureViewportBox() {
      return this.current
        ? this.measureInstanceViewportBox(this.current, this.props)
        : { x: { min: 0, max: 0 }, y: { min: 0, max: 0 } };
    }
    getStaticValue(e) {
      return this.latestValues[e];
    }
    setStaticValue(e, t) {
      this.latestValues[e] = t;
    }
    update(e, t) {
      ((e.transformTemplate || this.props.transformTemplate) && this.scheduleRender(),
        (this.prevProps = this.props),
        (this.props = e),
        (this.prevPresenceContext = this.presenceContext),
        (this.presenceContext = t));
      for (let n = 0; n < nu.length; n++) {
        const t = nu[n];
        this.propEventSubscriptions[t] &&
          (this.propEventSubscriptions[t](), delete this.propEventSubscriptions[t]);
        const r = e["on" + t];
        r && (this.propEventSubscriptions[t] = this.on(t, r));
      }
      ((this.prevMotionValues = (function (e, t, n) {
        for (const r in t) {
          const s = t[r],
            i = n[r];
          if (wa(s)) e.addValue(r, s);
          else if (wa(i)) e.addValue(r, ra(s, { owner: e }));
          else if (i !== s)
            if (e.hasValue(r)) {
              const t = e.getValue(r);
              !0 === t.liveStyle ? t.jump(s) : t.hasAnimated || t.set(s);
            } else {
              const t = e.getStaticValue(r);
              e.addValue(r, ra(void 0 !== t ? t : s, { owner: e }));
            }
        }
        for (const r in n) void 0 === t[r] && e.removeValue(r);
        return t;
      })(
        this,
        this.scrapeMotionValuesFromProps(e, this.prevProps || {}, this),
        this.prevMotionValues,
      )),
        this.handleChildMotionValue && this.handleChildMotionValue());
    }
    getProps() {
      return this.props;
    }
    getVariant(e) {
      return this.props.variants ? this.props.variants[e] : void 0;
    }
    getDefaultTransition() {
      return this.props.transition;
    }
    getTransformPagePoint() {
      return this.props.transformPagePoint;
    }
    getClosestVariantNode() {
      return this.isVariantNode ? this : this.parent ? this.parent.getClosestVariantNode() : void 0;
    }
    addVariantChild(e) {
      const t = this.getClosestVariantNode();
      if (t)
        return (t.variantChildren && t.variantChildren.add(e), () => t.variantChildren.delete(e));
    }
    addValue(e, t) {
      const n = this.values.get(e);
      t !== n &&
        (n && this.removeValue(e),
        this.bindToMotionValue(e, t),
        this.values.set(e, t),
        (this.latestValues[e] = t.get()));
    }
    removeValue(e) {
      this.values.delete(e);
      const t = this.valueSubscriptions.get(e);
      (t && (t(), this.valueSubscriptions.delete(e)),
        delete this.latestValues[e],
        this.removeValueFromRenderState(e, this.renderState));
    }
    hasValue(e) {
      return this.values.has(e);
    }
    getValue(e, t) {
      if (this.props.values && this.props.values[e]) return this.props.values[e];
      let n = this.values.get(e);
      return (
        void 0 === n &&
          void 0 !== t &&
          ((n = ra(null === t ? void 0 : t, { owner: this })), this.addValue(e, n)),
        n
      );
    }
    readValue(e, t) {
      let n =
        void 0 === this.latestValues[e] && this.current
          ? (this.getBaseTargetFromProps(this.props, e) ??
            this.readValueFromInstance(this.current, e, this.options))
          : this.latestValues[e];
      var r;
      return (
        null != n &&
          ("string" == typeof n && (Wr(n) || zr(n))
            ? (n = parseFloat(n))
            : ((r = n), !Xa.find(Oa(r)) && ui.test(t) && (n = La(e, t))),
          this.setBaseTarget(e, wa(n) ? n.get() : n)),
        wa(n) ? n.get() : n
      );
    }
    setBaseTarget(e, t) {
      this.baseTarget[e] = t;
    }
    getBaseTarget(e) {
      const { initial: t } = this.props;
      let n;
      if ("string" == typeof t || "object" == typeof t) {
        const r = ma(this.props, t, this.presenceContext?.custom);
        r && (n = r[e]);
      }
      if (t && void 0 !== n) return n;
      const r = this.getBaseTargetFromProps(this.props, e);
      return void 0 === r || wa(r)
        ? void 0 !== this.initialValues[e] && void 0 === n
          ? void 0
          : this.baseTarget[e]
        : r;
    }
    on(e, t) {
      return (this.events[e] || (this.events[e] = new Zr()), this.events[e].add(t));
    }
    notify(e, ...t) {
      this.events[e] && this.events[e].notify(...t);
    }
    scheduleRenderMicrotask() {
      Wa.render(this.render);
    }
  },
  iu = class extends su {
    constructor() {
      (super(...arguments), (this.KeyframeResolver = Ka));
    }
    sortInstanceNodePosition(e, t) {
      return 2 & e.compareDocumentPosition(t) ? 1 : -1;
    }
    getBaseTargetFromProps(e, t) {
      const n = e.style;
      return n ? n[t] : void 0;
    }
    removeValueFromRenderState(e, { vars: t, style: n }) {
      (delete t[e], delete n[e]);
    }
    handleChildMotionValue() {
      this.childSubscription && (this.childSubscription(), delete this.childSubscription);
      const { children: e } = this.props;
      wa(e) &&
        (this.childSubscription = e.on("change", (e) => {
          this.current && (this.current.textContent = `${e}`);
        }));
    }
  };
var ou = { x: "translateX", y: "translateY", z: "translateZ", transformPerspective: "perspective" },
  au = yo.length;
function uu(e, t, n) {
  const { style: r, vars: s, transformOrigin: i } = e;
  let o = !1,
    a = !1;
  for (const u in t) {
    const e = t[u];
    if (vo.has(u)) o = !0;
    else if (Ps(u)) s[u] = e;
    else {
      const t = qa(e, _a[u]);
      u.startsWith("origin") ? ((a = !0), (i[u] = t)) : (r[u] = t);
    }
  }
  if (
    (t.transform ||
      (o || n
        ? (r.transform = (function (e, t, n) {
            let r = "",
              s = !0;
            for (let o = 0; o < au; o++) {
              const i = yo[o],
                a = e[i];
              if (void 0 === a) continue;
              let u = !0;
              if ("number" == typeof a) u = a === (i.startsWith("scale") ? 1 : 0);
              else {
                const e = parseFloat(a);
                u = i.startsWith("scale") ? 1 === e : 0 === e;
              }
              if (!u || n) {
                const e = qa(a, _a[i]);
                (u || ((s = !1), (r += `${ou[i] || i}(${e}) `)), n && (t[i] = e));
              }
            }
            const i = e.pathRotation;
            return (
              i && ((s = !1), (r += `rotate(${qa(i, _a.pathRotation)}) `)),
              (r = r.trim()),
              n ? (r = n(t, s ? "" : r)) : s && (r = "none"),
              r
            );
          })(t, e.transform, n))
        : r.transform && (r.transform = "none")),
    a)
  ) {
    const { originX: e = "50%", originY: t = "50%", originZ: n = 0 } = i;
    r.transformOrigin = `${e} ${t} ${n}`;
  }
}
function lu(e, { style: t, vars: n }, r, s) {
  const i = e.style;
  let o;
  for (o in t) i[o] = t[o];
  for (o in (s?.applyProjectionStyles(i, r), n)) i.setProperty(o, n[o]);
}
function cu(e, t) {
  return t.max === t.min ? 0 : (e / (t.max - t.min)) * 100;
}
var du = {
    correct: (e, t) => {
      if (!t.target) return e;
      if ("string" == typeof e) {
        if (!Ys.test(e)) return e;
        e = parseFloat(e);
      }
      return `${cu(e, t.target.x)}% ${cu(e, t.target.y)}%`;
    },
  },
  hu = {
    correct: (e, { treeScale: t, projectionDelta: n }) => {
      const r = e,
        s = ui.parse(e);
      if (s.length > 5) return r;
      const i = ui.createTransformer(e),
        o = "number" != typeof s[0] ? 1 : 0,
        a = n.x.scale * t.x,
        u = n.y.scale * t.y;
      ((s[0 + o] /= a), (s[1 + o] /= u));
      const l = di(a, u, 0.5);
      return (
        "number" == typeof s[2 + o] && (s[2 + o] /= l),
        "number" == typeof s[3 + o] && (s[3 + o] /= l),
        i(s)
      );
    },
  },
  fu = {
    borderRadius: {
      ...du,
      applyTo: [
        "borderTopLeftRadius",
        "borderTopRightRadius",
        "borderBottomRightRadius",
        "borderBottomLeftRadius",
      ],
    },
    borderTopLeftRadius: du,
    borderTopRightRadius: du,
    borderBottomLeftRadius: du,
    borderBottomRightRadius: du,
    boxShadow: hu,
  };
function pu(e, { layout: t, layoutId: n }) {
  return (
    vo.has(e) || e.startsWith("origin") || ((t || void 0 !== n) && (!!fu[e] || "opacity" === e))
  );
}
function mu(e, t, n) {
  const r = e.style,
    s = t?.style,
    i = {};
  if (!r) return i;
  for (const o in r)
    (wa(r[o]) || (s && wa(s[o])) || pu(o, e) || void 0 !== n?.getValue(o)?.liveStyle) &&
      (i[o] = r[o]);
  return i;
}
var gu = class extends iu {
  constructor() {
    (super(...arguments), (this.type = "html"), (this.renderInstance = lu));
  }
  mount(e) {
    (Boolean(e.style), super.mount(e));
  }
  readValueFromInstance(e, t) {
    if (vo.has(t))
      return this.projection?.isProjecting
        ? po(t)
        : ((e, t) => {
            const { transform: n = "none" } = getComputedStyle(e);
            return mo(n, t);
          })(e, t);
    {
      const r = ((n = e), window.getComputedStyle(n)),
        s = (Ps(t) ? r.getPropertyValue(t) : r[t]) || 0;
      return "string" == typeof s ? s.trim() : s;
    }
    var n;
  }
  measureInstanceViewportBox(e, { transformPagePoint: t }) {
    return (function (e, t) {
      return (function ({ top: e, left: t, right: n, bottom: r }) {
        return { x: { min: t, max: n }, y: { min: e, max: r } };
      })(
        (function (e, t) {
          if (!t) return e;
          const n = t({ x: e.left, y: e.top }),
            r = t({ x: e.right, y: e.bottom });
          return { top: n.y, left: n.x, bottom: r.y, right: r.x };
        })(e.getBoundingClientRect(), t),
      );
    })(e, t);
  }
  build(e, t, n) {
    uu(e, t, n.transformTemplate);
  }
  scrapeMotionValuesFromProps(e, t, n) {
    return mu(e, t, n);
  }
};
var yu = class extends su {
    constructor() {
      (super(...arguments), (this.type = "object"));
    }
    readValueFromInstance(e, t) {
      if (
        (function (e, t) {
          return e in t;
        })(t, e)
      ) {
        const n = e[t];
        if ("string" == typeof n || "number" == typeof n) return n;
      }
    }
    getBaseTargetFromProps() {}
    removeValueFromRenderState(e, t) {
      delete t.output[e];
    }
    measureInstanceViewportBox() {
      return { x: { min: 0, max: 0 }, y: { min: 0, max: 0 } };
    }
    build(e, t) {
      Object.assign(e.output, t);
    }
    renderInstance(e, { output: t }) {
      Object.assign(e, t);
    }
    sortInstanceNodePosition() {
      return 0;
    }
  },
  vu = { offset: "stroke-dashoffset", array: "stroke-dasharray" },
  bu = { offset: "strokeDashoffset", array: "strokeDasharray" };
var wu = ["offsetDistance", "offsetPath", "offsetRotate", "offsetAnchor"];
function Su(
  e,
  { attrX: t, attrY: n, attrScale: r, pathLength: s, pathSpacing: i = 1, pathOffset: o = 0, ...a },
  u,
  l,
  c,
) {
  if ((uu(e, a, l), u)) return void (e.style.viewBox && (e.attrs.viewBox = e.style.viewBox));
  ((e.attrs = e.style), (e.style = {}));
  const { attrs: d, style: h } = e;
  (d.transform && ((h.transform = d.transform), delete d.transform),
    (h.transform || d.transformOrigin) &&
      ((h.transformOrigin = d.transformOrigin ?? "50% 50%"), delete d.transformOrigin),
    h.transform && ((h.transformBox = c?.transformBox ?? "fill-box"), delete d.transformBox));
  for (const f of wu) void 0 !== d[f] && ((h[f] = d[f]), delete d[f]);
  (void 0 !== t && (d.x = t),
    void 0 !== n && (d.y = n),
    void 0 !== r && (d.scale = r),
    void 0 !== s &&
      (function (e, t, n = 1, r = 0, s = !0) {
        e.pathLength = 1;
        const i = s ? vu : bu;
        ((e[i.offset] = "" + -r), (e[i.array] = `${t} ${n}`));
      })(d, s, i, o, !1));
}
var Au = new Set([
  "baseFrequency",
  "diffuseConstant",
  "kernelMatrix",
  "kernelUnitLength",
  "keySplines",
  "keyTimes",
  "limitingConeAngle",
  "markerHeight",
  "markerWidth",
  "numOctaves",
  "targetX",
  "targetY",
  "surfaceScale",
  "specularConstant",
  "specularExponent",
  "stdDeviation",
  "tableValues",
  "viewBox",
  "gradientTransform",
  "pathLength",
  "startOffset",
  "textLength",
  "lengthAdjust",
]);
var xu = class extends iu {
  constructor() {
    (super(...arguments),
      (this.type = "svg"),
      (this.isSVGTag = !1),
      (this.measureInstanceViewportBox = Ya));
  }
  getBaseTargetFromProps(e, t) {
    return e[t];
  }
  readValueFromInstance(e, t) {
    if (vo.has(t)) {
      const e = Ia(t);
      return (e && e.default) || 0;
    }
    return ((t = Au.has(t) ? t : Aa(t)), e.getAttribute(t));
  }
  scrapeMotionValuesFromProps(e, t, n) {
    return (function (e, t, n) {
      const r = mu(e, t, n);
      for (const s in e)
        (wa(e[s]) || wa(t[s])) &&
          (r[-1 !== yo.indexOf(s) ? "attr" + s.charAt(0).toUpperCase() + s.substring(1) : s] =
            e[s]);
      return r;
    })(e, t, n);
  }
  build(e, t, n) {
    Su(e, t, this.isSVGTag, n.transformTemplate, n.style);
  }
  renderInstance(e, t, n, r) {
    !(function (e, t, n, r) {
      lu(e, t, void 0, r);
      for (const s in t.attrs) e.setAttribute(Au.has(s) ? s : Aa(s), t.attrs[s]);
    })(e, t, 0, r);
  }
  mount(e) {
    var t;
    ((this.isSVGTag = "string" == typeof (t = e.tagName) && "svg" === t.toLowerCase()),
      super.mount(e));
  }
};
function ku(e) {
  return "object" == typeof e && !Array.isArray(e);
}
function Tu(e, t, n, r) {
  return null == e
    ? []
    : "string" == typeof e && ku(t)
      ? (function (e, t, n) {
          if (null == e) return [];
          if (e instanceof EventTarget) return [e];
          if ("string" == typeof e) {
            let r = document;
            t && (r = t.current);
            const s = n?.[e] ?? r.querySelectorAll(e);
            return s ? Array.from(s) : [];
          }
          return Array.from(e).filter((e) => null != e);
        })(e, n, r)
      : e instanceof NodeList
        ? Array.from(e)
        : Array.isArray(e)
          ? e.filter((e) => null != e)
          : [e];
}
function Mu(e, t, n) {
  return e * (t + 1) + n * t;
}
function Ou(e, t, n, r) {
  return "number" == typeof t
    ? t
    : t.startsWith("-") || t.startsWith("+")
      ? Math.max(0, e + parseFloat(t))
      : "<" === t
        ? n
        : t.startsWith("<")
          ? Math.max(0, n + parseFloat(t.slice(1)))
          : (r.get(t) ?? e);
}
function Cu(e, t, n, r, s, i) {
  !(function (e, t, n) {
    for (let r = 0; r < e.length; r++) {
      const s = e[r];
      s.at > t && s.at < n && (Ur(e, s), r--);
    }
  })(e, s, i);
  for (let o = 0; o < t.length; o++) e.push({ value: t[o], at: di(s, i, r[o]), easing: gs(n, o) });
}
function Eu(e, t, n = 0) {
  const r = t + 1 + t * n;
  for (let s = 0; s < e.length; s++) e[s] = e[s] / r;
}
function Pu(e, t) {
  return e.at === t.at ? (null === e.value ? 1 : null === t.value ? -1 : 0) : e.at - t.at;
}
function Ru(e, t) {
  return (!t.has(e) && t.set(e, {}), t.get(e));
}
function Vu(e, t) {
  return (t[e] || (t[e] = []), t[e]);
}
function $u(e) {
  return Array.isArray(e) ? e : [e];
}
function Du(e, t) {
  return e && e[t] ? { ...e, ...e[t] } : { ...e };
}
var Fu = (e) => "number" == typeof e,
  ju = (e) => e.every(Fu);
function _u(e) {
  const t = {
      presenceContext: null,
      props: {},
      visualState: {
        renderState: { transform: {}, transformOrigin: {}, style: {}, vars: {}, attrs: {} },
        latestValues: {},
      },
    },
    n =
      Ha(e) &&
      !(function (e) {
        return Ha(e) && "svg" === e.tagName;
      })(e)
        ? new xu(t)
        : new gu(t);
  (n.mount(e), Ga.set(e, n));
}
function Nu(e) {
  const t = new yu({
    presenceContext: null,
    props: {},
    visualState: { renderState: { output: {} }, latestValues: {} },
  });
  (t.mount(e), Ga.set(e, t));
}
function Iu(e, t, n, r) {
  const s = [];
  if (
    (function (e, t) {
      return wa(e) || "number" == typeof e || ("string" == typeof e && !ku(t));
    })(e, t)
  )
    s.push(
      (function (e, t, n) {
        const r = wa(e) ? e : ra(e);
        return (r.start(da("", r, t, n)), r.animation);
      })(e, (ku(t) && t.default) || t, (n && n.default) || n),
    );
  else {
    if (null == e) return s;
    const i = Tu(e, t, r),
      o = i.length;
    Boolean(o);
    for (let e = 0; e < o; e++) {
      const r = i[e],
        a = r instanceof Element ? _u : Nu;
      Ga.has(r) || a(r);
      const u = Ga.get(r),
        l = { ...n };
      ("delay" in l && "function" == typeof l.delay && (l.delay = l.delay(e, o)),
        s.push(...Ma(u, { ...t, transition: l }, {})));
    }
  }
  return s;
}
function Bu(e, t, n) {
  const r = [];
  return (
    (function (e, { defaultTransition: t = {}, ...n } = {}, r, s) {
      const i = t.duration || 0.3,
        o = new Map(),
        a = new Map(),
        u = {},
        l = new Map();
      let c = 0,
        d = 0,
        h = 0;
      for (let f = 0; f < e.length; f++) {
        const n = e[f];
        if ("string" == typeof n) {
          l.set(n, d);
          continue;
        }
        if (!Array.isArray(n)) {
          l.set(n.name, Ou(d, n.at, c, l));
          continue;
        }
        let [o, p, m = {}] = n;
        void 0 !== m.at && (d = Ou(d, m.at, c, l));
        let g = 0;
        const y = (e, n, r, o = 0, a = 0) => {
          const u = $u(e),
            {
              delay: l = 0,
              times: c = Gi(u),
              type: f = t.type || "keyframes",
              repeat: p,
              repeatType: m,
              repeatDelay: y = 0,
              ...v
            } = n;
          let { ease: b = t.ease || "easeOut", duration: w } = n;
          const S = "function" == typeof l ? l(o, a) : l,
            A = u.length,
            x = Io(f) ? f : s?.[f || "keyframes"];
          if (A <= 2 && x) {
            let e = 100;
            if (2 === A && ju(u)) {
              const t = u[1] - u[0];
              e = Math.abs(t);
            }
            const n = { ...t, ...v };
            void 0 !== w && (n.duration = Qr(w));
            const r = Mi(n, e, x);
            ((b = r.ease), (w = r.duration));
          }
          w ?? (w = i);
          const k = d + S;
          1 === c.length && 0 === c[0] && (c[1] = 1);
          const T = c.length - u.length;
          if ((T > 0 && Yi(c, T), 1 === u.length && u.unshift(null), p && p < 20)) {
            const e = w > 0 ? y / w : 0;
            w = Mu(w, p, y);
            const t = [...u],
              n = [...c];
            b = Array.isArray(b) ? [...b] : [b];
            const r = [...b],
              s = "reverse" === m || "mirror" === m;
            let i = t,
              o = r;
            s &&
              ((i = [...t].reverse()),
              "reverse" === m &&
                (o = [...r].reverse().map((e) => ("function" == typeof e ? ss(e) : e))));
            for (let a = 0; a < p; a++) {
              const l = s && a % 2 == 0,
                d = l ? i : t,
                h = l ? o : r,
                f = (a + 1) * (1 + e);
              (e > 0 && (u.push(u[u.length - 1]), c.push(f), b.push("linear")), u.push(...d));
              for (let e = 0; e < d.length; e++)
                (c.push(n[e] + f), b.push(0 === e ? "linear" : gs(h, e - 1)));
            }
            Eu(c, p, e);
          }
          const M = k + w;
          (Cu(r, u, b, c, k, M), (g = Math.max(S + w, g)), (h = Math.max(M, h)));
        };
        if (wa(o)) y(p, m, Vu("default", Ru(o, a)));
        else {
          const e = Tu(o, p, r, u),
            t = e.length;
          for (let n = 0; n < t; n++) {
            const r = Ru(e[n], a);
            for (const e in p) y(p[e], Du(m, e), Vu(e, r), n, t);
          }
        }
        ((c = d), (d += g));
      }
      return (
        a.forEach((e, r) => {
          for (const s in e) {
            const i = e[s];
            i.sort(Pu);
            const a = [],
              u = [],
              l = [];
            for (let e = 0; e < i.length; e++) {
              const { at: t, value: n, easing: r } = i[e];
              (a.push(n), u.push(Gr(0, h, t)), l.push(r || "easeOut"));
            }
            (0 !== u[0] && (u.unshift(0), a.unshift(a[0]), l.unshift("easeInOut")),
              1 !== u[u.length - 1] && (u.push(1), a.push(null)),
              o.has(r) || o.set(r, { keyframes: {}, transition: {} }));
            const c = o.get(r);
            c.keyframes[s] = a;
            const { type: d, ...f } = t;
            c.transition[s] = { ...f, duration: h, ease: l, times: u, ...n };
          }
        }),
        o
      );
    })(
      e.map((e) => {
        if (Array.isArray(e) && "function" == typeof e[0]) {
          const t = e[0],
            n = ra(0);
          return (
            n.on("change", t),
            1 === e.length ? [n, [0, 1]] : 2 === e.length ? [n, [0, 1], e[1]] : [n, e[1], e[2]]
          );
        }
        return e;
      }),
      t,
      n,
      { spring: Wi },
    ).forEach(({ keyframes: e, transition: t }, n) => {
      r.push(...Iu(n, e, t));
    }),
    r
  );
}
var Lu = (function (e = {}) {
    const { scope: t, reduceMotion: n, skipAnimations: r } = e;
    return function (e, s, i) {
      let o,
        a = [];
      const u = {};
      if (
        (void 0 !== n && (u.reduceMotion = n),
        void 0 !== r && (u.skipAnimations = r),
        (l = e),
        Array.isArray(l) && l.some(Array.isArray))
      ) {
        const { onComplete: n, ...r } = s || {};
        ("function" == typeof n && (o = n), (a = Bu(e, { ...u, ...r }, t)));
      } else {
        const { onComplete: n, ...r } = i || {};
        ("function" == typeof n && (o = n), (a = Iu(e, s, { ...u, ...r }, t)));
      }
      var l;
      const c = new ea(a);
      return (
        o && c.finished.then(o),
        t &&
          (t.animations.push(c),
          c.finished.then(() => {
            Ur(t.animations, c);
          })),
        c
      );
    };
  })(),
  Uu = {
    default: "default",
    unavailable: "unavailable",
    activated: "activated",
    unassigned: "unassigned",
    hidden: "hidden",
    disabled: "disabled",
  },
  Ku = {
    base: "HotKey_ce853578",
    container: "HotKey_container_28924433",
    container__activated: "HotKey_container__activated_ceb8cbf1",
    fadeOut: "HotKey_fadeOut_ca74e5af",
    container__unassigned: "HotKey_container__unassigned_adf5d60a",
    pulse: "HotKey_pulse_ca74e5af",
    left: "HotKey_left_ca74e5af",
    right: "HotKey_right_b1ebf1d8",
    center: "HotKey_center_f99d5bd6",
    container__default: "HotKey_container__default_ca74e5af",
    container__unavailable: "HotKey_container__unavailable_ca74e5af",
    container__disabled: "HotKey_container__disabled_ca74e5af",
  },
  qu = $e("<div><div></div><div></div><div></div></div>"),
  Wu = $e("<div></div>"),
  zu = ["0rem", "-2rem", "2rem", "-2rem", "2rem", "0rem"],
  Hu = [Uu.unavailable, Uu.disabled],
  Xu = Pt.resolve("images");
function Yu(e) {
  let t, n;
  return (
    E(() => {
      t && (n = Lu(t, { x: zu }, { duration: 0.3, ease: "linear", autoplay: !1 }));
    }),
    P(() => {
      n?.stop();
    }),
    k(
      C(
        () => e.pressTime ?? 0,
        (t, r) => {
          0 !== t && t !== r && Hu.includes(e.state) && "running" !== n?.state && n?.play();
        },
        { defer: !0 },
      ),
    ),
    (r = qu()),
    (s = r.firstChild),
    (i = s.nextSibling),
    (o = i.nextSibling),
    "function" == typeof t ? Ie(t, r) : (t = r),
    Be(i, () => e.key),
    x(
      (t) => {
        var n = fn(Ku.container, Ku[`container__${e.state}`], e.classes?.container),
          a = fn(Ku.left, e.classes?.left),
          u = `url(${Xu.readOrEmpty(`battle.mechanics.hot_key.${e.state}.left`)})`,
          l = fn(Ku.center, e.classes?.center),
          c = fn(Ku.right, e.classes?.right),
          d = `url(${Xu.readOrEmpty(`battle.mechanics.hot_key.${e.state}.right`)})`;
        return (
          n !== t.e && Fe(r, (t.e = n)),
          a !== t.t && Fe(s, (t.t = a)),
          u !== t.a && _e(s, "background-image", (t.a = u)),
          l !== t.o && Fe(i, (t.o = l)),
          c !== t.i && Fe(o, (t.i = c)),
          d !== t.n && _e(o, "background-image", (t.n = d)),
          t
        );
      },
      { e: void 0, t: void 0, a: void 0, o: void 0, i: void 0, n: void 0 },
    ),
    r
  );
  var r, s, i, o;
}
var Gu = Pt.resolve("strings");
function Zu(e) {
  const t = he({ class: "crosshair__hotkey" }, e);
  return ae(be, {
    get when() {
      return t.state !== Uu.hidden;
    },
    get children() {
      var e = Wu();
      return (
        Be(
          e,
          ae(we, {
            get children() {
              return [
                ae(Se, {
                  get when() {
                    return t.state === Uu.unassigned;
                  },
                  get children() {
                    return ae(Yu, {
                      get state() {
                        return Uu.unassigned;
                      },
                      get key() {
                        return Gu.readOrEmpty("common.common.double_dash");
                      },
                      get classes() {
                        return t.classes;
                      },
                    });
                  },
                }),
                ae(Se, {
                  get when() {
                    return t.state !== Uu.unassigned;
                  },
                  get children() {
                    return ae(Yu, {
                      get state() {
                        return t.state;
                      },
                      get key() {
                        return t.key;
                      },
                      get classes() {
                        return t.classes;
                      },
                      get pressTime() {
                        return t.pressTime;
                      },
                    });
                  },
                }),
              ];
            },
          }),
        ),
        x(() => Fe(e, fn(Ku.base, t.class))),
        e
      );
    },
  });
}
var Qu = "Cooldown_2c919a55",
  Ju = "Cooldown_container_a38d6189",
  el = "Cooldown_fill_49dac3a1",
  tl = "Cooldown_time_15fd23e0",
  nl = $e("<div><div><div></div></div><div></div></div>");
function rl(e) {
  return (
    (t = nl()),
    (n = t.firstChild),
    (r = n.firstChild),
    Be((s = n.nextSibling), () => e.remaining.toFixed(1)),
    x(
      (i) => {
        var o = fn(Qu, e.class),
          a = Ju,
          u = {
            ...e.containerStyle,
            "--progress": "" + 100 * Math.min(1, Math.max(0, e.progress)),
          },
          l = el,
          c = e.fillStyle,
          d = tl,
          h = e.timeStyle;
        return (
          o !== i.e && Fe(t, (i.e = o)),
          a !== i.t && Fe(n, (i.t = a)),
          (i.a = je(n, u, i.a)),
          l !== i.o && Fe(r, (i.o = l)),
          (i.i = je(r, c, i.i)),
          d !== i.n && Fe(s, (i.n = d)),
          (i.s = je(s, h, i.s)),
          i
        );
      },
      { e: void 0, t: void 0, a: void 0, o: void 0, i: void 0, n: void 0, s: void 0 },
    ),
    t
  );
  var t, n, r, s;
}
var sl = {};
function il(e = Date.now) {
  let t = 0,
    n = 0;
  function r(r) {
    (cancelAnimationFrame(t),
      (n = e()),
      (t = requestAnimationFrame(function s() {
        const i = e(),
          o = i - n;
        ((n = i), (t = requestAnimationFrame(s)), r(o, i));
      })));
  }
  function s() {
    (cancelAnimationFrame(t), (t = 0));
  }
  return (
    P(s),
    {
      run: r,
      pause: s,
      now: e,
      tween: function (t, n, i = sl) {
        const o = e() + (i.delay ?? 0) - (i.elapsed ?? 0);
        r((e, r) => {
          const a = Math.min(1, Math.max(0, r - o) / t);
          (n(i.ease ? i.ease(a) : a), 1 === a && (s(), i.onDone?.()));
        });
      },
    }
  );
}
var ol = () => il(Ln),
  al = (e, t) => Math.min(1, e / t);
function ul(e, t) {
  const n = il(Ln),
    [r, s] = S(0),
    [i, o] = S(0);
  return (
    x(
      C([e, t], ([e, t]) => {
        if (e <= 0) return (s(1), void o(0));
        function r(t) {
          (s(t), o(Math.round((e / 1e3) * (1 - t) * 10) / 10));
        }
        const i = Math.max(0, n.now() - t);
        (r(Math.min(1, i / e)), n.tween(e, r, { elapsed: i }));
      }),
    ),
    {
      get progress() {
        return r();
      },
      get remaining() {
        return i();
      },
      get isRunning() {
        if (e() <= 0) return !1;
        const r = al(Math.max(0, n.now() - t()), e());
        return Math.trunc(100 * r) > 0;
      },
    }
  );
}
function ll(e, t) {
  if (null == e) return null;
  const n = `${Date.now()}-${Math.random().toString(36).substring(2, 15)}`,
    [r, s] = S("entering");
  return {
    id: n,
    node: e,
    status: r,
    setStatus: s,
    done: () => {
      t((e) => e.filter((e) => e.id !== n));
    },
  };
}
function cl(e) {
  const [t, n] = S([]);
  return (
    x(
      C(
        B(() => e.children),
        (e) => {
          const r = t();
          for (let t = 0; t < r.length; t++) {
            const e = r[t];
            "entering" === e.status() && e.setStatus("exiting");
          }
          const s = [];
          if (Array.isArray(e))
            for (let t = 0; t < e.length; t++) {
              const r = ll(e[t], n);
              r && s.push(r);
            }
          else {
            const t = ll(e, n);
            t && s.push(t);
          }
          s.length > 0 && n([...r, ...s]);
        },
      ),
    ),
    ae(ve, {
      get each() {
        return t();
      },
      children: (t) => (
        x(
          C(t.status, (n) => {
            "entering" === n
              ? e.onEnter?.()
              : "exiting" === n && (e.onExit?.(t.done), e.onExit || t.done());
          }),
        ),
        Pe(() => t.node)
      ),
    })
  );
}
function dl(e, t) {
  k(() => {
    (t.onAdded && P(Hn.nodeAdded(e, t.onAdded)),
      t.onRemoved && P(Hn.nodeRemoved(e, t.onRemoved)),
      t.onUpdated && P(Hn.nodeUpdated(e, t.onUpdated)));
  });
}
export {
  x as $,
  xn as A,
  Ne as B,
  Xn as C,
  Bn as D,
  In as E,
  Fe as F,
  Se as G,
  $e as H,
  Be as I,
  we as J,
  be as K,
  Pe as L,
  fn as M,
  an as N,
  En as O,
  Pt as P,
  T as Q,
  De as R,
  er as S,
  Ln as T,
  Ie as U,
  je as V,
  ve as W,
  N as X,
  ae as Y,
  k as Z,
  Er as _,
  il as a,
  P as at,
  Sr as b,
  Zu as c,
  O as ct,
  _r as d,
  S as et,
  Dr as f,
  Cr as g,
  Pr as h,
  ol as i,
  C as it,
  pn as j,
  An as k,
  Uu as l,
  Rr as m,
  cl as n,
  pe as nt,
  al as o,
  E as ot,
  Fr as p,
  xe as q,
  ul as r,
  he as rt,
  rl as s,
  fe as st,
  dl as t,
  ge as tt,
  Lr as u,
  Tr as v,
  Kn as w,
  mr as x,
  xr as y,
  _e as z,
};
