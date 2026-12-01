'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { n as t, t as n } from './env-DlRr8fbY.js';
function r(e, t) {
  return e || t;
}
function i(e, t) {
  return e?.[t];
}
function a(e, t) {
  try {
    return { v: e.apply(this, t) };
  } catch (e) {
    return { e };
  }
}
function o(e, t, n) {
  var r = a(e, n);
  return r.e ? t : r.v;
}
function s(e) {
  return function (t) {
    return typeof t === e;
  };
}
function c(e) {
  var t = `[object ` + e + `]`;
  return function (e) {
    return !!(e && l(e) === t);
  };
}
function l(e) {
  return Qt[Jt].call(e);
}
function u(e) {
  return typeof e === Ht || e === Ht;
}
function d(e) {
  return e === Ft;
}
function f(e) {
  return e === It || u(e);
}
function p(e) {
  return e === It || e === Ft;
}
function m(e) {
  return !!e || e !== Ft;
}
function h(e) {
  return (
    !hn && (hn = [`string`, `number`, `boolean`, Ht, `symbol`, `bigint`]),
    e !== zt && hn.indexOf(e) !== -1
  );
}
function g(e) {
  return !e && f(e) ? !1 : !!e && typeof e === zt;
}
function _(e) {
  return !!(e && e.then && z(e.then));
}
function v(e) {
  return !(
    !e ||
    o(function () {
      return !(e && 0 + e);
    }, !e)
  );
}
function y() {}
function b() {
  return [];
}
function x() {
  return !1;
}
function S(e, t) {
  var n = Lt,
    r = Qt[Jt][qt](e);
  r === bn &&
    (e = { stack: V(e.stack), message: V(e.message), name: V(e.name) });
  try {
    ((n = JSON.stringify(e, It, t ? (typeof t == `number` ? t : 4) : Ft)),
      (n = (n ? n.replace(/"(\w+)"\s*:\s{0,1}/g, `$1: `) : It) || V(e)));
  } catch (e) {
    n = ` - ` + S(e, t);
  }
  return r + `: ` + n;
}
function C(e) {
  throw Error(e);
}
function w(e) {
  throw TypeError(e);
}
function T(e) {
  p(e) && w(`Cannot convert undefined or null to object`);
}
function E(e) {
  R(e) || w(`'` + S(e) + `' is not a string`);
}
function D(e, t) {
  return !!e && Qt.hasOwnProperty[qt](e, t);
}
function O(e, t) {
  return (T(e), D(e, t) || !!xn(e, t));
}
function k(e) {
  return e === Vt || e === Ut || e === Bt;
}
function A(e, t, n) {
  if (e && (g(e) || z(e))) {
    for (var r in e) if (Sn(e, r) && t[qt](p(n) ? e : n, r, e[r]) === -1) break;
  }
}
function j(e, t, n) {
  if (e)
    for (
      var r = e[Gt] >>> 0, i = 0;
      i < r && !(i in e && t[qt](p(n) ? e : n, e[i], i, e) === -1);
      i++
    );
}
function M(e, t, n) {
  var r = t ? t[e] : It;
  return function (t) {
    var i = (t ? t[e] : It) || r;
    if (i || n) {
      var a = arguments;
      return (i || n).apply(t, i ? an[qt](a, 1) : a);
    }
    w(`"` + V(e) + `" not defined for ` + S(t));
  };
}
function ee(e, t, n) {
  var r = t ? t[e] : It;
  return function (t) {
    var i = r;
    if (i || n) {
      var a = arguments;
      return (i || n).apply(t, i ? an[qt](a, 1) : a);
    }
    w(`"` + V(e) + `" not defined for ` + S(t));
  };
}
function te(e) {
  return function (t) {
    return t[e];
  };
}
function ne(e, t) {
  var n,
    r = Zt.getOwnPropertyDescriptor;
  return (
    !p(e) && r && (n = a(r, [e, t]).v || It),
    !n &&
      !p(e) &&
      (n = a(function () {
        for (var n in e) if (n == t) return { enumerable: D(e, n) };
      }).v),
    (n && n.enumerable) || !1
  );
}
function re(e) {
  var t = {};
  if (((t[Dn.c] = !0), (t[Dn.e] = !0), e.l)) {
    t.get = function () {
      return e.l.v;
    };
    var n = Tn(e.l, `v`);
    n &&
      n.set &&
      (t.set = function (t) {
        e.l.v = t;
      });
  }
  return (
    A(e, function (e, n) {
      t[Dn[e]] = d(n) ? t[Dn[e]] : n;
    }),
    t
  );
}
function N(e, t, n) {
  return On(e, t, re(n));
}
function P(e, t) {
  var n = {};
  return (
    A(t, function (e, t) {
      n[e] = re(t);
    }),
    j(En(t), function (e) {
      wn(t, e) && (n[e] = re(t[e]));
    }),
    kn(e, n)
  );
}
function ie(e, t, n, r, i) {
  var a = {};
  return (
    A(e, function (e, r) {
      (ae(a, e, t ? r : e), ae(a, r, n ? r : e));
    }),
    r ? r(a) : a
  );
}
function ae(e, t, n, r) {
  On(e, t, { value: n, enumerable: !0, writable: !1 });
}
function F(e, t) {
  return e === e ? (e === 0 && t === 0 ? 1 / e == 1 / t : e === t) : t !== t;
}
function oe(e) {
  return e;
}
function se(e) {
  return (T(e), e[Vt] || It);
}
function ce(e, t) {
  if ((B(e) || g(e) || z(e)) && !An(e)) {
    for (var n = 0; n < t.length; n++) if (t[n] === e) return e;
    (t.push(e),
      A(e, function (e, n) {
        ce(n, t);
      }),
      Pn(e));
  }
  return e;
}
function le(e) {
  return jn ? ce(e, []) : e;
}
function ue(e) {
  return ie(e, 1, 0, Pn);
}
function de(e) {
  return ie(e, 0, 0, Pn);
}
function fe(e) {
  var t = {};
  return (
    A(e, function (e, n) {
      (ae(t, e, n[1]), ae(t, n[0], n[1]));
    }),
    Pn(t)
  );
}
function pe(e) {
  return fe(e);
}
function me() {
  var e;
  return (
    typeof globalThis !== Ht && (e = globalThis),
    !e && typeof self !== Ht && (e = self),
    !e && typeof window !== Ht && (e = window),
    !e && typeof global !== Ht && (e = global),
    e
  );
}
function he() {
  if (!zn) {
    var e = a(me).v || {};
    zn = e[Rn] = e[Rn] || {};
  }
  return zn;
}
function ge(e, t, n) {
  return (
    T(e),
    n < 0
      ? Lt
      : ((t ||= 0),
        t < 0 && (t = Vn(t + e[Gt], 0)),
        u(n) ? Hn(e, t) : Hn(e, t, t + n))
  );
}
function _e(e, t) {
  return Un(e, 0, t);
}
function ve(e, t) {
  return (
    e &&
      (a(function () {
        ((e[pn] = !0), (e[mn] = t));
      }),
      a(N, [e, pn, { v: !0, w: !1, e: !1 }]),
      a(N, [e, mn, { v: t, w: !1, e: !1 }])),
    e
  );
}
function ye(e, t) {
  var n = null;
  function r() {}
  if (p(e)) n = {};
  else {
    var i = typeof e;
    (i !== zt &&
      i !== Rt &&
      w(`Prototype must be an Object or function: ` + S(e)),
      (r[Bt] = e),
      a(function () {
        r[Vt] = e;
      }),
      (n = new r()));
  }
  return (t && a(kn, [n, t]), n);
}
function be() {
  return (Date.now || xe)();
}
function xe() {
  return new Date().getTime();
}
function Se(e, t, n) {
  return e.apply(t, n);
}
function Ce(e, t) {
  return e.apply(t, an[qt](arguments, 2));
}
function we(e, t) {
  return e.bind.apply(e, an[qt](arguments, 1));
}
function Te() {
  Gn = he();
}
function Ee(e, t) {
  var n = {};
  return (
    !Gn && Te(),
    (n.b = Gn.lzy),
    On(n, `v`, {
      configurable: !0,
      get: function () {
        var r = Se(e, null, t);
        return (Gn.lzy || On(n, `v`, { value: r }), (n.b = Gn.lzy), r);
      },
    }),
    n
  );
}
function De() {
  if (!Xn) {
    var e = he();
    Xn = e.gblSym = e.gblSym || { k: {}, s: {} };
  }
  return Xn;
}
function Oe(e) {
  var t = `_` + Zn++ + `_` + qn.v,
    n = Wt + `(` + e + `)`;
  function r(e, t) {
    N(i, e, { v: t, e: !1, w: !1 });
  }
  var i = H(null);
  return (
    r(`description`, V(e)),
    r(Jt, function () {
      return n + Yn + t;
    }),
    r(`valueOf`, function () {
      return i;
    }),
    r(`v`, n),
    r(`_uid`, t),
    ve(i, `symbol`)
  );
}
function ke(e) {
  var t = De();
  if (!Sn(t.k, e)) {
    var n = Oe(e),
      r = Nn(t.s).length;
    ((n[Jn] = function () {
      return r + `_` + n[Jt]();
    }),
      (t.k[e] = n),
      (t.s[n[Jn]()] = V(e)));
  }
  return t.k[e];
}
function Ae(e) {
  !Qn && (Qn = {});
  var t,
    n = Ln[e];
  return (n && (t = Qn[n] = Qn[n] || Oe(Wt + `.` + n)), t);
}
function I(e) {
  return On(
    {
      toJSON: function () {
        return e;
      },
    },
    `v`,
    { value: e },
  );
}
function je(e, t) {
  var n = {
    toJSON: function () {
      return n.v;
    },
  };
  return On(n, `v`, {
    get: function () {
      var r = Se(e, null, t);
      return ((e = It), On(n, `v`, { value: r }), r);
    },
    configurable: !0,
  });
}
function Me(e, t) {
  var n;
  return function () {
    return (!Gn && Te(), (!n || Gn.lzy) && (n = I(a(e, t).v)), n.v);
  };
}
function Ne(e) {
  return (
    !Gn && Te(), (!er || e === !1 || Gn.lzy) && (er = I(a(me).v || It)), er.v
  );
}
function L(e, t) {
  var n = !er || t === !1 ? Ne(t) : er.v;
  if (n && n[e]) return n[e];
  if (e === $n)
    try {
      return window;
    } catch {}
  return It;
}
function Pe() {
  return !!tr();
}
function Fe() {
  return !!nr();
}
function Ie() {
  return !!rr();
}
function Le() {
  return !!ir();
}
function Re() {
  return ((sr = I(a(L, [Wt]).v)), sr);
}
function ze(e) {
  var t = (Gn.lzy ? 0 : sr) || Re();
  return t.v ? t.v[e] : Ft;
}
function Be() {
  return !!Ve();
}
function Ve() {
  return (!Gn && Te(), ((Gn.lzy ? 0 : sr) || Re()).v);
}
function He(e, t) {
  var n = Ln[e];
  !Gn && Te();
  var r = (Gn.lzy ? 0 : sr) || Re();
  return r.v ? r.v[n || e] : t ? Ft : Ae(e);
}
function Ue(e, t) {
  !Gn && Te();
  var n = (Gn.lzy ? 0 : sr) || Re();
  return n.v ? n.v(e) : t ? It : Oe(e);
}
function We(e) {
  return (
    !Gn && Te(),
    (cr = (Gn.lzy ? 0 : cr) || I(a(ze, [`for`]).v)),
    (cr.v || ke)(e)
  );
}
function Ge(e) {
  return !!e && z(e.next);
}
function Ke(e) {
  return !p(e) && z(e[He(3)]);
}
function qe(e, t, n) {
  if (
    e &&
    (Ge(e) || (!lr && (lr = I(He(3))), (e = e[lr.v] ? e[lr.v]() : It)), Ge(e))
  ) {
    var r = Ft,
      i = Ft;
    try {
      for (
        var a = 0;
        !(i = e.next()).done && t[qt](p(n) ? e : n, i.value, a, e) !== -1;
      )
        a++;
    } catch (t) {
      ((r = { e: t }), e.throw && ((i = It), e.throw(r)));
    } finally {
      try {
        i && !i.done && e.return && e.return(i);
      } finally {
        if (r) throw r.e;
      }
    }
  }
}
function Je(e, t) {
  return (
    !u(t) &&
      e &&
      (B(t)
        ? Se(e.push, e, t)
        : Ge(t) || Ke(t)
          ? qe(t, function (t) {
              e.push(t);
            })
          : e.push(t)),
    e
  );
}
function Ye(e, t, n) {
  return ((e ? e.slice : It) || an).apply(e, an[qt](arguments, 1));
}
function Xe(e, t, n) {
  return U(e, t, n) !== -1;
}
function Ze(e) {
  var t = !1;
  function n() {
    return e.v;
  }
  function r() {
    t ||= !e.n || e.n(arguments);
    var r = { done: t };
    return (t || N(r, `value`, { g: n }), r);
  }
  function i(n) {
    return ((t = !0), { done: !0, value: e.r && e.r(n) });
  }
  function a(n) {
    return ((t = !0), { done: !0, value: e.t && e.t(n) });
  }
  var o = { next: r };
  return (e.r && (o.return = i), e.t && (o.throw = a), o);
}
function Qe(e, t) {
  var n;
  return (
    !gr && (gr = I(((n = {}), (n[Vt] = []), n instanceof Array))),
    gr.v
      ? (e[Vt] = t)
      : A(t, function (t, n) {
          return (e[t] = n);
        }),
    e
  );
}
function $e(e, t, n) {
  (a(N, [t, Kt, { v: e, c: !0, e: !1 }]), (t = _r(t, n)));
  function r() {
    ((this[Ut] = t), a(N, [this, Kt, { v: e, c: !0, e: !1 }]));
  }
  return ((t[Bt] = n === It ? H(n) : ((r[Bt] = n[Bt]), new r())), t);
}
function et(e, t) {
  t && (e[Kt] = t);
}
function tt(e, t, n, r) {
  var i = n || Error,
    o = i[Bt][Kt],
    s = Error.captureStackTrace,
    c = function () {
      var n = this,
        l = arguments,
        u = n[Ut] === c;
      try {
        a(et, [i, e]);
        var d = Se(i, n, r ? r(l) : an[qt](l)) || n;
        if (d !== n) {
          var f = Fn(n);
          f !== Fn(d) && _r(d, f);
        }
        return (u && s && s(d, c), t && Ce(t, d, d, l, u), d);
      } finally {
        a(et, [i, o]);
      }
    };
  return $e(e, c, i);
}
function nt(e) {
  throw ((vr ||= tt(`UnsupportedError`)), new vr(e));
}
function rt(e) {
  return function (t) {
    return (T(t), (t = V(t)), (t &&= yr(t, e, Lt)), t);
  };
}
function it(e) {
  return yr(V(e), /(_|\b)\w/g, xr);
}
function at(e, t, n) {
  return je(function () {
    var r = a(e, n);
    return r.e ? t : r.v;
  });
}
function ot(e, t, n) {
  if (e !== It && e !== Ft) {
    for (var r in e)
      if (Sn(e, r) && t[qt](p(n) ? e : n, r, e[r]) === -1) return;
    j(wr(e), function (r) {
      if (wn(e, r) && t[qt](p(n) ? e : n, r, e[r]) === -1) return -1;
    });
  }
}
function st(e, t, n) {
  ot(
    e,
    function (r, i) {
      if (!k(r)) return t[qt](p(n) ? e : n, r, i);
    },
    n,
  );
}
function ct(e) {
  if (!e || typeof e !== zt) return !1;
  Dr ||= !Fe() || nr();
  var t = !1;
  if (e !== Dr) {
    Er ||= ((Tr = Function[Bt][Jt]), Tr[qt](Zt));
    try {
      var n = Fn(e);
      ((t = !n),
        (t ||=
          (D(n, Ut) && (n = n[Ut]),
          !!(n && typeof n === Rt && Tr[qt](n) === Er))));
    } catch {}
  }
  return t;
}
function lt() {
  var e = [Qt, en, rn, sn, cn, ln, un, dn, fn];
  return (
    a(L, [`Map`]).v,
    a(L, [`Set`]).v,
    a(L, [`WeakMap`]).v,
    a(L, [`WeakSet`]).v,
    a(L, [`Promise`]).v,
    a(L, [`Symbol`]).v,
    a(L, [`ArrayBuffer`]).v,
    a(L, [`SharedArrayBuffer`]).v,
    a(L, [`DataView`]).v,
    a(L, [`Int8Array`]).v,
    a(L, [`Uint8Array`]).v,
    a(L, [`Uint8ClampedArray`]).v,
    a(L, [`Int16Array`]).v,
    a(L, [`Uint16Array`]).v,
    a(L, [`Int32Array`]).v,
    a(L, [`Uint32Array`]).v,
    a(L, [`Float32Array`]).v,
    a(L, [`Float64Array`]).v,
    a(L, [`BigInt64Array`]).v,
    a(L, [`BigUint64Array`]).v,
    a(L, [`WeakRef`]).v,
    a(L, [`FinalizationRegistry`]).v,
    e
  );
}
function ut(e) {
  return ((Or ||= I(lt())), U(Or.v, e) >= 0);
}
function dt(e) {
  return (e.value && bt(e), !0);
}
function ft(e, t, n, r) {
  var i;
  return (
    j(e, function (e) {
      if (e.k === t) return ((i = e), -1);
    }),
    i || ((i = { k: t, v: t }), e.push(i), r(i)),
    i.v
  );
}
function pt(e, t, n, r) {
  var i = n.handler,
    a = n.path ? (r ? n.path.concat(r) : n.path) : [],
    o = { handler: n.handler, src: n.src, path: a },
    s = typeof t,
    c = !1,
    l = t === It;
  l || (t && s === zt ? (c = ct(t)) : (l = h(s)));
  var u = {
    type: s,
    isPrim: l,
    isPlain: c,
    value: t,
    result: t,
    path: a,
    origin: n.src,
    copy: function (t, r) {
      return pt(e, t, r ? o : n, r);
    },
    copyTo: function (t, n) {
      return mt(e, t, n, o);
    },
  };
  return u.isPrim
    ? i && i[qt](n, u)
      ? u.result
      : t
    : ft(e, t, a, function (e) {
        N(u, `result`, {
          g: function () {
            return e.v;
          },
          s: function (t) {
            e.v = t;
          },
        });
        for (
          var t = 0, r = i;
          !(r || (t < kr.length ? kr[t++] : dt))[qt](n, u);
        )
          r = It;
      });
}
function mt(e, t, n, r) {
  return (
    ut(n) ||
      st(n, function (n, i) {
        t[n] = pt(e, i, r, n);
      }),
    t
  );
}
function ht(e, t, n) {
  return mt([], e, t, { handler: n, src: t, path: [] });
}
function gt(e, t) {
  return pt([], e, { handler: t, src: e });
}
function _t(e) {
  var t = e.value;
  if (B(t)) {
    var n = (e.result = []);
    return ((n.length = t.length), e.copyTo(n, t), !0);
  }
  return !1;
}
function vt(e) {
  var t = e.value;
  return gn(t) ? ((e.result = new Date(t.getTime())), !0) : !1;
}
function yt(e) {
  return e.type === Rt;
}
function bt(e) {
  var t = e.value;
  if (t && e.isPlain) {
    var n = (e.result = {});
    return (e.copyTo(n, t), !0);
  }
  return !1;
}
function xt(e, t) {
  return (
    j(t, function (t) {
      ht(e, t);
    }),
    e
  );
}
function St(e, t, n, r, i, a, o) {
  return xt(gt(e) || {}, an[qt](arguments));
}
function Ct(e, t, n, r, i, a, o) {
  return xt(e || {}, an[qt](arguments));
}
function wt(e, t, n) {
  if (e && t) {
    var r = Ar(t, `.`),
      i = r.pop(),
      a = !0,
      o,
      s;
    if (
      (j(r, function (t) {
        if (ut(e) || k(t)) return ((a = !1), -1);
        (f(e[t]) && ((e[t] = {}), o || ((o = e), (s = t))), (e = e[t]));
      }),
      a && !p(i) && !ut(e) && !k(i))
    )
      e[i] = n;
    else if (o)
      try {
        delete o[s];
      } catch {}
  }
}
function Tt() {
  return (
    !Gn && Te(), (!jr || Gn.lzy) && (jr = I(a(L, [`performance`]).v)), jr.v
  );
}
function Et() {
  var e = Tt();
  return e && e.now ? e.now() : be();
}
function Dt(e, t, n) {
  E(e);
  var r = R(t) ? t : V(t),
    i = !u(n) && n < e[Gt] ? n : e[Gt];
  return Un(e, i - r[Gt], i) === r;
}
function Ot(e, t, n) {
  E(e);
  var r = R(t) ? t : V(t),
    i = n > 0 ? n : 0;
  return Un(e, i, i + r[Gt]) === r;
}
function kt(e, t, n) {
  var r = !0,
    i = e ? t(It) : It,
    a;
  function o() {
    return ((r = !1), i && i[Rr] && i[Rr](), a);
  }
  function s() {
    (i && n(i), (i = It));
  }
  function c() {
    return ((i = t(i)), r || o(), a);
  }
  function l(e) {
    (!e && i && s(), e && !i && c());
  }
  return (
    (a = { cancel: s, refresh: c }),
    (a[zr] = function () {
      return i && i[zr] ? i[zr]() : r;
    }),
    (a[Lr] = function () {
      return ((r = !0), i && i[Lr] && i[Lr](), a);
    }),
    (a[Rr] = o),
    (a = On(a, Br, {
      get: function () {
        return !!i;
      },
      set: l,
    })),
    {
      h: a,
      dn: function () {
        i = It;
      },
    }
  );
}
function At(e) {
  var t = z(e) ? e : Vr;
  if (!t) {
    var n = he().tmOut || [];
    B(n) && n.length > 0 && z(n[0]) && (t = n[0]);
  }
  return t || setTimeout;
}
function jt(e) {
  var t = z(e) ? e : Hr;
  if (!t) {
    var n = he().tmOut || [];
    B(n) && n.length > 1 && z(n[1]) && (t = n[1]);
  }
  return t || clearTimeout;
}
function Mt(e, t, n) {
  var r = B(t),
    i = r ? t.length : 0,
    a = At(i > 0 ? t[0] : r ? Ft : t),
    o = jt(i > 1 ? t[1] : Ft),
    s = n[0];
  n[0] = function () {
    var e = Ur;
    (e && ((Ur = Ft), e()), c.dn(), Se(s, Ft, an[qt](arguments)));
  };
  var c = kt(
    e,
    function (e) {
      if (e) {
        if (e.refresh) return (e.refresh(), e);
        Se(o, Ft, [e]);
      }
      return Se(a, Ft, n);
    },
    function (e) {
      Se(o, Ft, [e]);
    },
  );
  return c.h;
}
function Nt(e, t) {
  return Mt(!0, Ft, an[qt](arguments));
}
function Pt(e, t) {
  return Mt(!1, Ft, an[qt](arguments));
}
var Ft,
  It,
  Lt,
  Rt,
  zt,
  Bt,
  Vt,
  Ht,
  Ut,
  Wt,
  Gt,
  Kt,
  qt,
  Jt,
  Yt,
  Xt,
  Zt,
  Qt,
  $t,
  en,
  tn,
  nn,
  rn,
  an,
  on,
  sn,
  cn,
  ln,
  un,
  dn,
  fn,
  pn,
  mn,
  hn,
  R,
  z,
  B,
  gn,
  _n,
  vn,
  yn,
  V,
  bn,
  xn,
  Sn,
  Cn,
  wn,
  Tn,
  En,
  Dn,
  On,
  kn,
  An,
  jn,
  Mn,
  Nn,
  Pn,
  Fn,
  In,
  Ln,
  Rn,
  zn,
  Bn,
  Vn,
  Hn,
  Un,
  Wn,
  H,
  Gn,
  Kn,
  qn,
  Jn,
  Yn,
  Xn,
  Zn,
  Qn,
  $n,
  er,
  tr,
  nr,
  rr,
  ir,
  ar,
  or,
  sr,
  cr,
  lr,
  U,
  ur,
  dr,
  fr,
  pr,
  mr,
  hr,
  gr,
  _r,
  vr,
  yr,
  br,
  W,
  xr,
  Sr,
  Cr,
  wr,
  Tr,
  Er,
  Dr,
  Or,
  kr,
  Ar,
  jr,
  Mr,
  Nr,
  Pr,
  Fr,
  Ir,
  Lr,
  Rr,
  zr,
  Br,
  Vr,
  Hr,
  Ur;
function G() {
  return (G = e(() => {
    ((Ft = void 0),
      (It = null),
      (Lt = ``),
      (Rt = `function`),
      (zt = `object`),
      (Bt = `prototype`),
      (Vt = `__proto__`),
      (Ht = `undefined`),
      (Ut = `constructor`),
      (Wt = `Symbol`),
      (Gt = `length`),
      (Kt = `name`),
      (qt = `call`),
      (Jt = `toString`),
      (Yt = `getOwnPropertyDescriptor`),
      (Xt = `getOwnPropertySymbols`),
      (Zt = r(Object)),
      (Qt = i(Zt, Bt)),
      ($t = r(String)),
      (en = i($t, Bt)),
      (tn = r(Math)),
      (nn = r(Array)),
      (rn = i(nn, Bt)),
      (an = i(rn, `slice`)),
      (on = r(Number)),
      (sn = i(on, Bt)),
      (cn = i(r(Function), Bt)),
      (ln = i(r(Date), Bt)),
      (un = i(r(RegExp), Bt)),
      (dn = i(r(Boolean), Bt)),
      (fn = i(r(Error), Bt)),
      (pn = `_polyfill`),
      (mn = `__nw21$polytype__`),
      (R = s(`string`)),
      (z = s(Rt)),
      (B = i(nn, `isArray`)),
      (gn = c(`Date`)),
      (_n = s(`number`)),
      (vn = s(`boolean`)),
      (yn = c(`Error`)),
      (V = r($t)),
      (bn = `[object Error]`),
      (xn = r(i(Zt, Yt), y)),
      (Sn = r(i(Zt, `hasOwn`), O)),
      (Cn = M),
      (wn = ee(`propertyIsEnumerable`, Qt, ne)),
      (Tn = r(i(Zt, Yt), y)),
      (En = r(i(Zt, Xt), b)),
      (Dn = {
        e: `enumerable`,
        c: `configurable`,
        v: `value`,
        w: `writable`,
        g: `get`,
        s: `set`,
      }),
      (On = i(Zt, `defineProperty`)),
      (kn = i(Zt, `defineProperties`)),
      (An = r(i(Zt, `isFrozen`), x)),
      (jn = i(Zt, `freeze`)),
      (Mn = i(Zt, `assign`)),
      (Nn = i(Zt, `keys`)),
      (Pn = r(jn, oe)),
      (Fn = r(i(Zt, `getPrototypeOf`), se)),
      (In = r(i(Zt, `is`), F)),
      (Ln = de({
        asyncIterator: 0,
        hasInstance: 1,
        isConcatSpreadable: 2,
        iterator: 3,
        match: 4,
        matchAll: 5,
        replace: 6,
        search: 7,
        species: 8,
        split: 9,
        toPrimitive: 10,
        toStringTag: 11,
        unscopables: 12,
      })),
      (Rn = `__tsUtils$gblCfg`),
      (Bn = i(tn, `min`)),
      (Vn = i(tn, `max`)),
      (Hn = Cn(`slice`, en)),
      (Un = Cn(`substring`, en)),
      (Wn = M(`substr`, en, ge)),
      (H = r(i(Zt, `create`), ye)),
      (Kn = i(tn, `random`)),
      (qn = Ee(function () {
        for (var e = be().toString(36).slice(2); e.length < 16;)
          e += Kn().toString(36).slice(2);
        return ((e = e.substring(0, 16)), e);
      })),
      (Jn = `_urid`),
      (Yn = `$nw21sym`),
      (Zn = 0),
      ($n = `window`),
      (tr = Me(L, [`document`])),
      (nr = Me(L, [$n])),
      (rr = Me(L, [`navigator`])),
      (ir = Me(L, [`history`])),
      (ar = Me(function () {
        return !!a(function () {
          var e = L(`process`);
          return e && (e.versions || {}).node;
        }).v;
      })),
      (or = Me(function () {
        return !!a(function () {
          return self && self instanceof WorkerGlobalScope;
        }).v;
      })),
      (U = Cn(`indexOf`, rn)),
      (ur = Cn(`map`, rn)),
      (dr = M(`includes`, rn, Xe)),
      (fr = te(Gt)),
      (pr = i(tn, `floor`)),
      (mr = Cn(`reduce`, rn)),
      (hr = Cn(`some`, rn)),
      (_r = r(i(Zt, `setPrototypeOf`), Qe)),
      (yr = Cn(`replace`, en)),
      (br = rt(/^\s+|(?=\s)\s+$/g)),
      (W = M(`trim`, en, br)),
      (xr = Cn(`toUpperCase`, en)),
      (Sr = Cn(`toLowerCase`, en)),
      (Cr = r(i(Zt, Yt), y)),
      (wr = r(i(Zt, Xt), b)),
      (kr = [_t, bt, yt, vt]),
      (Ar = Cn(`split`, en)),
      (Mr = i(tn, `abs`)),
      (Nr = i(tn, `round`)),
      (Pr = Cn(`indexOf`, en)),
      (Fr = M(`endsWith`, en, Dt)),
      (Ir = M(`startsWith`, en, Ot)),
      (Lr = `ref`),
      (Rr = `unref`),
      (zr = `hasRef`),
      (Br = `enabled`));
  }))();
}
var Wr, Gr;
function Kr() {
  return (Kr = e(() => {
    (G(), (Wr = ue), (Gr = pe));
  }))();
}
var qr;
function Jr() {
  return (Jr = e(() => {
    (Kr(), (qr = Wr({ NONE: 0, PENDING: 3, INACTIVE: 1, ACTIVE: 2 })));
  }))();
}
var Yr,
  K,
  Xr,
  Zr,
  Qr,
  $r,
  ei,
  q,
  ti,
  ni,
  ri,
  ii,
  ai,
  oi,
  si,
  ci,
  li,
  ui,
  di,
  fi,
  pi,
  mi,
  hi,
  gi,
  _i,
  vi,
  yi,
  bi,
  xi,
  Si,
  Ci,
  wi,
  Ti,
  Ei,
  Di,
  Oi,
  ki,
  Ai,
  ji,
  Mi,
  Ni,
  Pi,
  Fi,
  Ii,
  Li,
  Ri,
  zi,
  Bi,
  Vi,
  Hi,
  Ui,
  Wi,
  Gi,
  Ki,
  qi,
  Ji,
  Yi,
  Xi,
  Zi,
  Qi,
  $i,
  ea,
  ta,
  na,
  ra,
  ia,
  aa,
  oa,
  sa,
  ca,
  la,
  ua,
  da,
  fa,
  pa,
  ma,
  ha,
  ga,
  _a,
  va,
  ya,
  ba,
  xa,
  Sa,
  Ca,
  wa,
  Ta,
  Ea,
  Da,
  Oa,
  ka,
  Aa,
  ja,
  Ma,
  Na,
  Pa,
  Fa,
  Ia,
  La,
  Ra,
  za,
  Ba,
  Va,
  Ha,
  Ua,
  Wa,
  Ga,
  Ka,
  qa,
  Ja,
  Ya,
  Xa,
  Za,
  Qa,
  $a,
  eo;
function J() {
  return (J = e(() => {
    ((Yr = `toLowerCase`),
      (K = `length`),
      (Xr = `warnToConsole`),
      (Zr = `throwInternal`),
      (Qr = `setDf`),
      ($r = `watch`),
      (ei = `apply`),
      (q = `push`),
      (ti = `splice`),
      (ni = `logger`),
      (ri = `cancel`),
      (ii = `initialize`),
      (ai = `identifier`),
      (oi = `removeNotificationListener`),
      (si = `addNotificationListener`),
      (ci = `stringify`),
      (li = `traceId`),
      (ui = `spanId`),
      (di = `traceFlags`),
      (fi = `isInitialized`),
      (pi = `traceHdrMode`),
      (mi = `getNotifyMgr`),
      (hi = `getPlugin`),
      (gi = `track`),
      (_i = `name`),
      (vi = `iKey`),
      (yi = `time`),
      (bi = `processNext`),
      (xi = `getProcessTelContext`),
      (Si = `enabled`),
      (Ci = `endpoint`),
      (wi = `pollInternalLogs`),
      (Ti = `instrumentationKey`),
      (Ei = `endpointUrl`),
      (Di = `value`),
      (Oi = `stopPollingInternalLogs`),
      (ki = `unload`),
      (Ai = `onComplete`),
      (ji = `reason`),
      (Mi = `getTraceCtx`),
      (Ni = `setTraceCtx`),
      (Pi = `getActiveSpan`),
      (Fi = `setActiveSpan`),
      (Ii = `spanContext`),
      (Li = `parentSpanContext`),
      (Ri = `parentSpanId`),
      (zi = `loggingLevelConsole`),
      (Bi = `join`),
      (Vi = `createNew`),
      (Hi = `teardown`),
      (Ui = `messageId`),
      (Wi = `message`),
      (Gi = `attributeCountLimit`),
      (Ki = `suppressTracing`),
      (qi = `notImplemented`),
      (Ji = `diagLog`),
      (Yi = `_doTeardown`),
      (Xi = `update`),
      (Zi = `getNext`),
      (Qi = `setNextPlugin`),
      ($i = `split`),
      (ea = `replace`),
      (ta = `status`),
      (na = `totalRequest`),
      (ra = `success`),
      (ia = `requestDuration`),
      (aa = `throttle`),
      (oa = `failure`),
      (sa = `exception`),
      (ca = `interval`),
      (la = `host`),
      (ua = `watchInterval`),
      (da = `config`),
      (fa = `pending`),
      (pa = `isChildEvt`),
      (ma = `data`),
      (ha = `getCtx`),
      (ga = `setCtx`),
      (_a = `call`),
      (va = `headers`),
      (ya = `urlString`),
      (ba = `timeout`),
      (xa = `setTraceFlags`),
      (Sa = `pathname`),
      (Ca = `traceState`),
      (wa = `count`),
      (Ta = `preTriggerDate`),
      (Ea = `samplingRate`),
      (Da = `getUTCDate`),
      (Oa = `properties`),
      (ka = `attributes`),
      (Aa = `startTime`),
      (ja = `duration`),
      (Ma = `toString`),
      (Na = `handler`),
      (Pa = `type`),
      (Fa = `concat`),
      (Ia = `ingestionendpoint`),
      (La = `createEvent`),
      (Ra = `substring`),
      (za = `getAllResponseHeaders`),
      (Ba = `removeItem`),
      (Va = `getAttribute`),
      (Ha = `match`),
      (Ua = `entries`),
      (Wa = `measurements`),
      (Ga = `sizeInBytes`),
      (Ka = `typeName`),
      (qa = `exceptions`),
      (Ja = `severityLevel`),
      (Ya = `problemGroup`),
      (Xa = `hasFullStack`),
      (Za = `assembly`),
      (Qa = `fileName`),
      ($a = `line`),
      (eo = `aiDataContract`));
  }))();
}
function to(e, t) {
  no ||= tt(`AggregationError`, function (e, t) {
    t.length > 1 && (e.errors = t[1]);
  });
  var n = e || `One or more errors occurred.`;
  throw (
    j(t, function (e, t) {
      n += `
${t} > ${S(e)}`;
    }),
    new no(n, t || [])
  );
}
var no;
function ro() {
  return (ro = e(() => {
    (G(), J());
  }))();
}
var io, ao, oo, so;
function co() {
  return (co = e(() => {
    ((io = `undefined`), (ao = `prototype`), (oo = Object), (so = oo[ao]));
  }))();
}
function lo(e, t) {
  (typeof t != `function` &&
    t !== null &&
    w(`Class extends value ` + String(t) + ` is not a constructor or null`),
    ho(e, t));
  function n() {
    this.constructor = e;
  }
  e[ao] = t === null ? H(t) : ((n[ao] = t[ao]), new n());
}
function uo(e, t) {
  for (var n = 0, r = t.length, i = e.length; n < r; n++, i++) e[i] = t[n];
  return e;
}
var fo, po, mo, ho;
function go() {
  return (go = e(() => {
    (G(),
      co(),
      (Ne() || {}).Symbol,
      (Ne() || {}).Reflect,
      (fo = `hasOwnProperty`),
      (po = function (e) {
        for (var t, n = 1, r = arguments.length; n < r; n++)
          for (var i in ((t = arguments[n]), t))
            so[fo].call(t, i) && (e[i] = t[i]);
        return e;
      }),
      (mo = Mn || po),
      (ho = function (e, t) {
        return (
          (ho =
            oo.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array &&
              function (e, t) {
                e.__proto__ = t;
              }) ||
            function (e, t) {
              for (var n in t) t[fo](n) && (e[n] = t[n]);
            }),
          ho(e, t)
        );
      }));
  }))();
}
function _o(e) {
  return e && (e === $o[Fo] || e === Array[Fo]);
}
function vo(e) {
  return _o(e) || e === Function[Fo];
}
function yo(e) {
  var t;
  if (e) {
    if (es) return es(e);
    var n = e[qo] || e[Fo] || (e[Po] ? e[Po][Fo] : null);
    ((t = e[Jo] || n),
      D(e, Jo) || (delete e[Xo], (t = e[Jo] = e[Xo] || e[Jo]), (e[Xo] = n)));
  }
  return t;
}
function bo(e, t) {
  var n = [];
  if (ts) n = ts(e);
  else for (var r in e) typeof r == `string` && D(e, r) && n.push(r);
  if (n && n.length > 0) for (var i = 0; i < n.length; i++) t(n[i]);
}
function xo(e, t, n) {
  return (
    t !== Po && typeof e[t] === Io && (n || D(e, t)) && t !== qo && t !== Fo
  );
}
function So(e) {
  w(`DynamicProto: ` + e);
}
function Co(e) {
  var t = H(null);
  return (
    bo(e, function (n) {
      !t[n] && xo(e, n, !1) && (t[n] = e[n]);
    }),
    t
  );
}
function wo(e, t) {
  for (var n = e.length - 1; n >= 0; n--) if (e[n] === t) return !0;
  return !1;
}
function To(e) {
  if (D(e, Bo)) return e[Bo];
  for (var t = H(null), n = yo(e), r = []; n && !vo(n) && !wo(r, n);)
    (bo(n, function (e) {
      !t[e] && xo(n, e, !es) && (t[e] = n);
    }),
      r.push(n),
      (n = yo(n)));
  return ((e[Bo] = t), t);
}
function Eo(e, t, n, r) {
  function i(e, t, n) {
    var i = t[n];
    if (i[Ro] && r) {
      var a = e[Lo] || {};
      a[Uo] !== !1 && (i = (a[t[zo]] || {})[n] || i);
    }
    return function () {
      return i.apply(e, arguments);
    };
  }
  var a = H(null);
  bo(n, function (e) {
    a[e] = i(t, n, e);
  });
  var o = To(e);
  for (var s in o) a[s] || (a[s] = i(t, o[s], s));
  return a;
}
function Do(e, t, n, r) {
  var i = null;
  if (e && D(n, zo)) {
    var a = e[Lo] || H(null);
    if (
      ((i = (a[n[zo]] || H(null))[t]),
      i || So(`Missing [` + t + `] ` + Io),
      !i[Ho] && a[Uo] !== !1)
    ) {
      var o = !D(e, t);
      if (o)
        for (var s = yo(e), c = []; s && !vo(s) && !wo(c, s);) {
          var l = s[t];
          if (l) {
            o = l === r;
            break;
          }
          (c.push(s), (s = yo(s)));
        }
      try {
        (o && (e[t] = i), (i[Ho] = 1));
      } catch {
        a[Uo] = !1;
      }
    }
  }
  return i;
}
function Oo(e, t, n) {
  var r = t[e];
  return (
    r === n && (r = yo(t)[e]),
    typeof r !== Io && So(`[` + e + `] is not a ` + Io),
    r
  );
}
function ko(e, t, n, r, i) {
  function a(e, n) {
    var r = Wo + t + `.` + n,
      i = function () {
        var t = this[Lo],
          a = t ? t[r] : void 0;
        return (
          a || ((a = Do(this, n, e, i) || Oo(n, e, i)), t && (t[r] = a)),
          a.apply(this, arguments)
        );
      };
    return ((i[Ro] = 1), i);
  }
  if (!_o(e)) {
    var o = (n[Lo] = n[Lo] || H(null));
    if (!_o(o)) {
      var s = (o[t] = o[t] || H(null));
      (o[Uo] !== !1 && (o[Uo] = !!i),
        _o(s) ||
          bo(n, function (i) {
            xo(n, i, !1) &&
              n[i] !== r[i] &&
              ((s[i] = n[i]),
              delete n[i],
              delete o[Wo + t + `.` + i],
              (!D(e, i) || (e[i] && !e[i][Ro])) && (e[i] = a(e, i)));
          }));
    }
  }
}
function Ao(e, t) {
  if (es) {
    for (var n = [], r = yo(t); r && !vo(r) && !wo(n, r);) {
      if (r === e) return !0;
      (n.push(r), (r = yo(r)));
    }
    return !1;
  }
  return !0;
}
function jo(e, t) {
  return D(e, Fo) ? e.name || t || Ko : ((e || {})[Po] || {}).name || t || Ko;
}
function Mo(e, t, n, r) {
  D(e, Fo) || So(`theClass is an invalid class definition.`);
  var i = e[Fo];
  Ao(i, t) || So(`[` + jo(e) + `] not in hierarchy of [` + jo(t) + `]`);
  var a = null;
  D(i, zo)
    ? (a = i[zo])
    : ((a = Vo + jo(e, `_`) + `$` + rs.n), rs.n++, (i[zo] = a));
  var o = Mo[Go],
    s = !!o[Zo];
  s && r && r[Zo] !== void 0 && (s = !!r[Zo]);
  var c = Co(t);
  n(t, Eo(i, t, c, s));
  var l = !!es && !!o[Qo];
  (l && r && (l = !!r[Qo]), ko(i, a, t, c, l !== !1));
}
var No,
  Po,
  Fo,
  Io,
  Lo,
  Ro,
  zo,
  Bo,
  Vo,
  Ho,
  Uo,
  Wo,
  Go,
  Ko,
  qo,
  Jo,
  Yo,
  Xo,
  Zo,
  Qo,
  $o,
  es,
  ts,
  ns,
  rs;
function is() {
  return (is = e(() => {
    (G(),
      (Po = `constructor`),
      (Fo = `prototype`),
      (Io = `function`),
      (Lo = `_dynInstFuncs`),
      (Ro = `_isDynProxy`),
      (zo = `_dynClass`),
      (Bo = `_dynBaseFuncs`),
      (Vo = `_dynCls$`),
      (Ho = `_dynInstChk`),
      (Uo = Ho),
      (Wo = `_dyn_r$`),
      (Go = `_dfOpts`),
      (Ko = `_unknown_`),
      (qo = `__proto__`),
      (Jo = `_dyn` + qo),
      (Yo = `__dynProto$Gbl`),
      (Xo = `_dynInstProto`),
      (Zo = `useBaseInst`),
      (Qo = `setInstFuncs`),
      ($o = Object),
      (es = $o.getPrototypeOf),
      (ts = $o.getOwnPropertyNames),
      (ns = Ne()),
      (rs =
        ns[Yo] ||
        (ns[Yo] = {
          o: ((No = {}), (No[Qo] = !0), (No[Zo] = !0), No),
          n: 1e3,
        })),
      (Mo[Go] = rs.o));
  }))();
}
function as(e, t) {
  return os(
    e,
    function (e) {
      return t ? t({ status: `fulfilled`, rejected: !1, value: e }) : e;
    },
    function (e) {
      return t ? t({ status: Cs, rejected: !0, reason: e }) : e;
    },
  );
}
function os(e, t, n, r) {
  var i = e;
  try {
    if (_(e)) (t || n) && (i = e.then(t, n));
    else
      try {
        t && (i = t(e));
      } catch (e) {
        if (n) i = n(e);
        else throw e;
      }
  } finally {
    r && ss(i, r);
  }
  return i;
}
function ss(e, t) {
  var n = e;
  return (
    t &&
      (_(e)
        ? (n = e.finally
            ? e.finally(t)
            : e.then(
                function (e) {
                  return (t(), e);
                },
                function (e) {
                  throw (t(), e);
                },
              ))
        : t()),
    n
  );
}
function cs(e, t, n, r) {
  ((ws ||= {
    toString: function () {
      return `[[PromiseState]]`;
    },
  }),
    (Ts ||= {
      toString: function () {
        return `[[PromiseResult]]`;
      },
    }),
    (Es ||= {
      toString: function () {
        return `[[PromiseIsHandled]]`;
      },
    }));
  var i = {};
  ((i[ws] = { get: t }), (i[Ts] = { get: n }), (i[Es] = { get: r }), kn(e, i));
}
function ls(e) {
  var t;
  return (
    e && e.createEvent && (t = e.createEvent(`Event`)), !!t && t.initEvent
  );
}
function us(e, t, n, r) {
  var i = tr();
  !As && (As = I(!!a(ls, [i]).v));
  var o = As.v ? i.createEvent(`Event`) : r ? new Event(t) : {};
  if ((n && n(o), As.v && o.initEvent(t, !1, !0), o && e[ks])) e[ks](o);
  else {
    var s = e[`on` + t];
    if (s) s(o);
    else {
      var c = L(`console`);
      c && (c.error || c.log)(t, S(o));
    }
  }
}
function ds(e) {
  return z(e) ? e.toString() : S(e);
}
function fs(e, t, n) {
  var r = Ye(arguments, 3),
    i = 0,
    o = !1,
    s,
    c = [],
    d = Ps++,
    f = Ns.length > 0 ? Ns[Ns.length - 1] : void 0,
    p = !1,
    m = null,
    h;
  function g(t, n) {
    try {
      return (
        Ns.push(d),
        (p = !0),
        m && m.cancel(),
        (m = null),
        e(function (e, r) {
          (c.push(function () {
            try {
              var a = i === 2 ? t : n,
                o = u(a) ? s : z(a) ? a(s) : a;
              _(o) ? o.then(e, r) : a ? e(o) : i === 3 ? r(o) : e(o);
            } catch (e) {
              r(e);
            }
          }),
            o && x());
        }, r)
      );
    } finally {
      Ns.pop();
    }
  }
  function v(e) {
    return g(void 0, e);
  }
  function y(e) {
    var t = e,
      n = e;
    return (
      z(e) &&
        ((t = function (t) {
          return (e && e(), t);
        }),
        (n = function (t) {
          throw (e && e(), t);
        })),
      g(t, n)
    );
  }
  function b() {
    return Os[i];
  }
  function x() {
    if (c.length > 0) {
      var e = c.slice();
      ((c = []), (p = !0), m && m.cancel(), (m = null), t(e));
    }
  }
  function S(e, t) {
    return function (n) {
      if (i === t) {
        if (e === 2 && _(n)) {
          ((i = 1), n.then(S(2, 1), S(3, 1)));
          return;
        }
        ((i = e),
          (o = !0),
          (s = n),
          x(),
          !p && e === 3 && !m && (m = Nt(C, Fs)));
      }
    };
  }
  function C() {
    if (!p) {
      if (((p = !0), ar())) process.emit(js, s, h);
      else {
        var e = nr() || Ne();
        (!Is && (Is = I(a(L, [Ss + `RejectionEvent`]).v)),
          us(
            e,
            Ms,
            function (e) {
              return (
                N(e, `promise`, {
                  g: function () {
                    return h;
                  },
                }),
                (e.reason = s),
                e
              );
            },
            !!Is.v,
          ));
      }
    }
  }
  return (
    (h = { then: g, catch: v, finally: y }),
    On(h, `state`, { get: b }),
    Ds &&
      cs(
        h,
        b,
        function () {
          return l(s);
        },
        function () {
          return p;
        },
      ),
    Be() && (h[He(11)] = `IPromise`),
    (h.toString = function () {
      return (
        `IPromise` +
        (Ds ? `[` + d + (u(f) ? `` : `:` + f) + `]` : ``) +
        ` ` +
        b() +
        (o ? ` - ` + ds(s) : ``)
      );
    }),
    (function () {
      z(n) || w(Ss + `: executor is not a function - ` + ds(n));
      var e = S(3, 0);
      try {
        n.call(h, S(2, 0), e);
      } catch (t) {
        e(t);
      }
    })(),
    h
  );
}
function ps(e) {
  return function (t) {
    return e(
      function (e, n) {
        try {
          var r = [],
            i = 1;
          (qe(t, function (t, a) {
            t &&
              (i++,
              os(
                t,
                function (t) {
                  ((r[a] = t), --i === 0 && e(r));
                },
                n,
              ));
          }),
            i--,
            i === 0 && e(r));
        } catch (e) {
          n(e);
        }
      },
      Ye(arguments, 1),
    );
  };
}
function ms(e) {
  return I(function (t) {
    return e(
      function (e, n) {
        var r = [],
          i = 1;
        function a(t, n) {
          (i++,
            as(t, function (t) {
              ((r[n] = t.rejected
                ? { status: Cs, reason: t.reason }
                : { status: `fulfilled`, value: t.value }),
                --i === 0 && e(r));
            }));
        }
        try {
          (B(t) ? j(t, a) : Ke(t) ? qe(t, a) : w(`Input is not an iterable`),
            i--,
            i === 0 && e(r));
        } catch (e) {
          n(e);
        }
      },
      Ye(arguments, 1),
    );
  });
}
function hs(e) {
  j(e, function (e) {
    try {
      e();
    } catch {}
  });
}
function gs(e) {
  var t = _n(e) ? e : 0;
  return function (e) {
    Nt(function () {
      hs(e);
    }, t);
  };
}
function _s(e, t) {
  return fs(_s, gs(t), e, t);
}
function vs(e, t) {
  !Ls && (Ls = I(a(L, [Ss]).v || null));
  var n = Ls.v;
  if (!n) return _s(e);
  z(e) || w(Ss + `: executor is not a function - ` + S(e));
  var r = 0;
  function i() {
    return Os[r];
  }
  var o = new n(function (t, n) {
    function i(e) {
      ((r = 2), t(e));
    }
    function a(e) {
      ((r = 3), n(e));
    }
    e(i, a);
  });
  return (On(o, `state`, { get: i }), o);
}
function ys(e) {
  return fs(ys, hs, e);
}
function bs(e, t) {
  return (!Rs && (Rs = ms(ys)), Rs.v(e, t));
}
function xs(e, t) {
  return (!zs && (zs = I(vs)), zs.v.call(this, e, t));
}
var Ss, Cs, ws, Ts, Es, Ds, Os, ks, As, js, Ms, Ns, Ps, Fs, Is, Ls, Rs, zs, Bs;
function Vs() {
  return (Vs = e(() => {
    (G(),
      (Ss = `Promise`),
      (Cs = `rejected`),
      (Ds = !1),
      (Os = [`pending`, `resolving`, `resolved`, Cs]),
      (ks = `dispatchEvent`),
      (js = `unhandledRejection`),
      (Ms = js.toLowerCase()),
      (Ns = []),
      (Ps = 0),
      (Fs = 10),
      (Bs = ps(xs)));
  }))();
}
var Hs,
  Us,
  Ws,
  Gs,
  Ks,
  qs,
  Js,
  Ys,
  Xs,
  Zs,
  Qs,
  $s,
  ec,
  tc,
  nc,
  rc,
  ic,
  ac,
  oc,
  sc,
  cc,
  lc,
  uc;
function Y() {
  return (Y = e(() => {
    ((Hs = `channels`),
      (Us = `core`),
      (Ws = `createPerfMgr`),
      (Gs = `disabled`),
      (Ks = `extensionConfig`),
      (qs = `extensions`),
      (Js = `processTelemetry`),
      (Ys = `priority`),
      (Xs = `eventsSent`),
      (Zs = `eventsDiscarded`),
      (Qs = `eventsSendRequest`),
      ($s = `eventsRetry`),
      (ec = `perfEvent`),
      (tc = `offlineEventsStored`),
      (nc = `offlineBatchSent`),
      (rc = `offlineBatchDrop`),
      (ic = `getPerfMgr`),
      (ac = `domain`),
      (oc = `path`),
      (sc = `Not dynamic - `),
      (cc = `REDACTED`),
      (lc = [`sig`, `Signature`, `AWSAccessKeyId`, `X-Goog-Signature`]),
      (uc = `version`));
  }))();
}
function dc(e, t, n) {
  return !e && f(e) ? t : vn(e) ? e : V(e)[Yr]() === `true`;
}
function fc(e) {
  return { mrg: !0, v: e };
}
function pc(e, t) {
  return { set: e, v: t };
}
function mc(e, t, n) {
  return { fb: n, isVal: e, v: t };
}
function hc(e, t) {
  return { fb: t, set: dc, v: !!e };
}
function gc(e) {
  return { isVal: R, v: V(e || ``) };
}
function _c() {
  return (_c = e(() => {
    (G(), J(), Y());
  }))();
}
function vc(e) {
  return !f(e);
}
function yc(e) {
  var t = e;
  return (
    t &&
      R(t) &&
      ((t = t[ea](qc, function (e, t) {
        return t.toUpperCase();
      })),
      (t = t[ea](Jc, `_`)),
      (t = t[ea](Yc, function (e, t) {
        return `_` + t;
      }))),
    t
  );
}
function bc(e, t) {
  return e && t ? Pr(e, t) !== -1 : !1;
}
function xc(e) {
  return (e && e.toISOString()) || ``;
}
function X(e) {
  return yn(e) ? e[_i] : ``;
}
function Sc(e, t, n, r, i) {
  var a = n;
  return (
    e &&
      ((a = e[t]),
      a === n || (i && !i(a)) || (r && !r(n)) || ((a = n), (e[t] = a))),
    a
  );
}
function Cc(e, t, n) {
  var r;
  return (
    e
      ? ((r = e[t]), !r && f(r) && ((r = u(n) ? {} : n), (e[t] = r)))
      : (r = u(n) ? {} : n),
    r
  );
}
function wc(e, t) {
  var n = null,
    r = null;
  return (
    z(e) ? (n = e) : (r = e),
    function () {
      var e = arguments;
      if ((n && (r = n()), r)) return r[t][ei](r, e);
    }
  );
}
function Tc(e, t, n) {
  if (e && t && g(e) && g(t)) {
    var r = function (r) {
      if (R(r)) {
        var i = t[r];
        z(i)
          ? (!n || n(r, !0, t, e)) && (e[r] = wc(t, r))
          : (!n || n(r, !1, t, e)) &&
            (Sn(e, r) && delete e[r],
            N(e, r, {
              g: function () {
                return t[r];
              },
              s: function (e) {
                t[r] = e;
              },
            }));
      }
    };
    for (var i in t) r(i);
  }
  return e;
}
function Ec(e, t, n, r, i) {
  e && t && n && (i !== !1 || u(e[t])) && (e[t] = wc(n, r));
}
function Dc(e, t, n, r) {
  return (
    e &&
      t &&
      g(e) &&
      B(n) &&
      j(n, function (n) {
        R(n) && Ec(e, n, t, n, r);
      }),
    e
  );
}
function Oc(e) {
  return (function () {
    function t() {
      var t = this;
      e &&
        A(e, function (e, n) {
          t[e] = n;
        });
    }
    return t;
  })();
}
function kc(e, t) {
  return (
    a(N, [e, He(11), z(t) ? { g: t, e: !1 } : { v: t, w: !1, e: !1 }]), e
  );
}
function Ac(e, t) {
  if (e) {
    var n = Zc(e),
      r = !1;
    (n &&
      a(function () {
        var i = kc(H(n), t);
        ((Xc ||= I(Ue(`ai$ProtoName`))),
          N(i, Xc.v, { v: !0, w: !1, e: !1 }),
          _r(e, i),
          (r = !0));
      }),
      r || a(kc, [e, t]));
  }
  return e;
}
function jc(e, t) {
  if (Xc) {
    for (; e && e !== so && !e[Xc.v];) {
      var n = Fn(e);
      if (e === n) break;
      e = n;
    }
    e[Xc.v] && a(kc, [e, t]);
  }
  return e;
}
function Mc(e) {
  return (e && Mn && (e = oo(Mn({}, e))), e);
}
function Nc(e, t, n, r, i, a) {
  var o = arguments,
    s = o[0] || {},
    c = o[K],
    l = !1,
    u = 1;
  for (
    c > 0 && vn(s) && ((l = s), (s = o[u] || {}), u++), g(s) || (s = {});
    u < c;
    u++
  ) {
    var d = o[u],
      f = B(d),
      p = g(d);
    for (var m in d)
      if (!k(m) && ((f && m in d) || (p && Sn(d, m)))) {
        var h = d[m],
          _ = void 0;
        if (l && h && ((_ = B(h)) || ct(h))) {
          var v = s[m];
          (_ ? B(v) || (v = []) : ct(v) || (v = {}), (h = Nc(l, v, h)));
        }
        h !== void 0 && (s[m] = h);
      }
  }
  return s;
}
function Pc(e, t, n) {
  var r = t && t.featureOptIn && t.featureOptIn[e];
  if (e && r) {
    var i = r.mode;
    if (i === 3) return !0;
    if (i === 2) return !1;
  }
  return n;
}
function Fc(e) {
  try {
    return e.responseText;
  } catch {}
  return null;
}
function Ic(e, t) {
  return e ? `XDomainRequest,Response:` + Fc(e) || `` : t;
}
function Lc(e, t) {
  return e
    ? `XMLHttpRequest,Status:` + e.status + `,Response:` + Fc(e) ||
        e.response ||
        ``
    : t;
}
function Rc(e, t) {
  return (t && (_n(t) ? (e = [t][Fa](e)) : B(t) && (e = t[Fa](e))), e);
}
function zc(e, t, n, r, i, a) {
  (r === void 0 && (r = !1), i === void 0 && (i = !1));
  function o(e, t, n) {
    try {
      e[t] = n;
    } catch {}
  }
  var s = new XMLHttpRequest();
  return (
    r && o(s, Qc, r),
    n && o(s, $c, n),
    s.open(e, t, !i),
    n && o(s, $c, n),
    !i && a && o(s, el, a),
    s
  );
}
function Bc(e) {
  var t = {};
  return (
    R(e) &&
      j(W(e)[$i](/[\r\n]+/), function (e) {
        if (e) {
          var n = Pr(e, `: `);
          if (n !== -1) {
            var r = W(e.substring(0, n))[Yr]();
            t[r] = W(e[Ra](n + 1));
          } else t[W(e)] = 1;
        }
      }),
    t
  );
}
function Vc(e, t, n) {
  if (!e[n] && t && t.getResponseHeader) {
    var r = t.getResponseHeader(n);
    r && (e[n] = W(r));
  }
  return e;
}
function Hc(e, t) {
  var n = {};
  return (
    e.getAllResponseHeaders
      ? (n = Bc(e[za]()))
      : t && ((n = Vc(n, e, rl)), (n = Vc(n, e, tl)), (n = Vc(n, e, nl))),
    n
  );
}
function Uc(e) {
  if (Gc(e)) return e;
  ((isNaN(e) || e < 0) && (e = 0), (e = Nr(e)));
  var t = `` + (e % 1e3),
    n = `` + (pr(e / 1e3) % 60),
    r = `` + (pr(e / 6e4) % 60),
    i = `` + (pr(e / 36e5) % 24),
    a = pr(e / 864e5);
  return (
    (t = t.length === 1 ? `00` + t : t.length === 2 ? `0` + t : t),
    (n = n.length < 2 ? `0` + n : n),
    (r = r.length < 2 ? `0` + r : r),
    (i = i.length < 2 ? `0` + i : i),
    (a > 0 ? a + `.` : ``) + i + `:` + r + `:` + n + `.` + t
  );
}
function Wc(e, t, n, r, i) {
  return !i && R(e) && (e === `Script error.` || e === `Script error`);
}
function Gc(e) {
  var t = !1;
  if (R(e)) {
    var n = Ar(e, `:`);
    if (n.length === 3) {
      var r = Ar(n[0], `.`);
      ((t =
        r.length === 2
          ? !isNaN(parseInt(r[0] || `0`)) && !isNaN(parseInt(r[1] || `0`))
          : !isNaN(parseInt(r[0] || `0`))),
        (t &&= !isNaN(parseInt(n[1] || `0`))));
      var i = Ar(n[2], `.`);
      i.length === 2
        ? (t =
            t && !isNaN(parseInt(i[0] || `0`)) && !isNaN(parseInt(i[1] || `0`)))
        : (t &&= !isNaN(parseInt(i[0] || `0`)));
    }
  }
  return t;
}
var Kc, qc, Jc, Yc, Xc, Zc, Qc, $c, el, tl, nl, rl;
function il() {
  return (il = e(() => {
    (G(),
      co(),
      J(),
      Y(),
      (Kc = `getPrototypeOf`),
      (qc = /-([a-z])/g),
      (Jc = /([^\w\d_$])/g),
      (Yc = /^(\d+[\w\d_$])/),
      (Zc = Object[Kc]),
      (Qc = `Microsoft_ApplicationInsights_BypassAjaxInstrumentation`),
      ($c = `withCredentials`),
      (el = `timeout`),
      (tl = `kill-duration`),
      (nl = `kill-duration-seconds`),
      (rl = `time-delta-millis`));
  }))();
}
function al(e, t) {
  var n = !1;
  if (e) {
    try {
      if (((n = t in e), !n)) {
        var r = e[ao];
        r && (n = t in r);
      }
    } catch {}
    if (!n)
      try {
        n = !u(new e()[t]);
      } catch {}
  }
  return n;
}
function ol() {
  return (
    (Kl ||= Ee(function () {
      return (rr() || {}).userAgent || ``;
    })),
    Kl.v
  );
}
function sl(e) {
  if (e && Ul) {
    var t = L(`__mockLocation`);
    if (t) return t;
  }
  return typeof location == `object` && location ? location : L(Ml);
}
function cl() {
  return typeof console < `u` ? console : L(Nl);
}
function ll() {
  return !!((typeof JSON == `object` && JSON) || L(Pl) !== null);
}
function ul() {
  return ll() ? JSON || L(Pl) : null;
}
function dl() {
  return L(Fl);
}
function fl() {
  return L(Il);
}
function pl() {
  var e = rr();
  return e && e.product ? e.product === Ll : !1;
}
function ml() {
  var e = ol();
  if (!Vl || e !== Hl) {
    Hl = e;
    var t = Hl[Yr]();
    Vl = I(bc(t, Rl) || bc(t, zl));
  }
  return Vl.v;
}
function hl(e) {
  (e === void 0 && (e = null), (e ||= ol()));
  var t = (e || ``)[Yr]();
  if (bc(t, Rl)) {
    var n = tr() || {};
    return Vn(parseInt(t[$i](Rl)[1]), n[jl] || 0);
  }
  if (bc(t, zl)) {
    var r = parseInt(t[$i](zl)[1]);
    if (r) return r + 4;
  }
  return null;
}
function gl(e) {
  return ((Gl && e !== !1) || (Gl = I(Ie() && !!rr().sendBeacon)), Gl.v);
}
function _l(e) {
  var t = !1;
  try {
    t = !!L(`fetch`);
    var n = L(`Request`);
    t && e && n && (t = al(n, `keepalive`));
  } catch {}
  return t;
}
function vl() {
  return (
    (Wl ||= je(function () {
      var e = typeof XDomainRequest !== io;
      return (e && yl() && (e &&= !al(L(Bl), `withCredentials`)), !!e);
    })),
    Wl.v
  );
}
function yl() {
  var e = !1;
  try {
    e = !!L(Bl);
  } catch {}
  return e;
}
function bl(e, t) {
  var n = [];
  return (
    e &&
      j(e, function (e) {
        e.name && e.name === t && n[q](e);
      }),
    n
  );
}
function xl(e) {
  var t = Sl(e);
  return t.length > 0 ? t[0] : null;
}
function Sl(e) {
  var t = [],
    n = tr();
  return (
    n &&
      e &&
      j(bl(n.querySelectorAll(`meta`), e), function (e) {
        t[q](e.content);
      }),
    t
  );
}
function Cl(e) {
  var t,
    n = wl(e);
  return (n.length > 0 && (t = n[0]), t);
}
function wl(e) {
  var t = [],
    n = Tt();
  return (
    n &&
      n.getEntriesByType &&
      j(n.getEntriesByType(`navigation`) || [], function (n) {
        j(bl(n.serverTiming, e), function (e) {
          var n = e.description;
          f(n) || t[q](n);
        });
      }),
    t
  );
}
function Tl(e, t) {
  return e && e.dispatchEvent && t ? (e.dispatchEvent(t), !0) : !1;
}
function El(e, t) {
  var n = null,
    r = { detail: t || null };
  if (z(CustomEvent)) n = new CustomEvent(e, r);
  else {
    var i = tr();
    i &&
      i.createEvent &&
      ((n = i[La](`CustomEvent`)), n.initCustomEvent(e, !0, !0, r));
  }
  return n;
}
function Dl(e, t, n) {
  var r = Ne();
  if (r && r.CustomEvent)
    try {
      return Tl(r, El(e, { cfg: t || null, customDetails: n || null }));
    } catch {}
  return !1;
}
function Ol(e) {
  return e.replace(
    /^([a-zA-Z][a-zA-Z0-9+.-]*:\/\/)([^:@]{1,200}):([^@]{1,200})@(.*)$/,
    `$1REDACTED:REDACTED@$4`,
  );
}
function kl(e, t) {
  var n,
    r = Pr(e, `?`);
  if (r === -1) return e;
  var i = t ? t.redactUrls : void 0;
  n =
    i === 3 ? lc[Fa](t.redactQueryParams) : i === 4 ? t.redactQueryParams : lc;
  var a = Un(e, 0, r + 1),
    o = Un(e, r + 1),
    s = ``,
    c = Pr(o, `#`);
  c !== -1 && ((s = Un(o, c)), (o = Un(o, 0, c)));
  for (var l = !1, u = 0; u < n[K]; u++) {
    var d = n[u] + `=`;
    if (Pr(o, d) !== -1) {
      l = !0;
      break;
    }
  }
  if (!l) return e;
  var f = [],
    p = !1;
  if (o && o.length)
    for (var m = o[$i](`&`), u = 0; u < m[K]; u++) {
      var h = m[u];
      if (h) {
        var g = Pr(h, `=`);
        if (g === -1) f[q](h);
        else {
          var _ = h[Ra](0, g);
          if (h.substring(g + 1) === ``) f[q](h);
          else {
            for (var v = !1, y = 0; y < n[K]; y++)
              if (_ === n[y]) {
                ((v = !0), (p = !0));
                break;
              }
            v ? f[q](_ + `=` + cc) : f[q](h);
          }
        }
      }
    }
  return p ? a + f[Bi](`&`) + s : e;
}
function Al(e, t) {
  if (!e || !R(e) || Pr(e, ` `) !== -1) return e;
  var n = t ? t.redactUrls : void 0;
  if (n === !1 || n === 2) return e;
  var r = Pr(e, `@`) !== -1,
    i = Pr(e, `?`) !== -1;
  if (!r && !i) return e;
  (n === 5 && (i = !1), n === 6 && (r = !1));
  try {
    var a = e;
    return (r && (a = Ol(e)), i && (a = kl(a, t)), a);
  } catch {
    return e;
  }
}
var jl, Ml, Nl, Pl, Fl, Il, Ll, Rl, zl, Bl, Vl, Hl, Ul, Wl, Gl, Kl;
function ql() {
  return (ql = e(() => {
    (G(),
      co(),
      J(),
      Y(),
      il(),
      (jl = `documentMode`),
      (Ml = `location`),
      (Nl = `console`),
      (Pl = `JSON`),
      (Fl = `crypto`),
      (Il = `msCrypto`),
      (Ll = `ReactNative`),
      (Rl = `msie`),
      (zl = `trident/`),
      (Bl = `XMLHttpRequest`),
      (Ul = !1));
  }))();
}
function Jl(e) {
  (e < 0 && (e >>>= 0), (au = (nu + e) & tu), (ou = (ru - e) & tu), (iu = !0));
}
function Yl() {
  try {
    var e = be() & 0x7fffffff;
    Jl(((Kn() * eu) ^ e) + e);
  } catch {}
}
function Xl(e) {
  return e > 0 ? pr((Zl() / tu) * (e + 1)) >>> 0 : 0;
}
function Zl(e) {
  var t = 0,
    n = dl() || fl();
  return (
    n &&
      n.getRandomValues &&
      (t = n.getRandomValues(new Uint32Array(1))[0] & tu),
    t === 0 && ml() && (iu || Yl(), (t = Ql() & tu)),
    t === 0 && (t = pr((eu * Kn()) | 0)),
    e || (t >>>= 0),
    t
  );
}
function Ql(e) {
  ((ou = (36969 * (ou & 65535) + (ou >> 16)) & tu),
    (au = (18e3 * (au & 65535) + (au >> 16)) & tu));
  var t = (((ou << 16) + (au & 65535)) >>> 0) & tu;
  return (e || (t >>>= 0), t);
}
function $l(e) {
  e === void 0 && (e = 22);
  for (
    var t = `ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/`,
      n = Zl() >>> 0,
      r = 0,
      i = ``;
    i[K] < e;
  )
    (r++,
      (i += t.charAt(n & 63)),
      (n >>>= 6),
      r === 5 && ((n = ((Zl() << 2) | (n & 3)) >>> 0), (r = 0)));
  return i;
}
var eu, tu, nu, ru, iu, au, ou;
function su() {
  return (su = e(() => {
    (G(),
      J(),
      Y(),
      ql(),
      (eu = 4294967296),
      (tu = 0xffffffff),
      (nu = 0x75bcd15),
      (ru = 987654321),
      (iu = !1),
      (au = nu),
      (ou = ru));
  }))();
}
function cu(e) {
  return e.nodeType === 1 || e.nodeType === 9 || !+e.nodeType;
}
function lu(e, t) {
  var n = t[e.id];
  if (!n) {
    n = {};
    try {
      cu(t) && N(t, e.id, { e: !1, v: n });
    } catch {}
  }
  return n;
}
function uu(e, t) {
  return (t === void 0 && (t = !1), yc(e + mu++ + (t ? `.` + fu : ``) + pu));
}
function du(e) {
  var t = {
    id: uu(`_aiData-` + (e || ``) + `.` + fu),
    accept: function (e) {
      return cu(e);
    },
    get: function (e, n, r, i) {
      var a = e[t.id];
      return a ? a[yc(n)] : (i && ((a = lu(t, e)), (a[yc(n)] = r)), r);
    },
    kill: function (e, t) {
      if (e && e[t])
        try {
          delete e[t];
        } catch {}
    },
  };
  return t;
}
var fu, pu, mu;
function hu() {
  return (hu = e(() => {
    (G(), Y(), il(), su(), (fu = `3.4.6`), (pu = `.` + $l(6)), (mu = 0));
  }))();
}
function gu(e) {
  return (
    e &&
    g(e) &&
    !B(e) &&
    (e.isVal || e.fb || Sn(e, `v`) || Sn(e, `mrg`) || Sn(e, `ref`) || e.set)
  );
}
function _u(e, t, n) {
  var r,
    i = n.dfVal || m;
  if (t && n.fb) {
    var a = n.fb;
    B(a) || (a = [a]);
    for (var o = 0; o < a[K]; o++) {
      var s = a[o],
        c = t[s];
      if (
        (i(c)
          ? (r = c)
          : e && ((c = e.cfg[s]), i(c) && (r = c), e.set(e.cfg, V(s), c)),
        i(r))
      )
        break;
    }
  }
  return (!i(r) && i(n.v) && (r = n.v), r);
}
function vu(e, t, n) {
  var r = n;
  if ((n && gu(n) && (r = _u(e, t, n)), r)) {
    gu(r) && (r = vu(e, t, r));
    var i;
    (B(r) ? ((i = []), (i[K] = r[K])) : ct(r) && (i = {}),
      i &&
        (A(r, function (n, r) {
          (r && gu(r) && (r = vu(e, t, r)), (i[n] = r));
        }),
        (r = i)));
  }
  return r;
}
function yu(e, t, n, r) {
  var i,
    a,
    o,
    s = r,
    c,
    l,
    d,
    p;
  (gu(s)
    ? ((i = s.isVal),
      (a = s.set),
      (d = s.rdOnly),
      (p = s.blkVal),
      (c = s.mrg),
      (l = s.ref),
      !l && u(l) && (l = !!c),
      (o = _u(e, t, s)))
    : (o = r),
    p && e.blkVal(t, n));
  var m,
    h = !0,
    g = t[n];
  ((g || !f(g)) &&
    ((m = g),
    (h = !1),
    i && m !== o && !i(m) && ((m = o), (h = !0)),
    a && ((m = a(m, o, t)), (h = m === o))),
    h
      ? (m = o && vu(e, t, o))
      : (ct(m) || B(o)) &&
        c &&
        o &&
        (ct(o) || B(o)) &&
        A(o, function (t, n) {
          yu(e, m, t, n);
        }),
    e.set(t, n, m),
    l && e.ref(t, n),
    d && e.rdOnly(t, n));
}
function bu() {
  return (bu = e(() => {
    (G(), J());
  }))();
}
function xu(e) {
  if (e) {
    var t;
    if ((B(e) ? ((t = []), (t[K] = e[K])) : ct(e) && (t = {}), t))
      return (
        A(e, function (e, n) {
          t[e] = xu(n);
        }),
        t
      );
  }
  return e;
}
function Su(e) {
  if (e) {
    var t = e[Eu] || e;
    if (t.cfg && (t.cfg === e || t.cfg[Eu] === t)) return t;
  }
  return null;
}
function Cu(e) {
  if (e && (ct(e) || B(e)))
    try {
      e[Du] = !0;
    } catch {}
  return e;
}
function wu(e, t, n) {
  var r = !1;
  return (
    n && !e[t.blkVal] && ((r = n[Ou]), !r && !n[Du] && (r = ct(n) || B(n))), r
  );
}
function Tu(e) {
  w(`InvalidAccess:` + e);
}
var Eu, Du, Ou;
function ku() {
  return (ku = e(() => {
    (G(),
      J(),
      (Eu = We(`[[ai_dynCfg_1]]`)),
      (Du = We(`[[ai_blkDynCfg_1]]`)),
      (Ou = We(`[[ai_frcDynCfg_1]]`)));
  }))();
}
function Au(e, t, n) {
  B(t) &&
    j(Iu, function (r) {
      var i = t[r];
      t[r] = function () {
        var r = [...arguments],
          a = i[ei](this, r);
        return (Fu(e, t, n, `Patching`), a);
      };
    });
}
function ju(e, t) {
  var n = Cr(e, t);
  return n && n.get;
}
function Mu(e, t, n, r) {
  var i = {
      n,
      h: [],
      trk: function (t) {
        t && t.fn && (U(i.h, t) === -1 && i.h[q](t), e.trk(t, i));
      },
      clr: function (e) {
        var t = U(i.h, e);
        t !== -1 && i.h[ti](t, 1);
      },
    },
    a = !0,
    o = !1;
  function s() {
    a &&=
      ((o ||= wu(s, e, r)),
      r && !r[Eu] && o && (r = Fu(e, r, n, `Converting`)),
      !1);
    var t = e.act;
    return (t && i.trk(t), r);
  }
  s[e.prop] = {
    chng: function () {
      e.add(i);
    },
  };
  function c(c) {
    if (r !== c) {
      (s[e.ro] && !e.upd && Tu(`[` + n + `] is read-only:` + S(t)),
        (a &&= ((o ||= wu(s, e, r)), !1)));
      var l = o && s[e.rf];
      if (o) {
        if (l) {
          A(r, function (e) {
            r[e] = c ? c[e] : void 0;
          });
          try {
            (A(c, function (t, n) {
              Nu(e, r, t, n);
            }),
              (c = r));
          } catch (t) {
            (Lu((e.hdlr || {})[ni], n, `Assigning`, t), (o = !1));
          }
        } else
          r &&
            r[Eu] &&
            A(r, function (t) {
              var n = ju(r, t);
              if (n) {
                var i = n[e.prop];
                i && i.chng();
              }
            });
      }
      if (c !== r) {
        var u = c && wu(s, e, c);
        (!l && u && (c = Fu(e, c, n, `Converting`)), (r = c), (o = u));
      }
      e.add(i);
    }
  }
  N(t, i.n, { g: s, s: c });
}
function Nu(e, t, n, r) {
  if (t) {
    var i = ju(t, n);
    i && i[e.prop] ? (t[n] = r) : Mu(e, t, n, r);
  }
  return t;
}
function Pu(e, t, n, r) {
  if (t) {
    var i = ju(t, n),
      a = i && !!i[e.prop],
      o = r && r[0],
      s = r && r[1],
      c = r && r[2];
    if (!a) {
      if (c)
        try {
          Cu(t);
        } catch (t) {
          Lu((e.hdlr || {})[ni], n, `Blocking`, t);
        }
      try {
        (Nu(e, t, n, t[n]), (i = ju(t, n)));
      } catch (t) {
        Lu((e.hdlr || {})[ni], n, `State`, t);
      }
    }
    (o && (i[e.rf] = o), s && (i[e.ro] = s), c && (i[e.blkVal] = !0));
  }
  return t;
}
function Fu(e, t, n, r) {
  try {
    (A(t, function (n, r) {
      Nu(e, t, n, r);
    }),
      t[Eu] ||
        (On(t, Eu, {
          get: function () {
            return e.hdlr;
          },
        }),
        Au(e, t, n)));
  } catch (t) {
    Lu((e.hdlr || {})[ni], n, r, t);
  }
  return t;
}
var Iu, Lu;
function Ru() {
  return (Ru = e(() => {
    (G(),
      J(),
      Y(),
      ku(),
      (Iu = [`push`, `pop`, `shift`, `unshift`, `splice`]),
      (Lu = function (e, t, n, r) {
        e && e.throwInternal(3, 108, `${n} [${t}] failed - ` + S(r));
      }));
  }))();
}
function zu(e) {
  var t = Ue(Bu + `get` + e.uid + Vu),
    n = Ue(Bu + `ro` + e.uid + Vu),
    r = Ue(Bu + `rf` + e.uid + Vu),
    i = Ue(Bu + `blkVal` + e.uid + Vu),
    a = Ue(Bu + `dtl` + e.uid + Vu),
    o = null,
    s = null,
    c;
  function l(t, n) {
    var r = c.act;
    try {
      ((c.act = t),
        t &&
          t[a] &&
          (j(t[a], function (e) {
            e.clr(t);
          }),
          (t[a] = [])),
        n({
          cfg: e.cfg,
          set: e.set.bind(e),
          setDf: e[Qr].bind(e),
          ref: e.ref.bind(e),
          rdOnly: e.rdOnly.bind(e),
        }));
    } catch (t) {
      var i = e[ni];
      throw (i && i[Zr](1, 107, S(t)), t);
    } finally {
      c.act = r || null;
    }
  }
  function u() {
    if (o) {
      var e = o;
      ((o = null), s && s.cancel(), (s = null));
      var t = [];
      if (
        (j(e, function (e) {
          if (
            e &&
            (e[a] &&
              (j(e[a], function (t) {
                t.clr(e);
              }),
              (e[a] = null)),
            e.fn)
          )
            try {
              l(e, e.fn);
            } catch (e) {
              t[q](e);
            }
        }),
        o)
      )
        try {
          u();
        } catch (e) {
          t[q](e);
        }
      t.length > 0 && to(`Watcher error(s): `, t);
    }
  }
  function d(e) {
    if (e && e.h.length > 0) {
      ((o ||= []),
        (s ||= Nt(function () {
          ((s = null), u());
        }, 0)));
      for (var t = 0; t < e.h[K]; t++) {
        var n = e.h[t];
        n && U(o, n) === -1 && o[q](n);
      }
    }
  }
  function f(e, t) {
    if (e) {
      var n = (e[a] = e[a] || []);
      U(n, t) === -1 && n[q](t);
    }
  }
  return (
    (c = {
      prop: t,
      ro: n,
      rf: r,
      blkVal: i,
      hdlr: e,
      add: d,
      notify: u,
      use: l,
      trk: f,
    }),
    c
  );
}
var Bu, Vu;
function Hu() {
  return (Hu = e(() => {
    (G(), J(), ro(), (Bu = `[[ai_`), (Vu = `]]`));
  }))();
}
function Uu(e, t) {
  var n = {
    fn: t,
    rm: function () {
      ((n.fn = null), (e = null), (t = null));
    },
  };
  return (
    N(n, `toJSON`, {
      v: function () {
        return `WatcherHandler` + (n.fn ? `` : `[X]`);
      },
    }),
    e.use(n, t),
    n
  );
}
function Wu(e, t, n) {
  var r = Su(t);
  if (r) return r;
  var i = uu(`dyncfg`, !0),
    a = t && n !== !1 ? t : xu(t),
    o;
  function s() {
    o.notify();
  }
  function c(t, n, r) {
    try {
      t = Nu(o, t, n, r);
    } catch (t) {
      Lu(e, n, `Setting value`, t);
    }
    return t[n];
  }
  function l(e) {
    return Uu(o, e);
  }
  function d(e, t) {
    o.use(null, function (n) {
      var r = o.upd;
      try {
        (u(t) || (o.upd = t), e(n));
      } finally {
        o.upd = r;
      }
    });
  }
  function f(e, t) {
    var n;
    return Pu(o, e, t, ((n = {}), (n[0] = !0), n))[t];
  }
  function p(e, t) {
    var n;
    return Pu(o, e, t, ((n = {}), (n[1] = !0), n))[t];
  }
  function m(e, t) {
    var n;
    return Pu(o, e, t, ((n = {}), (n[2] = !0), n))[t];
  }
  function h(e, t) {
    return (
      t &&
        A(t, function (t, n) {
          yu(g, e, t, n);
        }),
      e
    );
  }
  var g = {
    uid: null,
    cfg: a,
    logger: e,
    notify: s,
    set: c,
    setDf: h,
    watch: l,
    ref: f,
    rdOnly: p,
    blkVal: m,
    _block: d,
  };
  return (
    N(g, `uid`, { c: !1, e: !1, w: !1, v: i }),
    (o = zu(g)),
    Fu(o, a, `config`, `Creating`),
    g
  );
}
function Gu(e, t) {
  e ? (e[Xr](t), e[Zr](2, 108, t)) : Tu(t);
}
function Ku(e, t, n, r) {
  var i = Wu(n, e || {}, r);
  return (t && i[Qr](i.cfg, t), i);
}
function qu(e, t, n) {
  var r = e[Eu] || e;
  return r.cfg && (r.cfg === e || r.cfg[Eu] === r)
    ? r[$r](t)
    : (Gu(n, sc + S(e)), Ku(e, null, n)[$r](t));
}
function Ju() {
  return (Ju = e(() => {
    (G(), J(), Y(), hu(), bu(), Ru(), Hu(), ku());
  }))();
}
var Yu, Xu, Zu, Qu, $u, ed, td;
function nd() {
  return (nd = e(() => {
    ((Yu = `Microsoft_ApplicationInsights_BypassAjaxInstrumentation`),
      (Xu = `sampleRate`),
      (Zu = `ProcessLegacy`),
      (Qu = `http.method`),
      ($u = `https://dc.services.visualstudio.com`),
      (ed = `/v2/track`),
      (td = `iKey`));
  }))();
}
function rd(e, t) {
  return function () {
    var n = arguments,
      r = ad(t);
    if (r) {
      var i = r.listener;
      i && i[e] && i[e][ei](i, n);
    }
  };
}
function id() {
  var e = L(`Microsoft`);
  return (e && (cd = e.ApplicationInsights), cd);
}
function ad(e) {
  var t = cd;
  return (
    !t && e.disableDbgExt !== !0 && (t = cd || id()), t ? t.ChromeDbgExt : null
  );
}
function od(e) {
  if (!ld) {
    ld = {};
    for (var t = 0; t < sd[K]; t++) ld[sd[t]] = rd(sd[t], e);
  }
  return ld;
}
var sd, cd, ld;
function ud() {
  return (ud = e(() => {
    (G(), J(), Y(), (sd = [Xs, Zs, Qs, ec]), (cd = null));
  }))();
}
function dd(e) {
  return e ? `"` + e[ea](/\"/g, ``) + `"` : ``;
}
function fd(e, t) {
  var n = cl();
  if (n) {
    var r = `log`;
    (n[e] && (r = e), z(n[r]) && n[r](t));
  }
}
function pd(e, t) {
  return (e || {}).logger || new Td(t || (e || {}).config);
}
function md(e) {
  return e || new Td();
}
function Z(e, t, n, r, i, a) {
  (a === void 0 && (a = !1), md(e)[Zr](t, n, r, i, a));
}
function hd(e, t) {
  md(e)[Xr](t);
}
function gd(e, t, n) {
  md(e).logInternalMessage(t, n);
}
var _d, vd, yd, bd, xd, Sd, Cd, wd, Td;
function Ed() {
  return (Ed = e(() => {
    (is(),
      G(),
      J(),
      Ju(),
      Y(),
      ud(),
      ql(),
      (vd = `warnToConsole`),
      (yd = `AI (Internal): `),
      (bd = `AI: `),
      (xd = `AITR_`),
      (Sd = {
        loggingLevelConsole: 0,
        loggingLevelTelemetry: 1,
        maxMessageLimit: 25,
        enableDebug: !1,
      }),
      (Cd =
        ((_d = {}),
        (_d[0] = null),
        (_d[1] = `errorToConsole`),
        (_d[2] = vd),
        (_d[3] = `debugToConsole`),
        _d)),
      (wd = (function () {
        function e(e, t, n, r) {
          n === void 0 && (n = !1);
          var i = this;
          ((i[Ui] = e), (i[Wi] = (n ? bd : yd) + e));
          var a = ``;
          ll() && (a = ul()[ci](r));
          var o = (t ? ` message:` + dd(t) : ``) + (r ? ` props:` + dd(a) : ``);
          i[Wi] += o;
        }
        return ((e.dataType = `MessageData`), e);
      })()),
      (Td = (function () {
        function e(t) {
          ((this.identifier = `DiagnosticLogger`), (this.queue = []));
          var n = 0,
            r = {},
            i,
            a,
            o,
            s,
            c;
          Mo(e, this, function (e) {
            ((c = d(t || {})),
              (e.consoleLoggingLevel = function () {
                return i;
              }),
              (e[Zr] = function (t, n, a, o, c) {
                c === void 0 && (c = !1);
                var d = new wd(n, a, c, o);
                if (s) throw S(d);
                var f = Cd[t] || vd;
                if (u(d.message))
                  p(`throw` + (t === 1 ? `Critical` : `Warning`), d);
                else {
                  if (c) {
                    var m = +d[Ui];
                    !r[m] && i >= t && (e[f](d[Wi]), (r[m] = !0));
                  } else i >= t && e[f](d[Wi]);
                  l(t, d);
                }
              }),
              (e.debugToConsole = function (e) {
                (fd(`debug`, e), p(`warning`, e));
              }),
              (e[Xr] = function (e) {
                (fd(`warn`, e), p(`warning`, e));
              }),
              (e.errorToConsole = function (e) {
                (fd(`error`, e), p(`error`, e));
              }),
              (e.resetInternalMessageCount = function () {
                ((n = 0), (r = {}));
              }),
              (e.logInternalMessage = l),
              (e[ki] = function (e) {
                (c && c.rm(), (c = null));
              }),
              N(e, `dbgMode`, {
                g: function () {
                  return s;
                },
              }));
            function l(t, i) {
              if (!f()) {
                var s = !0,
                  c = xd + i[Ui];
                if (
                  (r[c] ? (s = !1) : (r[c] = !0),
                  s &&
                    (t <= a &&
                      (e.queue[q](i), n++, p(t === 1 ? `error` : `warn`, i)),
                    n === o))
                ) {
                  var l = `Internal events throttle limit per PageView reached for this app.`,
                    u = new wd(23, l, !1);
                  (e.queue[q](u), t === 1 ? e.errorToConsole(l) : e[Xr](l));
                }
              }
            }
            function d(t) {
              return qu(Ku(t, Sd, e).cfg, function (e) {
                var t = e.cfg;
                ((i = t[zi]),
                  (a = t.loggingLevelTelemetry),
                  (o = t.maxMessageLimit),
                  (s = t.enableDebug));
              });
            }
            function f() {
              return n >= o;
            }
            function p(e, n) {
              var r = ad(t || {});
              r && r.diagLog && r[Ji](e, n);
            }
          });
        }
        return ((e.__ieDyn = 1), e);
      })()));
  }))();
}
function Dd() {}
function Od(e) {
  if (e) {
    qd.lastIndex = 0;
    var t = qd.exec(e);
    if (t && t.length >= 7 && t[1] && t[6]) {
      var n = +!!t[3],
        r = null;
      return (
        n === 1 && (r = { tenantId: t[4], systemId: t[5] }),
        { type: n, key: t[2], multiTenant: r, value: t[6] }
      );
    }
  }
  return null;
}
function kd(e) {
  var t = [];
  if (e) {
    var n = [];
    j(Ar(e, `,`), function (e) {
      var r = Od(e);
      if (r && U(n, r.key) === -1 && (t[q](r), n[q](r.key), t.length >= Id))
        return -1;
    });
  }
  return t;
}
function Ad(e, t) {
  for (var n = 0; n < e[K]; n++) if (e[n].key === t) return n;
  return -1;
}
function jd(e, t) {
  var n = [],
    r = [];
  return (
    j(e, function (e) {
      e.value == null ? r[q](e.key) : n[q](e.key);
    }),
    t &&
      j(t.keys, function (e) {
        U(n, e) === -1 && U(r, e) === -1 && n[q](e);
      }),
    n
  );
}
function Md(e, t) {
  var n,
    r = !0;
  return (
    e &&
      e.length > 0 &&
      j(e, function (e) {
        e.value == null ? ((n ||= []), n[q](e.key)) : (r = !1);
      }),
    r &&
      t &&
      ((r = t.isEmpty),
      !r &&
        n &&
        n.length > 0 &&
        ((r = !0),
        j(t.keys, function (e) {
          if (U(n, e) === -1) return ((r = !1), -1);
        }))),
    r
  );
}
function Nd(e) {
  return !!(e && B(e.keys) && z(e.get) && z(e.set) && z(e.del) && z(e.hdrs));
}
function Pd(e, t) {
  var n = at(kd, [], [e || ``]);
  function r(e) {
    var r,
      i = n.v,
      a = Ad(i, e);
    if (a !== -1) {
      var o = i[a][Di];
      o != null && (r = o);
    } else t && (r = t.get(e));
    return r;
  }
  function i(e) {
    if (e) {
      var t = n.v,
        r = Ad(t, e.key);
      return (r !== -1 && t[ti](r, 1), t.unshift(e), (n = I(t)), 0);
    }
    return -1;
  }
  function a(e, t) {
    var n;
    return (e && R(e) && !f(t) && R(t) && (n = Od(e + `=` + t)), i(n));
  }
  function o(e) {
    i({ type: 2, key: e });
  }
  function s(e, i, a) {
    var o = [],
      s = ``,
      c = 0,
      l = 0;
    return (
      (i ||= Id),
      (a ||= Ld),
      j(jd(n.v, t), function (t) {
        var n = r(t);
        if (!f(n) && R(n)) {
          c++;
          var u = t + `=` + n,
            d = u[K];
          if (l + 1 + d >= a) {
            if ((o[q](s), e && o.length <= e)) return -1;
            ((s = ``), (l = 0));
          }
          if ((s.length > 0 && ((s += `,`), l++), (s += u), (l += d), c >= i))
            return -1;
        }
      }),
      s && o[q](s),
      o
    );
  }
  var c = {
    keys: [],
    isEmpty: !1,
    get: r,
    set: a,
    del: o,
    hdrs: s,
    child: function () {
      return Pd(null, c);
    },
  };
  function l() {
    var e = c.hdrs(1);
    return e.length > 0 ? e[0] : ``;
  }
  return (
    P(c, {
      keys: {
        g: function () {
          return jd(n.v, t);
        },
      },
      isEmpty: {
        g: function () {
          return Md(n.v, t);
        },
      },
      toString: { v: l, e: !1 },
      _p: { v: t, e: !1 },
    }),
    kc(c, l),
    c
  );
}
function Fd() {
  var e = `tracestate`,
    t = null,
    n = Sl(e);
  if ((n.length > 0 && (t = Pd(n[Bi](`,`))), !t)) {
    var r = wl(e);
    r.length > 0 && (t = Pd(r[Bi](`,`)));
  }
  return t;
}
var Id, Ld, Rd, zd, Bd, Vd, Hd, Ud, Wd, Gd, Kd, qd;
function Jd() {
  return (Jd = e(() => {
    (G(),
      J(),
      Y(),
      ql(),
      il(),
      (Id = 32),
      (Ld = 512),
      (Rd = `[a-z]`),
      (zd = `[a-z\\d]`),
      (Bd = `[a-z\\d_\\-*\\/]`),
      (Vd = `(` + Rd + Bd + `{0,255})`),
      (Hd = `(` + zd + Bd + `{0,240})`),
      (Ud = `(` + Rd + Bd + `{0,13})`),
      (Wd = `(` + Hd + `@` + Ud + `)`),
      (Gd = `!-+\\--<>-~`),
      (Kd = `[ ` + Gd + `]{0,255}[` + Gd + `]`),
      (qd = RegExp(`^\\s*((?:` + Vd + `|` + Wd + `)=(` + Kd + `))\\s*$`)));
  }))();
}
function Yd() {
  for (
    var e = [
        `0`,
        `1`,
        `2`,
        `3`,
        `4`,
        `5`,
        `6`,
        `7`,
        `8`,
        `9`,
        `a`,
        `b`,
        `c`,
        `d`,
        `e`,
        `f`,
      ],
      t = ``,
      n,
      r = 0;
    r < 4;
    r++
  )
    ((n = Zl()),
      (t +=
        e[n & 15] +
        e[(n >> 4) & 15] +
        e[(n >> 8) & 15] +
        e[(n >> 12) & 15] +
        e[(n >> 16) & 15] +
        e[(n >> 20) & 15] +
        e[(n >> 24) & 15] +
        e[(n >> 28) & 15]));
  var i = e[(8 + (Zl() & 3)) | 0];
  return (
    Wn(t, 0, 8) +
    Wn(t, 9, 4) +
    `4` +
    Wn(t, 13, 3) +
    i +
    Wn(t, 16, 3) +
    Wn(t, 19, 12)
  );
}
function Xd() {
  return (Xd = e(() => {
    (G(), Y(), su());
  }))();
}
function Zd(e, t, n) {
  return e && e.length === t && e !== n ? !!e.match(/^[\da-f]*$/i) : !1;
}
function Qd(e, t, n) {
  return Zd(e, t) ? e : n;
}
function $d(e) {
  (isNaN(e) || e < 0 || e > 255) && (e = 1);
  for (var t = e[Ma](16); t[K] < 2;) t = `0` + t;
  return t;
}
function ef(e, t, n, r) {
  return {
    version: Zd(r, 2, uf) ? r : lf,
    traceId: nf(e) ? e : Yd(),
    spanId: rf(t) ? t : _e(Yd(), 16),
    traceFlags: !f(n) && n >= 0 && n <= 255 ? n : 1,
  };
}
function tf(e, t) {
  if (!e || (B(e) && (e = e[0] || ``), !e || !R(e) || e.length > 8192))
    return null;
  if (Pr(e, `,`) !== -1) {
    var n = e[$i](`,`);
    e = n[t > 0 && n.length > t ? t : 0];
  }
  cf.lastIndex = 0;
  var r = cf.exec(W(e));
  return !r ||
    r[1] === uf ||
    r[2] === `00000000000000000000000000000000` ||
    r[3] === `0000000000000000`
    ? null
    : {
        version: (r[1] || ``)[Yr](),
        traceId: (r[2] || ``)[Yr](),
        spanId: (r[3] || ``)[Yr](),
        traceFlags: parseInt(r[4], 16),
      };
}
function nf(e) {
  return Zd(e, 32, df);
}
function rf(e) {
  return Zd(e, 16, ff);
}
function af(e) {
  if (e) {
    var t = $d(e[di]);
    Zd(t, 2) || (t = `01`);
    var n = e.version || lf;
    return (
      n !== `00` && n !== `ff` && (n = lf),
      `${n.toLowerCase()}-${Qd(e.traceId, 32, df).toLowerCase()}-${Qd(e.spanId, 16, ff).toLowerCase()}-${t.toLowerCase()}`
    );
  }
  return ``;
}
function of(e) {
  var t = `traceparent`,
    n = tf(xl(t), e);
  return ((n ||= tf(Cl(t), e)), n);
}
function sf(e) {
  var t = e.getElementsByTagName(`script`),
    n = [];
  return (
    j(t, function (e) {
      var t = e[Va](`src`);
      if (t) {
        var r = e[Va](`crossorigin`),
          i = e.hasAttribute(`async`) === !0,
          a = e.hasAttribute(`defer`) === !0,
          o = e[Va](`referrerpolicy`),
          s = { url: t };
        (r && (s.crossOrigin = r),
          i && (s.async = i),
          a && (s.defer = a),
          o && (s.referrerPolicy = o),
          n[q](s));
      }
    }),
    n
  );
}
var cf, lf, uf, df, ff;
function pf() {
  return (pf = e(() => {
    (G(),
      J(),
      Y(),
      Xd(),
      ql(),
      (cf =
        /^([\da-f]{2})-([\da-f]{32})-([\da-f]{16})-([\da-f]{2})(-[^\s]{1,64})?$/i),
      (lf = `00`),
      (uf = `ff`),
      (df = `00000000000000000000000000000000`),
      (ff = `0000000000000000`));
  }))();
}
function mf(e, t) {
  if (e && e.unload) return e[ki](t);
}
function hf(e, t, n) {
  var r;
  return (
    n ||
      (r = xs(function (e) {
        n = e;
      })),
    e && fr(e) > 0
      ? as(mf(e[0], t), function () {
          hf(Ye(e, 1), t, n);
        })
      : n(),
    r
  );
}
function gf() {
  return (gf = e(() => {
    (Vs(), G(), J());
  }))();
}
function _f() {
  !Wf &&
    (Wf = Ee(function () {
      return tr();
    }));
}
function vf(e, t) {
  var n = wf[Bf] || Kf[Bf];
  return (n || ((n = wf[Bf] = wf(e, t)), (Kf[Bf] = n)), n);
}
function yf(e) {
  return !e || e.isEnabled();
}
function bf(e, t) {
  return t && e && B(e.ignoreCookies) ? U(e.ignoreCookies, t) !== -1 : !1;
}
function xf(e, t) {
  return t && e && B(e.blockedCookies) && U(e.blockedCookies, t) !== -1
    ? !0
    : bf(e, t);
}
function Sf(e, t) {
  var n = t[Si];
  if (f(n)) {
    var r = void 0;
    (u(e[Rf]) || (r = !e[Rf]), u(e[zf]) || (r = !e[zf]), (n = r));
  }
  return n;
}
function Cf(e, t) {
  var n;
  if (e) n = e.getCookieMgr();
  else if (t) {
    var r = t.cookieCfg;
    n = r && r[Bf] ? r[Bf] : wf(t);
  }
  return ((n ||= vf(t, (e || {})[ni])), n);
}
function wf(e, t) {
  var n,
    r,
    i,
    a,
    o,
    s,
    c,
    l,
    d = [];
  function p(e) {
    var t = {},
      n = ((t[oc] = e || `/`), (t[Lf] = `Thu, 01 Jan 1970 00:00:01 GMT`), t);
    return (ml() || (n[`max-age`] = `0`), Of(``, n));
  }
  function m(e, t, n, a) {
    var o = {},
      s = W(e || ``),
      c = Pr(s, `;`);
    if (
      (c !== -1 && ((s = W(_e(e, c))), (o = Ef(Un(e, c + 1)))),
      Sc(o, ac, n || i, v, u),
      !f(t))
    ) {
      var l = ml();
      if (u(o[Lf])) {
        var d = be() + t * 1e3;
        if (d > 0) {
          var p = new Date();
          (p.setTime(d),
            Sc(o, Lf, Df(p, l ? Pf : Ff) || Df(p, l ? Pf : Ff) || ``, v));
        }
      }
      l || Sc(o, `max-age`, `` + t, null, u);
    }
    var m = sl();
    return (
      m &&
        m.protocol === `https:` &&
        (Sc(o, `secure`, null, null, u),
        Hf === null && (Hf = !jf(ol())),
        Hf && Sc(o, `SameSite`, `None`, null, u)),
      Sc(o, oc, a || r, null, u),
      Of(s, o)
    );
  }
  function h(e) {
    if (d) for (var t = d[K] - 1; t >= 0; t--) d[t].n === e && d[ti](t, 1);
  }
  function g() {
    Tf(t) &&
      d &&
      (j(d, function (e) {
        xf(n, e.n) || (e.o === 0 ? c(e.n, e.v) : e.o === 1 && l(e.n, e.v));
      }),
      (d = []));
  }
  ((e = Ku(e || Kf, null, t).cfg),
    (a = qu(
      e,
      function (t) {
        (t[Qr](t.cfg, qf),
          (n = t.ref(t.cfg, `cookieCfg`)),
          (r = n.path || `/`),
          (i = n[ac]),
          n.disableCookieDefer ? (d = null) : d === null && (d = []));
        var a = o;
        ((o = Sf(e, n) !== !1),
          (s = n.getCookie || kf),
          (c = n.setCookie || Af),
          (l = n.delCookie || Af),
          !a && o && d && g());
      },
      t,
    )));
  var _ = {
    isEnabled: function () {
      var r = Sf(e, n) !== !1 && o && Tf(t),
        i = Kf[Bf];
      return (r && i && _ !== i && (r = yf(i)), r);
    },
    setEnabled: function (t) {
      ((n[Si] = t), u(e[zf]) || (e[zf] = !t));
    },
    set: function (e, t, r, i, a) {
      var o = !1;
      if (!xf(n, e)) {
        var s = m(t, r, i, a);
        yf(_)
          ? (c(e, s), (o = !0))
          : d && (h(e), d[q]({ n: e, o: 0, v: s }), (o = !0));
      }
      return o;
    },
    get: function (e) {
      var t = ``;
      if (!bf(n, e)) {
        if (yf(_)) t = s(e);
        else if (d)
          for (var r = d[K] - 1; r >= 0; r--) {
            var i = d[r];
            if (i.n === e) {
              if (i.o === 0) {
                var a = i.v,
                  o = Pr(a, `;`);
                t = W(o === -1 ? a : _e(a, o));
              }
              break;
            }
          }
      }
      return t;
    },
    del: function (e, t) {
      var n = !1;
      return (
        yf(_)
          ? (n = _.purge(e, t))
          : d && (h(e), d[q]({ n: e, o: 1, v: p(t) }), (n = !0)),
        n
      );
    },
    purge: function (e, n) {
      var r = !1;
      return (Tf(t) && (l(e, p(n)), (r = !0)), r);
    },
    unload: function (e) {
      (a && a.rm(), (a = null), (d = null));
    },
  };
  return ((_[Bf] = _), _);
}
function Tf(e) {
  if (Vf === null) {
    ((Vf = !1), !Wf && _f());
    try {
      Vf = (Wf.v || {})[If] !== void 0;
    } catch (t) {
      Z(e, 2, 68, `Cannot access document.cookie - ` + X(t), {
        exception: S(t),
      });
    }
  }
  return Vf;
}
function Ef(e) {
  var t = {};
  return (
    e &&
      e.length &&
      j(W(e)[$i](`;`), function (e) {
        if (((e = W(e || ``)), e)) {
          var n = Pr(e, `=`);
          n === -1 ? (t[e] = null) : (t[W(_e(e, n))] = W(Un(e, n + 1)));
        }
      }),
    t
  );
}
function Df(e, t) {
  return z(e[t]) ? e[t]() : null;
}
function Of(e, t) {
  var n = e || ``;
  return (
    A(t, function (e, t) {
      n += `; ` + e + (f(t) ? `` : `=` + t);
    }),
    n
  );
}
function kf(e) {
  var t = ``;
  if ((!Wf && _f(), Wf.v)) {
    var n = Wf.v[If] || ``;
    (Uf !== n && ((Gf = Ef(n)), (Uf = n)), (t = W(Gf[e] || ``)));
  }
  return t;
}
function Af(e, t) {
  (!Wf && _f(), Wf.v && (Wf.v[If] = e + `=` + t));
}
function jf(e) {
  return R(e)
    ? !!(
        bc(e, `CPU iPhone OS 12`) ||
        bc(e, `iPad; CPU OS 12`) ||
        (bc(e, `Macintosh; Intel Mac OS X 10_14`) &&
          bc(e, `Version/`) &&
          bc(e, `Safari`)) ||
        (bc(e, `Macintosh; Intel Mac OS X 10_14`) &&
          Fr(e, `AppleWebKit/605.1.15 (KHTML, like Gecko)`)) ||
        bc(e, `Chrome/5`) ||
        bc(e, `Chrome/6`) ||
        (bc(e, `UnrealEngine`) && !bc(e, `Chrome`)) ||
        bc(e, `UCBrowser/12`) ||
        bc(e, `UCBrowser/11`)
      )
    : !1;
}
var Mf, Nf, Pf, Ff, If, Lf, Rf, zf, Bf, Vf, Hf, Uf, Wf, Gf, Kf, qf;
function Jf() {
  return (Jf = e(() => {
    (G(),
      J(),
      _c(),
      Ju(),
      Y(),
      Ed(),
      ql(),
      il(),
      (Pf = `toGMTString`),
      (Ff = `toUTCString`),
      (If = `cookie`),
      (Lf = `expires`),
      (Rf = `isCookieUseDisabled`),
      (zf = `disableCookiesUsage`),
      (Bf = `_ckMgr`),
      (Vf = null),
      (Hf = null),
      (Uf = null),
      (Gf = {}),
      (Kf = {}),
      (qf =
        ((Mf = {
          cookieCfg: fc(
            ((Nf = {}),
            (Nf[ac] = { fb: `cookieDomain`, dfVal: vc }),
            (Nf.path = { fb: `cookiePath`, dfVal: vc }),
            (Nf.enabled = void 0),
            (Nf.ignoreCookies = void 0),
            (Nf.blockedCookies = void 0),
            (Nf.disableCookieDefer = !1),
            Nf),
          ),
          cookieDomain: void 0,
          cookiePath: void 0,
        }),
        (Mf[zf] = void 0),
        Mf)));
  }))();
}
function Yf(e) {
  return {
    eventsSent: e[Xs],
    eventsDiscarded: e[Zs],
    eventsRetry: e[$s],
    eventsSendRequest: e[Qs],
    perfEvent: e[ec],
    offlineEventsStored: e[tc],
    offlineBatchSent: e[nc],
    offlineBatchDrop: e[rc],
    unload: e[ki],
  };
}
function Xf(e) {
  e.h = null;
  var t = e.cb;
  ((e.cb = []),
    j(t, function (e) {
      a(e.fn, [e.arg]);
    }));
}
function Zf(e, t, n, r) {
  j(e, function (e) {
    e &&
      e[t] &&
      (n
        ? (n.cb[q]({ fn: r, arg: e }), (n.h = n.h || Nt(Xf, 0, n)))
        : a(r, [e]));
  });
}
var Qf, $f;
function ep() {
  return (ep = e(() => {
    (is(),
      Vs(),
      G(),
      J(),
      Ju(),
      Y(),
      (Qf = { perfEvtsSendAll: !1 }),
      ($f = (function () {
        function e(t) {
          this.listeners = [];
          var n,
            r,
            i,
            a,
            o = [],
            s = { h: null, cb: [] };
          ((r = Ku(t, Qf)[$r](function (e) {
            n = !!e.cfg.perfEvtsSendAll;
          })),
            Mo(e, this, function (e) {
              (N(e, `listeners`, {
                g: function () {
                  return o;
                },
              }),
                (e[si] = function (e) {
                  o[q](e);
                }),
                (e[oi] = function (e) {
                  for (var t = U(o, e); t > -1;) (o[ti](t, 1), (t = U(o, e)));
                }),
                (e[Xs] = function (e) {
                  Zf(o, Xs, s, function (t) {
                    t[Xs](e);
                  });
                }),
                (e[Zs] = function (e, t, n) {
                  Zf(o, Zs, s, function (r) {
                    r[Zs](e, t, n);
                  });
                }),
                (e[Qs] = function (e, t) {
                  Zf(o, Qs, t ? s : null, function (n) {
                    n[Qs](e, t);
                  });
                }),
                (e[ec] = function (e) {
                  e &&
                    (n || !e.isChildEvt()) &&
                    Zf(o, ec, null, function (t) {
                      e.isAsync
                        ? Nt(function () {
                            return t[ec](e);
                          }, 0)
                        : t[ec](e);
                    });
                }),
                (e[$s] = function (e, t) {
                  Zf(o, $s, s, function (n) {
                    n[$s](e, t);
                  });
                }),
                (e.hasListener = function (t) {
                  var n = e[t];
                  return (
                    this !== e ||
                    (n !== i[t] && n !== a[t]) ||
                    hr(o, function (e) {
                      return !!(e && e[t]);
                    })
                  );
                }),
                (e[tc] = function (e) {
                  e &&
                    e.length &&
                    Zf(o, tc, s, function (t) {
                      t[tc](e);
                    });
                }),
                (e[nc] = function (e) {
                  e &&
                    e.data &&
                    Zf(o, nc, s, function (t) {
                      t[nc](e);
                    });
                }),
                (e[rc] = function (e, t) {
                  if (e > 0) {
                    var n = t || 0;
                    Zf(o, rc, s, function (t) {
                      t[rc](e, n);
                    });
                  }
                }),
                (e[ki] = function (e) {
                  var t = function () {
                      (r && r.rm(),
                        (r = null),
                        (o = []),
                        s.h && s.h.cancel(),
                        (s.h = null),
                        (s.cb = []));
                    },
                    n;
                  if (
                    (Zf(o, `unload`, null, function (t) {
                      var r = t[ki](e);
                      r && ((n ||= []), n[q](r));
                    }),
                    n)
                  )
                    return xs(function (e) {
                      return as(Bs(n), function () {
                        (t(), e());
                      });
                    });
                  t();
                }),
                (i = Yf(e)));
            }),
            (a = Yf(e.prototype)));
        }
        return ((e.__ieDyn = 1), e);
      })()));
  }))();
}
function tp(e, t, n, r, i) {
  if (e) {
    var a = e;
    if ((a.getPerfMgr && (a = a[ic]()), a)) {
      var o = void 0,
        s = a[ha](lp);
      try {
        if (((o = a.create(t(), r, i)), o)) {
          if (s && o.setCtx && (o[ga](sp[ip], s), s.getCtx && s.setCtx)) {
            var c = s[ha](sp[ap]);
            (c || ((c = []), s[ga](sp[ap], c)), c[q](o));
          }
          return (a[ga](lp, o), n(o));
        }
      } catch (e) {
        o && o.setCtx && o[ga](`exception`, e);
      } finally {
        (o && a.fire(o), a[ga](lp, s));
      }
    }
  }
  return n();
}
function np() {
  return op;
}
var rp, ip, ap, op, sp, cp, lp;
function up() {
  return (up = e(() => {
    (is(),
      G(),
      J(),
      Y(),
      (rp = `ctx`),
      (ip = `ParentContextKey`),
      (ap = `ChildrenContextKey`),
      (op = null),
      (sp = (function () {
        function e(t, n, r) {
          var i = this;
          if (
            ((i.start = be()),
            (i[_i] = t),
            (i.isAsync = r),
            (i[pa] = function () {
              return !1;
            }),
            z(n))
          ) {
            var a;
            N(i, `payload`, {
              g: function () {
                return (!a && z(n) && ((a = n()), (n = null)), a);
              },
            });
          }
          ((i[ha] = function (t) {
            return t
              ? t === e[ip] || t === e[ap]
                ? i[t]
                : (i[rp] || {})[t]
              : null;
          }),
            (i[ga] = function (t, n) {
              if (t) {
                if (t === e[ip])
                  (i[t] ||
                    (i[pa] = function () {
                      return !0;
                    }),
                    (i[t] = n));
                else if (t === e[ap]) i[t] = n;
                else {
                  var r = (i[rp] = i[rp] || {});
                  r[t] = n;
                }
              }
            }),
            (i.complete = function () {
              var t = 0,
                n = i[ha](e[ap]);
              if (B(n))
                for (var r = 0; r < n[K]; r++) {
                  var a = n[r];
                  a && (t += a[yi]);
                }
              ((i[yi] = be() - i.start),
                (i.exTime = i[yi] - t),
                (i.complete = Dd));
            }));
        }
        return (
          (e.ParentContextKey = `parent`),
          (e.ChildrenContextKey = `childEvts`),
          e
        );
      })()),
      (cp = (function () {
        function e(t) {
          ((this.ctx = {}),
            Mo(e, this, function (e) {
              ((e.create = function (e, t, n) {
                return new sp(e, t, n);
              }),
                (e.fire = function (e) {
                  e && (e.complete(), t && z(t.perfEvent) && t[ec](e));
                }),
                (e[ga] = function (t, n) {
                  if (t) {
                    var r = (e[rp] = e[rp] || {});
                    r[t] = n;
                  }
                }),
                (e[ha] = function (t) {
                  return (e[rp] || {})[t];
                }));
            }));
        }
        return ((e.__ieDyn = 1), e);
      })()),
      (lp = `CoreUtils.doPerf`));
  }))();
}
function dp() {
  return ((hp ||= I(We(`otTraceState`))), hp);
}
function fp(e) {
  hp ||= dp();
  var t = {
    set: function (t, n) {
      var r = Pd(``, e);
      return (r.set(t, n), fp(r));
    },
    unset: function (t) {
      var n = Pd(``, e);
      return (n.del(t), fp(n));
    },
    get: function (t) {
      return e.get(t);
    },
    serialize: function () {
      var t = e.hdrs(1);
      return t.length > 0 ? t[0] : ``;
    },
  };
  return (
    N(t, hp.v, {
      g: function () {
        return e;
      },
    }),
    t
  );
}
function pp(e) {
  return (
    (hp ||= dp()),
    e && e[hp.v]
      ? !0
      : e && z(e.serialize) && z(e.unset) && z(e.get) && z(e.set)
  );
}
function mp(e) {
  var t = null;
  if (pp(e)) {
    var n = void 0;
    (hp && (n = e[hp.v]), (t = n ? Pd(``, n) : Pd(e.serialize())));
  } else t = Nd(e) ? e : Pd(R(e) ? e : ``);
  return fp(t);
}
var hp;
function gp() {
  return (gp = e(() => {
    (G(), J(), Y(), Jd());
  }))();
}
function _p(e) {
  var t = nf(e.traceId) ? e[li] : df,
    n = rf(e.spanId) ? e[ui] : ff,
    r = e.isRemote,
    i = f(e.traceFlags) ? 1 : e[di],
    a = null;
  return P(
    { traceId: t, spanId: n, traceFlags: i },
    {
      traceId: {
        g: function () {
          return t;
        },
        s: function (e) {
          return (t = nf(e) ? e : df);
        },
      },
      spanId: {
        g: function () {
          return n;
        },
        s: function (e) {
          return (n = rf(e) ? e : ff);
        },
      },
      isRemote: {
        g: function () {
          return r;
        },
      },
      traceFlags: {
        g: function () {
          return i;
        },
        s: function (e) {
          return (i = e);
        },
      },
      traceState: {
        g: function () {
          return ((a ||= mp(e[Ca])), a);
        },
        s: function (e) {
          a = e;
        },
      },
    },
  );
}
function vp() {
  return (vp = e(() => {
    (G(), J(), pf(), gp());
  }))();
}
function yp(e) {
  return wp.get(e, `state`, {}, !0);
}
function bp(e, t) {
  for (var n = [], r = null, i = e[Zi](), a; i;) {
    var o = i[hi]();
    if (o) {
      (r && r.setNextPlugin && o.processTelemetry && r[Qi](o), (a = yp(o)));
      var s = !!a[fi];
      (o.isInitialized && (s = o[fi]()), s || n[q](o), (r = o), (i = i[Zi]()));
    }
  }
  j(n, function (n) {
    var r = e[Us]();
    (n[ii](e.getCfg(), r, t, e[Zi]()),
      (a = yp(n)),
      !n.core && !a.core && (a[Us] = r),
      (a[fi] = !0),
      delete a[Hi]);
  });
}
function xp(e) {
  return e.sort(function (e, t) {
    var n = 0;
    if (t) {
      var r = t[Js];
      e.processTelemetry ? (n = r ? e[Ys] - t[Ys] : 1) : r && (n = -1);
    } else n = e ? 1 : -1;
    return n;
  });
}
function Sp(e) {
  return (
    e &&
    z(e.getName) &&
    z(e.getTraceId) &&
    z(e.getSpanId) &&
    z(e.getTraceFlags) &&
    z(e.setName) &&
    z(e.setTraceId) &&
    z(e.setSpanId) &&
    z(e.setTraceFlags)
  );
}
function Cp(e) {
  var t,
    n = null,
    r = null,
    i = e && nf(e.traceId) ? e[li] : Yd(),
    a = e && rf(e.spanId) ? e[ui] : ``,
    o = e ? e[di] : void 0,
    s = e ? e.isRemote : !1,
    c = ``,
    l = null;
  if ((e && (Sp(e) ? ((n = e), (c = n.getName())) : (r = e)), !c)) {
    c = `_unknown_`;
    var u = sl();
    u && u.pathname && (c = u[Sa] + (u.hash || ``));
  }
  function d() {
    return c;
  }
  function f(e) {
    return function (t) {
      (e && n && n.setName(t), (c = t));
    };
  }
  function p() {
    return i;
  }
  function m(e) {
    return function (t) {
      (e && n && n.setTraceId(t), nf(t) && (i = t));
    };
  }
  function h() {
    return a;
  }
  function g(e) {
    return function (t) {
      (e && n && n.setSpanId(t), rf(t) && (a = t));
    };
  }
  function _() {
    return o;
  }
  function v(e) {
    return function (t) {
      (e && n && n.setTraceFlags(t), (o = t));
    };
  }
  function y() {
    return (
      l ||
        (n ||
          (r &&
            (l = pp(r.traceState)
              ? Pd(r.traceState.serialize() || ``, n ? n[Ca] : void 0)
              : Pd(``, r.traceState || (n ? n.traceState : void 0)))),
        (l ||= Pd(``, n ? n[Ca] : void 0))),
      l
    );
  }
  var b = null,
    x = Ac(
      ((t = {
        getName: d,
        setName: f(!0),
        getTraceId: p,
        setTraceId: m(!0),
        getSpanId: h,
        setSpanId: g(!0),
        getTraceFlags: _,
      }),
      (t[xa] = v(!0)),
      (t.traceId = i),
      (t.spanId = a),
      (t.traceFlags = o),
      (t.traceState = l),
      (t.isRemote = s),
      (t.pageName = c),
      (t.getOTelSpanContext = function () {
        return ((b ||= _p(x)), b);
      }),
      t),
      `DistributedTraceContext`,
    );
  return P(x, {
    pageName: { g: d, s: f(!1) },
    traceId: { g: p, s: m(!1) },
    spanId: { g: h, s: g(!1) },
    traceFlags: { g: _, s: v(!1) },
    isRemote: { v: s, w: !1 },
    traceState: { g: y },
    parentCtx: {
      g: function () {
        return n;
      },
    },
    _parent: {
      g: function () {
        var e;
        return (
          n ? (e = { t: `traceCtx`, v: n }) : r && (e = { t: `initCtx`, v: r }),
          e
        );
      },
    },
  });
}
var wp;
function Tp() {
  return (Tp = e(() => {
    (G(),
      J(),
      Y(),
      vp(),
      gp(),
      Jd(),
      Xd(),
      hu(),
      ql(),
      il(),
      pf(),
      (wp = du(`plugin`)));
  }))();
}
function Ep(e, t, n) {
  for (; e;) {
    if (e.getPlugin() === n) return e;
    e = e[Zi]();
  }
  return jp([n], t.config || {}, t);
}
function Dp(e, t, n, r) {
  var i = null,
    a = [];
  ((t ||= Ku({}, null, n[ni])), r !== null && (i = r ? Ep(e, n, r) : e));
  var o = {
    _next: c,
    ctx: {
      core: function () {
        return n;
      },
      diagLog: function () {
        return pd(n, t.cfg);
      },
      getCfg: function () {
        return t.cfg;
      },
      getExtCfg: p,
      getConfig: m,
      hasNext: function () {
        return !!i;
      },
      getNext: function () {
        return i;
      },
      setNext: function (e) {
        i = e;
      },
      iterate: h,
      onComplete: s,
    },
  };
  function s(e, t) {
    var n = [...arguments].slice(2);
    e && a[q]({ func: e, self: u(t) ? o.ctx : t, args: n });
  }
  function c() {
    var e = i;
    if (((i = e ? e[Zi]() : null), !e)) {
      var t = a;
      t &&
        t.length > 0 &&
        (j(t, function (e) {
          try {
            e.func[_a](e.self, e.args);
          } catch (e) {
            Z(n[ni], 2, 73, `Unexpected Exception during onComplete - ` + S(e));
          }
        }),
        (a = []));
    }
    return e;
  }
  function l(e, n) {
    var r = null,
      i = d(t.cfg, `extensionConfig`, n);
    return (i && (r = d(i, e, n)), r);
  }
  function d(e, n, r) {
    var i = null;
    return (
      e &&
        n &&
        ((i = e[n]), !i && r && (i = {}), (e[n] = i), (i = t.ref(e, n))),
      i
    );
  }
  function p(e, n, r) {
    var i = r ? d(t.cfg, e, !0) : l(e, !0);
    return (
      n &&
        A(n, function (e, n) {
          if (f(i[e])) {
            var r = t.cfg[e];
            (r || !f(r)) && (i[e] = r);
          }
          yu(t, i, e, n);
        }),
      t[Qr](i, n)
    );
  }
  function m(e, n, r) {
    r === void 0 && (r = !1);
    var i,
      a = l(e, !1),
      o = t.cfg;
    return (
      a && (a[n] || !f(a[n])) ? (i = a[n]) : (o[n] || !f(o[n])) && (i = o[n]),
      i || !f(i) ? i : r
    );
  }
  function h(e) {
    for (var t; (t = o._next());) {
      var n = t[hi]();
      n && e(n);
    }
  }
  return o;
}
function Op(e, t, n, r) {
  var i = Ku(t),
    a = Dp(e, i, n, r),
    o = a.ctx;
  return (
    (o[bi] = function (e) {
      var t = a._next();
      return (t && t[Js](e, o), !t);
    }),
    (o[Vi] = function (e, t) {
      return (
        e === void 0 && (e = null),
        B(e) && (e = jp(e, i.cfg, n, t)),
        Op(e || o.getNext(), i.cfg, n, t)
      );
    }),
    o
  );
}
function kp(e, t, n) {
  var r = Ku(t[da]),
    i = Dp(e, r, t, n),
    a = i.ctx;
  return (
    (a[bi] = function (e) {
      var t = i._next();
      return (t && t.unload(a, e), !t);
    }),
    (a[Vi] = function (e, n) {
      return (
        e === void 0 && (e = null),
        B(e) && (e = jp(e, r.cfg, t, n)),
        kp(e || a.getNext(), t, n)
      );
    }),
    a
  );
}
function Ap(e, t, n) {
  var r = Ku(t[da]),
    i = Dp(e, r, t, n).ctx;
  return (
    (i[bi] = function (e) {
      return i.iterate(function (t) {
        z(t.update) && t[Xi](i, e);
      });
    }),
    (i[Vi] = function (e, n) {
      return (
        e === void 0 && (e = null),
        B(e) && (e = jp(e, r.cfg, t, n)),
        Ap(e || i.getNext(), t, n)
      );
    }),
    i
  );
}
function jp(e, t, n, r) {
  var i = null,
    a = !r;
  if (B(e) && e.length > 0) {
    var o = null;
    j(e, function (e) {
      if ((!a && r === e && (a = !0), a && e && z(e.processTelemetry))) {
        var s = Mp(e, t, n);
        ((i ||= s), o && o._setNext(s), (o = s));
      }
    });
  }
  return r && !i ? jp([r], t, n) : i;
}
function Mp(e, t, n) {
  var r,
    i = null,
    a = z(e[Js]),
    o = z(e[Qi]),
    s = e ? e[ai] + `-` + e[Ys] + `-` + Ip++ : `Unknown-0-` + Ip++,
    c =
      ((r = {
        getPlugin: function () {
          return e;
        },
        getNext: function () {
          return i;
        },
      }),
      (r[Js] = d),
      (r.unload = f),
      (r.update = p),
      (r._id = s),
      (r._setNext = function (e) {
        i = e;
      }),
      r);
  function l() {
    var r;
    return (e && z(e[Fp]) && (r = e[Fp]()), (r ||= Op(c, t, n)), r);
  }
  function u(t, n, r, a, o) {
    var c = !1,
      l = e ? e[ai] : Np,
      u = t[Pp];
    return (
      (u ||= t[Pp] = {}),
      t.setNext(i),
      e &&
        tp(
          t[Us](),
          function () {
            return l + `:` + r;
          },
          function () {
            u[s] = !0;
            try {
              var e = i ? i._id : ``;
              (e && (u[e] = !1), (c = n(t)));
            } catch (e) {
              var a = !i || u[i._id];
              (a && (c = !0),
                (i && a) ||
                  Z(
                    t[Ji](),
                    1,
                    73,
                    `Plugin [` +
                      l +
                      `] failed during ` +
                      r +
                      ` - ` +
                      S(e) +
                      `, run flags: ` +
                      S(u),
                  ));
            }
          },
          a,
          o,
        ),
      c
    );
  }
  function d(t, n) {
    n ||= l();
    function r(n) {
      if (!e || !a) return !1;
      var r = yp(e);
      return r.teardown || r.disabled ? !1 : (o && e[Qi](i), e[Js](t, n), !0);
    }
    u(
      n,
      r,
      `processTelemetry`,
      function () {
        return { item: t };
      },
      !t.sync,
    ) || n[bi](t);
  }
  function f(t, n) {
    function r() {
      var r = !1;
      if (e) {
        var i = yp(e),
          a = e.core || i.core;
        !e ||
          (a && a !== t.core()) ||
          i.teardown ||
          ((i[Us] = null),
          (i[Hi] = !0),
          (i[fi] = !1),
          e.teardown && e.teardown(t, n) === !0 && (r = !0));
      }
      return r;
    }
    u(t, r, `unload`, Dd, n.isAsync) || t[bi](n);
  }
  function p(t, n) {
    function r() {
      var r = !1;
      if (e) {
        var i = yp(e),
          a = e.core || i.core;
        e &&
          (!a || a === t.core()) &&
          !i.teardown &&
          e.update &&
          e.update(t, n) === !0 &&
          (r = !0);
      }
      return r;
    }
    u(t, r, `update`, Dd, !1) || t[bi](n);
  }
  return Pn(c);
}
var Np, Pp, Fp, Ip;
function Lp() {
  return (Lp = e(() => {
    (G(),
      J(),
      bu(),
      Ju(),
      Y(),
      Ed(),
      up(),
      Tp(),
      (Np = `TelemetryPluginChain`),
      (Pp = `_hasRun`),
      (Fp = `_getTelCtx`),
      (Ip = 0));
  }))();
}
function Rp() {
  var e = [];
  function t(t) {
    t && e[q](t);
  }
  function n(t, n) {
    (j(e, function (e) {
      try {
        e(t, n);
      } catch (e) {
        Z(t[Ji](), 2, 73, `Unexpected error calling unload handler - ` + S(e));
      }
    }),
      (e = []));
  }
  return { add: t, run: n };
}
function zp() {
  return (zp = e(() => {
    (G(), J(), Ed());
  }))();
}
function Bp(e, t) {
  Hp &&
    t.length > Hp &&
    (Up
      ? Up(e, t)
      : Z(
          null,
          1,
          9948,
          `Max unload hooks exceeded. An excessive number of unload hooks has been detected.`,
        ));
}
function Vp() {
  var e = [];
  function t(t) {
    var n = e;
    ((e = []),
      j(n, function (e) {
        try {
          (e.rm || e.remove)[_a](e);
        } catch (e) {
          Z(t, 2, 73, `Unloading:` + S(e));
        }
      }),
      Hp && Bp(`doUnload`, n));
  }
  function n(t) {
    t && (Je(e, t), Hp && Bp(`Add`, e));
  }
  return { run: t, add: n };
}
var Hp, Up;
function Wp() {
  return (Wp = e(() => {
    (G(), J(), Ed());
  }))();
}
var Gp, Kp, qp, Jp;
function Yp() {
  return (Yp = e(() => {
    (is(),
      G(),
      J(),
      Ju(),
      Y(),
      Ed(),
      il(),
      Lp(),
      zp(),
      Wp(),
      (Kp = `getPlugin`),
      (qp = ((Gp = {}), (Gp[Ks] = { isVal: vc, v: {} }), Gp)),
      (Jp = (function () {
        function e() {
          var t = this,
            n,
            r,
            i,
            a,
            o;
          (l(),
            Mo(e, t, function (e) {
              ((e[ii] = function (e, t, r, i) {
                (c(e, t, i), (n = !0));
              }),
                (e[Hi] = function (t, n) {
                  var r = e[Us];
                  if (!r || (t && r !== t.core())) return;
                  var s,
                    c = !1,
                    u = t || kp(null, r, i && i[Kp] ? i[Kp]() : i),
                    d = n || { reason: 0, isAsync: !1 };
                  function f() {
                    c ||
                      ((c = !0),
                      a.run(u, n),
                      o.run(u[Ji]()),
                      s === !0 && u[bi](d),
                      l());
                  }
                  return (
                    !e._doTeardown || e._doTeardown(u, d, f) !== !0
                      ? f()
                      : (s = !0),
                    s
                  );
                }),
                (e[Xi] = function (t, n) {
                  var r = e[Us];
                  if (!r || (t && r !== t.core())) return;
                  var a,
                    o = !1,
                    s = t || Ap(null, r, i && i[Kp] ? i[Kp]() : i),
                    l = n || { reason: 0 };
                  function u() {
                    o || ((o = !0), c(s.getCfg(), s.core(), s[Zi]()));
                  }
                  return (
                    !e._doUpdate || e._doUpdate(s, l, u) !== !0
                      ? u()
                      : (a = !0),
                    a
                  );
                }),
                Ec(
                  e,
                  `_addUnloadCb`,
                  function () {
                    return a;
                  },
                  `add`,
                ),
                Ec(
                  e,
                  `_addHook`,
                  function () {
                    return o;
                  },
                  `add`,
                ),
                N(e, `_unloadHooks`, {
                  g: function () {
                    return o;
                  },
                }));
            }),
            (t[Ji] = function (e) {
              return s(e)[Ji]();
            }),
            (t[fi] = function () {
              return n;
            }),
            (t.setInitialized = function (e) {
              n = e;
            }),
            (t[Qi] = function (e) {
              i = e;
            }),
            (t[bi] = function (e, t) {
              t ? t[bi](e) : i && z(i.processTelemetry) && i[Js](e, null);
            }),
            (t._getTelCtx = s));
          function s(e) {
            e === void 0 && (e = null);
            var n = e;
            if (!n) {
              var a = r || Op(null, {}, t.core);
              n = i && i[Kp] ? a[Vi](null, i[Kp]) : a[Vi](null, i);
            }
            return n;
          }
          function c(e, n, a) {
            (Ku(e, qp, pd(n)), !a && n && (a = n[xi]()[Zi]()));
            var o = i;
            (i && i[Kp] && (o = i[Kp]()), (t[Us] = n), (r = Op(a, e, n, o)));
          }
          function l() {
            ((n = !1),
              (t[Us] = null),
              (r = null),
              (i = null),
              (o = Vp()),
              (a = Rp()));
          }
        }
        return ((e.__ieDyn = 1), e);
      })()));
  }))();
}
function Xp(e, t, n) {
  var r = { id: t, fn: n };
  return (
    Je(e, r),
    {
      remove: function () {
        j(e, function (t, n) {
          if (t.id === r.id) return (e[ti](n, 1), -1);
        });
      },
    }
  );
}
function Zp(e, t, n) {
  for (var r = !1, i = e[K], a = 0; a < i; ++a) {
    var o = e[a];
    if (o)
      try {
        if (o.fn.apply(null, [t]) === !1) {
          r = !0;
          break;
        }
      } catch (e) {
        Z(
          n,
          2,
          64,
          `Telemetry initializer failed: ` + X(e),
          { exception: S(e) },
          !0,
        );
      }
  }
  return !r;
}
var Qp;
function $p() {
  return ($p = e(() => {
    (go(),
      is(),
      G(),
      J(),
      Y(),
      Ed(),
      il(),
      Yp(),
      (Qp = (function (e) {
        lo(t, e);
        function t() {
          var n = e.call(this) || this;
          ((n.identifier = `TelemetryInitializerPlugin`), (n.priority = 199));
          var r, i;
          (a(),
            Mo(t, n, function (e, t) {
              ((e.addTelemetryInitializer = function (e) {
                return Xp(i, r++, e);
              }),
                (e[Js] = function (t, n) {
                  Zp(i, t, n ? n.diagLog() : e.diagLog()) && e[bi](t, n);
                }),
                (e[Yi] = function () {
                  a();
                }));
            }));
          function a() {
            ((r = 0), (i = []));
          }
          return n;
        }
        return ((t.__ieDyn = 1), t);
      })(Jp)));
  }))();
}
function em(e) {
  var t,
    n = {
      errorHandlers: fc(
        ((t = {
          attribError: function (t, n, r) {
            e.logger[Zr](2, 115, t, { attribName: n, value: r });
          },
          spanError: function (t, n) {
            e.logger[Zr](2, 116, t, { spanName: n });
          },
          debug: function (t) {
            e[ni].debugToConsole(t);
          },
          warn: function (t) {
            e.logger[Xr](t);
          },
          error: function (t) {
            e.logger[Zr](1, 117, t);
          },
        }),
        (t[qi] = function (t) {
          e.logger[Zr](1, 118, t);
        }),
        t),
      ),
    };
  return le(Mn({}, bm, n));
}
function tm(e, t) {
  return new cp(t);
}
function nm(e, t, n) {
  var r = [],
    i = [],
    a = {};
  return (
    j(n, function (n) {
      (f(n) || f(n.initialize)) && C(mm);
      var o = n[Ys],
        s = n[ai];
      (n &&
        o &&
        (f(a[o])
          ? (a[o] = s)
          : hd(
              e,
              `Two extensions have same priority #` +
                o +
                ` - ` +
                a[o] +
                `, ` +
                s,
            )),
        !o || o < t ? r[q](n) : i[q](n));
    }),
    { core: r, channels: i }
  );
}
function rm(e, t) {
  var n = !1;
  return (
    j(t, function (t) {
      if (t === e) return ((n = !0), -1);
    }),
    n
  );
}
function im(e, t, n, r) {
  n &&
    A(n, function (n, i) {
      (r && ct(i) && ct(t[n]) && im(e, t[n], i, r),
        r && ct(i) && ct(t[n]) ? im(e, t[n], i, r) : e.set(t, n, i));
    });
}
function am(e, t) {
  var n = null,
    r = -1;
  return (
    j(e, function (e, i) {
      if (e.w === t) return ((n = e), (r = i), -1);
    }),
    { i: r, l: n }
  );
}
function om(e, t) {
  var n = am(e, t).l;
  return (
    n ||
      ((n = {
        w: t,
        rm: function () {
          var n = am(e, t);
          n.i !== -1 && e[ti](n.i, 1);
        },
      }),
      e[q](n)),
    n
  );
}
function sm(e, t, n) {
  j(t, function (t) {
    var r = qu(e, t.w, n);
    (delete t.w,
      (t.rm = function () {
        r.rm();
      }));
  });
}
function cm(e, t, n, r) {
  return (
    t.add(
      e[$r](function (e) {
        var t = e.cfg.disableDbgExt;
        (t === !0 && r && (n[oi](r), (r = null)),
          n && !r && t !== !0 && ((r = od(e.cfg)), n[si](r)));
      }),
    ),
    r
  );
}
function lm(e) {
  return N(
    {
      rm: function () {
        e.rm();
      },
    },
    `toJSON`,
    {
      v: function () {
        return `aicore::onCfgChange<` + JSON[ci](e) + `>`;
      },
    },
  );
}
function um(e) {
  var t = null,
    n = e & 1 ? of() : null,
    r = e & 2 ? Fd() : null;
  return (
    (n || r) &&
      (t = Cp({
        traceId: n ? n[li] : null,
        spanId: n ? n[ui] : null,
        traceFlags: n ? n[di] : void 0,
        isRemote: !0,
        traceState: r,
      })),
    t
  );
}
var dm, fm, pm, mm, hm, gm, _m, vm, ym, bm, xm;
function Sm() {
  return (Sm = e(() => {
    (go(),
      is(),
      Vs(),
      G(),
      J(),
      _c(),
      Ju(),
      nd(),
      Y(),
      Ed(),
      Jr(),
      Jd(),
      hu(),
      il(),
      pf(),
      gf(),
      Jf(),
      ud(),
      ep(),
      up(),
      Lp(),
      Tp(),
      $p(),
      zp(),
      Wp(),
      (mm = `Plugins must provide initialize method`),
      (hm = `_notificationManager`),
      (gm = `SDK is still unloading...`),
      (_m = `SDK is not initialized`),
      (vm = 100),
      (ym = 5e4),
      (bm = le(
        ((dm = { cookieCfg: {} }),
        (dm[qs] = { rdOnly: !0, ref: !0, v: [] }),
        (dm[Hs] = { rdOnly: !0, ref: !0, v: [] }),
        (dm[Ks] = { ref: !0, v: {} }),
        (dm[Ws] = void 0),
        (dm.loggingLevelConsole = 0),
        (dm.diagnosticLogInterval = void 0),
        (dm.traceHdrMode = 3),
        (dm.sdkStats = fc({ int: 9e5 })),
        (dm.traceCfg = fc(
          ((fm = {
            generalLimits: fc(
              ((pm = { attributeValueLengthLimit: void 0 }),
              (pm[Gi] = 128),
              pm),
            ),
            serviceName: null,
          }),
          (fm[Ki] = !1),
          fm),
        )),
        dm),
      )),
      (xm = (function () {
        function e() {
          var t,
            n,
            r,
            i,
            a,
            o,
            s,
            c,
            l,
            u,
            d,
            p,
            m,
            h,
            g,
            v,
            y,
            b,
            x,
            S,
            w,
            T,
            E,
            D,
            O,
            k,
            M,
            ee,
            te,
            ne,
            re,
            P,
            ie,
            ae,
            F,
            oe,
            se,
            ce,
            le;
          Mo(e, this, function (e) {
            (ge(),
              (e._getDbgPlgTargets = function () {
                return [te, i];
              }),
              (e[fi] = function () {
                return n;
              }),
              (e.activeStatus = function () {
                return P;
              }),
              (e._setPendingStatus = function () {
                P = 3;
              }),
              (e[ii] = function (i, o, s, c) {
                (g && C(gm),
                  e.isInitialized() &&
                    C(`Core cannot be initialized more than once`),
                  (t = Ku(i, em(e), s || e.logger, !1)),
                  (i = t.cfg),
                  Oe(
                    t[$r](function (e) {
                      var t = e.cfg;
                      ((ae = t.initInMemoMaxSize || vm), ue(t));
                      var n = e.ref(e.cfg, Ks);
                      (A(n, function (t) {
                        e.ref(n, t);
                      }),
                        t.traceHdrMode !== b && ((y = um(t[pi])), (b = t[pi])));
                    }),
                  ),
                  (a = c),
                  (E = cm(t, T, a && e.getNotifyMgr(), E)),
                  we(),
                  (e[ni] = s));
                var l = i[qs];
                if (
                  ((p = []),
                  p[q].apply(p, uo(uo([], o, !1), l, !1)),
                  (m = i[Hs]),
                  ve(null),
                  (h && h.length !== 0) || C(`No ` + Hs + ` available`),
                  m && m.length > 1)
                ) {
                  var u = e[hi](`TeeChannelController`);
                  (u && u.plugin) || Z(r, 1, 28, `TeeChannel required`);
                }
                (sm(i, ee, r), (ee = null), (n = !0), P === qr.ACTIVE && pe());
              }),
              (e.getChannels = function () {
                var e = [];
                return (
                  h &&
                    j(h, function (t) {
                      e[q](t);
                    }),
                  Pn(e)
                );
              }),
              (e[gi] = function (t) {
                tp(
                  e[ic](),
                  function () {
                    return `AppInsightsCore:track`;
                  },
                  function () {
                    (t === null && (De(t), C(`Invalid telemetry item`)),
                      !t.name &&
                        f(t.name) &&
                        (De(t), C(`telemetry name required`)),
                      (t[vi] = t.iKey || M),
                      (t[yi] = t.time || xc(new Date())),
                      (t.ver = t.ver || `4.0`),
                      !g && e.isInitialized() && P === qr.ACTIVE
                        ? _e()[bi](t)
                        : P !== qr.INACTIVE && i.length <= ae && i[q](t));
                  },
                  function () {
                    return { item: t };
                  },
                  !t.sync,
                );
              }),
              (e[xi] = _e),
              (e[mi] = function () {
                return (a || ((a = new $f(t.cfg)), (e[hm] = a)), a);
              }),
              (e[si] = function (t) {
                e.getNotifyMgr()[si](t);
              }),
              (e[oi] = function (e) {
                a && a[oi](e);
              }),
              (e.getCookieMgr = function () {
                return ((u ||= wf(t.cfg, e[ni])), u);
              }),
              (e.setCookieMgr = function (e) {
                u !== e && (mf(u, !1), (u = e));
              }),
              (e[ic] = function () {
                return c || l || np();
              }),
              (e.setPerfMgr = function (e) {
                c = e;
              }),
              (e.getSdkStats = function (e) {
                return e
                  ? (s && s.enabled
                      ? (o &&
                          o.endpoint !== e.endpoint &&
                          ((o[Si] = !1), (o = null)),
                        (o ||= s.newInst(e)))
                      : (o &&= ((o[Si] = !1), null)),
                    o)
                  : null;
              }),
              (e.setStatsMgr = function (e) {
                (s && s !== e && (o &&= ((o[Si] = !1), null)), (s = e));
              }),
              (e.eventCnt = function () {
                return i[K];
              }),
              (e.releaseQueue = function () {
                if (n && i.length > 0) {
                  var e = i;
                  ((i = []),
                    P === 2
                      ? j(e, function (e) {
                          ((e[vi] = e.iKey || M), _e()[bi](e));
                        })
                      : Z(r, 2, 20, `core init status is not active`));
                }
              }),
              (e[wi] = function (e) {
                return ((x = e || null), (le = !1), se && se.cancel(), me(!0));
              }));
            function ue(e) {
              var t = e[Ti],
                i = e[Ei];
              if (P !== 3) {
                if (f(t)) {
                  ((M = null), (P = qr.INACTIVE));
                  var a = `Please provide instrumentation key`;
                  n ? (Z(r, 1, 100, a), pe()) : C(a);
                  return;
                }
                var o = [];
                (_(t) ? (o[q](t), (M = null)) : (M = t),
                  _(i) ? (o[q](i), (ie = null)) : (ie = i),
                  o.length ? de(e, o) : fe());
              }
            }
            function de(e, t) {
              ((F = !1), (P = 3));
              var n = vc(e.initTimeOut) ? e.initTimeOut : ym,
                r = bs(t);
              (oe && oe[ri](),
                (oe = Nt(function () {
                  ((oe = null), F || fe());
                }, n)),
                as(r, function (t) {
                  try {
                    if (F) return;
                    if (!t.rejected) {
                      var n = t[Di];
                      if (n && n.length) {
                        var r = n[0];
                        if (((M = r && r.value), n.length > 1)) {
                          var i = n[1];
                          ie = i && i.value;
                        }
                      }
                      M && ((e[Ti] = M), (e[Ei] = ie));
                    }
                    fe();
                  } catch {
                    F || fe();
                  }
                }));
            }
            function fe() {
              ((F = !0),
                f(M)
                  ? ((P = qr.INACTIVE),
                    Z(r, 1, 112, `ikey can't be resolved from promises`))
                  : (P = qr.ACTIVE),
                pe());
            }
            function pe() {
              n && (e.releaseQueue(), e[wi]());
            }
            function me(e) {
              return (
                (!se || !se.enabled) &&
                  !le &&
                  (e || (r && r.queue.length > 0)) &&
                  (ce ||
                    ((ce = !0),
                    Oe(
                      t[$r](function (e) {
                        var t = e.cfg.diagnosticLogInterval;
                        (t && t > 0) || (t = 1e4);
                        var n = !1;
                        (se && ((n = se[Si]), se[ri]()),
                          (se = Pt(Se, t)),
                          se.unref(),
                          (se[Si] = n));
                      }),
                    )),
                  (se[Si] = !0)),
                se
              );
            }
            ((e[Oi] = function () {
              ((le = !0), se && se.cancel(), Se());
            }),
              Dc(
                e,
                function () {
                  return v;
                },
                [`addTelemetryInitializer`],
              ),
              (e[ki] = function (t, i, s) {
                (t === void 0 && (t = !0), n || C(_m), g && C(gm));
                var c = { reason: 50, isAsync: t, flushComplete: !1 },
                  l;
                t &&
                  !i &&
                  (l = xs(function (e) {
                    i = e;
                  }));
                var d = kp(be(), e);
                d[Ai](function () {
                  ((o &&= ((o[Si] = !1), null)),
                    T.run(e[ni]),
                    hf([u, a, r], t, function () {
                      (ge(), i && i(c));
                    }));
                }, e);
                function f(t) {
                  ((c.flushComplete = t),
                    (g = !0),
                    w.run(d, c),
                    e[Oi](),
                    d[bi](c));
                }
                return (Se(), Ce(t, f, 6, s) || f(!1), l);
              }),
              (e[hi] = ye),
              (e.addPlugin = function (e, t, n, r) {
                if (!e) {
                  (r && r(!1), Ee(mm));
                  return;
                }
                var i = ye(e[ai]);
                if (i && !t) {
                  (r && r(!1), Ee(`Plugin [` + e[ai] + `] is already loaded!`));
                  return;
                }
                var a = { reason: 16 };
                function o(t) {
                  (p[q](e), (a.added = [e]), ve(a), r && r(!0));
                }
                if (i) {
                  var s = [i.plugin];
                  xe(s, { reason: 2, isAsync: !!n }, function (e) {
                    e ? ((a.removed = s), (a[ji] |= 32), o(!0)) : r && r(!1);
                  });
                } else o(!1);
              }),
              (e.updateCfg = function (n, r) {
                r === void 0 && (r = !0);
                var i;
                if (e.isInitialized()) {
                  ((i = {
                    reason: 1,
                    cfg: t.cfg,
                    oldCfg: St({}, t.cfg),
                    newConfig: St({}, n),
                    merge: r,
                  }),
                    (n = i.newConfig));
                  var a = t.cfg;
                  ((n[qs] = a[qs]), (n[Hs] = a[Hs]));
                }
                (t._block(function (e) {
                  var t = e.cfg;
                  (im(e, t, n, r),
                    r ||
                      A(t, function (r) {
                        Sn(n, r) || e.set(t, r, void 0);
                      }),
                    e[Qr](t, bm));
                }, !0),
                  t.notify(),
                  i && Te(i));
              }),
              (e.evtNamespace = function () {
                return S;
              }),
              (e.flush = Ce),
              (e[Mi] = function (e) {
                return (((!D && e !== !1) || e === !0) && (D = Cp(y)), D);
              }),
              (e[Ni] = function (e) {
                D = e || null;
              }),
              (e.startSpan = function (t, n, r) {
                return !O || !O.v || !O.v.isAvailable()
                  ? null
                  : O.v.createSpan(t, n, r || e.getTraceCtx());
              }),
              (e[Pi] = function (e) {
                return (
                  e !== !1 &&
                    O &&
                    !k &&
                    O.v &&
                    (k = O.v.createSpan(O.v.getProviderId(), {
                      recording: !1,
                      root: !0,
                    })),
                  k
                );
              }),
              (e[Fi] = function (t) {
                var n = null,
                  r = e[Mi](),
                  i = k,
                  a;
                if (t) {
                  var o = null;
                  if (
                    (t.spanContext
                      ? (o = t[Ii]())
                      : t.context && (o = t.context()),
                    o)
                  ) {
                    if (Sp(o)) n = o;
                    else {
                      n = Cp(r);
                      var s = t[Li];
                      (s ||
                        (t.parentSpanId &&
                          (s = { traceId: o[li], spanId: t[Ri] })),
                        s &&
                          s.traceId !== n.traceId &&
                          s.spanId !== n.spanId &&
                          s.traceFlags !== n.traceFlags &&
                          ((n[li] = s[li]),
                          (n[ui] = s[ui]),
                          (n[di] = s[di]),
                          (n = Cp(n))),
                        (n[li] = o[li]),
                        (n[ui] = o[ui]),
                        (n[di] = o[di]));
                    }
                  }
                }
                return (
                  (a = {
                    host: e,
                    span: t,
                    prvSpan: i,
                    restore: function () {
                      (i ? e[Fi](i) : ((k = null), e[Ni](r)), (a.restore = Dd));
                    },
                  }),
                  (k = t),
                  n && e[Ni](n),
                  a
                );
              }),
              (e.setTraceProvider = function (e) {
                O = e;
              }),
              (e.getTraceProvider = function () {
                return O ? O.v : null;
              }),
              (e.addUnloadHook = Oe),
              Ec(
                e,
                `addUnloadCb`,
                function () {
                  return w;
                },
                `add`,
              ),
              (e.onCfgChange = function (r) {
                return lm(n ? qu(t.cfg, r, e[ni]) : om(ee, r));
              }),
              (e.getWParam = function () {
                return Pe() || t.cfg.enableWParam ? 0 : -1;
              }));
            function he() {
              var e = {};
              ne = [];
              var t = function (t) {
                t &&
                  j(t, function (t) {
                    if (t.identifier && t.version && !e[t.identifier]) {
                      var n = t[ai] + `=` + t[uc];
                      (ne[q](n), (e[t.identifier] = t));
                    }
                  });
              };
              (t(h),
                m &&
                  j(m, function (e) {
                    t(e);
                  }),
                t(p));
            }
            function ge() {
              ((n = !1),
                (t = Ku({}, bm, e[ni])),
                (t.cfg[zi] = 1),
                N(e, `config`, {
                  g: function () {
                    return t.cfg;
                  },
                  s: function (t) {
                    e.updateCfg(t, !1);
                  },
                }),
                N(e, `pluginVersionStringArr`, {
                  g: function () {
                    return (ne || he(), ne);
                  },
                }),
                N(e, `pluginVersionString`, {
                  g: function () {
                    return ((re ||= (ne || he(), ne[Bi](`;`))), re || ``);
                  },
                }),
                N(e, `logger`, {
                  g: function () {
                    return (r || ((r = new Td(t.cfg)), (t[ni] = r)), r);
                  },
                  s: function (e) {
                    ((t[ni] = e), r !== e && (mf(r, !1), (r = e)));
                  },
                }),
                (e[ni] = new Td(t.cfg)),
                (te = []));
              var f = e.config.extensions || [];
              (f.splice(0, f[K]),
                Je(f, te),
                (v = new Qp()),
                (y = null),
                (b = 0),
                (i = []),
                mf(a, !1),
                (a = null),
                (c = null),
                o && (o[Si] = !1),
                (o = null),
                (s = null),
                (l = null),
                mf(u, !1),
                (u = null),
                (d = null),
                (p = []),
                (m = null),
                (h = null),
                (g = !1),
                (x = null),
                (S = uu(`AIBaseCore`, !0)),
                (w = Rp()),
                (D = null),
                (O = null),
                (M = null),
                (T = Vp()),
                (ee = []),
                (re = null),
                (ne = null),
                (le = !1),
                (se = null),
                (ce = !1),
                (P = 0),
                (ie = null),
                (ae = null),
                (F = !1),
                (oe = null));
            }
            function _e() {
              var n = Op(be(), t.cfg, e);
              return (n[Ai](me), n);
            }
            function ve(t) {
              var n = nm(e[ni], 500, p);
              ((d = null),
                (re = null),
                (ne = null),
                (h = (m || [])[0] || []),
                (h = xp(Je(h, n[Hs]))));
              var r = Je(xp(n[Us]), h);
              te = Pn(r);
              var i = e.config.extensions || [];
              (i.splice(0, i[K]), Je(i, te));
              var a = _e();
              (h && h.length > 0 && bp(a[Vi](h), r), bp(a, r), t && Te(t));
            }
            function ye(e) {
              var t = null,
                n = null,
                r = [];
              return (
                j(te, function (t) {
                  if (t.identifier === e && t !== v) return ((n = t), -1);
                  t.getChannel && r[q](t);
                }),
                !n &&
                  r.length > 0 &&
                  j(r, function (t) {
                    if (((n = t.getChannel(e)), !n)) return -1;
                  }),
                n &&
                  (t = {
                    plugin: n,
                    setEnabled: function (e) {
                      yp(n)[Gs] = !e;
                    },
                    isEnabled: function () {
                      var e = yp(n);
                      return !e.teardown && !e.disabled;
                    },
                    remove: function (e, t) {
                      e === void 0 && (e = !0);
                      var r = [n];
                      xe(r, { reason: 1, isAsync: e }, function (e) {
                        (e && ve({ reason: 32, removed: r }), t && t(e));
                      });
                    },
                  }),
                t
              );
            }
            function be() {
              if (!d) {
                var n = (te || []).slice();
                (U(n, v) === -1 && n[q](v), (d = jp(xp(n), t.cfg, e)));
              }
              return d;
            }
            function xe(n, r, i) {
              if (n && n.length > 0) {
                var a = kp(jp(n, t.cfg, e), e);
                (a[Ai](function () {
                  var e = !1,
                    t = [];
                  (j(p, function (r, i) {
                    rm(r, n) ? (e = !0) : t[q](r);
                  }),
                    (p = t),
                    (re = null),
                    (ne = null));
                  var r = [];
                  ((m &&=
                    (j(m, function (t, i) {
                      var a = [];
                      (j(t, function (t) {
                        rm(t, n) ? (e = !0) : a[q](t);
                      }),
                        r[q](a));
                    }),
                    r)),
                    i && i(e),
                    me());
                }),
                  a[bi](r));
              } else i(!1);
            }
            function Se() {
              if (r && r.queue) {
                var t = r.queue.slice(0);
                ((r.queue[K] = 0),
                  j(t, function (t) {
                    var n = {
                      name: x || `InternalMessageId: ` + t[Ui],
                      iKey: M,
                      time: xc(new Date()),
                      baseType: wd.dataType,
                      baseData: { message: t[Wi] },
                    };
                    e[gi](n);
                  }));
              }
            }
            function Ce(e, t, n, r) {
              var i = 1,
                a = !1,
                o = null;
              r ||= 5e3;
              function s() {
                (i--,
                  a &&
                    i === 0 &&
                    (o && o.cancel(), (o = null), t && t(a), (t = null)));
              }
              return (
                h &&
                  h.length > 0 &&
                  _e()
                    [Vi](h)
                    .iterate(function (t) {
                      if (t.flush) {
                        i++;
                        var a = !1;
                        t.flush(
                          e,
                          function () {
                            ((a = !0), s());
                          },
                          n,
                        ) ||
                          a ||
                          (e && o == null
                            ? (o = Nt(function () {
                                ((o = null), s());
                              }, r))
                            : s());
                      }
                    }),
                (a = !0),
                s(),
                !0
              );
            }
            function we() {
              var n;
              Oe(
                t[$r](function (t) {
                  if (t.cfg.enablePerfMgr) {
                    var r = t.cfg[Ws];
                    ((n === r && n) ||
                      ((r ||= tm), Cc(t.cfg, Ws, r), (n = r), (l = null)),
                      !c && !l && z(r) && (l = r(e, e[mi]())));
                  } else ((l = null), (n = null));
                }),
              );
            }
            function Te(t) {
              var n = Ap(be(), e);
              (n[Ai](me),
                (e._updateHook && e._updateHook(n, t) === !0) || n[bi](t));
            }
            function Ee(t) {
              var n = e[ni];
              n ? (Z(n, 2, 73, t), me()) : C(t);
            }
            function De(t) {
              var n = e[mi]();
              n && n[Zs]([t], 2);
            }
            function Oe(e) {
              T.add(e);
            }
          });
        }
        return ((e.__ieDyn = 1), e);
      })()));
  }))();
}
function Cm(e, t) {
  try {
    if (e && e !== ``) {
      var n = ul().parse(e);
      if (
        n &&
        n.itemsReceived &&
        n.itemsReceived >= n.itemsAccepted &&
        n.itemsReceived - n.itemsAccepted === n.errors.length
      )
        return n;
    }
  } catch (n) {
    Z(t, 1, 43, `Cannot parse the response. ` + (n.name || S(n)), {
      response: e,
    });
  }
  return null;
}
function wm() {
  return (wm = e(() => {
    (G(), J(), Y(), Ed(), ql());
  }))();
}
var Tm, Em, Dm;
function Om() {
  return (Om = e(() => {
    (is(),
      Vs(),
      G(),
      J(),
      nd(),
      Y(),
      Ed(),
      ql(),
      il(),
      (Tm = `&NoResponseBody=true`),
      (Em = `POST`),
      (Dm = (function () {
        function e() {
          var t = 0,
            n,
            r,
            i,
            a,
            o,
            s,
            c,
            l,
            u,
            d,
            f,
            p,
            m,
            h;
          Mo(e, this, function (e, g) {
            var _ = !0;
            (k(),
              (e[ii] = function (t, n) {
                ((i = n),
                  r && Z(i, 1, 28, `Sender is already initialized`),
                  e.SetConfig(t),
                  (r = !0));
              }),
              (e._getDbgPlgTargets = function () {
                return [r, a, s, n];
              }),
              (e.SetConfig = function (e) {
                try {
                  if (
                    ((o = e.senderOnCompleteCallBack || {}),
                    (s = !!e.disableCredentials),
                    (c = e.fetchCredentials),
                    (a = !!e.isOneDs),
                    (n = !!e.enableSendPromise),
                    (u = !!e.disableXhr),
                    (d = !!e.disableBeacon),
                    (f = !!e.disableBeaconSync),
                    (h = e.timeWrapper),
                    (m = !!e.addNoResponse),
                    (p = !!e.disableFetchKeepAlive),
                    (l = { sendPOST: E }),
                    a || (_ = !1),
                    s)
                  ) {
                    var t = sl();
                    t &&
                      t.protocol &&
                      t.protocol.toLowerCase() === `file:` &&
                      (_ = !1);
                  }
                  return !0;
                } catch {}
                return !1;
              }),
              (e.getSyncFetchPayload = function () {
                return t;
              }),
              (e.getSenderInst = function (e, t) {
                return e && e.length ? x(e, t) : null;
              }),
              (e.getFallbackInst = function () {
                return l;
              }),
              (e[Yi] = function (e, t) {
                k();
              }),
              (e.preparePayload = function (e, t, n, r) {
                if (!t || r || !n.data) e(n);
                else
                  try {
                    var i = L(`CompressionStream`);
                    if (!z(i)) {
                      e(n);
                      return;
                    }
                    var a = new ReadableStream({
                        start: function (e) {
                          (e.enqueue(
                            R(n.data) ? new TextEncoder().encode(n[ma]) : n[ma],
                          ),
                            e.close());
                        },
                      })
                        .pipeThrough(new i(`gzip`))
                        .getReader(),
                      o = [],
                      s = 0,
                      c = !1;
                    return (
                      as(a.read(), function t(r) {
                        if (!c && !r.rejected) {
                          var i = r[Di];
                          if (!i.done)
                            return (
                              o[q](i[Di]), (s += i.value[K]), as(a.read(), t)
                            );
                          for (
                            var l = new Uint8Array(s), u = 0, d = 0, f = o;
                            d < f.length;
                            d++
                          ) {
                            var p = f[d];
                            (l.set(p, u), (u += p[K]));
                          }
                          ((n[ma] = l),
                            (n[va][`Content-Encoding`] = `gzip`),
                            (n._chunkCount = o[K]));
                        }
                        c || ((c = !0), e(n));
                      }),
                      a
                    );
                  } catch {
                    e(n);
                    return;
                  }
              }));
            function v(e, t) {
              C(t, 200, {}, e);
            }
            function y(e, t) {
              (Z(i, 2, 26, `Failed to send telemetry.`, { message: e }),
                C(t, 400, {}));
            }
            function b(e) {
              y(`No endpoint url is provided for the batch`, e);
            }
            function x(e, t) {
              for (var n = 0, r = null, i = 0; r == null && i < e.length;)
                ((n = e[i]),
                  !u && n === 1
                    ? vl()
                      ? (r = O)
                      : yl() && (r = E)
                    : n === 2 && _l(t) && (!t || !p)
                      ? (r = D)
                      : n === 3 && gl() && (t ? !f : !d) && (r = T),
                  i++);
              return r ? { _transport: n, _isSync: t, sendPOST: r } : null;
            }
            function C(e, t, n, r) {
              try {
                e && e(t, n, r);
              } catch {}
            }
            function w(e, t) {
              var n = rr(),
                r = e[ya];
              if (!r) return (b(t), !0);
              r = e[ya] + (m ? Tm : ``);
              var i = e[ma],
                o = a ? i : new Blob([i], { type: `text/plain;charset=UTF-8` });
              return n.sendBeacon(r, o);
            }
            function T(e, t, n) {
              var r = e[ma];
              try {
                if (r) {
                  if (w(e, t)) v(``, t);
                  else {
                    var s = o && o.beaconOnRetry;
                    s && z(s)
                      ? s(e, t, w)
                      : (l && l.sendPOST(e, t, !0),
                        Z(
                          i,
                          2,
                          40,
                          `. Failed to send telemetry with Beacon API, retried with normal sender.`,
                        ));
                  }
                }
              } catch (e) {
                (a &&
                  hd(
                    i,
                    `Failed to send telemetry using sendBeacon API. Ex:` + S(e),
                  ),
                  C(t, a ? 0 : 400, {}, ``));
              }
            }
            function E(e, t, r) {
              var i,
                s,
                c,
                l = e.headers || {};
              (!r &&
                n &&
                (i = xs(function (e, t) {
                  ((s = e), (c = t));
                })),
                a && r && e.disableXhrSync && (r = !1));
              var u = e[ya];
              if (!u) {
                (b(t), s && s(!1));
                return;
              }
              var d = zc(Em, u, _, !0, r, e[ba]);
              (a || d.setRequestHeader(`Content-type`, `application/json`),
                j(Nn(l), function (e) {
                  d.setRequestHeader(e, l[e]);
                }),
                (d.onreadystatechange = function () {
                  a || (f(d), d.readyState === 4 && s && s(!0));
                }),
                (d.onload = function () {
                  a && f(d);
                }));
              function f(n) {
                var r = o && o.xhrOnComplete;
                if (r && z(r)) r(n, t, e);
                else {
                  var i = Fc(n);
                  C(t, n[ta], Hc(n, a), i);
                }
              }
              return (
                (d.onerror = function (e) {
                  (C(t, a ? d[ta] : 400, Hc(d, a), a ? `` : Lc(d)), c && c(e));
                }),
                (d.ontimeout = function () {
                  (C(t, a ? d[ta] : 500, Hc(d, a), a ? `` : Lc(d)), s && s(!1));
                }),
                d.send(e[ma]),
                i
              );
            }
            function D(e, r, i) {
              var s,
                l = e[ya],
                u = e[ma],
                d = a ? u : new Blob([u], { type: `application/json` }),
                f,
                p,
                g,
                v = new Headers(),
                y = u[K],
                x = !1,
                w = !1,
                T = e.headers || {},
                E = ((s = { method: Em, body: d }), (s[Yu] = !0), s);
              (e.headers &&
                Nn(e.headers).length > 0 &&
                (j(Nn(T), function (e) {
                  v.append(e, T[e]);
                }),
                (E[va] = v)),
                c ? (E.credentials = c) : _ && a && (E.credentials = `include`),
                i &&
                  ((E.keepalive = !0),
                  (t += y),
                  a
                    ? e._sendReason === 2 && ((x = !0), m && (l += Tm))
                    : (x = !0)));
              var D = new Request(l, E);
              try {
                D[Yu] = !0;
              } catch {}
              if (
                (!i &&
                  n &&
                  (f = xs(function (e, t) {
                    ((p = e), (g = t));
                  })),
                !l)
              ) {
                (b(r), p && p(!1));
                return;
              }
              function O(e, t) {
                t
                  ? C(r, a ? 0 : t, {}, a ? `` : e)
                  : C(r, a ? 0 : 400, {}, a ? `` : e);
              }
              function k(e, t, n) {
                var i = e[ta],
                  a = o.fetchOnComplete;
                a && z(a) ? a(e, r, n || ``, t) : C(r, i, {}, n || ``);
              }
              try {
                as(fetch(a ? l : D, a ? E : null), function (n) {
                  if ((i && ((t -= y), (y = 0)), !w)) {
                    if (((w = !0), n.rejected))
                      (O(n.reason && n.reason.message, 499), g && g(n.reason));
                    else {
                      var r = n[Di];
                      try {
                        !a && !r.ok
                          ? (r.status
                              ? O(r.statusText, r[ta])
                              : O(r.statusText, 499),
                            p && p(!1))
                          : a && !r.body
                            ? (k(r, null, ``), p && p(!0))
                            : as(r.text(), function (t) {
                                (k(r, e, t[Di]), p && p(!0));
                              });
                      } catch (e) {
                        (r && r.status ? O(S(e), r[ta]) : O(S(e), 499),
                          g && g(e));
                      }
                    }
                  }
                });
              } catch (e) {
                w || (O(S(e), 499), g && g(e));
              }
              return (
                x && !w && ((w = !0), C(r, 200, {}), p && p(!0)),
                a &&
                  !w &&
                  e.timeout > 0 &&
                  h &&
                  h.set(function () {
                    w || ((w = !0), C(r, 500, {}), p && p(!0));
                  }, e.timeout),
                f
              );
            }
            function O(e, t, n) {
              var r = nr(),
                s = new XDomainRequest(),
                c = e[ma];
              ((s.onload = function () {
                var n = Fc(s),
                  r = o && o.xdrOnComplete;
                r && z(r) ? r(s, t, e) : C(t, 200, {}, n);
              }),
                (s.onerror = function () {
                  C(t, 400, {}, a ? `` : Ic(s));
                }),
                (s.ontimeout = function () {
                  C(t, 500, {});
                }),
                (s.onprogress = Dd));
              var l = (r && r.location && r.location.protocol) || ``,
                u = e[ya];
              if (!u) b(t);
              else if (!a && u.lastIndexOf(l, 0) !== 0) {
                var d = `Cannot send XDomain request. The endpoint URL protocol doesn't match the hosting page protocol.`;
                (Z(i, 2, 40, `. ` + d), y(d, t));
              } else {
                var f = a ? u : u[ea](/^(https?:)/, ``);
                (s.open(Em, f),
                  e.timeout && (s[ba] = e[ba]),
                  s.send(c),
                  a && n
                    ? h &&
                      h.set(function () {
                        s.send(c);
                      }, 0)
                    : s.send(c));
              }
            }
            function k() {
              ((t = 0),
                (r = !1),
                (n = !1),
                (i = null),
                (a = null),
                (o = null),
                (s = null),
                (c = null),
                (l = null),
                (u = !1),
                (d = !1),
                (f = !1),
                (p = !1),
                (m = !1),
                (h = null));
            }
          });
        }
        return ((e.__ieDyn = 1), e);
      })()));
  }))();
}
var km, Am, jm, Mm, Nm, Pm, Fm, Im;
function Lm() {
  return (Lm = e(() => {
    ((km = `EventData`),
      (Am = `ExceptionData`),
      (jm = `MetricData`),
      (Mm = `PageviewData`),
      (Nm = `PageviewPerformanceData`),
      (Pm = `RemoteDependencyData`),
      (Fm = `RequestData`),
      (Im = `MessageData`));
  }))();
}
var Rm;
function zm() {
  return (zm = e(() => {
    (Kr(), (Rm = Wr({ LocalStorage: 0, SessionStorage: 1 })));
  }))();
}
function Bm() {
  return Km() ? Vm(Rm.LocalStorage) : null;
}
function Vm(e) {
  try {
    if (f(Ne())) return null;
    var t = new Date()[Ma](),
      n = L(e === Rm.LocalStorage ? `localStorage` : `sessionStorage`),
      r = nh + t;
    n.setItem(r, t);
    var i = n.getItem(r) !== t;
    if ((n[Ba](r), !i)) return n;
  } catch {}
  return null;
}
function Hm() {
  return Xm() ? Vm(Rm.SessionStorage) : null;
}
function Um() {
  ((eh = !1), (th = !1));
}
function Wm(e) {
  nh = e || ``;
}
function Gm() {
  ((eh = Km(!0)), (th = Xm(!0)));
}
function Km(e) {
  return ((e || eh === void 0) && (eh = !!Vm(Rm.LocalStorage)), eh);
}
function qm(e, t) {
  var n = Bm();
  if (n !== null)
    try {
      return n.getItem(t);
    } catch (t) {
      ((eh = !1),
        Z(e, 2, 1, `Browser failed read of local storage. ` + X(t), {
          exception: S(t),
        }));
    }
  return null;
}
function Jm(e, t, n) {
  var r = Bm();
  if (r !== null)
    try {
      return (r.setItem(t, n), !0);
    } catch (t) {
      ((eh = !1),
        Z(e, 2, 3, `Browser failed write to local storage. ` + X(t), {
          exception: S(t),
        }));
    }
  return !1;
}
function Ym(e, t) {
  var n = Bm();
  if (n !== null)
    try {
      return (n[Ba](t), !0);
    } catch (t) {
      ((eh = !1),
        Z(e, 2, 5, `Browser failed removal of local storage item. ` + X(t), {
          exception: S(t),
        }));
    }
  return !1;
}
function Xm(e) {
  return ((e || th === void 0) && (th = !!Vm(Rm.SessionStorage)), th);
}
function Zm(e, t) {
  var n = Hm();
  if (n !== null)
    try {
      return n.getItem(t);
    } catch (t) {
      ((th = !1),
        Z(e, 2, 2, `Browser failed read of session storage. ` + X(t), {
          exception: S(t),
        }));
    }
  return null;
}
function Qm(e, t, n) {
  var r = Hm();
  if (r !== null)
    try {
      return (r.setItem(t, n), !0);
    } catch (t) {
      ((th = !1),
        Z(e, 2, 4, `Browser failed write to session storage. ` + X(t), {
          exception: S(t),
        }));
    }
  return !1;
}
function $m(e, t) {
  var n = Hm();
  if (n !== null)
    try {
      return (n[Ba](t), !0);
    } catch (t) {
      ((th = !1),
        Z(e, 2, 6, `Browser failed removal of session storage item. ` + X(t), {
          exception: S(t),
        }));
    }
  return !1;
}
var eh, th, nh;
function rh() {
  return (rh = e(() => {
    (G(), J(), Y(), Ed(), zm(), il(), (eh = void 0), (th = void 0), (nh = ``));
  }))();
}
function ih(e, t) {
  var n = null;
  return (
    t && ((n = t), bh.test(e) && (n = t[ea](/^([^:]+:\/\/)?/, `$1eu-`))), n
  );
}
function ah(e) {
  var t = null,
    n = ul();
  if (e && n)
    try {
      var r = n.parse(e);
      r && (t = { enabled: r[Si] === !0, url: R(r.url) ? r.url : null });
    } catch {}
  return t;
}
function oh(e, t) {
  function n(e) {
    try {
      t(e ? ah(e) : null);
    } catch {}
  }
  try {
    if (_l()) {
      var r = { method: `GET` };
      ((r[Yu] = !0),
        as(fetch(e, r), function (e) {
          var t = e[Di];
          !e.rejected && t && t.ok
            ? as(t.text(), function (e) {
                n(e.rejected ? null : e[Di]);
              })
            : n();
        }));
    } else if (yl()) {
      var i = zc(`GET`, e, !1, !0, !1, 1e4);
      ((i.onreadystatechange = function () {
        i.readyState === 4 &&
          n(i.status >= 200 && i.status < 400 ? Fc(i) : null);
      }),
        (i.onerror = function () {
          n();
        }),
        (i.ontimeout = function () {
          n();
        }),
        i.send());
    } else n();
  } catch {
    n();
  }
}
function sh(e) {
  var t = null;
  if (e) {
    var n = Ir(Sr(e), `http`) ? e : `https://` + e;
    (Fr(n, `/`) && (n = Un(n, 0, n[K] - 1)), (t = n + ed));
  }
  return t;
}
function ch(e) {
  var t = {
    host: e,
    totalRequest: 0,
    success: 0,
    throttle: H(null),
    failure: H(null),
    retry: H(null),
    exception: H(null),
  };
  return ((t[ia] = 0), t);
}
function lh(e) {
  var t = H(null);
  return (
    A(e, function (e, n) {
      ((n = +n), n > 0 && (t[e] = n));
    }),
    t
  );
}
function uh(e, t) {
  var n = ch(e);
  return (
    t &&
      ((n[na] = +t.totalRequest || 0),
      (n[ra] = +t.success || 0),
      (n[ia] = +t.requestDuration || 0),
      (n[aa] = lh(t[aa])),
      (n[oa] = lh(t[oa])),
      (n.retry = lh(t.retry)),
      (n[sa] = lh(t[sa]))),
    n
  );
}
function dh(e, t) {
  try {
    var n = ul(),
      r = n && Zm(e, t);
    if (r) {
      var i = n.parse(r);
      if (i[0] >= 0) return i;
    }
  } catch {}
  return null;
}
function fh(e, t, n) {
  try {
    var r = ul();
    r && Qm(e, t, r[ci](n));
  } catch {}
}
function ph(e, t, n) {
  var r = (t.cKey || ``) + `:` + t[Ci],
    i = dh(n, r),
    a = i ? i[0] : -1,
    o = uh(t[Ci], i && i[1]),
    s,
    c = !0,
    l;
  function u() {
    a < 0 && (a = be());
  }
  function d() {
    fh(n, r, [a, o]);
  }
  function f() {
    var t = e[ca](),
      n = be() - a,
      r = t;
    return (n >= 0 && (r = t - n), r > 0 ? r : 0);
  }
  function p() {
    c &&
      a >= 0 &&
      !s &&
      (s = e.start(function () {
        ((s = null), m());
      }, f()));
  }
  function m() {
    if (c) {
      var t = e[gi](S);
      t === null
        ? ((a = be()), d(), p())
        : (t && (v(), b()), (o = ch(o[la])), (a = -1), d());
    }
  }
  function h(e) {
    return o[la] === e;
  }
  function g(e, t) {
    e[t] = (e[t] || 0) + 1;
  }
  function _(n, r, i) {
    if (c && r && r > 0) {
      var a = {
          rp: `unknown`,
          attach: `Manual`,
          cikey: t.cKey,
          os: vh,
          language: gh,
          version: t.sdkVer || `unknown`,
          endpoint: `breeze`,
          host: o[la],
        },
        s = {};
      (A(i, function (e, t) {
        s[e] = t;
      }),
        A(a, function (e, t) {
          s[e] = t;
        }));
      var l = {
        name: n,
        baseData: { name: n, average: r, properties: s },
        baseType: jm,
      };
      e[gi](S, l);
    }
  }
  function v() {
    var e = o[na];
    e > 0 && _(`Request_Duration`, o[ia] / e);
  }
  function y(e, t, n) {
    for (var r in e) {
      var i = {};
      ((i[n] = r), _(t, e[r], i));
    }
  }
  function b() {
    var e = o;
    (_(`Request_Success_Count`, e[ra]),
      y(e[oa], `Request_Failure_Count`, `statusCode`),
      y(e.retry, `Retry_Count`, `statusCode`),
      y(e[sa], `Exception_Count`, `exceptionType`),
      y(e[aa], `Throttle_Count`, `statusCode`));
  }
  function x(e) {
    ((c = e), c || ((s &&= (s[ri](), null)), (l &&= (l(), null))));
  }
  l = e[ua](function () {
    ((s &&= (s[ri](), null)), p());
  });
  var S = {
    enabled: !!c,
    endpoint: ``,
    count: function (e, t, n) {
      if (c && h(n)) {
        var r = t && t.statsData,
          i = r && r.startTime;
        (i && (o[na]++, (o[ia] += be() - i)),
          e >= 200 && e < 300
            ? o[ra]++
            : [401, 403, 408, 429, 500, 502, 503, 504].indexOf(e) === -1
              ? [402, 439].indexOf(e) === -1
                ? e !== 307 && e !== 308 && g(o[oa], e)
                : g(o[aa], e)
              : g(o.retry, e),
          u(),
          d(),
          p());
      }
    },
    countException: function (e, t) {
      c && h(e) && (g(o[sa], t), u(), d(), p());
    },
  };
  return P(S, {
    enabled: {
      g: function () {
        return c;
      },
      s: x,
    },
    endpoint: {
      g: function () {
        return o[la];
      },
    },
  });
}
function mh() {
  var e = !1,
    t,
    n,
    r,
    i,
    a,
    o = _h,
    s = hh * 1e3,
    c,
    l,
    u,
    d = H(null),
    f = H(null),
    p = [];
  function m() {
    var e = i;
    ((i = null), e && e.unload(!1));
  }
  function h(e) {
    var t;
    return (
      i && i.config.endpointUrl !== e && m(),
      (i ||= n(((t = {}), (t[Ti] = l), (t.endpointUrl = e), t))),
      i
    );
  }
  function g(i, d, h, g) {
    if (t)
      return (
        Z(pd(i), 2, 113, `InternalSdkStats manager is already initialized`),
        null
      );
    ((t = i), (n = d), (r = h || `sdkStats`), (a = g));
    var _ = qu(i[da], function (t) {
      var n = s,
        i = u,
        a = l;
      if (
        ((e = !1),
        (c = null),
        (l = null),
        (u = null),
        (o = _h),
        Pc(r, t.cfg, !0) === !0)
      ) {
        t[Qr](t.cfg, xh);
        var d = t.cfg.stats;
        if (d) {
          (t[Qr](d, Sh),
            (c = t.set(d, `overrideCfgFn`, d.overrideCfgFn)),
            (l = t.set(d, `iKey`, d[vi])),
            (u = t.set(d, `cfgUrl`, d.cfgUrl)));
          var h = t.set(d, `samplingPercentage`, d.samplingPercentage);
          (_n(h) && h >= 0 && h <= 100 && (o = h),
            (e = !0),
            (s = hh * 1e3),
            _n(d.shrtInt) && d.shrtInt > 0 && (s = d.shrtInt * 1e3));
        }
      }
      if (((e && u === i && l === a) || m(), u !== i && (f = H(null)), s !== n))
        for (var g = 0; g < p[K]; g++) p[g]();
    });
    return {
      rm: function () {
        (_.rm(), m(), (n = null), (r = null), (a = null), (t = null));
      },
    };
  }
  function _(e) {
    var t = f[e];
    if ((t || ((t = ih(e, u)), t && (f[e] = t)), !t)) return null;
    var n = d[t];
    if (
      ((n ||= d[t] = { pending: !1, result: null }), !n.result && !n.pending)
    ) {
      n[fa] = !0;
      var r = c || oh;
      try {
        r(t, function (e) {
          ((n[fa] = !1), (n.result = e));
        });
      } catch {
        n[fa] = !1;
      }
    }
    return n.result;
  }
  function v(t, n) {
    if (e) {
      if (!l) return null;
      var i = _(t[Ci]);
      if (!i) return null;
      if (!i.enabled) return !1;
      var s = o;
      if (!n && s > 0) {
        if (!h(sh(i.url))) return null;
      } else if (n && (s >= 100 || (s > 0 && Kn() * 100 < s))) {
        var c = function () {
          var e = _(t[Ci]);
          if (e && e.enabled) {
            var r = h(sh(e.url));
            r && ((n[Xu] = s), r[gi](n));
          }
        };
        a ? a(r, c, !0) : c();
      }
      return !0;
    }
    return !1;
  }
  function y(e) {
    return (
      p[q](e),
      function () {
        var t = U(p, e);
        t !== -1 && p[ti](t, 1);
      }
    );
  }
  function b(n) {
    var r,
      i = null;
    return (
      e &&
        (n && n.endpoint && _(n[Ci]),
        (i = ph(
          ((r = {
            start: function (e, t) {
              return Nt(e, t);
            },
            interval: function () {
              return s;
            },
          }),
          (r[ua] = y),
          (r.track = v),
          r),
          n,
          pd(t),
        ))),
      i
    );
  }
  return P(
    { enabled: !1, newInst: b, init: g },
    {
      enabled: {
        g: function () {
          return e;
        },
      },
    },
  );
}
var hh, gh, _h, vh, yh, bh, xh, Sh;
function Ch() {
  return (Ch = e(() => {
    (Vs(),
      G(),
      J(),
      Ju(),
      nd(),
      Y(),
      Ed(),
      Lm(),
      ql(),
      il(),
      rh(),
      (hh = 3600),
      (gh = `JavaScript`),
      (_h = 100),
      (vh = `Browser`),
      (yh = `sdkStats`),
      (bh =
        /^(?:[^:]+:\/\/)?(?:france|germany|northeurope|norway|sweden|switzerland|uk|westeurope)/i),
      (xh = { stats: {} }),
      (Sh = { samplingPercentage: _h }));
  }))();
}
function wh(e, t, n) {
  var r = H(null),
    i = H(null),
    a = H(null),
    o,
    s = (e.config.sdkStats && e.config.sdkStats.int) || Th,
    c = t || `unknown`,
    l = n || d(),
    u = !1;
  function d() {
    var t = e.config && e.config.instrumentationKey;
    return jh + (typeof t == `string` && t ? t[ea](/-/g, ``) + `.` : ``) + Mh;
  }
  function f() {
    !o && !u && (o = Nt(b, s));
  }
  function p(e) {
    var t = e.baseType;
    return (t && Sn(Nh, t) && Nh[t]) || Ah;
  }
  function m(e) {
    return e[_i] === l;
  }
  function h(e) {
    if (!u && e && e.length) {
      for (var t = !1, n = 0; n < e[K]; n++)
        if (!m(e[n])) {
          var i = p(e[n]);
          k(i) || ((r[i] = (r[i] || 0) + 1), (t = !0));
        }
      t && f();
    }
  }
  function g(e, t, n) {
    if (!u && t && t.length && !k(n)) {
      var r = e[n];
      r ||= e[n] = H(null);
      for (var i = !1, a = 0; a < t[K]; a++)
        if (!m(t[a])) {
          var o = p(t[a]);
          k(o) || ((r[o] = (r[o] || 0) + 1), (i = !0));
        }
      i && f();
    }
  }
  function _(e, t, n, r, i) {
    var a = {
      telemetryType: n,
      computeType: `unknown`,
      language: `JavaScript`,
      version: c,
      metricName: e,
    };
    return (
      r && i && (a[i] = r),
      {
        name: l,
        baseType: jm,
        baseData: { name: e, average: t, sampleCount: 1, properties: a },
      }
    );
  }
  function v(e, t) {
    return e === 1 && t ? `` + t : kh;
  }
  function y(t, n, r) {
    for (var i in t)
      if (Sn(t, i)) {
        var a = t[i];
        for (var o in a)
          if (Sn(a, o)) {
            var s = a[o];
            s > 0 && e[gi](_(n, s, o, i, r));
          }
      }
  }
  function b() {
    for (var t in ((o &&= (o[ri](), null)),
    (s = ((e.config && e.config.sdkStats) || {}).int || Th),
    r))
      if (Sn(r, t)) {
        var n = r[t];
        n > 0 && e[gi](_(Eh, n, t));
      }
    (y(i, Dh, `dropCode`),
      y(a, Oh, `retryCode`),
      (r = H(null)),
      (i = H(null)),
      (a = H(null)));
  }
  return {
    eventsSent: h,
    eventsDiscarded: function (e, t, n) {
      var r = v(t, n);
      g(i, e, r);
    },
    eventsRetry: function (e, t) {
      var n = `` + t;
      g(a, e, n);
    },
    flush: b,
    unload: function () {
      ((u = !0), b());
    },
  };
}
var Th, Eh, Dh, Oh, kh, Ah, jh, Mh, Nh;
function Ph() {
  return (Ph = e(() => {
    (G(),
      J(),
      Lm(),
      (Th = 9e5),
      (Eh = `Item_Success_Count`),
      (Dh = `Item_Dropped_Count`),
      (Oh = `Item_Retry_Count`),
      (kh = `CLIENT_EXCEPTION`),
      (Ah = `CUSTOM_EVENT`),
      (jh = `Microsoft.ApplicationInsights.`),
      (Mh = `SdkStats`),
      (Nh = {
        EventData: Ah,
        MetricData: `CUSTOM_METRIC`,
        RemoteDependencyData: `DEPENDENCY`,
        ExceptionData: `EXCEPTION`,
        PageviewData: `PAGE_VIEW`,
        PageviewPerformanceData: `PAGE_VIEW`,
        MessageData: `TRACE`,
        RequestData: `REQUEST`,
        AvailabilityData: `AVAILABILITY`,
        PageActionData: Ah,
        ContentUpdateData: Ah,
        PageUnloadData: Ah,
      }));
  }))();
}
function Fh() {
  return (!dg && (dg = I(uu(`aiEvtPageHide`))), dg.v);
}
function Ih() {
  return (!hg && (hg = I(du(`events`))), hg.v);
}
function Lh(e) {
  return e && e.replace ? e[ea](/^[\s\.]+|(?=[\s\.])[\.\s]+$/g, ``) : e;
}
function Rh(e, t) {
  if (t) {
    var n = ``;
    (B(t)
      ? ((n = ``),
        j(t, function (e) {
          ((e = Lh(e)), e && (e[0] !== `.` && (e = `.` + e), (n += e)));
        }))
      : (n = Lh(t)),
      n && (n[0] !== `.` && (n = `.` + n), (e = (e || ``) + n)));
  }
  var r = gg.exec(e || ``) || [];
  return {
    type: r[1],
    ns: (r[2] || ``)
      .replace(fg, `.`)
      .replace(pg, ``)
      .split(`.`)
      .sort()
      [Bi](`.`),
  };
}
function zh(e, t, n) {
  n === void 0 && (n = !0);
  var r = Ih().get(e, og, {}, n),
    i = r[t];
  return ((i ||= r[t] = []), i);
}
function Bh(e, t, n, r) {
  e &&
    t &&
    t.type &&
    (e[ag] ? e[ag](t[Pa], n, r) : e[ig] && e[ig](tg + t[Pa], n));
}
function Vh(e, t, n, r) {
  var i = !1;
  return (
    e &&
      t &&
      t.type &&
      n &&
      (e[rg]
        ? (e[rg](t[Pa], n, r), (i = !0))
        : e[ng] && (e[ng](tg + t[Pa], n), (i = !0))),
    i
  );
}
function Hh(e, t, n, r) {
  for (var i = t[K]; i--;) {
    var a = t[i];
    a &&
      ((n.ns && n.ns !== a.evtName.ns) ||
        (r && !r(a)) ||
        (Bh(e, a.evtName, a[Na], a.capture), t[ti](i, 1)));
  }
}
function Uh(e, t, n) {
  if (t.type) Hh(e, zh(e, t[Pa]), t, n);
  else {
    var r = Ih().get(e, og, {});
    (A(r, function (r, i) {
      Hh(e, i, t, n);
    }),
      Nn(r).length === 0 && Ih().kill(e, og));
  }
}
function Wh(e, t) {
  var n;
  return (
    t
      ? ((n = B(t) ? [e][Fa](t) : [e, t]), (n = Rh(`xx`, n).ns[$i](`.`)))
      : (n = e),
    n
  );
}
function Gh(e, t, n, r, i) {
  i === void 0 && (i = !1);
  var a = !1;
  if (e)
    try {
      var o = Rh(t, r);
      if (((a = Vh(e, o, n, i)), a && Ih().accept(e))) {
        var s = { guid: mg++, evtName: o, handler: n, capture: i };
        zh(e, o.type)[q](s);
      }
    } catch {}
  return a;
}
function Kh(e, t, n, r, i) {
  if ((i === void 0 && (i = !1), e))
    try {
      var a = Rh(t, r),
        o = !1;
      (Uh(e, a, function (e) {
        return (a.ns && !n) || e.handler === n ? ((o = !0), !0) : !1;
      }),
        o || Bh(e, a, n, i));
    } catch {}
}
function qh(e, t, n) {
  var r = !1,
    i = nr();
  i && ((r = Gh(i, e, t, n)), (r = Gh(i.body, e, t, n) || r));
  var a = tr();
  return (a && (r = Gh(a, e, t, n) || r), r);
}
function Jh(e, t, n) {
  var r = nr();
  r && (Kh(r, e, t, n), Kh(r.body, e, t, n));
  var i = tr();
  i && Kh(i, e, t, n);
}
function Yh(e, t, n, r) {
  var i = !1;
  return (
    t &&
      e &&
      e.length > 0 &&
      j(e, function (e) {
        e && ((n && U(n, e) !== -1) || (i = qh(e, t, r) || i));
      }),
    i
  );
}
function Xh(e, t, n) {
  e &&
    B(e) &&
    j(e, function (e) {
      e && Jh(e, t, n);
    });
}
function Zh(e, t, n) {
  var r = !1;
  return (
    e &&
      ((r = Yh([ug, cg], e, t, n)),
      (r ||= Yh([lg], e, t, n)),
      !r &&
        t &&
        t.length > 0 &&
        (r = Yh([ug, cg], e, null, n) || Yh([lg], e, null, n))),
    r
  );
}
function Qh(e, t) {
  Xh([ug, lg, cg], e, t);
}
function $h(e, t, n) {
  function r(t) {
    var n = tr();
    e && n && n.visibilityState === `hidden` && e(t);
  }
  var i = Wh(Fh(), n),
    a = Yh([cg], e, t, i);
  return (
    (t && U(t, sg) !== -1) || (a = Yh([sg], r, t, i) || a),
    !a && t && (a = $h(e, null, n)),
    a
  );
}
function eg(e, t) {
  var n = Wh(Fh(), t);
  (Xh([cg], e, n), Xh([sg], null, n));
}
var tg, ng, rg, ig, ag, og, sg, cg, lg, ug, dg, fg, pg, mg, hg, gg;
function _g() {
  return (_g = e(() => {
    (G(),
      J(),
      Y(),
      hu(),
      (tg = `on`),
      (ng = `attachEvent`),
      (rg = `addEventListener`),
      (ig = `detachEvent`),
      (ag = `removeEventListener`),
      (og = `events`),
      (sg = `visibilitychange`),
      (cg = `pagehide`),
      (lg = `unload`),
      (ug = `beforeunload`),
      (fg = /\.[\.]+/g),
      (pg = /[\.]+$/),
      (mg = 1),
      (gg = /^([^.]*)(?:\.(.+)|)/));
  }))();
}
function vg(e, t) {
  if (e) for (var n = 0; n < e[K] && !t(e[n], n); n++);
}
function yg(e, t, n, r, i) {
  i >= 0 &&
    i <= 2 &&
    vg(e, function (e, a) {
      var o = e.cbks,
        s = o[Dg[i]];
      if (s) {
        t.ctx = function () {
          return (r[a] = r[a] || {});
        };
        try {
          s[ei](t.inst, n);
        } catch (e) {
          var c = t.err;
          try {
            var l = o[Dg[2]];
            l && ((t.err = e), l[ei](t.inst, n));
          } catch {
          } finally {
            t.err = c;
          }
        }
      }
    });
}
function bg(e) {
  return function () {
    var t = this,
      n = arguments,
      r = e.h,
      i = { name: e.n, inst: t, ctx: null, set: c },
      a = [],
      o = s([i], n);
    i.evt = L(`event`);
    function s(e, t) {
      return (
        vg(t, function (t) {
          e[q](t);
        }),
        e
      );
    }
    function c(e, t) {
      ((n = s([], n)), (n[e] = t), (o = s([i], n)));
    }
    yg(r, i, o, a, 0);
    var l = e.f;
    if (l)
      try {
        i.rslt = l[ei](t, n);
      } catch (e) {
        throw ((i.err = e), yg(r, i, o, a, 3), e);
      }
    return (yg(r, i, o, a, 1), i.rslt);
  };
}
function xg(e, t, n, r) {
  var i = null;
  return (e && (D(e, t) ? (i = e) : n && (i = xg(Zc(e), t, r, !1))), i);
}
function Sg(e, t, n) {
  return e ? wg(e[ao], t, n, !1) : null;
}
function Cg(e, t, n, r) {
  var i = n && n[Eg];
  if (!i) {
    i = { i: 0, n: t, f: n, h: [] };
    var a = bg(i);
    ((a[Eg] = i), (e[t] = a));
  }
  var o = {
    id: i.i,
    cbks: r,
    rm: function () {
      var e = this.id;
      vg(i.h, function (t, n) {
        if (t.id === e) return (i.h[ti](n, 1), 1);
      });
    },
  };
  return (i.i++, i.h[q](o), o);
}
function wg(e, t, n, r, i) {
  if ((r === void 0 && (r = !0), e && t && n)) {
    var a = xg(e, t, r, i);
    if (a) {
      var o = a[t];
      if (typeof o == `function`) return Cg(a, t, o, n);
    }
  }
  return null;
}
function Tg(e, t, n, r, i) {
  if (e && t && n) {
    var a = xg(e, t, r, i) || e;
    if (a) return Cg(a, t, a[t], n);
  }
  return null;
}
var Eg, Dg;
function Og() {
  return (Og = e(() => {
    (co(),
      G(),
      J(),
      il(),
      (Eg = `_aiHooks`),
      (Dg = [`req`, `rsp`, `hkErr`, `fnErr`]));
  }))();
}
function kg() {
  return (kg = e(() => {
    (G(), J());
  }))();
}
function Ag() {}
function jg(e, t, n, r, i, a) {
  if ((a.errorHandlers, n && fr(n) > 0))
    for (var o = n[$i](`.`), s = [], c = 0, l = fr(o); c < l;) {
      var u = o[c];
      if ((s[q](u), c === l - 1)) {
        if (t[u] && t[u].n) return (`` + s[Bi](`.`), { r: 2 });
        if (!t[u] || t[u].d)
          return e.size >= i && !e.has(n)
            ? (`` + i, { r: 1 })
            : ((t[u] = { v: r }), { r: 0, a: !0 });
        var d = t[u].v;
        return ((t[u].v = r), (t[u].d = !1), { r: 0, a: !1, p: d });
      }
      if ((t[u] || (t[u] = { n: {} }), !t[u].n))
        return (`` + s[Bi](`.`), { r: 3 });
      ((t = t[u].n), c++);
    }
  return { r: 4 };
}
function Mg(e, t) {
  if (t && fr(t) > 0) {
    for (var n = 0, r = fr(t); n < r - 1;) {
      var i = t[n++];
      if ((e[i] || (e[i] = { n: {} }), !e[i].n)) return { d: !1 };
      e = e[i].n;
    }
    var a = t[r - 1];
    if (e[a] && !e[a].d && !e[a].n) {
      var o = e[a].v;
      return ((e[a].d = !0), (e[a].v = void 0), { d: !0, p: o });
    }
    if (!e[a] || !e[a].d) return ((e[a] = { d: !0 }), { d: !0 });
  }
  return { d: !1 };
}
function Ng(e, t, n, r, i, a, o, s) {
  var c;
  if (t && fr(t) > 0) {
    var l = void 0,
      d = i,
      f = Ar(t, `.`),
      p = fr(f),
      m = 0;
    if (n == 0 || n === 2 || u(n)) {
      for (; d && m < p;) {
        var h = f[m++],
          g = d[h];
        if (g && m >= p) {
          l = g;
          break;
        }
        if (!g || !g.n) break;
        d = g.n;
      }
      l && (c = { c: e, k: t, n: l, v: l.d ? void 0 : l.v, s: 0, e: !l.d });
    }
    if (!c && (n === 1 || u(n))) {
      var _ = zg(t, a, o);
      _ && (c = { c: e, k: t, n: null, v: _.v, s: 1, e: !0 });
    }
  }
  return r(c);
}
function Pg(e, t, n) {
  var r = 0,
    i = [];
  return (
    qe(
      Ig(
        e,
        function (e, t, n) {
          return e + t;
        },
        void 0,
        n || t,
      ),
      function (e) {
        U(i, e) === -1 && (i[q](e), r++);
      },
    ),
    r
  );
}
function Fg(e, t) {
  var n;
  if (e) {
    var r = Nn(e);
    fr(r) > 0 && (n = { p: t, n: e, k: r, i: -1 });
  }
  return n;
}
function Ig(e, t, n, r, i) {
  var a = [],
    o = r ? [] : void 0,
    s,
    c,
    l = Fg(e, ``),
    u,
    d,
    f = { v: void 0, n: p };
  r && (Wg(r) ? (u = r) : g(r) && (d = r));
  function p() {
    for (var e = ``, n, r, p = 0; l;)
      if ((l.i++, l.i < fr(l.k))) {
        var m = l.k[l.i],
          h = l.n[m];
        if (h) {
          if (h.n) (a[q](l), (l = Fg(h.n, l.p + m + `.`)), (l ||= a.pop()));
          else {
            var g = l.p + m;
            if ((o && U(o, g) === -1 && o[q](g), !h.d || i)) {
              ((e = l.p), (n = m), (r = h), (p = h.d ? 2 : 0));
              break;
            }
          }
        }
      } else l = a.pop();
    if (!r && d)
      for (s ||= { p: ``, n: void 0, k: Nn(d), i: -1 }; s.i < fr(s.k) - 1;) {
        s.i++;
        var m = s.k[s.i];
        if (U(o, m) === -1) {
          (o[q](m), (n = m), (r = { v: d[m] }), (p = 1));
          break;
        }
      }
    return (
      !r &&
        u &&
        ((c ||= u[Ua]()),
        qe(c, function (e) {
          var t = e[0];
          if (U(o, t) === -1)
            return (o[q](t), (n = t), (r = { v: e[1] }), (p = 1), -1);
        })),
      r && (f.v = t(e, n, r, p)),
      !r
    );
  }
  return Ze(f);
}
function Lg(e, t, n, r, i) {
  var a = H(null),
    o;
  if (
    (i && N(a, `#id`, { v: e.id, w: !1 }),
    qe(
      Ig(
        t,
        function (e, t, n, r) {
          return { n: e + t, v: n.v, d: n.d, s: r };
        },
        n,
        i ? null : r,
        i ? 2 : void 0,
      ),
      function (e) {
        var t = a,
          n = e.n;
        (e.d && (o || ((o = H(null)), N(a, Kg, { v: o, w: !1 })), (t = o)),
          t && !(n in t) && (t[n] = e.v));
      },
    ),
    r && i)
  ) {
    var s;
    (Wg(r)
      ? (s = r._attributes)
      : ((s = H(null)),
        A(r, function (e, t) {
          s[e] = t;
        })),
      N(a, Gg, { v: s, w: !1 }));
  }
  return a;
}
function Rg(e, t) {
  e &&
    j(e, function (e) {
      a(e.cb, [t]);
    });
}
function zg(e, t, n) {
  if (t && t.has(e)) return { v: t.get(e) };
  if (n && e in n) return { v: n[e] };
}
function Bg(e, t) {
  var n = { cb: t };
  e[q](n);
  var r = {
    rm: function () {
      if (e && n) {
        var t = U(e, n);
        (t >= 0 && e[ti](t, 1), (n.cb = null), (n = null), (r.rm = Ag));
      }
    },
  };
  return r;
}
function Vg(e, t, n, r) {
  var i = e.traceCfg || {},
    a = null,
    o = null,
    s = null,
    c = (i.generalLimits || {}).attributeCountLimit || 128,
    l,
    u,
    d = 0,
    f = null,
    p = null,
    m = null,
    h = null,
    _ = t || ``;
  (r && (c = r.attributeCountLimit || c),
    Wg(n) ? (f = n) : g(n) && (p = n),
    (n = null));
  var v = p || f,
    y = {
      id: (_ || ``) + `.` + qg++,
      size: 0,
      droppedAttributes: 0,
      attributes: void 0,
      clear: function () {
        ((h &&= (h.rm(), null)),
          (a || f || p) && Rg(m, { frm: y.id, op: 0 }),
          (a = null),
          (o = null),
          (s = null),
          (l = null),
          (u = null),
          (d = 0),
          (v = null),
          (f = null),
          (p = null));
      },
      get: function (t, n) {
        return Ng(
          y,
          t,
          n,
          function (e) {
            return e ? e.v : void 0;
          },
          a,
          f,
          p,
          e,
        );
      },
      has: function (t, n) {
        return Ng(
          y,
          t,
          n,
          function (e) {
            return e ? e.e || n === 2 : !1;
          },
          a,
          f,
          p,
          e,
        );
      },
      set: function (t, n) {
        a ||= H(null);
        var r = jg(y, a, t, n, c, e);
        if (r.r === 0) {
          ((o = null), (l = null), (u = null));
          var i = r.a ? 2 : 1,
            h = r.p;
          if (i === 2) {
            var g = zg(t, f, p);
            g && ((i = 1), (h = g.v));
          }
          In(n, h) || Rg(m, { frm: y.id, op: i, k: t, prev: h, val: n });
        } else
          r.r === 1 &&
            ((s = null), d++, Rg(m, { frm: y.id, op: 4, k: t, val: n }));
        return r.r === 0;
      },
      del: function (t) {
        return Ng(
          y,
          t,
          void 0,
          function (e) {
            if (e) {
              a ||= H(null);
              var n = Mg(a, t[$i](`.`));
              return (
                n.d && ((o = null), (l = null), (u = null)),
                Rg(m, { frm: y.id, op: 3, k: t, prev: e.v }),
                n.d
              );
            }
            return !1;
          },
          a,
          f,
          p,
          e,
        );
      },
      keys: function () {
        return Ig(
          a,
          function (e, t, n, r) {
            return e + t;
          },
          e,
          v,
        );
      },
      entries: function () {
        return Ig(
          a,
          function (e, t, n, r) {
            return [e + t, n.v, r];
          },
          e,
          v,
        );
      },
      values: function () {
        return Ig(
          a,
          function (e, t, n, r) {
            return n.v;
          },
          e,
          v,
        );
      },
      forEach: function (t) {
        qe(
          Ig(
            a,
            function (e, n, r, i) {
              return (t(e + n, r.v, i), !0);
            },
            e,
            v,
          ),
          Ag,
        );
      },
      child: function (t, n) {
        var i = (t || `child`) + (n ? `<-@[` : `<=[`) + y.id + `]`;
        return n ? Ug(e, i, y, r) : Vg(e, i, y, r);
      },
      listen: function (e) {
        return ((m ||= []), Bg(m, e));
      },
    };
  function b(e) {
    var t = !0;
    (e.op === 2 || e.op === 1 || e.op === 3
      ? ((o = null),
        (l = null),
        (u = null),
        Ng(
          y,
          e.k,
          2,
          function (e) {
            t = !e || !e.n;
          },
          a,
        ))
      : e.op === 0
        ? ((o = null), (l = null), (u = null), (t = !0))
        : e.op === 4 && ((t = !0), (s = null)),
      t && Rg(m, e));
  }
  return (
    f && z(f.listen) && (h = f.listen(b)),
    P(y, {
      size: {
        g: function () {
          return ((o ||= I(Pg(a, p, f))), o.v);
        },
      },
      droppedAttributes: {
        g: function () {
          return ((s ||= I((f ? f.droppedAttributes : 0) + d)), s.v);
        },
      },
      attributes: {
        g: function () {
          return ((l ||= I(Lg(y, a, e, v))), l.v);
        },
      },
      _attributes: {
        g: function () {
          return ((u ||= I(Lg(y, a, e, v, !0))), u.v);
        },
      },
    })
  );
}
function Hg(e, t) {
  Wg(t)
    ? t.forEach(function (t, n, r) {
        e.set(t, n);
      })
    : t &&
      (z(t.entries)
        ? qe(t[Ua](), function (t) {
            e.set(t[0], t[1]);
          })
        : A(t, function (t, n) {
            e.set(t, n);
          }));
}
function Ug(e, t, n, r) {
  var i = Vg(e, t, n, r);
  return (
    n.listen(function (e) {
      if (e.op === 0)
        qe(n[Ua](), function (e) {
          var t = e[0];
          !i.has(t, 2) && n.has(t) && i.set(t, e[1]);
        });
      else if (e.op === 2) {
        var t = e.k;
        i.has(t, 0) || i.del(t);
      } else if (e.op === 1 || e.op === 3) {
        var t = e.k;
        i.has(t, 2) || i.set(t, e.prev);
      }
    }),
    i
  );
}
function Wg(e) {
  return (
    e &&
    z(e.clear) &&
    z(e.get) &&
    z(e.has) &&
    z(e.set) &&
    z(e.del) &&
    z(e.keys) &&
    z(e.entries) &&
    z(e.forEach) &&
    z(e.values) &&
    z(e.child) &&
    z(e.listen) &&
    (g(e) || z(e)) &&
    `id` in e &&
    `size` in e &&
    `droppedAttributes` in e &&
    `attributes` in e
  );
}
var Gg, Kg, qg;
function Jg() {
  return (Jg = e(() => {
    (G(),
      J(),
      Y(),
      kg(),
      (Gg = `~[[inherited]]`),
      (Kg = `~[[deleted]]`),
      (qg = 0));
  }))();
}
function Yg(e) {
  return e === `number` || e === `boolean` || e === `string`;
}
function Xg(e) {
  var t,
    n = !0;
  return (
    j(e, function (e) {
      if (e !== null) {
        var r = typeof e;
        t ? (n = t === r) : ((n = Yg(r)), (t = r));
      }
      if (!n) return -1;
    }),
    n
  );
}
function Zg(e) {
  var t = e === null || Yg(typeof e);
  return (e && B(e) && (t = Xg(e)), t);
}
function Qg() {
  return (Qg = e(() => {
    G();
  }))();
}
function $g() {
  w(`HrTime is not mutable`);
}
function e_() {
  return ((g_ ||= I(m_)), g_);
}
function t_() {
  if (!__) {
    var e = 0,
      t = Tt();
    (t &&
      ((e = t.timeOrigin),
      _n(e) || (e = t.timing && t.timing.fetchStart),
      !_n(e) && t.now && (e = t.now())),
      (__ = I({ to: e, hr: o_(e) })));
  }
  return __;
}
function n_(e) {
  function t() {
    return `[` + e[0] + `, ` + e[1] + `]`;
  }
  return (kc(e, t), Pn(e));
}
function r_(e) {
  var t = [0, 0],
    n = { v: $g, w: !1, e: !1 };
  return (
    P(t, {
      0: {
        l: je(function () {
          return pr(e / m_);
        }),
      },
      1: {
        l: je(function () {
          return e % m_;
        }),
      },
      push: n,
      pop: n,
      shift: n,
      unshift: n,
      splice: n,
      sort: n,
      reverse: n,
      fill: n,
      copyWithin: n,
    }),
    n_(t)
  );
}
function i_(e, t) {
  return n_([e, t]);
}
function a_() {
  return r_(0);
}
function o_(e) {
  var t;
  if (e > 0) {
    var n = pr(e),
      r = e - n,
      i = pr(n / h_),
      a = (n % h_) * p_ + Nr(r * p_),
      o = i;
    (a >= m_ && (o++, (a -= m_)), (t = i_(o, a)));
  }
  return t || a_();
}
function s_(e) {
  var t = o_(_n(e) ? e : Et());
  return (Tt() && (t = f_((__ || t_()).v.hr, t)), t);
}
function c_(e) {
  var t;
  return (
    d_(e)
      ? (t = i_(e[0], e[1]))
      : _n(e)
        ? (t = e < (__ || t_()).v.to ? s_(e) : o_(e))
        : gn(e)
          ? (t = o_(e.getTime()))
          : w(`Invalid input type`),
    t
  );
}
function l_(e, t) {
  var n = t[0] - e[0],
    r = t[1] - e[1];
  if (r < 0) {
    var i = n - 1;
    return ((r += (g_ || e_()).v), i_(i, r));
  }
  return i_(n, r);
}
function u_(e) {
  return e[0] * h_ + Math.round(e[1] / p_);
}
function d_(e) {
  return B(e) && e.length === 2 && _n(e[0]) && _n(e[1]);
}
function f_(e, t) {
  var n = e[0] + t[0],
    r = e[1] + t[1],
    i = g_ || e_();
  return r >= i.v ? ((r -= i.v), i_(n + 1, r)) : i_(n, r);
}
var p_, m_, h_, g_, __;
function v_() {
  return (v_ = e(() => {
    (G(), J(), il(), (p_ = 1e6), (m_ = 1e9), (h_ = 1e3));
  }))();
}
function y_(e, t, n) {
  var r = e.api.cfg,
    i = Et(),
    a = e[Ii],
    o,
    s = !1;
  r.errorHandlers;
  var c = je(function () {
      return f(e.startTime) ? s_(i) : c_(e[Aa]);
    }),
    l,
    u,
    d,
    p = 0,
    m = null,
    h = e.isRecording !== !1;
  r.traceCfg && r.traceCfg.suppressTracing && (h = !1);
  var g = t || ``;
  h &&
    (o = je(function () {
      return Vg(r, g, e[ka]);
    }));
  function _(e, t) {
    return (s && `` + a[li] + a[ui] + e + (t ? ` - ` + t : ``), s);
  }
  function v() {
    return `ReadableSpan ("` + g + `")`;
  }
  var y = Ac(
    {
      spanContext: function () {
        return a;
      },
      setAttribute: function (e, t) {
        var n;
        return (
          t !== null && !_(`setAttribute`) && h
            ? (!e || e.length === 0
                ? (n = `Invalid attribute key: ` + S(e))
                : Zg(t) || (n = `Invalid attribute value: ` + S(t)),
              n ? p++ : o ? o.v.set(e, t) : p++)
            : p++,
          y
        );
      },
      setAttributes: function (e) {
        return (
          !_(`setAttributes`) && h && o ? Hg(o.v, e) : (p += Nn(e).length || 0),
          y
        );
      },
      setStatus: function (e) {
        return (
          _(`setStatus`) ||
            ((d = e),
            f(d) || f(d.message) || R(d.message) || (d[Wi] = S(d[Wi]))),
          y
        );
      },
      updateName: function (e) {
        return (!_(`updateName`) && !In(g, e) && ((g = e), jc(y, v())), y);
      },
      end: function (t) {
        var n;
        if (!_(`end`, `You can only call end once`))
          try {
            if (!f(t)) ((l = c_(t)), (u = l_(c.v, l)), (n = u_(u)));
            else {
              var r = Et();
              ((n = r - i), (u = o_(n)), (l = s_(r)));
            }
            (n < 0 && ((u = a_()), (l = c.v)), e.onEnd && e.onEnd(y));
          } finally {
            s = !0;
          }
      },
      isRecording: function () {
        return h && !s;
      },
      recordException: function (t, n) {
        _(`recordException`) ||
          (e.onException ? e.onException(y, t, n) : `` + S(t));
      },
    },
    v(),
  );
  return (
    P(y, {
      name: {
        g: function () {
          return g;
        },
      },
      kind: { v: n || 0 },
      startTime: {
        g: function () {
          return c.v;
        },
      },
      endTime: {
        g: function () {
          return l;
        },
      },
      status: {
        g: function () {
          return d || { code: 0 };
        },
      },
      attributes: {
        g: function () {
          return o ? o.v[ka] : Pn({});
        },
      },
      attribContainer: {
        g: function () {
          return (!o && !m && (m = Vg(r, g)), o ? o.v : m);
        },
      },
      links: {
        g: function () {
          return [];
        },
      },
      events: {
        g: function () {
          return [];
        },
      },
      duration: {
        g: function () {
          return u || a_();
        },
      },
      ended: {
        g: function () {
          return s;
        },
      },
      droppedAttributesCount: {
        g: function () {
          return o ? o.v.droppedAttributes : p;
        },
      },
      parentSpanContext: {
        l: je(function () {
          return e ? e[Li] : void 0;
        }),
      },
      parentSpanId: {
        l: je(function () {
          var t = void 0;
          if (e) {
            var n = e[Li];
            t = n ? n[ui] : void 0;
          }
          return t;
        }),
      },
    }),
    y
  );
}
function b_() {
  return (b_ = e(() => {
    (G(), J(), Y(), Qg(), kg(), v_(), il(), Jg());
  }))();
}
function x_(e, t, n, r, i) {
  var a = {
    api: null,
    createSpan: function (t, a, o) {
      var s, c;
      (a && a.root
        ? (s = Cp())
        : ((s = Cp(o || e.getTraceCtx())), s.parentCtx && (c = s.parentCtx)),
        (s[ui] = Wn(Yd(), 0, 16)));
      var l = {
        api: n,
        spanContext: s,
        attributes: a ? a[ka] : void 0,
        startTime: a ? a[Aa] : void 0,
        isRecording: !a || a.recording !== !1,
        onEnd: r,
        onException: i,
      };
      return (
        c && N(l, `parentSpanContext`, { v: c, w: !1 }), y_(l, t, a?.kind || 0)
      );
    },
    getProviderId: function () {
      return t;
    },
    isAvailable: function () {
      return !!r;
    },
  };
  return (N(a, `api`, { v: n, w: !1 }), a);
}
function S_() {
  return (S_ = e(() => {
    (G(), J(), Tp(), Xd(), b_());
  }))();
}
function C_(e, t, n, r) {
  var i = !1;
  try {
    var a = Se(t, n || e, r);
    return _(a)
      ? ((i = !0),
        ss(a, function () {
          e && e.restore();
        }))
      : a;
  } finally {
    e && !i && e.restore();
  }
}
function w_(e, t, n, r) {
  var i = e[Fi](t);
  return C_(i, n, r, [i][Fa](Ye(arguments, 4)));
}
function T_(e, t, n, r, i) {
  var a = null,
    o,
    s = i;
  z(n) ? (o = n) : ((a = n), (o = r), (s = i || r));
  var c = e.startSpan(t, a),
    l = !1;
  try {
    var u = w_(e, c, function (e) {
      return Se(o, s, [e]);
    });
    return _(u)
      ? ((l = !0),
        os(
          u,
          function (e) {
            return (c && c.end(), e);
          },
          function (e) {
            throw (
              c &&
                (c.setStatus({
                  code: e ? 2 : 1,
                  message: e ? e.message || e : void 0,
                }),
                c.end()),
              e
            );
          },
        ))
      : u;
  } catch (e) {
    throw (
      c && c.setStatus({ code: e ? 2 : 1, message: e ? e[Wi] : void 0 }), e
    );
  } finally {
    !l && c && c.end();
  }
}
function E_(e) {
  return e ? nf(e.traceId) && rf(e.spanId) : !1;
}
function D_(e, t) {
  return (Sp(t) || (t = Cp(t)), O_(e, `wrapped("` + t[ui] + `")`, t));
}
function O_(e, t, n) {
  return y_({ api: e, spanContext: Sp(n) ? n : Cp(n), isRecording: !1 }, t, 0);
}
function k_() {
  return (k_ = e(() => {
    (Vs(), G(), J(), Tp(), pf(), b_());
  }))();
}
var A_,
  j_,
  M_,
  N_,
  P_,
  F_,
  I_,
  L_,
  R_,
  z_,
  B_,
  V_,
  H_,
  U_,
  W_,
  G_,
  K_,
  q_,
  J_,
  Y_,
  X_,
  Z_,
  Q_,
  $_,
  e1,
  t1,
  n1,
  r1,
  i1,
  a1,
  o1,
  s1,
  c1,
  l1,
  u1,
  d1,
  f1,
  p1,
  m1,
  h1,
  g1,
  _1,
  v1,
  y1,
  b1,
  x1,
  S1,
  C1,
  w1,
  T1,
  E1,
  D1,
  O1,
  k1,
  A1,
  j1,
  M1,
  N1,
  P1,
  F1,
  I1,
  L1,
  R1,
  z1,
  B1,
  V1,
  H1,
  U1;
function W1() {
  return (W1 = e(() => {
    ((A_ = `Microsoft.ApplicationInsights.`),
      (j_ = `microsoft.`),
      (M_ = `client.`),
      (N_ = `http.`),
      (P_ = `net.`),
      (F_ = `peer.`),
      (I_ = `exception.`),
      (L_ = `enduser.`),
      (R_ = `url.`),
      (z_ = `db.`),
      (B_ = `network.`),
      j_ + ``,
      j_ + ``,
      (V_ = j_ + M_ + `ip`),
      A_ + ``,
      A_ + ``,
      A_ + ``,
      A_ + ``,
      A_ + ``,
      (H_ = L_ + `id`),
      (U_ = L_ + `pseudo_id`),
      (W_ = N_ + `route`),
      (G_ = P_ + F_ + `ip`),
      (K_ = P_ + F_ + `name`),
      (q_ = P_ + `host.ip`),
      (J_ = F_ + `service`),
      (Y_ = N_ + `user_agent`),
      (X_ = N_ + `method`),
      (Z_ = N_ + `url`),
      (Q_ = N_ + `status_code`),
      ($_ = N_ + `route`),
      (e1 = N_ + `host`),
      (t1 = z_ + `system`),
      (n1 = z_ + `statement`),
      (r1 = z_ + `operation`),
      (i1 = z_ + `name`),
      (a1 = `rpc.system`),
      (o1 = `rpc.grpc.status_code`),
      (s1 = I_ + `type`),
      (c1 = I_ + `message`),
      (l1 = I_ + `stacktrace`),
      (u1 = N_ + `scheme`),
      (d1 = N_ + `target`),
      (f1 = N_ + `flavor`),
      (p1 = P_ + `transport`),
      (m1 = P_ + `host.name`),
      (h1 = P_ + `host.port`),
      (g1 = P_ + F_ + `port`),
      (_1 = N_ + `client_ip`),
      (v1 = L_ + `id`),
      (y1 = M_ + `address`),
      (b1 = M_ + `port`),
      (x1 = `server.address`),
      (S1 = `server.port`),
      (C1 = R_ + `full`),
      (w1 = R_ + `path`),
      (T1 = R_ + `query`),
      (E1 = R_ + `scheme`),
      (D1 = `error.type`),
      (O1 = B_ + `local.address`),
      (k1 = B_ + `local.port`),
      (A1 = B_ + `protocol.name`),
      (j1 = B_ + F_ + `address`),
      (M1 = B_ + F_ + `port`),
      (N1 = B_ + `protocol.version`),
      (P1 = B_ + `transport`),
      (F1 = `user_agent.original`),
      (I1 = N_ + `request.method`),
      (L1 = N_ + `response.status_code`),
      (R1 = I_ + `type`),
      (z1 = I_ + `message`),
      (B1 = I_ + `stacktrace`),
      (V1 = L_ + `id`),
      (H1 = L_ + `pseudo_id`),
      (U1 = `synthetic.type`));
  }))();
}
function G1() {
  return ((q1 ||= tt(`OpenTelemetryError`, function (e, t) {})), q1);
}
function K1(e) {
  throw new (G1())(e);
}
var q1;
function J1() {
  return (J1 = e(() => {
    G();
  }))();
}
function Y1(e) {
  var t = e;
  return (
    t || K1(`Must provide an otelApi instance`),
    je(function () {
      return Ac(
        {
          getTracer: we(t.getTracer, t),
          wrapSpanContext: we(D_, void 0, [e]),
          isSpanContextValid: E_,
          getActiveSpan: function () {
            return e.host ? e.host[Pi]() : null;
          },
          setActiveSpan: function (t) {
            return e.host ? e.host[Fi](t) : null;
          },
        },
        `TraceApi`,
      );
    })
  );
}
function X1() {
  return (X1 = e(() => {
    (G(), J(), Y(), il(), J1(), k_());
  }))();
}
function Z1(e, t) {
  return Ac(
    {
      startSpan: function (t, n) {
        return e ? e.startSpan(t, n) : null;
      },
      startActiveSpan: function (t, n, r) {
        var i = null,
          a = null;
        if ((z(n) ? (i = n) : ((a = n), (i = r)), i))
          return T_(e, t, a, function (e) {
            return Se(i, e, [e.span, e]);
          });
      },
    },
    `OTelTracer` + (t ? ` (` + t + `)` : ``),
  );
}
function Q1() {
  return (Q1 = e(() => {
    (G(), Y(), il(), k_());
  }))();
}
function $1(e) {
  var t = {};
  return {
    getTracer: function (n, r) {
      var i = (n || `ai-web`) + `@` + (r || `unknown`);
      return (t[i] || (t[i] = Z1(e)), t[i]);
    },
    forceFlush: function () {},
    shutdown: function () {
      ((t = {}), (e = null));
    },
  };
}
function e0() {
  return (e0 = e(() => {
    Q1();
  }))();
}
function t0(e) {
  var t,
    n = Ac(
      P($1(e[la]), {
        cfg: {
          g: function () {
            return e[la][da];
          },
        },
        trace: {
          g: function () {
            return t.v;
          },
        },
        host: {
          g: function () {
            return e[la];
          },
        },
      }),
      `OTelApi`,
    );
  return ((t = Y1(n)), n);
}
function n0() {
  return (n0 = e(() => {
    (G(), J(), il(), X1(), e0());
  }))();
}
function r0(e) {
  var t = ``;
  if (e && d0(e)) {
    var n = u0(e);
    if (n) t = V(n);
    else {
      var r = p0(e),
        i = m0(e);
      if (r && i) {
        var a = h0(e);
        if (a) t = r + `://` + a + i;
        else {
          var o = _0(e);
          if (o) {
            var s = g0(e);
            if (s) t = r + `://` + s + `:` + o + i;
            else {
              var c = o0(e);
              c && (t = r + `://` + c + `:` + o + i);
            }
          }
        }
      }
    }
  }
  return t;
}
function i0(e) {
  return e.get(b0);
}
function a0(e) {
  return !!i0(e);
}
function o0(e) {
  if (e) return e.get(T0) || e.get(E0);
}
function s0(e) {
  var t;
  if (e) {
    var n = c0(e);
    if ((n && (t = V(n)), !t)) {
      var r = o0(e);
      r && (t = V(r));
    }
  }
  return t;
}
function c0(e) {
  if (e) return e.get(D0) || e.get(O0);
}
function l0(e) {
  if (e) return e.get(k0) || e.get(A0);
}
function u0(e) {
  if (e) return e.get(j0) || e.get(M0);
}
function d0(e) {
  if (e) return e.get(N0) || e.get(P0);
}
function f0(e) {
  if (e) return e.get(F0) || e.get(I0);
}
function p0(e) {
  if (e) return e.get(L0) || e.get(R0);
}
function m0(e) {
  if (e) return e.get(z0) || e.get(B0) || e.get(V0);
}
function h0(e) {
  if (e) return e.get(H0) || e.get(U0);
}
function g0(e) {
  if (e) return e.get(D0) || e.get(W0);
}
function _0(e) {
  if (e) return e.get(G0) || e.get(K0) || e.get(q0);
}
function v0(e) {
  var t;
  if (e) {
    var n = e.get(J0);
    if ((n && (t = V(n)), !t)) {
      var r = h0(e);
      r && (t = V(r));
    }
    if (!t) {
      var i = u0(e);
      i && (t = V(i));
    }
    if (!t) {
      var a = g0(e);
      a && (t = V(a));
    }
    if (!t) {
      var o = o0(e);
      o && (t = V(o));
    }
  }
  return t || ``;
}
function y0(e) {
  return (
    e === `db2` ||
    e === `derby` ||
    e === `mariadb` ||
    e === `mssql` ||
    e === `oracle` ||
    e === `sqlite` ||
    e === `other_sql` ||
    e === `hsqldb` ||
    e === `h2`
  );
}
var b0,
  x0,
  S0,
  C0,
  w0,
  T0,
  E0,
  D0,
  O0,
  k0,
  A0,
  j0,
  M0,
  N0,
  P0,
  F0,
  I0,
  L0,
  R0,
  z0,
  B0,
  V0,
  H0,
  U0,
  W0,
  G0,
  K0,
  q0,
  J0;
function Y0() {
  return (Y0 = e(() => {
    (G(),
      Y(),
      W1(),
      (b0 = `user_agent.synthetic.type`),
      (x0 = `client.`),
      (S0 = `http.`),
      (C0 = `net.`),
      (w0 = `peer.`),
      (T0 = `network.peer.address`),
      (E0 = C0 + w0 + `ip`),
      (D0 = x0 + `address`),
      (O0 = S0 + `client_ip`),
      (k0 = `user_agent.original`),
      (A0 = S0 + `user_agent`),
      (j0 = `url.full`),
      (M0 = S0 + `url`),
      (N0 = S0 + `request.method`),
      (P0 = S0 + `method`),
      (F0 = S0 + `response.status_code`),
      (I0 = S0 + `status_code`),
      (L0 = `url.scheme`),
      (R0 = S0 + `scheme`),
      (z0 = `url.path`),
      (B0 = `url.query`),
      (V0 = S0 + `target`),
      (H0 = `server.address`),
      (U0 = S0 + `host`),
      (W0 = C0 + w0 + `name`),
      (G0 = x0 + `port`),
      (K0 = `server.port`),
      (q0 = C0 + w0 + `port`),
      (J0 = w0 + `service`));
  }))();
}
var Q;
function X0() {
  return (X0 = e(() => {
    (Kr(),
      (Q = Gr({
        requestContextHeader: [0, `Request-Context`],
        requestContextTargetKey: [1, `appId`],
        requestContextAppIdFormat: [2, `appId=cid-v1:`],
        requestIdHeader: [3, `Request-Id`],
        traceParentHeader: [4, `traceparent`],
        traceStateHeader: [5, `tracestate`],
        sdkContextHeader: [6, `Sdk-Context`],
        sdkContextHeaderAppIdRequest: [7, `appId`],
        requestContextHeaderLowerCase: [8, `request-context`],
      })));
  }))();
}
function Z0(e, t, n) {
  var r = t[K],
    i = Q0(e, t);
  if (i.length !== r) {
    for (var a = 0, o = i; n[o] !== void 0;) (a++, (o = Un(i, 0, 147) + sv(a)));
    i = o;
  }
  return i;
}
function Q0(e, t) {
  var n;
  return (
    t &&
      ((t = W(V(t))),
      t.length > 150 &&
        ((n = Un(t, 0, 150)),
        Z(
          e,
          2,
          57,
          `name is too long.  It has been truncated to 150 characters.`,
          { name: t },
          !0,
        ))),
    n || t
  );
}
function $0(e, t, n) {
  n === void 0 && (n = 1024);
  var r;
  return (
    t &&
      ((n ||= 1024),
      (t = W(V(t))),
      t.length > n &&
        ((r = Un(t, 0, n)),
        Z(
          e,
          2,
          61,
          `string value is too long. It has been truncated to ` +
            n +
            ` characters.`,
          { value: t },
          !0,
        ))),
    r || t
  );
}
function ev(e, t, n) {
  return (R(t) && (t = Al(t, n)), ov(e, t, 2048, 66));
}
function tv(e, t) {
  var n;
  return (
    t &&
      t.length > 32768 &&
      ((n = Un(t, 0, 32768)),
      Z(
        e,
        2,
        56,
        `message is too long, it has been truncated to 32768 characters.`,
        { message: t },
        !0,
      )),
    n || t
  );
}
function nv(e, t) {
  var n;
  if (t) {
    var r = `` + t;
    r.length > 32768 &&
      ((n = Un(r, 0, 32768)),
      Z(
        e,
        2,
        52,
        `exception is too long, it has been truncated to 32768 characters.`,
        { exception: t },
        !0,
      ));
  }
  return n || t;
}
function rv(e, t) {
  if (t) {
    var n = {};
    (A(t, function (t, r) {
      if (g(r) && ll())
        try {
          r = ul()[ci](r);
        } catch (t) {
          Z(e, 2, 49, `custom property is not valid`, { exception: t }, !0);
        }
      ((r = $0(e, r, 8192)), (t = Z0(e, t, n)), (n[t] = r));
    }),
      (t = n));
  }
  return t;
}
function iv(e, t) {
  if (t) {
    var n = {};
    (A(t, function (t, r) {
      ((t = Z0(e, t, n)), (n[t] = r));
    }),
      (t = n));
  }
  return t;
}
function av(e, t) {
  return t && ov(e, t, 128, 69)[Ma]();
}
function ov(e, t, n, r) {
  var i;
  return (
    t &&
      ((t = W(V(t))),
      t.length > n &&
        ((i = Un(t, 0, n)),
        Z(
          e,
          2,
          r,
          `input is too long, it has been truncated to ` + n + ` characters.`,
          { data: t },
          !0,
        ))),
    i || t
  );
}
function sv(e) {
  var t = `00` + e;
  return Wn(t, t[K] - 3);
}
function cv() {
  return (cv = e(() => {
    (G(), J(), Ed(), ql());
  }))();
}
function lv(e) {
  var t = gv,
    n = _v,
    r = n[t];
  return (
    hv.createElement
      ? n[t] || (r = n[t] = hv.createElement(`a`))
      : (r = { host: pv(e, !0) }),
    (r.href = e),
    t++,
    t >= n.length && (t = 0),
    (gv = t),
    r
  );
}
function uv(e) {
  var t,
    n = lv(e);
  return (n && (t = n.href), t);
}
function dv(e) {
  var t,
    n = lv(e);
  return (n && (t = n[Sa]), t);
}
function fv(e, t) {
  return e ? e.toUpperCase() + ` ` + t : t;
}
function pv(e, t) {
  var n = mv(e, t) || ``;
  if (n) {
    var r = n[Ha](/(www\d{0,5}\.)?([^\/:]{1,256})(:\d{1,20})?/i);
    if (r != null && r.length > 3 && R(r[2]) && r[2].length > 0)
      return r[2] + (r[3] || ``);
  }
  return n;
}
function mv(e, t) {
  var n = null;
  if (e) {
    var r = e[Ha](/(\w{1,150}):\/\/([^\/:]{1,256})(:\d{1,20})?/i);
    if (
      r != null &&
      r.length > 2 &&
      R(r[2]) &&
      r[2].length > 0 &&
      ((n = r[2] || ``), t && r.length > 2)
    ) {
      var i = (r[1] || ``)[Yr](),
        a = r[3] || ``;
      (((i === `http` && a === `:80`) || (i === `https` && a === `:443`)) &&
        (a = ``),
        (n += a));
    }
  }
  return n;
}
var hv, gv, _v;
function vv() {
  return (vv = e(() => {
    (G(),
      J(),
      Y(),
      (hv = tr() || {}),
      (gv = 0),
      (_v = [null, null, null, null, null]));
  }))();
}
function yv(e) {
  return U(Ev, e[Yr]()) !== -1;
}
function bv(e, t, n) {
  if (!t || (e && e.disableCorrelationHeaders)) return !1;
  if (e && e.correlationHeaderExcludePatterns) {
    for (var r = 0; r < e.correlationHeaderExcludePatterns[K]; r++)
      if (e.correlationHeaderExcludePatterns[r].test(t)) return !1;
  }
  var i = lv(t).host[Yr]();
  if (
    (i &&
      (Pr(i, `:443`) !== -1 || Pr(i, `:80`) !== -1) &&
      (i = (mv(t, !0) || ``)[Yr]()),
    (!e || !e.enableCorsCorrelation) && i && i !== n)
  )
    return !1;
  var a = e && e.correlationHeaderDomains;
  if (a) {
    var o;
    if (
      (j(a, function (e) {
        var t = new RegExp(
          e
            .toLowerCase()
            .replace(/\\/g, `\\\\`)
            .replace(/\./g, `\\.`)
            .replace(/\*/g, `.*`),
        );
        o ||= t.test(i);
      }),
      !o)
    )
      return !1;
  }
  var s = e && e.correlationHeaderExcludedDomains;
  if (!s || s.length === 0) return !0;
  for (var r = 0; r < s[K]; r++)
    if (
      new RegExp(
        s[r]
          .toLowerCase()
          .replace(/\\/g, `\\\\`)
          .replace(/\./g, `\\.`)
          .replace(/\*/g, `.*`),
      ).test(i)
    )
      return !1;
  return i && i.length > 0;
}
function xv(e) {
  if (e) {
    var t = Sv(e, Q[1]);
    if (t && t !== Dv) return t;
  }
}
function Sv(e, t) {
  if (e)
    for (var n = e[$i](`,`), r = 0; r < n[K]; ++r) {
      var i = n[r][$i](`=`);
      if (i.length === 2 && i[0] === t) return i[1];
    }
}
function Cv() {
  var e = Tt();
  if (e && e.now && e.timing) {
    var t = e.now() + e.timing.navigationStart;
    if (t > 0) return t;
  }
  return be();
}
function wv(e, t) {
  var n = null;
  return (e !== 0 && t !== 0 && !f(e) && !f(t) && (n = t - e), n);
}
function Tv(e, t) {
  var n = Cp(t);
  return (
    e &&
      ((n.pageName = e.name || n.pageName || ``),
      (n[li] = e.traceID || n.traceId || ``),
      (n[ui] = e.parentID || n.spanId || ``),
      (n[di] = (f(e.traceFlags) ? n.traceFlags : e.traceFlags) || 0)),
    n
  );
}
var Ev, Dv;
function Ov() {
  return (Ov = e(() => {
    (G(),
      J(),
      nd(),
      Y(),
      Tp(),
      X0(),
      vv(),
      (Ev = [
        $u + ed,
        `https://breeze.aimon.applicationinsights.io` + ed,
        `https://dc-int.services.visualstudio.com` + ed,
      ]),
      (Dv = `cid-v1:`));
  }))();
}
var kv, Av, jv;
function Mv() {
  return (Mv = e(() => {
    (G(),
      J(),
      Ju(),
      Y(),
      Ed(),
      il(),
      su(),
      rh(),
      (kv = `appInsightsThrottle`),
      (Av = `feature-`),
      (jv = (function () {
        function e(e, t) {
          var n = this,
            r,
            i,
            a,
            o,
            s,
            c,
            l,
            u,
            d = !1;
          (h(),
            (n._getDbgPlgTargets = function () {
              return [u];
            }),
            (n.getConfig = function () {
              return a;
            }),
            (n.canThrottle = function (e) {
              var t = k(e);
              return y(g(e), r, t);
            }),
            (n.useFeature = function (t, n, r) {
              return !t || !n || Pc(t, e.config, r) !== !0
                ? null
                : p(t, n, !0, !0, r);
            }),
            (n.isTriggered = function (e) {
              return M(e);
            }),
            (n.isReady = function () {
              return d;
            }),
            (n.flush = function (e) {
              return m(O(e, !1));
            }),
            (n.flushAll = function () {
              try {
                if (u) {
                  var e = !0;
                  return (
                    A(u, function (t) {
                      var n = m(t);
                      e &&= n;
                    }),
                    e
                  );
                }
              } catch {}
              return !1;
            }),
            (n.onReadyState = function (e, t) {
              return (
                t === void 0 && (t = !0),
                (d = f(e) ? !0 : e),
                d && t ? n.flushAll() : null
              );
            }),
            (n.sendMessage = function (e, t, n) {
              return p(
                e,
                function () {
                  E(e, i, t, n);
                },
                !0,
                !1,
              );
            }));
          function p(t, n, a, o, s) {
            if (o && Pc(t + ``, e.config, s) !== !0) return null;
            if (d) {
              var u = g(t, o);
              if (o && !u) return (n(), { isThrottled: !0, throttleNum: 1 });
              if (!D(u)) return null;
              var f = k(t, o),
                p = y(u, r, f),
                m = !1,
                h = 0,
                _ = M(t, o),
                v = O(t, o);
              try {
                p && !_
                  ? ((h = Bn(u.limit.maxSendNumber, f[wa] + 1)),
                    (f[wa] = 0),
                    (m = !0),
                    (c[v] = !0),
                    (f[Ta] = new Date()))
                  : ((c[v] = p), (f[wa] += 1));
                var x = b(t, l, o);
                w(i, x, f);
                for (var S = 0; S < h; S++) n();
              } catch {}
              return { isThrottled: m, throttleNum: h };
            }
            return (
              a &&
                ee(t, o)[q]({
                  key: t,
                  callback: n,
                  isFeature: !!o,
                  sdkDefaultState: s,
                }),
              null
            );
          }
          function m(e) {
            try {
              var t = u[e];
              if (t && t.length > 0) {
                var n = t.slice(0);
                return (
                  (u[e] = []),
                  j(n, function (e) {
                    p(e.key, e.callback, !1, e.isFeature, e.sdkDefaultState);
                  }),
                  !0
                );
              }
            } catch {}
            return !1;
          }
          function h() {
            ((i = pd(e)),
              (c = H(null)),
              (s = H(null)),
              (u = H(null)),
              (a = H(null)),
              (o = H(null)),
              _(109),
              (l = f(t) ? `` : t),
              e.addUnloadHook(
                qu(e[da], function (e) {
                  var t = e.cfg;
                  ((r = Km()),
                    A(t.throttleMgrCfg || {}, function (e, t) {
                      _(e, t, !0);
                      var n = parseInt(e);
                      n + `` === e && _(n, t, !1);
                    }));
                }),
              ));
          }
          function g(t, n) {
            if (n) {
              var r = t + ``,
                i = e[da],
                s = i.throttleMgrCfg && i.throttleMgrCfg[r];
              return (s ? _(r, s, !0) : delete o[r], o[r]);
            }
            return a[+t] || a[109];
          }
          function _(e, t, n) {
            try {
              var r = t || {},
                i = {};
              i[Gs] = !!r[Gs];
              var s = r.interval || {};
              ((i[ca] = v(s)),
                (i.limit = {
                  samplingRate: f(r.limit?.samplingRate) ? 100 : r.limit[Ea],
                  maxSendNumber: r.limit?.maxSendNumber || 1,
                }),
                n ? (o[e + ``] = i) : (a[+e] = i));
            } catch {}
          }
          function v(e) {
            e ||= {};
            var t = e?.monthInterval,
              n = e?.dayInterval,
              r = e?.daysOfMonth && e?.daysOfMonth.length > 0;
            return (
              f(t) &&
                f(n) &&
                ((e.monthInterval = 3), r || (e.daysOfMonth = [28])),
              (e = {
                monthInterval: e?.monthInterval,
                dayInterval: e?.dayInterval,
                daysOfMonth: e?.daysOfMonth,
              }),
              e
            );
          }
          function y(e, t, n) {
            if (e && !e.disabled && t && !f(n)) {
              var r = C(),
                i = n.date,
                a = e[ca],
                o = 1;
              if (a?.monthInterval) {
                var s =
                  (r.getUTCFullYear() - i.getUTCFullYear()) * 12 +
                  r.getUTCMonth() -
                  i.getUTCMonth();
                o = T(a.monthInterval, 0, s);
              }
              var c = 1;
              if (a?.daysOfMonth && a.daysOfMonth.length > 0)
                c = U(a.daysOfMonth, r[Da]());
              else if (a?.dayInterval) {
                var l = pr((r.getTime() - i.getTime()) / 864e5);
                c = T(a.dayInterval, 0, l);
              }
              return o >= 0 && c >= 0;
            }
            return !1;
          }
          function b(e, t, n) {
            return e ? kv + (f(t) ? `` : t) + `-` + (n ? Av : ``) + e : null;
          }
          function x(e) {
            try {
              if (e) {
                var t = new Date();
                return (
                  e.getUTCFullYear() === t.getUTCFullYear() &&
                  e.getUTCMonth() === t.getUTCMonth() &&
                  e.getUTCDate() === t.getUTCDate()
                );
              }
            } catch {}
            return !1;
          }
          function S(e, t, n) {
            try {
              var r = { date: C(), count: 0 };
              if (e) {
                var i = JSON.parse(e);
                return {
                  date: C(i.date) || r.date,
                  count: i.count || r.count,
                  preTriggerDate: i.preTriggerDate ? C(i[Ta]) : void 0,
                };
              }
              return (w(t, n, r), r);
            } catch {}
            return null;
          }
          function C(e) {
            try {
              if (e) {
                var t = new Date(e);
                if (!isNaN(t.getDate())) return t;
              } else return new Date();
            } catch {}
            return null;
          }
          function w(e, t, n) {
            try {
              return Jm(e, t, W(JSON[ci](n)));
            } catch {}
            return !1;
          }
          function T(e, t, n) {
            return e <= 0
              ? 1
              : n >= t && (n - t) % e == 0
                ? pr((n - t) / e) + 1
                : -1;
          }
          function E(e, t, n, r) {
            Z(t, r || 1, e, n);
          }
          function D(e) {
            try {
              return (
                e.limit.samplingRate > 0 && Xl(1e6) <= e.limit.samplingRate
              );
            } catch {}
            return !1;
          }
          function O(e, t) {
            return (t ? Av : ``) + e;
          }
          function k(e, t) {
            try {
              var n = O(e, t),
                r = s[n];
              if (!r) {
                var a = b(e, l, t);
                ((r = S(qm(i, a), i, a)), (s[n] = r));
              }
              return s[n];
            } catch {}
            return null;
          }
          function M(e, t) {
            var n = O(e, t),
              r = !1,
              i = k(e, t);
            return (i && (r = x(i[Ta])), (c[n] = r), r);
          }
          function ee(e, t) {
            u ||= H(null);
            var n = O(e, t);
            return (f(u[n]) && (u[n] = []), u[n]);
          }
        }
        return e;
      })()));
  }))();
}
function Nv(e) {
  if (!e) return {};
  var t = e[$i](Pv),
    n = mr(
      t,
      function (e, t) {
        var n = t[$i](Fv);
        if (n.length === 2) {
          var r = n[0][Yr]();
          e[r] = n[1];
        }
        return e;
      },
      {},
    );
  if (Nn(n).length > 0) {
    if (n.endpointsuffix) {
      var r = n.location ? n.location + `.` : ``;
      n[Ia] = n.ingestionendpoint || `https://` + r + `dc.` + n.endpointsuffix;
    }
    ((n[Ia] = n.ingestionendpoint || `https://dc.services.visualstudio.com`),
      Fr(n.ingestionendpoint, `/`) && (n[Ia] = n[Ia].slice(0, -1)));
  }
  return n;
}
var Pv, Fv;
function Iv() {
  return (Iv = e(() => {
    (G(), J(), nd(), (Pv = `;`), (Fv = `=`));
  }))();
}
var Lv;
function Rv() {
  return (Rv = e(() => {
    (J(),
      nd(),
      il(),
      cv(),
      (Lv = (function () {
        function e(e, t, n) {
          var r = this,
            i = this;
          ((i.ver = 1),
            (i.sampleRate = 100),
            (i.tags = {}),
            (i[_i] = $0(e, n) || `not_specified`),
            (i[ma] = t),
            (i[yi] = xc(new Date())),
            (i[eo] = {
              time: 1,
              iKey: 1,
              name: 1,
              sampleRate: function () {
                return r.sampleRate === 100 ? 4 : 1;
              },
              tags: 1,
              data: 1,
            }));
        }
        return e;
      })()));
  }))();
}
function zv(e) {
  return `Microsoft.ApplicationInsights.{0}.` + e;
}
var Bv, Vv, Hv, Uv, Wv, Gv, Kv, qv;
function Jv() {
  return (Jv = e(() => {
    ((Bv = zv(`Event`)),
      (Vv = zv(`Exception`)),
      (Hv = zv(`Metric`)),
      (Uv = zv(`Pageview`)),
      (Wv = zv(`PageviewPerformance`)),
      (Gv = zv(`RemoteDependency`)),
      (Kv = zv(`Request`)),
      (qv = zv(`Message`)));
  }))();
}
var Yv;
function Xv() {
  return (Xv = e(() => {
    (J(),
      nd(),
      cv(),
      Lm(),
      Jv(),
      (Yv = (function () {
        function e(e, t, n, r) {
          this.aiDataContract = {
            ver: 1,
            name: 1,
            properties: 0,
            measurements: 0,
          };
          var i = this;
          ((i.ver = 2),
            (i[_i] = $0(e, t) || `not_specified`),
            (i[Oa] = rv(e, n)),
            (i[Wa] = iv(e, r)));
        }
        return ((e.envelopeType = Bv), (e.dataType = km), e);
      })()));
  }))();
}
function Zv(e) {
  return e[ea](/(\(anonymous\))/, `<anonymous>`);
}
function Qv(e) {
  return Pr(e, `[native`) < 0;
}
function $v(e, t) {
  var n = e;
  return (
    n &&
      !R(n) &&
      (JSON && JSON.stringify
        ? ((n = JSON[ci](e)),
          t && (!n || n === `{}`) && (n = z(e.toString) ? e[Ma]() : `` + e))
        : (n = `` + e + ` - (Missing JSON.stringify)`)),
    n || ``
  );
}
function ey(e, t) {
  var n = e;
  return (
    e &&
      (n && !R(n) && (n = e[Py] || e[Fy] || n),
      n && !R(n) && (n = $v(n, !0)),
      e.filename &&
        (n =
          n +
          ` @` +
          (e.filename || ``) +
          `:` +
          (e.lineno || `?`) +
          `:` +
          (e.colno || `?`))),
    t &&
      t !== `String` &&
      t !== `Object` &&
      t !== `Error` &&
      Pr(n || ``, t) === -1 &&
      (n = t + `: ` + n),
    n || ``
  );
}
function ty(e) {
  try {
    if (g(e)) return `hasFullStack` in e && `typeName` in e;
  } catch {}
  return !1;
}
function ny(e) {
  try {
    if (g(e)) return `ver` in e && `exceptions` in e && `properties` in e;
  } catch {}
  return !1;
}
function ry(e) {
  return e && e.src && R(e.src) && e.obj && B(e.obj);
}
function iy(e) {
  var t = e || ``;
  R(t) || (t = R(t[jy]) ? t[jy] : `` + t);
  var n = t[$i](`
`);
  return { src: t, obj: n };
}
function ay(e) {
  for (
    var t = [],
      n = e[$i](`
`),
      r = 0;
    r < n[K];
    r++
  ) {
    var i = n[r];
    (n[r + 1] && ((i += `@` + n[r + 1]), r++), t[q](i));
  }
  return { src: e, obj: t };
}
function oy(e) {
  var t = null;
  if (e)
    try {
      if (e[jy]) t = iy(e[jy]);
      else if (e[Ay] && e[Ay][jy]) t = iy(e[Ay][jy]);
      else if (e.exception && e.exception[jy]) t = iy(e[sa][jy]);
      else if (ry(e)) t = e;
      else if (ry(e[My])) t = e[My];
      else if (nr() && nr().opera && e[Py]) t = ay(e[Wi]);
      else if (e.reason && e.reason[jy]) t = iy(e[ji][jy]);
      else if (R(e)) t = iy(e);
      else {
        var n = e[Py] || e[Fy] || ``;
        (R(e[Ny]) &&
          (n &&
            (n += `
`),
          (n += ` from ` + e[Ny])),
          n && (t = iy(n)));
      }
    } catch (e) {
      t = iy(e);
    }
  return t || { src: ``, obj: null };
}
function sy(e) {
  var t = ``;
  return (
    e &&
      (t = e.obj
        ? e.obj[Bi](`
`)
        : e.src || ``),
    t
  );
}
function cy(e) {
  var t,
    n = e.obj;
  if (n && n.length > 0) {
    t = [];
    var r = 0,
      i = !1,
      a = 0;
    j(n, function (e) {
      if (i || gy(e)) {
        var n = V(e);
        i = !0;
        var o = _y(n, r);
        o && ((a += o[Ga]), t[q](o), r++);
      }
    });
    var o = 32768;
    if (a > o)
      for (var s = 0, c = t[K] - 1, l = 0, u = s, d = c; s < c;) {
        var f = t[s][Ga],
          p = t[c][Ga];
        if (((l += f + p), l > o)) {
          var m = d - u + 1;
          t[ti](u, m);
          break;
        }
        ((u = s), (d = c), s++, c--);
      }
  }
  return t;
}
function ly(e) {
  var t = ``;
  if (e && ((t = e.typeName || e.name || ``), !t))
    try {
      var n = /function (.{1,200})\(/.exec(e.constructor[Ma]());
      t = n && n.length > 1 ? n[1] : ``;
    } catch {}
  return t;
}
function uy(e) {
  if (e)
    try {
      if (!R(e)) {
        var t = ly(e),
          n = $v(e, !1);
        return (
          (n && n !== `{}`) ||
            (e[Ay] && ((e = e[Ay]), (t = ly(e))), (n = $v(e, !0))),
          Pr(n, t) !== 0 && t !== `String` ? t + `:` + n : n
        );
      }
    } catch {}
  return `` + (e || ``);
}
function dy() {
  var e = this,
    t =
      B(e.parsedStack) &&
      ur(e.parsedStack, function (e) {
        return by(e);
      });
  return {
    id: e.id,
    outerId: e.outerId,
    typeName: e[Ka],
    message: e[Wi],
    hasFullStack: e[Xa],
    stack: e[jy],
    parsedStack: t || void 0,
  };
}
function fy(e, t, n) {
  var r, i, a, o, s, c, l, u;
  if (ty(t))
    ((o = t[Ka]),
      (s = t[Wi]),
      (l = t[jy]),
      (u = t.parsedStack || []),
      (c = t[Xa]));
  else {
    var d = t,
      f = d && d.evt;
    (yn(d) || (d = d[Ay] || f || d),
      (o = $0(e, ly(d)) || `not_specified`),
      (s = tv(e, ey(t || d, o)) || `not_specified`));
    var p = t[My] || oy(t);
    ((u = cy(p)),
      B(u) &&
        ur(u, function (t) {
          ((t[Za] = $0(e, t[Za])), (t[Qa] = $0(e, t[Qa])));
        }),
      (l = nv(e, sy(p))),
      (c = B(u) && u.length > 0),
      n && (n[Ka] = n.typeName || o));
  }
  return (
    (r = {}),
    (r[eo] = Ry),
    (r.id = i),
    (r.outerId = a),
    (r.typeName = o),
    (r.message = s),
    (r[Xa] = c),
    (r.stack = l),
    (r.parsedStack = u),
    (r.toInterface = dy),
    r
  );
}
function py(e, t) {
  var n =
    (B(t.parsedStack) &&
      ur(t.parsedStack, function (e) {
        return vy(e);
      })) ||
    t.parsedStack;
  return fy(e, mo(mo({}, t), { parsedStack: n }));
}
function my(e, t) {
  var n = t[Ha](Dy);
  if (n && n.length >= 4) ((e[Qa] = n[1]), (e[$a] = parseInt(n[2])));
  else {
    var r = t[Ha](Oy);
    r && r.length >= 3
      ? ((e[Qa] = r[1]), (e[$a] = parseInt(r[2])))
      : (e[Qa] = t);
  }
}
function hy(e, t, n) {
  var r = e[Qa];
  (t.fn &&
    n &&
    n.length > t.fn &&
    (t.ln && n.length > t.ln
      ? ((r = W(n[t.fn] || ``)), (e[$a] = parseInt(W(n[t.ln] || ``)) || 0))
      : (r = W(n[t.fn] || ``))),
    r && my(e, r));
}
function gy(e) {
  var t = !1;
  if (e && R(e)) {
    var n = W(e);
    n && (t = Sy.test(n));
  }
  return t;
}
function _y(e, t) {
  var n, r;
  if (e && R(e) && W(e)) {
    r =
      ((n = {}),
      (n[eo] = zy),
      (n.level = t),
      (n.assembly = W(e)),
      (n.method = ky),
      (n.fileName = ``),
      (n.line = 0),
      (n.sizeInBytes = 0),
      n);
    for (var i = 0; i < Iy[K];) {
      var a = Iy[i];
      if (a.chk && !a.chk(e)) break;
      a.pre && (e = a.pre(e));
      var o = e[Ha](a.re);
      if (o && o.length >= a.len) {
        (a.m && (r.method = W(o[a.m] || ky)),
          a.hdl
            ? a.hdl(r, a, o)
            : a.fn &&
              (a.ln
                ? ((r[Qa] = W(o[a.fn] || ``)),
                  (r[$a] = parseInt(W(o[a.ln] || ``)) || 0))
                : my(r, o[a.fn] || ``)));
        break;
      }
      i++;
    }
  }
  return yy(r);
}
function vy(e) {
  var t = {};
  return yy(
    ((t[eo] = zy),
    (t.level = e.level),
    (t.method = e.method),
    (t.assembly = e[Za]),
    (t.fileName = e[Qa]),
    (t.line = e[$a]),
    (t.sizeInBytes = 0),
    t),
  );
}
function yy(e) {
  var t = xy;
  return (
    e &&
      ((t += e.method[K]),
      (t += e.assembly[K]),
      (t += e.fileName[K]),
      (t += e.level.toString()[K]),
      (t += e.line.toString()[K]),
      (e[Ga] = t)),
    e
  );
}
function by(e) {
  return {
    level: e.level,
    method: e.method,
    assembly: e[Za],
    fileName: e[Qa],
    line: e[$a],
  };
}
var xy, Sy, Cy, wy, Ty, Ey, Dy, Oy, ky, Ay, jy, My, Ny, Py, Fy, Iy, Ly, Ry, zy;
function By() {
  return (By = e(() => {
    (go(),
      G(),
      J(),
      nd(),
      cv(),
      Lm(),
      Jv(),
      (xy = 58),
      (Sy =
        /^\s{0,50}(from\s|at\s|Line\s{1,5}\d{1,10}\s{1,5}of|\w{1,50}@\w{1,80}|[^\(\s\n]+:[0-9\?]+(?::[0-9\?]+)?)/),
      (Cy =
        /^(?:\s{0,50}at)?\s{0,50}([^\@\()\s]+)?\s{0,50}(?:\s|\@|\()\s{0,5}([^\(\s\n\]]+):([0-9\?]+):([0-9\?]+)\)?$/),
      (wy =
        /^(?:\s{0,50}at)?\s{0,50}([^\@\()\s]+)?\s{0,50}(?:\s|\@|\()\s{0,5}([^\(\s\n\]]+):([0-9\?]+)\)?$/),
      (Ty =
        /^(?:\s{0,50}at)?\s{0,50}([^\@\()\s]+)?\s{0,50}(?:\s|\@|\()\s{0,5}([^\(\s\n\)\]]+)\)?$/),
      (Ey =
        /(?:^|\(|\s{0,10}[\w\)]+\@)?([^\(\n\s\]\)]+)(?:\:([0-9]+)(?:\:([0-9]+))?)?\)?(?:,|$)/),
      (Dy = /([^\(\s\n]+):([0-9]+):([0-9]+)$/),
      (Oy = /([^\(\s\n]+):([0-9]+)$/),
      (ky = `<no_method>`),
      (Ay = `error`),
      (jy = `stack`),
      (My = `stackDetails`),
      (Ny = `errorSrc`),
      (Py = `message`),
      (Fy = `description`),
      (Iy = [
        { re: Cy, len: 5, m: 1, fn: 2, ln: 3, col: 4 },
        { chk: Qv, pre: Zv, re: wy, len: 4, m: 1, fn: 2, ln: 3 },
        { re: Ty, len: 3, m: 1, fn: 2, hdl: hy },
        { re: Ey, len: 2, fn: 1, hdl: hy },
      ]),
      (Ly = (function () {
        function e(e, t, n, r, i, a) {
          this.aiDataContract = {
            ver: 1,
            exceptions: 1,
            severityLevel: 0,
            properties: 0,
            measurements: 0,
          };
          var o = this;
          ((o.ver = 2),
            ny(t)
              ? ((o[qa] = t.exceptions || []),
                (o[Oa] = t[Oa]),
                (o[Wa] = t[Wa]),
                t.severityLevel && (o[Ja] = t[Ja]),
                t.id && ((o.id = t.id), (t[Oa].id = t.id)),
                t.problemGroup && (o[Ya] = t[Ya]),
                f(t.isManual) || (o.isManual = t.isManual))
              : ((n ||= {}),
                a && (n.id = a),
                (o[qa] = [fy(e, t, n)]),
                (o[Oa] = rv(e, n)),
                (o[Wa] = iv(e, r)),
                i && (o[Ja] = i),
                a && (o.id = a)));
        }
        return (
          (e.CreateAutoException = function (e, t, n, r, i, a, o, s) {
            var c = ly(i || a || e);
            return {
              message: ey(e, c),
              url: t,
              lineNumber: n,
              columnNumber: r,
              error: uy(i || a || e),
              evt: uy(a || e),
              typeName: c,
              stackDetails: oy(o || i || a),
              errorSrc: s,
            };
          }),
          (e.CreateFromInterface = function (t, n, r, i) {
            var a =
              n.exceptions &&
              ur(n.exceptions, function (e) {
                return py(t, e);
              });
            return new e(t, mo(mo({}, n), { exceptions: a }), r, i);
          }),
          (e.prototype.toInterface = function () {
            var e = this,
              t = e.exceptions,
              n = e.properties,
              r = e.measurements,
              i = e.severityLevel,
              a = e.problemGroup,
              o = e.id,
              s = e.isManual;
            return {
              ver: `4.0`,
              exceptions:
                (t instanceof Array &&
                  ur(t, function (e) {
                    return e.toInterface();
                  })) ||
                void 0,
              severityLevel: i,
              properties: n,
              measurements: r,
              problemGroup: a,
              id: o,
              isManual: s,
            };
          }),
          (e.CreateSimpleException = function (e, t, n, r, i, a) {
            var o;
            return {
              exceptions: [
                ((o = {}),
                (o[Xa] = !0),
                (o.message = e),
                (o.stack = i),
                (o.typeName = t),
                o),
              ],
            };
          }),
          (e.envelopeType = Vv),
          (e.dataType = Am),
          (e.formatError = uy),
          e
        );
      })()),
      (Ry = Pn({
        id: 0,
        outerId: 0,
        typeName: 1,
        message: 1,
        hasFullStack: 0,
        stack: 0,
        parsedStack: 2,
      })),
      (zy = Pn({ level: 1, method: 1, assembly: 0, fileName: 0, line: 0 })));
  }))();
}
var Vy;
function Hy() {
  return (Hy = e(() => {
    Vy = (function () {
      function e() {
        ((this.aiDataContract = {
          name: 1,
          kind: 0,
          value: 1,
          count: 0,
          min: 0,
          max: 0,
          stdDev: 0,
        }),
          (this.kind = 0));
      }
      return e;
    })();
  }))();
}
var Uy;
function Wy() {
  return (Wy = e(() => {
    (J(),
      nd(),
      Hy(),
      cv(),
      Lm(),
      Jv(),
      (Uy = (function () {
        function e(e, t, n, r, i, a, o, s, c) {
          this.aiDataContract = { ver: 1, metrics: 1, properties: 0 };
          var l = this;
          l.ver = 2;
          var u = new Vy();
          ((u[wa] = r > 0 ? r : void 0),
            (u.max = isNaN(a) || a === null ? void 0 : a),
            (u.min = isNaN(i) || i === null ? void 0 : i),
            (u[_i] = $0(e, t) || `not_specified`),
            (u[Di] = n),
            (u.stdDev = isNaN(o) || o === null ? void 0 : o),
            (l.metrics = [u]),
            (l[Oa] = rv(e, s)),
            (l[Wa] = iv(e, c)));
        }
        return ((e.envelopeType = Hv), (e.dataType = jm), e);
      })()));
  }))();
}
var Gy;
function Ky() {
  return (Ky = e(() => {
    (J(),
      nd(),
      il(),
      cv(),
      Lm(),
      Jv(),
      (Gy = (function () {
        function e(e, t, n, r, i, a, o) {
          this.aiDataContract = {
            ver: 1,
            name: 0,
            url: 0,
            duration: 0,
            properties: 0,
            measurements: 0,
            id: 0,
          };
          var s = this;
          ((s.ver = 2),
            (s.id = av(e, o)),
            (s.url = ev(e, n)),
            (s[_i] = $0(e, t) || `not_specified`),
            isNaN(r) || (s[ja] = Uc(r)),
            (s[Oa] = rv(e, i)),
            (s[Wa] = iv(e, a)));
        }
        return ((e.envelopeType = Uv), (e.dataType = Mm), e);
      })()));
  }))();
}
var qy;
function Jy() {
  return (Jy = e(() => {
    (J(),
      nd(),
      cv(),
      Lm(),
      Jv(),
      (qy = (function () {
        function e(e, t, n, r, i) {
          this.aiDataContract = {
            ver: 1,
            message: 1,
            severityLevel: 0,
            properties: 0,
          };
          var a = this;
          ((a.ver = 2),
            (t ||= `not_specified`),
            (a[Wi] = tv(e, t)),
            (a[Oa] = rv(e, r)),
            (a[Wa] = iv(e, i)),
            n && (a[Ja] = n));
        }
        return ((e.envelopeType = qv), (e.dataType = Im), e);
      })()));
  }))();
}
var Yy;
function Xy() {
  return (Xy = e(() => {
    (J(),
      nd(),
      cv(),
      Lm(),
      Jv(),
      (Yy = (function () {
        function e(e, t, n, r, i, a, o) {
          this.aiDataContract = {
            ver: 1,
            name: 0,
            url: 0,
            duration: 0,
            perfTotal: 0,
            networkConnect: 0,
            sentRequest: 0,
            receivedResponse: 0,
            domProcessing: 0,
            properties: 0,
            measurements: 0,
          };
          var s = this;
          ((s.ver = 2),
            (s.url = ev(e, n)),
            (s[_i] = $0(e, t) || `not_specified`),
            (s[Oa] = rv(e, i)),
            (s[Wa] = iv(e, a)),
            o &&
              ((s.domProcessing = o.domProcessing),
              (s[ja] = o[ja]),
              (s.networkConnect = o.networkConnect),
              (s.perfTotal = o.perfTotal),
              (s.receivedResponse = o.receivedResponse),
              (s.sentRequest = o.sentRequest)));
        }
        return ((e.envelopeType = Wv), (e.dataType = Nm), e);
      })()));
  }))();
}
var Zy;
function Qy() {
  return (Qy = e(() => {
    (Kr(),
      (Zy = Wr({
        Verbose: 0,
        Information: 1,
        Warning: 2,
        Error: 3,
        Critical: 4,
      })));
  }))();
}
function $y(e) {
  var t = `ai.` + e + `.`;
  return function (e) {
    return t + e;
  };
}
var e2, t2, n2, r2, i2, a2, o2, s2, c2;
function l2() {
  return (l2 = e(() => {
    (go(),
      il(),
      (e2 = $y(`application`)),
      (t2 = $y(`device`)),
      (n2 = $y(`location`)),
      (r2 = $y(`operation`)),
      (i2 = $y(`session`)),
      (a2 = $y(`user`)),
      (o2 = $y(`cloud`)),
      (s2 = $y(`internal`)),
      (c2 = (function (e) {
        lo(t, e);
        function t() {
          return e.call(this) || this;
        }
        return t;
      })(
        Oc({
          applicationVersion: e2(`ver`),
          applicationBuild: e2(`build`),
          applicationTypeId: e2(`typeId`),
          applicationId: e2(`applicationId`),
          applicationLayer: e2(`layer`),
          deviceId: t2(`id`),
          deviceIp: t2(`ip`),
          deviceLanguage: t2(`language`),
          deviceLocale: t2(`locale`),
          deviceModel: t2(`model`),
          deviceFriendlyName: t2(`friendlyName`),
          deviceNetwork: t2(`network`),
          deviceNetworkName: t2(`networkName`),
          deviceOEMName: t2(`oemName`),
          deviceOS: t2(`os`),
          deviceOSVersion: t2(`osVersion`),
          deviceRoleInstance: t2(`roleInstance`),
          deviceRoleName: t2(`roleName`),
          deviceScreenResolution: t2(`screenResolution`),
          deviceType: t2(`type`),
          deviceMachineName: t2(`machineName`),
          deviceVMName: t2(`vmName`),
          deviceBrowser: t2(`browser`),
          deviceBrowserVersion: t2(`browserVersion`),
          locationIp: n2(`ip`),
          locationCountry: n2(`country`),
          locationProvince: n2(`province`),
          locationCity: n2(`city`),
          operationId: r2(`id`),
          operationName: r2(`name`),
          operationParentId: r2(`parentId`),
          operationRootId: r2(`rootId`),
          operationSyntheticSource: r2(`syntheticSource`),
          operationCorrelationVector: r2(`correlationVector`),
          sessionId: i2(`id`),
          sessionIsFirst: i2(`isFirst`),
          sessionIsNew: i2(`isNew`),
          userAccountAcquisitionDate: a2(`accountAcquisitionDate`),
          userAccountId: a2(`accountId`),
          userAgent: a2(`userAgent`),
          userId: a2(`id`),
          userStoreRegion: a2(`storeRegion`),
          userAuthUserId: a2(`authUserId`),
          userAnonymousUserAcquisitionDate: a2(`anonUserAcquisitionDate`),
          userAuthenticatedUserAcquisitionDate: a2(`authUserAcquisitionDate`),
          cloudName: o2(`name`),
          cloudRole: o2(`role`),
          cloudRoleVer: o2(`roleVer`),
          cloudRoleInstance: o2(`roleInstance`),
          cloudEnvironment: o2(`environment`),
          cloudLocation: o2(`location`),
          cloudDeploymentUnit: o2(`deploymentUnit`),
          internalNodeName: s2(`nodeName`),
          internalSdkVersion: s2(`sdkVersion`),
          internalAgentVersion: s2(`agentVersion`),
          internalSnippet: s2(`snippet`),
          internalSdkSrc: s2(`sdkSrc`),
        }),
      )));
  }))();
}
var u2, $;
function d2() {
  return (d2 = e(() => {
    (l2(),
      (u2 = {
        UserExt: `user`,
        DeviceExt: `device`,
        TraceExt: `trace`,
        WebExt: `web`,
        AppExt: `app`,
        OSExt: `os`,
        SessionExt: `ses`,
        SDKExt: `sdk`,
      }),
      ($ = new c2()));
  }))();
}
function f2(e, t, n, r, i, a) {
  ((n = $0(r, n) || `not_specified`),
    (f(e) || f(t) || f(n)) && C(`Input doesn't contain all required fields`));
  var o = ``;
  e.iKey && ((o = e[td]), delete e[td]);
  var s = {
    name: n,
    time: xc(new Date()),
    iKey: o,
    ext: a || {},
    tags: [],
    data: {},
    baseType: t,
    baseData: e,
  };
  return (
    f(i) ||
      A(i, function (e, t) {
        s[ma][e] = t;
      }),
    s
  );
}
function p2() {
  return (p2 = e(() => {
    (G(),
      J(),
      nd(),
      il(),
      cv(),
      (function () {
        function e() {}
        return ((e.create = f2), e);
      })());
  }))();
}
function m2(e) {
  var t = null;
  if (z(Event)) t = new Event(e);
  else {
    var n = tr();
    n && n.createEvent && ((t = n[La](`Event`)), t.initEvent(e, !0, !0));
  }
  return t;
}
function h2() {
  return (h2 = e(() => {
    (G(), J());
  }))();
}
function g2(e, t) {
  Kh(e, null, null, t);
}
function _2(e) {
  var t = tr(),
    n = rr(),
    r = !1,
    i = [],
    a = 1;
  n && !f(n.onLine) && !n.onLine && (a = 2);
  var o = 0,
    s = m(),
    c = Wh(uu(`OfflineListener`), e);
  try {
    if ((d(nr()) && (r = !0), t)) {
      var l = t.body || t;
      l.ononline && d(l) && (r = !0);
    }
  } catch {
    r = !1;
  }
  function d(e) {
    var t = !1;
    return (e && ((t = Gh(e, `online`, _, c)), t && Gh(e, `offline`, v, c)), t);
  }
  function p() {
    return s;
  }
  function m() {
    return o !== 2 && a !== 2;
  }
  function h() {
    var e = m();
    s !== e &&
      ((s = e),
      j(i, function (e) {
        var t = { isOnline: s, rState: a, uState: o };
        try {
          e(t);
        } catch {}
      }));
  }
  function g(e) {
    ((o = e), h());
  }
  function _() {
    ((a = 1), h());
  }
  function v() {
    ((a = 2), h());
  }
  function y() {
    var e = nr();
    if (e && r) {
      if ((g2(e, c), t)) {
        var n = t.body || t;
        u(n.ononline) || g2(n, c);
      }
      r = !1;
    }
  }
  function b(e) {
    return (
      i[q](e),
      {
        rm: function () {
          var t = U(i, e);
          if (t > -1) return i[ti](t, 1);
        },
      }
    );
  }
  return {
    isOnline: p,
    isListening: function () {
      return r;
    },
    unload: y,
    addListener: b,
    setOnlineState: g,
  };
}
function v2() {
  return (v2 = e(() => {
    (G(), J(), _g(), hu());
  }))();
}
var y2, b2, x2;
function S2() {
  return (S2 = e(() => {
    (Jr(),
      Sm(),
      Yp(),
      su(),
      Xd(),
      gf(),
      il(),
      wm(),
      Om(),
      Ch(),
      Ph(),
      G(),
      _g(),
      ql(),
      co(),
      up(),
      Ed(),
      Lp(),
      Tp(),
      Og(),
      Jf(),
      hu(),
      pf(),
      Ju(),
      _c(),
      S_(),
      k_(),
      W1(),
      n0(),
      Jg(),
      v_(),
      Y0(),
      Ov(),
      Mv(),
      Iv(),
      X0(),
      Rv(),
      Xv(),
      By(),
      Wy(),
      Ky(),
      Jy(),
      Xy(),
      Qy(),
      l2(),
      d2(),
      Jv(),
      cv(),
      p2(),
      h2(),
      rh(),
      vv(),
      v2(),
      (y2 = `AppInsightsPropertiesPlugin`),
      (b2 = `AppInsightsChannelPlugin`),
      (x2 = `ApplicationInsightsAnalytics`));
  }))();
}
var C2,
  w2,
  T2,
  E2,
  D2,
  O2,
  k2,
  A2,
  j2,
  M2,
  N2,
  P2,
  F2,
  I2,
  L2,
  R2,
  z2,
  B2,
  V2,
  H2,
  U2,
  W2,
  G2,
  K2,
  q2,
  J2,
  Y2,
  X2,
  Z2,
  Q2,
  $2,
  e4,
  t4,
  n4,
  r4,
  i4,
  a4,
  o4,
  s4,
  c4;
function l4() {
  return (l4 = e(() => {
    ((C2 = `toString`),
      (w2 = `isStorageUseDisabled`),
      (T2 = `_addHook`),
      (E2 = `core`),
      (D2 = `diagLog`),
      (O2 = `track`),
      (k2 = `trackPageView`),
      (A2 = `config`),
      (j2 = `trackPreviousPageVisit`),
      (M2 = `sendPageViewInternal`),
      (N2 = `refUri`),
      (P2 = `startTime`),
      (F2 = `properties`),
      (I2 = `duration`),
      (L2 = `sendPageViewPerformanceInternal`),
      (R2 = `populatePageViewPerformanceEvent`),
      (z2 = `href`),
      (B2 = `sendExceptionInternal`),
      (V2 = `error`),
      (H2 = `CreateAutoException`),
      (U2 = `addTelemetryInitializer`),
      (W2 = `overridePageViewDuration`),
      (G2 = `autoTrackPageVisitTime`),
      (K2 = `isBrowserLinkTrackingEnabled`),
      (q2 = `length`),
      (J2 = `enableAutoRouteTracking`),
      (Y2 = `getTraceCtx`),
      (X2 = `enableUnhandledPromiseRejectionTracking`),
      (Z2 = `autoUnhandledPromiseInstrumented`),
      (Q2 = `getEntriesByType`),
      ($2 = `isPerformanceTimingSupported`),
      (e4 = `getPerformanceTiming`),
      (t4 = `navigationStart`),
      (n4 = `shouldCollectDuration`),
      (r4 = `isPerformanceTimingDataReady`),
      (i4 = `responseStart`),
      (a4 = `loadEventEnd`),
      (o4 = `responseEnd`),
      (s4 = `connectEnd`),
      (c4 = `pageVisitTime`));
  }))();
}
function u4(e, t, n, r) {
  var i,
    a = null,
    o = [],
    s = !1,
    c = !1,
    l;
  n && (l = n.logger);
  function d(e) {
    n && n.flush(e, function () {});
  }
  function p() {
    a ||= Nt(
      function () {
        a = null;
        var e = o.slice(0),
          t = !1;
        ((o = []),
          j(e, function (e) {
            e() ? (t = !0) : o.push(e);
          }),
          o.length > 0 && p(),
          t && d(!0));
      },
      100,
    );
  }
  function m(e) {
    (o.push(e), p());
  }
  return (
    (i = {}),
    (i[k2] = function (i, a) {
      var o = i.name;
      if (f(o) || typeof o != `string`) {
        var p = tr();
        o = i.name = (p && p.title) || ``;
      }
      var h = i.uri;
      if (f(h) || typeof h != `string`) {
        var g = sl();
        h = i.uri = (g && g.href) || ``;
      }
      if ((n && n.config && (h = i.uri = Al(i.uri, n[A2])), !c)) {
        var _ = Tt(),
          v = _ && _.getEntriesByType && _.getEntriesByType(`navigation`);
        if (v && v[0] && !u(_.timeOrigin)) {
          var y = v[0].loadEventStart;
          i[P2] = new Date(_.timeOrigin + y);
        } else {
          var b = (a || i.properties || {}).duration || 0;
          i[P2] = new Date(new Date().getTime() - b);
        }
        c = !0;
      }
      if (!r.isPerformanceTimingSupported())
        (e[M2](i, a),
          d(!0),
          or() ||
            Z(
              l,
              2,
              25,
              `trackPageView: navigation timing API used for calculation of page duration is not supported in this browser. This page view will be collected without duration and timing info.`,
            ));
      else {
        var x = !1,
          C,
          w = r[e4]()[t4];
        w > 0 &&
          ((C = wv(w, +new Date())),
          r.shouldCollectDuration(C) || (C = void 0));
        var T;
        (!f(a) && !f(a.duration) && (T = a[I2]),
          (t || !isNaN(T)) &&
            (isNaN(T) && ((a ||= {}), (a[I2] = C)),
            e[M2](i, a),
            d(!0),
            (x = !0)));
        var E = 6e4;
        ((a ||= {}),
          m(function () {
            var t = !1;
            try {
              if (r.isPerformanceTimingDataReady()) {
                t = !0;
                var n = { name: o, uri: h };
                (r[R2](n),
                  !n.isValid && !x
                    ? ((a[I2] = C), e[M2](i, a))
                    : (x || ((a[I2] = n.durationMs), e[M2](i, a)),
                      (s ||= (e[L2](n, a), !0))));
              } else
                w > 0 &&
                  wv(w, +new Date()) > E &&
                  ((t = !0), x || ((a[I2] = E), e[M2](i, a)));
            } catch (e) {
              Z(
                l,
                1,
                38,
                `trackPageView failed on page load calculation: ` + X(e),
                { exception: S(e) },
              );
            }
            return t;
          }));
      }
    }),
    (i.teardown = function (e, t) {
      if (a) {
        (a.cancel(), (a = null));
        var n = o.slice(0);
        ((o = []),
          j(n, function (e) {
            e();
          }));
      }
    }),
    i
  );
}
function d4() {
  return (d4 = e(() => {
    (S2(), G(), l4());
  }))();
}
function f4() {
  var e = Tt();
  return e && !!e.timing;
}
function p4() {
  var e = Tt();
  return e && e.getEntriesByType && e.getEntriesByType(`navigation`).length > 0;
}
function m4() {
  var e = Tt(),
    t = e ? e.timing : 0;
  return (
    t &&
    t.domainLookupStart > 0 &&
    t.navigationStart > 0 &&
    t.responseStart > 0 &&
    t.requestStart > 0 &&
    t.loadEventEnd > 0 &&
    t.responseEnd > 0 &&
    t.connectEnd > 0 &&
    t.domLoading > 0
  );
}
function h4() {
  return f4() ? Tt().timing : null;
}
function g4() {
  return p4() ? Tt()[Q2](`navigation`)[0] : null;
}
function _4() {
  var e = [...arguments],
    t = (rr() || {}).userAgent,
    n = !1;
  if (t)
    for (var r = 0; r < b4[q2]; r++) n ||= Pr(t.toLowerCase(), b4[r]) !== -1;
  if (n) return !1;
  for (var r = 0; r < e[q2]; r++) if (e[r] < 0 || e[r] >= y4) return !1;
  return !0;
}
function v4(e) {
  var t,
    n = pd(e);
  return (
    (t = {}),
    (t[R2] = function (e) {
      e.isValid = !1;
      var t = g4(),
        r = h4(),
        i = 0,
        a = 0,
        o = 0,
        s = 0,
        c = 0;
      (t || r) &&
        (t
          ? ((i = t[I2]),
            (a = t.startTime === 0 ? t[s4] : wv(t[P2], t[s4])),
            (o = wv(t.requestStart, t[i4])),
            (s = wv(t[i4], t[o4])),
            (c = wv(t.responseEnd, t[a4])))
          : ((i = wv(r[t4], r[a4])),
            (a = wv(r[t4], r[s4])),
            (o = wv(r.requestStart, r[i4])),
            (s = wv(r[i4], r[o4])),
            (c = wv(r.responseEnd, r[a4]))),
        i === 0
          ? Z(n, 2, 10, `error calculating page view performance.`, {
              total: i,
              network: a,
              request: o,
              response: s,
              dom: c,
            })
          : _4(i, a, o, s, c)
            ? i < pr(a) + pr(o) + pr(s) + pr(c)
              ? Z(n, 2, 8, `client performance math error.`, {
                  total: i,
                  network: a,
                  request: o,
                  response: s,
                  dom: c,
                })
              : ((e.durationMs = i),
                (e.perfTotal = e[I2] = Uc(i)),
                (e.networkConnect = Uc(a)),
                (e.sentRequest = Uc(o)),
                (e.receivedResponse = Uc(s)),
                (e.domProcessing = Uc(c)),
                (e.isValid = !0))
            : Z(
                n,
                2,
                45,
                `Invalid page load duration value. Browser perf data won't be sent.`,
                { total: i, network: a, request: o, response: s, dom: c },
              ));
    }),
    (t[e4] = h4),
    (t[$2] = f4),
    (t[r4] = m4),
    (t[n4] = _4),
    t
  );
}
var y4, b4;
function x4() {
  return (x4 = e(() => {
    (S2(),
      G(),
      l4(),
      (y4 = 36e5),
      (b4 = [
        `googlebot`,
        `adsbot-google`,
        `apis-google`,
        `mediapartners-google`,
      ]));
  }))();
}
function S4(e, t) {
  var n = { pageVisitStartTime: be(), pageName: e, pageUrl: t };
  return ((n[c4] = 0), n);
}
function C4(e, t) {
  var n,
    r = `prevPageVisitData`;
  function i(t, n) {
    var i = null;
    try {
      ((i = a()),
        Xm() &&
          (Zm(e, r) != null &&
            C(
              `Cannot call startPageVisit consecutively without first calling stopPageVisit`,
            ),
          Qm(e, r, ul().stringify(S4(t, n)))));
    } catch (t) {
      (hd(e, `Call to restart failed: ` + S(t)), (i = null));
    }
    return i;
  }
  function a() {
    var t = null;
    try {
      if (Xm()) {
        var n = be(),
          i = Zm(e, r);
        i &&
          ll() &&
          ((t = ul().parse(i)), (t[c4] = n - t.pageVisitStartTime), $m(e, r));
      }
    } catch (n) {
      (hd(e, `Stop page visit timer failed: ` + S(n)), (t = null));
    }
    return t;
  }
  return (
    (n = {}),
    (n[j2] = function (n, r) {
      try {
        var a = i(n, r);
        a && t(a.pageName, a.pageUrl, a[c4]);
      } catch (t) {
        hd(
          e,
          `Auto track page visit time failed, metric will not be collected: ` +
            S(t),
        );
      }
    }),
    (n._logger = e),
    (n.pageVisitTimeTrackingHandler = t),
    n
  );
}
function w4() {
  return (w4 = e(() => {
    (S2(), l4());
  }))();
}
function T4(e, t) {
  var n = {},
    r = {
      action: null,
      start: function (t) {
        (n[t] !== void 0 &&
          Z(
            e,
            2,
            62,
            `start was called more than once for this event without calling stop.`,
            { name: t, key: t },
            !0,
          ),
          (n[t] = +new Date()));
      },
      stop: function (t, i, a, o) {
        var s = n[t];
        if (isNaN(s))
          Z(
            e,
            2,
            63,
            `stop was called without a corresponding start.`,
            { name: t, key: t },
            !0,
          );
        else {
          var c = wv(s, +new Date());
          r.action(t, i, c, a, o);
        }
        (delete n[t], (n[t] = void 0));
      },
    };
  return r;
}
function E4() {
  return (E4 = e(() => {
    S2();
  }))();
}
function D4(e, t) {
  e && e.dispatchEvent && t && e.dispatchEvent(t);
}
function O4(e) {
  if (e && e.reason) {
    var t = e.reason;
    return !R(t) && z(t.toString) ? t[C2]() : S(t);
  }
  return e || ``;
}
function k4(e, t) {
  return ((e ||= t), e < P4 && (e = P4), +e);
}
function A4(e) {
  return !isNaN(e) && e > 0 && e <= 100;
}
function j4(e) {
  u(e.isStorageUseDisabled) || (e.isStorageUseDisabled ? Um() : Gm());
}
var M4, N4, P4, F4, I4;
function L4() {
  return (L4 = e(() => {
    (go(),
      is(),
      nd(),
      Lm(),
      S2(),
      G(),
      l4(),
      d4(),
      x4(),
      w4(),
      E4(),
      (N4 = `event`),
      (P4 = 6e4),
      (F4 = le(
        ((M4 = {
          sessionRenewalMs: pc(k4, 18e5),
          sessionExpirationMs: pc(k4, 864e5),
          disableExceptionTracking: hc(),
        }),
        (M4[G2] = hc()),
        (M4[W2] = hc()),
        (M4[X2] = hc()),
        (M4[Z2] = !1),
        (M4.samplingPercentage = mc(A4, 100)),
        (M4[w2] = hc()),
        (M4[K2] = hc()),
        (M4[J2] = hc()),
        (M4.namePrefix = gc()),
        (M4.enableDebug = hc()),
        (M4.disableFlushOnBeforeUnload = hc()),
        (M4.disableFlushOnUnload = hc(!1, `disableFlushOnBeforeUnload`)),
        (M4.expCfg = fc({ inclScripts: !1, expLog: void 0, maxLogs: 50 })),
        (M4.routeTraceStrategy = 0),
        M4),
      )),
      (I4 = (function (e) {
        lo(t, e);
        function t() {
          var n = e.call(this) || this;
          ((n.identifier = x2), (n.priority = 180), (n.autoRoutePVDelay = 500));
          var r, i, a, o, s, c, l, u, d, p, m, h, g, _, v, y, b, x, w, T, E, D;
          return (
            Mo(t, n, function (e, t) {
              var n = t[T2];
              (ae(),
                (e.getCookieMgr = function () {
                  return Cf(e[E2]);
                }),
                (e.processTelemetry = function (t, n) {
                  e.processNext(t, n);
                }),
                (e.trackEvent = function (t, n) {
                  try {
                    var r = f2(t, km, Bv, e[D2](), n);
                    e[E2][O2](r);
                  } catch (e) {
                    ie(
                      2,
                      39,
                      `trackTrace failed, trace will not be collected: ` + X(e),
                      { exception: S(e) },
                    );
                  }
                }),
                (e.startTrackEvent = function (e) {
                  try {
                    r.start(e);
                  } catch (e) {
                    ie(
                      1,
                      29,
                      `startTrackEvent failed, event will not be collected: ` +
                        X(e),
                      { exception: S(e) },
                    );
                  }
                }),
                (e.stopTrackEvent = function (e, t, n) {
                  try {
                    r.stop(e, void 0, t, n);
                  } catch (e) {
                    ie(
                      1,
                      30,
                      `stopTrackEvent failed, event will not be collected: ` +
                        X(e),
                      { exception: S(e) },
                    );
                  }
                }),
                (e.trackTrace = function (t, n) {
                  try {
                    var r = f2(t, Im, qv, e[D2](), n);
                    e[E2][O2](r);
                  } catch (e) {
                    ie(
                      2,
                      39,
                      `trackTrace failed, trace will not be collected: ` + X(e),
                      { exception: S(e) },
                    );
                  }
                }),
                (e.trackMetric = function (t, n) {
                  try {
                    var r = f2(t, jm, Hv, e[D2](), n);
                    e[E2][O2](r);
                  } catch (e) {
                    ie(
                      1,
                      36,
                      `trackMetric failed, metric will not be collected: ` +
                        X(e),
                      { exception: S(e) },
                    );
                  }
                }),
                (e[k2] = function (t, n) {
                  try {
                    var r = t || {};
                    (e.core && e.core.config && (r.uri = Al(r.uri, e[E2][A2])),
                      a[k2](r, mo(mo(mo({}, r.properties), r.measurements), n)),
                      y && s[j2](r.name, r.uri));
                  } catch (e) {
                    ie(
                      1,
                      37,
                      `trackPageView failed, page view will not be collected: ` +
                        X(e),
                      { exception: S(e) },
                    );
                  }
                }),
                (e[M2] = function (t, n, r) {
                  var i = tr();
                  if (
                    (i && (t[N2] = t.refUri === void 0 ? i.referrer : t[N2]),
                    e.core &&
                      e.core.config &&
                      (t.refUri = Al(t.refUri, e[E2][A2])),
                    f(t.startTime))
                  ) {
                    var a = (n || t.properties || {}).duration || 0;
                    t[P2] = new Date(new Date().getTime() - a);
                  }
                  var o = f2(t, Mm, Uv, e[D2](), n, r);
                  (e[E2][O2](o), O());
                }),
                (e[L2] = function (t, n, r) {
                  var i = f2(t, Nm, Wv, e[D2](), n, r);
                  e[E2][O2](i);
                }),
                (e.trackPageViewPerformance = function (t, n) {
                  var r = t || {};
                  try {
                    (o[R2](r), e[L2](r, n));
                  } catch (e) {
                    ie(
                      1,
                      37,
                      `trackPageViewPerformance failed, page view will not be collected: ` +
                        X(e),
                      { exception: S(e) },
                    );
                  }
                }),
                (e.startTrackPage = function (e) {
                  try {
                    if (typeof e != `string`) {
                      var t = tr();
                      e = (t && t.title) || ``;
                    }
                    i.start(e);
                  } catch (e) {
                    ie(
                      1,
                      31,
                      `startTrackPage failed, page view may not be collected: ` +
                        X(e),
                      { exception: S(e) },
                    );
                  }
                }),
                (e.stopTrackPage = function (t, n, r, a) {
                  try {
                    if (typeof t != `string`) {
                      var o = tr();
                      t = (o && o.title) || ``;
                    }
                    if (typeof n != `string`) {
                      var c = sl();
                      n = (c && c.href) || ``;
                    }
                    (e.core && e.core.config && (n = Al(n, e[E2][A2])),
                      i.stop(t, n, r, a),
                      y && s[j2](t, n));
                  } catch (e) {
                    ie(
                      1,
                      32,
                      `stopTrackPage failed, page view will not be collected: ` +
                        X(e),
                      { exception: S(e) },
                    );
                  }
                }),
                (e[B2] = function (t, n, r) {
                  var i = (t && (t.exception || t.error)) ||
                    (yn(t) && t) || {
                      name: t && typeof t,
                      message: t || `not_specified`,
                    };
                  t ||= {};
                  var a = new Ly(
                      e[D2](),
                      i,
                      t.properties || n,
                      t.measurements,
                      t.severityLevel,
                      t.id,
                    ).toInterface(),
                    o = tr();
                  if (o && b?.inclScripts) {
                    var s = sf(o);
                    a[F2].exceptionScripts = JSON.stringify(s);
                  }
                  if (b?.expLog) {
                    var c = b.expLog();
                    c &&
                      c.logs &&
                      B(c.logs) &&
                      (a[F2].exceptionLog = c.logs.slice(0, b.maxLogs).join(`
`));
                  }
                  var l = f2(a, Am, Vv, e[D2](), n, r);
                  e[E2][O2](l);
                }),
                (e.trackException = function (t, n) {
                  t && !t.exception && t.error && (t.exception = t[V2]);
                  try {
                    e[B2](t, n);
                  } catch (e) {
                    ie(
                      1,
                      35,
                      `trackException failed, exception will not be collected: ` +
                        X(e),
                      { exception: S(e) },
                    );
                  }
                }),
                (e._onerror = function (t) {
                  var n = t && t.error,
                    r = t && t.evt;
                  try {
                    if (!r) {
                      var i = nr();
                      i && (r = i[N4]);
                    }
                    var a = (t && t.url) || (tr() || {}).URL,
                      o =
                        t.errorSrc ||
                        `window.onerror@` +
                          a +
                          `:` +
                          (t.lineNumber || 0) +
                          `:` +
                          (t.columnNumber || 0),
                      s = {
                        errorSrc: o,
                        url: a,
                        lineNumber: t.lineNumber || 0,
                        columnNumber: t.columnNumber || 0,
                        message: t.message,
                      };
                    Wc(t.message, t.url, t.lineNumber, t.columnNumber, t.error)
                      ? ee(
                          Ly[H2](
                            `Script error: The browser's same-origin policy prevents us from getting the details of this exception. Consider using the 'crossorigin' attribute.`,
                            a,
                            t.lineNumber || 0,
                            t.columnNumber || 0,
                            n,
                            r,
                            null,
                            o,
                          ),
                          s,
                        )
                      : ((t.errorSrc ||= o),
                        e.trackException(
                          { exception: t, severityLevel: 3 },
                          s,
                        ));
                  } catch (e) {
                    var c = n ? n.name + `, ` + n.message : `null`;
                    ie(
                      1,
                      11,
                      `_onError threw exception while logging error, error will not be collected: ` +
                        X(e),
                      { exception: S(e), errorString: c },
                    );
                  }
                }),
                (e[U2] = function (t) {
                  if (e.core) return e[E2][U2](t);
                  ((c ||= []), c.push(t));
                }),
                (e.initialize = function (n, l, u, d) {
                  if (!e.isInitialized()) {
                    (f(l) && C(`Error initializing`), t.initialize(n, l, u, d));
                    try {
                      ((E = Wh(
                        uu(e.identifier),
                        l.evtNamespace && l.evtNamespace(),
                      )),
                        (c &&=
                          (j(c, function (e) {
                            l[U2](e);
                          }),
                          null)),
                        k(n),
                        (o = v4(e[E2])),
                        (a = u4(e, v.overridePageViewDuration, e[E2], o)),
                        (s = C4(e[D2](), function (e, t, n) {
                          return A(e, t, n);
                        })),
                        (r = T4(e[D2](), `trackEvent`)),
                        (r.action = function (t, n, r, i, a) {
                          ((i ||= {}),
                            (a ||= {}),
                            (i.duration = r[C2]()),
                            e.trackEvent({
                              name: t,
                              properties: i,
                              measurements: a,
                            }));
                        }),
                        (i = T4(e[D2](), `trackPageView`)),
                        (i.action = function (t, n, r, i, a) {
                          (f(i) && (i = {}), (i.duration = r[C2]()));
                          var o = {
                            name: t,
                            uri: n,
                            properties: i,
                            measurements: a,
                          };
                          e[M2](o, i);
                        }),
                        Fe() && (te(), ne()));
                    } catch (t) {
                      throw (e.setInitialized(!1), t);
                    }
                  }
                }),
                (e._doTeardown = function (e, t) {
                  (a && a.teardown(e, t), Kh(window, null, null, E), ae());
                }),
                (e._getDbgPlgTargets = function () {
                  return [D, h];
                }));
              function O() {
                if (e.core) {
                  var t = e[E2].getPlugin(`AjaxDependencyPlugin`);
                  t &&
                    t.plugin &&
                    t.plugin.resetAjaxAttempts &&
                    t.plugin.resetAjaxAttempts();
                }
              }
              function k(t) {
                var n = e.identifier,
                  r = e[E2];
                e[T2](
                  qu(t, function () {
                    ((v = Op(null, t, r).getExtCfg(n, F4)),
                      (h =
                        h ||
                        t.autoExceptionInstrumented ||
                        v.autoExceptionInstrumented),
                      (b = v.expCfg),
                      (y = v[G2]),
                      (x = v.routeTraceStrategy || 0),
                      t.storagePrefix && Wm(t.storagePrefix),
                      j4(v),
                      (l = v[K2]),
                      M());
                  }),
                );
              }
              function A(t, n, r) {
                var i = { PageName: t, PageUrl: n };
                e.trackMetric(
                  {
                    name: `PageVisitTime`,
                    average: r,
                    max: r,
                    min: r,
                    sampleCount: 1,
                  },
                  i,
                );
              }
              function M() {
                if (!u && l) {
                  var t = [`/browserLinkSignalR/`, `/__browserLink/`];
                  (e[T2](
                    e[U2](function (e) {
                      if (l && e.baseType === `RemoteDependencyData`) {
                        var n = e.baseData;
                        if (n) {
                          for (var r = 0; r < t[q2]; r++)
                            if (n.target && Pr(n.target, t[r]) >= 0) return !1;
                        }
                      }
                      return !0;
                    }),
                  ),
                    (u = !0));
                }
              }
              function ee(t, n) {
                var r = f2(t, Am, Vv, e[D2](), n);
                e[E2][O2](r);
              }
              function te() {
                var t = nr(),
                  r = sl(!0);
                (e[T2](
                  qu(v, function () {
                    ((m = v.disableExceptionTracking),
                      m ||
                        h ||
                        v.autoExceptionInstrumented ||
                        (n(
                          Tg(
                            t,
                            `onerror`,
                            {
                              ns: E,
                              rsp: function (t, n, r, i, a, o) {
                                !m &&
                                  t.rslt !== !0 &&
                                  e._onerror(Ly[H2](n, r, i, a, o, t.evt));
                              },
                            },
                            !1,
                          ),
                        ),
                        D++,
                        (h = !0)));
                  }),
                ),
                  P(t, r));
              }
              function ne() {
                var t = nr(),
                  n = sl(!0);
                e[T2](
                  qu(v, function () {
                    if (((d = v[J2] === !0), t && d && !p && Le())) {
                      var e = ir();
                      z(e.pushState) &&
                        z(e.replaceState) &&
                        typeof Event < `u` &&
                        re(t, e, n);
                    }
                  }),
                );
              }
              function re(t, r, i) {
                if (p) return;
                var a = v.namePrefix || ``;
                function o() {
                  d && D4(t, m2(a + `locationchange`));
                }
                function s() {
                  if (
                    (T && (w = T),
                    (T = (i && i.href) || ``),
                    e.core && e.core.config && (T = Al(T, e[E2][A2])),
                    d)
                  ) {
                    var t = void 0;
                    if (e.core && e.core.getTraceCtx) {
                      var n = e[E2][Y2](!1);
                      ((t = n && x === 1 ? Cp(n) : e[E2][Y2](!0)),
                        (t.traceId = Yd()),
                        (t.pageName = $0(e[D2](), t.pageName || `_unknown_`)),
                        e[E2].setTraceCtx(t));
                    }
                    Nt(
                      function (t) {
                        e[k2]({ refUri: t, properties: { duration: 0 } });
                      }.bind(e, w),
                      e.autoRoutePVDelay,
                    );
                  }
                }
                (n(
                  Tg(
                    r,
                    `pushState`,
                    {
                      ns: E,
                      rsp: function () {
                        d &&
                          (D4(t, m2(a + `pushState`)),
                          D4(t, m2(a + `locationchange`)));
                      },
                    },
                    !0,
                  ),
                ),
                  n(
                    Tg(
                      r,
                      `replaceState`,
                      {
                        ns: E,
                        rsp: function () {
                          d &&
                            (D4(t, m2(a + `replaceState`)),
                            D4(t, m2(a + `locationchange`)));
                        },
                      },
                      !0,
                    ),
                  ),
                  Gh(t, a + `popstate`, o, E),
                  Gh(t, a + `locationchange`, s, E),
                  (p = !0));
              }
              function P(t, r) {
                e[T2](
                  qu(v, function () {
                    ((g = v[X2] === !0),
                      (h ||= v.autoUnhandledPromiseInstrumented),
                      g &&
                        !_ &&
                        (n(
                          Tg(
                            t,
                            `onunhandledrejection`,
                            {
                              ns: E,
                              rsp: function (t, n) {
                                g &&
                                  t.rslt !== !0 &&
                                  e._onerror(
                                    Ly[H2](
                                      O4(n),
                                      r ? r[z2] : ``,
                                      0,
                                      0,
                                      n,
                                      t.evt,
                                    ),
                                  );
                              },
                            },
                            !1,
                          ),
                        ),
                        D++,
                        (v[Z2] = _ = !0)));
                  }),
                );
              }
              function ie(t, n, r, i, a) {
                e[D2]().throwInternal(t, n, r, i, a);
              }
              function ae() {
                ((r = null),
                  (i = null),
                  (a = null),
                  (o = null),
                  (s = null),
                  (c = null),
                  (l = !1),
                  (u = !1),
                  (d = !1),
                  (p = !1),
                  (m = !1),
                  (h = !1),
                  (g = !1),
                  (_ = !1),
                  (y = !1),
                  O());
                var t = sl(!0);
                ((w = (t && t.href) || ``),
                  e.core && e.core.config && (w = Al(w, e[E2][A2])),
                  (T = null),
                  (E = null),
                  (v = null),
                  (D = 0),
                  N(e, `config`, {
                    g: function () {
                      return v;
                    },
                  }));
              }
              (N(e, `_pageViewManager`, {
                g: function () {
                  return a;
                },
              }),
                N(e, `_pageViewPerformanceManager`, {
                  g: function () {
                    return o;
                  },
                }),
                N(e, `_pageVisitTimeManager`, {
                  g: function () {
                    return s;
                  },
                }),
                N(e, `_evtNamespace`, {
                  g: function () {
                    return `.` + E;
                  },
                }));
            }),
            n
          );
        }
        return ((t.Version = `3.4.6`), t);
      })(Jp)));
  }))();
}
var R4, z4;
function B4() {
  return (B4 = e(() => {
    ((R4 = `featureOptIn`), (z4 = `scheduleFetchTimeout`));
  }))();
}
function V4(e, t, n, r) {
  try {
    var i = n > r;
    i && (e = null);
    var a = n == 0 ? Ct({}, e) : e;
    return (
      a &&
        t &&
        !i &&
        A(a, function (e) {
          var i = t[e];
          i && (g(a[e]) && g(i) ? (a[e] = V4(a[e], i, ++n, r)) : delete a[e]);
        }),
      a
    );
  } catch {}
  return e;
}
function H4(e, t, n) {
  var r;
  if (!t || !t.enabled) return null;
  var i = (t.featureOptIn || {})[e] || { mode: 1 },
    a = i.mode,
    o = i.onCfg,
    s = i.offCfg,
    c = (n || {})[e] || { mode: 2 },
    l = c.mode,
    u = c.onCfg,
    d = c.offCfg,
    f = !!c.blockCdnCfg,
    p = G4 + e + K4,
    m = G4 + e + q4,
    h = G4 + e + J4,
    g = l,
    _ = u,
    v = d;
  return (
    f ||
      (a === 4 || a === 5
        ? ((g = a == 4 ? 3 : 2), (_ = o || u), (v = s || d))
        : a === 2 || l === 2
          ? ((g = 2), (_ = u || o), (v = d || s))
          : a === 3
            ? ((g = 3), (_ = u || o), (v = d || s))
            : a === 1 && l === 1 && (g = 1)),
    (r = {}),
    (r[p] = g),
    (r[m] = _),
    (r[h] = v),
    r
  );
}
function U4(e, t) {
  try {
    if (!e || !e.enabled) return null;
    if (!e.featureOptIn) return e.config;
    var n = e[R4],
      r = e.config || {};
    return (
      A(n, function (n) {
        var i = H4(n, e, t.config[R4]);
        f(i) ||
          (A(i, function (e, t) {
            wt(r, e, t);
          }),
          W4(n, i, r));
      }),
      r
    );
  } catch {}
  return null;
}
function W4(e, t, n) {
  var r = t[G4 + e + K4],
    i = t[G4 + e + q4],
    a = t[G4 + e + J4],
    o = null;
  (r === 3 && (o = i),
    r === 2 && (o = a),
    o &&
      A(o, function (e, t) {
        wt(n, e, t);
      }));
}
var G4, K4, q4, J4;
function Y4() {
  return (Y4 = e(() => {
    (G(),
      B4(),
      (G4 = `featureOptIn.`),
      (K4 = `.mode`),
      (q4 = `.onCfg`),
      (J4 = `.offCfg`));
  }))();
}
var X4, Z4, Q4, $4, e3, t3, n3;
function r3() {
  return (r3 = e(() => {
    (go(),
      is(),
      nd(),
      S2(),
      Vs(),
      G(),
      Y4(),
      B4(),
      (Z4 = `ai_cfgsync`),
      (Q4 = `GET`),
      ($4 = 18e5),
      (e3 = void 0),
      (t3 = le(
        ((X4 = {
          syncMode: 1,
          blkCdnCfg: e3,
          customEvtName: e3,
          cfgUrl: e3,
          overrideSyncFn: e3,
          overrideFetchFn: e3,
          onCfgChangeReceive: e3,
        }),
        (X4[z4] = $4),
        (X4.nonOverrideConfigs = {
          instrumentationKey: !0,
          connectionString: !0,
          endpointUrl: !0,
        }),
        (X4.enableAjax = !1),
        X4),
      )),
      (n3 = (function (e) {
        lo(t, e);
        function t() {
          var n = e.call(this) || this;
          ((n.priority = 198), (n.identifier = `AppInsightsCfgSyncPlugin`));
          var r,
            i,
            a,
            o,
            s,
            c,
            l,
            u,
            d,
            p,
            m,
            h,
            g,
            _,
            v,
            y,
            b = !1,
            x;
          return (
            Mo(t, n, function (e, t) {
              (n(),
                (e.initialize = function (n, r, i, a) {
                  (t.initialize(n, r, i, a),
                    (o = Wh(
                      uu(e.identifier),
                      r.evtNamespace && r.evtNamespace(),
                    )),
                    S(n));
                }),
                (e.getCfg = function () {
                  return i;
                }),
                (e.pause = function () {
                  ((b = !0), ne());
                }),
                (e.resume = function () {
                  ((b = !1), te());
                }),
                (e.setCfg = function (e) {
                  return C(e);
                }),
                (e.sync = function (e) {
                  return T(e);
                }),
                (e.updateEventListenerName = function (e) {
                  return E(e);
                }),
                (e._doTeardown = function (e, t) {
                  (w(), ne(), n());
                }),
                (e._getDbgPlgTargets = function () {
                  return [u, l, a, d, g];
                }));
              function n() {
                ((i = null),
                  (a = null),
                  (o = null),
                  (s = null),
                  (l = null),
                  (u = null),
                  (g = null),
                  (c = null),
                  (p = null),
                  (m = null),
                  (d = null),
                  (x = !1),
                  (v = null),
                  (y = null),
                  (h = null));
              }
              function S(t) {
                var n = e.identifier,
                  o = e.core;
                (e._addHook(
                  qu(t, function () {
                    r = Op(null, t, o).getExtCfg(n, t3);
                    var e = d;
                    ((d = !!r.blkCdnCfg),
                      (x = !!r.enableAjax),
                      !f(e) && e !== d && (!d && s ? _ && _(s, A, u) : ne()),
                      f(l) && (l = r.syncMode === 2),
                      f(u) && (u = r.syncMode === 1));
                    var c = r.customEvtName || Z4;
                    (a !== c && (l ? E(c) : (w(), (a = c))),
                      f(s) && (s = r.cfgUrl),
                      s || ((i = t), u && T()));
                  }),
                ),
                  (y = r.overrideSyncFn),
                  (v = r.overrideFetchFn),
                  (h = r.onCfgChangeReceive),
                  (g = r.nonOverrideConfigs),
                  (p = r[z4]),
                  (_ = D()),
                  (m = 0),
                  s && !d && _ && _(s, A, u));
              }
              function C(t, n) {
                if (t) {
                  if (((i = t), n && !b)) return T();
                  if (l && !b) return (e.core.updateCfg(t), !0);
                }
                return !1;
              }
              function w() {
                try {
                  var e = Ne();
                  e && Kh(e, null, null, o);
                } catch {}
              }
              function T(e) {
                try {
                  return y && z(y) ? y(i, e) : Dl(a, i, e);
                } catch {}
                return !1;
              }
              function E(e) {
                try {
                  return (w(), e && ((a = e), M()), !0);
                } catch {}
                return !1;
              }
              function D() {
                var e = v;
                return (f(e) && (_l() ? (e = O) : yl() && (e = k)), e);
              }
              function O(e, t, n) {
                var r = Ne(),
                  i = (r && r.fetch) || null;
                if (e && i && z(i))
                  try {
                    var a = { method: Q4 };
                    x || (a[Yu] = !0);
                    var o = new Request(e, a);
                    if (!x)
                      try {
                        o[Yu] = !0;
                      } catch {}
                    as(fetch(o), function (e) {
                      var r = e.value;
                      e.rejected
                        ? j(t, 400)
                        : r.ok
                          ? as(r.text(), function (e) {
                              j(t, r.status, e.value, n);
                            })
                          : j(t, r.status, null, n);
                    });
                  } catch {}
              }
              function k(e, t, n) {
                try {
                  var r = new XMLHttpRequest();
                  (x || (r[Yu] = !0),
                    r.open(Q4, e),
                    (r.onreadystatechange = function () {
                      r.readyState === XMLHttpRequest.DONE &&
                        j(t, r.status, r.responseText, n);
                    }),
                    (r.onerror = function () {
                      j(t, 400);
                    }),
                    (r.ontimeout = function () {
                      j(t, 400);
                    }),
                    r.send());
                } catch {}
              }
              function A(t, n, r) {
                try {
                  if (t >= 200 && t < 400 && n) {
                    m = 0;
                    var i = ul();
                    if (i) {
                      var a = U4(i.parse(n), e.core),
                        o = a && ct(a) && ee(a);
                      o && C(o, r);
                    }
                  } else m++;
                  m < 3 && te();
                } catch {}
              }
              function j(e, t, n, r) {
                try {
                  e(t, n, r);
                } catch {}
              }
              function M() {
                if (l) {
                  var e = Ne();
                  if (e)
                    try {
                      Gh(
                        e,
                        a,
                        function (e) {
                          var t = e && e.detail;
                          if (h && t) h(t);
                          else {
                            var n = t && t.cfg,
                              r = n && ct(n) && ee(n);
                            r && C(r);
                          }
                        },
                        o,
                        !0,
                      );
                    } catch {}
                }
              }
              function ee(e, t) {
                var n = null;
                try {
                  e && (n = V4(e, g, 0, 5));
                } catch {}
                return n;
              }
              function te() {
                !c &&
                  p &&
                  ((c = Nt(function () {
                    ((c = null), _(s, A, u));
                  }, p)),
                  c.unref());
              }
              function ne() {
                (c && c.cancel(), (c = null), (m = 0));
              }
              e.processTelemetry = function (t, n) {
                e.processNext(t, n);
              };
            }),
            n
          );
        }
        return ((t.__ieDyn = 1), t);
      })(Jp)));
  }))();
}
var i3, a3;
function o3() {
  return (o3 = e(() => {
    ((i3 = `zipPayload`), (a3 = `zipPayloadV2`));
  }))();
}
function s3(e) {
  var t = c3.exec(e || ``);
  return !!t && (l3.test(t[1]) || u3.test(t[1]));
}
var c3, l3, u3;
function d3() {
  return (d3 = e(() => {
    ((c3 = /^https:\/\/([a-z0-9.-]+)(?::\d+)?\/v2\/track(?:[?#]|$)/i),
      (l3 =
        /(?:^|\.)(?:dc\.services\.visualstudio\.com|dc\.applicationinsights\.(?:azure\.com|azure\.cn|us))$/i),
      (u3 =
        /\.in\.applicationinsights\.azure\.com$|^(?:breeze\.aimon\.applicationinsights\.io|dc-int\.services\.visualstudio\.com)$/i));
  }))();
}
var f3;
function p3() {
  return (p3 = e(() => {
    f3 = `duration`;
  }))();
}
function m3(e, t) {
  return {
    baseType: e,
    baseData: t,
    aiDataContract: { baseType: 1, baseData: 1 },
  };
}
var h3,
  g3,
  _3,
  v3,
  y3,
  b3,
  x3,
  S3,
  C3,
  w3,
  T3,
  E3,
  D3,
  O3,
  k3,
  A3,
  j3,
  M3,
  N3,
  P3,
  F3,
  I3,
  L3,
  R3,
  z3,
  B3,
  V3,
  H3,
  U3,
  W3,
  G3,
  K3,
  q3,
  J3,
  Y3,
  X3,
  Z3,
  Q3,
  $3,
  e6,
  t6,
  n6,
  r6,
  i6;
function a6() {
  return (a6 = e(() => {
    ((h3 = `tags`),
      (g3 = `deviceType`),
      (_3 = `data`),
      (v3 = `name`),
      (y3 = `traceID`),
      (b3 = `length`),
      (x3 = `stringify`),
      (S3 = `responseCode`),
      (C3 = `toString`),
      (w3 = `enqueue`),
      (T3 = `count`),
      (E3 = `push`),
      (D3 = `emitLineDelimitedJson`),
      (O3 = `clear`),
      (k3 = `markAsSent`),
      (A3 = `clearSent`),
      (j3 = `bufferOverride`),
      (M3 = `BUFFER_KEY`),
      (N3 = `SENT_BUFFER_KEY`),
      (P3 = `concat`),
      (F3 = `MAX_BUFFER_SIZE`),
      (I3 = `triggerSend`),
      (L3 = `diagLog`),
      (R3 = `initialize`),
      (z3 = `_sender`),
      (B3 = `endpointUrl`),
      (V3 = `instrumentationKey`),
      (H3 = `customHeaders`),
      (U3 = `maxBatchSizeInBytes`),
      (W3 = `onunloadDisableBeacon`),
      (G3 = `isBeaconApiDisabled`),
      (K3 = `alwaysUseXhrOverride`),
      (q3 = `enableCompressionForCustomEndpoint`),
      (J3 = `enableSessionStorageBuffer`),
      (Y3 = `_buffer`),
      (X3 = `onunloadDisableFetch`),
      (Z3 = `disableSendBeaconSplit`),
      (Q3 = `baseType`),
      ($3 = `_onError`),
      (e6 = `_onPartialSuccess`),
      (t6 = `_onSuccess`),
      (n6 = `itemsReceived`),
      (r6 = `itemsAccepted`),
      (i6 = `sampleRate`));
  }))();
}
function o6(e, t, n, r) {
  var i,
    a = r,
    o = r;
  if (t && t.length > 0) {
    var s = lv(t);
    if (((i = s.host), !a)) {
      if (s.pathname != null) {
        var c = s.pathname.length === 0 ? `/` : s.pathname;
        (c.charAt(0) !== `/` && (c = `/` + c),
          (o = s.pathname),
          (a = $0(e, n ? n + ` ` + c : c)));
      } else a = $0(e, t);
    }
  } else ((i = r), (a = r));
  return { target: i, name: a, data: o };
}
function s6(e, t, n, r, i, a, o, s, c, l, u, d) {
  c === void 0 && (c = `Ajax`);
  var f = o6(e, n, s, r),
    p = {
      ver: 2,
      id: t,
      duration: Uc(i),
      success: a,
      resultCode: `` + o,
      type: $0(e, c),
      data: ev(e, r) || f.data,
      target: $0(e, f.target),
      name: $0(e, f[v3]),
      properties: rv(e, u),
      measurements: iv(e, d),
      aiDataContract: {
        id: 1,
        ver: 1,
        name: 0,
        resultCode: 0,
        duration: 0,
        success: 0,
        data: 0,
        target: 0,
        type: 0,
        properties: 0,
        measurements: 0,
        kind: 0,
        value: 0,
        count: 0,
        min: 0,
        max: 0,
        stdDev: 0,
        dependencyKind: 0,
        dependencySource: 0,
        commandName: 0,
        dependencyTypeName: 0,
      },
    };
  return (l && (p.target = `` + p.target + ` | ` + l), p);
}
var c6;
function l6() {
  return (l6 = e(() => {
    (S2(), a6(), (c6 = `Microsoft.ApplicationInsights.{0}.RemoteDependency`));
  }))();
}
function u6(e, t, n, r, i, a, o, s, c, l) {
  var u = { ver: 2, id: t, name: $0(e, n), duration: Uc(r), success: i };
  return (
    (u[S3] = V(a || `0`)),
    (u.source = $0(e, o)),
    (u.url = ev(e, s)),
    (u.properties = rv(e, c)),
    (u.measurements = iv(e, l)),
    (u.aiDataContract = {
      id: 1,
      ver: 1,
      name: 0,
      responseCode: 1,
      duration: 1,
      success: 1,
      source: 0,
      url: 0,
      properties: 0,
      measurements: 0,
    }),
    u
  );
}
var d6;
function f6() {
  return (f6 = e(() => {
    (S2(), a6(), (d6 = `Microsoft.ApplicationInsights.{0}.Request`));
  }))();
}
function p6(e, t, n) {
  return Sc(e, t, n, v);
}
function m6(e, t, n) {
  var r = (n[h3] = n.tags || {}),
    i = (t.ext = t.ext || {}),
    a = (t[h3] = t.tags || {}),
    o = i.user;
  o && (p6(r, $.userAuthUserId, o.authId), p6(r, $.userId, o.id || o.localId));
  var s = i.app;
  s && p6(r, $.sessionId, s.sesId);
  var c = i.device;
  c &&
    (p6(r, $.deviceId, c.id || c.localId),
    p6(r, $[g3], c.deviceClass),
    p6(r, $.deviceIp, c.ip),
    p6(r, $.deviceModel, c.model),
    p6(r, $[g3], c[g3]));
  var l = t.ext.web;
  if (l) {
    (p6(r, $.deviceLanguage, l.browserLang),
      p6(r, $.deviceBrowserVersion, l.browserVer),
      p6(r, $.deviceBrowser, l.browser));
    var u = (n[_3] = n.data || {}),
      d = (u[O6] = u[O6] || {}),
      f = (d[k6] = d[k6] || {});
    (p6(f, `domain`, l.domain),
      p6(f, `isManual`, l.isManual ? A6 : null),
      p6(f, `screenRes`, l.screenRes),
      p6(f, `userConsent`, l.userConsent ? A6 : null));
  }
  var p = i.os;
  p && (p6(r, $.deviceOS, p[v3]), p6(r, $.deviceOSVersion, p.osVer));
  var m = i.trace;
  m &&
    (p6(r, $.operationParentId, m.parentID),
    p6(r, $.operationName, $0(e, m[v3])),
    p6(r, $.operationId, m[y3]));
  for (var h = {}, g = a[b3] - 1; g >= 0; g--)
    (A(a[g], function (e, t) {
      h[e] = t;
    }),
      a.splice(g, 1));
  A(a, function (e, t) {
    h[e] = t;
  });
  var _ = mo(mo({}, r), h);
  (_[$.internalSdkVersion] ||
    (_[$.internalSdkVersion] = $0(e, `javascript:${j6.Version}`, 64)),
    (n[h3] = Mc(_)));
}
function h6(e, t, n) {
  f(e) ||
    A(e, function (e, r) {
      _n(r) ? (n[e] = r) : R(r) ? (t[e] = r) : ll() && (t[e] = ul()[x3](r));
    });
}
function g6(e, t) {
  f(e) ||
    A(e, function (n, r) {
      e[n] = r || t;
    });
}
function _6(e, t, n, r) {
  var i = new Lv(e, r, t);
  p6(i, `sampleRate`, n[Xu]);
  var a = (n[O6] || {}).startTime;
  (gn(a) && (i.time = xc(a)), (i.iKey = n.iKey));
  var o = n.iKey.replace(/-/g, ``);
  return (
    (i[v3] = i[v3].replace(`{0}`, o)),
    m6(e, n, i),
    (n[h3] = n.tags || []),
    Mc(i)
  );
}
function v6(e, t) {
  f(t[O6]) && Z(e, 1, 46, `telemetryItem.baseData cannot be null.`);
}
function y6(e, t, n) {
  v6(e, t);
  var r = t[O6].measurements || {},
    i = t[O6][k6] || {};
  (h6(t[_3], i, r), f(n) || g6(i, n));
  var a = t[O6];
  if (f(a)) return (hd(e, `Invalid input for dependency data`), null);
  var o = a[k6] && a[k6][`http.method`] ? a[k6][Qu] : `GET`,
    s = s6(
      e,
      a.id,
      a.target,
      a[v3],
      a[f3],
      a.success,
      a[S3],
      o,
      a.type,
      a.correlationContext,
      i,
      r,
    ),
    c = m3(Pm, s);
  return _6(e, c6, t, c);
}
function b6(e, t, n) {
  v6(e, t);
  var r = t[O6].measurements || {},
    i = t[O6][k6] || {};
  (h6(t[_3], i, r), f(n) || g6(i, n));
  var a = t[O6],
    o = u6(e, a.id, a[v3], a[f3], a.success, a[S3], a.source, a.url, i, r),
    s = m3(Fm, o);
  return _6(e, d6, t, s);
}
function x6(e, t, n) {
  v6(e, t);
  var r = {},
    i = {};
  (t[D6] !== `EventData` && (r.baseTypeSource = t[D6]),
    t[D6] === `EventData`
      ? ((r = t[O6][k6] || {}), (i = t[O6].measurements || {}))
      : t[O6] && h6(t[O6], r, i),
    h6(t[_3], r, i),
    f(n) || g6(r, n));
  var a = t[O6][v3],
    o = new Yv(e, a, r, i),
    s = m3(km, o);
  return _6(e, Bv, t, s);
}
function S6(e, t, n) {
  v6(e, t);
  var r = t[O6].measurements || {},
    i = t[O6][k6] || {};
  (h6(t[_3], i, r), f(n) || g6(i, n));
  var a = t[O6],
    o = Ly.CreateFromInterface(e, a, i, r),
    s = m3(Am, o);
  return _6(e, Vv, t, s);
}
function C6(e, t, n) {
  v6(e, t);
  var r = t[O6],
    i = r[k6] || {},
    a = r.measurements || {};
  (h6(t[_3], i, a), f(n) || g6(i, n));
  var o = new Uy(
      e,
      r[v3],
      r.average,
      r.sampleCount,
      r.min,
      r.max,
      r.stdDev,
      i,
      a,
    ),
    s = m3(jm, o);
  return _6(e, Hv, t, s);
}
function w6(e, t, n) {
  v6(e, t);
  var r,
    i = t[O6];
  !f(i) && !f(i[k6]) && !f(i[k6].duration)
    ? ((r = i[k6][f3]), delete i[k6][f3])
    : !f(t.data) && !f(t.data.duration) && ((r = t[_3][f3]), delete t[_3][f3]);
  var a = t[O6],
    o;
  ((t.ext || {}).trace || {}).traceID && (o = t.ext.trace[y3]);
  var s = a.id || o,
    c = a[v3],
    l = a.uri,
    u = a[k6] || {},
    d = a.measurements || {};
  (f(a.refUri) || (u.refUri = a.refUri),
    f(a.pageType) || (u.pageType = a.pageType),
    f(a.isLoggedIn) || (u.isLoggedIn = a.isLoggedIn[C3]()),
    f(a[k6]) ||
      A(a[k6], function (e, t) {
        u[e] = t;
      }),
    h6(t[_3], u, d),
    f(n) || g6(u, n));
  var p = new Gy(e, c, l, r, u, d, s),
    m = m3(Mm, p);
  return _6(e, Uv, t, m);
}
function T6(e, t, n) {
  v6(e, t);
  var r = t[O6],
    i = r[v3],
    a = r.uri || r.url,
    o = r[k6] || {},
    s = r.measurements || {};
  (h6(t[_3], o, s), f(n) || g6(o, n));
  var c = new Yy(e, i, a, void 0, o, s, r),
    l = m3(Nm, c);
  return _6(e, Wv, t, l);
}
function E6(e, t, n) {
  v6(e, t);
  var r = t[O6].message,
    i = t[O6].severityLevel,
    a = t[O6][k6] || {},
    o = t[O6].measurements || {};
  (h6(t[_3], a, o), f(n) || g6(a, n));
  var s = new qy(e, r, i, a, o),
    c = m3(Im, s);
  return _6(e, qv, t, c);
}
var D6, O6, k6, A6, j6;
function M6() {
  return (M6 = e(() => {
    (go(),
      nd(),
      Lm(),
      S2(),
      p3(),
      l6(),
      f6(),
      a6(),
      (D6 = `baseType`),
      (O6 = `baseData`),
      (k6 = `properties`),
      (A6 = `true`),
      (j6 = { Version: `3.4.6` }));
  }))();
}
var N6, P6, F6, I6;
function L6() {
  return (L6 = e(() => {
    (go(),
      is(),
      S2(),
      a6(),
      (N6 = (function () {
        function e(t, n) {
          var r = [],
            i = !1,
            a = n.maxRetryCnt;
          ((this._get = function () {
            return r;
          }),
            (this._set = function (e) {
              return ((r = e), r);
            }),
            Mo(e, this, function (e) {
              ((e[w3] = function (o) {
                e.count() >= n.eventsLimitInMem
                  ? (i ||=
                      (Z(
                        t,
                        2,
                        105,
                        `Maximum in-memory buffer size reached: ` + e[T3](),
                        !0,
                      ),
                      !0))
                  : ((o.cnt = o.cnt || 0), (!f(a) && o.cnt > a) || r[E3](o));
              }),
                (e[T3] = function () {
                  return r[b3];
                }),
                (e.size = function () {
                  for (var e = r[b3], t = 0; t < r[b3]; t++) e += r[t].item[b3];
                  return (n.emitLineDelimitedJson || (e += 2), e);
                }),
                (e[O3] = function () {
                  ((r = []), (i = !1));
                }),
                (e.getItems = function () {
                  return r.slice(0);
                }),
                (e.batchPayloads = function (e) {
                  if (e && e.length > 0) {
                    var t = [];
                    return (
                      j(e, function (e) {
                        t[E3](e.item);
                      }),
                      n.emitLineDelimitedJson
                        ? t.join(`
`)
                        : `[` + t.join(`,`) + `]`
                    );
                  }
                  return null;
                }),
                (e.createNew = function (e, n, i) {
                  var a = r.slice(0);
                  ((e ||= t), (n ||= {}));
                  var o = i ? new I6(e, n) : new P6(e, n);
                  return (
                    j(a, function (e) {
                      o[w3](e);
                    }),
                    o
                  );
                }));
            }));
        }
        return ((e.__ieDyn = 1), e);
      })()),
      (P6 = (function (e) {
        lo(t, e);
        function t(n, r) {
          var i = e.call(this, n, r) || this;
          return (
            Mo(t, i, function (e, t) {
              ((e[k3] = function (e) {
                t[O3]();
              }),
                (e[A3] = function (e) {}));
            }),
            i
          );
        }
        return ((t.__ieDyn = 1), t);
      })(N6)),
      (F6 = [`AI_buffer`, `AI_sentBuffer`]),
      (I6 = (function (e) {
        lo(t, e);
        function t(n, r) {
          var i = e.call(this, n, r) || this,
            a = !1,
            o = r?.namePrefix,
            s = r.bufferOverride || { getItem: Zm, setItem: Qm },
            c = s.getItem,
            l = s.setItem,
            u = r.maxRetryCnt;
          return (
            Mo(t, i, function (e, r) {
              var i = g(t[M3]),
                s = g(t[N3]),
                d = y(),
                p = s[P3](d),
                m = e._set(i[P3](p));
              (m.length > t.MAX_BUFFER_SIZE && (m[b3] = t[F3]),
                v(t[N3], []),
                v(t[M3], m),
                (e[w3] = function (i) {
                  e.count() >= t.MAX_BUFFER_SIZE
                    ? (a ||=
                        (Z(
                          n,
                          2,
                          67,
                          `Maximum buffer size reached: ` + e[T3](),
                          !0,
                        ),
                        !0))
                    : ((i.cnt = i.cnt || 0),
                      (!f(u) && i.cnt > u) || (r[w3](i), v(t[M3], e._get())));
                }),
                (e[O3] = function () {
                  (r[O3](), v(t[M3], e._get()), v(t[N3], []), (a = !1));
                }),
                (e[k3] = function (r) {
                  v(t[M3], e._set(h(r, e._get())));
                  var i = g(t[N3]);
                  i instanceof Array &&
                    r instanceof Array &&
                    ((i = i[P3](r)),
                    i.length > t.MAX_BUFFER_SIZE &&
                      (Z(
                        n,
                        1,
                        67,
                        `Sent buffer reached its maximum size: ` + i[b3],
                        !0,
                      ),
                      (i[b3] = t[F3])),
                    v(t[N3], i));
                }),
                (e[A3] = function (e) {
                  var n = g(t[N3]);
                  ((n = h(e, n)), v(t[N3], n));
                }),
                (e.createNew = function (r, i, a) {
                  a = !!a;
                  var o = e._get().slice(0),
                    s = g(t[N3]).slice(0);
                  ((r ||= n), (i ||= {}), e[O3]());
                  var c = a ? new t(r, i) : new P6(r, i);
                  return (
                    j(o, function (e) {
                      c[w3](e);
                    }),
                    a && c[k3](s),
                    c
                  );
                }));
              function h(e, t) {
                var n = [],
                  r = [];
                return (
                  j(e, function (e) {
                    r[E3](e.item);
                  }),
                  j(t, function (e) {
                    !z(e) && U(r, e.item) === -1 && n[E3](e);
                  }),
                  n
                );
              }
              function g(e) {
                var t = e;
                return ((t = o ? o + `_` + t : t), _(t));
              }
              function _(e) {
                try {
                  var t = c(n, e);
                  if (t) {
                    var r = ul().parse(t);
                    if ((R(r) && (r = ul().parse(r)), r && B(r))) return r;
                  }
                } catch (t) {
                  Z(n, 1, 42, ` storage key: ` + e + `, ` + X(t), {
                    exception: S(t),
                  });
                }
                return [];
              }
              function v(e, t) {
                var r = e;
                try {
                  r = o ? o + `_` + r : r;
                  var i = JSON[x3](t);
                  l(n, r, i);
                } catch (e) {
                  (l(n, r, JSON[x3]([])),
                    Z(
                      n,
                      2,
                      41,
                      ` storage key: ` + r + `, ` + X(e) + `. Buffer cleared`,
                      { exception: S(e) },
                    ));
                }
              }
              function y() {
                var e = [];
                try {
                  return (
                    j(F6, function (t) {
                      var n = b(t);
                      if (((e = e[P3](n)), o)) {
                        var r = b(o + `_` + t);
                        e = e[P3](r);
                      }
                    }),
                    e
                  );
                } catch (e) {
                  Z(
                    n,
                    2,
                    41,
                    `Transfer events from previous buffers: ` +
                      X(e) +
                      `. previous Buffer items can not be removed`,
                    { exception: S(e) },
                  );
                }
                return [];
              }
              function b(e) {
                try {
                  var t = _(e),
                    r = [];
                  return (
                    j(t, function (e) {
                      var t = { item: e, cnt: 0 };
                      r[E3](t);
                    }),
                    $m(n, e),
                    r
                  );
                } catch {}
                return [];
              }
            }),
            i
          );
        }
        var n = t;
        return (
          (t.VERSION = `_1`),
          (t.BUFFER_KEY = `AI_buffer` + n.VERSION),
          (t.SENT_BUFFER_KEY = `AI_sentBuffer` + n.VERSION),
          (t.MAX_BUFFER_SIZE = 2e3),
          t
        );
      })(N6)));
  }))();
}
function R6(e, t, n) {
  var r = {};
  if (!t)
    return (
      Z(
        e,
        1,
        48,
        `cannot serialize object because it is null or undefined`,
        { name: n },
        !0,
      ),
      r
    );
  if (t[V6])
    return (
      Z(
        e,
        2,
        50,
        `Circular reference detected while serializing object`,
        { name: n },
        !0,
      ),
      r
    );
  if (!t.aiDataContract) {
    if (n === `measurements`) r = B6(e, t, 2, n);
    else if (n === `properties`) r = B6(e, t, 1, n);
    else if (n === `tags`) r = B6(e, t, 1, n);
    else if (B(t)) r = z6(e, t, n);
    else {
      Z(
        e,
        2,
        49,
        `Attempting to serialize an object which does not implement ISerializable`,
        { name: n },
        !0,
      );
      try {
        (ul()[x3](t), (r = t));
      } catch (t) {
        Z(
          e,
          1,
          48,
          t && z(t.toString) ? t[C3]() : `Error serializing object`,
          null,
          !0,
        );
      }
    }
    return r;
  }
  return (
    (t[V6] = !0),
    A(t.aiDataContract, function (i, a) {
      var o = z(a) ? a() : a,
        s = o & 1,
        c = o & 4,
        l = o & 2,
        u = t[i] !== void 0,
        d = g(t[i]) && t[i] !== null;
      if (s && !u && !l)
        Z(
          e,
          1,
          24,
          `Missing required field specification. The field is required but not present on source`,
          { field: i, name: n },
        );
      else if (!c) {
        var f = void 0;
        ((f = d ? (l ? z6(e, t[i], i) : R6(e, t[i], i)) : t[i]),
          f !== void 0 && (r[i] = f));
      }
    }),
    delete t[V6],
    r
  );
}
function z6(e, t, n) {
  var r;
  if (t) {
    if (!B(t))
      Z(
        e,
        1,
        54,
        `This field was specified as an array in the contract but the item is not an array.\r
`,
        { name: n },
        !0,
      );
    else {
      r = [];
      for (var i = 0; i < t[b3]; i++) {
        var a = R6(e, t[i], n + `[` + i + `]`);
        r[E3](a);
      }
    }
  }
  return r;
}
function B6(e, t, n, r) {
  var i;
  return (
    t &&
      ((i = {}),
      A(t, function (e, t) {
        var r;
        (t === void 0 ? (r = `undefined`) : t === null && (r = `null`),
          n === 1 && !r
            ? (r = t.toString
                ? t[C3]()
                : `invalid field: toString() is not defined.`)
            : n === 2 && !r && (r = parseFloat(t)),
          (r || !f(t)) && (i[e] = r));
      })),
    i
  );
}
var V6, H6;
function U6() {
  return (U6 = e(() => {
    (is(),
      S2(),
      a6(),
      (V6 = `__aiCircularRefCheck`),
      (H6 = (function () {
        function e(t) {
          Mo(e, this, function (e) {
            e.serialize = function (e) {
              var n = R6(t, e, `root`);
              try {
                return ul()[x3](n);
              } catch (e) {
                Z(
                  t,
                  1,
                  48,
                  e && z(e.toString) ? e[C3]() : `Error serializing object`,
                  null,
                  !0,
                );
              }
            };
          });
        }
        return ((e.__ieDyn = 1), e);
      })()));
  }))();
}
function W6(e) {
  var t = 0,
    n = e;
  if (n) {
    for (; n[b3] < G6;) n = n[P3](n);
    for (var r = 5381, i = 0; i < n[b3]; ++i)
      ((r = (r << 5) + r + n.charCodeAt(i)), (r &= r));
    t = Mr(r) / K6;
  }
  return t * 100;
}
var G6, K6;
function q6() {
  return (q6 = e(() => {
    (G(), a6(), (G6 = 8), (K6 = 0x7fffffff));
  }))();
}
function J6() {
  var e = new c2();
  return {
    getScore: function (t) {
      var n = 0;
      return (
        (n =
          t.tags && t.tags[e.userId]
            ? W6(t[h3][e.userId])
            : t.ext && t.ext.user && t.ext.user.id
              ? W6(t.ext.user.id)
              : t.tags && t.tags[e.operationId]
                ? W6(t[h3][e.operationId])
                : t.ext && t.ext.telemetryTrace && t.ext.telemetryTrace.traceID
                  ? W6(t.ext.telemetryTrace[y3])
                  : Math.random() * 100),
        n
      );
    },
  };
}
function Y6() {
  return (Y6 = e(() => {
    (S2(), a6(), q6());
  }))();
}
function X6(e, t, n) {
  var r = !1;
  return (
    (t == null || t >= 100 || e.baseType === `MetricData`) && (r = !0),
    (r ||= n.getScore(e) < t),
    r
  );
}
function Z6(e, t) {
  var n = J6();
  (e > 100 || e < 0) &&
    (Z(
      t,
      2,
      58,
      `Sampling rate is out of range (0..100). Sampling will be disabled, you may be sending too much data which may affect your AI service level.`,
      { samplingRate: e },
      !0,
    ),
    (e = 100));
  var r = {
    sampleRate: e,
    generator: n,
    isSampledIn: function (e) {
      return X6(e, r[i6], r.generator);
    },
  };
  return r;
}
function Q6() {
  return (Q6 = e(() => {
    (Lm(), S2(), a6(), Y6());
  }))();
}
function $6(e) {
  try {
    return e.responseText;
  } catch {}
  return null;
}
function eb(e) {
  return e && e.sendPOST;
}
function tb(e) {
  return !isNaN(e) && e > 0 && e <= 100;
}
var nb, rb, ib, ab, ob, sb, cb, lb, ub;
function db() {
  return (db = e(() => {
    (go(),
      is(),
      nd(),
      Lm(),
      S2(),
      Vs(),
      G(),
      o3(),
      d3(),
      M6(),
      L6(),
      U6(),
      Q6(),
      a6(),
      (ib = void 0),
      (ab = ``),
      (ob = 65e3),
      (sb = le(
        ((nb = { endpointUrl: mc(v, $u + ed) }),
        (nb[D3] = hc()),
        (nb.maxBatchInterval = 15e3),
        (nb[U3] = 102400),
        (nb.disableTelemetry = hc()),
        (nb[J3] = hc(!0)),
        (nb.isRetryDisabled = hc()),
        (nb[G3] = hc(!0)),
        (nb[Z3] = hc(!0)),
        (nb.disableXhr = hc()),
        (nb[X3] = hc()),
        (nb[W3] = hc()),
        (nb[V3] = ib),
        (nb.namePrefix = ib),
        (nb.samplingPercentage = mc(tb, 100)),
        (nb[H3] = ib),
        (nb.convertUndefined = ib),
        (nb.eventsLimitInMem = 1e4),
        (nb[j3] = !1),
        (nb.httpXHROverride = { isVal: eb, v: ib }),
        (nb[K3] = hc()),
        (nb.transports = ib),
        (nb.retryCodes = ib),
        (nb.corsPolicy = ib),
        (nb.maxRetryCnt = { isVal: _n, v: 10 }),
        (nb[q3] = hc()),
        nb),
      )),
      (cb = `X-Set-Cross-Origin-Resource-Policy`),
      (lb =
        ((rb = {}),
        (rb[km] = x6),
        (rb[Im] = E6),
        (rb[Mm] = w6),
        (rb[Nm] = T6),
        (rb[Am] = S6),
        (rb[jm] = C6),
        (rb[Pm] = y6),
        (rb[Fm] = b6),
        rb)),
      (ub = (function (e) {
        lo(t, e);
        function t() {
          var n = e.call(this) || this;
          ((n.priority = 1001), (n.identifier = b2));
          var r,
            i,
            a,
            o,
            s,
            c,
            l,
            u = 0,
            d,
            p,
            m,
            h,
            g,
            v,
            y,
            b,
            x,
            C,
            w,
            T,
            E,
            D,
            O,
            k,
            A,
            M,
            ee,
            te,
            ne,
            re,
            P,
            ie,
            ae,
            F,
            oe,
            se,
            ce;
          return (
            Mo(t, n, function (e, le) {
              (Ke(),
                (e.pause = function () {
                  (ze(), (a = !0));
                }),
                (e.resume = function () {
                  a && ((a = !1), (i = null), Ae(), Re());
                }),
                (e.flush = function (t, n, r) {
                  if ((t === void 0 && (t = !0), !a)) {
                    ze();
                    try {
                      var i = e[I3](t, null, r || 1);
                      return as(i, function (e) {
                        return n
                          ? (n(!e.rejected), !0)
                          : t
                            ? xs(function (t) {
                                t(!e.rejected);
                              })
                            : i;
                      });
                    } catch (t) {
                      Z(
                        e[L3](),
                        1,
                        22,
                        `flush failed, telemetry will not be collected: ` +
                          X(t),
                        { exception: S(t) },
                      );
                    }
                  }
                }),
                (e.onunloadFlush = function () {
                  if (!a) {
                    if (y || te)
                      try {
                        return e[I3](!0, Me, 2);
                      } catch (t) {
                        Z(
                          e[L3](),
                          1,
                          20,
                          `failed to flush with beacon sender on page unload, telemetry will not be collected: ` +
                            X(t),
                          { exception: S(t) },
                        );
                      }
                    else e.flush(!1);
                  }
                }),
                (e.addHeader = function (e, t) {
                  l[e] = t;
                }),
                (e[R3] = function (t, a, o, u) {
                  (e.isInitialized() &&
                    Z(e[L3](), 1, 28, `Sender is already initialized`),
                    le[R3](t, a, o, u));
                  var f = e.identifier;
                  ((s = new H6(a.logger)),
                    (r = 0),
                    (i = null),
                    (e[z3] = null),
                    (c = 0));
                  var ue = e[L3]();
                  ((m = Wh(uu(`Sender`), a.evtNamespace && a.evtNamespace())),
                    (p = _2(m)),
                    e._addHook(
                      qu(t, function (t) {
                        var r = t.cfg;
                        r.storagePrefix && Wm(r.storagePrefix);
                        var i = Op(null, r, a).getExtCfg(f, sb),
                          o = i[B3];
                        if (h && o === h) {
                          var s = r[B3];
                          s && s !== o && (i[B3] = s);
                        }
                        var c = L(`CompressionStream`),
                          u = Pc(i3, r);
                        ((se =
                          u !== !1 && (u === !0 || Pc(`zipPayloadV2`, r, !1))),
                          z(c) || (se = !1));
                        var p = i.corsPolicy;
                        (p
                          ? (p === `same-origin` ||
                              p === `same-site` ||
                              p === `cross-origin`) &&
                            n.addHeader(cb, p)
                          : delete l[cb],
                          _(i.instrumentationKey) && (i[V3] = r[V3]),
                          N(e, `_senderConfig`, {
                            g: function () {
                              return i;
                            },
                          }),
                          g !== i.endpointUrl && (h = g = i[B3]),
                          a.activeStatus() === qr.PENDING
                            ? e.pause()
                            : a.activeStatus() === qr.ACTIVE && e.resume(),
                          C &&
                            C !== i.customHeaders &&
                            j(C, function (e) {
                              delete l[e.header];
                            }),
                          (v = i[U3]),
                          (y =
                            (i.onunloadDisableBeacon === !1 ||
                              i.isBeaconApiDisabled === !1) &&
                            gl()),
                          (b = i.onunloadDisableBeacon === !1 && gl()),
                          (x = i.isBeaconApiDisabled === !1 && gl()),
                          (te = i[K3]),
                          (ne = !!i.disableXhr),
                          (oe = i.retryCodes),
                          (ce = !!i[q3]));
                        var m = i[j3],
                          le = !!i.enableSessionStorageBuffer && (!!m || Xm()),
                          de = i.namePrefix,
                          fe = le !== k || (le && M !== de) || (le && A !== m);
                        if (e._buffer) {
                          if (fe)
                            try {
                              e[Y3] = e[Y3].createNew(ue, i, le);
                            } catch (t) {
                              Z(
                                e[L3](),
                                1,
                                12,
                                `failed to transfer telemetry to different buffer storage, telemetry will be lost: ` +
                                  X(t),
                                { exception: S(t) },
                              );
                            }
                          Ae();
                        } else e[Y3] = le ? new I6(ue, i) : new P6(ue, i);
                        ((M = de),
                          (k = le),
                          (A = m),
                          (re = !i.onunloadDisableFetch && _l(!0)),
                          (ae = !!i[Z3]),
                          (e._sample = Z6(i.samplingPercentage, ue)),
                          (T = i[V3]),
                          !_(T) &&
                            !Ge(T, r) &&
                            Z(ue, 1, 100, `Invalid Instrumentation key ` + T),
                          (C = i[H3]),
                          R(h) && !yv(h) && C && C.length > 0
                            ? j(C, function (e) {
                                n.addHeader(e.header, e.value);
                              })
                            : (C = null),
                          (ee = i.enableSendPromise));
                        var me = pe();
                        F ? F.SetConfig(me) : ((F = new Dm()), F[R3](me, ue));
                        var he = i.httpXHROverride,
                          ge = null,
                          _e = null,
                          ve = Rc([3, 1, 2], i.transports);
                        ge = F && F.getSenderInst(ve, !1);
                        var ye = F && F.getFallbackInst();
                        ((P = function (e, t) {
                          return De(ye, e, t);
                        }),
                          (ie = function (e, t) {
                            return De(ye, e, t, !1);
                          }),
                          (ge = te ? he : ge || he || ye),
                          (e[z3] = function (e, t) {
                            return De(ge, e, t);
                          }),
                          re && (d = Fe));
                        var be = Rc([3, 1], i.unloadTransports);
                        (re ||
                          (be = be.filter(function (e) {
                            return e !== 2;
                          })),
                          (_e = F && F.getSenderInst(be, !0)),
                          (_e = te ? he : _e || he),
                          (te || i.unloadTransports || !d) &&
                            _e &&
                            (d = function (e, t) {
                              return De(_e, e, t);
                            }),
                          (d ||= P),
                          (w = i.disableTelemetry),
                          (E = i.convertUndefined || ib),
                          (D = i.isRetryDisabled),
                          (O = i.maxBatchInterval));
                      }),
                    ));
                }),
                (e.processTelemetry = function (t, n) {
                  n = e._getTelCtx(n);
                  var r = n[L3]();
                  try {
                    if (!ye(t, r)) return;
                    var i = xe(t, r);
                    if (!i) return;
                    var a = s.serialize(i),
                      o = e[Y3];
                    Ae(a);
                    var c = { item: a, cnt: 0, bT: t[Q3], iN: t[v3] };
                    (o[w3](c), Re());
                  } catch (e) {
                    Z(
                      r,
                      2,
                      12,
                      `Failed adding telemetry to the sender's buffer, some telemetry will be lost: ` +
                        X(e),
                      { exception: S(e) },
                    );
                  }
                  e.processNext(t, n);
                }),
                (e.isCompletelyIdle = function () {
                  return !a && u === 0 && e._buffer.count() === 0;
                }),
                (e.getOfflineListener = function () {
                  return p;
                }),
                (e._xhrReadyStateChange = function (e, t, n) {
                  if (!Pe(t)) return me(e, t, n);
                }),
                (e[I3] = function (t, n, r) {
                  t === void 0 && (t = !0);
                  var i;
                  if (!a)
                    try {
                      var o = e[Y3];
                      if (w) o[O3]();
                      else {
                        if (o.count() > 0) {
                          var s = o.getItems();
                          (He(r || 0, t),
                            (i = n ? n.call(e, s, t) : e[z3](s, t)));
                        }
                        +new Date();
                      }
                      ze();
                    } catch (t) {
                      var c = hl();
                      (!c || c > 9) &&
                        Z(
                          e[L3](),
                          1,
                          40,
                          `Telemetry transmission failed, some telemetry will be lost: ` +
                            X(t),
                          { exception: S(t) },
                        );
                    }
                  return i;
                }),
                (e.getOfflineSupport = function () {
                  return {
                    getUrl: function () {
                      return h;
                    },
                    createPayload: we,
                    serialize: Se,
                    batch: Ce,
                    shouldProcess: function (e) {
                      return !!ye(e);
                    },
                  };
                }),
                (e._doTeardown = function (t, n) {
                  (e.onunloadFlush(), mf(p, !1), Ke());
                }),
                (e[$3] = function (e, t, n, r) {
                  if (!Pe(e)) return he(e, t, n, r);
                }),
                (e[e6] = function (e, t) {
                  if (!Pe(e)) return ge(e, t);
                }),
                (e[t6] = function (e, t) {
                  if (!Pe(e)) return _e(e, t);
                }),
                (e._xdrOnLoad = function (e, t) {
                  if (!Pe(t)) return fe(e, t);
                }));
              function ue() {
                var t = e.core;
                if (t && t.getSdkStats) {
                  var n = t.config.stats,
                    r = n && n.snp,
                    i = {
                      cKey: e._senderConfig[V3],
                      endpoint: h,
                      sdkVer:
                        `javascript:` + j6.Version + (r ? `:snp` + r : ``),
                    };
                  return t.getSdkStats(i);
                }
                return null;
              }
              function de(e, t) {
                if (t && t.urlString === h) {
                  var n = ue();
                  n && n[T3](e, t, h);
                }
              }
              function fe(t, n) {
                var i = $6(t);
                if (t && (i + `` == `200` || i === ``)) ((r = 0), e[t6](n, 0));
                else {
                  var a = Cm(i);
                  a &&
                  a.itemsReceived &&
                  a.itemsReceived > a.itemsAccepted &&
                  !D
                    ? e[e6](n, a)
                    : e[$3](n, Ic(t));
                }
              }
              function pe() {
                try {
                  return {
                    enableSendPromise: ee,
                    isOneDs: !1,
                    disableCredentials: !1,
                    disableXhr: ne,
                    disableBeacon: !x,
                    disableBeaconSync: !b,
                    senderOnCompleteCallBack: {
                      xdrOnComplete: function (e, t, n) {
                        var i = ve(n);
                        if (i) {
                          if (n && n.urlString === h) {
                            var a = $6(e),
                              o = ue();
                            if (o) {
                              if (e && (a + `` == `200` || a === ``))
                                ((r = 0), o[T3](200, n, h));
                              else {
                                var s = Cm(a);
                                s &&
                                s.itemsReceived &&
                                s.itemsReceived > s.itemsAccepted &&
                                !D
                                  ? o[T3](206, n, h)
                                  : o[T3](499, n, h);
                              }
                            }
                          }
                          return fe(e, i);
                        }
                      },
                      fetchOnComplete: function (e, t, n, r) {
                        var i = ve(r);
                        if (i)
                          return (
                            de(e.status, r),
                            I(e.status, i, e.url, i[b3], e.statusText, n || ``)
                          );
                      },
                      xhrOnComplete: function (e, t, n) {
                        var r = ve(n);
                        if (r)
                          return (
                            e.readyState === 4 && de(e.status, n),
                            me(e, r, r[b3])
                          );
                      },
                      beaconOnRetry: function (e, t, n) {
                        return (de(499, e), Ne(e, t, n));
                      },
                    },
                  };
                } catch {}
                return null;
              }
              function me(e, t, n) {
                e.readyState === 4 &&
                  I(e.status, t, e.responseURL, n, Lc(e), $6(e) || e.response);
              }
              function he(t, n, r, i) {
                (Z(e[L3](), 2, 26, `Failed to send telemetry.`, { message: n }),
                  e._buffer && e._buffer.clearSent(t));
                var a = Ve();
                if (
                  a &&
                  a.listeners &&
                  a.listeners.length &&
                  (!a.hasListener || a.hasListener(`eventsDiscarded`) !== !1)
                ) {
                  var o = Ue(t);
                  o && a.eventsDiscarded(o, 1, i);
                }
              }
              function ge(t, n) {
                for (
                  var r = [], i = [], a = n.errors.reverse(), o = 0, s = a;
                  o < s.length;
                  o++
                ) {
                  var c = s[o],
                    l = t.splice(c.index, 1)[0];
                  Be(c.statusCode) ? i[E3](l) : r[E3](l);
                }
                (t.length > 0 && e[t6](t, n[r6]),
                  r.length > 0 &&
                    e[$3](
                      r,
                      Lc(
                        null,
                        [`partial success`, n[r6], `of`, n.itemsReceived].join(
                          ` `,
                        ),
                      ),
                    ),
                  i.length > 0 &&
                    (Ie(i),
                    Z(
                      e[L3](),
                      2,
                      40,
                      `Partial success. Delivered: ` +
                        t[b3] +
                        `, Failed: ` +
                        r[b3] +
                        `. Will retry to send ` +
                        i[b3] +
                        ` our of ` +
                        n[n6] +
                        ` items`,
                    )));
              }
              function _e(t, n) {
                e._buffer && e._buffer.clearSent(t);
                var r = Ve();
                if (
                  r &&
                  r.listeners &&
                  r.listeners.length &&
                  (!r.hasListener || r.hasListener(`eventsSent`) !== !1)
                ) {
                  var i = Ue(t);
                  i && r.eventsSent(i);
                }
              }
              function ve(e) {
                try {
                  if (e) {
                    var t = e.oriPayload;
                    return t && t.length ? t : null;
                  }
                } catch {}
                return null;
              }
              function ye(t, n) {
                if (w) return !1;
                if (!t)
                  return (n && Z(n, 1, 7, `Cannot send empty telemetry`), !1);
                if (t.baseData && !t.baseType)
                  return (
                    n &&
                      Z(
                        n,
                        1,
                        70,
                        `Cannot send telemetry without baseData and baseType`,
                      ),
                    !1
                  );
                if ((t.baseType || (t[Q3] = `EventData`), !e._sender))
                  return (n && Z(n, 1, 28, `Sender was not initialized`), !1);
                var r = t[i6];
                if (f(r) || !_n(r) || r < 0 || r > 100) {
                  if (Te(t)) t[Xu] = e._sample[i6];
                  else
                    return (
                      n &&
                        Z(
                          n,
                          2,
                          33,
                          `Telemetry item was sampled out and not sent`,
                          { SampleRate: e._sample.sampleRate },
                        ),
                      !1
                    );
                }
                return !0;
              }
              function xe(e, n) {
                var r = e.iKey || T,
                  i = t.constructEnvelope(e, r, n, E);
                if (!i) Z(n, 1, 47, `Unable to create an AppInsights envelope`);
                else {
                  var a = !1;
                  if (
                    (e.tags &&
                      e.tags.ProcessLegacy &&
                      (j(e[h3][Zu], function (e) {
                        try {
                          e &&
                            e(i) === !1 &&
                            ((a = !0),
                            hd(n, `Telemetry processor check returns false`));
                        } catch (e) {
                          Z(
                            n,
                            1,
                            64,
                            `One of telemetry initializers failed, telemetry item will not be sent: ` +
                              X(e),
                            { exception: S(e) },
                            !0,
                          );
                        }
                      }),
                      delete e[h3][Zu]),
                    !a)
                  )
                    return i;
                }
              }
              function Se(t) {
                var n = ab,
                  r = e[L3]();
                try {
                  var i = ye(t, r),
                    a = null;
                  (i && (a = xe(t, r)), a && (n = s.serialize(a)));
                } catch {}
                return n;
              }
              function Ce(e) {
                var t = ab;
                return (e && e.length && (t = `[` + e.join(`,`) + `]`), t);
              }
              function we(e) {
                var t = ke();
                return { urlString: h, data: e, headers: t };
              }
              function Te(t) {
                return e._sample.isSampledIn(t);
              }
              function Ee(t, n, r, i) {
                n === 200 && t ? e._onSuccess(t, t[b3]) : i && e._onError(t, i);
              }
              function De(t, n, r, i) {
                i === void 0 && (i = !0);
                var a = function (e, t, r) {
                    return (de(e, o), Ee(n, e, t, r));
                  },
                  o = Oe(n);
                o && (o.statsData = { startTime: be() });
                var s = t && t.sendPOST;
                if (s && o) {
                  i && e._buffer[k3](n);
                  var c,
                    l = !1,
                    u,
                    d;
                  return (
                    F.preparePayload(
                      function (e) {
                        ((c = s(e, a, !r)), (l = !0), u && os(c, u, d));
                      },
                      se && (s3(h) || ce),
                      o,
                      !r,
                    ),
                    l
                      ? c
                      : xs(function (e, t) {
                          ((u = e), (d = t));
                        })
                  );
                }
                return null;
              }
              function Oe(t) {
                if (B(t) && t.length > 0) {
                  var n = e[Y3].batchPayloads(t),
                    r = ke();
                  return {
                    data: n,
                    urlString: h,
                    headers: r,
                    disableXhrSync: ne,
                    disableFetchKeepAlive: !re,
                    oriPayload: t,
                  };
                }
                return null;
              }
              function ke() {
                try {
                  var e = Nc({}, l || {});
                  return (yv(h) && (e[Q[6]] = Q[7]), e);
                } catch {}
                return null;
              }
              function Ae(t) {
                var n = t ? t[b3] : 0;
                return (
                  e._buffer.size() + n > v &&
                  ((!p || p.isOnline()) && e[I3](!0, null, 10), !0)
                );
              }
              function I(t, n, i, a, o, s) {
                var c = null;
                if (
                  (e._appId ||
                    ((c = Cm(s)), c && c.appId && (e._appId = c.appId)),
                  (t < 200 || t >= 300) && t !== 0)
                ) {
                  if ((t === 301 || t === 307 || t === 308) && !je(i)) {
                    e[$3](n, o, void 0, t);
                    return;
                  }
                  if (p && !p.isOnline()) {
                    D ||
                      (Ie(n, 10),
                      We(n, t),
                      Z(
                        e[L3](),
                        2,
                        40,
                        `. Offline - Response Code: ${t}. Offline status: ${!p.isOnline()}. Will retry to send ${n.length} items.`,
                      ));
                    return;
                  }
                  !D && Be(t)
                    ? (Ie(n),
                      We(n, t),
                      Z(
                        e[L3](),
                        2,
                        40,
                        `. Response code ` +
                          t +
                          `. Will retry to send ` +
                          n[b3] +
                          ` items.`,
                      ))
                    : e[$3](n, o, void 0, t);
                } else
                  (je(i),
                    t === 206
                      ? ((c ||= Cm(s)),
                        c && !D ? e[e6](n, c) : e[$3](n, o, void 0, t))
                      : ((r = 0), e[t6](n, a)));
              }
              function je(e) {
                return c >= 10
                  ? !1
                  : !f(e) && e !== `` && e !== h && ((h = e), ++c, !0);
              }
              function Me(e, t) {
                if (d) d(e, !1);
                else return De(F && F.getSenderInst([3], !0), e, t);
              }
              function Ne(t, n, r) {
                var i = t,
                  a = i && i.oriPayload;
                if (ae)
                  (ie && ie(a, !0),
                    Z(
                      e[L3](),
                      2,
                      40,
                      `. Failed to send telemetry with Beacon API, retried with normal sender.`,
                    ));
                else {
                  for (var o = [], s = 0; s < a[b3]; s++) {
                    var c = a[s],
                      l = [c];
                    r(Oe(l), n) ? e._onSuccess(l, l[b3]) : o[E3](c);
                  }
                  o.length > 0 &&
                    (ie && ie(o, !0),
                    Z(
                      e[L3](),
                      2,
                      40,
                      `. Failed to send telemetry with Beacon API, retried with normal sender.`,
                    ));
                }
              }
              function Pe(e) {
                try {
                  if (e && e.length) return R(e[0]);
                } catch {}
                return null;
              }
              function Fe(t, n) {
                var r = null;
                if (B(t)) {
                  for (var i = t[b3], a = 0; a < t[b3]; a++) i += t[a].item[b3];
                  return (
                    F.getSyncFetchPayload() + i <= ob
                      ? (r = 2)
                      : gl()
                        ? (r = 3)
                        : ((r = 1),
                          Z(
                            e[L3](),
                            2,
                            40,
                            `. Failed to send telemetry with Beacon API, retried with xhrSender.`,
                          )),
                    De(F && F.getSenderInst([r], !0), t, n)
                  );
                }
                return null;
              }
              function Ie(t, n) {
                if ((n === void 0 && (n = 1), t && t.length !== 0)) {
                  var i = e[Y3];
                  (i[A3](t), r++);
                  for (var a = 0, o = t; a < o.length; a++) {
                    var s = o[a];
                    ((s.cnt = s.cnt || 0), s.cnt++, i[w3](s));
                  }
                  (Le(n), Re());
                }
              }
              function Le(e) {
                var t = 10,
                  n;
                if (r <= 1) n = t;
                else {
                  var a = (2 ** r - 1) / 2,
                    o = pr(Math.random() * a * t) + 1;
                  ((o = e * o), (n = Vn(Bn(o, 3600), t)));
                }
                i = be() + n * 1e3;
              }
              function Re() {
                if (!o && !a) {
                  var t = i ? Vn(0, i - be()) : 0;
                  o = Nt(
                    function () {
                      ((o = null), e[I3](!0, null, 1));
                    },
                    Vn(O, t),
                  );
                }
              }
              function ze() {
                (o && o.cancel(), (o = null), (i = null));
              }
              function Be(e) {
                return f(oe)
                  ? e === 401 ||
                      e === 408 ||
                      e === 429 ||
                      e === 500 ||
                      e === 502 ||
                      e === 503 ||
                      e === 504
                  : oe.length && oe.indexOf(e) > -1;
              }
              function Ve() {
                var t = `getNotifyMgr`,
                  n,
                  r = e.core;
                return (r && (n = r[t] ? r[t]() : r._notificationManager), n);
              }
              function He(t, n) {
                var r = Ve();
                if (r && r.eventsSendRequest)
                  try {
                    r.eventsSendRequest(t, n);
                  } catch (t) {
                    Z(
                      e[L3](),
                      1,
                      74,
                      `send request notification failed: ` + X(t),
                      { exception: S(t) },
                    );
                  }
              }
              function Ue(e) {
                if (e && e.length) {
                  var t = [];
                  return (
                    j(e, function (e) {
                      if (e) {
                        var n = e.bT || `EventData`;
                        t[E3]({ name: e.iN || n, baseType: n });
                      }
                    }),
                    t.length ? t : null
                  );
                }
                return null;
              }
              function We(e, t) {
                var n = Ve();
                if (
                  n &&
                  n.eventsRetry &&
                  n.listeners &&
                  n.listeners.length &&
                  (!n.hasListener || n.hasListener(`eventsRetry`) !== !1)
                ) {
                  var r = Ue(e);
                  r && n.eventsRetry(r, t);
                }
              }
              function Ge(e, t) {
                var n = t.disableInstrumentationKeyValidation;
                return !f(n) && n
                  ? !0
                  : RegExp(
                      `^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$`,
                    ).test(e);
              }
              function Ke() {
                ((e[z3] = null),
                  (e[Y3] = null),
                  (e._appId = null),
                  (e._sample = null),
                  (l = {}),
                  (p = null),
                  (r = 0),
                  (i = null),
                  (a = !1),
                  (o = null),
                  (s = null),
                  (c = 0),
                  (u = 0),
                  (d = null),
                  (m = null),
                  (h = null),
                  (g = null),
                  (v = 0),
                  (y = !1),
                  (C = null),
                  (w = !1),
                  (T = null),
                  (E = ib),
                  (D = !1),
                  (k = null),
                  (M = ib),
                  (ne = !1),
                  (re = !1),
                  (ae = !1),
                  (P = null),
                  (ie = null),
                  (F = null),
                  (se = !1),
                  (ce = !1),
                  N(e, `_senderConfig`, {
                    g: function () {
                      return Nc({}, sb);
                    },
                  }));
              }
            }),
            n
          );
        }
        return (
          (t.constructEnvelope = function (e, t, n, r) {
            var i = t !== e.iKey && !f(t) ? mo(mo({}, e), { iKey: t }) : e;
            return (lb[i.baseType] || x6)(n, i, r);
          }),
          t
        );
      })(Jp)));
  }))();
}
var fb, pb;
function mb() {
  return (mb = e(() => {
    ((fb = `duration`), (pb = `properties`));
  }))();
}
var hb,
  gb,
  _b,
  vb,
  yb,
  bb,
  xb,
  Sb,
  Cb,
  wb,
  Tb,
  Eb,
  Db,
  Ob,
  kb,
  Ab,
  jb,
  Mb,
  Nb,
  Pb,
  Fb,
  Ib,
  Lb,
  Rb,
  zb,
  Bb,
  Vb,
  Hb,
  Ub,
  Wb,
  Gb,
  Kb,
  qb,
  Jb,
  Yb,
  Xb,
  Zb,
  Qb,
  $b,
  e8,
  t8,
  n8;
function r8() {
  return (r8 = e(() => {
    ((hb = `requestUrl`),
      (gb = `length`),
      (_b = `aborted`),
      (vb = `traceId`),
      (yb = `spanId`),
      (bb = `traceFlags`),
      (xb = `traceState`),
      (Sb = `context`),
      (Cb = `_addHook`),
      (wb = `core`),
      (Tb = `includeCorrelationHeaders`),
      (Eb = `getAbsoluteUrl`),
      (Db = `headers`),
      (Ob = `requestHeaders`),
      (kb = `setRequestHeader`),
      (Ab = `trackDependencyDataInternal`),
      (jb = `startTime`),
      (Mb = `toLowerCase`),
      (Nb = `enableRequestHeaderTracking`),
      (Pb = `enableAjaxErrorStatusText`),
      (Fb = `enableAjaxPerfTracking`),
      (Ib = `maxAjaxCallsPerView`),
      (Lb = `excludeRequestFromAutoTrackingPatterns`),
      (Rb = `disableAjaxTracking`),
      (zb = `ajaxPerfLookupDelay`),
      (Bb = `disableFetchTracking`),
      (Vb = `enableResponseHeaderTracking`),
      (Hb = `status`),
      (Ub = `statusText`),
      (Wb = `headerMap`),
      (Gb = `requestSentTime`),
      (Kb = `method`),
      (qb = `errorStatusText`),
      (Jb = `stateChangeAttached`),
      (Yb = `responseText`),
      (Xb = `responseFinishedTime`),
      (Zb = `CreateTrackItem`),
      (Qb = `getAllResponseHeaders`),
      ($b = `perfTiming`),
      (e8 = `ajaxDiagnosticsMessage`),
      (t8 = `correlationContext`),
      (n8 = `ajaxTotalDuration`));
  }))();
}
function i8(e, t, n) {
  var r = 0,
    i = e[t],
    a = e[n];
  return (i && a && (r = wv(i, a)), r);
}
function a8(e, t, n, r, i) {
  var a = 0,
    o = i8(n, r, i);
  return (o && (a = o8(e, t, Uc(o))), a);
}
function o8(e, t, n) {
  var r = `ajaxPerf`,
    i = 0;
  if (e && t && n) {
    var a = (e[r] = e[r] || {});
    ((a[t] = n), (i = 1));
  }
  return i;
}
function s8(e, t) {
  var n = e[$b],
    r = t.properties || {},
    i = 0,
    a = `name`,
    o = `Start`,
    s = `End`,
    c = `domainLookup`,
    l = `connect`,
    u = `redirect`,
    d = `request`,
    f = `response`,
    p = `startTime`,
    m = c + o,
    h = c + s,
    g = l + o,
    _ = l + s,
    v = d + o,
    y = d + s,
    b = f + o,
    x = f + s,
    S = u + o,
    C = (u = s),
    w = `transferSize`,
    T = `encodedBodySize`,
    E = `decodedBodySize`,
    D = `serverTiming`;
  if (n) {
    ((i |= a8(r, u, n, S, C)),
      (i |= a8(r, c, n, m, h)),
      (i |= a8(r, l, n, g, _)),
      (i |= a8(r, d, n, v, y)),
      (i |= a8(r, f, n, b, x)),
      (i |= a8(r, `networkConnect`, n, p, _)),
      (i |= a8(r, `sentRequest`, n, v, x)));
    var O = n[fb];
    ((O ||= i8(n, p, x) || 0),
      (i |= o8(r, fb, O)),
      (i |= o8(r, `perfTotal`, O)));
    var k = n[D];
    if (k) {
      var M = {};
      (j(k, function (e, t) {
        var n = yc(e[a] || `` + t),
          r = M[n] || {};
        (A(e, function (e, t) {
          ((e !== a && R(t)) || _n(t)) &&
            (r[e] && (t = r[e] + `;` + t), (t || !R(t)) && (r[e] = t));
        }),
          (M[n] = r));
      }),
        (i |= o8(r, D, M)));
    }
    ((i |= o8(r, w, n[w])), (i |= o8(r, T, n[T])), (i |= o8(r, E, n[E])));
  } else e.perfMark && (i |= o8(r, `missing`, e.perfAttempts));
  i && (t[pb] = r);
}
function c8() {
  var e = {
    openDone: !1,
    setRequestHeaderDone: !1,
    sendDone: !1,
    abortDone: !1,
  };
  return ((e[Jb] = !1), e);
}
function l8(e, t) {
  var n,
    r = t,
    i =
      ((n = { perfMark: null, completed: !1, requestHeadersSize: null }),
      (n[Ob] = null),
      (n.responseReceivingDuration = null),
      (n.callbackDuration = null),
      (n[n8] = null),
      (n.aborted = 0),
      (n.pageUrl = null),
      (n.requestUrl = null),
      (n.requestSize = 0),
      (n.method = null),
      (n.status = null),
      (n[Gb] = null),
      (n.responseStartedTime = null),
      (n[Xb] = null),
      (n.callbackFinishedTime = null),
      (n.endTime = null),
      (n.xhrMonitoringState = c8()),
      (n.clientFailure = 0),
      (n.traceCtx = e),
      (n.perfTiming = null),
      (n[Eb] = function () {
        return i.requestUrl ? uv(i[hb]) : null;
      }),
      (n.getPathName = function () {
        return i.requestUrl ? ev(r, fv(i[Kb], i[hb])) : null;
      }),
      (n[Zb] = function (t, n, r) {
        var a;
        if (
          ((i.ajaxTotalDuration =
            Nr(wv(i.requestSentTime, i.responseFinishedTime) * 1e3) / 1e3),
          i.ajaxTotalDuration < 0)
        )
          return null;
        var o =
            ((a = {
              id: `|` + e[vb] + `.` + e[yb],
              target: i[Eb](),
              name: i.getPathName(),
              type: t,
              startTime: null,
              duration: i[n8],
              success: +i.status >= 200 && +i.status < 400,
              responseCode: +i[Hb],
            }),
            (a[pb] = { HttpMethod: i[Kb] }),
            a),
          s = o[pb];
        if (
          (i.aborted && (s[_b] = !0),
          i.requestSentTime && ((o[jb] = new Date()), o[jb].setTime(i[Gb])),
          s8(this, o),
          n && Nn(i.requestHeaders).length > 0 && (s[Ob] = i[Ob]),
          r)
        ) {
          var c = r();
          if (c) {
            var l = c[t8];
            if (
              (l && (o.correlationContext = l),
              c.headerMap &&
                Nn(c.headerMap).length > 0 &&
                (s.responseHeaders = c[Wb]),
              i.errorStatusText)
            ) {
              if (+i.status >= 400) {
                var u = c.type;
                ((u === `` || u === `text`) &&
                  (s.responseText = c.responseText
                    ? c[Ub] + ` - ` + c[Yb]
                    : c[Ub]),
                  u === `json` &&
                    (s.responseText = c.response
                      ? c[Ub] + ` - ` + JSON.stringify(c.response)
                      : c[Ub]));
              } else i.status === 0 && (s.responseText = c.statusText || ``);
            }
          }
        }
        return o;
      }),
      (n.getPartAProps = function () {
        var e = null,
          t = i.traceCtx.parentCtx;
        if (t && (t.traceId || t.spanId)) {
          e = {};
          var n = (e[u2.TraceExt] = { traceID: t[vb], parentID: t[yb] });
          f(t.traceFlags) || (n[bb] = t[bb]);
        }
        return e;
      }),
      n);
  return i;
}
function u8() {
  return (u8 = e(() => {
    (S2(), G(), mb(), r8());
  }))();
}
function d8() {
  var e = Ne();
  return !e || f(e.Request) || f(e.Request.prototype) || f(e[w8])
    ? null
    : e[w8];
}
function f8(e, t) {
  var n,
    r = !1;
  if (yl()) {
    var i = XMLHttpRequest[ao];
    r = !f(i) && !f(i.open) && !f(i.send) && !f(i.abort);
  }
  var a = hl();
  if ((a && a < 9 && (r = !1), r))
    try {
      var o = new XMLHttpRequest();
      o[C8] = { xh: [], i: ((n = {}), (n[t] = {}), n) };
      var s = XMLHttpRequest[ao].open;
      XMLHttpRequest[ao].open = s;
    } catch (t) {
      ((r = !1),
        m8(
          e,
          15,
          `Failed to enable XMLHttpRequest monitoring, extension is not supported`,
          { exception: S(t) },
        ));
    }
  return r;
}
function p8(e, t) {
  var n = ``;
  try {
    var r = N8(e, t);
    r && r.requestUrl && (n += `(url: '` + r[hb] + `')`);
  } catch {}
  return n;
}
function m8(e, t, n, r, i) {
  Z(e[S8](), 1, t, n, r, i);
}
function h8(e, t, n, r, i) {
  Z(e[S8](), 2, t, n, r, i);
}
function g8(e, t, n) {
  return function (r) {
    var i;
    m8(
      e,
      t,
      n,
      ((i = {}),
      (i[e8] = p8(r.inst, e._ajaxDataId)),
      (i.exception = S(r.err)),
      i),
    );
  };
}
function _8(e, t) {
  return e && t ? Pr(e, t) : -1;
}
function v8(e, t, n) {
  var r = { id: t, fn: n };
  return (
    e.push(r),
    {
      remove: function () {
        j(e, function (t, n) {
          if (t.id === r.id) return (e.splice(n, 1), -1);
        });
      },
    }
  );
}
function y8(e, t, n, r) {
  var i = !0;
  return (
    j(t, function (t, a) {
      try {
        t.fn.call(null, n) === !1 && (i = !1);
      } catch (t) {
        Z(
          e && e.logger,
          1,
          64,
          `Dependency ` + r + ` [#` + a + `] failed: ` + X(t),
          { exception: S(t) },
          !0,
        );
      }
    }),
    i
  );
}
function b8(e, t, n, r, i, a) {
  var o = e[gb],
    s = !0;
  if (o > 0) {
    var c = n.traceCtx,
      l = { core: t, xhr: r, input: i, init: a, aborted: !!n[_b] };
    (P(l, {
      traceId: {
        g: function () {
          return c[vb];
        },
        s: function (e) {
          c[vb] = e;
        },
      },
      spanId: {
        g: function () {
          return c[yb];
        },
        s: function (e) {
          c[yb] = e;
        },
      },
      traceFlags: {
        g: function () {
          return c[bb];
        },
        s: function (e) {
          c[bb] = e;
        },
      },
      traceState: {
        g: function () {
          return c[xb];
        },
      },
      context: {
        g: function () {
          return n.context || {};
        },
        s: function (e) {
          n[Sb] = e;
        },
      },
    }),
      (s = y8(t, e, l, `listener`)));
  }
  return s;
}
var x8,
  S8,
  C8,
  w8,
  T8,
  E8,
  D8,
  O8,
  k8,
  A8,
  j8,
  M8,
  N8,
  P8,
  F8,
  I8,
  L8,
  R8,
  z8,
  B8;
function V8() {
  return (V8 = e(() => {
    (go(),
      is(),
      nd(),
      Lm(),
      S2(),
      G(),
      mb(),
      r8(),
      u8(),
      (S8 = `diagLog`),
      (C8 = `_ajaxData`),
      (w8 = `fetch`),
      (T8 = `Failed to monitor XMLHttpRequest`),
      (E8 = `, monitoring data for this ajax call `),
      (D8 = E8 + `may be incorrect.`),
      (O8 = E8 + `won't be sent.`),
      (k8 = `Failed to get Request-Context correlation header as it may be not included in the response or not accessible.`),
      (A8 = `Failed to add custom defined request context as configured call back may missing a null check.`),
      (j8 = `Failed to calculate the duration of the `),
      (M8 = 0),
      (N8 = function (e, t) {
        return e && t && e[C8] ? (e[C8].i || {})[t] : null;
      }),
      (P8 = function (e, t, n) {
        if (e) {
          var r = (e[C8] || {}).xh;
          r && r.push({ n: t, v: n });
        }
      }),
      (F8 = function (e, t) {
        var n = !1;
        if (e) {
          var r = (e[C8] || {}).xh;
          r &&
            j(r, function (e) {
              if (e.n === t) return ((n = !0), -1);
            });
        }
        return n;
      }),
      (I8 = `*.blob.core.`),
      (L8 = Pn([
        I8 + `windows.net`,
        I8 + `chinacloudapi.cn`,
        I8 + `cloudapi.de`,
        I8 + `usgovcloudapi.net`,
      ])),
      (R8 = [
        /https:\/\/[^\/]*(\.pipe\.aria|aria\.pipe|events\.data|collector\.azure)\.[^\/]+\/(OneCollector\/1|Collector\/3)\.0/i,
      ]),
      (z8 = Pn(
        ((x8 = {}),
        (x8[Ib] = 500),
        (x8[Rb] = !1),
        (x8[Bb] = !1),
        (x8[Lb] = void 0),
        (x8.disableCorrelationHeaders = !1),
        (x8.distributedTracingMode = 1),
        (x8.correlationHeaderExcludedDomains = L8),
        (x8.correlationHeaderDomains = void 0),
        (x8.correlationHeaderExcludePatterns = void 0),
        (x8.appId = void 0),
        (x8.enableCorsCorrelation = !1),
        (x8[Nb] = !1),
        (x8[Vb] = !1),
        (x8[Pb] = !1),
        (x8[Fb] = !1),
        (x8.maxAjaxPerfLookupAttempts = 3),
        (x8[zb] = 25),
        (x8.ignoreHeaders = [`Authorization`, `X-API-Key`, `WWW-Authenticate`]),
        (x8.addRequestContext = void 0),
        (x8.addIntEndpoints = !0),
        x8),
      )),
      (B8 = (function (e) {
        lo(t, e);
        function t() {
          var n = e.call(this) || this;
          ((n.identifier = t.identifier), (n.priority = 120));
          var r,
            i,
            a,
            o,
            s,
            c,
            l,
            u,
            d,
            p,
            m,
            h,
            g,
            _,
            v,
            y,
            b,
            x,
            C,
            w,
            T,
            E,
            D,
            O,
            k,
            A,
            M,
            ee,
            te,
            ne,
            re;
          return (
            Mo(t, n, function (e, n) {
              var N = n[Cb];
              (P(),
                (e.initialize = function (t, r, i, a) {
                  e.isInitialized() ||
                    (n.initialize(t, r, i, a),
                    (T = Wh(
                      uu(`ajax`),
                      r && r.evtNamespace && r.evtNamespace(),
                    )),
                    ie(t),
                    ce(),
                    oe(),
                    ae());
                }),
                (e._doTeardown = function () {
                  P();
                }),
                (e.trackDependencyData = function (t, n) {
                  we(k, e[wb], null, t, n);
                }),
                (e.resetAjaxAttempts = function () {
                  l = 0;
                }),
                (e[Tb] = function (t, n, r, i) {
                  var c = e._currentWindowHost || a;
                  if (b8(O, e.core, t, i, n, r)) {
                    if (n || n === ``) {
                      if (bv(o, t.getAbsoluteUrl(), c)) {
                        r ||= {};
                        var l = t.traceCtx,
                          h = new Headers(
                            r.headers ||
                              (n instanceof Request && n.headers) ||
                              {},
                          );
                        if (p) {
                          var g = `|` + l[vb] + `.` + l[yb];
                          (h.set(Q[3], g), s && (t[Ob][Q[3]] = g));
                        }
                        var _ = ne || (u && u.appId());
                        if (
                          (_ &&
                            (h.set(Q[0], Q[2] + _),
                            s && (t[Ob][Q[0]] = Q[2] + _)),
                          d)
                        ) {
                          var v = l[bb];
                          f(v) && (v = 1);
                          var y = af(ef(l[vb], l[yb], v));
                          (h.set(Q[4], y), s && (t[Ob][Q[4]] = y));
                        }
                        if (m && l.traceState && !l.traceState.isEmpty) {
                          var b = l[xb].hdrs();
                          if (b && b.length > 0) {
                            var x = !1;
                            j(b, function (e) {
                              e &&
                                (x
                                  ? h.append(Q[5], e)
                                  : ((x = !0), h.set(Q[5], e)));
                            });
                          }
                          s && (t[Ob][Q[5]] = b.join(`,`));
                        }
                        r[Db] = h;
                      }
                    } else if (i && bv(o, t.getAbsoluteUrl(), c)) {
                      var l = t.traceCtx;
                      if (p) {
                        if (F8(i, Q[3]))
                          h8(
                            e,
                            71,
                            `Unable to set [` +
                              Q[3] +
                              `] as it has already been set by another instance`,
                          );
                        else {
                          var g = `|` + l[vb] + `.` + l[yb];
                          (i[kb](Q[3], g), s && (t[Ob][Q[3]] = g));
                        }
                      }
                      var _ = ne || (u && u.appId());
                      if (
                        (_ &&
                          (F8(i, Q[0])
                            ? h8(
                                e,
                                71,
                                `Unable to set [` +
                                  Q[0] +
                                  `] as it has already been set by another instance`,
                              )
                            : (i[kb](Q[0], Q[2] + _),
                              s && (t[Ob][Q[0]] = Q[2] + _))),
                        d)
                      ) {
                        var v = l[bb];
                        if ((f(v) && (v = 1), F8(i, Q[4])))
                          h8(
                            e,
                            71,
                            `Unable to set [` +
                              Q[4] +
                              `] as it has already been set by another instance`,
                          );
                        else {
                          var y = af(ef(l[vb], l[yb], v));
                          (i[kb](Q[4], y), s && (t[Ob][Q[4]] = y));
                        }
                      }
                      if (m && l.traceState && !l.traceState.isEmpty) {
                        var b = l[xb].hdrs();
                        (b &&
                          b.length > 0 &&
                          j(b, function (e) {
                            e && i[kb](Q[5], e);
                          }),
                          s && (t[Ob][Q[5]] = b.join(`,`)));
                      }
                    }
                  }
                  return i || r;
                }),
                (e[Ab] = function (t, n, r) {
                  if (_ === -1 || l < _) {
                    ((te === 2 || te === 1) &&
                      typeof t.id == `string` &&
                      t.id[t.id.length - 1] !== `.` &&
                      (t.id += `.`),
                      f(t.startTime) && (t[jb] = new Date()));
                    var i = f2(t, Pm, Gv, e[S8](), n, r);
                    e[wb].track(i);
                  } else
                    l === _ &&
                      m8(
                        e,
                        55,
                        `Maximum ajax per page view limit reached, ajax monitoring is paused until the next trackPageView(). In order to increase the limit set the maxAjaxCallsPerView configuration parameter.`,
                        !0,
                      );
                  ++l;
                }),
                (e.addDependencyListener = function (e) {
                  return v8(O, D++, e);
                }),
                (e.addDependencyInitializer = function (e) {
                  return v8(k, D++, e);
                }));
              function P() {
                var t = sl();
                ((r = !1),
                  (i = !1),
                  (re = !1),
                  (a = t && t.host && t.host.toLowerCase()),
                  (o = null),
                  (s = !1),
                  (c = !1),
                  (l = 0),
                  (u = null),
                  (d = !1),
                  (m = !1),
                  (p = !1),
                  (h = null),
                  (g = !1),
                  (_ = 0),
                  (v = !1),
                  (y = {}),
                  (b = !1),
                  (x = !1),
                  (C = null),
                  (w = null),
                  (T = null),
                  (D = 0),
                  (O = []),
                  (k = []),
                  (E = uu(`ajaxData`)),
                  (e._ajaxDataId = E),
                  (A = null),
                  (M = 1),
                  (ee = 1),
                  (te = 1),
                  (ne = null));
              }
              function ie(n) {
                e[Cb](
                  qu(n, function (n) {
                    ((o = Op(null, n.cfg, e[wb]).getExtCfg(t.identifier, z8)),
                      (te = o.distributedTracingMode),
                      (s = o[Nb]),
                      (c = o[Pb]),
                      (g = o[Fb]),
                      (_ = o[Ib]),
                      (C = [].concat(
                        o.excludeRequestFromAutoTrackingPatterns || [],
                        o.addIntEndpoints === !1 ? [] : R8,
                      )),
                      (w = o.addRequestContext));
                    var r = te & 15;
                    ((p = r === 0 || r === 1),
                      (d = r === 1 || r === 2),
                      (m = !!(te & 16)),
                      g && (h = E),
                      (b = !!o[Rb]),
                      (M = o.maxAjaxPerfLookupAttempts),
                      (ee = o[zb]),
                      (A = o.ignoreHeaders),
                      (ne = o.appId));
                  }),
                );
              }
              function ae() {
                var t = e[wb].getPlugin(y2);
                t && (u = t.plugin[Sb]);
              }
              function F(e) {
                var t = !0;
                return (
                  (e || A) &&
                    j(A, function (n) {
                      if (n.toLowerCase() === e.toLowerCase())
                        return ((t = !1), -1);
                    }),
                  t
                );
              }
              function oe() {
                var t = d8();
                if (t) {
                  var n = Ne(),
                    a = t.polyfill;
                  (e[Cb](
                    qu(o, function () {
                      ((x = !!o[Bb]),
                        (v = o[Vb]),
                        !x && !r
                          ? (N(
                              wg(
                                n,
                                w8,
                                {
                                  ns: T,
                                  req: function (t, n, o) {
                                    var s;
                                    if (
                                      !x &&
                                      r &&
                                      !le(null, n, o) &&
                                      !(a && i)
                                    ) {
                                      var c = t.ctx();
                                      s = be(n, o);
                                      var l = e[Tb](s, n, o);
                                      (l !== o && t.set(1, l), (c.data = s));
                                    }
                                  },
                                  rsp: function (e, t) {
                                    if (!x) {
                                      var n = e.ctx().data;
                                      n &&
                                        (e.rslt = e.rslt
                                          .then(function (r) {
                                            return (
                                              Se(
                                                e,
                                                (r || {})[Hb],
                                                t,
                                                r,
                                                n,
                                                function () {
                                                  var e = {
                                                      statusText: (r || {})[Ub],
                                                      headerMap: null,
                                                    },
                                                    t = ((e[t8] = Ce(r)), e);
                                                  if (v && r) {
                                                    var n = {};
                                                    (r.headers.forEach(
                                                      function (e, t) {
                                                        F(t) && (n[t] = e);
                                                      },
                                                    ),
                                                      (t[Wb] = n));
                                                  }
                                                  return t;
                                                },
                                              ),
                                              r
                                            );
                                          })
                                          .catch(function (r) {
                                            throw (
                                              Se(e, 0, t, null, n, null, {
                                                error: r.message || S(r),
                                              }),
                                              r
                                            );
                                          }));
                                    }
                                  },
                                  hkErr: g8(
                                    e,
                                    15,
                                    `Failed to monitor Window.fetch` + D8,
                                  ),
                                },
                                !0,
                                or(),
                              ),
                            ),
                            (r = !0))
                          : a &&
                            !re &&
                            (N(
                              wg(n, w8, {
                                ns: T,
                                req: function (e, t, n) {
                                  le(null, t, n);
                                },
                              }),
                            ),
                            (re = !0)));
                    }),
                  ),
                    a && (n[w8].polyfill = a));
                }
              }
              function se(e, t, n) {
                N(Sg(e, t, n));
              }
              function ce() {
                f8(e, E) &&
                  e[Cb](
                    qu(o, function () {
                      ((b = !!o[Rb]),
                        (s = o[Nb]),
                        !b &&
                          !i &&
                          (se(XMLHttpRequest, `open`, {
                            ns: T,
                            req: function (e, t, n, r) {
                              if (!b) {
                                var i = e.inst,
                                  a = N8(i, E);
                                !le(i, n) &&
                                  ue(i, a, !0) &&
                                  ((a && a.xhrMonitoringState.openDone) ||
                                    (a = pe(i, t, n, r)),
                                  me(i, a));
                              }
                            },
                            hkErr: g8(e, 15, T8 + `.open` + D8),
                          }),
                          se(XMLHttpRequest, `send`, {
                            ns: T,
                            req: function (t, n) {
                              if (!b) {
                                var r = t.inst,
                                  i = N8(r, E);
                                ue(r, i) &&
                                  !i.xhrMonitoringState.sendDone &&
                                  (ve(`xhr`, i),
                                  (i[Gb] = Cv()),
                                  e[Tb](i, void 0, void 0, r),
                                  (i.xhrMonitoringState.sendDone = !0));
                              }
                            },
                            hkErr: g8(e, 17, T8 + D8),
                          }),
                          se(XMLHttpRequest, `abort`, {
                            ns: T,
                            req: function (e) {
                              if (!b) {
                                var t = e.inst,
                                  n = N8(t, E);
                                ue(t, n) &&
                                  !n.xhrMonitoringState.abortDone &&
                                  ((n[_b] = 1),
                                  (n.xhrMonitoringState.abortDone = !0));
                              }
                            },
                            hkErr: g8(e, 13, T8 + `.abort` + D8),
                          }),
                          se(XMLHttpRequest, `setRequestHeader`, {
                            ns: T,
                            req: function (e, t, n) {
                              if (!b) {
                                var r = e.inst,
                                  i = N8(r, E);
                                i &&
                                  ue(r, i) &&
                                  (P8(r, t, n), s && F(t) && (i[Ob][t] = n));
                              }
                            },
                            hkErr: g8(e, 71, T8 + `.setRequestHeader` + D8),
                          }),
                          (i = !0)));
                    }),
                  );
              }
              function le(e, t, n) {
                var r = !1,
                  i = ((R(t) ? t : (t || {}).url || ``) || ``)[Mb]();
                if (
                  (j(C, function (e) {
                    var t = e;
                    (R(e) && (t = new RegExp(e)), (r ||= t.test(i)));
                  }),
                  r)
                )
                  return r;
                var a = _8(i, `?`),
                  o = _8(i, `#`);
                return (
                  (a === -1 || (o !== -1 && o < a)) && (a = o),
                  a !== -1 && (i = i.substring(0, a)),
                  f(e)
                    ? f(t) ||
                      (r =
                        (typeof t == `object` &&
                          t.Microsoft_ApplicationInsights_BypassAjaxInstrumentation ===
                            !0) ||
                        (n
                          ? n.Microsoft_ApplicationInsights_BypassAjaxInstrumentation ===
                            !0
                          : !1))
                    : (r =
                        e.Microsoft_ApplicationInsights_BypassAjaxInstrumentation ===
                          !0 ||
                        i.Microsoft_ApplicationInsights_BypassAjaxInstrumentation ===
                          !0),
                  !r && i && yv(i) && (r = !0),
                  r ? y[i] || (y[i] = 1) : y[i] && (r = !0),
                  r
                );
              }
              function ue(e, t, n) {
                var r = !0,
                  a = i;
                return (f(e) || (r = n === !0 || !f(t)), a && r);
              }
              function de() {
                var t = null;
                (e.core && e.core.getTraceCtx && (t = Cp(e[wb].getTraceCtx())),
                  !t && u && u.telemetryTrace && (t = Tv(u.telemetryTrace)));
                var n = Cp(t);
                return (
                  (n[vb] = n.traceId || Yd()),
                  (n[yb] = Wn(Yd(), 0, 16)),
                  l8(n, e[S8]())
                );
              }
              function fe(t, n, r) {
                if (n) {
                  r !== void 0 && (n[pb] = mo(mo({}, n.properties), r));
                  var i = t.getPartAProps();
                  we(k, e[wb], t, n, r, i);
                }
              }
              function pe(e, t, n, r) {
                var i = (e[C8] = e[C8] || { xh: [], i: {} }),
                  a = (i.i = i.i || {}),
                  o = (a[E] = a[E] || de());
                return (
                  (o[Kb] = t),
                  (o[hb] = n),
                  (o.xhrMonitoringState.openDone = !0),
                  (o[Ob] = {}),
                  (o.async = r),
                  (o[qb] = c),
                  o
                );
              }
              function me(t, n) {
                n.xhrMonitoringState[Jb] = Gh(
                  t,
                  `readystatechange`,
                  function () {
                    var r;
                    try {
                      t && t.readyState === 4 && ue(t, n) && ge(t);
                    } catch (n) {
                      var i = S(n);
                      (i && _8(i.toLowerCase(), `c00c023f`) !== -1) ||
                        m8(
                          e,
                          16,
                          T8 + ` 'readystatechange' event handler` + D8,
                          ((r = {}), (r[e8] = p8(t, E)), (r.exception = i), r),
                        );
                    }
                  },
                  T,
                );
              }
              function he(e) {
                try {
                  var t = e.responseType;
                  if (t === `` || t === `text`) return e[Yb];
                } catch {}
                return null;
              }
              function ge(t) {
                var n = N8(t, E);
                ((n[Xb] = Cv()), (n[Hb] = t[Hb]));
                function r(n, r) {
                  var i = r || {};
                  ((i.ajaxDiagnosticsMessage = p8(t, E)),
                    n && (i.exception = S(n)),
                    h8(e, 14, j8 + `ajax call` + O8, i));
                }
                ye(
                  `xmlhttprequest`,
                  n,
                  function () {
                    try {
                      var i = n[Zb](`Ajax`, s, function () {
                          var e = { statusText: t[Ub], headerMap: null },
                            n =
                              ((e[t8] = _e(t)),
                              (e.type = t.responseType),
                              (e[Yb] = he(t)),
                              (e.response = t.response),
                              e);
                          if (v) {
                            var r = t[Qb]();
                            if (r) {
                              var i = W(r).split(/[\r\n]+/),
                                a = {};
                              (j(i, function (e) {
                                var t = e.split(`: `),
                                  n = t.shift(),
                                  r = t.join(`: `);
                                F(n) && (a[n] = r);
                              }),
                                (n[Wb] = a));
                            }
                          }
                          return n;
                        }),
                        a = void 0;
                      try {
                        w && (a = w({ status: t[Hb], xhr: t }));
                      } catch {
                        h8(e, 104, A8);
                      }
                      (i ||
                        r(null, {
                          requestSentTime: n[Gb],
                          responseFinishedTime: n[Xb],
                        }),
                        fe(n, i, a));
                    } finally {
                      try {
                        var o = (t[C8] || { i: {} }).i || {};
                        o[E] && (o[E] = null);
                      } catch {}
                    }
                  },
                  function (e) {
                    r(e, null);
                  },
                );
              }
              function _e(t) {
                var n;
                try {
                  var r = t[Qb]();
                  if (r !== null && _8(r.toLowerCase(), Q[8]) !== -1)
                    return xv(t.getResponseHeader(Q[0]));
                } catch (r) {
                  h8(
                    e,
                    18,
                    k8,
                    ((n = {}), (n[e8] = p8(t, E)), (n.exception = S(r)), n),
                  );
                }
              }
              function ve(e, t) {
                if (t.requestUrl && h && g) {
                  var n = Tt();
                  if (n && z(n.mark)) {
                    M8++;
                    var r = h + e + `#` + M8;
                    n.mark(r);
                    var i = n.getEntriesByName(r);
                    i && i.length === 1 && (t.perfMark = i[0]);
                  }
                }
              }
              function ye(e, t, n, r) {
                var i = t.perfMark,
                  a = Tt(),
                  o = M,
                  s = ee,
                  c = t[hb],
                  l = 0;
                (function u() {
                  try {
                    if (a && i) {
                      l++;
                      for (
                        var d = null, f = a.getEntries(), p = f[gb] - 1;
                        p >= 0;
                        p--
                      ) {
                        var m = f[p];
                        if (m) {
                          if (m.entryType === `resource`)
                            m.initiatorType === e &&
                              (_8(m.name, c) !== -1 || _8(c, m.name) !== -1) &&
                              (d = m);
                          else if (
                            m.entryType === `mark` &&
                            m.name === i.name
                          ) {
                            t[$b] = d;
                            break;
                          }
                          if (m.startTime < i.startTime - 1e3) break;
                        }
                      }
                    }
                    !i || t.perfTiming || l >= o || t.async === !1
                      ? (i && z(a.clearMarks) && a.clearMarks(i.name),
                        (t.perfAttempts = l),
                        n())
                      : Nt(u, s);
                  } catch (e) {
                    r(e);
                  }
                })();
              }
              function be(t, n) {
                var r = de();
                ((r[Gb] = Cv()), (r[qb] = c));
                var i = t instanceof Request ? (t || {}).url || `` : t;
                if (i === ``) {
                  var a = sl();
                  a && a.href && (i = Ar(a.href, `#`)[0]);
                }
                (e.core && e.core.config && (i = Al(i, e[wb].config)),
                  (r[hb] = i));
                var o = `GET`;
                (n && n.method
                  ? (o = n[Kb])
                  : t && t instanceof Request && (o = t[Kb]),
                  (r[Kb] = o));
                var l = {};
                return (
                  s &&
                    new Headers(
                      (n ? n.headers : 0) ||
                        (t instanceof Request && t.headers) ||
                        {},
                    ).forEach(function (e, t) {
                      F(t) && (l[t] = e);
                    }),
                  (r[Ob] = l),
                  ve(w8, r),
                  r
                );
              }
              function xe(t) {
                var n = ``;
                try {
                  f(t) ||
                    (n +=
                      typeof t == `string`
                        ? `(url: '${t}')`
                        : `(url: '${t.url}')`);
                } catch (t) {
                  m8(e, 15, `Failed to grab failed fetch diagnostics message`, {
                    exception: S(t),
                  });
                }
                return n;
              }
              function Se(t, n, r, i, a, o, c) {
                if (!a) return;
                function l(t, n, i) {
                  var a = i || {};
                  ((a.fetchDiagnosticsMessage = xe(r)),
                    n && (a.exception = S(n)),
                    h8(e, t, j8 + `fetch call` + O8, a));
                }
                ((a[Xb] = Cv()),
                  (a[Hb] = n),
                  ye(
                    w8,
                    a,
                    function () {
                      var t = a[Zb](`Fetch`, s, o),
                        c;
                      try {
                        w && (c = w({ status: n, request: r, response: i }));
                      } catch {
                        h8(e, 104, A8);
                      }
                      (t ||
                        l(14, null, {
                          requestSentTime: a[Gb],
                          responseFinishedTime: a[Xb],
                        }),
                        fe(a, t, c));
                    },
                    function (e) {
                      l(18, e, null);
                    },
                  ));
              }
              function Ce(t) {
                if (t && t.headers)
                  try {
                    return xv(t[Db].get(Q[0]));
                  } catch (n) {
                    h8(e, 18, k8, {
                      fetchDiagnosticsMessage: xe(t),
                      exception: S(n),
                    });
                  }
              }
              function we(t, n, r, i, a, o) {
                var s = !0;
                (t.length > 0 &&
                  (s = y8(
                    n,
                    t,
                    {
                      item: i,
                      properties: a,
                      sysProperties: o,
                      context: r ? r[Sb] : null,
                      aborted: r ? !!r[_b] : !1,
                    },
                    `initializer`,
                  )),
                  s && e[Ab](i, a, o));
              }
            }),
            n
          );
        }
        return (
          (t.prototype.processTelemetry = function (e, t) {
            this.processNext(e, t);
          }),
          (t.prototype.addDependencyInitializer = function (e) {
            return null;
          }),
          (t.identifier = `AjaxDependencyPlugin`),
          t
        );
      })(Jp)));
  }))();
}
var H8;
function U8() {
  return (U8 = e(() => {
    H8 = (function () {
      function e() {}
      return e;
    })();
  }))();
}
var W8;
function G8() {
  return (G8 = e(() => {
    W8 = (function () {
      function e() {
        ((this.id = `browser`), (this.deviceClass = `Browser`));
      }
      return e;
    })();
  }))();
}
var K8, q8;
function J8() {
  return (J8 = e(() => {
    (S2(),
      (K8 = `3.4.6`),
      (q8 = (function () {
        function e(e, t) {
          var n = this,
            r = qu(e, function () {
              var t = e.sdkExtension;
              n.sdkVersion = (t ? t + `_` : ``) + `javascript:` + K8;
            });
          t && t.add(r);
        }
        return e;
      })()));
  }))();
}
var Y8;
function X8() {
  return (X8 = e(() => {
    Y8 = (function () {
      function e() {}
      return e;
    })();
  }))();
}
var Z8, Q8, $8, ex, tx, nx, rx, ix, ax, ox, sx, cx, lx, ux, dx, fx, px, mx, hx;
function gx() {
  return (gx = e(() => {
    ((Z8 = `session`),
      (Q8 = `sessionManager`),
      ($8 = `isUserCookieSet`),
      (ex = `isNewUser`),
      (tx = `applySessionContext`),
      (nx = `applyApplicationContext`),
      (rx = `applyOperationContext`),
      (ix = `applyOperatingSystemContxt`),
      (ax = `applyLocationContext`),
      (ox = `applyInternalContext`),
      (sx = `getSessionId`),
      (cx = `sessionCookiePostfix`),
      (lx = `automaticSession`),
      (ux = `accountId`),
      (dx = `authenticatedId`),
      (fx = `acquisitionDate`),
      (px = `renewalDate`),
      (mx = `cookieSeparator`),
      (hx = `authUserCookieName`));
  }))();
}
var _x, vx, yx, bx, xx, Sx;
function Cx() {
  return (Cx = e(() => {
    (is(),
      S2(),
      gx(),
      (_x = `ai_session`),
      (vx = 864e5),
      (yx = 18e5),
      (bx = 6e4),
      (xx = (function () {
        function e() {}
        return e;
      })()),
      (Sx = (function () {
        function e(t, n, r) {
          var i = this,
            a,
            o,
            s = pd(n),
            c = Cf(n),
            l,
            u;
          Mo(e, i, function (e) {
            t ||= {};
            var n = qu(t, function (e) {
              ((l = t.sessionExpirationMs || vx),
                (u = t.sessionRenewalMs || yx),
                (a = _x + (t.sessionCookiePostfix || t.namePrefix || ``)));
            });
            (r && r.add(n),
              (e[lx] = new xx()),
              (e.update = function () {
                var t = be(),
                  n = !1,
                  r = e[lx];
                if ((r.id || (n = !i(r, t)), !n && l > 0)) {
                  var a = t - r[fx],
                    s = t - r[px];
                  ((n = a < 0 || s < 0), (n ||= a > l), (n ||= s > u));
                }
                n ? f(t) : (!o || t - o > bx) && p(r, t);
              }),
              (e.backup = function () {
                var t = e[lx];
                m(t.id, t[fx], t[px]);
              }));
            function i(e, t) {
              var n = !1,
                r = c.get(a);
              if (r && z(r.split)) n = d(e, r);
              else {
                var i = qm(s, a);
                i && (n = d(e, i));
              }
              return n || !!e.id;
            }
            function d(e, t) {
              var n = !1,
                r = `, session will be reset`,
                i = t.split(`|`);
              if (i.length >= 2)
                try {
                  var a = +i[1] || 0,
                    o = +i[2] || 0;
                  isNaN(a) || a <= 0
                    ? Z(s, 2, 27, `AI session acquisition date is 0` + r)
                    : isNaN(o) || o <= 0
                      ? Z(s, 2, 27, `AI session renewal date is 0` + r)
                      : i[0] &&
                        ((e.id = i[0]), (e[fx] = a), (e[px] = o), (n = !0));
                } catch (e) {
                  Z(
                    s,
                    1,
                    9,
                    `Error parsing ai_session value [` +
                      (t || ``) +
                      `]` +
                      r +
                      ` - ` +
                      X(e),
                    { exception: S(e) },
                  );
                }
              return n;
            }
            function f(n) {
              var r = t.getNewId || $l;
              ((e[lx].id = r(t.idLength || 22)),
                (e[lx][fx] = n),
                p(e[lx], n),
                Km() ||
                  Z(
                    s,
                    2,
                    0,
                    `Browser does not support local storage. Session durations will be inaccurate.`,
                  ));
            }
            function p(e, n) {
              var r = e[fx];
              e[px] = n;
              var i = u,
                s = r + l - n,
                d = [e.id, r, n],
                f = 0;
              f = s < i ? s / 1e3 : i / 1e3;
              var p = t.cookieDomain || null;
              (c.set(a, d.join(`|`), l > 0 ? f : null, p), (o = n));
            }
            function m(e, t, n) {
              Jm(s, a, [e, t, n].join(`|`));
            }
          });
        }
        return ((e.__ieDyn = 1), e);
      })()));
  }))();
}
function wx(e) {
  return !(typeof e != `string` || !e || e.match(/,|;|=| |\|/));
}
var Tx;
function Ex() {
  return (Ex = e(() => {
    (is(),
      S2(),
      G(),
      gx(),
      (Tx = (function () {
        function e(t, n, r) {
          ((this.isNewUser = !1), (this.isUserCookieSet = !1));
          var i = pd(n),
            a = Cf(n),
            o;
          Mo(e, this, function (n) {
            N(n, `config`, {
              g: function () {
                return t;
              },
            });
            var s = qu(t, function () {
              var r = t.userCookiePostfix || ``;
              o = e.userCookieName + r;
              var s = a.get(o);
              if (s) {
                n[ex] = !1;
                var d = s.split(e[mx]);
                d.length > 0 && ((n.id = d[0]), (n[$8] = !!n.id));
              }
              (n.id ||
                ((n.id = c()),
                u(l(n.id).join(e[mx])),
                Ym(i, (t.namePrefix || ``) + `ai_session`)),
                (n[ux] = t.accountId || void 0));
              var f = a.get(e[hx]);
              if (f) {
                f = decodeURI(f);
                var p = f.split(e[mx]);
                (p[0] && (n[dx] = p[0]),
                  p.length > 1 && p[1] && (n[ux] = p[1]));
              }
            });
            r && r.add(s);
            function c() {
              var e = t || {};
              return (e.getNewId || $l)(e.idLength ? t.idLength : 22);
            }
            function l(e) {
              var t = xc(new Date());
              return ((n.accountAcquisitionDate = t), (n[ex] = !0), [e, t]);
            }
            function u(e) {
              n[$8] = a.set(o, e, 31536e3);
            }
            ((n.setAuthenticatedUserContext = function (t, r, o) {
              if ((o === void 0 && (o = !1), !wx(t) || (r && !wx(r))))
                Z(
                  i,
                  2,
                  60,
                  `Setting auth user context failed. User auth/account id should be of type string, and not contain commas, semi-colons, equal signs, spaces, or vertical-bars.`,
                  !0,
                );
              else {
                n[dx] = t;
                var s = n[dx];
                (r && ((n[ux] = r), (s = [n[dx], n.accountId].join(e[mx]))),
                  o && a.set(e[hx], encodeURI(s)));
              }
            }),
              (n.clearAuthenticatedUserContext = function () {
                ((n[dx] = null), (n[ux] = null), a.del(e[hx]));
              }),
              (n.update = function (t) {
                (n.id === t && n.isUserCookieSet) || u(l(t || c()).join(e[mx]));
              }));
          });
        }
        return (
          (e.cookieSeparator = `|`),
          (e.userCookieName = `ai_user`),
          (e.authUserCookieName = `ai_authUser`),
          e
        );
      })()));
  }))();
}
function Dx(e, t) {
  e && e[t] && Nn(e[t]).length === 0 && delete e[t];
}
function Ox() {
  return null;
}
function kx(e) {
  var t = e ? e.getTraceCtx() : null,
    n = {};
  function r() {
    var r = e ? e.getTraceCtx() : null;
    return (t && r !== t && (n = {}), r);
  }
  function i(e) {
    var t,
      i = r();
    if (!u(n[e])) t = n[e];
    else if (i) {
      if (e in i) t = i[e];
      else {
        var a = `get` + it(e);
        z(i[a]) && (t = i[a]);
      }
      z(t) && (t = Ce(t, i));
    }
    return t;
  }
  function a(e, i, a) {
    var o = r();
    if (o) {
      if (e in o) z(o[e]) ? Ce(o[e], o, [i]) : (o[e] = i);
      else {
        var s = `set` + it(e);
        z(o[s]) && o[s](i);
      }
      ((n[e] = Mx), i && R(i) && a && a() !== i && ((t = o), (n[e] = i)));
    }
  }
  function o() {
    return i(`traceId`);
  }
  function s() {
    var e = r(),
      t = n.spanId;
    if (e && u(t)) {
      var a = e.parentCtx;
      t = e.spanId || (a ? a.spanId : Mx);
    }
    return t || i(`spanId`);
  }
  function c() {
    return i(`traceFlags`);
  }
  function l() {
    return $0(e ? e.logger : null, i(`getName`) || i(`pageName`));
  }
  function d(e, t) {
    return function (n) {
      a(e, n, t);
    };
  }
  return P(
    {},
    {
      traceID: { g: o, s: d(`traceId`, o) },
      parentID: { g: s, s: d(`spanId`, s) },
      traceFlags: { g: c, s: d(`traceFlags`, c) },
      name: { g: l, s: d(`pageName`, l) },
    },
  );
}
var Ax, jx, Mx, Nx;
function Px() {
  return (Px = e(() => {
    (is(),
      Lm(),
      S2(),
      G(),
      U8(),
      G8(),
      J8(),
      X8(),
      Cx(),
      Ex(),
      gx(),
      (Ax = `ext`),
      (jx = `tags`),
      (Nx = (function () {
        function e(t, n, r) {
          var i = this,
            a = t.logger;
          Mo(e, this, function (e) {
            ((e.appId = Ox),
              (e[sx] = Ox),
              (e.application = new H8()),
              (e.internal = new q8(n, r)),
              Fe() &&
                ((e[Q8] = new Sx(n, t, r)),
                (e.device = new W8()),
                (e.location = new Y8()),
                (e.user = new Tx(n, t, r)),
                (e[Z8] = new xx()),
                N(e, `telemetryTrace`, {
                  l: je(function () {
                    return kx(t);
                  }),
                })),
              (e[sx] = function () {
                var t = e[Z8],
                  n = null;
                if (t && R(t.id)) n = t.id;
                else {
                  var r = (e.sessionManager || {})[lx];
                  n = r && R(r.id) ? r.id : null;
                }
                return n;
              }),
              (e[tx] = function (t, n) {
                Sc(Cc(t.ext, u2.AppExt), `sesId`, e[sx](), R);
              }),
              (e[ix] = function (t, n) {
                Sc(t.ext, u2.OSExt, e.os);
              }),
              (e[nx] = function (t, n) {
                var r = e.application;
                if (r) {
                  var i = Cc(t, jx);
                  (Sc(i, $.applicationVersion, r.ver, R),
                    Sc(i, $.applicationBuild, r.build, R));
                }
              }),
              (e.applyDeviceContext = function (t, n) {
                var r = e.device;
                if (r) {
                  var i = Cc(Cc(t, Ax), u2.DeviceExt);
                  (Sc(i, `localId`, r.id, R),
                    Sc(i, `ip`, r.ip, R),
                    Sc(i, `model`, r.model, R),
                    Sc(i, `deviceClass`, r.deviceClass, R));
                }
              }),
              (e[ox] = function (t, n) {
                var r = e.internal;
                if (r) {
                  var i = Cc(t, jx);
                  (Sc(i, $.internalAgentVersion, r.agentVersion, R),
                    Sc(i, $.internalSdkVersion, $0(a, r.sdkVersion, 64), R),
                    (t.baseType === wd.dataType ||
                      t.baseType === `PageviewData`) &&
                      (Sc(i, $.internalSnippet, r.snippetVer, R),
                      Sc(i, $.internalSdkSrc, r.sdkSrc, R)));
                }
              }),
              (e[ax] = function (e, t) {
                var n = i.location;
                n && Sc(Cc(e, jx, []), $.locationIp, n.ip, R);
              }),
              (e[rx] = function (t, n) {
                var r = e.telemetryTrace;
                if (r) {
                  var i = Cc(Cc(t, Ax), u2.TraceExt, {
                    traceID: void 0,
                    parentID: void 0,
                  });
                  (Sc(i, `traceID`, r.traceID, R, f),
                    Sc(i, `name`, r.name, R, f),
                    Sc(i, `parentID`, r.parentID, R, f));
                }
              }),
              (e.applyWebContext = function (e, t) {
                var n = i.web;
                n && Sc(Cc(e, Ax), u2.WebExt, n);
              }),
              (e.applyUserContext = function (t, n) {
                var r = e.user;
                if (r) {
                  Sc(Cc(t, jx, []), $.userAccountId, r[ux], R);
                  var i = Cc(Cc(t, Ax), u2.UserExt);
                  (Sc(i, `id`, r.id, R), Sc(i, `authId`, r[dx], R));
                }
              }),
              (e.cleanUp = function (e, t) {
                var n = e.ext;
                n &&
                  (Dx(n, u2.DeviceExt),
                  Dx(n, u2.UserExt),
                  Dx(n, u2.WebExt),
                  Dx(n, u2.OSExt),
                  Dx(n, u2.AppExt),
                  Dx(n, u2.TraceExt));
              }));
          });
        }
        return ((e.__ieDyn = 1), e);
      })()));
  }))();
}
var Fx, Ix, Lx, Rx, zx;
function Bx() {
  return (Bx = e(() => {
    (go(),
      is(),
      S2(),
      G(),
      Px(),
      gx(),
      (Lx = null),
      (Rx = le(
        ((Fx = {
          accountId: Lx,
          sessionRenewalMs: 18e5,
          samplingPercentage: 100,
          sessionExpirationMs: 864e5,
          cookieDomain: Lx,
          sdkExtension: Lx,
          isBrowserLinkTrackingEnabled: !1,
          appId: Lx,
        }),
        (Fx[sx] = Lx),
        (Fx.namePrefix = Ix),
        (Fx[cx] = Ix),
        (Fx.userCookiePostfix = Ix),
        (Fx.idLength = 22),
        (Fx.getNewId = Lx),
        Fx),
      )),
      (zx = (function (e) {
        lo(t, e);
        function t() {
          var n = e.call(this) || this;
          ((n.priority = 110), (n.identifier = y2));
          var r, i, a;
          return (
            Mo(t, n, function (e, t) {
              (n(),
                N(e, `context`, {
                  g: function () {
                    return i;
                  },
                }),
                (e.initialize = function (e, n, r, i) {
                  (t.initialize(e, n, r, i), o(e));
                }),
                (e.processTelemetry = function (t, n) {
                  if (!f(t)) {
                    ((n = e._getTelCtx(n)),
                      t.name === Uv && n.diagLog().resetInternalMessageCount());
                    var r = i || {};
                    r.session &&
                      !R(i.session.id) &&
                      r.sessionManager &&
                      r[Q8].update();
                    var o = r.user;
                    if (
                      (o && !o.isUserCookieSet && o.update(r.user.id),
                      s(t, n),
                      o && o.isNewUser && ((o[ex] = !1), !a))
                    ) {
                      var c = new wd(72, (rr() || {}).userAgent || ``);
                      gd(n.diagLog(), 1, c);
                    }
                    e.processNext(t, n);
                  }
                }),
                (e._doTeardown = function (e, t) {
                  n();
                }));
              function n() {
                ((r = null), (i = null), (a = !0));
              }
              function o(t) {
                var n = e.identifier,
                  o = e.core;
                (e._addHook(
                  qu(t, function () {
                    var i = Op(null, t, o);
                    (t.storagePrefix && Wm(t.storagePrefix),
                      (a = t.disableUserInitMessage !== !1),
                      (r = i.getExtCfg(n, Rx)),
                      (e._extConfig = r));
                  }),
                ),
                  (i = new Nx(o, r, e._unloadHooks)),
                  (e.context.appId = function () {
                    var e = o.getPlugin(b2);
                    return e ? e.plugin._appId : null;
                  }));
              }
              function s(t, n) {
                (Cc(t, `tags`, []), Cc(t, `ext`, {}));
                var r = e.context;
                (r[tx](t, n),
                  r[nx](t, n),
                  r.applyDeviceContext(t, n),
                  r[rx](t, n),
                  r.applyUserContext(t, n),
                  r[ix](t, n),
                  r.applyWebContext(t, n),
                  r[ax](t, n),
                  r[ox](t, n),
                  r.cleanUp(t, n));
              }
            }),
            n
          );
        }
        return ((t.__ieDyn = 1), t);
      })(Jp)));
  }))();
}
var Vx,
  Hx,
  Ux,
  Wx,
  Gx,
  Kx,
  qx,
  Jx,
  Yx,
  Xx,
  Zx,
  Qx,
  $x,
  e5,
  t5,
  n5,
  r5,
  i5,
  a5,
  o5,
  s5,
  c5;
function l5() {
  return (l5 = e(() => {
    ((Vx = `AuthenticatedUserContext`),
      (Hx = `track`),
      (Ux = `snippet`),
      (Wx = `getCookieMgr`),
      (Gx = `startTrackPage`),
      (Kx = `stopTrackPage`),
      (qx = `flush`),
      (Jx = `startTrackEvent`),
      (Yx = `stopTrackEvent`),
      (Xx = `addTelemetryInitializer`),
      Xx + ``,
      (Zx = `pollInternalLogs`),
      (Qx = `getPlugin`),
      ($x = `evtNamespace`),
      (e5 = Hx + `Event`),
      (t5 = Hx + `Trace`),
      (n5 = Hx + `Metric`),
      (r5 = Hx + `PageView`),
      (i5 = Hx + `Exception`),
      (a5 = Hx + `DependencyData`),
      (o5 = `set` + Vx),
      (s5 = `clear` + Vx),
      (c5 = `https://js.monitor.azure.com/scripts/b/ai.config.1.cfg.json`));
  }))();
}
var u5,
  d5,
  f5,
  p5,
  m5,
  h5,
  g5,
  _5,
  v5,
  y5,
  b5,
  x5,
  S5,
  C5,
  w5,
  T5,
  E5,
  D5,
  O5,
  k5,
  A5,
  j5,
  M5,
  N5,
  P5;
function F5() {
  return (F5 = e(() => {
    ((u5 = `connectionString`),
      (d5 = `version`),
      (f5 = `queue`),
      (p5 = `instrumentationKey`),
      (m5 = `userOverrideEndpointUrl`),
      (h5 = `endpointUrl`),
      (g5 = `onunloadFlush`),
      (_5 = `context`),
      (v5 = `initialize`),
      (y5 = `logger`),
      (b5 = `addHousekeepingBeforeUnload`),
      (x5 = `sendMessage`),
      (S5 = `unload`),
      (C5 = `removeNotificationListener`),
      (w5 = `updateSnippetDefinitions`),
      (T5 = `spanContext`),
      (E5 = `traceId`),
      (D5 = `parentSpanContext`),
      (O5 = `spanId`),
      (k5 = `kind`),
      (A5 = `baseData`),
      (j5 = `type`),
      (M5 = `responseCode`),
      (N5 = `target`),
      (P5 = `traceFlags`));
  }))();
}
function I5() {
  return [
    e7,
    G_,
    K_,
    q_,
    J_,
    Y_,
    X_,
    Z_,
    Q_,
    $_,
    e1,
    t1,
    n1,
    r1,
    i1,
    a1,
    o1,
    s1,
    c1,
    l1,
    u1,
    d1,
    f1,
    p1,
    m1,
    h1,
    g1,
    _1,
    v1,
    $5 + `status_text`,
    y1,
    b1,
    x1,
    S1,
    C1,
    w1,
    T1,
    E1,
    D1,
    O1,
    k1,
    A1,
    j1,
    M1,
    N1,
    P1,
    F1,
    I1,
    L1,
    R1,
    z1,
    B1,
    V1,
    H1,
    U1,
  ];
}
function L5(e, t, n, r) {
  var i = (e.tags = e.tags || []),
    a = t.attribContainer || Vg(t.attributes);
  ((i[n.operationId] = t[T5]()[E5]),
    (t.parentSpanContext || {}).spanId && (i[n.operationParentId] = t[D5][O5]));
  var o = a.get(H_);
  o && (i[n.userAuthUserId] = V(o));
  var s = a.get(U_);
  s && (i[n.userId] = V(s));
  var c = l0(a);
  (c && (i[`ai.user.userAgent`] = String(c)),
    a0(a) && (i[n.operationSyntheticSource] = `True`));
  var l = a.get(V_);
  if ((l && (i[n.locationIp] = V(l)), t.kind === 1)) {
    var u = d0(a);
    if ((l || (i[n.locationIp] = s0(a)), u)) {
      var d = a.get(W_),
        f = u0(a);
      if (((i[n.operationName] = t.name), d))
        i[n.operationName] = u + ` ` + Al(V(d), r);
      else if (f)
        try {
          var p = Al(dv(V(f)), r);
          i[n.operationName] = u + ` ` + p;
        } catch {}
    } else i[n.operationName] = t.name;
  } else {
    var m = a.get(n.operationName);
    m && (i[n.operationName] = m);
  }
}
function R5(e, t) {
  var n = !1;
  return (
    (dr(t7.v, e) || Ir(e, `microsoft.`) || e === t.operationName) && (n = !0), n
  );
}
function z5(e, t, n) {
  if (n) {
    var r = (e[A5] = e.baseData || {}),
      i = (r.properties = r.properties || {});
    n.forEach(function (e, n) {
      R5(e, t) || (i[e] = n);
    });
  }
}
function B5(e, t, n, r) {
  if (n) {
    var i = u0(t);
    if (i)
      try {
        var a = dv(V(i));
        a && (e.name = n + ` ` + Al(a, r));
      } catch {}
    ((e[j5] = `Http`), (e.data = Al(r0(t), r)));
    var o = f0(t);
    o && (e[M5] = +o);
    var s = v0(t);
    if (s) {
      try {
        var c = Q5.v.exec(s);
        if (c !== null) {
          var l = c[1],
            u = c[3];
          ((l === `https` && u === `:443`) || (l === `http` && u === `:80`)) &&
            (s = c[1] + c[2] + c[4]);
        }
      } catch {}
      e[N5] = s;
    }
  }
  return !!n;
}
function V5(e, t, n) {
  if (n) {
    String(n) === `mysql`
      ? (e[j5] = `mysql`)
      : String(n) === `postgresql`
        ? (e[j5] = `postgresql`)
        : String(n) === `mongodb`
          ? (e[j5] = `mongodb`)
          : String(n) === `redis`
            ? (e[j5] = `redis`)
            : y0(String(n))
              ? (e[j5] = `SQL`)
              : (e[j5] = String(n));
    var r = t.get(n1),
      i = t.get(r1);
    r ? (e.data = String(r)) : i && (e.data = String(i));
    var a = v0(t),
      o = t.get(i1);
    a ? (e[N5] = o ? a + `|` + V(o) : a) : (e[N5] = V(o || n));
  }
  return !!n;
}
function H5(e, t, n) {
  if (n) {
    Sr(n) === `wcf` ? (e[j5] = `WCF Service`) : (e[j5] = `GRPC`);
    var r = t.get(o1);
    f(r) || (e[M5] = +r);
    var i = v0(t);
    i ? (e[N5] = V(i)) : (e[N5] = String(n));
  }
  return !!n;
}
function U5(e, t, n) {
  var r = t.attribContainer || Vg(t.attributes),
    i = `Dependency`;
  t.kind === 3
    ? (i = `Queue Message`)
    : t.kind === 0 && t.parentSpanContext && (i = `InProc`);
  var a = t[T5](),
    o = {
      name: t.name,
      id: a.spanId || e.getTraceCtx().spanId,
      success: (t.status || {}).code !== 2,
      responseCode: 0,
      type: i,
      duration: u_(t.duration),
      data: ``,
      target: ``,
      properties: void 0,
      measurements: void 0,
    };
  return (
    B5(o, r, d0(r), e.config) ||
      V5(o, r, r.get(`db.system`)) ||
      H5(o, r, r.get(a1)),
    f2(o, Pm, Gv.replace(`{0}.`, ``), e[y5])
  );
}
function W5(e, t, n) {
  var r = t.attribContainer || Vg(t.attributes),
    i = t[T5](),
    a = {
      name: t.name,
      id: i.spanId || e.getTraceCtx().spanId,
      success:
        t.status.code === 0 ? (Number(f0(r)) || 0) < 400 : t.status.code === 1,
      responseCode: 0,
      duration: u_(t.duration),
      source: void 0,
    },
    o = d0(r),
    s = r.get(o1);
  if (o) {
    a.url = Al(r0(r), e.config);
    var c = f0(r);
    c && (a[M5] = +c);
  } else s && (a[M5] = +s);
  return f2(a, Fm, Kv.replace(`{0}.`, ``), e[y5]);
}
function G5(e, t) {
  var n = null,
    r = t.attribContainer || Vg(t.attributes),
    i = $,
    a = t[k5];
  if (
    (a == 1 || a == 4
      ? (n = W5(e, t, i))
      : (a == 2 || a == 3 || a == 0) && (n = U5(e, t, i)),
    n)
  ) {
    var o = (n[A5] = n.baseData || {});
    o.startTime = new Date(u_(t.startTime));
    var s = (n.ext = n.ext || {}),
      c = (s.dt = s.dt || {});
    ((c.spanId = c.spanId || t.spanContext().spanId),
      (c.traceId = c.traceId || t.spanContext().traceId));
    var l = t[T5]()[P5];
    f(l) || (c[P5] = c.traceFlags || l);
    var u = (s[u2.TraceExt] = s[u2.TraceExt] || {});
    (f(u.parentID) && (u.parentID = (t.parentSpanContext || {}).spanId || ``),
      L5(n, t, i, e.config),
      z5(n, i, r));
    var d = r.get(`microsoft.sample_rate`);
    f(d) || (n.sampleRate = Number(d));
    var p = r.get(J5) || r.get(q5);
    p && (t.kind === 0 && (o[j5] = `InProc | ` + p), p === Y5 && K5(n, t));
  }
  return n;
}
function K5(e, t) {
  var n = (e[A5] = e.baseData || {}),
    r = t.attribContainer || Vg(t.attributes),
    i = r.get(J5) || r.get(q5),
    a = V(r.get(`net.peer.name`) || r.get(`peer.address`) || `unknown`).replace(
      /\/$/g,
      ``,
    ),
    o = r.get(X5) || `unknown`,
    s = n.type || ``,
    c = t[k5];
  if (c === 2) ((s = i), (n[N5] = a + `/` + o));
  else if (c === 3) ((s = `Queue Message | ` + i), (n[N5] = a + `/` + o));
  else if (c === 4) {
    ((s = `Queue Message | ` + i), (n.source = a + `/` + o));
    var l = (n.measurements = n.measurements || {}),
      u = r.get(`timeSinceEnqueued`);
    if (u) l[Z5] = Number(u);
    else {
      var d = parseFloat(V(r.get(`enqueuedTime`)));
      (isNaN(d) && (d = 0), (l[Z5] = u_(t.startTime) - d));
    }
  }
  n[j5] = s;
}
var q5, J5, Y5, X5, Z5, Q5, $5, e7, t7;
function n7() {
  return (n7 = e(() => {
    (Lm(),
      S2(),
      G(),
      l5(),
      F5(),
      (q5 = `az.namespace`),
      (J5 = `azure.resource_provider.namespace`),
      (Y5 = `Microsoft.EventHub`),
      (X5 = `message_bus.destination`),
      (Z5 = `timeSinceEnqueued`),
      (Q5 = Ee(function () {
        return new RegExp(/(https?)(:\/\/.*)(:\d+)(\S*)/);
      })),
      ($5 = `http.`),
      (e7 = `_MS.ProcessedByMetricExtractors`),
      (t7 = Ee(I5)));
  }))();
}
function r7(e) {
  return e && e > 0;
}
function i7(e, t) {
  return ys(function (n, r) {
    as(t, function (t) {
      var r = t && t.value,
        i = null;
      (!t.rejected && r && ((e[u5] = r), (i = Nv(r))), n(i));
    });
  });
}
function a7(e, t, n, r) {
  var i = je(t0, [{ host: e }]);
  return (
    e.core.setTraceProvider(
      je(function () {
        return x_(e, t, i.v, n, r);
      }),
    ),
    i
  );
}
function o7() {
  if (u7) return u7;
  var e = null,
    t = [`://js.monitor.azure.com/`, `://az416426.vo.msecnd.net/`];
  try {
    var n = (document || {}).currentScript;
    n && (e = n.src);
  } catch {}
  if (e) {
    try {
      var r = e.toLowerCase();
      if (r) {
        var i = ``;
        j(t, function (e, t) {
          if (Pr(r, e) !== -1)
            return (
              (i = `cdn` + (t + 1)),
              Pr(r, `/scripts/`) === -1 &&
                (Pr(r, `/next/`) === -1
                  ? Pr(r, `/beta/`) !== -1 && (i += `-beta`)
                  : (i += `-next`)),
              (u7 = i + ``),
              -1
            );
        });
      }
    } catch {}
    u7 = e;
  }
  return u7;
}
var s7,
  c7,
  l7,
  u7,
  d7,
  f7,
  p7,
  m7,
  h7,
  g7,
  _7,
  v7,
  y7,
  b7,
  x7,
  S7,
  C7,
  w7,
  T7,
  E7;
function D7() {
  return (D7 = e(() => {
    (is(),
      L4(),
      r3(),
      o3(),
      db(),
      nd(),
      S2(),
      V8(),
      Bx(),
      Vs(),
      G(),
      l5(),
      F5(),
      n7(),
      (d7 = `dependencies`),
      (f7 = `properties`),
      (p7 = `_snippetVersion`),
      (m7 = `appInsightsNew`),
      (h7 = `getSKUDefaults`),
      (g7 = [Ux, d7, f7, p7, m7, h7, `trace`, `otelApi`]),
      (_7 = [Ux, d7, f7, p7, m7, h7]),
      (v7 = `iKeyUsage`),
      (y7 = `CdnUsage`),
      (b7 = `SdkLoaderVer`),
      (x7 = `SdkStats`),
      (S7 = `3.4.6`),
      (C7 = {
        disabled: !0,
        limit: fc({ samplingRate: 100, maxSendNumber: 1 }),
        interval: fc({ monthInterval: 3, daysOfMonth: [28] }),
      }),
      (w7 = {
        disabled: !1,
        limit: fc({ samplingRate: 100, maxSendNumber: 96 }),
        interval: { dayInterval: 1 },
      }),
      (T7 = {
        connectionString: void 0,
        endpointUrl: void 0,
        instrumentationKey: void 0,
        userOverrideEndpointUrl: void 0,
        diagnosticLogInterval: mc(r7, 1e4),
        featureOptIn:
          ((s7 = {}),
          (s7[v7] = { mode: 3 }),
          (s7[y7] = { mode: 2 }),
          (s7[b7] = { mode: 2 }),
          (s7[i3] = { mode: 1 }),
          (s7[a3] = { mode: 1 }),
          (s7[x7] = { mode: 3 }),
          s7),
        sdkStats: fc({ int: 9e5 }),
        throttleMgrCfg: fc(
          ((c7 = {}),
          (c7[109] = fc(C7)),
          (c7[106] = fc(C7)),
          (c7[111] = fc(C7)),
          (c7[110] = fc(C7)),
          (c7[yh] = fc(w7)),
          c7),
        ),
        extensionConfig: fc(
          ((l7 = {}),
          (l7.AppInsightsCfgSyncPlugin = fc({ cfgUrl: c5, syncMode: 2 })),
          l7),
        ),
      }),
      (E7 = (function () {
        function e(t) {
          var n = this,
            r,
            i,
            a,
            o,
            s,
            c,
            l,
            u,
            d,
            p,
            m,
            h,
            g,
            v,
            y,
            b;
          Mo(e, this, function (e) {
            (E(),
              N(e, `config`, {
                g: function () {
                  return u;
                },
              }),
              j(
                [`pluginVersionStringArr`, `pluginVersionString`],
                function (t) {
                  N(e, t, {
                    g: function () {
                      return l ? l[t] : null;
                    },
                  });
                },
              ),
              (o = `` + (t.sv || t.version || ``)),
              (t[f5] = t.queue || []),
              (t[d5] = t.version || 2));
            var x = Ku(t.config || {}, T7);
            ((u = x.cfg),
              (d = new I4()),
              N(e, `appInsights`, {
                g: function () {
                  return d;
                },
              }),
              (i = new zx()),
              (r = new B8()),
              (a = new ub()),
              (l = new xm()),
              N(e, `core`, {
                g: function () {
                  return l;
                },
              }),
              N(e, `otelApi`, {
                g: function () {
                  return y ? y.v : null;
                },
              }),
              N(e, `trace`, {
                g: function () {
                  return y ? y.v.trace : null;
                },
              }),
              O(
                qu(x, function () {
                  var e = u[u5];
                  if (_(e)) {
                    var t = ys(function (t, n) {
                        as(i7(u, e), function (e) {
                          if (e.rejected) t(null);
                          else {
                            var n = u[p5],
                              r = e.value;
                            ((n = (r && r.instrumentationkey) || n), t(n));
                          }
                        });
                      }),
                      n = u[m5];
                    (f(n) &&
                      (n = ys(function (t, n) {
                        as(i7(u, e), function (e) {
                          if (e.rejected) t(null);
                          else {
                            var n = u[h5],
                              r = e.value,
                              i = r && r.ingestionendpoint;
                            ((n = i ? i + ed : n), t(n));
                          }
                        });
                      })),
                      (u[p5] = t),
                      (u[h5] = n));
                  }
                  if (R(e) && e) {
                    var r = Nv(e),
                      i = r.ingestionendpoint;
                    ((u.endpointUrl = u.userOverrideEndpointUrl
                      ? u[m5]
                      : i + ed),
                      (u[p5] = r.instrumentationkey || u.instrumentationKey));
                  }
                  u.endpointUrl = u.userOverrideEndpointUrl ? u[m5] : u[h5];
                }),
              ),
              (e[Ux] = t),
              (e[qx] = function (e, t) {
                e === void 0 && (e = !0);
                var n;
                return (
                  tp(
                    l,
                    function () {
                      return `AISKU.flush`;
                    },
                    function () {
                      e &&
                        !t &&
                        (n = xs(function (e) {
                          t = e;
                        }));
                      var r = 1,
                        i = function () {
                          (r--, r === 0 && t());
                        };
                      (j(l.getChannels(), function (t) {
                        t && (r++, t[qx](e, i));
                      }),
                        i());
                    },
                    null,
                    e,
                  ),
                  n
                );
              }),
              (e[g5] = function (e) {
                (e === void 0 && (e = !0),
                  j(l.getChannels(), function (t) {
                    t.onunloadFlush ? t[g5]() : t[qx](e);
                  }));
              }),
              (e.loadAppInsights = function (t, n, s) {
                (t === void 0 && (t = !1),
                  t && nt(`Legacy Mode is no longer supported`));
                function c(t) {
                  if (t) {
                    var n = ``;
                    (f(o) || (n += o),
                      e.context &&
                        e.context.internal &&
                        (e[_5].internal.snippetVer = n || `-`),
                      A(e, function (e, n) {
                        R(e) &&
                          !z(n) &&
                          e &&
                          e[0] !== `_` &&
                          U(g7, e) === -1 &&
                          t[e] !== n &&
                          (t[e] = n);
                      }));
                  }
                }
                return (
                  tp(
                    e.core,
                    function () {
                      return `AISKU.loadAppInsights`;
                    },
                    function () {
                      (l[v5](u, [a, i, r, d, p], n, s), (m ||= new jv(l)));
                      var t = mh();
                      (l.setStatsMgr(t),
                        l.addUnloadHook(
                          t.init(
                            l,
                            function (e) {
                              try {
                                var t = new xm();
                                return (
                                  (e.maxBatchInterval = 1),
                                  t[v5](e, [new ub()]),
                                  t
                                );
                              } catch {
                                return (
                                  Z(
                                    l[y5],
                                    2,
                                    113,
                                    `Failed to create SDK Stats core`,
                                  ),
                                  null
                                );
                              }
                            },
                            yh,
                            m.useFeature,
                          ),
                        ),
                        (y = a7(e, `aisku`, C, w)),
                        N(e, `context`, {
                          g: function () {
                            return i[_5];
                          },
                        }));
                      var f = o7();
                      (f && e.context && (e[_5].internal.sdkSrc = f),
                        c(e[Ux]),
                        u.stats && (u.stats.snp = o),
                        e.emptyQueue(),
                        e[Zx](),
                        e[b5](e),
                        O(
                          qu(x, function () {
                            var t = !1;
                            if (
                              (u.throttleMgrCfg[109] &&
                                (t = !u.throttleMgrCfg[109].disabled),
                              !m.isReady() &&
                                u.extensionConfig &&
                                u.extensionConfig[p.identifier] &&
                                t &&
                                m.onReadyState(!0),
                              !h &&
                                !u.connectionString &&
                                Pc(v7, u, !0) &&
                                (m[x5](
                                  106,
                                  `See Instrumentation key support at aka.ms/IkeyMigrate`,
                                ),
                                (h = !0)),
                              !g &&
                                e.context.internal.sdkSrc &&
                                e.context.internal.sdkSrc.indexOf(`az416426`) !=
                                  -1 &&
                                Pc(y7, u, !0) &&
                                (m[x5](
                                  110,
                                  `See Cdn support notice at aka.ms/JsActiveCdn`,
                                ),
                                (g = !0)),
                              !v &&
                                parseInt(o) < 6 &&
                                Pc(b7, u, !0) &&
                                (m[x5](
                                  111,
                                  `An updated Sdk Loader is available, see aka.ms/SnippetVer`,
                                ),
                                (v = !0)),
                              Pc(x7, u, !0))
                            )
                              b ||
                                ((b = wh(l, S7)), l.addNotificationListener(b));
                            else if (b) {
                              try {
                                (b[S5](), l[C5](b));
                              } catch {}
                              b = null;
                            }
                          }),
                        ));
                    },
                  ),
                  e
                );
              }),
              (e[w5] = function (t) {
                Tc(t, e, function (e) {
                  return e && U(_7, e) === -1;
                });
              }),
              (e.emptyQueue = function () {
                try {
                  if (B(e.snippet.queue)) {
                    for (var t = e.snippet[f5].length, n = 0; n < t; n++)
                      (0, e.snippet[f5][n])();
                    ((e.snippet[f5] = void 0), delete e.snippet[f5]);
                  }
                } catch (e) {
                  var r = {};
                  e && z(e.toString) && (r.exception = e.toString());
                }
              }),
              (e[b5] = function (t) {
                if (Fe() || Pe()) {
                  var r = function () {
                      if ((t[g5](!1), z(e.core.getPlugin))) {
                        var r = n.core[Qx](y2);
                        if (r) {
                          var i = r.plugin;
                          i &&
                            i.context &&
                            i.context._sessionManager &&
                            i[_5]._sessionManager.backup();
                        }
                      }
                    },
                    i = !1;
                  ((c ||= Wh(s, l.evtNamespace && l.evtNamespace())),
                    O(
                      qu(u, function (e) {
                        var n = e.cfg,
                          a = t.appInsights,
                          o = Op(null, n, a.core).getExtCfg(
                            a.identifier || `ApplicationInsightsAnalytics`,
                          );
                        D();
                        var s = n.disablePageUnloadEvents;
                        (o.disableFlushOnBeforeUnload ||
                          (Zh(r, s, c) && (i = !0),
                          $h(r, s, c) && (i = !0),
                          !i &&
                            !pl() &&
                            Z(
                              l[y5],
                              1,
                              19,
                              `Could not add handler for beforeunload and pagehide`,
                            )),
                          !i && !o.disableFlushOnUnload && $h(r, s, c));
                      }),
                    ));
                }
              }),
              (e.getSender = function () {
                return a;
              }),
              (e[S5] = function (t, n, r) {
                var i = !1,
                  a;
                t !== !1 &&
                  !n &&
                  (a = xs(function (e) {
                    n = e;
                  }));
                function o(e) {
                  i ||
                    ((i = !0),
                    l &&
                      (l.setTraceProvider(null),
                      y && y.v.shutdown(),
                      (y = null)),
                    E(),
                    n && n(e));
                }
                if ((D(), b && l)) {
                  try {
                    (b[S5](), l[C5](b));
                  } catch {}
                  b = null;
                }
                return (e[g5](t), l.unload && l.unload(t, o, r), a);
              }),
              Dc(e, d, [
                Wx,
                e5,
                r5,
                `trackPageViewPerformance`,
                i5,
                `_onerror`,
                t5,
                n5,
                Gx,
                Kx,
                Jx,
                Yx,
              ]),
              Dc(e, T, [
                a5,
                `addDependencyListener`,
                `addDependencyInitializer`,
              ]),
              Dc(e, l, [
                Xx,
                Zx,
                `stopPollingInternalLogs`,
                Qx,
                `addPlugin`,
                $x,
                `addUnloadCb`,
                `updateCfg`,
                `onCfgChange`,
                `getTraceCtx`,
                `setTraceCtx`,
                `startSpan`,
                `getActiveSpan`,
                `setActiveSpan`,
                `setTraceProvider`,
                `getTraceProvider`,
              ]),
              Dc(
                e,
                function () {
                  var e = i[_5];
                  return e ? e.user : null;
                },
                [o5, s5],
              ));
            function C(t) {
              y &&
                t &&
                t.isRecording() &&
                !y.v.cfg.traceCfg.suppressTracing &&
                w_(l, t, function () {
                  try {
                    var n = G5(l, t);
                    n && e.core.track(n);
                  } catch (e) {
                    Z(l[y5], 2, 64, `Error processing span - ` + S(e));
                  }
                });
            }
            function w(t, n, r) {
              y &&
                w_(l, t, function () {
                  try {
                    e[i5]({ exception: n, properties: { time: r } });
                  } catch (e) {
                    Z(l[y5], 2, 64, `Error processing exception - ` + S(e));
                  }
                });
            }
            function T() {
              return r;
            }
            function E() {
              ((s = uu(`AISKU`)),
                (c = null),
                (r = null),
                (i = null),
                (a = null),
                (o = null),
                (m = null),
                (h = !1),
                (g = !1),
                (v = !1),
                (b = null),
                (p = new n3()));
            }
            function D() {
              c && (Qh(null, c), eg(null, c));
            }
            function O(e) {
              l.addUnloadHook(e);
            }
          });
        }
        return (
          (e.prototype.addDependencyInitializer = function (e) {
            return null;
          }),
          e
        );
      })()));
  }))();
}
var O7, k7;
function A7() {
  return (A7 = e(() => {
    (go(),
      is(),
      S2(),
      G(),
      (O7 = le({ history: { blkVal: !0, v: void 0 } })),
      (k7 = (function (e) {
        lo(t, e);
        function t() {
          var n = e.call(this) || this;
          ((n.priority = 185), (n.identifier = `ReactPlugin`));
          var r, i, a, o, s, c;
          return (
            Mo(t, n, function (t, l) {
              (u(),
                (t.initialize = function (o, l, u, d) {
                  e.prototype.initialize.call(n, o, l, u, d);
                  var p = l.getPlugin(y2);
                  (p && (c = p.plugin),
                    N(t, `context`, {
                      g: function () {
                        return c ? c.context : null;
                      },
                    }),
                    t._addHook(
                      qu(o, function (e) {
                        if (
                          ((i = t._getTelCtx().getExtCfg(n.identifier, O7)),
                          (r = l.getPlugin(
                            `ApplicationInsightsAnalytics`,
                          )?.plugin),
                          z(a) && (a(), (a = null)),
                          i.history && (f(i.history), !s))
                        ) {
                          var o = { uri: i.history.location.pathname };
                          (t.trackPageView(o), (s = !0));
                        }
                      }),
                    ));
                }),
                (t.getCookieMgr = function () {
                  return Cf(t.core);
                }),
                (t.getAppInsights = d),
                (t.processTelemetry = function (e, n) {
                  t.processNext(e, n);
                }),
                (t._doTeardown = function (e, t, n) {
                  (z(a) && a(), o && clearTimeout(o), u());
                }),
                Dc(t, d, [
                  `trackMetric`,
                  `trackPageView`,
                  `trackEvent`,
                  `trackException`,
                  `trackTrace`,
                ]));
              function u() {
                ((r = null),
                  (i = null),
                  (a = null),
                  (o = null),
                  (s = !1),
                  (c = null));
              }
              function d() {
                return (
                  r ||
                    Z(
                      t.diagLog(),
                      1,
                      64,
                      `Analytics plugin is not available, React plugin telemetry will not be sent: `,
                    ),
                  r
                );
              }
              function f(e) {
                a = e.listen(function (e) {
                  var n = null;
                  ((n = `location` in e ? e.location : e),
                    (o = setTimeout(function () {
                      o = null;
                      var e = { uri: n.pathname };
                      t.trackPageView(e);
                    }, 500)));
                });
              }
              N(t, `_extensionConfig`, {
                g: function () {
                  return i;
                },
              });
            }),
            n
          );
        }
        return ((t.__ieDyn = 1), t);
      })(Jp)));
  }))();
}
var j7, M7, N7, P7, F7;
function I7() {
  return (I7 = e(() => {
    (D7(),
      A7(),
      t(),
      (j7 = null),
      (M7 = null),
      (N7 = () => {
        let e = (e) => {
            ((j7 = new k7()),
              (M7 = new E7({
                config: {
                  connectionString: e,
                  disableInstrumentationKeyValidation: !0,
                  disablePageUnloadEvents: [`unload`],
                  enableAutoRouteTracking: !0,
                  extensions: [j7],
                },
              })),
              M7.loadAppInsights());
          },
          t = n.VITE_APPINSIGHTS_CONN_STRING;
        return !t || t === `dummy-key`
          ? { reactPlugin: null, appInsights: null }
          : (e(t), { reactPlugin: j7, appInsights: M7 });
      }),
      (P7 = N7()),
      (F7 = () => M7));
  }))();
}
export { Qy as a, Zy as i, F7 as n, I7 as r, P7 as t };
