'use client';
import { n as e, o as t, r as n, t as r } from './rolldown-runtime-DDwgbJsN.js';
import { g as i, v as a, y as o } from './react-runtime-CRRwjgl8.js';
import { n as s, t as c } from './orIfEmpty-h7FM9MxE.js';
import { n as l, t as u } from './PrimaryButton-CmBKod6n.js';
import { n as d, t as f } from './utilities-BrV7kQdP.js';
import { n as p, t as m } from './purify.es-BShXrkZw.js';
import { i as h, n as g, r as _, t as v } from './slateHtml-Cb554W1B.js';
function y(e) {
  '@babel/helpers - typeof';
  return (
    (y =
      typeof Symbol == `function` && typeof Symbol.iterator == `symbol`
        ? function (e) {
            return typeof e;
          }
        : function (e) {
            return e &&
              typeof Symbol == `function` &&
              e.constructor === Symbol &&
              e !== Symbol.prototype
              ? `symbol`
              : typeof e;
          }),
    y(e)
  );
}
function b(e, t) {
  if (y(e) != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t);
    if (y(r) != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function x(e) {
  var t = b(e, `string`);
  return y(t) == `symbol` ? t : t + ``;
}
function S(e, t, n) {
  return (
    (t = x(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function C(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
function w(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = C(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (r = 0; r < a.length; r++)
      ((n = a[r]),
        t.indexOf(n) === -1 &&
          {}.propertyIsEnumerable.call(e, n) &&
          (i[n] = e[n]));
  }
  return i;
}
function T(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function E(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? T(Object(n), !0).forEach(function (t) {
          S(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : T(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function ee(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function D(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? ee(Object(n), !0).forEach(function (t) {
          S(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : ee(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function O(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function k(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? O(Object(n), !0).forEach(function (t) {
          S(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : O(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function A(e, t) {
  return (e & t) !== 0;
}
function j(e, t) {
  return Dt.findIndex((n) => A(e, n[0]) && A(t, n[1])) === -1;
}
function te(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function ne(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? te(Object(n), !0).forEach(function (t) {
          S(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : te(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function re(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function ie(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? re(Object(n), !0).forEach(function (t) {
          S(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : re(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function ae(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function M(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? ae(Object(n), !0).forEach(function (t) {
          S(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : ae(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function oe(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function N(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? oe(Object(n), !0).forEach(function (t) {
          S(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : oe(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function se(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function ce(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? se(Object(n), !0).forEach(function (t) {
          S(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : se(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function le(e, t, n, r = !1) {
  let i = ze.get(e) || [],
    a = Be.get(e),
    o = (e) => {
      if (e) {
        let t = e.join(`,`);
        a.has(t) || (a.add(t), i.push(e));
      }
    };
  if (n) {
    let e = i;
    if (((i = []), r)) {
      a = void 0;
      for (let t of e) {
        let e = n(t);
        e && i.push(e);
      }
    } else {
      a = new Set();
      for (let t of e) o(n(t));
    }
  }
  !a &&
    (t.length > tn || (!n && i.length > tn)) &&
    (a = new Set(i.map((e) => e.join(`,`))));
  for (let e of t) a ? o(e) : i.some((t) => P.equals(t, e)) || i.push(e);
  (ze.set(e, i), a ? Be.set(e, a) : Be.delete(e));
}
function ue(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function de(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? ue(Object(n), !0).forEach(function (t) {
          S(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : ue(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function fe(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function pe(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? fe(Object(n), !0).forEach(function (t) {
          S(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : fe(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function me(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function he(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? me(Object(n), !0).forEach(function (t) {
          S(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : me(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function ge(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function _e(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? ge(Object(n), !0).forEach(function (t) {
          S(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : ge(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function ve(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function ye(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? ve(Object(n), !0).forEach(function (t) {
          S(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : ve(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function be(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function xe(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? be(Object(n), !0).forEach(function (t) {
          S(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : be(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function* Se(e, t = {}) {
  let { at: n = e.selection, reverse: r = !1, voids: i = !1 } = t,
    { match: a } = t;
  if (((a ??= () => !0), !n)) return;
  let o = [],
    s = z.path(e, n);
  for (let [t, n] of L.levels(e, s))
    if (a(t, n) && (o.push([t, n]), !i && L.isElement(t) && z.isVoid(e, t)))
      break;
  (r && o.reverse(), yield* o);
}
function* Ce(e, t = {}) {
  let {
      at: n = e.selection,
      mode: r = `all`,
      universal: i = !1,
      reverse: a = !1,
      voids: o = !1,
      pass: s,
    } = t,
    { match: c } = t;
  if (((c ||= () => !0), !n)) return;
  let l, u;
  if (B.isSpan(n)) ((l = n[0]), (u = n[1]));
  else {
    let t = z.path(e, n, { edge: `start` }),
      r = z.path(e, n, { edge: `end` });
    ((l = a ? r : t), (u = a ? t : r));
  }
  let d = L.nodes(e, {
      reverse: a,
      from: l,
      to: u,
      pass: ([t, n]) =>
        s && s([t, n])
          ? !0
          : L.isElement(t)
            ? !(o || (!z.isVoid(e, t) && !z.isElementReadOnly(e, t)))
            : !1,
    }),
    f = [],
    p;
  for (let [e, t] of d) {
    let n = p && P.compare(t, p[1]) === 0;
    if (r === `highest` && n) continue;
    if (!c(e, t)) {
      if (i && !n && L.isText(e)) return;
      continue;
    }
    if (r === `lowest` && n) {
      p = [e, t];
      continue;
    }
    let a = r === `lowest` ? p : [e, t];
    (a && (i ? f.push(a) : yield a), (p = [e, t]));
  }
  (r === `lowest` && p && (i ? f.push(p) : yield p), i && (yield* f));
}
function* we(e, t = {}) {
  let {
    at: n = e.selection,
    unit: r = `offset`,
    isWordCharacter: i,
    reverse: a = !1,
    voids: o = !1,
  } = t;
  if (!n) return;
  let s = z.range(e, n),
    [c, l] = F.edges(s),
    u = a ? l : c,
    d = !1,
    f = ``,
    p = 0,
    m = 0,
    h = 0,
    g = [],
    _ = (t) =>
      !z.above(e, {
        at: t,
        voids: !0,
        match: (t) => L.isElement(t) && !e.isSelectable(t),
      }),
    v = (e, t) => {
      for (let [, n] of L.texts(e)) {
        let e = { path: [...t, ...n], offset: 0 };
        if (_(e)) return e;
      }
    };
  for (let [t, i] of z.nodes(e, { at: n, reverse: a, voids: o })) {
    let n = g.some((e) => P.isAncestor(e, i));
    function* s(e) {
      n || (yield e);
    }
    if (L.isElement(t)) {
      if (!e.isSelectable(t)) {
        if ((g.push(i), a)) {
          if (P.hasPrevious(i)) {
            let t = z.end(e, P.previous(i));
            _(t) && (yield* s(t));
          }
          continue;
        }
        {
          let t = P.next(i);
          if (z.hasPath(e, t)) {
            let n = z.start(e, t);
            _(n) && (yield* s(n));
          }
          continue;
        }
      }
      if (!o && (e.isVoid(t) || e.isElementReadOnly(t))) {
        let n = v(t, i);
        if ((n && (yield* s(n)), e.isInline(t))) {
          let [, t] = z.above(e, {
              at: i,
              match: (t) => L.isElement(t) && z.isBlock(e, t),
            }),
            n = a
              ? P.isAncestor(t, c.path)
                ? c
                : z.start(e, t)
              : P.isAncestor(t, l.path)
                ? l
                : z.end(e, t);
          ((f = z.string(e, { anchor: z.start(e, i), focus: n }, { voids: o })),
            (p = 0));
        }
        d = !0;
        continue;
      }
      if (e.isInline(t)) continue;
      if (z.hasInlines(e, t)) {
        let t = P.isAncestor(i, l.path) ? l : z.end(e, i),
          n = P.isAncestor(i, c.path) ? c : z.start(e, i);
        ((f = z.string(e, { anchor: n, focus: t }, { voids: o })), (d = !0));
      }
    }
    if (L.isText(t)) {
      let e = P.equals(i, u.path);
      for (
        e
          ? ((m = a ? u.offset : t.text.length - u.offset), (h = u.offset))
          : ((m = t.text.length), (h = a ? m : 0)),
          (e || d || r === `offset`) &&
            (yield* s({ path: i, offset: h }), (d = !1));
        ;
      ) {
        if (p === 0) {
          if (f === ``) break;
          ((p = y(f, r, a)), (f = lt(f, p, a)[1]));
        }
        if (((h = a ? h - p : h + p), (m -= p), m < 0)) {
          p = -m;
          break;
        }
        ((p = 0), yield* s({ path: i, offset: h }));
      }
    }
  }
  function y(e, t, n) {
    return t === `character`
      ? nt(e, n)
      : t === `word`
        ? st(e, n, i)
        : t === `line` || t === `block`
          ? e.length
          : 1;
  }
}
function Te(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function Ee(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? Te(Object(n), !0).forEach(function (t) {
          S(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : Te(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function De(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function Oe(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? De(Object(n), !0).forEach(function (t) {
          S(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : De(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function ke(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function Ae(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? ke(Object(n), !0).forEach(function (t) {
          S(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : ke(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function je(e, t, n) {
  return (e === `anchor` || e === `focus`) && V.isPoint(t) && V.isPoint(n)
    ? !V.equals(t, n)
    : t !== n;
}
function Me(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function Ne(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? Me(Object(n), !0).forEach(function (t) {
          S(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : Me(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function Pe(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function Fe(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? Pe(Object(n), !0).forEach(function (t) {
          S(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : Pe(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
var Ie,
  Le,
  Re,
  ze,
  Be,
  Ve,
  He,
  Ue,
  We,
  Ge,
  Ke,
  P,
  qe,
  F,
  Je,
  I,
  Ye,
  Xe,
  L,
  Ze,
  Qe,
  $e,
  et,
  tt,
  nt,
  rt,
  it,
  at,
  ot,
  st,
  ct,
  lt,
  ut,
  dt,
  ft,
  pt,
  R,
  mt,
  ht,
  gt,
  _t,
  vt,
  yt,
  bt,
  xt,
  St,
  Ct,
  wt,
  Tt,
  Et,
  Dt,
  Ot,
  kt,
  At,
  jt,
  Mt,
  Nt,
  Pt,
  z,
  B,
  V,
  Ft,
  H,
  It,
  Lt,
  Rt,
  U,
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
  W,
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
  gn,
  _n,
  vn,
  yn,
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
  Ur,
  Wr,
  Gr,
  Kr;
function qr() {
  return (qr = e(() => {
    ((Ie = {
      transform(e, t) {
        let { current: n, affinity: r } = e;
        if (n == null) return;
        let i = P.transform(n, t, { affinity: r });
        ((e.current = i), i ?? e.unref());
      },
    }),
      (Le = {
        transform(e, t) {
          let { current: n, affinity: r } = e;
          if (n == null) return;
          let i = V.transform(n, t, { affinity: r });
          ((e.current = i), i ?? e.unref());
        },
      }),
      (Re = {
        transform(e, t) {
          let { current: n, affinity: r } = e;
          if (n == null) return;
          let i = F.transform(n, t, { affinity: r });
          ((e.current = i), i ?? e.unref());
        },
      }),
      (ze = new WeakMap()),
      (Be = new WeakMap()),
      (Ve = new WeakMap()),
      (He = new WeakMap()),
      (Ue = new WeakMap()),
      (We = new WeakMap()),
      (Ge = new WeakMap()),
      (Ke = new WeakMap()),
      (P = {
        ancestors(e, t = {}) {
          let { reverse: n = !1 } = t,
            r = P.levels(e, t);
          return ((r = n ? r.slice(1) : r.slice(0, -1)), r);
        },
        common(e, t) {
          let n = [];
          for (let r = 0; r < e.length && r < t.length; r++) {
            let i = e[r],
              a = t[r];
            if (typeof i != `number` || typeof a != `number`)
              throw Error(`Got non-numeric path index`);
            if (i !== a) break;
            n.push(i);
          }
          return n;
        },
        compare(e, t) {
          let n = Math.min(e.length, t.length);
          for (let r = 0; r < n; r++) {
            if (e[r] < t[r]) return -1;
            if (e[r] > t[r]) return 1;
          }
          return 0;
        },
        endsAfter(e, t) {
          let n = e.length - 1,
            r = e.slice(0, n),
            i = t.slice(0, n),
            a = e[n],
            o = t[n];
          return P.equals(r, i) && a > o;
        },
        endsAt(e, t) {
          let n = e.length,
            r = e.slice(0, n),
            i = t.slice(0, n);
          return P.equals(r, i);
        },
        endsBefore(e, t) {
          let n = e.length - 1,
            r = e.slice(0, n),
            i = t.slice(0, n),
            a = e[n],
            o = t[n];
          return P.equals(r, i) && a < o;
        },
        equals(e, t) {
          return e.length === t.length && e.every((e, n) => e === t[n]);
        },
        hasPrevious(e) {
          return e[e.length - 1] > 0;
        },
        isAfter(e, t) {
          return P.compare(e, t) === 1;
        },
        isAncestor(e, t) {
          return e.length < t.length && P.compare(e, t) === 0;
        },
        isBefore(e, t) {
          return P.compare(e, t) === -1;
        },
        isChild(e, t) {
          return e.length === t.length + 1 && P.compare(e, t) === 0;
        },
        isCommon(e, t) {
          return e.length <= t.length && P.compare(e, t) === 0;
        },
        isDescendant(e, t) {
          return e.length > t.length && P.compare(e, t) === 0;
        },
        isParent(e, t) {
          return e.length + 1 === t.length && P.compare(e, t) === 0;
        },
        isPath(e) {
          return Array.isArray(e) && e.every((e) => typeof e == `number`);
        },
        isSibling(e, t) {
          if (e.length !== t.length) return !1;
          let n = e.slice(0, -1),
            r = t.slice(0, -1);
          return e[e.length - 1] !== t[t.length - 1] && P.equals(n, r);
        },
        levels(e, t = {}) {
          let { reverse: n = !1 } = t,
            r = [];
          for (let t = 0; t <= e.length; t++) r.push(e.slice(0, t));
          return (n && r.reverse(), r);
        },
        next(e) {
          if (e.length === 0)
            throw Error(
              `Cannot get the next path of a root path [${e}], because it has no next index.`,
            );
          let t = e[e.length - 1];
          return e.slice(0, -1).concat(t + 1);
        },
        operationCanTransformPath(e) {
          switch (e.type) {
            case `insert_node`:
            case `remove_node`:
            case `merge_node`:
            case `split_node`:
            case `move_node`:
              return !0;
            default:
              return !1;
          }
        },
        parent(e) {
          if (e.length === 0)
            throw Error(`Cannot get the parent path of the root path [${e}].`);
          return e.slice(0, -1);
        },
        previous(e) {
          if (e.length === 0)
            throw Error(
              `Cannot get the previous path of a root path [${e}], because it has no previous index.`,
            );
          let t = e[e.length - 1];
          if (t <= 0)
            throw Error(
              `Cannot get the previous path of a first child path [${e}] because it would result in a negative index.`,
            );
          return e.slice(0, -1).concat(t - 1);
        },
        relative(e, t) {
          if (!P.isAncestor(t, e) && !P.equals(e, t))
            throw Error(
              `Cannot get the relative path of [${e}] inside ancestor [${t}], because it is not above or equal to the path.`,
            );
          return e.slice(t.length);
        },
        transform(e, t, n = {}) {
          if (!e) return null;
          let r = [...e],
            { affinity: i = `forward` } = n;
          if (e.length === 0) return r;
          switch (t.type) {
            case `insert_node`: {
              let { path: e } = t;
              (P.equals(e, r) || P.endsBefore(e, r) || P.isAncestor(e, r)) &&
                (r[e.length - 1] += 1);
              break;
            }
            case `remove_node`: {
              let { path: e } = t;
              if (P.equals(e, r) || P.isAncestor(e, r)) return null;
              P.endsBefore(e, r) && --r[e.length - 1];
              break;
            }
            case `merge_node`: {
              let { path: e, position: n } = t;
              P.equals(e, r) || P.endsBefore(e, r)
                ? --r[e.length - 1]
                : P.isAncestor(e, r) && (--r[e.length - 1], (r[e.length] += n));
              break;
            }
            case `split_node`: {
              let { path: n, position: a } = t;
              if (P.equals(n, r)) {
                if (i === `forward`) r[r.length - 1] += 1;
                else if (i !== `backward`) return null;
              } else
                P.endsBefore(n, r)
                  ? (r[n.length - 1] += 1)
                  : P.isAncestor(n, r) &&
                    e[n.length] >= a &&
                    ((r[n.length - 1] += 1), (r[n.length] -= a));
              break;
            }
            case `move_node`: {
              let { path: e, newPath: n } = t;
              if (P.equals(e, n)) return r;
              if (P.isAncestor(e, r) || P.equals(e, r)) {
                let t = n.slice();
                return (
                  P.endsBefore(e, n) &&
                    e.length < n.length &&
                    --t[e.length - 1],
                  t.concat(r.slice(e.length))
                );
              }
              P.isSibling(e, n) && (P.isAncestor(n, r) || P.equals(n, r))
                ? P.endsBefore(e, r)
                  ? --r[e.length - 1]
                  : (r[e.length - 1] += 1)
                : P.endsBefore(n, r) || P.equals(n, r) || P.isAncestor(n, r)
                  ? (P.endsBefore(e, r) && --r[e.length - 1],
                    (r[n.length - 1] += 1))
                  : P.endsBefore(e, r) &&
                    (P.equals(n, r) && (r[n.length - 1] += 1),
                    --r[e.length - 1]);
              break;
            }
          }
          return r;
        },
      }),
      (qe = [`anchor`, `focus`]),
      (F = {
        direction(e) {
          let t = V.compare(e.focus, e.anchor);
          return t > 0 ? `forward` : t < 0 ? `backward` : `collapsed`;
        },
        edges(e, t = {}) {
          let { reverse: n = !1 } = t,
            { anchor: r, focus: i } = e;
          return F.isBackward(e) === n ? [r, i] : [i, r];
        },
        end(e) {
          let [, t] = F.edges(e);
          return t;
        },
        equals(e, t) {
          return V.equals(e.anchor, t.anchor) && V.equals(e.focus, t.focus);
        },
        surrounds(e, t) {
          let n = F.intersection(e, t);
          return n ? F.equals(n, t) : !1;
        },
        includes(e, t) {
          if (B.isRange(t)) {
            if (F.includes(e, t.anchor) || F.includes(e, t.focus)) return !0;
            let [n, r] = F.edges(e),
              [i, a] = F.edges(t);
            return V.isBefore(n, i) && V.isAfter(r, a);
          }
          let [n, r] = F.edges(e),
            i = !1,
            a = !1;
          return (
            B.isPoint(t)
              ? ((i = V.compare(t, n) >= 0), (a = V.compare(t, r) <= 0))
              : ((i = P.compare(t, n.path) >= 0),
                (a = P.compare(t, r.path) <= 0)),
            i && a
          );
        },
        intersection(e, t) {
          let { anchor: n, focus: r } = e,
            i = w(e, qe),
            [a, o] = F.edges(e),
            [s, c] = F.edges(t),
            l = V.isBefore(a, s) ? s : a,
            u = V.isBefore(o, c) ? o : c;
          return V.isBefore(u, l) ? null : E({ anchor: l, focus: u }, i);
        },
        isBackward(e) {
          let { anchor: t, focus: n } = e;
          return V.isAfter(t, n);
        },
        isCollapsed(e) {
          let { anchor: t, focus: n } = e;
          return V.equals(t, n);
        },
        isExpanded(e) {
          return !F.isCollapsed(e);
        },
        isForward(e) {
          return !F.isBackward(e);
        },
        isRange(e) {
          return Qe(e) && V.isPoint(e.anchor) && V.isPoint(e.focus);
        },
        *points(e) {
          (yield [e.anchor, `anchor`], yield [e.focus, `focus`]);
        },
        start(e) {
          let [t] = F.edges(e);
          return t;
        },
        transform(e, t, n = {}) {
          if (e === null) return null;
          let { affinity: r = `inward` } = n,
            i,
            a;
          if (r === `inward`) {
            let t = F.isCollapsed(e);
            F.isForward(e)
              ? ((i = `forward`), (a = t ? i : `backward`))
              : ((i = `backward`), (a = t ? i : `forward`));
          } else
            r === `outward`
              ? F.isForward(e)
                ? ((i = `backward`), (a = `forward`))
                : ((i = `forward`), (a = `backward`))
              : ((i = r), (a = r));
          let o = V.transform(e.anchor, t, { affinity: i }),
            s = V.transform(e.focus, t, { affinity: a });
          return !o || !s ? null : { anchor: o, focus: s };
        },
      }),
      (Je = (e, { deep: t = !1 } = {}) =>
        !Qe(e) || typeof e.apply == `function`
          ? !1
          : t
            ? L.isNodeList(e.children)
            : Array.isArray(e.children)),
      (I = {
        isAncestor(e, { deep: t = !1 } = {}) {
          return Qe(e) && L.isNodeList(e.children, { deep: t });
        },
        isElement: Je,
        isElementList(e, { deep: t = !1 } = {}) {
          return (
            Array.isArray(e) && e.every((e) => I.isElement(e, { deep: t }))
          );
        },
        isElementProps(e) {
          return e.children !== void 0;
        },
        isElementType: (e, t, n = `type`) => Je(e) && e[n] === t,
        matches(e, t) {
          for (let n in t) if (n !== `children` && e[n] !== t[n]) return !1;
          return !0;
        },
      }),
      (Ye = [`text`]),
      (Xe = [`children`]),
      (L = {
        ancestor(e, t) {
          let n = L.get(e, t);
          if (L.isText(n))
            throw Error(
              `Cannot get the ancestor node at path [${t}] because it refers to a text node instead: ${H.stringify(n)}`,
            );
          return n;
        },
        *ancestors(e, t, n = {}) {
          for (let r of P.ancestors(t, n)) yield [L.ancestor(e, r), r];
        },
        child(e, t) {
          if (L.isText(e))
            throw Error(
              `Cannot get the child of a text node: ${H.stringify(e)}`,
            );
          if (typeof t != `number`)
            throw Error(`Expected index to be a number`);
          let n = e.children[t];
          if (n == null)
            throw Error(
              `Cannot get child at index \`${t}\` in node: ${H.stringify(e)}`,
            );
          return n;
        },
        *children(e, t, n = {}) {
          let { reverse: r = !1 } = n,
            i = L.ancestor(e, t),
            { children: a } = i,
            o = r ? a.length - 1 : 0;
          for (; r ? o >= 0 : o < a.length;)
            (yield [L.child(i, o), t.concat(o)], (o = r ? o - 1 : o + 1));
        },
        common(e, t, n) {
          let r = P.common(t, n);
          return [L.get(e, r), r];
        },
        descendant(e, t) {
          let n = L.get(e, t);
          if (L.isEditor(n))
            throw Error(
              `Cannot get the descendant node at path [${t}] because it refers to the root editor node instead: ${H.stringify(n)}`,
            );
          return n;
        },
        *descendants(e, t = {}) {
          for (let [n, r] of L.nodes(e, t)) r.length !== 0 && (yield [n, r]);
        },
        *elements(e, t = {}) {
          for (let [n, r] of L.nodes(e, t)) L.isElement(n) && (yield [n, r]);
        },
        extractProps(e) {
          if (L.isText(e)) {
            let { text: t } = e;
            return w(e, Ye);
          }
          {
            let { children: t } = e;
            return w(e, Xe);
          }
        },
        first(e, t) {
          let n = t.slice(),
            r = L.get(e, n);
          for (; r && !(L.isText(r) || r.children.length === 0);)
            ((r = r.children[0]), n.push(0));
          return [r, n];
        },
        fragment(e, t) {
          let [n, r] = F.edges(t),
            i = n.path[0],
            a = { children: e.children.slice(i, r.path[0] + 1) },
            o = (e) =>
              D(D({}, e), {}, { path: [e.path[0] - i, ...e.path.slice(1)] }),
            s = o(n),
            c = o(r),
            l = { anchor: s, focus: c },
            u = L.nodes(a, { reverse: !0, pass: ([, e]) => !F.includes(l, e) });
          for (let [, e] of u) {
            if (!F.includes(l, e)) {
              let t = e[e.length - 1];
              Wt(a, P.parent(e), (e) => Ht(e, t, 1));
            }
            (P.equals(e, c.path) &&
              Gt(a, e, (e) => {
                let t = e.text.slice(0, c.offset);
                return D(D({}, e), {}, { text: t });
              }),
              P.equals(e, s.path) &&
                Gt(a, e, (e) => {
                  let t = e.text.slice(s.offset);
                  return D(D({}, e), {}, { text: t });
                }));
          }
          return a.children;
        },
        findPath(e, t) {
          for (let [n, r] of L.nodes(e)) if (n === t) return r;
        },
        get(e, t) {
          let n = L.getIf(e, t);
          if (n === void 0)
            throw Error(
              `Cannot find a descendant at path [${t}] in node: ${H.stringify(e)}`,
            );
          return n;
        },
        getIf(e, t) {
          let n = e;
          for (let e = 0; e < t.length; e++) {
            let r = t[e];
            if (typeof r != `number`) throw Error(`Got non-numeric path index`);
            if (L.isText(n) || !n.children[r]) return;
            n = n.children[r];
          }
          return n;
        },
        has(e, t) {
          let n = e;
          for (let e = 0; e < t.length; e++) {
            let r = t[e];
            if (typeof r != `number`) throw Error(`Got non-numeric path index`);
            if (L.isText(n) || !n.children[r]) return !1;
            n = n.children[r];
          }
          return !0;
        },
        isAncestor(e) {
          return !L.isText(e);
        },
        isEditor(e) {
          return typeof e.apply == `function`;
        },
        isElement(e) {
          return Array.isArray(e.children) && typeof e.apply != `function`;
        },
        isNode(e, { deep: t = !1 } = {}) {
          return (
            U.isText(e) ||
            I.isElement(e, { deep: t }) ||
            z.isEditor(e, { deep: t })
          );
        },
        isNodeList(e, { deep: t = !1 } = {}) {
          return Array.isArray(e) && e.every((e) => L.isNode(e, { deep: t }));
        },
        isText(e) {
          return typeof e.text == `string`;
        },
        last(e, t) {
          let n = t.slice(),
            r = L.get(e, n);
          for (; r && !(L.isText(r) || r.children.length === 0);) {
            let e = r.children.length - 1;
            ((r = r.children[e]), n.push(e));
          }
          return [r, n];
        },
        leaf(e, t) {
          let n = L.get(e, t);
          if (!L.isText(n))
            throw Error(
              `Cannot get the leaf node at path [${t}] because it refers to a non-leaf node: ${H.stringify(n)}`,
            );
          return n;
        },
        *levels(e, t, n = {}) {
          for (let r of P.levels(t, n)) yield [L.get(e, r), r];
        },
        matches(e, t) {
          return (
            (L.isElement(e) && I.isElementProps(t) && I.matches(e, t)) ||
            (L.isText(e) && U.isTextProps(t) && U.matches(e, t))
          );
        },
        *nodes(e, t = {}) {
          let { pass: n, reverse: r = !1 } = t,
            { from: i = [], to: a } = t,
            o = new Set(),
            s = [],
            c = e;
          for (; !(a && (r ? P.isBefore(s, a) : P.isAfter(s, a)));)
            if (
              (o.has(c) || (yield [c, s]),
              !o.has(c) &&
                !L.isText(c) &&
                c.children.length !== 0 &&
                (n == null || n([c, s]) === !1))
            ) {
              o.add(c);
              let t = r ? c.children.length - 1 : 0;
              (P.isAncestor(s, i) && (t = i[s.length]),
                (s = s.concat(t)),
                (c = L.get(e, s)));
            } else {
              if (s.length === 0) break;
              if (!r) {
                let t = P.next(s);
                if (L.has(e, t)) {
                  ((s = t), (c = L.get(e, s)));
                  continue;
                }
              }
              r && s[s.length - 1] !== 0
                ? ((s = P.previous(s)), (c = L.get(e, s)))
                : ((s = P.parent(s)), (c = L.get(e, s)), o.add(c));
            }
        },
        parent(e, t) {
          let n = P.parent(t),
            r = L.get(e, n);
          if (L.isText(r))
            throw Error(
              `Cannot get the parent of path [${t}] because it does not exist in the root.`,
            );
          return r;
        },
        string(e) {
          return L.isText(e) ? e.text : e.children.map(L.string).join(``);
        },
        *texts(e, t = {}) {
          for (let [n, r] of L.nodes(e, t)) L.isText(n) && (yield [n, r]);
        },
      }),
      (Ze = {
        isNodeOperation(e) {
          return Ze.isOperation(e) && e.type.endsWith(`_node`);
        },
        isOperation(e) {
          if (!Qe(e)) return !1;
          switch (e.type) {
            case `insert_node`:
              return P.isPath(e.path) && L.isNode(e.node);
            case `insert_text`:
              return (
                typeof e.offset == `number` &&
                typeof e.text == `string` &&
                P.isPath(e.path)
              );
            case `merge_node`:
              return (
                typeof e.position == `number` &&
                P.isPath(e.path) &&
                Qe(e.properties)
              );
            case `move_node`:
              return P.isPath(e.path) && P.isPath(e.newPath);
            case `remove_node`:
              return P.isPath(e.path) && L.isNode(e.node);
            case `remove_text`:
              return (
                typeof e.offset == `number` &&
                typeof e.text == `string` &&
                P.isPath(e.path)
              );
            case `set_node`:
              return (
                P.isPath(e.path) && Qe(e.properties) && Qe(e.newProperties)
              );
            case `set_selection`:
              return (
                (e.properties === null && F.isRange(e.newProperties)) ||
                (e.newProperties === null && F.isRange(e.properties)) ||
                (Qe(e.properties) && Qe(e.newProperties))
              );
            case `split_node`:
              return (
                P.isPath(e.path) &&
                typeof e.position == `number` &&
                Qe(e.properties)
              );
            default:
              return !1;
          }
        },
        isOperationList(e) {
          return Array.isArray(e) && e.every((e) => Ze.isOperation(e));
        },
        isSelectionOperation(e) {
          return Ze.isOperation(e) && e.type.endsWith(`_selection`);
        },
        isTextOperation(e) {
          return Ze.isOperation(e) && e.type.endsWith(`_text`);
        },
        inverse(e) {
          switch (e.type) {
            case `insert_node`:
              return k(k({}, e), {}, { type: `remove_node` });
            case `insert_text`:
              return k(k({}, e), {}, { type: `remove_text` });
            case `merge_node`:
              return k(
                k({}, e),
                {},
                { type: `split_node`, path: P.previous(e.path) },
              );
            case `move_node`: {
              let { newPath: t, path: n } = e;
              if (P.equals(t, n)) return e;
              if (P.isSibling(n, t))
                return k(k({}, e), {}, { path: t, newPath: n });
              let r = P.transform(n, e),
                i = P.transform(P.next(n), e);
              return k(k({}, e), {}, { path: r, newPath: i });
            }
            case `remove_node`:
              return k(k({}, e), {}, { type: `insert_node` });
            case `remove_text`:
              return k(k({}, e), {}, { type: `insert_text` });
            case `set_node`: {
              let { properties: t, newProperties: n } = e;
              return k(k({}, e), {}, { properties: n, newProperties: t });
            }
            case `set_selection`: {
              let { properties: t, newProperties: n } = e;
              return t == null
                ? k(k({}, e), {}, { properties: n, newProperties: null })
                : n == null
                  ? k(k({}, e), {}, { properties: null, newProperties: t })
                  : k(k({}, e), {}, { properties: n, newProperties: t });
            }
            case `split_node`:
              return k(
                k({}, e),
                {},
                { type: `merge_node`, path: P.next(e.path) },
              );
          }
        },
      }),
      (Qe = (e) => typeof e == `object` && !!e),
      ($e = (e, t) => {
        if (Array.isArray(e) && Array.isArray(t)) {
          if (e.length !== t.length) return !1;
          for (let n = 0; n < e.length; n++) if (!$e(e[n], t[n])) return !1;
          return !0;
        }
        if (Qe(e) && Qe(t)) {
          for (let n in e) {
            let r = Object.hasOwn(e, n) ? e[n] : void 0,
              i = Object.hasOwn(t, n) ? t[n] : void 0;
            if (!$e(r, i)) return !1;
          }
          for (let n in t) if (e[n] === void 0 && t[n] !== void 0) return !1;
          return !0;
        }
        return e === t;
      }),
      (et = (e) =>
        e.selection ? e.selection : e.children.length > 0 ? z.end(e, []) : [0]),
      (tt = (e, t) => {
        let [n] = z.node(e, t);
        return (e) => e === n;
      }),
      (nt = (e, t = !1) => {
        let n = !t,
          r = t ? dt(e) : e,
          i = R.None,
          a = R.None,
          o = 0,
          s = null,
          c = null,
          l = null;
        for (let t of r) {
          let r = t.codePointAt(0);
          if (!r) break;
          let u = Et(t, r);
          if (
            (([i, a] = n ? [a, u] : [u, i]),
            (A(i, R.ZWJ) &&
              A(a, R.ExtPict) &&
              ((s = kt(n ? e.substring(0, o) : e.substring(0, e.length - o))),
              !s)) ||
              (A(i, R.RI) &&
                A(a, R.RI) &&
                ((c =
                  c === null
                    ? n
                      ? !0
                      : Nt(e.substring(0, e.length - o))
                    : !c),
                !c)) ||
              (A(i, R.InCBLinker | R.InCBExtend) &&
                A(a, R.InCBConsonant) &&
                ((l = jt(n ? e.substring(0, o) : e.substring(0, e.length - o))),
                !l)) ||
              (i !== R.None && a !== R.None && j(i, a)))
          )
            break;
          o += t.length;
        }
        return o || 1;
      }),
      (rt = /\s/),
      (it =
        /[\u002B\u0021-\u0023\u0025-\u002A\u002C-\u002F\u003A\u003B\u003F\u0040\u005B-\u005D\u005F\u007B\u007D\u00A1\u00A7\u00AB\u00B6\u00B7\u00BB\u00BF\u037E\u0387\u055A-\u055F\u0589\u058A\u05BE\u05C0\u05C3\u05C6\u05F3\u05F4\u0609\u060A\u060C\u060D\u061B\u061E\u061F\u066A-\u066D\u06D4\u0700-\u070D\u07F7-\u07F9\u0830-\u083E\u085E\u0964\u0965\u0970\u0AF0\u0DF4\u0E4F\u0E5A\u0E5B\u0F04-\u0F12\u0F14\u0F3A-\u0F3D\u0F85\u0FD0-\u0FD4\u0FD9\u0FDA\u104A-\u104F\u10FB\u1360-\u1368\u1400\u166D\u166E\u169B\u169C\u16EB-\u16ED\u1735\u1736\u17D4-\u17D6\u17D8-\u17DA\u1800-\u180A\u1944\u1945\u1A1E\u1A1F\u1AA0-\u1AA6\u1AA8-\u1AAD\u1B5A-\u1B60\u1BFC-\u1BFF\u1C3B-\u1C3F\u1C7E\u1C7F\u1CC0-\u1CC7\u1CD3\u2010-\u2027\u2030-\u2043\u2045-\u2051\u2053-\u205E\u207D\u207E\u208D\u208E\u2329\u232A\u2768-\u2775\u27C5\u27C6\u27E6-\u27EF\u2983-\u2998\u29D8-\u29DB\u29FC\u29FD\u2CF9-\u2CFC\u2CFE\u2CFF\u2D70\u2E00-\u2E2E\u2E30-\u2E3B\u3001-\u3003\u3008-\u3011\u3014-\u301F\u3030\u303D\u30A0\u30FB\uA4FE\uA4FF\uA60D-\uA60F\uA673\uA67E\uA6F2-\uA6F7\uA874-\uA877\uA8CE\uA8CF\uA8F8-\uA8FA\uA92E\uA92F\uA95F\uA9C1-\uA9CD\uA9DE\uA9DF\uAA5C-\uAA5F\uAADE\uAADF\uAAF0\uAAF1\uABEB\uFD3E\uFD3F\uFE10-\uFE19\uFE30-\uFE52\uFE54-\uFE61\uFE63\uFE68\uFE6A\uFE6B\uFF01-\uFF03\uFF05-\uFF0A\uFF0C-\uFF0F\uFF1A\uFF1B\uFF1F\uFF20\uFF3B-\uFF3D\uFF3F\uFF5B\uFF5D\uFF5F-\uFF65]/),
      (at = /['\u2018\u2019]/),
      (ot = (e) =>
        typeof Intl > `u` || typeof Intl.Segmenter != `function`
          ? void 0
          : new Intl.Segmenter(void 0, { granularity: `word` }).segment(e)),
      (st = (e, t = !1, n) => {
        let r = 0,
          i = -1,
          a = e;
        for (; a.length > 0;) {
          let e = nt(a, t),
            [o, s] = lt(a, e, t);
          if (n ? n(o) : ut(o, s, t)) i < 0 && (i = r);
          else if (i >= 0) break;
          ((r += e), (a = s));
        }
        if (n || i < 0) return r;
        let o = t ? e.slice(e.length - r, e.length - i) : e.slice(i, r),
          s = ot(o)?.containing(t ? o.length - 1 : 0);
        return s != null && s.isWordLike
          ? t
            ? i + o.length - s.index
            : i + s.segment.length
          : r;
      }),
      (ct = (e, t, n) => {
        let r = (e, t, r) => (n ? n(e) : ut(e, t, r)),
          i = t,
          a = e.slice(0, t);
        for (; a.length > 0;) {
          let e = nt(a, !0),
            [t, n] = lt(a, e, !0);
          if (!r(t, n, !0)) break;
          ((i -= e), (a = n));
        }
        let o = t,
          s = e.slice(t);
        for (; s.length > 0;) {
          let e = nt(s),
            [t, n] = lt(s, e);
          if (!r(t, n, !1)) break;
          ((o += e), (s = n));
        }
        if (n || i === o) return [i, o];
        let c = ot(e.slice(i, o)),
          l = t - i,
          u = [
            l > 0 ? c?.containing(l - 1) : void 0,
            l < o - i ? c?.containing(l) : void 0,
          ].find((e) => e?.isWordLike);
        return u ? [i + u.index, i + u.index + u.segment.length] : [i, o];
      }),
      (lt = (e, t, n) => {
        if (n) {
          let n = e.length - t;
          return [e.slice(n, e.length), e.slice(0, n)];
        }
        return [e.slice(0, t), e.slice(t)];
      }),
      (ut = (e, t, n = !1) => {
        if (rt.test(e)) return !1;
        if (at.test(e)) {
          let e = nt(t, n),
            [r, i] = lt(t, e, n);
          if (ut(r, i, n)) return !0;
        }
        return !it.test(e);
      }),
      (dt = function* (e) {
        let t = e.length - 1;
        for (let n = 0; n < e.length; n++) {
          let r = e.charAt(t - n);
          if (pt(r.charCodeAt(0))) {
            let i = e.charAt(t - n - 1);
            if (ft(i.charCodeAt(0))) {
              (yield i + r, n++);
              continue;
            }
          }
          yield r;
        }
      }),
      (ft = (e) => e >= 55296 && e <= 56319),
      (pt = (e) => e >= 56320 && e <= 57343),
      (function (e) {
        ((e[(e.None = 0)] = `None`),
          (e[(e.Extend = 1)] = `Extend`),
          (e[(e.ZWJ = 2)] = `ZWJ`),
          (e[(e.RI = 4)] = `RI`),
          (e[(e.Prepend = 8)] = `Prepend`),
          (e[(e.SpacingMark = 16)] = `SpacingMark`),
          (e[(e.L = 32)] = `L`),
          (e[(e.V = 64)] = `V`),
          (e[(e.T = 128)] = `T`),
          (e[(e.LV = 256)] = `LV`),
          (e[(e.LVT = 512)] = `LVT`),
          (e[(e.ExtPict = 1024)] = `ExtPict`),
          (e[(e.Any = 2048)] = `Any`),
          (e[(e.InCBConsonant = 4096)] = `InCBConsonant`),
          (e[(e.InCBExtend = 8192)] = `InCBExtend`),
          (e[(e.InCBLinker = 16384)] = `InCBLinker`));
      })((R ||= {})),
      (mt =
        /^(?:[\u0300-\u036F\u0483-\u0489\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7-\u05C9\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06DC\u06DF-\u06E4\u06E7\u06E8\u06EA-\u06ED\u0711\u0730-\u074A\u07A6-\u07B0\u07EB-\u07F3\u07FD\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u082D\u0859-\u085B\u0897-\u089F\u08CA-\u08E1\u08E3-\u0902\u093A\u093C\u0941-\u0948\u094D\u0951-\u0957\u0962\u0963\u0981\u09BC\u09BE\u09C1-\u09C4\u09CD\u09D7\u09E2\u09E3\u09FE\u0A01\u0A02\u0A3C\u0A41\u0A42\u0A47\u0A48\u0A4B-\u0A4D\u0A51\u0A70\u0A71\u0A75\u0A81\u0A82\u0ABC\u0AC1-\u0AC5\u0AC7\u0AC8\u0ACD\u0AE2\u0AE3\u0AFA-\u0AFF\u0B01\u0B3C\u0B3E\u0B3F\u0B41-\u0B44\u0B4D\u0B53-\u0B57\u0B62\u0B63\u0B82\u0BBE\u0BC0\u0BCD\u0BD7\u0C00\u0C04\u0C3C\u0C3E-\u0C40\u0C46-\u0C48\u0C4A-\u0C4D\u0C55\u0C56\u0C62\u0C63\u0C81\u0CBC\u0CBF\u0CC0\u0CC2\u0CC6-\u0CC8\u0CCA-\u0CCD\u0CD5\u0CD6\u0CE2\u0CE3\u0D00\u0D01\u0D3B\u0D3C\u0D3E\u0D41-\u0D44\u0D4D\u0D57\u0D62\u0D63\u0D81\u0DCA\u0DCF\u0DD2-\u0DD4\u0DD6\u0DDF\u0E31\u0E34-\u0E3A\u0E47-\u0E4E\u0EB1\u0EB4-\u0EBC\u0EC8-\u0ECE\u0F18\u0F19\u0F35\u0F37\u0F39\u0F71-\u0F7E\u0F80-\u0F84\u0F86\u0F87\u0F8D-\u0F97\u0F99-\u0FBC\u0FC6\u102D-\u1030\u1032-\u1037\u1039\u103A\u103D\u103E\u1058\u1059\u105E-\u1060\u1071-\u1074\u1082\u1085\u1086\u108D\u109D\u135D-\u135F\u1712-\u1715\u1732-\u1734\u1752\u1753\u1772\u1773\u17B4\u17B5\u17B7-\u17BD\u17C6\u17C9-\u17D3\u17DD\u180B-\u180D\u180F\u1885\u1886\u18A9\u1920-\u1922\u1927\u1928\u1932\u1939-\u193B\u1A17\u1A18\u1A1B\u1A56\u1A58-\u1A5E\u1A60\u1A62\u1A65-\u1A6C\u1A73-\u1A7C\u1A7F\u1AB0-\u1AF0\u1B00-\u1B03\u1B34-\u1B3D\u1B42-\u1B44\u1B6B-\u1B73\u1B80\u1B81\u1BA2-\u1BA5\u1BA8-\u1BAD\u1BE6\u1BE8\u1BE9\u1BED\u1BEF-\u1BF3\u1C2C-\u1C33\u1C36\u1C37\u1CD0-\u1CD2\u1CD4-\u1CE0\u1CE2-\u1CE8\u1CED\u1CF4\u1CF8\u1CF9\u1DC0-\u1DFF\u200C\u20D0-\u20F0\u2CEF-\u2CF1\u2D7F\u2DE0-\u2DFF\u302A-\u302F\u3099\u309A\uA66F-\uA672\uA674-\uA67D\uA69E\uA69F\uA6F0\uA6F1\uA802\uA806\uA80B\uA825\uA826\uA82C\uA8C4\uA8C5\uA8E0-\uA8F1\uA8FF\uA926-\uA92D\uA947-\uA951\uA953\uA980-\uA982\uA9B3\uA9B6-\uA9B9\uA9BC\uA9BD\uA9C0\uA9E5\uAA29-\uAA2E\uAA31\uAA32\uAA35\uAA36\uAA43\uAA4C\uAA7C\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAEC\uAAED\uAAF6\uABE5\uABE8\uABED\uFB1E\uFE00-\uFE0F\uFE20-\uFE2F\uFF9E\uFF9F]|\uD800[\uDDFD\uDEE0\uDF76-\uDF7A]|\uD802[\uDE01-\uDE03\uDE05\uDE06\uDE0C-\uDE0F\uDE38-\uDE3A\uDE3F\uDEE5\uDEE6]|\uD803[\uDD24-\uDD27\uDD69-\uDD6D\uDEAB\uDEAC\uDECB-\uDECF\uDEF0-\uDEFF\uDF46-\uDF50\uDF82-\uDF85]|\uD804[\uDC01\uDC38-\uDC46\uDC70\uDC73\uDC74\uDC7F-\uDC81\uDCB3-\uDCB6\uDCB9\uDCBA\uDCC2\uDD00-\uDD02\uDD27-\uDD2B\uDD2D-\uDD34\uDD73\uDD80\uDD81\uDDB6-\uDDBE\uDDC0\uDDC9-\uDDCC\uDDCF\uDE2F-\uDE31\uDE34-\uDE37\uDE3E\uDE41\uDEDF\uDEE3-\uDEEA\uDF00\uDF01\uDF3B\uDF3C\uDF3E\uDF40\uDF4D\uDF57\uDF66-\uDF6C\uDF70-\uDF74\uDFB8\uDFBB-\uDFC0\uDFC2\uDFC5\uDFC7-\uDFC9\uDFCE-\uDFD0\uDFD2\uDFE1\uDFE2]|\uD805[\uDC38-\uDC3F\uDC42-\uDC44\uDC46\uDC5E\uDCB0\uDCB3-\uDCB8\uDCBA\uDCBD\uDCBF\uDCC0\uDCC2\uDCC3\uDDAF\uDDB2-\uDDB5\uDDBC\uDDBD\uDDBF\uDDC0\uDDDC\uDDDD\uDE33-\uDE3A\uDE3D\uDE3F\uDE40\uDEAB\uDEAD\uDEB0-\uDEB7\uDF1D\uDF1F\uDF22-\uDF25\uDF27-\uDF2B]|\uD806[\uDC2F-\uDC37\uDC39\uDC3A\uDD30\uDD3B-\uDD3E\uDD43\uDDD4-\uDDD7\uDDDA\uDDDB\uDDE0\uDE01-\uDE0A\uDE33-\uDE38\uDE3B-\uDE3E\uDE47\uDE51-\uDE56\uDE59-\uDE5B\uDE8A-\uDE96\uDE98\uDE99\uDF60\uDF62-\uDF64\uDF66]|\uD807[\uDC30-\uDC36\uDC38-\uDC3D\uDC3F\uDC92-\uDCA7\uDCAA-\uDCB0\uDCB2\uDCB3\uDCB5\uDCB6\uDD31-\uDD36\uDD3A\uDD3C\uDD3D\uDD3F-\uDD45\uDD47\uDD90\uDD91\uDD95\uDD97\uDDF0\uDEF3\uDEF4\uDF00\uDF01\uDF36-\uDF3A\uDF40-\uDF42\uDF5A]|\uD80D[\uDC40\uDC47-\uDC55]|\uD818[\uDD1E-\uDD29\uDD2D-\uDD2F]|\uD81A[\uDEF0-\uDEF4\uDF30-\uDF36]|\uD81B[\uDF4F\uDF8F-\uDF92\uDFE4\uDFF0\uDFF1]|\uD82F[\uDC9D\uDC9E]|\uD833[\uDF00-\uDF2D\uDF30-\uDF46]|\uD834[\uDD27\uDD28\uDD65-\uDD69\uDD6D-\uDD72\uDD7B-\uDD82\uDD85-\uDD8B\uDDAA-\uDDAD\uDE42-\uDE44\uDE50-\uDE52\uDE5B\uDE5C\uDE5F\uDE80\uDE81]|\uD836[\uDE00-\uDE36\uDE3B-\uDE6C\uDE75\uDE84\uDE9B-\uDE9F\uDEA1-\uDEAF]|\uD838[\uDC00-\uDC06\uDC08-\uDC18\uDC1B-\uDC21\uDC23\uDC24\uDC26-\uDC2A\uDC8F\uDD30-\uDD36\uDEAE\uDEEC-\uDEEF]|\uD839[\uDCEC-\uDCEF\uDDEE\uDDEF\uDEE3\uDEE6\uDEEE\uDEEF\uDEF5]|\uD83A[\uDCD0-\uDCD6\uDD44-\uDD4A]|\uD83C[\uDFFB-\uDFFF]|\uDB40[\uDC20-\uDC7F\uDD00-\uDDEF])$/),
      (ht =
        /^(?:[\u0600-\u0605\u06DD\u070F\u0890\u0891\u08E2\u0D4E]|\uD804[\uDCBD\uDCCD\uDDC2\uDDC3]|\uD806[\uDD3F\uDD41\uDE3A\uDE84-\uDE89]|\uD807\uDD46)$/),
      (gt =
        /^(?:[\u0903\u093B\u093E-\u0940\u0949-\u094C\u094E\u094F\u0982\u0983\u09BF\u09C0\u09C7\u09C8\u09CB\u09CC\u0A03\u0A3E-\u0A40\u0A83\u0ABE-\u0AC0\u0AC9\u0ACB\u0ACC\u0B02\u0B03\u0B40\u0B47\u0B48\u0B4B\u0B4C\u0BBF\u0BC1\u0BC2\u0BC6-\u0BC8\u0BCA-\u0BCC\u0C01-\u0C03\u0C41-\u0C44\u0C82\u0C83\u0CBE\u0CC0\u0CC1\u0CC3\u0CC4\u0CC7\u0CC8\u0CCA\u0CCB\u0D02\u0D03\u0D3F\u0D40\u0D46-\u0D48\u0D4A-\u0D4C\u0D82\u0D83\u0DD0\u0DD1\u0DD8-\u0DDE\u0DF2\u0DF3\u0E33\u0EB3\u0F3E\u0F3F\u0F7F\u1031\u103B\u103C\u1056\u1057\u1084\u1715\u1734\u17B6\u17BE-\u17C5\u17C7\u17C8\u1923-\u1926\u1929-\u192B\u1930\u1931\u1933-\u1938\u1A19\u1A1A\u1A55\u1A57\u1A6D-\u1A72\u1B04\u1B3B\u1B3D-\u1B41\u1B43\u1B44\u1B82\u1BA1\u1BA6\u1BA7\u1BAA\u1BE7\u1BEA-\u1BEC\u1BEE\u1BF2\u1BF3\u1C24-\u1C2B\u1C34\u1C35\u1CE1\u1CF7\uA823\uA824\uA827\uA880\uA881\uA8B4-\uA8C3\uA952\uA953\uA983\uA9B4\uA9B5\uA9BA\uA9BB\uA9BE-\uA9C0\uAA2F\uAA30\uAA33\uAA34\uAA4D\uAAEB\uAAEE\uAAEF\uAAF5\uABE3\uABE4\uABE6\uABE7\uABE9\uABEA\uABEC]|\uD804[\uDC00\uDC02\uDC82\uDCB0-\uDCB2\uDCB7\uDCB8\uDD2C\uDD45\uDD46\uDD82\uDDB3-\uDDB5\uDDBF\uDDC0\uDDCE\uDE2C-\uDE2E\uDE32\uDE33\uDE35\uDEE0-\uDEE2\uDF02\uDF03\uDF3F\uDF41-\uDF44\uDF47\uDF48\uDF4B-\uDF4D\uDF62\uDF63]|\uD805[\uDC35-\uDC37\uDC40\uDC41\uDC45\uDCB1\uDCB2\uDCB9\uDCBB\uDCBC\uDCBE\uDCC1\uDDB0\uDDB1\uDDB8-\uDDBB\uDDBE\uDE30-\uDE32\uDE3B\uDE3C\uDE3E\uDEAC\uDEAE\uDEAF\uDEB6\uDF26]|\uD806[\uDC2C-\uDC2E\uDC38\uDD31-\uDD35\uDD37\uDD38\uDD3D\uDD40\uDD42\uDDD1-\uDDD3\uDDDC-\uDDDF\uDDE4\uDE39\uDE57\uDE58\uDE97]|\uD807[\uDC2F\uDC3E\uDCA9\uDCB1\uDCB4\uDD8A-\uDD8E\uDD93\uDD94\uDD96\uDEF5\uDEF6]|\uD81B[\uDF51-\uDF87\uDFF0\uDFF1]|\uD834[\uDD66\uDD6D])$/),
      (_t = /^[\u1100-\u115F\uA960-\uA97C]$/),
      (vt = /^[\u1160-\u11A7\uD7B0-\uD7C6]$/),
      (yt = /^[\u11A8-\u11FF\uD7CB-\uD7FB]$/),
      (bt =
        /^[\uAC00\uAC1C\uAC38\uAC54\uAC70\uAC8C\uACA8\uACC4\uACE0\uACFC\uAD18\uAD34\uAD50\uAD6C\uAD88\uADA4\uADC0\uADDC\uADF8\uAE14\uAE30\uAE4C\uAE68\uAE84\uAEA0\uAEBC\uAED8\uAEF4\uAF10\uAF2C\uAF48\uAF64\uAF80\uAF9C\uAFB8\uAFD4\uAFF0\uB00C\uB028\uB044\uB060\uB07C\uB098\uB0B4\uB0D0\uB0EC\uB108\uB124\uB140\uB15C\uB178\uB194\uB1B0\uB1CC\uB1E8\uB204\uB220\uB23C\uB258\uB274\uB290\uB2AC\uB2C8\uB2E4\uB300\uB31C\uB338\uB354\uB370\uB38C\uB3A8\uB3C4\uB3E0\uB3FC\uB418\uB434\uB450\uB46C\uB488\uB4A4\uB4C0\uB4DC\uB4F8\uB514\uB530\uB54C\uB568\uB584\uB5A0\uB5BC\uB5D8\uB5F4\uB610\uB62C\uB648\uB664\uB680\uB69C\uB6B8\uB6D4\uB6F0\uB70C\uB728\uB744\uB760\uB77C\uB798\uB7B4\uB7D0\uB7EC\uB808\uB824\uB840\uB85C\uB878\uB894\uB8B0\uB8CC\uB8E8\uB904\uB920\uB93C\uB958\uB974\uB990\uB9AC\uB9C8\uB9E4\uBA00\uBA1C\uBA38\uBA54\uBA70\uBA8C\uBAA8\uBAC4\uBAE0\uBAFC\uBB18\uBB34\uBB50\uBB6C\uBB88\uBBA4\uBBC0\uBBDC\uBBF8\uBC14\uBC30\uBC4C\uBC68\uBC84\uBCA0\uBCBC\uBCD8\uBCF4\uBD10\uBD2C\uBD48\uBD64\uBD80\uBD9C\uBDB8\uBDD4\uBDF0\uBE0C\uBE28\uBE44\uBE60\uBE7C\uBE98\uBEB4\uBED0\uBEEC\uBF08\uBF24\uBF40\uBF5C\uBF78\uBF94\uBFB0\uBFCC\uBFE8\uC004\uC020\uC03C\uC058\uC074\uC090\uC0AC\uC0C8\uC0E4\uC100\uC11C\uC138\uC154\uC170\uC18C\uC1A8\uC1C4\uC1E0\uC1FC\uC218\uC234\uC250\uC26C\uC288\uC2A4\uC2C0\uC2DC\uC2F8\uC314\uC330\uC34C\uC368\uC384\uC3A0\uC3BC\uC3D8\uC3F4\uC410\uC42C\uC448\uC464\uC480\uC49C\uC4B8\uC4D4\uC4F0\uC50C\uC528\uC544\uC560\uC57C\uC598\uC5B4\uC5D0\uC5EC\uC608\uC624\uC640\uC65C\uC678\uC694\uC6B0\uC6CC\uC6E8\uC704\uC720\uC73C\uC758\uC774\uC790\uC7AC\uC7C8\uC7E4\uC800\uC81C\uC838\uC854\uC870\uC88C\uC8A8\uC8C4\uC8E0\uC8FC\uC918\uC934\uC950\uC96C\uC988\uC9A4\uC9C0\uC9DC\uC9F8\uCA14\uCA30\uCA4C\uCA68\uCA84\uCAA0\uCABC\uCAD8\uCAF4\uCB10\uCB2C\uCB48\uCB64\uCB80\uCB9C\uCBB8\uCBD4\uCBF0\uCC0C\uCC28\uCC44\uCC60\uCC7C\uCC98\uCCB4\uCCD0\uCCEC\uCD08\uCD24\uCD40\uCD5C\uCD78\uCD94\uCDB0\uCDCC\uCDE8\uCE04\uCE20\uCE3C\uCE58\uCE74\uCE90\uCEAC\uCEC8\uCEE4\uCF00\uCF1C\uCF38\uCF54\uCF70\uCF8C\uCFA8\uCFC4\uCFE0\uCFFC\uD018\uD034\uD050\uD06C\uD088\uD0A4\uD0C0\uD0DC\uD0F8\uD114\uD130\uD14C\uD168\uD184\uD1A0\uD1BC\uD1D8\uD1F4\uD210\uD22C\uD248\uD264\uD280\uD29C\uD2B8\uD2D4\uD2F0\uD30C\uD328\uD344\uD360\uD37C\uD398\uD3B4\uD3D0\uD3EC\uD408\uD424\uD440\uD45C\uD478\uD494\uD4B0\uD4CC\uD4E8\uD504\uD520\uD53C\uD558\uD574\uD590\uD5AC\uD5C8\uD5E4\uD600\uD61C\uD638\uD654\uD670\uD68C\uD6A8\uD6C4\uD6E0\uD6FC\uD718\uD734\uD750\uD76C\uD788]$/),
      (xt =
        /^[\uAC01-\uAC1B\uAC1D-\uAC37\uAC39-\uAC53\uAC55-\uAC6F\uAC71-\uAC8B\uAC8D-\uACA7\uACA9-\uACC3\uACC5-\uACDF\uACE1-\uACFB\uACFD-\uAD17\uAD19-\uAD33\uAD35-\uAD4F\uAD51-\uAD6B\uAD6D-\uAD87\uAD89-\uADA3\uADA5-\uADBF\uADC1-\uADDB\uADDD-\uADF7\uADF9-\uAE13\uAE15-\uAE2F\uAE31-\uAE4B\uAE4D-\uAE67\uAE69-\uAE83\uAE85-\uAE9F\uAEA1-\uAEBB\uAEBD-\uAED7\uAED9-\uAEF3\uAEF5-\uAF0F\uAF11-\uAF2B\uAF2D-\uAF47\uAF49-\uAF63\uAF65-\uAF7F\uAF81-\uAF9B\uAF9D-\uAFB7\uAFB9-\uAFD3\uAFD5-\uAFEF\uAFF1-\uB00B\uB00D-\uB027\uB029-\uB043\uB045-\uB05F\uB061-\uB07B\uB07D-\uB097\uB099-\uB0B3\uB0B5-\uB0CF\uB0D1-\uB0EB\uB0ED-\uB107\uB109-\uB123\uB125-\uB13F\uB141-\uB15B\uB15D-\uB177\uB179-\uB193\uB195-\uB1AF\uB1B1-\uB1CB\uB1CD-\uB1E7\uB1E9-\uB203\uB205-\uB21F\uB221-\uB23B\uB23D-\uB257\uB259-\uB273\uB275-\uB28F\uB291-\uB2AB\uB2AD-\uB2C7\uB2C9-\uB2E3\uB2E5-\uB2FF\uB301-\uB31B\uB31D-\uB337\uB339-\uB353\uB355-\uB36F\uB371-\uB38B\uB38D-\uB3A7\uB3A9-\uB3C3\uB3C5-\uB3DF\uB3E1-\uB3FB\uB3FD-\uB417\uB419-\uB433\uB435-\uB44F\uB451-\uB46B\uB46D-\uB487\uB489-\uB4A3\uB4A5-\uB4BF\uB4C1-\uB4DB\uB4DD-\uB4F7\uB4F9-\uB513\uB515-\uB52F\uB531-\uB54B\uB54D-\uB567\uB569-\uB583\uB585-\uB59F\uB5A1-\uB5BB\uB5BD-\uB5D7\uB5D9-\uB5F3\uB5F5-\uB60F\uB611-\uB62B\uB62D-\uB647\uB649-\uB663\uB665-\uB67F\uB681-\uB69B\uB69D-\uB6B7\uB6B9-\uB6D3\uB6D5-\uB6EF\uB6F1-\uB70B\uB70D-\uB727\uB729-\uB743\uB745-\uB75F\uB761-\uB77B\uB77D-\uB797\uB799-\uB7B3\uB7B5-\uB7CF\uB7D1-\uB7EB\uB7ED-\uB807\uB809-\uB823\uB825-\uB83F\uB841-\uB85B\uB85D-\uB877\uB879-\uB893\uB895-\uB8AF\uB8B1-\uB8CB\uB8CD-\uB8E7\uB8E9-\uB903\uB905-\uB91F\uB921-\uB93B\uB93D-\uB957\uB959-\uB973\uB975-\uB98F\uB991-\uB9AB\uB9AD-\uB9C7\uB9C9-\uB9E3\uB9E5-\uB9FF\uBA01-\uBA1B\uBA1D-\uBA37\uBA39-\uBA53\uBA55-\uBA6F\uBA71-\uBA8B\uBA8D-\uBAA7\uBAA9-\uBAC3\uBAC5-\uBADF\uBAE1-\uBAFB\uBAFD-\uBB17\uBB19-\uBB33\uBB35-\uBB4F\uBB51-\uBB6B\uBB6D-\uBB87\uBB89-\uBBA3\uBBA5-\uBBBF\uBBC1-\uBBDB\uBBDD-\uBBF7\uBBF9-\uBC13\uBC15-\uBC2F\uBC31-\uBC4B\uBC4D-\uBC67\uBC69-\uBC83\uBC85-\uBC9F\uBCA1-\uBCBB\uBCBD-\uBCD7\uBCD9-\uBCF3\uBCF5-\uBD0F\uBD11-\uBD2B\uBD2D-\uBD47\uBD49-\uBD63\uBD65-\uBD7F\uBD81-\uBD9B\uBD9D-\uBDB7\uBDB9-\uBDD3\uBDD5-\uBDEF\uBDF1-\uBE0B\uBE0D-\uBE27\uBE29-\uBE43\uBE45-\uBE5F\uBE61-\uBE7B\uBE7D-\uBE97\uBE99-\uBEB3\uBEB5-\uBECF\uBED1-\uBEEB\uBEED-\uBF07\uBF09-\uBF23\uBF25-\uBF3F\uBF41-\uBF5B\uBF5D-\uBF77\uBF79-\uBF93\uBF95-\uBFAF\uBFB1-\uBFCB\uBFCD-\uBFE7\uBFE9-\uC003\uC005-\uC01F\uC021-\uC03B\uC03D-\uC057\uC059-\uC073\uC075-\uC08F\uC091-\uC0AB\uC0AD-\uC0C7\uC0C9-\uC0E3\uC0E5-\uC0FF\uC101-\uC11B\uC11D-\uC137\uC139-\uC153\uC155-\uC16F\uC171-\uC18B\uC18D-\uC1A7\uC1A9-\uC1C3\uC1C5-\uC1DF\uC1E1-\uC1FB\uC1FD-\uC217\uC219-\uC233\uC235-\uC24F\uC251-\uC26B\uC26D-\uC287\uC289-\uC2A3\uC2A5-\uC2BF\uC2C1-\uC2DB\uC2DD-\uC2F7\uC2F9-\uC313\uC315-\uC32F\uC331-\uC34B\uC34D-\uC367\uC369-\uC383\uC385-\uC39F\uC3A1-\uC3BB\uC3BD-\uC3D7\uC3D9-\uC3F3\uC3F5-\uC40F\uC411-\uC42B\uC42D-\uC447\uC449-\uC463\uC465-\uC47F\uC481-\uC49B\uC49D-\uC4B7\uC4B9-\uC4D3\uC4D5-\uC4EF\uC4F1-\uC50B\uC50D-\uC527\uC529-\uC543\uC545-\uC55F\uC561-\uC57B\uC57D-\uC597\uC599-\uC5B3\uC5B5-\uC5CF\uC5D1-\uC5EB\uC5ED-\uC607\uC609-\uC623\uC625-\uC63F\uC641-\uC65B\uC65D-\uC677\uC679-\uC693\uC695-\uC6AF\uC6B1-\uC6CB\uC6CD-\uC6E7\uC6E9-\uC703\uC705-\uC71F\uC721-\uC73B\uC73D-\uC757\uC759-\uC773\uC775-\uC78F\uC791-\uC7AB\uC7AD-\uC7C7\uC7C9-\uC7E3\uC7E5-\uC7FF\uC801-\uC81B\uC81D-\uC837\uC839-\uC853\uC855-\uC86F\uC871-\uC88B\uC88D-\uC8A7\uC8A9-\uC8C3\uC8C5-\uC8DF\uC8E1-\uC8FB\uC8FD-\uC917\uC919-\uC933\uC935-\uC94F\uC951-\uC96B\uC96D-\uC987\uC989-\uC9A3\uC9A5-\uC9BF\uC9C1-\uC9DB\uC9DD-\uC9F7\uC9F9-\uCA13\uCA15-\uCA2F\uCA31-\uCA4B\uCA4D-\uCA67\uCA69-\uCA83\uCA85-\uCA9F\uCAA1-\uCABB\uCABD-\uCAD7\uCAD9-\uCAF3\uCAF5-\uCB0F\uCB11-\uCB2B\uCB2D-\uCB47\uCB49-\uCB63\uCB65-\uCB7F\uCB81-\uCB9B\uCB9D-\uCBB7\uCBB9-\uCBD3\uCBD5-\uCBEF\uCBF1-\uCC0B\uCC0D-\uCC27\uCC29-\uCC43\uCC45-\uCC5F\uCC61-\uCC7B\uCC7D-\uCC97\uCC99-\uCCB3\uCCB5-\uCCCF\uCCD1-\uCCEB\uCCED-\uCD07\uCD09-\uCD23\uCD25-\uCD3F\uCD41-\uCD5B\uCD5D-\uCD77\uCD79-\uCD93\uCD95-\uCDAF\uCDB1-\uCDCB\uCDCD-\uCDE7\uCDE9-\uCE03\uCE05-\uCE1F\uCE21-\uCE3B\uCE3D-\uCE57\uCE59-\uCE73\uCE75-\uCE8F\uCE91-\uCEAB\uCEAD-\uCEC7\uCEC9-\uCEE3\uCEE5-\uCEFF\uCF01-\uCF1B\uCF1D-\uCF37\uCF39-\uCF53\uCF55-\uCF6F\uCF71-\uCF8B\uCF8D-\uCFA7\uCFA9-\uCFC3\uCFC5-\uCFDF\uCFE1-\uCFFB\uCFFD-\uD017\uD019-\uD033\uD035-\uD04F\uD051-\uD06B\uD06D-\uD087\uD089-\uD0A3\uD0A5-\uD0BF\uD0C1-\uD0DB\uD0DD-\uD0F7\uD0F9-\uD113\uD115-\uD12F\uD131-\uD14B\uD14D-\uD167\uD169-\uD183\uD185-\uD19F\uD1A1-\uD1BB\uD1BD-\uD1D7\uD1D9-\uD1F3\uD1F5-\uD20F\uD211-\uD22B\uD22D-\uD247\uD249-\uD263\uD265-\uD27F\uD281-\uD29B\uD29D-\uD2B7\uD2B9-\uD2D3\uD2D5-\uD2EF\uD2F1-\uD30B\uD30D-\uD327\uD329-\uD343\uD345-\uD35F\uD361-\uD37B\uD37D-\uD397\uD399-\uD3B3\uD3B5-\uD3CF\uD3D1-\uD3EB\uD3ED-\uD407\uD409-\uD423\uD425-\uD43F\uD441-\uD45B\uD45D-\uD477\uD479-\uD493\uD495-\uD4AF\uD4B1-\uD4CB\uD4CD-\uD4E7\uD4E9-\uD503\uD505-\uD51F\uD521-\uD53B\uD53D-\uD557\uD559-\uD573\uD575-\uD58F\uD591-\uD5AB\uD5AD-\uD5C7\uD5C9-\uD5E3\uD5E5-\uD5FF\uD601-\uD61B\uD61D-\uD637\uD639-\uD653\uD655-\uD66F\uD671-\uD68B\uD68D-\uD6A7\uD6A9-\uD6C3\uD6C5-\uD6DF\uD6E1-\uD6FB\uD6FD-\uD717\uD719-\uD733\uD735-\uD74F\uD751-\uD76B\uD76D-\uD787\uD789-\uD7A3]$/),
      (St =
        /^(?:[\xA9\xAE\u203C\u2049\u2122\u2139\u2194-\u2199\u21A9\u21AA\u231A\u231B\u2328\u23CF\u23E9-\u23F3\u23F8-\u23FA\u24C2\u25AA\u25AB\u25B6\u25C0\u25FB-\u25FE\u2600-\u2604\u260E\u2611\u2614\u2615\u2618\u261D\u2620\u2622\u2623\u2626\u262A\u262E\u262F\u2638-\u263A\u2640\u2642\u2648-\u2653\u265F\u2660\u2663\u2665\u2666\u2668\u267B\u267E\u267F\u2692-\u2697\u2699\u269B\u269C\u26A0\u26A1\u26A7\u26AA\u26AB\u26B0\u26B1\u26BD\u26BE\u26C4\u26C5\u26C8\u26CE\u26CF\u26D1\u26D3\u26D4\u26E9\u26EA\u26F0-\u26F5\u26F7-\u26FA\u26FD\u2702\u2705\u2708-\u270D\u270F\u2712\u2714\u2716\u271D\u2721\u2728\u2733\u2734\u2744\u2747\u274C\u274E\u2753-\u2755\u2757\u2763\u2764\u2795-\u2797\u27A1\u27B0\u27BF\u2934\u2935\u2B05-\u2B07\u2B1B\u2B1C\u2B50\u2B55\u3030\u303D\u3297\u3299]|\uD83C[\uDC04\uDC2C-\uDC2F\uDC94-\uDC9F\uDCAF\uDCB0\uDCC0\uDCCF\uDCD0\uDCF6-\uDCFF\uDD70\uDD71\uDD7E\uDD7F\uDD8E\uDD91-\uDD9A\uDDAF-\uDDE5\uDE01-\uDE0F\uDE1A\uDE2F\uDE32-\uDE3A\uDE3C-\uDE3F\uDE49-\uDE5F\uDE66-\uDF21\uDF24-\uDF93\uDF96\uDF97\uDF99-\uDF9B\uDF9E-\uDFF0\uDFF3-\uDFF5\uDFF7-\uDFFA]|\uD83D[\uDC00-\uDCFD\uDCFF-\uDD3D\uDD49-\uDD4E\uDD50-\uDD67\uDD6F\uDD70\uDD73-\uDD7A\uDD87\uDD8A-\uDD8D\uDD90\uDD95\uDD96\uDDA4\uDDA5\uDDA8\uDDB1\uDDB2\uDDBC\uDDC2-\uDDC4\uDDD1-\uDDD3\uDDDC-\uDDDE\uDDE1\uDDE3\uDDE8\uDDEF\uDDF3\uDDFA-\uDE4F\uDE80-\uDEC5\uDECB-\uDED2\uDED5-\uDEE5\uDEE9\uDEEB-\uDEF0\uDEF3-\uDEFF\uDFDC-\uDFF0]|\uD83E[\uDC0C-\uDC0F\uDC48-\uDC4F\uDC5A-\uDC5F\uDC88-\uDC8F\uDCAE\uDCAF\uDCBC-\uDCBF\uDCC2-\uDCCF\uDCD9-\uDCFF\uDD0C-\uDD3A\uDD3C-\uDD45\uDD47-\uDDFF\uDE58-\uDE5F\uDE6E-\uDEFF]|\uD83F[\uDC00-\uDFFD])$/),
      (Ct =
        /^(?:[\u0915-\u0939\u0958-\u095F\u0978-\u097F\u0995-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09DC\u09DD\u09DF\u09F0\u09F1\u0A95-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0AF9\u0B15-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B5C\u0B5D\u0B5F\u0B71\u0C15-\u0C28\u0C2A-\u0C39\u0C58-\u0C5A\u0D15-\u0D3A\u1000-\u102A\u103F\u1050-\u1055\u105A-\u105D\u1061\u1065\u1066\u106E-\u1070\u1075-\u1081\u108E\u1780-\u17B3\u1A20-\u1A54\u1B0B\u1B0C\u1B13-\u1B33\u1B45-\u1B4C\u1B83-\u1BA0\u1BAE\u1BAF\u1BBB-\u1BBD\uA989-\uA98B\uA98F-\uA9B2\uA9E0-\uA9E4\uA9E7-\uA9EF\uA9FA-\uA9FE\uAA60-\uAA6F\uAA71-\uAA73\uAA7A\uAA7E\uAA7F\uAAE0-\uAAEA\uABC0-\uABDA]|\uD802[\uDE00\uDE10-\uDE13\uDE15-\uDE17\uDE19-\uDE35]|\uD804[\uDD03-\uDD26\uDD44\uDD47\uDF80-\uDF89\uDF8B\uDF8E\uDF90-\uDFB5]|\uD806[\uDD00-\uDD06\uDD09\uDD0C-\uDD13\uDD15\uDD16\uDD18-\uDD2F\uDE00\uDE0B-\uDE32\uDE50\uDE5C-\uDE83]|\uD807[\uDF04-\uDF10\uDF12-\uDF33])$/),
      (wt =
        /^(?:[\u0300-\u036F\u0483-\u0489\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06DC\u06DF-\u06E4\u06E7\u06E8\u06EA-\u06ED\u0711\u0730-\u074A\u07A6-\u07B0\u07EB-\u07F3\u07FD\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u082D\u0859-\u085B\u0897-\u089F\u08CA-\u08E1\u08E3-\u0902\u093A\u093C\u0941-\u0948\u0951-\u0957\u0962\u0963\u0981\u09BC\u09BE\u09C1-\u09C4\u09D7\u09E2\u09E3\u09FE\u0A01\u0A02\u0A3C\u0A41\u0A42\u0A47\u0A48\u0A4B-\u0A4D\u0A51\u0A70\u0A71\u0A75\u0A81\u0A82\u0ABC\u0AC1-\u0AC5\u0AC7\u0AC8\u0AE2\u0AE3\u0AFA-\u0AFF\u0B01\u0B3C\u0B3E\u0B3F\u0B41-\u0B44\u0B55-\u0B57\u0B62\u0B63\u0B82\u0BBE\u0BC0\u0BCD\u0BD7\u0C00\u0C04\u0C3C\u0C3E-\u0C40\u0C46-\u0C48\u0C4A-\u0C4C\u0C55\u0C56\u0C62\u0C63\u0C81\u0CBC\u0CBF\u0CC0\u0CC2\u0CC6-\u0CC8\u0CCA-\u0CCD\u0CD5\u0CD6\u0CE2\u0CE3\u0D00\u0D01\u0D3B\u0D3C\u0D3E\u0D41-\u0D44\u0D57\u0D62\u0D63\u0D81\u0DCA\u0DCF\u0DD2-\u0DD4\u0DD6\u0DDF\u0E31\u0E34-\u0E3A\u0E47-\u0E4E\u0EB1\u0EB4-\u0EBC\u0EC8-\u0ECE\u0F18\u0F19\u0F35\u0F37\u0F39\u0F71-\u0F7E\u0F80-\u0F84\u0F86\u0F87\u0F8D-\u0F97\u0F99-\u0FBC\u0FC6\u102D-\u1030\u1032-\u1037\u103A\u103D\u103E\u1058\u1059\u105E-\u1060\u1071-\u1074\u1082\u1085\u1086\u108D\u109D\u135D-\u135F\u1712-\u1715\u1732-\u1734\u1752\u1753\u1772\u1773\u17B4\u17B5\u17B7-\u17BD\u17C6\u17C9-\u17D1\u17D3\u17DD\u180B-\u180D\u180F\u1885\u1886\u18A9\u1920-\u1922\u1927\u1928\u1932\u1939-\u193B\u1A17\u1A18\u1A1B\u1A56\u1A58-\u1A5E\u1A62\u1A65-\u1A6C\u1A73-\u1A7C\u1A7F\u1AB0-\u1ADD\u1AE0-\u1AEB\u1B00-\u1B03\u1B34-\u1B3D\u1B42\u1B43\u1B6B-\u1B73\u1B80\u1B81\u1BA2-\u1BA5\u1BA8-\u1BAA\u1BAC\u1BAD\u1BE6\u1BE8\u1BE9\u1BED\u1BEF-\u1BF3\u1C2C-\u1C33\u1C36\u1C37\u1CD0-\u1CD2\u1CD4-\u1CE0\u1CE2-\u1CE8\u1CED\u1CF4\u1CF8\u1CF9\u1DC0-\u1DFF\u200D\u20D0-\u20F0\u2CEF-\u2CF1\u2D7F\u2DE0-\u2DFF\u302A-\u302F\u3099\u309A\uA66F-\uA672\uA674-\uA67D\uA69E\uA69F\uA6F0\uA6F1\uA802\uA806\uA80B\uA825\uA826\uA82C\uA8C4\uA8C5\uA8E0-\uA8F1\uA8FF\uA926-\uA92D\uA947-\uA951\uA953\uA980-\uA982\uA9B3\uA9B6-\uA9B9\uA9BC\uA9BD\uA9E5\uAA29-\uAA2E\uAA31\uAA32\uAA35\uAA36\uAA43\uAA4C\uAA7C\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAEC\uAAED\uABE5\uABE8\uABED\uFB1E\uFE00-\uFE0F\uFE20-\uFE2F\uFF9E\uFF9F]|\uD800[\uDDFD\uDEE0\uDF76-\uDF7A]|\uD802[\uDE01-\uDE03\uDE05\uDE06\uDE0C-\uDE0F\uDE38-\uDE3A\uDEE5\uDEE6]|\uD803[\uDD24-\uDD27\uDD69-\uDD6D\uDEAB\uDEAC\uDEFA-\uDEFF\uDF46-\uDF50\uDF82-\uDF85]|\uD804[\uDC01\uDC38-\uDC46\uDC70\uDC73\uDC74\uDC7F-\uDC81\uDCB3-\uDCB6\uDCB9\uDCBA\uDCC2\uDD00-\uDD02\uDD27-\uDD2B\uDD2D-\uDD32\uDD34\uDD73\uDD80\uDD81\uDDB6-\uDDBE\uDDC0\uDDC9-\uDDCC\uDDCF\uDE2F-\uDE31\uDE34-\uDE37\uDE3E\uDE41\uDEDF\uDEE3-\uDEEA\uDF00\uDF01\uDF3B\uDF3C\uDF3E\uDF40\uDF4D\uDF57\uDF66-\uDF6C\uDF70-\uDF74\uDFB8\uDFBB-\uDFC0\uDFC2\uDFC5\uDFC7-\uDFC9\uDFCE\uDFCF\uDFD2\uDFE1\uDFE2]|\uD805[\uDC38-\uDC3F\uDC42-\uDC44\uDC46\uDC5E\uDCB0\uDCB3-\uDCB8\uDCBA\uDCBD\uDCBF\uDCC0\uDCC2\uDCC3\uDDAF\uDDB2-\uDDB5\uDDBC\uDDBD\uDDBF\uDDC0\uDDDC\uDDDD\uDE33-\uDE3A\uDE3D\uDE3F\uDE40\uDEAB\uDEAD\uDEB0-\uDEB7\uDF1D\uDF1F\uDF22-\uDF25\uDF27-\uDF2B]|\uD806[\uDC2F-\uDC37\uDC39\uDC3A\uDD30\uDD3B-\uDD3D\uDD43\uDDD4-\uDDD7\uDDDA\uDDDB\uDDE0\uDE01-\uDE0A\uDE33-\uDE38\uDE3B-\uDE3E\uDE51-\uDE56\uDE59-\uDE5B\uDE8A-\uDE96\uDE98\uDF60\uDF62-\uDF64\uDF66]|\uD807[\uDC30-\uDC36\uDC38-\uDC3D\uDC3F\uDC92-\uDCA7\uDCAA-\uDCB0\uDCB2\uDCB3\uDCB5\uDCB6\uDD31-\uDD36\uDD3A\uDD3C\uDD3D\uDD3F-\uDD45\uDD47\uDD90\uDD91\uDD95\uDD97\uDEF3\uDEF4\uDF00\uDF01\uDF36-\uDF3A\uDF40\uDF41\uDF5A]|\uD80D[\uDC40\uDC47-\uDC55]|\uD818[\uDD1E-\uDD29\uDD2D-\uDD2F]|\uD81A[\uDEF0-\uDEF4\uDF30-\uDF36]|\uD81B[\uDF4F\uDF8F-\uDF92\uDFE4\uDFF0\uDFF1]|\uD82F[\uDC9D\uDC9E]|\uD833[\uDF00-\uDF2D\uDF30-\uDF46]|\uD834[\uDD65-\uDD69\uDD6D-\uDD72\uDD7B-\uDD82\uDD85-\uDD8B\uDDAA-\uDDAD\uDE42-\uDE44]|\uD836[\uDE00-\uDE36\uDE3B-\uDE6C\uDE75\uDE84\uDE9B-\uDE9F\uDEA1-\uDEAF]|\uD838[\uDC00-\uDC06\uDC08-\uDC18\uDC1B-\uDC21\uDC23\uDC24\uDC26-\uDC2A\uDC8F\uDD30-\uDD36\uDEAE\uDEEC-\uDEEF]|\uD839[\uDCEC-\uDCEF\uDDEE\uDDEF\uDEE3\uDEE6\uDEEE\uDEEF\uDEF5]|\uD83A[\uDCD0-\uDCD6\uDD44-\uDD4A]|\uD83C[\uDFFB-\uDFFF]|\uDB40[\uDC20-\uDC7F\uDD00-\uDDEF])$/),
      (Tt =
        /^(?:[\u094D\u09CD\u0ACD\u0B4D\u0C4D\u0D4D\u1039\u17D2\u1A60\u1B44\u1BAB\uA9C0\uAAF6]|\uD802\uDE3F|\uD804[\uDD33\uDFD0]|\uD806[\uDD3E\uDE47\uDE99]|\uD807\uDF42)$/),
      (Et = (e, t) => {
        let n = R.Any;
        return (
          e.search(mt) !== -1 && (n |= R.Extend),
          t === 8205 && (n |= R.ZWJ),
          t >= 127462 && t <= 127487 && (n |= R.RI),
          e.search(ht) !== -1 && (n |= R.Prepend),
          e.search(gt) !== -1 && (n |= R.SpacingMark),
          e.search(_t) !== -1 && (n |= R.L),
          e.search(vt) !== -1 && (n |= R.V),
          e.search(yt) !== -1 && (n |= R.T),
          e.search(bt) !== -1 && (n |= R.LV),
          e.search(xt) !== -1 && (n |= R.LVT),
          e.search(St) !== -1 && (n |= R.ExtPict),
          e.search(Ct) !== -1 && (n |= R.InCBConsonant),
          e.search(wt) !== -1 && (n |= R.InCBExtend),
          e.search(Tt) !== -1 && (n |= R.InCBLinker),
          n
        );
      }),
      (Dt = [
        [R.L, R.L | R.V | R.LV | R.LVT],
        [R.LV | R.V, R.V | R.T],
        [R.LVT | R.T, R.T],
        [R.Any, R.Extend | R.ZWJ],
        [R.Any, R.SpacingMark],
        [R.Prepend, R.Any],
        [R.InCBLinker | R.InCBExtend, R.InCBConsonant],
        [R.ZWJ, R.ExtPict],
        [R.RI, R.RI],
      ]),
      (Ot =
        /(?:[\xA9\xAE\u203C\u2049\u2122\u2139\u2194-\u2199\u21A9\u21AA\u231A\u231B\u2328\u23CF\u23E9-\u23F3\u23F8-\u23FA\u24C2\u25AA\u25AB\u25B6\u25C0\u25FB-\u25FE\u2600-\u2604\u260E\u2611\u2614\u2615\u2618\u261D\u2620\u2622\u2623\u2626\u262A\u262E\u262F\u2638-\u263A\u2640\u2642\u2648-\u2653\u265F\u2660\u2663\u2665\u2666\u2668\u267B\u267E\u267F\u2692-\u2697\u2699\u269B\u269C\u26A0\u26A1\u26A7\u26AA\u26AB\u26B0\u26B1\u26BD\u26BE\u26C4\u26C5\u26C8\u26CE\u26CF\u26D1\u26D3\u26D4\u26E9\u26EA\u26F0-\u26F5\u26F7-\u26FA\u26FD\u2702\u2705\u2708-\u270D\u270F\u2712\u2714\u2716\u271D\u2721\u2728\u2733\u2734\u2744\u2747\u274C\u274E\u2753-\u2755\u2757\u2763\u2764\u2795-\u2797\u27A1\u27B0\u27BF\u2934\u2935\u2B05-\u2B07\u2B1B\u2B1C\u2B50\u2B55\u3030\u303D\u3297\u3299]|\uD83C[\uDC04\uDC2C-\uDC2F\uDC94-\uDC9F\uDCAF\uDCB0\uDCC0\uDCCF\uDCD0\uDCF6-\uDCFF\uDD70\uDD71\uDD7E\uDD7F\uDD8E\uDD91-\uDD9A\uDDAF-\uDDE5\uDE01-\uDE0F\uDE1A\uDE2F\uDE32-\uDE3A\uDE3C-\uDE3F\uDE49-\uDE5F\uDE66-\uDF21\uDF24-\uDF93\uDF96\uDF97\uDF99-\uDF9B\uDF9E-\uDFF0\uDFF3-\uDFF5\uDFF7-\uDFFA]|\uD83D[\uDC00-\uDCFD\uDCFF-\uDD3D\uDD49-\uDD4E\uDD50-\uDD67\uDD6F\uDD70\uDD73-\uDD7A\uDD87\uDD8A-\uDD8D\uDD90\uDD95\uDD96\uDDA4\uDDA5\uDDA8\uDDB1\uDDB2\uDDBC\uDDC2-\uDDC4\uDDD1-\uDDD3\uDDDC-\uDDDE\uDDE1\uDDE3\uDDE8\uDDEF\uDDF3\uDDFA-\uDE4F\uDE80-\uDEC5\uDECB-\uDED2\uDED5-\uDEE5\uDEE9\uDEEB-\uDEF0\uDEF3-\uDEFF\uDFDC-\uDFF0]|\uD83E[\uDC0C-\uDC0F\uDC48-\uDC4F\uDC5A-\uDC5F\uDC88-\uDC8F\uDCAE\uDCAF\uDCBC-\uDCBF\uDCC2-\uDCCF\uDCD9-\uDCFF\uDD0C-\uDD3A\uDD3C-\uDD45\uDD47-\uDDFF\uDE58-\uDE5F\uDE6E-\uDEFF]|\uD83F[\uDC00-\uDFFD])(?:[\u0300-\u036F\u0483-\u0489\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7-\u05C9\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06DC\u06DF-\u06E4\u06E7\u06E8\u06EA-\u06ED\u0711\u0730-\u074A\u07A6-\u07B0\u07EB-\u07F3\u07FD\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u082D\u0859-\u085B\u0897-\u089F\u08CA-\u08E1\u08E3-\u0902\u093A\u093C\u0941-\u0948\u094D\u0951-\u0957\u0962\u0963\u0981\u09BC\u09BE\u09C1-\u09C4\u09CD\u09D7\u09E2\u09E3\u09FE\u0A01\u0A02\u0A3C\u0A41\u0A42\u0A47\u0A48\u0A4B-\u0A4D\u0A51\u0A70\u0A71\u0A75\u0A81\u0A82\u0ABC\u0AC1-\u0AC5\u0AC7\u0AC8\u0ACD\u0AE2\u0AE3\u0AFA-\u0AFF\u0B01\u0B3C\u0B3E\u0B3F\u0B41-\u0B44\u0B4D\u0B53-\u0B57\u0B62\u0B63\u0B82\u0BBE\u0BC0\u0BCD\u0BD7\u0C00\u0C04\u0C3C\u0C3E-\u0C40\u0C46-\u0C48\u0C4A-\u0C4D\u0C55\u0C56\u0C62\u0C63\u0C81\u0CBC\u0CBF\u0CC0\u0CC2\u0CC6-\u0CC8\u0CCA-\u0CCD\u0CD5\u0CD6\u0CE2\u0CE3\u0D00\u0D01\u0D3B\u0D3C\u0D3E\u0D41-\u0D44\u0D4D\u0D57\u0D62\u0D63\u0D81\u0DCA\u0DCF\u0DD2-\u0DD4\u0DD6\u0DDF\u0E31\u0E34-\u0E3A\u0E47-\u0E4E\u0EB1\u0EB4-\u0EBC\u0EC8-\u0ECE\u0F18\u0F19\u0F35\u0F37\u0F39\u0F71-\u0F7E\u0F80-\u0F84\u0F86\u0F87\u0F8D-\u0F97\u0F99-\u0FBC\u0FC6\u102D-\u1030\u1032-\u1037\u1039\u103A\u103D\u103E\u1058\u1059\u105E-\u1060\u1071-\u1074\u1082\u1085\u1086\u108D\u109D\u135D-\u135F\u1712-\u1715\u1732-\u1734\u1752\u1753\u1772\u1773\u17B4\u17B5\u17B7-\u17BD\u17C6\u17C9-\u17D3\u17DD\u180B-\u180D\u180F\u1885\u1886\u18A9\u1920-\u1922\u1927\u1928\u1932\u1939-\u193B\u1A17\u1A18\u1A1B\u1A56\u1A58-\u1A5E\u1A60\u1A62\u1A65-\u1A6C\u1A73-\u1A7C\u1A7F\u1AB0-\u1AF0\u1B00-\u1B03\u1B34-\u1B3D\u1B42-\u1B44\u1B6B-\u1B73\u1B80\u1B81\u1BA2-\u1BA5\u1BA8-\u1BAD\u1BE6\u1BE8\u1BE9\u1BED\u1BEF-\u1BF3\u1C2C-\u1C33\u1C36\u1C37\u1CD0-\u1CD2\u1CD4-\u1CE0\u1CE2-\u1CE8\u1CED\u1CF4\u1CF8\u1CF9\u1DC0-\u1DFF\u200C\u20D0-\u20F0\u2CEF-\u2CF1\u2D7F\u2DE0-\u2DFF\u302A-\u302F\u3099\u309A\uA66F-\uA672\uA674-\uA67D\uA69E\uA69F\uA6F0\uA6F1\uA802\uA806\uA80B\uA825\uA826\uA82C\uA8C4\uA8C5\uA8E0-\uA8F1\uA8FF\uA926-\uA92D\uA947-\uA951\uA953\uA980-\uA982\uA9B3\uA9B6-\uA9B9\uA9BC\uA9BD\uA9C0\uA9E5\uAA29-\uAA2E\uAA31\uAA32\uAA35\uAA36\uAA43\uAA4C\uAA7C\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAEC\uAAED\uAAF6\uABE5\uABE8\uABED\uFB1E\uFE00-\uFE0F\uFE20-\uFE2F\uFF9E\uFF9F]|\uD800[\uDDFD\uDEE0\uDF76-\uDF7A]|\uD802[\uDE01-\uDE03\uDE05\uDE06\uDE0C-\uDE0F\uDE38-\uDE3A\uDE3F\uDEE5\uDEE6]|\uD803[\uDD24-\uDD27\uDD69-\uDD6D\uDEAB\uDEAC\uDECB-\uDECF\uDEF0-\uDEFF\uDF46-\uDF50\uDF82-\uDF85]|\uD804[\uDC01\uDC38-\uDC46\uDC70\uDC73\uDC74\uDC7F-\uDC81\uDCB3-\uDCB6\uDCB9\uDCBA\uDCC2\uDD00-\uDD02\uDD27-\uDD2B\uDD2D-\uDD34\uDD73\uDD80\uDD81\uDDB6-\uDDBE\uDDC0\uDDC9-\uDDCC\uDDCF\uDE2F-\uDE31\uDE34-\uDE37\uDE3E\uDE41\uDEDF\uDEE3-\uDEEA\uDF00\uDF01\uDF3B\uDF3C\uDF3E\uDF40\uDF4D\uDF57\uDF66-\uDF6C\uDF70-\uDF74\uDFB8\uDFBB-\uDFC0\uDFC2\uDFC5\uDFC7-\uDFC9\uDFCE-\uDFD0\uDFD2\uDFE1\uDFE2]|\uD805[\uDC38-\uDC3F\uDC42-\uDC44\uDC46\uDC5E\uDCB0\uDCB3-\uDCB8\uDCBA\uDCBD\uDCBF\uDCC0\uDCC2\uDCC3\uDDAF\uDDB2-\uDDB5\uDDBC\uDDBD\uDDBF\uDDC0\uDDDC\uDDDD\uDE33-\uDE3A\uDE3D\uDE3F\uDE40\uDEAB\uDEAD\uDEB0-\uDEB7\uDF1D\uDF1F\uDF22-\uDF25\uDF27-\uDF2B]|\uD806[\uDC2F-\uDC37\uDC39\uDC3A\uDD30\uDD3B-\uDD3E\uDD43\uDDD4-\uDDD7\uDDDA\uDDDB\uDDE0\uDE01-\uDE0A\uDE33-\uDE38\uDE3B-\uDE3E\uDE47\uDE51-\uDE56\uDE59-\uDE5B\uDE8A-\uDE96\uDE98\uDE99\uDF60\uDF62-\uDF64\uDF66]|\uD807[\uDC30-\uDC36\uDC38-\uDC3D\uDC3F\uDC92-\uDCA7\uDCAA-\uDCB0\uDCB2\uDCB3\uDCB5\uDCB6\uDD31-\uDD36\uDD3A\uDD3C\uDD3D\uDD3F-\uDD45\uDD47\uDD90\uDD91\uDD95\uDD97\uDDF0\uDEF3\uDEF4\uDF00\uDF01\uDF36-\uDF3A\uDF40-\uDF42\uDF5A]|\uD80D[\uDC40\uDC47-\uDC55]|\uD818[\uDD1E-\uDD29\uDD2D-\uDD2F]|\uD81A[\uDEF0-\uDEF4\uDF30-\uDF36]|\uD81B[\uDF4F\uDF8F-\uDF92\uDFE4\uDFF0\uDFF1]|\uD82F[\uDC9D\uDC9E]|\uD833[\uDF00-\uDF2D\uDF30-\uDF46]|\uD834[\uDD27\uDD28\uDD65-\uDD69\uDD6D-\uDD72\uDD7B-\uDD82\uDD85-\uDD8B\uDDAA-\uDDAD\uDE42-\uDE44\uDE50-\uDE52\uDE5B\uDE5C\uDE5F\uDE80\uDE81]|\uD836[\uDE00-\uDE36\uDE3B-\uDE6C\uDE75\uDE84\uDE9B-\uDE9F\uDEA1-\uDEAF]|\uD838[\uDC00-\uDC06\uDC08-\uDC18\uDC1B-\uDC21\uDC23\uDC24\uDC26-\uDC2A\uDC8F\uDD30-\uDD36\uDEAE\uDEEC-\uDEEF]|\uD839[\uDCEC-\uDCEF\uDDEE\uDDEF\uDEE3\uDEE6\uDEEE\uDEEF\uDEF5]|\uD83A[\uDCD0-\uDCD6\uDD44-\uDD4A]|\uD83C[\uDFFB-\uDFFF]|\uDB40[\uDC20-\uDC7F\uDD00-\uDDEF])*\u200D$/),
      (kt = (e) => e.search(Ot) !== -1),
      (At =
        /(?:[\u0915-\u0939\u0958-\u095F\u0978-\u097F\u0995-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09DC\u09DD\u09DF\u09F0\u09F1\u0A95-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0AF9\u0B15-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B5C\u0B5D\u0B5F\u0B71\u0C15-\u0C28\u0C2A-\u0C39\u0C58-\u0C5A\u0D15-\u0D3A\u1000-\u102A\u103F\u1050-\u1055\u105A-\u105D\u1061\u1065\u1066\u106E-\u1070\u1075-\u1081\u108E\u1780-\u17B3\u1A20-\u1A54\u1B0B\u1B0C\u1B13-\u1B33\u1B45-\u1B4C\u1B83-\u1BA0\u1BAE\u1BAF\u1BBB-\u1BBD\uA989-\uA98B\uA98F-\uA9B2\uA9E0-\uA9E4\uA9E7-\uA9EF\uA9FA-\uA9FE\uAA60-\uAA6F\uAA71-\uAA73\uAA7A\uAA7E\uAA7F\uAAE0-\uAAEA\uABC0-\uABDA]|\uD802[\uDE00\uDE10-\uDE13\uDE15-\uDE17\uDE19-\uDE35]|\uD804[\uDD03-\uDD26\uDD44\uDD47\uDF80-\uDF89\uDF8B\uDF8E\uDF90-\uDFB5]|\uD806[\uDD00-\uDD06\uDD09\uDD0C-\uDD13\uDD15\uDD16\uDD18-\uDD2F\uDE00\uDE0B-\uDE32\uDE50\uDE5C-\uDE83]|\uD807[\uDF04-\uDF10\uDF12-\uDF33])(?:(?:[\u0300-\u036F\u0483-\u0489\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06DC\u06DF-\u06E4\u06E7\u06E8\u06EA-\u06ED\u0711\u0730-\u074A\u07A6-\u07B0\u07EB-\u07F3\u07FD\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u082D\u0859-\u085B\u0897-\u089F\u08CA-\u08E1\u08E3-\u0902\u093A\u093C\u0941-\u0948\u094D\u0951-\u0957\u0962\u0963\u0981\u09BC\u09BE\u09C1-\u09C4\u09CD\u09D7\u09E2\u09E3\u09FE\u0A01\u0A02\u0A3C\u0A41\u0A42\u0A47\u0A48\u0A4B-\u0A4D\u0A51\u0A70\u0A71\u0A75\u0A81\u0A82\u0ABC\u0AC1-\u0AC5\u0AC7\u0AC8\u0ACD\u0AE2\u0AE3\u0AFA-\u0AFF\u0B01\u0B3C\u0B3E\u0B3F\u0B41-\u0B44\u0B4D\u0B55-\u0B57\u0B62\u0B63\u0B82\u0BBE\u0BC0\u0BCD\u0BD7\u0C00\u0C04\u0C3C\u0C3E-\u0C40\u0C46-\u0C48\u0C4A-\u0C4D\u0C55\u0C56\u0C62\u0C63\u0C81\u0CBC\u0CBF\u0CC0\u0CC2\u0CC6-\u0CC8\u0CCA-\u0CCD\u0CD5\u0CD6\u0CE2\u0CE3\u0D00\u0D01\u0D3B\u0D3C\u0D3E\u0D41-\u0D44\u0D4D\u0D57\u0D62\u0D63\u0D81\u0DCA\u0DCF\u0DD2-\u0DD4\u0DD6\u0DDF\u0E31\u0E34-\u0E3A\u0E47-\u0E4E\u0EB1\u0EB4-\u0EBC\u0EC8-\u0ECE\u0F18\u0F19\u0F35\u0F37\u0F39\u0F71-\u0F7E\u0F80-\u0F84\u0F86\u0F87\u0F8D-\u0F97\u0F99-\u0FBC\u0FC6\u102D-\u1030\u1032-\u1037\u1039\u103A\u103D\u103E\u1058\u1059\u105E-\u1060\u1071-\u1074\u1082\u1085\u1086\u108D\u109D\u135D-\u135F\u1712-\u1715\u1732-\u1734\u1752\u1753\u1772\u1773\u17B4\u17B5\u17B7-\u17BD\u17C6\u17C9-\u17D3\u17DD\u180B-\u180D\u180F\u1885\u1886\u18A9\u1920-\u1922\u1927\u1928\u1932\u1939-\u193B\u1A17\u1A18\u1A1B\u1A56\u1A58-\u1A5E\u1A60\u1A62\u1A65-\u1A6C\u1A73-\u1A7C\u1A7F\u1AB0-\u1ADD\u1AE0-\u1AEB\u1B00-\u1B03\u1B34-\u1B3D\u1B42-\u1B44\u1B6B-\u1B73\u1B80\u1B81\u1BA2-\u1BA5\u1BA8-\u1BAD\u1BE6\u1BE8\u1BE9\u1BED\u1BEF-\u1BF3\u1C2C-\u1C33\u1C36\u1C37\u1CD0-\u1CD2\u1CD4-\u1CE0\u1CE2-\u1CE8\u1CED\u1CF4\u1CF8\u1CF9\u1DC0-\u1DFF\u200D\u20D0-\u20F0\u2CEF-\u2CF1\u2D7F\u2DE0-\u2DFF\u302A-\u302F\u3099\u309A\uA66F-\uA672\uA674-\uA67D\uA69E\uA69F\uA6F0\uA6F1\uA802\uA806\uA80B\uA825\uA826\uA82C\uA8C4\uA8C5\uA8E0-\uA8F1\uA8FF\uA926-\uA92D\uA947-\uA951\uA953\uA980-\uA982\uA9B3\uA9B6-\uA9B9\uA9BC\uA9BD\uA9C0\uA9E5\uAA29-\uAA2E\uAA31\uAA32\uAA35\uAA36\uAA43\uAA4C\uAA7C\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAEC\uAAED\uAAF6\uABE5\uABE8\uABED\uFB1E\uFE00-\uFE0F\uFE20-\uFE2F\uFF9E\uFF9F]|\uD800[\uDDFD\uDEE0\uDF76-\uDF7A]|\uD802[\uDE01-\uDE03\uDE05\uDE06\uDE0C-\uDE0F\uDE38-\uDE3A\uDE3F\uDEE5\uDEE6]|\uD803[\uDD24-\uDD27\uDD69-\uDD6D\uDEAB\uDEAC\uDEFA-\uDEFF\uDF46-\uDF50\uDF82-\uDF85]|\uD804[\uDC01\uDC38-\uDC46\uDC70\uDC73\uDC74\uDC7F-\uDC81\uDCB3-\uDCB6\uDCB9\uDCBA\uDCC2\uDD00-\uDD02\uDD27-\uDD2B\uDD2D-\uDD34\uDD73\uDD80\uDD81\uDDB6-\uDDBE\uDDC0\uDDC9-\uDDCC\uDDCF\uDE2F-\uDE31\uDE34-\uDE37\uDE3E\uDE41\uDEDF\uDEE3-\uDEEA\uDF00\uDF01\uDF3B\uDF3C\uDF3E\uDF40\uDF4D\uDF57\uDF66-\uDF6C\uDF70-\uDF74\uDFB8\uDFBB-\uDFC0\uDFC2\uDFC5\uDFC7-\uDFC9\uDFCE-\uDFD0\uDFD2\uDFE1\uDFE2]|\uD805[\uDC38-\uDC3F\uDC42-\uDC44\uDC46\uDC5E\uDCB0\uDCB3-\uDCB8\uDCBA\uDCBD\uDCBF\uDCC0\uDCC2\uDCC3\uDDAF\uDDB2-\uDDB5\uDDBC\uDDBD\uDDBF\uDDC0\uDDDC\uDDDD\uDE33-\uDE3A\uDE3D\uDE3F\uDE40\uDEAB\uDEAD\uDEB0-\uDEB7\uDF1D\uDF1F\uDF22-\uDF25\uDF27-\uDF2B]|\uD806[\uDC2F-\uDC37\uDC39\uDC3A\uDD30\uDD3B-\uDD3E\uDD43\uDDD4-\uDDD7\uDDDA\uDDDB\uDDE0\uDE01-\uDE0A\uDE33-\uDE38\uDE3B-\uDE3E\uDE47\uDE51-\uDE56\uDE59-\uDE5B\uDE8A-\uDE96\uDE98\uDE99\uDF60\uDF62-\uDF64\uDF66]|\uD807[\uDC30-\uDC36\uDC38-\uDC3D\uDC3F\uDC92-\uDCA7\uDCAA-\uDCB0\uDCB2\uDCB3\uDCB5\uDCB6\uDD31-\uDD36\uDD3A\uDD3C\uDD3D\uDD3F-\uDD45\uDD47\uDD90\uDD91\uDD95\uDD97\uDEF3\uDEF4\uDF00\uDF01\uDF36-\uDF3A\uDF40-\uDF42\uDF5A]|\uD80D[\uDC40\uDC47-\uDC55]|\uD818[\uDD1E-\uDD29\uDD2D-\uDD2F]|\uD81A[\uDEF0-\uDEF4\uDF30-\uDF36]|\uD81B[\uDF4F\uDF8F-\uDF92\uDFE4\uDFF0\uDFF1]|\uD82F[\uDC9D\uDC9E]|\uD833[\uDF00-\uDF2D\uDF30-\uDF46]|\uD834[\uDD65-\uDD69\uDD6D-\uDD72\uDD7B-\uDD82\uDD85-\uDD8B\uDDAA-\uDDAD\uDE42-\uDE44]|\uD836[\uDE00-\uDE36\uDE3B-\uDE6C\uDE75\uDE84\uDE9B-\uDE9F\uDEA1-\uDEAF]|\uD838[\uDC00-\uDC06\uDC08-\uDC18\uDC1B-\uDC21\uDC23\uDC24\uDC26-\uDC2A\uDC8F\uDD30-\uDD36\uDEAE\uDEEC-\uDEEF]|\uD839[\uDCEC-\uDCEF\uDDEE\uDDEF\uDEE3\uDEE6\uDEEE\uDEEF\uDEF5]|\uD83A[\uDCD0-\uDCD6\uDD44-\uDD4A]|\uD83C[\uDFFB-\uDFFF]|\uDB40[\uDC20-\uDC7F\uDD00-\uDDEF]))*(?:[\u094D\u09CD\u0ACD\u0B4D\u0C4D\u0D4D\u1039\u17D2\u1A60\u1B44\u1BAB\uA9C0\uAAF6]|\uD802\uDE3F|\uD804[\uDD33\uDFD0]|\uD806[\uDD3E\uDE47\uDE99]|\uD807\uDF42)(?:(?:[\u0300-\u036F\u0483-\u0489\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06DC\u06DF-\u06E4\u06E7\u06E8\u06EA-\u06ED\u0711\u0730-\u074A\u07A6-\u07B0\u07EB-\u07F3\u07FD\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u082D\u0859-\u085B\u0897-\u089F\u08CA-\u08E1\u08E3-\u0902\u093A\u093C\u0941-\u0948\u094D\u0951-\u0957\u0962\u0963\u0981\u09BC\u09BE\u09C1-\u09C4\u09CD\u09D7\u09E2\u09E3\u09FE\u0A01\u0A02\u0A3C\u0A41\u0A42\u0A47\u0A48\u0A4B-\u0A4D\u0A51\u0A70\u0A71\u0A75\u0A81\u0A82\u0ABC\u0AC1-\u0AC5\u0AC7\u0AC8\u0ACD\u0AE2\u0AE3\u0AFA-\u0AFF\u0B01\u0B3C\u0B3E\u0B3F\u0B41-\u0B44\u0B4D\u0B55-\u0B57\u0B62\u0B63\u0B82\u0BBE\u0BC0\u0BCD\u0BD7\u0C00\u0C04\u0C3C\u0C3E-\u0C40\u0C46-\u0C48\u0C4A-\u0C4D\u0C55\u0C56\u0C62\u0C63\u0C81\u0CBC\u0CBF\u0CC0\u0CC2\u0CC6-\u0CC8\u0CCA-\u0CCD\u0CD5\u0CD6\u0CE2\u0CE3\u0D00\u0D01\u0D3B\u0D3C\u0D3E\u0D41-\u0D44\u0D4D\u0D57\u0D62\u0D63\u0D81\u0DCA\u0DCF\u0DD2-\u0DD4\u0DD6\u0DDF\u0E31\u0E34-\u0E3A\u0E47-\u0E4E\u0EB1\u0EB4-\u0EBC\u0EC8-\u0ECE\u0F18\u0F19\u0F35\u0F37\u0F39\u0F71-\u0F7E\u0F80-\u0F84\u0F86\u0F87\u0F8D-\u0F97\u0F99-\u0FBC\u0FC6\u102D-\u1030\u1032-\u1037\u1039\u103A\u103D\u103E\u1058\u1059\u105E-\u1060\u1071-\u1074\u1082\u1085\u1086\u108D\u109D\u135D-\u135F\u1712-\u1715\u1732-\u1734\u1752\u1753\u1772\u1773\u17B4\u17B5\u17B7-\u17BD\u17C6\u17C9-\u17D3\u17DD\u180B-\u180D\u180F\u1885\u1886\u18A9\u1920-\u1922\u1927\u1928\u1932\u1939-\u193B\u1A17\u1A18\u1A1B\u1A56\u1A58-\u1A5E\u1A60\u1A62\u1A65-\u1A6C\u1A73-\u1A7C\u1A7F\u1AB0-\u1ADD\u1AE0-\u1AEB\u1B00-\u1B03\u1B34-\u1B3D\u1B42-\u1B44\u1B6B-\u1B73\u1B80\u1B81\u1BA2-\u1BA5\u1BA8-\u1BAD\u1BE6\u1BE8\u1BE9\u1BED\u1BEF-\u1BF3\u1C2C-\u1C33\u1C36\u1C37\u1CD0-\u1CD2\u1CD4-\u1CE0\u1CE2-\u1CE8\u1CED\u1CF4\u1CF8\u1CF9\u1DC0-\u1DFF\u200D\u20D0-\u20F0\u2CEF-\u2CF1\u2D7F\u2DE0-\u2DFF\u302A-\u302F\u3099\u309A\uA66F-\uA672\uA674-\uA67D\uA69E\uA69F\uA6F0\uA6F1\uA802\uA806\uA80B\uA825\uA826\uA82C\uA8C4\uA8C5\uA8E0-\uA8F1\uA8FF\uA926-\uA92D\uA947-\uA951\uA953\uA980-\uA982\uA9B3\uA9B6-\uA9B9\uA9BC\uA9BD\uA9C0\uA9E5\uAA29-\uAA2E\uAA31\uAA32\uAA35\uAA36\uAA43\uAA4C\uAA7C\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAEC\uAAED\uAAF6\uABE5\uABE8\uABED\uFB1E\uFE00-\uFE0F\uFE20-\uFE2F\uFF9E\uFF9F]|\uD800[\uDDFD\uDEE0\uDF76-\uDF7A]|\uD802[\uDE01-\uDE03\uDE05\uDE06\uDE0C-\uDE0F\uDE38-\uDE3A\uDE3F\uDEE5\uDEE6]|\uD803[\uDD24-\uDD27\uDD69-\uDD6D\uDEAB\uDEAC\uDEFA-\uDEFF\uDF46-\uDF50\uDF82-\uDF85]|\uD804[\uDC01\uDC38-\uDC46\uDC70\uDC73\uDC74\uDC7F-\uDC81\uDCB3-\uDCB6\uDCB9\uDCBA\uDCC2\uDD00-\uDD02\uDD27-\uDD2B\uDD2D-\uDD34\uDD73\uDD80\uDD81\uDDB6-\uDDBE\uDDC0\uDDC9-\uDDCC\uDDCF\uDE2F-\uDE31\uDE34-\uDE37\uDE3E\uDE41\uDEDF\uDEE3-\uDEEA\uDF00\uDF01\uDF3B\uDF3C\uDF3E\uDF40\uDF4D\uDF57\uDF66-\uDF6C\uDF70-\uDF74\uDFB8\uDFBB-\uDFC0\uDFC2\uDFC5\uDFC7-\uDFC9\uDFCE-\uDFD0\uDFD2\uDFE1\uDFE2]|\uD805[\uDC38-\uDC3F\uDC42-\uDC44\uDC46\uDC5E\uDCB0\uDCB3-\uDCB8\uDCBA\uDCBD\uDCBF\uDCC0\uDCC2\uDCC3\uDDAF\uDDB2-\uDDB5\uDDBC\uDDBD\uDDBF\uDDC0\uDDDC\uDDDD\uDE33-\uDE3A\uDE3D\uDE3F\uDE40\uDEAB\uDEAD\uDEB0-\uDEB7\uDF1D\uDF1F\uDF22-\uDF25\uDF27-\uDF2B]|\uD806[\uDC2F-\uDC37\uDC39\uDC3A\uDD30\uDD3B-\uDD3E\uDD43\uDDD4-\uDDD7\uDDDA\uDDDB\uDDE0\uDE01-\uDE0A\uDE33-\uDE38\uDE3B-\uDE3E\uDE47\uDE51-\uDE56\uDE59-\uDE5B\uDE8A-\uDE96\uDE98\uDE99\uDF60\uDF62-\uDF64\uDF66]|\uD807[\uDC30-\uDC36\uDC38-\uDC3D\uDC3F\uDC92-\uDCA7\uDCAA-\uDCB0\uDCB2\uDCB3\uDCB5\uDCB6\uDD31-\uDD36\uDD3A\uDD3C\uDD3D\uDD3F-\uDD45\uDD47\uDD90\uDD91\uDD95\uDD97\uDEF3\uDEF4\uDF00\uDF01\uDF36-\uDF3A\uDF40-\uDF42\uDF5A]|\uD80D[\uDC40\uDC47-\uDC55]|\uD818[\uDD1E-\uDD29\uDD2D-\uDD2F]|\uD81A[\uDEF0-\uDEF4\uDF30-\uDF36]|\uD81B[\uDF4F\uDF8F-\uDF92\uDFE4\uDFF0\uDFF1]|\uD82F[\uDC9D\uDC9E]|\uD833[\uDF00-\uDF2D\uDF30-\uDF46]|\uD834[\uDD65-\uDD69\uDD6D-\uDD72\uDD7B-\uDD82\uDD85-\uDD8B\uDDAA-\uDDAD\uDE42-\uDE44]|\uD836[\uDE00-\uDE36\uDE3B-\uDE6C\uDE75\uDE84\uDE9B-\uDE9F\uDEA1-\uDEAF]|\uD838[\uDC00-\uDC06\uDC08-\uDC18\uDC1B-\uDC21\uDC23\uDC24\uDC26-\uDC2A\uDC8F\uDD30-\uDD36\uDEAE\uDEEC-\uDEEF]|\uD839[\uDCEC-\uDCEF\uDDEE\uDDEF\uDEE3\uDEE6\uDEEE\uDEEF\uDEF5]|\uD83A[\uDCD0-\uDCD6\uDD44-\uDD4A]|\uD83C[\uDFFB-\uDFFF]|\uDB40[\uDC20-\uDC7F\uDD00-\uDDEF]))*$/),
      (jt = (e) => e.search(At) !== -1),
      (Mt = /(?:\uD83C[\uDDE6-\uDDFF])+$/g),
      (Nt = (e) => {
        let t = e.match(Mt);
        return t !== null && (t[0].length / 2) % 2 == 1;
      }),
      (Pt = (e, { deep: t = !1 } = {}) =>
        Qe(e)
          ? typeof e.above == `function` &&
            typeof e.addMark == `function` &&
            typeof e.after == `function` &&
            typeof e.apply == `function` &&
            typeof e.before == `function` &&
            typeof e.collapse == `function` &&
            typeof e.delete == `function` &&
            typeof e.deleteBackward == `function` &&
            typeof e.deleteForward == `function` &&
            typeof e.deleteFragment == `function` &&
            typeof e.deselect == `function` &&
            typeof e.edges == `function` &&
            typeof e.elementReadOnly == `function` &&
            typeof e.end == `function` &&
            typeof e.first == `function` &&
            typeof e.fragment == `function` &&
            typeof e.getDirtyPaths == `function` &&
            typeof e.getFragment == `function` &&
            typeof e.getMarks == `function` &&
            typeof e.hasBlocks == `function` &&
            typeof e.hasInlines == `function` &&
            typeof e.hasPath == `function` &&
            typeof e.hasRange == `function` &&
            typeof e.hasTexts == `function` &&
            typeof e.insertBreak == `function` &&
            typeof e.insertFragment == `function` &&
            typeof e.insertNode == `function` &&
            typeof e.insertNodes == `function` &&
            typeof e.insertSoftBreak == `function` &&
            typeof e.insertText == `function` &&
            typeof e.isBlock == `function` &&
            typeof e.isEdge == `function` &&
            typeof e.isElementReadOnly == `function` &&
            typeof e.isEmpty == `function` &&
            typeof e.isEnd == `function` &&
            typeof e.isInline == `function` &&
            typeof e.isNormalizing == `function` &&
            typeof e.isSelectable == `function` &&
            typeof e.isStart == `function` &&
            typeof e.isVoid == `function` &&
            typeof e.last == `function` &&
            typeof e.leaf == `function` &&
            typeof e.levels == `function` &&
            typeof e.liftNodes == `function` &&
            typeof e.markableVoid == `function` &&
            typeof e.mergeNodes == `function` &&
            typeof e.move == `function` &&
            typeof e.moveNodes == `function` &&
            typeof e.next == `function` &&
            typeof e.node == `function` &&
            typeof e.nodes == `function` &&
            typeof e.normalize == `function` &&
            typeof e.normalizeNode == `function` &&
            typeof e.onChange == `function` &&
            typeof e.parent == `function` &&
            typeof e.path == `function` &&
            typeof e.pathRef == `function` &&
            typeof e.pathRefs == `function` &&
            typeof e.point == `function` &&
            typeof e.pointRef == `function` &&
            typeof e.pointRefs == `function` &&
            typeof e.positions == `function` &&
            typeof e.previous == `function` &&
            typeof e.range == `function` &&
            typeof e.rangeRef == `function` &&
            typeof e.rangeRefs == `function` &&
            typeof e.removeMark == `function` &&
            typeof e.removeNodes == `function` &&
            typeof e.select == `function` &&
            typeof e.setNodes == `function` &&
            typeof e.setNormalizing == `function` &&
            typeof e.setPoint == `function` &&
            typeof e.setSelection == `function` &&
            typeof e.shouldMergeNodesRemovePrevNode == `function` &&
            typeof e.shouldNormalize == `function` &&
            typeof e.splitNodes == `function` &&
            typeof e.start == `function` &&
            typeof e.string == `function` &&
            typeof e.unhangRange == `function` &&
            typeof e.unsetNodes == `function` &&
            typeof e.unwrapNodes == `function` &&
            typeof e.void == `function` &&
            typeof e.withoutNormalizing == `function` &&
            typeof e.wrapNodes == `function` &&
            (e.marks === null || Qe(e.marks)) &&
            (e.selection === null || F.isRange(e.selection)) &&
            (t
              ? L.isNodeList(e.children) && Ze.isOperationList(e.operations)
              : Array.isArray(e.children) && Array.isArray(e.operations))
          : !1),
      (z = {
        above(e, t) {
          return e.above(t);
        },
        addMark(e, t, n) {
          e.addMark(t, n);
        },
        after(e, t, n) {
          return e.after(t, n);
        },
        before(e, t, n) {
          return e.before(t, n);
        },
        deleteBackward(e, t = {}) {
          let { unit: n = `character` } = t;
          e.deleteBackward(n);
        },
        deleteForward(e, t = {}) {
          let { unit: n = `character` } = t;
          e.deleteForward(n);
        },
        deleteFragment(e, t) {
          e.deleteFragment(t);
        },
        edges(e, t) {
          return e.edges(t);
        },
        elementReadOnly(e, t = {}) {
          return e.elementReadOnly(t);
        },
        end(e, t) {
          return e.end(t);
        },
        first(e, t) {
          return e.first(t);
        },
        fragment(e, t) {
          return e.fragment(t);
        },
        hasBlocks(e, t) {
          return e.hasBlocks(t);
        },
        hasInlines(e, t) {
          return e.hasInlines(t);
        },
        hasPath(e, t) {
          return e.hasPath(t);
        },
        hasRange(e, t) {
          return e.hasRange(t);
        },
        hasTexts(e, t) {
          return e.hasTexts(t);
        },
        insertBreak(e) {
          e.insertBreak();
        },
        insertFragment(e, t, n) {
          e.insertFragment(t, n);
        },
        insertNode(e, t, n) {
          e.insertNode(t, n);
        },
        insertSoftBreak(e) {
          e.insertSoftBreak();
        },
        insertText(e, t, n) {
          e.insertText(t, n);
        },
        isBlock(e, t) {
          return e.isBlock(t);
        },
        isEdge(e, t, n) {
          return e.isEdge(t, n);
        },
        isEditor: Pt,
        isElementReadOnly(e, t) {
          return e.isElementReadOnly(t);
        },
        insertionPoint(e, t) {
          return e.insertionPoint(t);
        },
        isIsolated(e, t) {
          return e.isIsolated(t);
        },
        isEmpty(e, t) {
          return e.isEmpty(t);
        },
        isEnd(e, t, n) {
          return e.isEnd(t, n);
        },
        isInline(e, t) {
          return e.isInline(t);
        },
        isNormalizing(e) {
          return e.isNormalizing();
        },
        isRemoteChange(e) {
          return Ke.get(e) === !0;
        },
        isSelectable(e, t) {
          return e.isSelectable(t);
        },
        isStart(e, t, n) {
          return e.isStart(t, n);
        },
        isVoid(e, t) {
          return e.isVoid(t);
        },
        last(e, t) {
          return e.last(t);
        },
        leaf(e, t, n) {
          return e.leaf(t, n);
        },
        levels(e, t) {
          return e.levels(t);
        },
        marks(e) {
          return e.getMarks();
        },
        next(e, t) {
          return e.next(t);
        },
        node(e, t, n) {
          return e.node(t, n);
        },
        nodes(e, t) {
          return e.nodes(t);
        },
        normalize(e, t) {
          e.normalize(t);
        },
        parent(e, t, n) {
          return e.parent(t, n);
        },
        path(e, t, n) {
          return e.path(t, n);
        },
        pathRef(e, t, n) {
          return e.pathRef(t, n);
        },
        pathRefs(e) {
          return e.pathRefs();
        },
        point(e, t, n) {
          return e.point(t, n);
        },
        pointRef(e, t, n) {
          return e.pointRef(t, n);
        },
        pointRefs(e) {
          return e.pointRefs();
        },
        positions(e, t) {
          return e.positions(t);
        },
        previous(e, t) {
          return e.previous(t);
        },
        range(e, t, n) {
          return e.range(t, n);
        },
        rangeRef(e, t, n) {
          return e.rangeRef(t, n);
        },
        rangeRefs(e) {
          return e.rangeRefs();
        },
        removeMark(e, t) {
          e.removeMark(t);
        },
        setNormalizing(e, t) {
          e.setNormalizing(t);
        },
        start(e, t) {
          return e.start(t);
        },
        string(e, t, n) {
          return e.string(t, n);
        },
        unhangRange(e, t, n) {
          return e.unhangRange(t, n);
        },
        void(e, t) {
          return e.void(t);
        },
        word(e, t) {
          return e.word(t);
        },
        withoutNormalizing(e, t) {
          e.withoutNormalizing(t);
        },
        withRemoteChanges(e, t) {
          let n = Ke.get(e);
          Ke.set(e, !0);
          try {
            t();
          } finally {
            n === void 0 ? Ke.delete(e) : Ke.set(e, n);
          }
        },
        shouldMergeNodesRemovePrevNode: (e, t, n) =>
          e.shouldMergeNodesRemovePrevNode(t, n),
      }),
      (B = {
        isLocation(e) {
          return P.isPath(e) || V.isPoint(e) || F.isRange(e);
        },
        isPath(e) {
          return Array.isArray(e);
        },
        isPoint(e) {
          return `offset` in e;
        },
        isRange(e) {
          return `anchor` in e;
        },
        isSpan(e) {
          return Array.isArray(e) && Array.isArray(e[0]);
        },
      }),
      (V = {
        compare(e, t) {
          let n = P.compare(e.path, t.path);
          return n === 0
            ? e.offset < t.offset
              ? -1
              : +(e.offset > t.offset)
            : n;
        },
        isAfter(e, t) {
          return V.compare(e, t) === 1;
        },
        isBefore(e, t) {
          return V.compare(e, t) === -1;
        },
        equals(e, t) {
          return e.offset === t.offset && P.equals(e.path, t.path);
        },
        isPoint(e) {
          return Qe(e) && typeof e.offset == `number` && P.isPath(e.path);
        },
        transform(e, t, n = {}) {
          if (e === null) return null;
          let { affinity: r = `forward` } = n,
            { path: i, offset: a } = e;
          switch (t.type) {
            case `insert_node`:
            case `move_node`:
              i = P.transform(i, t, n);
              break;
            case `insert_text`:
              P.equals(t.path, i) &&
                (t.offset < a || (t.offset === a && r === `forward`)) &&
                (a += t.text.length);
              break;
            case `merge_node`:
              (P.equals(t.path, i) && (a += t.position),
                (i = P.transform(i, t, n)));
              break;
            case `remove_text`:
              P.equals(t.path, i) &&
                t.offset <= a &&
                (a -= Math.min(a - t.offset, t.text.length));
              break;
            case `remove_node`:
              if (P.equals(t.path, i) || P.isAncestor(t.path, i)) return null;
              i = P.transform(i, t, n);
              break;
            case `split_node`:
              if (P.equals(t.path, i)) {
                if (t.position === a && r == null) return null;
                (t.position < a || (t.position === a && r === `forward`)) &&
                  ((a -= t.position),
                  (i = P.transform(
                    i,
                    t,
                    ne(ne({}, n), {}, { affinity: `forward` }),
                  )));
              } else i = P.transform(i, t, n);
              break;
            default:
              return e;
          }
          return { path: i, offset: a };
        },
      }),
      (Ft = void 0),
      (H = {
        setScrubber(e) {
          Ft = e;
        },
        stringify(e) {
          return JSON.stringify(e, Ft);
        },
      }),
      (It = [`text`]),
      (Lt = [`anchor`, `focus`, `merge`]),
      (Rt = (e) => {
        let { text: t } = e;
        return w(e, It);
      }),
      (U = {
        equals(e, t, n = {}) {
          let { loose: r = !1, ignore: i = [] } = n;
          if (i.length === 0) return r ? $e(Rt(e), Rt(t)) : $e(e, t);
          let a = (e) =>
            Object.fromEntries(
              Object.entries(e).filter(
                ([e]) => !(r && e === `text`) && !i.includes(e),
              ),
            );
          return $e(a(e), a(t));
        },
        isText(e) {
          return Qe(e) && typeof e.text == `string`;
        },
        isTextList(e) {
          return Array.isArray(e) && e.every((e) => U.isText(e));
        },
        isTextProps(e) {
          return e.text !== void 0;
        },
        matches(e, t) {
          for (let n in t)
            if (n !== `text` && (!e.hasOwnProperty(n) || e[n] !== t[n]))
              return !1;
          return !0;
        },
        decorations(e, t) {
          let n = [{ leaf: ie({}, e) }];
          for (let e of t) {
            let { anchor: t, focus: r, merge: i } = e,
              a = w(e, Lt),
              [o, s] = F.edges(e),
              c = [],
              l = 0,
              u = o.offset,
              d = s.offset,
              f = i ?? Object.assign;
            for (let { leaf: e } of n) {
              let { length: t } = e.text,
                n = l;
              if (((l += t), u <= n && l <= d)) {
                (f(e, a), c.push({ leaf: e }));
                continue;
              }
              if (
                (u !== d && (u === l || d === n)) ||
                u > l ||
                d < n ||
                (d === n && n !== 0)
              ) {
                c.push({ leaf: e });
                continue;
              }
              let r = e,
                i,
                o;
              if (d < l) {
                let e = d - n;
                ((o = { leaf: ie(ie({}, r), {}, { text: r.text.slice(e) }) }),
                  (r = ie(ie({}, r), {}, { text: r.text.slice(0, e) })));
              }
              if (u > n) {
                let e = u - n;
                ((i = {
                  leaf: ie(ie({}, r), {}, { text: r.text.slice(0, e) }),
                }),
                  (r = ie(ie({}, r), {}, { text: r.text.slice(e) })));
              }
              (f(r, a), i && c.push(i), c.push({ leaf: r }), o && c.push(o));
            }
            n = c;
          }
          if (n.length > 1) {
            let e = 0;
            for (let [t, r] of n.entries()) {
              let i = e,
                a = i + r.leaf.text.length,
                o = { start: i, end: a };
              (t === 0 && (o.isFirst = !0),
                t === n.length - 1 && (o.isLast = !0),
                (r.position = o),
                (e = a));
            }
          }
          return n;
        },
      }),
      (zt = (e, t, ...n) => Bt(e, t, 0, ...n)),
      (Bt = (e, t, n, ...r) => {
        let i = e.slice();
        return (i.splice(t, n, ...r), i);
      }),
      (Vt = (e, t, n) => {
        let r = e.slice();
        return ((r[t] = n), r);
      }),
      (Ht = Bt),
      (Ut = (e, t, n) => {
        if (t.length === 0) throw Error(`Cannot modify the editor`);
        let r = L.get(e, t),
          i = t.slice(),
          a = n(r);
        for (; i.length > 1;) {
          let t = i.pop(),
            n = L.get(e, i);
          a = M(M({}, n), {}, { children: Vt(n.children, t, a) });
        }
        let o = i[0];
        e.children = Vt(e.children, o, a);
      }),
      (Wt = (e, t, n) => {
        t.length === 0
          ? (e.children = n(e.children))
          : Ut(e, t, (e) => {
              if (L.isText(e))
                throw Error(
                  `Cannot get the element at path [${t}] because it refers to a leaf node: ${H.stringify(e)}`,
                );
              return M(M({}, e), {}, { children: n(e.children) });
            });
      }),
      (Gt = (e, t, n) =>
        Ut(e, t, (e) => {
          if (!L.isText(e))
            throw Error(
              `Cannot get the leaf node at path [${t}] because it refers to a non-leaf node: ${H.stringify(e)}`,
            );
          return n(e);
        })),
      (Kt = [
        `children`,
        `text`,
        ...Object.getOwnPropertyNames(Object.prototype),
      ]),
      (qt = Object.getOwnPropertyNames(Object.prototype)),
      (Jt = {
        transform(e, t) {
          let n = !1;
          switch (t.type) {
            case `insert_node`: {
              let { path: r, node: i } = t;
              (Wt(e, P.parent(r), (e) => {
                let t = r[r.length - 1];
                if (t > e.length)
                  throw Error(
                    `Cannot apply an "insert_node" operation at path [${r}] because the destination is past the end of the node.`,
                  );
                return zt(e, t, i);
              }),
                (n = !0));
              break;
            }
            case `insert_text`: {
              let { path: r, offset: i, text: a } = t;
              if (a.length === 0) break;
              (Gt(e, r, (e) => {
                let t = e.text.slice(0, i),
                  n = e.text.slice(i);
                return N(N({}, e), {}, { text: t + a + n });
              }),
                (n = !0));
              break;
            }
            case `merge_node`: {
              let { path: r } = t,
                i = r[r.length - 1],
                a = P.previous(r),
                o = a[a.length - 1];
              if (r.length === 0)
                throw Error(
                  `Cannot apply a "merge_node" operation at path [${r}] because the root node cannot be merged.`,
                );
              if (typeof i != `number` || typeof o != `number`)
                throw Error(`Index must be number`);
              (Wt(e, P.parent(r), (e) => {
                let t = e[i],
                  n = e[o],
                  a;
                if (L.isText(t) && L.isText(n))
                  a = N(N({}, n), {}, { text: n.text + t.text });
                else if (L.isElement(t) && L.isElement(n))
                  a = N(
                    N({}, n),
                    {},
                    { children: n.children.concat(t.children) },
                  );
                else
                  throw Error(
                    `Cannot apply a "merge_node" operation at path [${r}] to nodes of different interfaces: ${H.stringify(t)} ${H.stringify(n)}`,
                  );
                return Bt(e, o, 2, a);
              }),
                (n = !0));
              break;
            }
            case `move_node`: {
              let { path: r, newPath: i } = t,
                a = r[r.length - 1];
              if (P.isAncestor(r, i))
                throw Error(
                  `Cannot move a path [${r}] to new path [${i}] because the destination is inside itself.`,
                );
              let o = L.get(e, r);
              Wt(e, P.parent(r), (e) => Ht(e, a, 1));
              let s = P.transform(r, t),
                c = s[s.length - 1];
              (Wt(e, P.parent(s), (e) => zt(e, c, o)), (n = !0));
              break;
            }
            case `remove_node`: {
              let { path: n } = t,
                r = n[n.length - 1];
              if ((Wt(e, P.parent(n), (e) => Ht(e, r, 1)), e.selection)) {
                let r = N({}, e.selection);
                for (let [i, a] of F.points(r)) {
                  let o = V.transform(i, t);
                  if (r != null && o != null) r[a] = o;
                  else {
                    let t, i;
                    for (let [r, a] of L.texts(e))
                      if (P.compare(a, n) === -1) t = [r, a];
                      else {
                        i = [r, a];
                        break;
                      }
                    let o = !1;
                    (t &&
                      i &&
                      (o = P.isSibling(t[1], n)
                        ? !1
                        : P.equals(i[1], n)
                          ? !0
                          : P.common(t[1], n).length <
                            P.common(i[1], n).length),
                      t && !o
                        ? (r[a] = { path: t[1], offset: t[0].text.length })
                        : i
                          ? (r[a] = { path: i[1], offset: 0 })
                          : (r = null));
                  }
                }
                (r && F.equals(r, e.selection)) || (e.selection = r);
              }
              break;
            }
            case `remove_text`: {
              let { path: r, offset: i, text: a } = t;
              if (a.length === 0) break;
              (Gt(e, r, (e) => {
                let t = e.text.slice(0, i),
                  n = e.text.slice(i + a.length);
                return N(N({}, e), {}, { text: t + n });
              }),
                (n = !0));
              break;
            }
            case `set_node`: {
              let { path: n, properties: r, newProperties: i } = t;
              if (n.length === 0)
                throw Error(`Cannot set properties on the root node!`);
              Ut(e, n, (e) => {
                let t = N({}, e);
                for (let e in i) {
                  if (Kt.includes(e))
                    throw Error(`Cannot set the "${e}" property of nodes!`);
                  let n = i[e];
                  if (e === `then` && typeof n == `function`)
                    throw Error(
                      `Cannot set the "then" property of a node to a function`,
                    );
                  n == null ? delete t[e] : (t[e] = n);
                }
                for (let e in r) Object.hasOwn(i, e) || delete t[e];
                return t;
              });
              break;
            }
            case `set_selection`: {
              let { newProperties: n } = t;
              if (n == null) {
                e.selection = null;
                break;
              }
              if (e.selection == null) {
                if (!(n.anchor && n.focus))
                  throw Error(
                    `Cannot apply an incomplete "set_selection" operation properties ${H.stringify(n)} when there is no current selection.`,
                  );
                e.selection = N({}, n);
                break;
              }
              let r = N({}, e.selection);
              for (let e in n) {
                if (qt.includes(e))
                  throw Error(
                    `Cannot set the "${e}" property of the selection!`,
                  );
                let t = n[e];
                if (e === `then` && typeof t == `function`)
                  throw Error(
                    `Cannot set the "then" property of the selection to a function`,
                  );
                if (t == null) {
                  if (e === `anchor` || e === `focus`)
                    throw Error(`Cannot remove the "${e}" selection property`);
                  delete r[e];
                } else r[e] = t;
              }
              e.selection = r;
              break;
            }
            case `split_node`: {
              let { path: r, position: i, properties: a } = t,
                o = r[r.length - 1];
              if (r.length === 0)
                throw Error(
                  `Cannot apply a "split_node" operation at path [${r}] because the root node cannot be split.`,
                );
              if (typeof o != `number`) throw Error(`Index must be number`);
              (Wt(e, P.parent(r), (e) => {
                let t = e[o],
                  n,
                  r;
                if (L.isText(t)) {
                  let e = t.text.slice(0, i),
                    a = t.text.slice(i);
                  ((n = N(N({}, t), {}, { text: e })), (r = { text: a }));
                } else {
                  let e = t.children.slice(0, i),
                    a = t.children.slice(i);
                  ((n = N(N({}, t), {}, { children: e })),
                    (r = { children: a }));
                }
                for (let e in a) {
                  if (Kt.includes(e))
                    throw Error(`Cannot set the "${e}" property of nodes!`);
                  let t = a[e];
                  if (e === `then` && typeof t == `function`)
                    throw Error(
                      `Cannot set the "then" property of a node to a function`,
                    );
                  t != null && (r[e] = t);
                }
                return Bt(e, o, 1, n, r);
              }),
                (n = !0));
              break;
            }
          }
          if (n && e.selection) {
            let n = N({}, e.selection),
              r =
                z.isRemoteChange(e) && F.isExpanded(n)
                  ? F.transform(n, t, { affinity: `inward` })
                  : null;
            for (let [e, i] of F.points(n)) n[i] = r ? r[i] : V.transform(e, t);
            F.equals(n, e.selection) || (e.selection = n);
          }
        },
      }),
      (Yt = {
        setChildren(e, t) {
          e.setChildren(t);
        },
        insertNodes(e, t, n) {
          e.insertNodes(t, n);
        },
        liftNodes(e, t) {
          e.liftNodes(t);
        },
        mergeNodes(e, t) {
          e.mergeNodes(t);
        },
        moveNodes(e, t) {
          e.moveNodes(t);
        },
        removeNodes(e, t) {
          e.removeNodes(t);
        },
        setNodes(e, t, n) {
          e.setNodes(t, n);
        },
        splitNodes(e, t) {
          e.splitNodes(t);
        },
        unsetNodes(e, t, n) {
          e.unsetNodes(t, n);
        },
        unwrapNodes(e, t) {
          e.unwrapNodes(t);
        },
        wrapNodes(e, t, n) {
          e.wrapNodes(t, n);
        },
      }),
      (Xt = {
        collapse(e, t) {
          e.collapse(t);
        },
        deselect(e) {
          e.deselect();
        },
        move(e, t) {
          e.move(t);
        },
        select(e, t) {
          e.select(t);
        },
        setPoint(e, t, n) {
          e.setPoint(t, n);
        },
        setSelection(e, t) {
          e.setSelection(t);
        },
      }),
      (Zt = {
        delete(e, t) {
          e.delete(t);
        },
        insertFragment(e, t, n) {
          e.insertFragment(t, n);
        },
        insertText(e, t, n = {}) {
          z.withoutNormalizing(e, () => {
            let { voids: r = !1, select: i = !1 } = n,
              { at: a = et(e) } = n;
            if ((B.isPath(a) && (a = z.range(e, a)), B.isRange(a))) {
              if (F.isCollapsed(a)) a = a.anchor;
              else {
                let t = F.end(a);
                if (!r && z.void(e, { at: t })) return;
                let i = F.start(a),
                  o = z.pointRef(e, i),
                  s = z.pointRef(e, t);
                W.delete(e, { at: a, voids: r });
                let c = o.unref(),
                  l = s.unref();
                ((a = c || l),
                  n.select !== !1 &&
                    W.setSelection(e, { anchor: a, focus: a }));
              }
            }
            if ((!r && z.void(e, { at: a })) || z.elementReadOnly(e, { at: a }))
              return;
            let o = i ? z.pointRef(e, a) : void 0,
              { path: s, offset: c } = a;
            t.length > 0 &&
              e.apply({ type: `insert_text`, path: s, offset: c, text: t });
            let l = o?.unref();
            l && W.select(e, l);
          });
        },
      }),
      (W = ce(ce(ce(ce({}, Jt), Yt), Xt), Zt)),
      (Qt = new WeakMap()),
      ($t = (e) => Qt.get(e) || !1),
      (en = (e, t, n) => {
        let r = Qt.get(e) || !1;
        Qt.set(e, !0);
        try {
          (t(), n());
        } finally {
          Qt.set(e, r);
        }
      }),
      (tn = 8),
      (nn = (e, t) => {
        for (let n of z.pathRefs(e)) Ie.transform(n, t);
        for (let n of z.pointRefs(e)) Le.transform(n, t);
        for (let n of z.rangeRefs(e)) Re.transform(n, t);
        if (!$t(e)) {
          let n = P.operationCanTransformPath(t)
            ? (e) => P.transform(e, t)
            : void 0;
          le(e, e.getDirtyPaths(t), n, t.type !== `merge_node`);
        }
        (W.transform(e, t),
          e.operations.push(t),
          z.normalize(e, { operation: t }),
          t.type === `set_selection` && (e.marks = null),
          Ve.get(e) ||
            (Ve.set(e, !0),
            Promise.resolve().then(() => {
              (Ve.set(e, !1),
                e.onChange({ operation: t }),
                (e.operations = []));
            })));
      }),
      (rn = (e, t) => {
        switch (t.type) {
          case `insert_text`:
          case `remove_text`:
          case `set_node`: {
            let { path: e } = t;
            return P.levels(e);
          }
          case `insert_node`: {
            let { node: e, path: n } = t,
              r = P.levels(n),
              i = L.isText(e)
                ? []
                : Array.from(L.nodes(e), ([, e]) => n.concat(e));
            return [...r, ...i];
          }
          case `merge_node`: {
            let { path: e } = t,
              n = P.ancestors(e),
              r = P.previous(e);
            return [...n, r];
          }
          case `move_node`: {
            let { path: e, newPath: n } = t;
            if (P.equals(e, n)) return [];
            let r = [],
              i = [];
            for (let n of P.ancestors(e)) {
              let e = P.transform(n, t);
              r.push(e);
            }
            for (let e of P.ancestors(n)) {
              let n = P.transform(e, t);
              i.push(n);
            }
            let a = i[i.length - 1],
              o = n[n.length - 1],
              s = a.concat(o);
            return [...r, ...i, s];
          }
          case `remove_node`: {
            let { path: e } = t;
            return [...P.ancestors(e)];
          }
          case `split_node`: {
            let { path: e } = t,
              n = P.levels(e),
              r = P.next(e);
            return [...n, r];
          }
          default:
            return [];
        }
      }),
      (an = (e) => {
        let { selection: t } = e;
        return t ? L.fragment(e, t) : [];
      }),
      (on = (e, t) => L.extractProps(t)),
      (sn = (e, t, n) => {
        let [r, i] = t;
        if (L.isText(r)) return;
        `children` in r || (r.children = []);
        let a = r;
        if (
          (a !== e &&
            a.children.length === 0 &&
            (W.insertNodes(e, { text: `` }, { at: i.concat(0), voids: !0 }),
            (a = L.get(e, i))),
          a !== e &&
            (e.isInline(a) ||
              L.isText(a.children[0]) ||
              e.isInline(a.children[0])))
        )
          for (let t = 0; t < a.children.length; t++) {
            let n = a.children[t],
              r = a.children[t - 1];
            L.isText(n)
              ? r != null &&
                L.isText(r) &&
                (n.text === ``
                  ? (W.removeNodes(e, { at: i.concat(t), voids: !0 }),
                    (a = L.get(e, i)),
                    t--)
                  : r.text === ``
                    ? (W.removeNodes(e, { at: i.concat(t - 1), voids: !0 }),
                      (a = L.get(e, i)),
                      t--)
                    : U.equals(n, r, { loose: !0 }) &&
                      (W.mergeNodes(e, { at: i.concat(t), voids: !0 }),
                      (a = L.get(e, i)),
                      t--))
              : e.isInline(n)
                ? ((r != null && L.isText(r)) ||
                    (W.insertNodes(
                      e,
                      { text: `` },
                      { at: i.concat(t), voids: !0 },
                    ),
                    (a = L.get(e, i)),
                    t++),
                  t === a.children.length - 1 &&
                    (W.insertNodes(
                      e,
                      { text: `` },
                      { at: i.concat(t + 1), voids: !0 },
                    ),
                    (a = L.get(e, i)),
                    t++))
                : (W.unwrapNodes(e, { at: i.concat(t), voids: !0 }),
                  (a = L.get(e, i)),
                  t--);
          }
        else
          for (let t = 0; t < a.children.length; t++) {
            let r = a.children[t];
            (L.isText(r) || e.isInline(r)) &&
              (n != null && n.fallbackElement
                ? W.wrapNodes(e, n.fallbackElement(), {
                    at: i.concat(t),
                    voids: !0,
                  })
                : W.removeNodes(e, { at: i.concat(t), voids: !0 }),
              (a = L.get(e, i)),
              t--);
          }
      }),
      (cn = (
        e,
        { iteration: t, initialDirtyPathsLength: n, dirtyPaths: r },
      ) => {
        let i = n * 42;
        if (t > i)
          throw Error(
            `Could not completely normalize the editor after ${i} iterations! This is usually due to incorrect normalization logic that leaves a node in an invalid state. Next dirty path: [${r[r.length - 1]}]. Check the normalizeNode logic for this node and its ancestors.`,
          );
        return !0;
      }),
      (ln = (e, t = {}) => {
        let {
          voids: n = !1,
          mode: r = `lowest`,
          at: i = e.selection,
          match: a,
        } = t;
        if (!i) return;
        let o = z.path(e, i);
        if (!B.isRange(i) || P.equals(i.focus.path, i.anchor.path)) {
          if (o.length === 0) return;
          o = P.parent(o);
        }
        let s = r === `lowest`,
          [c] = z.levels(e, { at: o, voids: n, match: a, reverse: s });
        return c;
      }),
      (un = (e, t, n) => {
        let { selection: r } = e;
        if (r) {
          let i = (t, n) => {
              if (!L.isText(t)) return !1;
              let [r, i] = z.parent(e, n);
              return !e.isVoid(r) || e.markableVoid(r);
            },
            a = F.isExpanded(r),
            o = !1;
          if (!a) {
            let [t, n] = z.node(e, r);
            if (t && i(t, n)) {
              let [t] = z.parent(e, n);
              o = t && e.markableVoid(t);
            }
          }
          a || o
            ? W.setNodes(e, { [t]: n }, { match: i, split: !0, voids: !0 })
            : ((e.marks = de(de({}, z.marks(e) || {}), {}, { [t]: n })),
              Ve.get(e) || e.onChange());
        }
      }),
      (dn = (e, t, n = {}) => {
        let r = { anchor: z.point(e, t, { edge: `end` }), focus: z.end(e, []) },
          { distance: i = 1 } = n,
          a = 0,
          o;
        for (let t of z.positions(e, pe(pe({}, n), {}, { at: r }))) {
          if (a > i) break;
          (a !== 0 && (o = t), a++);
        }
        return o;
      }),
      (fn = (e, t, n = {}) => {
        let r = {
            anchor: z.start(e, []),
            focus: z.point(e, t, { edge: `start` }),
          },
          { distance: i = 1 } = n,
          a = 0,
          o;
        for (let t of z.positions(
          e,
          he(he({}, n), {}, { at: r, reverse: !0 }),
        )) {
          if (a > i) break;
          (a !== 0 && (o = t), a++);
        }
        return o;
      }),
      (pn = (e, t) => {
        let { selection: n } = e;
        n && F.isCollapsed(n) && W.delete(e, { unit: t, reverse: !0 });
      }),
      (mn = (e, t) => {
        let { selection: n } = e;
        n && F.isCollapsed(n) && W.delete(e, { unit: t });
      }),
      (hn = (e, { direction: t = `forward` } = {}) => {
        let { selection: n } = e;
        if (n && F.isExpanded(n)) {
          let [r, i] = F.edges(n),
            a = (t) =>
              z.above(e, {
                at: t,
                match: (t) => L.isElement(t) && z.isBlock(e, t),
              })?.[1],
            o = a(r),
            s = a(i);
          if (
            !z.above(e, {
              at: r,
              match: (t) => L.isElement(t) && e.isIsolated(t),
            }) &&
            o &&
            s &&
            o.length === 1 &&
            P.isSibling(o, s) &&
            P.isBefore(o, s) &&
            !z.isVoid(e, L.get(e, s)) &&
            z.isStart(e, r, o) &&
            z.isStart(e, i, s)
          ) {
            let t = z.pathRef(e, s);
            z.withoutNormalizing(e, () => {
              for (let t = s[s.length - 1] - 1; t >= o[o.length - 1]; t--)
                W.removeNodes(e, { at: [...P.parent(o), t] });
            });
            let n = t.unref();
            n && W.select(e, z.start(e, n));
            return;
          }
          W.delete(e, { reverse: t === `backward` });
        }
      }),
      (gn = (e, t) => [z.start(e, t), z.end(e, t)]),
      (_n = (e, t = {}) =>
        z.above(
          e,
          _e(
            _e({}, t),
            {},
            { match: (t) => L.isElement(t) && z.isElementReadOnly(e, t) },
          ),
        )),
      (vn = (e, t) => z.point(e, t, { edge: `end` })),
      (yn = (e, t) => {
        let n = z.path(e, t, { edge: `start` });
        return z.node(e, n);
      }),
      (bn = (e, t) => {
        let n = z.range(e, t);
        return L.fragment(e, n);
      }),
      (xn = (e, t = {}) =>
        z.above(
          e,
          ye(ye({}, t), {}, { match: (t) => L.isElement(t) && z.isVoid(e, t) }),
        )),
      (Sn = (e, t) =>
        t.children.some((t) => L.isElement(t) && z.isBlock(e, t))),
      (Cn = (e, t) => t.children.some((t) => L.isText(t) || z.isInline(e, t))),
      (wn = (e, t) => L.has(e, t)),
      (Tn = (e, t) => {
        let { anchor: n, focus: r } = t;
        return z.hasPath(e, n.path) && z.hasPath(e, r.path);
      }),
      (En = (e, t) => t.children.every((e) => L.isText(e))),
      (Dn = (e) => {
        W.splitNodes(e, { always: !0 });
      }),
      (On = (e, t, n) => {
        W.insertNodes(e, t, n);
      }),
      (kn = (e) => {
        W.splitNodes(e, { always: !0 });
      }),
      (An = (e, t, n = {}) => {
        let { selection: r, marks: i } = e;
        if (n.at != null) W.insertText(e, t, n);
        else if (r) {
          if (F.isCollapsed(r)) {
            let t = z.insertionPoint(e, r.anchor);
            V.equals(t, r.anchor) || W.select(e, t);
          }
          if (i) {
            let r = xe({ text: t }, i);
            W.insertNodes(e, r, { voids: n.voids });
          } else W.insertText(e, t, n);
          e.marks = null;
        }
      }),
      (jn = (e, t) => {
        let n = z.above(e, {
            at: t,
            match: (n, r) =>
              I.isElement(n) && e.isInline(n) && z.isEdge(e, t, r),
            mode: `highest`,
            voids: !0,
          }),
          r = t;
        if (n) {
          let [, i] = n;
          if (z.isStart(e, t, i) && P.hasPrevious(i)) {
            let t = P.previous(i);
            if (!U.isText(L.getIf(e, t))) return null;
            r = z.end(e, t);
          } else if (z.isEnd(e, t, i)) {
            let t = P.next(i);
            if (!U.isText(L.getIf(e, t))) return null;
            r = z.start(e, t);
          } else return null;
        }
        let i = L.parent(e, r.path),
          a = r.path[r.path.length - 1],
          o = (t) =>
            I.isElement(t) &&
            e.isInline(t) &&
            !e.isVoid(t) &&
            L.string(t) === ``;
        for (
          ;
          r.offset === 0 &&
          a > 1 &&
          o(i.children[a - 1]) &&
          U.isText(i.children[a - 2]);
        )
          ((a -= 2), (r = z.end(e, P.parent(r.path).concat(a))));
        let s = [],
          c = i.children[a - 1];
        r.offset === 0 &&
          I.isElement(c) &&
          e.isInline(c) &&
          s.push([c, P.previous(r.path), `end`]);
        let [l] = z.leaf(e, r);
        if (r.offset === l.text.length)
          for (; a + 1 < i.children.length;) {
            let t = i.children[a + 1];
            if (!I.isElement(t) || !e.isInline(t)) break;
            s.push([t, P.parent(r.path).concat(a + 1), `start`]);
            let n = i.children[a + 2];
            if (!o(t) || !U.isText(n) || ((a += 2), (l = n), l.text.length))
              break;
          }
        for (let [t, n, i] of s) {
          let a = e.inlineEdgeAffinity(t, i);
          if (
            a !== null &&
            (a !== `inside` ||
              (!e.isVoid(t) && !e.isElementReadOnly(t) && e.isSelectable(t)))
          )
            return {
              point:
                a === `outside`
                  ? r
                  : i === `start`
                    ? z.start(e, n)
                    : z.end(e, n),
              affinity: a,
            };
        }
        return null;
      }),
      (Mn = (e, t) => {
        if (!U.isText(L.getIf(e, t.path)))
          return { point: t, affinity: !1, inlineAffinity: null };
        let n = jn(e, t),
          r = n?.point ?? t,
          i = n !== null,
          [a] = z.leaf(e, r),
          o = L.parent(e, r.path).children,
          s = r.path[r.path.length - 1],
          c = o[s - 1],
          l = o[s + 1],
          u;
        if (
          (r.offset === 0 && U.isText(c)
            ? (u = [c, a, P.previous(r.path), r.path])
            : r.offset === a.text.length &&
              U.isText(l) &&
              (u = [a, l, r.path, P.next(r.path)]),
          u)
        ) {
          let [t, n, a, o] = u,
            s = e.leafEdgeAffinity(t, n);
          s !== null &&
            ((i = !0),
            (r =
              s === `backward`
                ? { path: a, offset: t.text.length }
                : { path: o, offset: 0 }));
        }
        return { point: r, affinity: i, inlineAffinity: n?.affinity ?? null };
      }),
      (Nn = (e, t) => Mn(e, t).point),
      (Pn = (e, t) => !e.isInline(t)),
      (Fn = (e, t, n) => z.isStart(e, t, n) || z.isEnd(e, t, n)),
      (In = (e, t) => {
        let { children: n } = t,
          [r] = n;
        return (
          n.length === 0 ||
          (n.length === 1 && L.isText(r) && r.text === `` && !e.isVoid(t))
        );
      }),
      (Ln = (e, t, n) => {
        let r = z.end(e, n);
        return V.equals(t, r);
      }),
      (Rn = (e) => {
        let t = He.get(e);
        return t === void 0 || t;
      }),
      (zn = (e, t, n) => {
        if (t.offset !== 0) return !1;
        let r = z.start(e, n);
        return V.equals(t, r);
      }),
      (Bn = (e, t) => {
        let n = z.path(e, t, { edge: `end` });
        return z.node(e, n);
      }),
      (Vn = (e, t, n = {}) => {
        let r = z.path(e, t, n);
        return [L.leaf(e, r), r];
      }),
      (Hn = [`text`]),
      (Un = [`text`]),
      (Wn = [`text`]),
      (Gn = (e, t = {}) => {
        let { marks: n, selection: r } = e;
        if (!r) return null;
        let { anchor: i, focus: a } = r;
        if (n) return n;
        if (F.isExpanded(r)) {
          if ((F.isBackward(r) && ([a, i] = [i, a]), z.isEnd(e, i, i.path))) {
            let t = z.after(e, i);
            t && (i = t);
          }
          let [t] = z.nodes(e, {
            match: L.isText,
            at: { anchor: i, focus: a },
          });
          if (t) {
            let [e] = t,
              { text: n } = e;
            return w(e, Hn);
          }
          return {};
        }
        let o = Mn(e, i);
        if (o.affinity) {
          let [t] = z.leaf(e, o.point),
            { text: n } = t;
          return w(t, Un);
        }
        let { path: s } = i,
          [c] = z.leaf(e, s);
        if (i.offset === 0) {
          let t = z.previous(e, { at: s, match: L.isText });
          if (
            !z.above(e, {
              match: (t) =>
                L.isElement(t) && z.isVoid(e, t) && e.markableVoid(t),
            })
          ) {
            let n = z.above(e, {
              match: (t) => L.isElement(t) && z.isBlock(e, t),
            });
            if (t && n) {
              let [e, r] = t,
                [, i] = n;
              P.isAncestor(i, r) && (c = e);
            }
          }
        }
        let { text: l } = c;
        return w(c, Wn);
      }),
      (Kn = (e, t = {}) => {
        let { mode: n = `lowest`, voids: r = !1 } = t,
          { match: i, at: a = e.selection } = t;
        if (!a) return;
        let o = z.after(e, a, { voids: r });
        if (!o) return;
        let [, s] = z.last(e, []),
          c = [o.path, s];
        if (B.isPath(a) && a.length === 0)
          throw Error(`Cannot get the next node from the root node!`);
        if (i == null) {
          if (B.isPath(a)) {
            let [t] = z.parent(e, a);
            i = (e) => t.children.includes(e);
          } else i = () => !0;
        }
        let [l] = z.nodes(e, { at: c, match: i, mode: n, voids: r });
        return l;
      }),
      (qn = (e, t, n = {}) => {
        let r = z.path(e, t, n);
        return [L.get(e, r), r];
      }),
      (Jn = (e, t = {}) => {
        let { force: n = !1, operation: r } = t,
          i = (e) => ze.get(e) || [],
          a = (e) => Be.get(e) || new Set(),
          o = (e) => {
            let t = i(e).pop(),
              n = t.join(`,`);
            return (a(e).delete(n), t);
          };
        if (z.isNormalizing(e)) {
          if (n) {
            let t = Array.from(L.nodes(e), ([, e]) => e),
              n = new Set(t.map((e) => e.join(`,`)));
            (ze.set(e, t), Be.set(e, n));
          }
          i(e).length !== 0 &&
            z.withoutNormalizing(e, () => {
              for (let t of i(e))
                if (L.has(e, t)) {
                  let i = z.node(e, t),
                    [a, o] = i;
                  L.isElement(a) &&
                    a.children.length === 0 &&
                    e.normalizeNode(i, { operation: r, force: n });
                }
              let t = i(e),
                a = t.length,
                s = 0;
              for (; t.length !== 0;) {
                if (
                  !e.shouldNormalize({
                    dirtyPaths: t,
                    iteration: s,
                    initialDirtyPathsLength: a,
                    operation: r,
                  })
                )
                  return;
                let c = o(e);
                if (L.has(e, c)) {
                  let t = z.node(e, c);
                  e.normalizeNode(t, { operation: r, force: n });
                }
                (s++, (t = i(e)));
              }
            });
        }
      }),
      (Yn = (e, t, n = {}) => {
        let r = z.path(e, t, n),
          i = P.parent(r);
        return z.node(e, i);
      }),
      (Xn = () => Symbol.dispose ?? Symbol.for(`Symbol.dispose`)),
      (Zn = (e, t, n = {}) => {
        let { affinity: r = `forward` } = n,
          i = {
            current: t,
            affinity: r,
            [Xn()]() {
              i.unref();
            },
            unref() {
              let { current: t } = i;
              return (z.pathRefs(e).delete(i), (i.current = null), t);
            },
          };
        return (z.pathRefs(e).add(i), i);
      }),
      (Qn = (e) => {
        let t = Ue.get(e);
        return (t || ((t = new Set()), Ue.set(e, t)), t);
      }),
      ($n = (e, t, n = {}) => {
        let { depth: r, edge: i } = n;
        if (B.isPath(t)) {
          if (i === `start`) {
            let [, n] = L.first(e, t);
            t = n;
          } else if (i === `end`) {
            let [, n] = L.last(e, t);
            t = n;
          }
        }
        return (
          B.isRange(t) &&
            (t =
              i === `start`
                ? F.start(t)
                : i === `end`
                  ? F.end(t)
                  : P.common(t.anchor.path, t.focus.path)),
          B.isPoint(t) && (t = t.path),
          r != null && (t = t.slice(0, r)),
          t
        );
      }),
      (er = (e, t, n = {}) => {
        let { affinity: r = `forward` } = n,
          i = {
            current: t,
            affinity: r,
            [Xn()]() {
              i.unref();
            },
            unref() {
              let { current: t } = i;
              return (z.pointRefs(e).delete(i), (i.current = null), t);
            },
          };
        return (z.pointRefs(e).add(i), i);
      }),
      (tr = (e) => {
        let t = We.get(e);
        return (t || ((t = new Set()), We.set(e, t)), t);
      }),
      (nr = (e, t, n = {}) => {
        let { edge: r = `start` } = n;
        if (B.isPath(t)) {
          let n;
          if (r === `end`) {
            let [, r] = L.last(e, t);
            n = r;
          } else {
            let [, r] = L.first(e, t);
            n = r;
          }
          let i = L.get(e, n);
          if (!L.isText(i))
            throw Error(
              `Cannot get the ${r} point in the node at path [${t}] because it has no ${r} text node.`,
            );
          return { path: n, offset: r === `end` ? i.text.length : 0 };
        }
        if (B.isRange(t)) {
          let [e, n] = F.edges(t);
          return r === `start` ? e : n;
        }
        return t;
      }),
      (rr = (e, t = {}) => {
        let { mode: n = `lowest`, voids: r = !1 } = t,
          { match: i, at: a = e.selection } = t;
        if (!a) return;
        let o = z.before(e, a, { voids: r });
        if (!o) return;
        let [, s] = z.first(e, []),
          c = [o.path, s];
        if (B.isPath(a) && a.length === 0)
          throw Error(`Cannot get the previous node from the root node!`);
        if (i == null) {
          if (B.isPath(a)) {
            let [t] = z.parent(e, a);
            i = (e) => t.children.includes(e);
          } else i = () => !0;
        }
        let [l] = z.nodes(e, {
          reverse: !0,
          at: c,
          match: i,
          mode: n,
          voids: r,
        });
        return l;
      }),
      (ir = (e, t, n = {}) => {
        let { affinity: r = `forward` } = n,
          i = {
            current: t,
            affinity: r,
            [Xn()]() {
              i.unref();
            },
            unref() {
              let { current: t } = i;
              return (z.rangeRefs(e).delete(i), (i.current = null), t);
            },
          };
        return (z.rangeRefs(e).add(i), i);
      }),
      (ar = (e) => {
        let t = Ge.get(e);
        return (t || ((t = new Set()), Ge.set(e, t)), t);
      }),
      (or = (e, t, n) =>
        B.isRange(t) && !n
          ? t
          : { anchor: z.start(e, t), focus: z.end(e, n || t) }),
      (sr = (e, t) => {
        let { selection: n } = e;
        if (n) {
          let r = (t, n) => {
              if (!L.isText(t)) return !1;
              let [r, i] = z.parent(e, n);
              return !e.isVoid(r) || e.markableVoid(r);
            },
            i = F.isExpanded(n),
            a = !1;
          if (!i) {
            let [t, i] = z.node(e, n);
            if (t && r(t, i)) {
              let [t] = z.parent(e, i);
              a = t && e.markableVoid(t);
            }
          }
          if (i || a) W.unsetNodes(e, t, { match: r, split: !0, voids: !0 });
          else {
            let n = Ee({}, z.marks(e) || {});
            (delete n[t], (e.marks = n), Ve.get(e) || e.onChange());
          }
        }
      }),
      (cr = (e, t) => {
        He.set(e, t);
      }),
      (lr = (e, t) => z.point(e, t, { edge: `start` })),
      (ur = (e, t, n = {}) => {
        let { voids: r = !1 } = n,
          i = z.range(e, t),
          [a, o] = F.edges(i),
          s = ``;
        for (let [t, n] of z.nodes(e, { at: i, match: L.isText, voids: r })) {
          let e = t.text;
          (P.equals(n, o.path) && (e = e.slice(0, o.offset)),
            P.equals(n, a.path) && (e = e.slice(a.offset)),
            (s += e));
        }
        return s;
      }),
      (dr = (e, t, n = {}) => {
        let { voids: r = !1 } = n,
          [i, a] = F.edges(t);
        if (
          i.offset !== 0 ||
          a.offset !== 0 ||
          F.isCollapsed(t) ||
          P.hasPrevious(a.path)
        )
          return t;
        let o = z.above(e, {
            at: a,
            match: (t) => L.isElement(t) && z.isBlock(e, t),
            voids: r,
          }),
          s = o ? o[1] : [],
          c = { anchor: z.start(e, i), focus: a },
          l = !0;
        for (let [t, n] of z.nodes(e, {
          at: c,
          match: L.isText,
          reverse: !0,
          voids: r,
        }))
          if (l) l = !1;
          else if (t.text !== `` || P.isBefore(n, s)) {
            a = { path: n, offset: t.text.length };
            break;
          }
        return { anchor: i, focus: a };
      }),
      (fr = (e, t) => {
        let n = z.isNormalizing(e);
        z.setNormalizing(e, !1);
        try {
          t();
        } finally {
          z.setNormalizing(e, n);
        }
        z.normalize(e);
      }),
      (pr = (e, [t, n], [r, i]) =>
        (L.isElement(t) && z.isEmpty(e, t) && P.isSibling(n, i)) ||
        (L.isText(t) && t.text === `` && n[n.length - 1] !== 0)),
      (mr = (e, t = {}) => {
        let { at: n = e.selection, isWordCharacter: r } = t;
        if (!n) return;
        let i = B.isPoint(n) ? n : n.focus,
          a = z.above(e, {
            at: i,
            match: (t) => I.isElement(t) && z.isBlock(e, t),
          });
        if (!a || z.isVoid(e, a[0])) return;
        let o = ``,
          s = [],
          c = -1;
        for (let [t, n] of z.nodes(e, { at: a[1], match: U.isText, voids: !0 }))
          if (
            z.above(e, {
              at: n,
              match: (t) => I.isElement(t) && z.isVoid(e, t),
              voids: !0,
            })
          ) {
            if (P.equals(n, i.path)) return;
            if (c >= 0) break;
            ((o = ``), (s = []));
          } else
            (P.equals(n, i.path) && (c = o.length + i.offset),
              s.push({
                path: n,
                start: o.length,
                end: o.length + t.text.length,
              }),
              (o += t.text));
        if (c < 0) return;
        let [l, u] = ct(o, c, r);
        if (l === u) return;
        let d = (e, t) => {
          let { path: n, start: r } = t
            ? s.find((t) => e >= t.start && e < t.end)
            : s.find((t) => e > t.start && e <= t.end);
          return { path: n, offset: e - r };
        };
        return { anchor: d(l, !0), focus: d(u, !1) };
      }),
      (hr = (e, t, n) => {
        let r = z.above(e, {
          at: t,
          match: (t) => L.isElement(t) && z.isBlock(e, t),
        });
        if (!r) return;
        let [i, a] = r;
        if (
          !L.isElement(i) ||
          z.isVoid(e, i) ||
          !z.isEmpty(e, i) ||
          (n && !P.hasPrevious(a))
        )
          return;
        let o = n ? P.previous(a) : P.next(a);
        if (!L.has(e, o)) return;
        let s = L.get(e, o);
        if (L.isElement(s) && z.isBlock(e, s) && z.isVoid(e, s)) return [a, o];
      }),
      (gr = (e, t) =>
        L.isElement(t) &&
        z.isInline(e, t) &&
        !z.isVoid(e, t) &&
        z.isEmpty(e, t)),
      (_r = (e, t, n) => {
        let r = P.parent(t.path);
        if (r.length > 0 && gr(e, L.get(e, r))) return r;
        let i = L.get(e, t.path);
        if (
          !(n ? t.offset === 0 : L.isText(i) && t.offset === i.text.length) ||
          (n && !P.hasPrevious(t.path))
        )
          return;
        let a = n ? P.previous(t.path) : P.next(t.path);
        if (L.has(e, a) && gr(e, L.get(e, a))) return a;
      }),
      (vr = (e, t) =>
        z.above(e, {
          at: t,
          match: (t) => L.isElement(t) && z.isIsolated(e, t),
          voids: !0,
        })?.[1]),
      (yr = (e, t, n) => {
        let r = vr(e, t),
          i = vr(e, n);
        return r && i ? P.equals(r, i) : r === i;
      }),
      (br = (e, t, n, r) => {
        if (yr(e, t, n)) return n;
        let i = vr(e, t);
        if (i && !P.isAncestor(i, n.path))
          return r ? z.start(e, i) : z.end(e, i);
      }),
      (xr = (e, t = {}) => {
        z.withoutNormalizing(e, () => {
          let {
              reverse: n = !1,
              unit: r = `character`,
              distance: i = 1,
              voids: a = !1,
            } = t,
            { at: o = e.selection, hanging: s = !1 } = t;
          if (!o) return;
          let c = !1;
          if (
            (B.isRange(o) && F.isCollapsed(o) && ((c = !0), (o = o.anchor)),
            B.isPoint(o))
          ) {
            let c =
              !a && (r === `character` || r === `word`) && i === 1
                ? hr(e, o, n)
                : void 0;
            if (c) {
              let [r, i] = c,
                a = z.pathRef(e, i);
              W.removeNodes(e, { at: r });
              let o = a.unref();
              o && t.at == null && W.select(e, n ? z.end(e, o) : z.start(e, o));
              return;
            }
            let l = z.void(e, { at: o, mode: `highest` }),
              u = r === `character` && i === 1 ? _r(e, o, n) : void 0;
            if (!a && l) {
              let [, e] = l;
              o = e;
            } else if (u) o = u;
            else {
              let t = { unit: r, distance: i },
                a = br(
                  e,
                  o,
                  n
                    ? z.before(e, o, t) || z.start(e, [])
                    : z.after(e, o, t) || z.end(e, []),
                  n,
                );
              if (!a) return;
              ((o = { anchor: o, focus: a }), (s = !0));
            }
          }
          if (B.isPath(o)) {
            let r = t.at == null && n ? z.before(e, o) : void 0,
              i =
                r && P.isAncestor(P.parent(o), r.path)
                  ? z.pointRef(e, r)
                  : void 0;
            if (
              (W.removeNodes(e, { at: o, voids: a }),
              e.children.length === 0 && t.at == null)
            ) {
              (i?.unref(),
                W.insertNodes(
                  e,
                  { children: [{ text: `` }] },
                  { at: [0], select: !0 },
                ));
              return;
            }
            let s = i && i.unref();
            s && W.select(e, s);
            return;
          }
          if (F.isCollapsed(o)) return;
          if (!s) {
            let [, t] = F.edges(o),
              n = z.end(e, []);
            V.equals(t, n) || (o = z.unhangRange(e, o, { voids: a }));
          }
          let [l, u] = F.edges(o),
            d = z.above(e, {
              match: (t) => L.isElement(t) && z.isBlock(e, t),
              at: l,
              voids: a,
            }),
            f = z.above(e, {
              match: (t) => L.isElement(t) && z.isBlock(e, t),
              at: u,
              voids: a,
            }),
            p = d && f && !P.equals(d[1], f[1]),
            m = P.equals(l.path, u.path),
            h = a
              ? null
              : (z.void(e, { at: l, mode: `highest` }) ??
                z.elementReadOnly(e, { at: l, mode: `highest` })),
            g = a
              ? null
              : (z.void(e, { at: u, mode: `highest` }) ??
                z.elementReadOnly(e, { at: u, mode: `highest` }));
          if (h) {
            let t = z.before(e, l);
            t && d && P.isAncestor(d[1], t.path) && (l = t);
          }
          if (g) {
            let t = z.after(e, u);
            t && f && P.isAncestor(f[1], t.path) && (u = t);
          }
          let _ = [],
            v;
          for (let t of z.nodes(e, { at: o, voids: a })) {
            let [n, r] = t;
            (v && P.compare(r, v) === 0) ||
              (((!a &&
                L.isElement(n) &&
                (z.isVoid(e, n) || z.isElementReadOnly(e, n))) ||
                (!P.isCommon(r, l.path) && !P.isCommon(r, u.path))) &&
                (_.push(t), (v = r)));
          }
          let y = Array.from(_, ([, t]) => z.pathRef(e, t)),
            b = z.pointRef(e, l),
            x = z.pointRef(e, u),
            S = ``;
          if (!m && !h) {
            let t = b.current,
              [n] = z.leaf(e, t),
              { path: r } = t,
              { offset: i } = l,
              a = n.text.slice(i);
            a.length > 0 &&
              (e.apply({ type: `remove_text`, path: r, offset: i, text: a }),
              (S = a));
          }
          if (
            (y
              .reverse()
              .map((e) => e.unref())
              .filter((e) => e !== null)
              .forEach((t) => W.removeNodes(e, { at: t, voids: a })),
            !g)
          ) {
            let t = x.current,
              [n] = z.leaf(e, t),
              { path: r } = t,
              i = m ? l.offset : 0,
              a = n.text.slice(i, u.offset);
            a.length > 0 &&
              (e.apply({ type: `remove_text`, path: r, offset: i, text: a }),
              (S = a));
          }
          (!m &&
            p &&
            x.current &&
            b.current &&
            yr(e, b.current, x.current) &&
            W.mergeNodes(e, { at: x.current, hanging: !0, voids: a }),
            c &&
              n &&
              r === `character` &&
              S.length > 1 &&
              S.match(
                /[\u0980-\u09FF\u0E00-\u0E7F\u1000-\u109F\u0900-\u097F\u1780-\u17FF\u0D00-\u0D7F\u0B00-\u0B7F\u0A00-\u0A7F\u0B80-\u0BFF\u0C00-\u0C7F]+/,
              ) &&
              W.insertText(e, S.slice(0, S.length - i)));
          let C = b.unref(),
            w = x.unref(),
            T = n ? C || w : w || C;
          t.at == null && T && W.select(e, T);
        });
      }),
      (Sr = (e, t, n = {}) => {
        z.withoutNormalizing(e, () => {
          let {
              hanging: r = !1,
              voids: i = !1,
              select: a = n.at == null,
              filter: o,
            } = n,
            s;
          t.length &&
            n.at == null &&
            e.selection &&
            F.isCollapsed(e.selection) &&
            ((s = Mn(e, e.selection.anchor)),
            V.equals(s.point, e.selection.anchor) || W.select(e, s.point));
          let { at: c = et(e), batchDirty: l = !0 } = n;
          if (!t.length) return;
          if (B.isRange(c)) {
            if (!r) {
              let [, t] = F.edges(c),
                n = z.end(e, []);
              V.equals(t, n) || (c = z.unhangRange(e, c, { voids: i }));
            }
            if (F.isCollapsed(c)) c = c.anchor;
            else {
              let [t, n] = F.edges(c);
              if (!i && z.void(e, { at: n })) return;
              let r = z.pointRef(e, t),
                a = z.pointRef(e, n);
              W.delete(e, { at: c, voids: i });
              let o = r.unref(),
                s = a.unref();
              c = o ?? s;
            }
          } else B.isPath(c) && (c = z.start(e, c));
          if (!i && z.void(e, { at: c })) return;
          let u = z.above(e, {
            at: c,
            match: (t) => L.isElement(t) && z.isInline(e, t),
            mode: `highest`,
            voids: i,
          });
          if (u && s?.inlineAffinity !== `inside`) {
            let [, t] = u,
              n = L.parent(e, t),
              r = t[t.length - 1];
            if (z.isEnd(e, c, t)) {
              let a = P.next(t);
              (U.isText(n.children[r + 1]) ||
                W.insertNodes(e, { text: `` }, { at: a, voids: i }),
                (c = z.start(e, a)));
            } else
              z.isStart(e, c, t) &&
                (U.isText(n.children[r - 1])
                  ? (c = z.end(e, P.previous(t)))
                  : (W.insertNodes(e, { text: `` }, { at: t, voids: i }),
                    (c = z.start(e, t))));
          }
          let d = z.above(e, {
              match: (t) => L.isElement(t) && z.isBlock(e, t),
              at: c,
              voids: i,
            }),
            [, f] = d,
            p = { blockEntry: d },
            m = (t) => {
              if (!o) return t;
              if (L.isText(t)) return o(t, p) ? t : null;
              if (L.isElement(t)) {
                if (!o(t, p)) return null;
                let n = t.children.map(m).filter((e) => e !== null);
                return n.length === 0 && !e.isVoid(t)
                  ? null
                  : Oe(Oe({}, t), {}, { children: n });
              }
              return t;
            },
            h = o ? t.map(m).filter((e) => e !== null) : t;
          if (!h.length) return;
          t = h;
          let g = z.isStart(e, c, f),
            _ = z.isEnd(e, c, f),
            v = g && _,
            [, y] = L.first({ children: t }, []),
            [, b] = L.last({ children: t }, []),
            x = ([t, n]) =>
              n.length === 0
                ? !1
                : v
                  ? !0
                  : !(
                      (!g &&
                        P.isAncestor(n, y) &&
                        L.isElement(t) &&
                        !e.isVoid(t) &&
                        !e.isInline(t)) ||
                      (!_ &&
                        P.isAncestor(n, b) &&
                        L.isElement(t) &&
                        !e.isVoid(t) &&
                        !e.isInline(t))
                    ),
            S = !0,
            C = [],
            w = [],
            T = [];
          for (let n of L.nodes({ children: t }, { pass: x })) {
            let [t, r] = n;
            (S &&
              L.isElement(t) &&
              !e.isInline(t) &&
              !P.isAncestor(r, y) &&
              (S = !1),
              x(n) &&
                (L.isElement(t) && !e.isInline(t)
                  ? ((S = !1), w.push(t))
                  : S
                    ? C.push(t)
                    : T.push(t)));
          }
          let [E] = z.nodes(e, {
              at: c,
              match: (t) => L.isText(t) || z.isInline(e, t),
              mode: s?.inlineAffinity === `inside` ? `lowest` : `highest`,
              voids: i,
            }),
            [, ee] = E,
            D = z.isStart(e, c, ee),
            O = z.isEnd(e, c, ee),
            k = z.pathRef(e, _ && !T.length ? P.next(f) : f),
            A = z.pathRef(e, O ? P.next(ee) : ee),
            j = w.length > 0 && !g && !_,
            te = T.length > 0 || j;
          W.splitNodes(e, {
            at: c,
            match: (t) =>
              te
                ? L.isElement(t) && z.isBlock(e, t)
                : L.isText(t) || z.isInline(e, t),
            mode: te || s?.inlineAffinity === `inside` ? `lowest` : `highest`,
            always: te && (!g || C.length > 0) && (!_ || T.length > 0),
            voids: i,
          });
          let ne = z.pathRef(e, !D || (D && O) ? P.next(ee) : ee);
          if (
            (W.insertNodes(e, C, {
              at: ne.current,
              match: (t) => L.isText(t) || z.isInline(e, t),
              mode: `highest`,
              voids: i,
              batchDirty: l,
            }),
            v &&
              !C.length &&
              w.length &&
              !T.length &&
              W.removeNodes(e, { at: f, voids: i }),
            W.insertNodes(e, w, {
              at: k.current,
              match: (t) => L.isElement(t) && z.isBlock(e, t),
              mode: `lowest`,
              voids: i,
              batchDirty: l,
            }),
            W.insertNodes(e, T, {
              at: A.current,
              match: (t) => L.isText(t) || z.isInline(e, t),
              mode: `highest`,
              voids: i,
              batchDirty: l,
            }),
            a)
          ) {
            let t;
            if (
              (T.length > 0 && A.current
                ? (t = P.previous(A.current))
                : w.length > 0 && k.current
                  ? (t = P.previous(k.current))
                  : ne.current && (t = P.previous(ne.current)),
              t)
            ) {
              let n = L.get(e, t),
                r =
                  j && !T.length && L.isElement(n) && z.isVoid(e, n)
                    ? z.start(e, P.next(t))
                    : z.end(e, t);
              W.select(e, r);
            }
          }
          (ne.unref(), k.unref(), A.unref());
        });
      }),
      (Cr = (e, t = {}) => {
        let { edge: n = `anchor` } = t,
          { selection: r } = e;
        if (r) {
          if (n === `anchor`) W.select(e, r.anchor);
          else if (n === `focus`) W.select(e, r.focus);
          else if (n === `start`) {
            let [t] = F.edges(r);
            W.select(e, t);
          } else if (n === `end`) {
            let [, t] = F.edges(r);
            W.select(e, t);
          }
        }
      }),
      (wr = (e) => {
        let { selection: t } = e;
        t &&
          e.apply({
            type: `set_selection`,
            properties: t,
            newProperties: null,
          });
      }),
      (Tr = (e, t = {}) => {
        let { selection: n } = e,
          { distance: r = 1, unit: i = `character`, reverse: a = !1 } = t,
          { edge: o = null } = t;
        if (!n) return;
        (o === `start` && (o = F.isBackward(n) ? `focus` : `anchor`),
          o === `end` && (o = F.isBackward(n) ? `anchor` : `focus`));
        let { anchor: s, focus: c } = n,
          l = { distance: r, unit: i },
          u = {};
        if (o == null || o === `anchor`) {
          let t = a ? z.before(e, s, l) : z.after(e, s, l);
          t && (u.anchor = t);
        }
        if (o == null || o === `focus`) {
          let t = a ? z.before(e, c, l) : z.after(e, c, l);
          t && (u.focus = t);
        }
        W.setSelection(e, u);
      }),
      (Er = (e, t) => {
        let { selection: n } = e;
        if (((t = z.range(e, t)), n)) W.setSelection(e, t);
        else {
          if (!B.isRange(t))
            throw Error(
              `When setting the selection and the current selection is \`null\` you must provide at least an \`anchor\` and \`focus\`, but you passed: ${H.stringify(t)}`,
            );
          e.apply({ type: `set_selection`, properties: n, newProperties: t });
        }
      }),
      (Dr = (e, t, n = {}) => {
        let { selection: r } = e,
          { edge: i = `both` } = n;
        if (!r) return;
        (i === `start` && (i = F.isBackward(r) ? `focus` : `anchor`),
          i === `end` && (i = F.isBackward(r) ? `anchor` : `focus`));
        let { anchor: a, focus: o } = r,
          s = i === `anchor` ? a : o;
        W.setSelection(e, {
          [i === `anchor` ? `anchor` : `focus`]: Ae(Ae({}, s), t),
        });
      }),
      (Or = (e, t) => {
        let { selection: n } = e,
          r = {},
          i = {};
        if (n) {
          for (let e in t)
            qt.includes(e) ||
              (je(e, Object.hasOwn(n, e) ? n[e] : void 0, t[e]) &&
                ((r[e] = n[e]), (i[e] = t[e])));
          Object.keys(r).length > 0 &&
            e.apply({ type: `set_selection`, properties: r, newProperties: i });
        }
      }),
      (kr = (e, t, n = {}) => {
        z.withoutNormalizing(e, () => {
          let {
              hanging: r = !1,
              voids: i = !1,
              mode: a = `lowest`,
              batchDirty: o = !0,
            } = n,
            { at: s, match: c, select: l } = n;
          if ((L.isNode(t) && (t = [t]), t.length === 0)) return;
          let [u] = t;
          if (!s) {
            if (
              L.isElement(u) &&
              e.isInline(u) &&
              e.selection &&
              F.isCollapsed(e.selection)
            ) {
              let t = z.insertionPoint(e, e.selection.anchor);
              V.equals(t, e.selection.anchor) || W.select(e, t);
            }
            ((s = et(e)), l !== !1 && (l = !0));
          }
          if (((l ??= !1), B.isRange(s))) {
            if (
              (r || (s = z.unhangRange(e, s, { voids: i })), F.isCollapsed(s))
            )
              s = s.anchor;
            else {
              let [t, n] = F.edges(s),
                r = z.pointRef(e, t),
                a = z.pointRef(e, n),
                o = z.before(e, t, { voids: i }),
                c = o && z.pointRef(e, o);
              W.delete(e, { at: s });
              let l = r.unref(),
                u = a.unref(),
                d = c ? c.unref() : null;
              s = u ?? l ?? d ?? z.start(e, []);
            }
          }
          if (B.isPoint(s)) {
            c ??= L.isText(u)
              ? (e) => L.isText(e)
              : e.isInline(u)
                ? (t) => L.isText(t) || z.isInline(e, t)
                : (t) => L.isElement(t) && z.isBlock(e, t);
            let [t] = z.nodes(e, { at: s.path, match: c, mode: a, voids: i });
            if (t) {
              let [, n] = t,
                r = z.pathRef(e, n),
                o = z.isEnd(e, s, n);
              W.splitNodes(e, { at: s, match: c, mode: a, voids: i });
              let l = r.unref();
              s = o ? P.next(l) : l;
            } else return;
          }
          let d = P.parent(s),
            f = s[s.length - 1];
          if (i || !z.void(e, { at: d })) {
            if (o) {
              let n = [],
                r = P.levels(d);
              en(
                e,
                () => {
                  for (let i of t) {
                    let t = d.concat(f);
                    f++;
                    let a = { type: `insert_node`, path: t, node: i };
                    (e.apply(a),
                      (s = P.next(s)),
                      n.push(a),
                      L.isText(i)
                        ? r.push(t)
                        : r.push(
                            ...Array.from(L.nodes(i), ([, e]) => t.concat(e)),
                          ));
                  }
                },
                () => {
                  le(e, r, (e) => {
                    let t = e;
                    for (let e of n)
                      if (
                        P.operationCanTransformPath(e) &&
                        ((t = P.transform(t, e)), !t)
                      )
                        return null;
                    return t;
                  });
                },
              );
            } else
              for (let n of t) {
                let t = d.concat(f);
                (f++,
                  e.apply({ type: `insert_node`, path: t, node: n }),
                  (s = P.next(s)));
              }
            if (((s = P.previous(s)), l)) {
              let t = z.end(e, s);
              t && W.select(e, t);
            }
          }
        });
      }),
      (Ar = (e, t = {}) => {
        let { height: n = 1 } = t;
        if (!Number.isInteger(n) || n < 0)
          throw Error(`The height of a lift must be a non-negative integer.`);
        n !== 0 &&
          z.withoutNormalizing(e, () => {
            let { at: r = e.selection, mode: i = `lowest`, voids: a = !1 } = t,
              { match: o } = t;
            if (!r) return;
            o ??= B.isPath(r)
              ? tt(e, r)
              : (t) => L.isElement(t) && z.isBlock(e, t);
            let s = z.nodes(e, { at: r, match: o, mode: i, voids: a }),
              c = Array.from(s, ([, t]) => z.pathRef(e, t));
            try {
              for (let r of c) {
                for (let t = 0; t < n; t++) {
                  let n = r.current;
                  if (!n || (t > 0 && n.length < 2)) break;
                  if (n.length < 2)
                    throw Error(
                      `Cannot lift node at a path [${n}] because it has a depth of less than \`2\`.`,
                    );
                  let [i, o] = z.node(e, P.parent(n)),
                    s = n[n.length - 1],
                    { length: c } = i.children;
                  if (c === 1) {
                    let t = P.next(o);
                    (W.moveNodes(e, { at: n, to: t, voids: a }),
                      W.removeNodes(e, { at: o, voids: a }));
                  } else if (s === 0)
                    W.moveNodes(e, { at: n, to: o, voids: a });
                  else if (s === c - 1) {
                    let t = P.next(o);
                    W.moveNodes(e, { at: n, to: t, voids: a });
                  } else {
                    let t = P.next(n),
                      r = P.next(o);
                    (W.splitNodes(e, { at: t, voids: a }),
                      W.moveNodes(e, { at: n, to: r, voids: a }));
                  }
                }
                t.select && r.current && W.select(e, z.end(e, r.current));
              }
            } finally {
              for (let e of c) e.unref();
            }
          });
      }),
      (jr = [`text`]),
      (Mr = [`children`]),
      (Nr = (e, t) =>
        t !== e &&
        (L.isText(t) ||
          z.isVoid(e, t) ||
          (t.children.length === 1 && Nr(e, t.children[0])))),
      (Pr = (e, t = {}) => {
        z.withoutNormalizing(e, () => {
          let { match: n, at: r = e.selection } = t,
            { hanging: i = !1, voids: a = !1, mode: o = `lowest` } = t;
          if (!r) return;
          let s = B.isPath(r),
            c = s ? r : null,
            l = n == null && s;
          if (n == null) {
            if (s) {
              let [t] = z.parent(e, r);
              n = (e) => t.children.includes(e);
            } else n = (t) => L.isElement(t) && z.isBlock(e, t);
          }
          if (
            (!i && B.isRange(r) && (r = z.unhangRange(e, r, { voids: a })),
            B.isRange(r))
          ) {
            if (F.isCollapsed(r)) r = r.anchor;
            else {
              let [, n] = F.edges(r),
                i = z.pointRef(e, n);
              (W.delete(e, { at: r }), (r = i.unref()), t.at ?? W.select(e, r));
            }
          }
          let [u] = z.nodes(e, { at: r, match: n, voids: a, mode: o }),
            d = l && c && P.hasPrevious(c) ? P.previous(c) : null,
            f = d
              ? z.node(e, d)
              : z.previous(e, { at: r, match: n, voids: a, mode: o });
          if (!u || !f) return;
          let [p, m] = u,
            [h, g] = f;
          if (m.length === 0 || g.length === 0) return;
          let _ = P.next(g),
            v = P.common(m, g),
            y = P.isSibling(m, g),
            b = Array.from(z.levels(e, { at: m }), ([e]) => e)
              .slice(v.length)
              .slice(0, -1),
            x = z.above(e, {
              at: m,
              mode: `highest`,
              match: (t) => b.includes(t) && Nr(e, t),
            }),
            S,
            C,
            T;
          if (L.isText(p) && L.isText(h)) {
            let { text: e } = p,
              t = w(p, jr);
            ((C = h.text.length), (S = t));
          } else if (L.isElement(p) && L.isElement(h)) {
            if (
              p.children.length > 0 &&
              h.children.length > 0 &&
              z.hasInlines(e, p) !== z.hasInlines(e, h) &&
              ((T = z.shouldMergeNodesRemovePrevNode(e, f, u)), !T)
            )
              throw Error(
                `Cannot merge the node at path [${m}] with the previous node at path [${g}] because their children are not the same kind: one contains blocks and the other contains text or inline nodes.`,
              );
            let { children: t } = p,
              n = w(p, Mr);
            ((C = h.children.length), (S = n));
          } else
            throw Error(
              `Cannot merge the node at path [${m}] with the previous sibling because it is not the same kind: ${H.stringify(p)} ${H.stringify(h)}`,
            );
          let E = x && z.pathRef(e, x[1]);
          (y || W.moveNodes(e, { at: m, to: _, voids: a }),
            E && W.removeNodes(e, { at: E.current, voids: a }),
            (T ?? z.shouldMergeNodesRemovePrevNode(e, f, u))
              ? W.removeNodes(e, { at: g, voids: a })
              : e.apply({
                  type: `merge_node`,
                  path: _,
                  position: C,
                  properties: S,
                }),
            E && E.unref());
        });
      }),
      (Fr = (e, t) => {
        z.withoutNormalizing(e, () => {
          let {
              to: n,
              at: r = e.selection,
              mode: i = `lowest`,
              select: a = !1,
              voids: o = !1,
            } = t,
            { match: s } = t;
          if (!r) return;
          s ??= B.isPath(r)
            ? tt(e, r)
            : (t) => L.isElement(t) && z.isBlock(e, t);
          let c = z.pathRef(e, n),
            l = z.nodes(e, { at: r, match: s, mode: i, voids: o }),
            u = Array.from(l, ([, t]) => z.pathRef(e, t)),
            d;
          for (let t of u) {
            let n = t.unref(),
              r = c.current;
            (n.length !== 0 &&
              (e.apply({ type: `move_node`, path: n, newPath: r }),
              (d =
                P.transform(n, { type: `move_node`, path: n, newPath: r }) ??
                void 0)),
              c.current &&
                P.isSibling(r, n) &&
                P.isAfter(r, n) &&
                (c.current = P.next(c.current)));
          }
          (c.unref(), a && d && W.select(e, z.end(e, d)));
        });
      }),
      (Ir = (e, t = {}) => {
        z.withoutNormalizing(e, () => {
          let { hanging: n = !1, voids: r = !1, mode: i = `lowest` } = t,
            { at: a = e.selection, match: o } = t;
          if (!a) return;
          ((o ??= B.isPath(a)
            ? tt(e, a)
            : (t) => L.isElement(t) && z.isBlock(e, t)),
            !n && B.isRange(a) && (a = z.unhangRange(e, a, { voids: r })));
          let s = z.nodes(e, { at: a, match: o, mode: i, voids: r }),
            c = Array.from(s, ([, t]) => z.pathRef(e, t));
          for (let t of c) {
            let n = t.unref();
            if (n) {
              let [t] = z.node(e, n);
              e.apply({ type: `remove_node`, path: n, node: t });
            }
          }
        });
      }),
      (Lr = (e, t, n = {}) => {
        z.withoutNormalizing(e, () => {
          let { match: r, at: i = e.selection, compare: a, merge: o } = n,
            {
              hanging: s = !1,
              mode: c = `lowest`,
              replace: l = !1,
              split: u = !1,
              voids: d = !1,
            } = n;
          if (i) {
            if (
              ((r ??= B.isPath(i)
                ? tt(e, i)
                : (t) => L.isElement(t) && z.isBlock(e, t)),
              !s && B.isRange(i) && (i = z.unhangRange(e, i, { voids: d })),
              u && B.isRange(i))
            ) {
              if (F.isCollapsed(i) && z.leaf(e, i.anchor)[0].text.length > 0)
                return;
              let t = z.rangeRef(e, i, { affinity: `inward` }),
                [a, o] = F.edges(i),
                s = c === `lowest` ? `lowest` : `highest`,
                l = z.isEnd(e, o, o.path);
              W.splitNodes(e, {
                at: o,
                match: r,
                mode: s,
                voids: d,
                always: !l,
              });
              let u = z.isStart(e, a, a.path);
              (W.splitNodes(e, {
                at: a,
                match: r,
                mode: s,
                voids: d,
                always: !u,
              }),
                (i = t.unref()),
                n.at ?? W.select(e, i));
            }
            a ||= (e, t) => e !== t;
            for (let [n, s] of z.nodes(e, {
              at: i,
              match: r,
              mode: c,
              voids: d,
            })) {
              let r = {},
                i = {};
              if (s.length === 0) continue;
              let c = !1,
                u = typeof t == `function` ? t(n, s) : t;
              for (let e in u) {
                if (Kt.includes(e)) continue;
                let t = Object.hasOwn(n, e) ? n[e] : void 0,
                  s = u[e];
                a(s, t) &&
                  ((c = !0),
                  Object.hasOwn(n, e) && (r[e] = t),
                  o ? s != null && (i[e] = o(t, s)) : s != null && (i[e] = s));
              }
              if (l)
                for (let e in n)
                  Object.hasOwn(n, e) &&
                    !Object.hasOwn(u, e) &&
                    !Kt.includes(e) &&
                    ((c = !0), (r[e] = n[e]));
              c &&
                e.apply({
                  type: `set_node`,
                  path: s,
                  properties: r,
                  newProperties: i,
                });
            }
          }
        });
      }),
      (Rr = (e, t) => e === t || $e(e, t)),
      (zr = (e, t) => {
        let n = 0,
          r = 0;
        for (; n < e.length && n < t.length && Rr(e[n], t[n]);) n++;
        for (
          ;
          r < e.length - n &&
          r < t.length - n &&
          Rr(e[e.length - 1 - r], t[t.length - 1 - r]);
        )
          r++;
        return { start: n, suffix: r };
      }),
      (Br = (e, t) => {
        if (t === e.children) return;
        let n = { node: e },
          r = (e) => (
            (e.children ||= U.isText(e.node)
              ? []
              : e.node.children.map((t) => ({ node: t, parent: e }))),
            e.children
          ),
          i = (e) => {
            let t = n;
            for (let n of e) t &&= r(t)[n];
            return t;
          },
          a = (e) => {
            let t = [];
            for (; e !== n;) {
              let n = e.parent;
              if (!n) return null;
              (t.push(r(n).indexOf(e)), (e = n));
            }
            return t.reverse();
          },
          o = new Map(),
          s = new Set(),
          c = new Set(),
          l = [],
          u = new Set();
        for (let t of (d = ze.get(e)) ?? []) {
          var d;
          let e = i(t);
          e && u.add(e);
        }
        let f = (t) => {
            let a = e.getDirtyPaths(t),
              o = i(t.path),
              s = t.path.length ? i(P.parent(t.path)) : n,
              c = t.type === `move_node` ? i(P.parent(t.newPath)) : void 0;
            if ((s && r(s), c && r(c), e.apply(t), t.type === `insert_node`))
              r(s).splice(t.path[t.path.length - 1], 0, {
                node: t.node,
                parent: s,
              });
            else if (t.type === `remove_node`)
              (r(s).splice(t.path[t.path.length - 1], 1), (o.parent = void 0));
            else if (t.type === `move_node`) {
              let e = P.transform(t.path, t);
              (r(s).splice(t.path[t.path.length - 1], 1),
                r(c).splice(e[e.length - 1], 0, o),
                (o.parent = c));
            }
            for (let e of a) {
              let t = i(e);
              t && u.add(t);
            }
          },
          p = (e) => {
            c.add(e);
            for (let t of r(e)) p(t);
          },
          m = (e) => {
            for (let [t] of L.nodes(e)) z.isEditor(t) || s.add(t);
          },
          h = (e, t, n) => {
            let { start: i, suffix: a } = zr(t, n),
              o = Math.max(t.length, n.length) - a;
            for (let l = i; l < o; l++) {
              let i = l < t.length - a ? t[l] : void 0,
                o = l < n.length - a ? n[l] : void 0,
                u = i && r(e)[l];
              (u && c.add(u),
                o && s.add(o),
                I.isElement(i) && I.isElement(o)
                  ? h(u, i.children, o.children)
                  : (u && p(u), o && m(o)));
            }
          },
          g = (e) => {
            for (let [t] of L.nodes(e)) z.isEditor(t) || o.delete(t);
          },
          _ = (e) => {
            for (let [t] of L.nodes(e))
              if (!z.isEditor(t) && s.has(t) && o.has(t)) return !0;
            return !1;
          },
          v = (e, t, n) => {
            let r = new Map(Object.entries(L.extractProps(e))),
              i = new Map(Object.entries(L.extractProps(t))),
              a = [...new Set([...r.keys(), ...i.keys()])].filter(
                (e) => !Kt.includes(e) && !$e(r.get(e), i.get(e)),
              );
            a.length &&
              f({
                type: `set_node`,
                path: n,
                properties: Object.fromEntries(a.map((e) => [e, r.get(e)])),
                newProperties: Object.fromEntries(a.map((e) => [e, i.get(e)])),
              });
          },
          y = (t, n) => {
            let r = L.ancestor(e, a(t)).children,
              { start: c, suffix: u } = zr(r, n);
            if (c !== r.length || c !== n.length) {
              (r.length > n.length || o.size > 0) &&
                l.push({ parent: t, length: n.length, suffix: u });
              for (let r = c; r < n.length - u; r++) {
                let c = a(t).concat(r),
                  l = n[r],
                  d = o.get(l),
                  p = d && a(d);
                if (p) {
                  (P.equals(p, c) ||
                    f({ type: `move_node`, path: p, newPath: c }),
                    g(l));
                  continue;
                }
                let m = L.ancestor(e, a(t)).children,
                  h = r < m.length - u ? m[r] : void 0;
                if (h === l) {
                  g(l);
                  continue;
                }
                let b = h && s.has(h) && o.has(h),
                  x =
                    h &&
                    U.isText(h) === U.isText(l) &&
                    Kt.every(
                      (e) =>
                        e === `text` ||
                        e === `children` ||
                        $e(
                          Object.getOwnPropertyDescriptor(h, e)?.value,
                          Object.getOwnPropertyDescriptor(l, e)?.value,
                        ),
                    );
                if (h && !b && x) {
                  if ($e(h, l)) continue;
                  if ((v(h, l, c), U.isText(h) && U.isText(l))) {
                    let e = 0,
                      t = 0;
                    for (
                      ;
                      e < h.text.length &&
                      e < l.text.length &&
                      h.text[e] === l.text[e];
                    )
                      e++;
                    for (
                      ;
                      t < h.text.length - e &&
                      t < l.text.length - e &&
                      h.text[h.text.length - 1 - t] ===
                        l.text[l.text.length - 1 - t];
                    )
                      t++;
                    let n = h.text.slice(e, h.text.length - t),
                      r = l.text.slice(e, l.text.length - t);
                    (n &&
                      f({ type: `remove_text`, path: c, offset: e, text: n }),
                      r &&
                        f({
                          type: `insert_text`,
                          path: c,
                          offset: e,
                          text: r,
                        }));
                  } else I.isElement(l) && y(i(c), l.children);
                } else {
                  (h && !_(h) && f({ type: `remove_node`, path: c, node: h }),
                    (c = a(t).concat(r)));
                  let e = I.isElement(l) && _(l);
                  (f({
                    type: `insert_node`,
                    path: c,
                    node: e ? Ne(Ne({}, l), {}, { children: [] }) : l,
                  }),
                    e && I.isElement(l) && y(i(c), l.children));
                }
              }
            }
          };
        h(n, e.children, t);
        for (let e of c)
          !z.isEditor(e.node) && s.has(e.node) && o.set(e.node, e);
        z.withoutNormalizing(e, () => {
          en(
            e,
            () => {
              y(n, t);
              for (let { parent: t, length: n, suffix: r } of l.reverse()) {
                let i = a(t);
                for (; L.ancestor(e, i).children.length > n;) {
                  let t = i.concat(n - r);
                  f({ type: `remove_node`, path: t, node: L.descendant(e, t) });
                }
              }
            },
            () => {
              let t = new Map(),
                r = (e, n) => {
                  var i;
                  (t.set(e, n),
                    (i = e.children) == null ||
                      i.forEach((e, t) => r(e, n.concat(t))));
                };
              r(n, []);
              let i = [];
              for (let e of u) {
                let n = t.get(e);
                n && i.push(n);
              }
              le(e, i, () => null);
            },
          );
        });
      }),
      (Vr = (e, t) => {
        if (F.isCollapsed(t)) return t.anchor;
        {
          let [, n] = F.edges(t),
            r = z.pointRef(e, n);
          return (W.delete(e, { at: t }), r.unref());
        }
      }),
      (Hr = (e, t = {}) => {
        z.withoutNormalizing(e, () => {
          let {
              mode: n = `lowest`,
              voids: r = !1,
              select: i = t.at == null,
            } = t,
            {
              match: a,
              at: o = e.selection,
              height: s = 0,
              always: c = !1,
            } = t;
          if (!o) return;
          let l = a == null && !B.isPath(o);
          if (
            ((a ??= (t) => L.isElement(t) && z.isBlock(e, t)),
            B.isRange(o) && ((o = Vr(e, o)), !o))
          )
            return;
          if (B.isPath(o)) {
            let t = o,
              n = z.point(e, t),
              [r] = z.parent(e, t);
            ((a = (e) => e === r),
              (s = n.path.length - t.length + 1),
              (o = n),
              (c = !0));
          }
          let u = z.pointRef(e, o, { affinity: `backward` }),
            d;
          try {
            let [t] = z.nodes(e, { at: o, match: a, mode: n, voids: r });
            if (!t) return;
            let f = z.void(e, { at: o, mode: `highest` });
            if (!r && f) {
              let [t, n] = f;
              if (e.isInline(t)) {
                let t = z.after(e, n);
                if (!t) {
                  let i = { text: `` },
                    a = P.next(n);
                  (W.insertNodes(e, i, { at: a, voids: r }),
                    (t = z.point(e, a)));
                }
                ((o = t), (c = !0));
              }
              ((s = o.path.length - n.length + 1), (c = !0));
            }
            d = z.pointRef(e, o);
            let p = o.path.length - s,
              [, m] = t,
              h = o.path.slice(0, p),
              g = s === 0 ? o.offset : o.path[p] + 0;
            for (let [t, n] of z.levels(e, { at: h, reverse: !0, voids: r })) {
              let i = !1;
              if (
                n.length < m.length ||
                n.length === 0 ||
                (!r && L.isElement(t) && z.isVoid(e, t)) ||
                (L.isElement(t) && z.isIsolated(e, t) && (l || !P.equals(n, m)))
              )
                break;
              let a = u.current,
                o = z.isEnd(e, a, n);
              if (c || !u || !z.isEdge(e, a, n)) {
                i = !0;
                let r = e.getSplitProperties(t, n);
                e.apply({
                  type: `split_node`,
                  path: n,
                  position: g,
                  properties: r,
                });
              }
              g = n[n.length - 1] + (i || o ? 1 : 0);
            }
            if (i) {
              let t = d.current || z.end(e, []);
              W.select(e, t);
            }
          } finally {
            var f;
            (u.unref(), (f = d) == null || f.unref());
          }
        });
      }),
      (Ur = (e, t, n = {}) => {
        Array.isArray(t) || (t = [t]);
        let r = {};
        for (let e of t) r[e] = null;
        W.setNodes(e, r, n);
      }),
      (Wr = (e, t = {}) => {
        z.withoutNormalizing(e, () => {
          let {
              mode: n = `lowest`,
              hanging: r = !1,
              split: i = !1,
              voids: a = !1,
            } = t,
            { at: o = e.selection, match: s } = t;
          if (!o) return;
          if (
            (!r && F.isRange(o) && (o = z.unhangRange(e, o, { voids: a })),
            (s ??= B.isPath(o)
              ? tt(e, o)
              : (t) => L.isElement(t) && z.isBlock(e, t)),
            i && F.isRange(o) && F.isExpanded(o))
          ) {
            let r = z.rangeRef(e, o, { affinity: `inward` }),
              [i, c] = F.edges(o),
              l = (t, n) => L.isElement(t) && z.isInline(e, t) && s(t, n),
              u = n === `all` ? `highest` : n,
              d = e.operations.length;
            (W.splitNodes(e, { at: c, match: l, mode: u, voids: a }),
              W.splitNodes(e, { at: i, match: l, mode: u, voids: a }),
              (o = r.unref()),
              t.at == null && e.operations.length > d && W.select(e, o));
          }
          B.isPath(o) && (o = z.range(e, o));
          let c = B.isRange(o) ? z.rangeRef(e, o) : null,
            l = z.nodes(e, { at: o, match: s, mode: n, voids: a }),
            u = Array.from(l, ([, t]) => z.pathRef(e, t)).reverse();
          for (let t of u) {
            let n = t.unref(),
              [r] = z.node(e, n),
              o = z.range(e, n);
            (i && c && (o = F.intersection(c.current, o)),
              W.liftNodes(e, {
                at: o,
                match: (e) => !L.isText(r) && r.children.includes(e),
                voids: a,
              }));
          }
          c && c.unref();
        });
      }),
      (Gr = (e, t, n = {}) => {
        z.withoutNormalizing(e, () => {
          let {
              mode: r = `lowest`,
              hanging: i = !1,
              split: a = !1,
              voids: o = !1,
            } = n,
            { match: s, at: c = e.selection } = n;
          if (!c) return;
          if (
            (!i && F.isRange(c) && (c = z.unhangRange(e, c, { voids: o })),
            (s ??= B.isPath(c)
              ? tt(e, c)
              : e.isInline(t)
                ? (t) => (L.isElement(t) && z.isInline(e, t)) || L.isText(t)
                : (t) => L.isElement(t) && z.isBlock(e, t)),
            a && B.isRange(c))
          ) {
            let [r, i] = F.edges(c),
              a = P.equals(r.path, i.path)
                ? P.parent(r.path)
                : P.common(r.path, i.path),
              l = z.rangeRef(e, c, { affinity: `inward` }),
              u = (t) => {
                let n = z.above(e, {
                  at: t,
                  match: (t) => L.isElement(t) && z.isBlock(e, t),
                });
                return n && z.isEdge(e, t, n[1]);
              },
              d = F.isBackward(c),
              f = F.isCollapsed(c),
              p = (n, r) => {
                let [i] = z.nodes(e, {
                  at: n,
                  match: s,
                  mode: `lowest`,
                  voids: o,
                });
                if (!e.isInline(t) || f || !i || !L.isText(i[0])) {
                  W.splitNodes(e, { at: n, match: s, voids: o, always: !u(n) });
                  return;
                }
                W.splitNodes(e, {
                  at: n,
                  match: L.isText,
                  voids: o,
                  always: !u(n),
                });
                let c =
                    r === `start`
                      ? d
                        ? `focus`
                        : `anchor`
                      : d
                        ? `anchor`
                        : `focus`,
                  p = Math.min(a.length + 1, i[1].length),
                  m = (e) => !L.isText(e) || e.text !== ``;
                for (let t = n.path.length - 1; t >= p; t--) {
                  let n = l.current[c],
                    i = n.path.slice(0, t),
                    a = L.get(e, i);
                  if (!L.isElement(a) || !e.isInline(a)) continue;
                  let s = n.path[t] + +(r === `end`),
                    u = a.children.slice(0, s).some(m),
                    d = a.children.slice(s).some(m);
                  if (u && d)
                    e.apply({
                      type: `split_node`,
                      path: i,
                      position: s,
                      properties: e.getSplitProperties(a, i),
                    });
                  else if (r === `start` ? u : d) {
                    let t =
                      r === `start`
                        ? z.after(e, i, { voids: o })
                        : z.before(e, i, { voids: o });
                    t && (l.current = Fe(Fe({}, l.current), {}, { [c]: t }));
                  }
                }
              };
            (p(i, `end`),
              p(r, `start`),
              (c = l.unref()),
              n.at ?? W.select(e, c));
          }
          let l = Array.from(
            z.nodes(e, {
              at: c,
              match: e.isInline(t)
                ? (t) => L.isElement(t) && z.isBlock(e, t)
                : (e) => L.isEditor(e),
              mode: `lowest`,
              voids: o,
            }),
          );
          for (let [, n] of l) {
            let i = B.isRange(c) ? F.intersection(c, z.range(e, n)) : c;
            if (!i) continue;
            let a = Array.from(
              z.nodes(e, { at: i, match: s, mode: r, voids: o }),
            );
            if (a.length > 0) {
              let [n] = a,
                r = a[a.length - 1],
                [, i] = n,
                [, s] = r;
              if (i.length === 0 && s.length === 0) continue;
              let c = P.equals(i, s) ? P.parent(i) : P.common(i, s),
                l = z.range(e, i, s),
                [u] = z.node(e, c),
                d = c.length + 1,
                f = P.next(s.slice(0, d)),
                p = Fe(Fe({}, t), {}, { children: [] });
              (W.insertNodes(e, p, { at: f, voids: o }),
                W.moveNodes(e, {
                  at: l,
                  match: (e) => !L.isText(u) && u.children.includes(e),
                  to: f.concat(0),
                  voids: o,
                }));
            }
          }
        });
      }),
      (Kr = () => {
        let e = {
          children: [],
          operations: [],
          selection: null,
          marks: null,
          isElementReadOnly: () => !1,
          isIsolated: () => !1,
          inlineEdgeAffinity: () => null,
          leafEdgeAffinity: () => null,
          isInline: () => !1,
          isSelectable: () => !0,
          isVoid: () => !1,
          markableVoid: () => !1,
          onChange: () => {},
          apply: (...t) => nn(e, ...t),
          addMark: (...t) => un(e, ...t),
          deleteBackward: (...t) => pn(e, ...t),
          deleteForward: (...t) => mn(e, ...t),
          deleteFragment: (...t) => hn(e, ...t),
          getFragment: (...t) => an(e, ...t),
          insertBreak: (...t) => Dn(e, ...t),
          insertSoftBreak: (...t) => kn(e, ...t),
          insertFragment: (...t) => Sr(e, ...t),
          insertNode: (...t) => On(e, ...t),
          insertText: (...t) => An(e, ...t),
          normalizeNode: (...t) => sn(e, ...t),
          removeMark: (...t) => sr(e, ...t),
          getDirtyPaths: (...t) => rn(e, ...t),
          getSplitProperties: (...t) => on(e, ...t),
          shouldNormalize: (...t) => cn(e, ...t),
          above: (...t) => ln(e, ...t),
          after: (...t) => dn(e, ...t),
          before: (...t) => fn(e, ...t),
          collapse: (...t) => Cr(e, ...t),
          delete: (...t) => xr(e, ...t),
          deselect: (...t) => wr(e, ...t),
          edges: (...t) => gn(e, ...t),
          elementReadOnly: (...t) => _n(e, ...t),
          end: (...t) => vn(e, ...t),
          first: (...t) => yn(e, ...t),
          fragment: (...t) => bn(e, ...t),
          getMarks: (...t) => Gn(e, ...t),
          hasBlocks: (...t) => Sn(e, ...t),
          hasInlines: (...t) => Cn(e, ...t),
          hasPath: (...t) => wn(e, ...t),
          hasRange: (...t) => Tn(e, ...t),
          hasTexts: (...t) => En(e, ...t),
          insertNodes: (...t) => kr(e, ...t),
          insertionPoint: (...t) => Nn(e, ...t),
          isBlock: (...t) => Pn(e, ...t),
          isEdge: (...t) => Fn(e, ...t),
          isEmpty: (...t) => In(e, ...t),
          isEnd: (...t) => Ln(e, ...t),
          isNormalizing: (...t) => Rn(e, ...t),
          isStart: (...t) => zn(e, ...t),
          last: (...t) => Bn(e, ...t),
          leaf: (...t) => Vn(e, ...t),
          levels: (...t) => Se(e, ...t),
          liftNodes: (...t) => Ar(e, ...t),
          mergeNodes: (...t) => Pr(e, ...t),
          move: (...t) => Tr(e, ...t),
          moveNodes: (...t) => Fr(e, ...t),
          next: (...t) => Kn(e, ...t),
          node: (...t) => qn(e, ...t),
          nodes: (...t) => Ce(e, ...t),
          normalize: (...t) => Jn(e, ...t),
          parent: (...t) => Yn(e, ...t),
          path: (...t) => $n(e, ...t),
          pathRef: (...t) => Zn(e, ...t),
          pathRefs: (...t) => Qn(e, ...t),
          point: (...t) => nr(e, ...t),
          pointRef: (...t) => er(e, ...t),
          pointRefs: (...t) => tr(e, ...t),
          positions: (...t) => we(e, ...t),
          previous: (...t) => rr(e, ...t),
          range: (...t) => or(e, ...t),
          rangeRef: (...t) => ir(e, ...t),
          rangeRefs: (...t) => ar(e, ...t),
          removeNodes: (...t) => Ir(e, ...t),
          select: (...t) => Er(e, ...t),
          setChildren: (...t) => Br(e, ...t),
          setNodes: (...t) => Lr(e, ...t),
          setNormalizing: (...t) => cr(e, ...t),
          setPoint: (...t) => Dr(e, ...t),
          setSelection: (...t) => Or(e, ...t),
          splitNodes: (...t) => Hr(e, ...t),
          start: (...t) => lr(e, ...t),
          string: (...t) => ur(e, ...t),
          unhangRange: (...t) => dr(e, ...t),
          unsetNodes: (...t) => Ur(e, ...t),
          unwrapNodes: (...t) => Wr(e, ...t),
          void: (...t) => xn(e, ...t),
          word: (...t) => mr(e, ...t),
          withoutNormalizing: (...t) => fr(e, ...t),
          wrapNodes: (...t) => Gr(e, ...t),
          shouldMergeNodesRemovePrevNode: (...t) => pr(e, ...t),
        };
        return e;
      }));
  }))();
}
var Jr = r((e, t) => {
    t.exports = o;
    var n = `֑-߿יִ-﷽ﹰ-ﻼ`,
      r = `A-Za-zÀ-ÖØ-öø-ʸ̀-֐ࠀ-῿‎Ⰰ-﬜︀-﹯﻽-￿`,
      i = RegExp(`^[^` + r + `]*[` + n + `]`),
      a = RegExp(`^[^` + n + `]*[` + r + `]`);
    function o(e) {
      return (
        (e = String(e || ``)), i.test(e) ? `rtl` : a.test(e) ? `ltr` : `neutral`
      );
    }
  }),
  Yr,
  Xr,
  Zr,
  Qr,
  $r,
  ei;
function ti() {
  return (ti = e(() => {
    ((Yr = (e) => typeof e == `object` && !!e && e.nodeType === 1),
      (Xr = (e, t) =>
        (!t || e !== `hidden`) && e !== `visible` && e !== `clip`),
      (Zr = (e, t) => {
        if (e.clientHeight < e.scrollHeight || e.clientWidth < e.scrollWidth) {
          let n = getComputedStyle(e, null);
          return (
            Xr(n.overflowY, t) ||
            Xr(n.overflowX, t) ||
            ((e) => {
              let t = ((e) => {
                if (!e.ownerDocument || !e.ownerDocument.defaultView)
                  return null;
                try {
                  return e.ownerDocument.defaultView.frameElement;
                } catch {
                  return null;
                }
              })(e);
              return (
                !!t &&
                (t.clientHeight < e.scrollHeight ||
                  t.clientWidth < e.scrollWidth)
              );
            })(e)
          );
        }
        return !1;
      }),
      (Qr = (e, t, n, r, i, a, o, s) =>
        (a < e && o > t) || (a > e && o < t)
          ? 0
          : (a <= e && s <= n) || (o >= t && s >= n)
            ? a - e - r
            : (o > t && s < n) || (a < e && s > n)
              ? o - t + i
              : 0),
      ($r = (e) => e.parentElement ?? (e.getRootNode().host || null)),
      (ei = (e, t) => {
        if (typeof document > `u`) return [];
        let {
            scrollMode: n,
            block: r,
            inline: i,
            boundary: a,
            skipOverflowHiddenElements: o,
          } = t,
          s = typeof a == `function` ? a : (e) => e !== a;
        if (!Yr(e)) throw TypeError(`Invalid target`);
        let c = document.scrollingElement || document.documentElement,
          l = [],
          u = e;
        for (; Yr(u) && s(u);) {
          if (((u = $r(u)), u === c)) {
            l.push(u);
            break;
          }
          (u != null &&
            u === document.body &&
            Zr(u) &&
            !Zr(document.documentElement)) ||
            (u != null && Zr(u, o) && l.push(u));
        }
        let d = window.visualViewport?.width ?? innerWidth,
          f = window.visualViewport?.height ?? innerHeight,
          { scrollX: p, scrollY: m } = window,
          {
            height: h,
            width: g,
            top: _,
            right: v,
            bottom: y,
            left: b,
          } = e.getBoundingClientRect(),
          {
            top: x,
            right: S,
            bottom: C,
            left: w,
          } = ((e) => {
            let t = window.getComputedStyle(e);
            return {
              top: parseFloat(t.scrollMarginTop) || 0,
              right: parseFloat(t.scrollMarginRight) || 0,
              bottom: parseFloat(t.scrollMarginBottom) || 0,
              left: parseFloat(t.scrollMarginLeft) || 0,
            };
          })(e),
          T =
            r === `start` || r === `nearest`
              ? _ - x
              : r === `end`
                ? y + C
                : _ + h / 2 - x + C,
          E = i === `center` ? b + g / 2 - w + S : i === `end` ? v + S : b - w,
          ee = [];
        for (let e = 0; e < l.length; e++) {
          let t = l[e],
            {
              height: a,
              width: o,
              top: s,
              right: u,
              bottom: x,
              left: S,
            } = t.getBoundingClientRect();
          if (
            n === `if-needed` &&
            _ >= 0 &&
            b >= 0 &&
            y <= f &&
            v <= d &&
            ((t === c && !Zr(t)) || (_ >= s && y <= x && b >= S && v <= u))
          )
            return ee;
          let C = getComputedStyle(t),
            w = parseInt(C.borderLeftWidth, 10),
            D = parseInt(C.borderTopWidth, 10),
            O = parseInt(C.borderRightWidth, 10),
            k = parseInt(C.borderBottomWidth, 10),
            A = 0,
            j = 0,
            te = `offsetWidth` in t ? t.offsetWidth - t.clientWidth - w - O : 0,
            ne =
              `offsetHeight` in t ? t.offsetHeight - t.clientHeight - D - k : 0,
            re =
              `offsetWidth` in t
                ? t.offsetWidth === 0
                  ? 0
                  : o / t.offsetWidth
                : 0,
            ie =
              `offsetHeight` in t
                ? t.offsetHeight === 0
                  ? 0
                  : a / t.offsetHeight
                : 0;
          if (c === t)
            ((A =
              r === `start`
                ? T
                : r === `end`
                  ? T - f
                  : r === `nearest`
                    ? Qr(m, m + f, f, D, k, m + T, m + T + h, h)
                    : T - f / 2),
              (j =
                i === `start`
                  ? E
                  : i === `center`
                    ? E - d / 2
                    : i === `end`
                      ? E - d
                      : Qr(p, p + d, d, w, O, p + E, p + E + g, g)),
              (A = Math.max(0, A + m)),
              (j = Math.max(0, j + p)));
          else {
            ((A =
              r === `start`
                ? T - s - D
                : r === `end`
                  ? T - x + k + ne
                  : r === `nearest`
                    ? Qr(s, x, a, D, k + ne, T, T + h, h)
                    : T - (s + a / 2) + ne / 2),
              (j =
                i === `start`
                  ? E - S - w
                  : i === `center`
                    ? E - (S + o / 2) + te / 2
                    : i === `end`
                      ? E - u + O + te
                      : Qr(S, u, o, w, O + te, E, E + g, g)));
            let { scrollLeft: e, scrollTop: n } = t;
            ((A =
              ie === 0
                ? 0
                : Math.max(
                    0,
                    Math.min(n + A / ie, t.scrollHeight - a / ie + ne),
                  )),
              (j =
                re === 0
                  ? 0
                  : Math.max(
                      0,
                      Math.min(e + j / re, t.scrollWidth - o / re + te),
                    )),
              (T += n - A),
              (E += e - j));
          }
          ee.push({ el: t, top: A, left: j });
        }
        return ee;
      }));
  }))();
}
function ni(e, t) {
  if (
    !e.isConnected ||
    !((e) => {
      let t = e;
      for (; t && t.parentNode;) {
        if (t.parentNode === document) return !0;
        t =
          t.parentNode instanceof ShadowRoot ? t.parentNode.host : t.parentNode;
      }
      return !1;
    })(e)
  )
    return;
  let n = ((e) => {
    let t = window.getComputedStyle(e);
    return {
      top: parseFloat(t.scrollMarginTop) || 0,
      right: parseFloat(t.scrollMarginRight) || 0,
      bottom: parseFloat(t.scrollMarginBottom) || 0,
      left: parseFloat(t.scrollMarginLeft) || 0,
    };
  })(e);
  if (((e) => typeof e == `object` && typeof e.behavior == `function`)(t))
    return t.behavior(ei(e, t));
  let r = typeof t == `boolean` || t == null ? void 0 : t.behavior;
  for (let { el: i, top: a, left: o } of ei(e, ri(t))) {
    let e = a - n.top + n.bottom,
      t = o - n.left + n.right;
    i.scroll({ top: e, left: t, behavior: r });
  }
}
var ri;
function ii() {
  return (ii = e(() => {
    (ti(),
      (ri = (e) =>
        !1 === e
          ? { block: `end`, inline: `nearest` }
          : ((e) => e === Object(e) && Object.keys(e).length !== 0)(e)
            ? e
            : { block: `start`, inline: `nearest` }));
  }))();
}
var ai = r((e) => {
  Object.defineProperty(e, '__esModule', { value: !0 });
  for (
    var t =
        typeof window < `u` &&
        /Mac|iPod|iPhone|iPad/.test(window.navigator.platform),
      n = {
        alt: `altKey`,
        control: `ctrlKey`,
        meta: `metaKey`,
        shift: `shiftKey`,
      },
      r = {
        add: `+`,
        break: `pause`,
        cmd: `meta`,
        command: `meta`,
        ctl: `control`,
        ctrl: `control`,
        del: `delete`,
        down: `arrowdown`,
        esc: `escape`,
        ins: `insert`,
        left: `arrowleft`,
        mod: t ? `meta` : `control`,
        opt: `alt`,
        option: `alt`,
        return: `enter`,
        right: `arrowright`,
        space: ` `,
        spacebar: ` `,
        up: `arrowup`,
        win: `meta`,
        windows: `meta`,
      },
      i = {
        backspace: 8,
        tab: 9,
        enter: 13,
        shift: 16,
        control: 17,
        alt: 18,
        pause: 19,
        capslock: 20,
        escape: 27,
        ' ': 32,
        pageup: 33,
        pagedown: 34,
        end: 35,
        home: 36,
        arrowleft: 37,
        arrowup: 38,
        arrowright: 39,
        arrowdown: 40,
        insert: 45,
        delete: 46,
        meta: 91,
        numlock: 144,
        scrolllock: 145,
        ';': 186,
        '=': 187,
        ',': 188,
        '-': 189,
        '.': 190,
        '/': 191,
        '`': 192,
        '[': 219,
        '\\': 220,
        ']': 221,
        "'": 222,
      },
      a = 1;
    a < 20;
    a++
  )
    i[`f` + a] = 111 + a;
  function o(e, t) {
    var a = t && t.byKey,
      o = {};
    e = e.replace(`++`, `+add`);
    var s = e.split(`+`),
      u = s.length;
    for (var d in n) o[n[d]] = !1;
    var f = !0,
      p = !1,
      m = void 0;
    try {
      for (
        var h = s[Symbol.iterator](), g;
        !(f = (g = h.next()).done);
        f = !0
      ) {
        var _ = g.value,
          v = _.endsWith(`?`) && _.length > 1;
        v && (_ = _.slice(0, -1));
        var y = l(_),
          b = n[y];
        if (_.length > 1 && !b && !r[_] && !i[y])
          throw TypeError(`Unknown modifier: "` + _ + `"`);
        ((u !== 1 && b) || (a ? (o.key = y) : (o.which = c(_))),
          b && (o[b] = !v || null));
      }
    } catch (e) {
      ((p = !0), (m = e));
    } finally {
      try {
        !f && h.return && h.return();
      } finally {
        if (p) throw m;
      }
    }
    return o;
  }
  function s(e, t) {
    for (var n in e) {
      var r = e[n],
        i = void 0;
      if (
        r != null &&
        ((i =
          n === `key` && t.key != null
            ? t.key.toLowerCase()
            : n === `which`
              ? r === 91 && t.which === 93
                ? 91
                : t.which
              : t[n]),
        (i != null || r !== !1) && i !== r)
      )
        return !1;
    }
    return !0;
  }
  function c(e) {
    return ((e = l(e)), i[e] || e.toUpperCase().charCodeAt(0));
  }
  function l(e) {
    return ((e = e.toLowerCase()), (e = r[e] || e), e);
  }
  e.isHotkey = function (e, t, n) {
    (t && !(`byKey` in t) && ((n = t), (t = null)),
      Array.isArray(e) || (e = [e]));
    var r = e.map(function (e) {
        return o(e, t);
      }),
      i = function (e) {
        return r.some(function (t) {
          return s(t, e);
        });
      };
    return n == null ? i : i(n);
  };
});
function oi(e) {
  '@babel/helpers - typeof';
  return (
    (oi =
      typeof Symbol == `function` && typeof Symbol.iterator == `symbol`
        ? function (e) {
            return typeof e;
          }
        : function (e) {
            return e &&
              typeof Symbol == `function` &&
              e.constructor === Symbol &&
              e !== Symbol.prototype
              ? `symbol`
              : typeof e;
          }),
    oi(e)
  );
}
function si(e, t) {
  if (oi(e) != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t);
    if (oi(r) != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function ci(e) {
  var t = si(e, `string`);
  return oi(t) == `symbol` ? t : t + ``;
}
function li(e, t, n) {
  return (
    (t = ci(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function ui(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function di(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? ui(Object(n), !0).forEach(function (t) {
          li(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : ui(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function fi(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
function pi(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = fi(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (r = 0; r < a.length; r++)
      ((n = a[r]),
        t.indexOf(n) === -1 &&
          {}.propertyIsEnumerable.call(e, n) &&
          (i[n] = e[n]));
  }
  return i;
}
function mi(e, t) {
  let { path: n, diff: r } = t;
  if (!z.hasPath(e, n)) return !1;
  let i = L.get(e, n);
  if (!L.isText(i)) return !1;
  if (r.start !== i.text.length || r.text.length === 0)
    return i.text.slice(r.start, r.start + r.text.length) === r.text;
  let a = P.next(n);
  if (!z.hasPath(e, a)) return !1;
  let o = L.get(e, a);
  return L.isText(o) && o.text.startsWith(r.text);
}
function hi(e, ...t) {
  return t.reduce((e, t) => e.slice(0, t.start) + t.text + e.slice(t.end), e);
}
function gi(e, t) {
  let n = Math.min(e.length, t.length);
  for (let r = 0; r < n; r++) if (e.charAt(r) !== t.charAt(r)) return r;
  return n;
}
function _i(e, t, n) {
  let r = Math.min(e.length, t.length, n);
  for (let n = 0; n < r; n++)
    if (e.charAt(e.length - n - 1) !== t.charAt(t.length - n - 1)) return n;
  return r;
}
function vi(e, t) {
  let { start: n, end: r, text: i } = t,
    a = e.slice(n, r),
    o = gi(a, i),
    s = _i(a, i, Math.min(a.length - o, i.length - o)),
    c = { start: n + o, end: r - s, text: i.slice(o, i.length - s) };
  return c.start === c.end && c.text.length === 0 ? null : c;
}
function yi(e, t, n) {
  let r = Math.min(t.start, n.start),
    i = Math.max(0, Math.min(t.start + t.text.length, n.end) - n.start),
    a = hi(e, t, n),
    o = Math.max(
      n.start + n.text.length,
      t.start +
        t.text.length +
        (t.start + t.text.length > n.start ? n.text.length : 0) -
        i,
    ),
    s = a.slice(r, o);
  return vi(e, {
    start: r,
    end: Math.max(t.end, n.end - t.text.length + (t.end - t.start)),
    text: s,
  });
}
function bi(e) {
  let { path: t, diff: n } = e;
  return {
    anchor: { path: t, offset: n.start },
    focus: { path: t, offset: n.end },
  };
}
function xi(e, t) {
  let { path: n, offset: r } = t;
  if (!z.hasPath(e, n)) return null;
  let i = L.get(e, n);
  if (!L.isText(i)) return null;
  let a = z.above(e, {
    match: (t) => L.isElement(t) && z.isBlock(e, t),
    at: n,
  });
  if (!a) return null;
  for (; r > i.text.length;) {
    let t = z.next(e, { at: n, match: L.isText });
    if (!t || !P.isDescendant(t[1], a[1])) return null;
    ((r -= i.text.length), (i = t[0]), (n = t[1]));
  }
  return { path: n, offset: r };
}
function Si(e, t) {
  let n = xi(e, t.anchor);
  if (!n) return null;
  if (F.isCollapsed(t)) return { anchor: n, focus: n };
  let r = xi(e, t.focus);
  return r ? { anchor: n, focus: r } : null;
}
function Ci(e, t, n) {
  let r = G.get(e)?.find(({ path: e }) => P.equals(e, t.path));
  if (!r || t.offset <= r.diff.start)
    return V.transform(t, n, { affinity: `backward` });
  let { diff: i } = r;
  if (
    n.type === `insert_node` &&
    U.isText(n.node) &&
    n.node.text === i.text &&
    i.start === i.end &&
    P.equals(n.path, P.next(t.path)) &&
    t.offset <= i.start + i.text.length &&
    L.leaf(e, t.path).text.length === i.start
  )
    return { path: n.path, offset: t.offset - i.start };
  if (t.offset <= i.start + i.text.length) {
    let e = { path: t.path, offset: i.start },
      r = V.transform(e, n, { affinity: `backward` });
    return r ? { path: r.path, offset: r.offset + t.offset - i.start } : null;
  }
  let a = { path: t.path, offset: t.offset - i.text.length + i.end - i.start },
    o = V.transform(a, n, { affinity: `backward` });
  return o
    ? n.type === `split_node` &&
      P.equals(n.path, t.path) &&
      a.offset < n.position &&
      i.start < n.position
      ? o
      : { path: o.path, offset: o.offset + i.text.length - i.end + i.start }
    : null;
}
function wi(e, t, n) {
  let r = Ci(e, t.anchor, n);
  if (!r) return null;
  if (F.isCollapsed(t)) return { anchor: r, focus: r };
  let i = Ci(e, t.focus, n);
  return i ? { anchor: r, focus: i } : null;
}
function Ti(e, t) {
  let { path: n, diff: r, id: i } = e;
  switch (t.type) {
    case `insert_text`:
      return !P.equals(t.path, n) || t.offset >= r.end
        ? e
        : t.offset <= r.start
          ? {
              diff: {
                start: t.text.length + r.start,
                end: t.text.length + r.end,
                text: r.text,
              },
              id: i,
              path: n,
            }
          : {
              diff: {
                start: r.start,
                end: r.end + t.text.length,
                text: r.text,
              },
              id: i,
              path: n,
            };
    case `remove_text`:
      return !P.equals(t.path, n) || t.offset >= r.end
        ? e
        : t.offset + t.text.length <= r.start
          ? {
              diff: {
                start: r.start - t.text.length,
                end: r.end - t.text.length,
                text: r.text,
              },
              id: i,
              path: n,
            }
          : {
              diff: {
                start: r.start,
                end: r.end - t.text.length,
                text: r.text,
              },
              id: i,
              path: n,
            };
    case `split_node`:
      return !P.equals(t.path, n) || t.position >= r.end
        ? { diff: r, id: i, path: P.transform(n, t, { affinity: `backward` }) }
        : t.position > r.start
          ? {
              diff: {
                start: r.start,
                end: Math.min(t.position, r.end),
                text: r.text,
              },
              id: i,
              path: n,
            }
          : {
              diff: {
                start: r.start - t.position,
                end: r.end - t.position,
                text: r.text,
              },
              id: i,
              path: P.transform(n, t, { affinity: `forward` }),
            };
    case `merge_node`:
      return P.equals(t.path, n)
        ? {
            diff: {
              start: r.start + t.position,
              end: r.end + t.position,
              text: r.text,
            },
            id: i,
            path: P.transform(n, t),
          }
        : { diff: r, id: i, path: P.transform(n, t) };
  }
  let a = P.transform(n, t);
  return a ? { diff: r, path: a, id: i } : null;
}
function Ei(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function Di(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? Ei(Object(n), !0).forEach(function (t) {
          li(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : Ei(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function Oi(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function ki(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? Oi(Object(n), !0).forEach(function (t) {
          li(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : Oi(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function Ai(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function ji(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? Ai(Object(n), !0).forEach(function (t) {
          li(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : Ai(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
var Mi,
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
  G,
  La,
  Ra,
  za,
  Ba,
  Va,
  K,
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
  eo,
  to,
  no,
  ro,
  io,
  ao,
  oo,
  so,
  co,
  lo,
  uo,
  fo,
  po,
  mo,
  q,
  J,
  ho,
  go,
  _o,
  vo,
  yo,
  bo,
  xo;
function So() {
  return (So = e(() => {
    (qr(),
      (Mi = ai()),
      (Ni = globalThis.Node),
      globalThis.Element,
      (Pi = globalThis.Text),
      globalThis.Range,
      globalThis.Selection,
      globalThis.StaticRange,
      (Fi = (e) =>
        (e && e.ownerDocument && e.ownerDocument.defaultView) || null),
      (Ii = (e) => Ri(e) && e.nodeType === 8),
      (Li = (e) => Ri(e) && e.nodeType === 1),
      (Ri = (e) => {
        let t = Fi(e);
        return !!t && e instanceof t.Node;
      }),
      (zi = (e) => {
        let t = e && e.anchorNode && Fi(e.anchorNode);
        return !!t && e instanceof t.Selection;
      }),
      (Bi = (e) => Ri(e) && e.nodeType === 3),
      (Vi = (e) =>
        e.clipboardData &&
        e.clipboardData.getData(`text/plain`) !== `` &&
        e.clipboardData.types.length === 1),
      (Hi = (e) => {
        let [t, n] = e;
        if (Li(t) && t.childNodes.length) {
          let e = n === t.childNodes.length,
            r = e ? n - 1 : n;
          for (
            [t, r] = Wi(t, r, e ? `backward` : `forward`), e = r < n;
            Li(t) && t.childNodes.length;
          ) {
            let n = e ? t.childNodes.length - 1 : 0;
            t = Gi(t, n, e ? `backward` : `forward`);
          }
          n = e && t.textContent != null ? t.textContent.length : 0;
        }
        return [t, n];
      }),
      (Ui = (e) => {
        let t = e && e.parentNode;
        for (; t;) {
          if (t.toString() === `[object ShadowRoot]`) return !0;
          t = t.parentNode;
        }
        return !1;
      }),
      (Wi = (e, t, n) => {
        if (typeof t != `number`) throw Error(`Expected index to be a number`);
        let { childNodes: r } = e,
          i = r[t],
          a = t,
          o = !1,
          s = !1;
        for (
          ;
          (Ii(i) ||
            (Li(i) && i.childNodes.length === 0) ||
            (Li(i) && i.getAttribute(`contenteditable`) === `false`)) &&
          !(o && s);
        )
          a >= r.length
            ? ((o = !0), (a = t - 1), (n = `backward`))
            : a < 0
              ? ((s = !0), (a = t + 1), (n = `forward`))
              : ((i = r[a]), (t = a), (a += n === `forward` ? 1 : -1));
        return [i, t];
      }),
      (Gi = (e, t, n) => {
        let [r] = Wi(e, t, n);
        return r;
      }),
      (Ki = (e) => {
        let t = ``;
        if (Bi(e) && e.nodeValue) return e.nodeValue;
        if (Li(e)) {
          if (
            e.hasAttribute(`data-slate-spacer`) ||
            (e.tagName === `BR` &&
              e.parentElement?.getAttribute(`data-slate-zero-width`) === `n`)
          )
            return t;
          for (let n of Array.from(e.childNodes)) t += Ki(n);
          let n = getComputedStyle(e).getPropertyValue(`display`),
            r = n === `block` || n === `list`,
            i = !!e.closest(`[data-slate-inline="true"]`);
          (e.tagName === `BR` || (r && !i)) &&
            (t += `
`);
        }
        return t;
      }),
      (qi = /<[^>]*\sdata-slate-fragment="([^"]+)"/m),
      (Ji = (e) => {
        let [, t] = e.getData(`text/html`).match(qi) || [];
        return t;
      }),
      (Yi = (e) =>
        e.getSelection == null ? document.getSelection() : e.getSelection()),
      (Xi = (e, t, n) => {
        let { target: r } = t;
        if (Li(r) && r.matches(`[contentEditable="false"]`)) return !1;
        let { document: i } = K.getWindow(e);
        if (ta(i, r)) return K.hasDOMNode(e, r, { editable: !0 });
        let a = n.find(({ addedNodes: e, removedNodes: t }) => {
          for (let t of e) if (t === r || ta(t, r)) return !0;
          for (let e of t) if (e === r || ta(e, r)) return !0;
        });
        return !a || a === t ? !1 : Xi(e, a, n);
      }),
      (Zi = () => {
        let e = document.activeElement;
        for (
          ;
          (t = e) != null &&
          t.shadowRoot &&
          (n = e.shadowRoot) != null &&
          n.activeElement;
        ) {
          var t, n, r;
          e =
            (r = e) == null || (r = r.shadowRoot) == null
              ? void 0
              : r.activeElement;
        }
        return e;
      }),
      (Qi = (e, t) =>
        !!(e.compareDocumentPosition(t) & Ni.DOCUMENT_POSITION_PRECEDING)),
      ($i = (e, t) =>
        !!(e.compareDocumentPosition(t) & Ni.DOCUMENT_POSITION_FOLLOWING)),
      (ea = (e, t) => {
        if (!e) return null;
        let n = e;
        for (; n;) {
          if (n.matches && n.matches(t)) return n;
          if (n.parentElement) n = n.parentElement;
          else if (n.parentNode && `host` in n.parentNode)
            n = n.parentNode.host;
          else return null;
        }
        return null;
      }),
      (ta = (e, t) => {
        if (!e || !t) return !1;
        if (e.contains(t)) return !0;
        let n = t;
        for (; n;) {
          if (n === e) return !0;
          if (n.parentNode)
            n = `host` in n.parentNode ? n.parentNode.host : n.parentNode;
          else return !1;
        }
        return !1;
      }),
      (ra =
        typeof navigator < `u` &&
        typeof window < `u` &&
        /iPad|iPhone|iPod/.test(navigator.userAgent) &&
        !window.MSStream),
      (ia = typeof navigator < `u` && /Mac OS X/.test(navigator.userAgent)),
      (aa = typeof navigator < `u` && /Android/.test(navigator.userAgent)),
      (oa =
        typeof navigator < `u` &&
        /^(?!.*Seamonkey)(?=.*Firefox).*/i.test(navigator.userAgent)),
      (sa =
        typeof navigator < `u` &&
        /AppleWebKit(?!.*Chrome)/i.test(navigator.userAgent)),
      (ca =
        typeof navigator < `u` &&
        /Edge?\/(?:[0-6][0-9]|[0-7][0-8])(?:\.)/i.test(navigator.userAgent)),
      (la = typeof navigator < `u` && /Chrome/i.test(navigator.userAgent)),
      (ua =
        typeof navigator < `u` &&
        /Chrome?\/(?:[0-7][0-5]|[0-6][0-9])(?:\.)/i.test(navigator.userAgent)),
      (da =
        aa &&
        typeof navigator < `u` &&
        /Chrome?\/(?:[0-5]?\d)(?:\.)/i.test(navigator.userAgent)),
      (fa =
        typeof navigator < `u` &&
        /^(?!.*Seamonkey)(?=.*Firefox\/(?:[0-7][0-9]|[0-8][0-6])(?:\.)).*/i.test(
          navigator.userAgent,
        )),
      (pa = typeof navigator < `u` && /.*UCBrowser/.test(navigator.userAgent)),
      (ma =
        typeof navigator < `u` &&
        /.*Wechat/.test(navigator.userAgent) &&
        !/.*MacWechat/.test(navigator.userAgent) &&
        (!la || ua)),
      (ha =
        typeof window < `u` &&
        window.document !== void 0 &&
        window.document.createElement !== void 0),
      typeof navigator < `u` &&
        /Safari/.test(navigator.userAgent) &&
        /Version\/(\d+)/.test(navigator.userAgent) &&
        (na = navigator.userAgent.match(/Version\/(\d+)/)) != null &&
        na[1] &&
        parseInt(navigator.userAgent.match(/Version\/(\d+)/)?.[1], 10),
      (ga =
        !ua &&
        !da &&
        !ca &&
        typeof globalThis < `u` &&
        globalThis.InputEvent &&
        typeof globalThis.InputEvent.prototype.getTargetRanges == `function`),
      (_a = 0),
      (va = class {
        constructor() {
          (li(this, `id`, void 0), (this.id = `${_a++}`));
        }
      }),
      (ya = new WeakMap()),
      (ba = new WeakMap()),
      (xa = new WeakMap()),
      (Sa = new WeakMap()),
      (Ca = new WeakMap()),
      (wa = new WeakMap()),
      (Ta = new WeakMap()),
      (Ea = new WeakMap()),
      (Da = new WeakMap()),
      (Oa = new WeakMap()),
      (ka = new WeakMap()),
      (Aa = new WeakMap()),
      (ja = new WeakMap()),
      (Ma = new WeakMap()),
      (Na = new WeakMap()),
      (Pa = new WeakMap()),
      (Fa = new WeakMap()),
      (Ia = new WeakMap()),
      (G = new WeakMap()),
      (La = new WeakMap()),
      (Ra = new WeakMap()),
      (za = new WeakMap()),
      (Ba = Symbol(`placeholder`)),
      (Va = Symbol(`mark-placeholder`)),
      (K = {
        androidPendingDiffs: (e) => G.get(e),
        androidScheduleFlush: (e) => {
          var t;
          (t = Pa.get(e)) == null || t();
        },
        blur: (e) => {
          let t = K.toDOMNode(e, e),
            n = K.findDocumentOrShadowRoot(e);
          (Aa.set(e, !1), n.activeElement === t && t.blur());
        },
        deselect: (e) => {
          let { selection: t } = e,
            n = K.findDocumentOrShadowRoot(e),
            r = Yi(n);
          (r && r.rangeCount > 0 && r.removeAllRanges(), t && W.deselect(e));
        },
        findDocumentOrShadowRoot: (e) => {
          let t = K.toDOMNode(e, e),
            n = t.getRootNode();
          return n instanceof Document || n instanceof ShadowRoot
            ? n
            : t.ownerDocument;
        },
        findEventRange: (e, t, n = {}) => {
          let { suppressThrow: r = !1 } = n;
          `nativeEvent` in t && (t = t.nativeEvent);
          let { clientX: i, clientY: a, target: o } = t;
          if (i == null || a == null) {
            if (r) return null;
            throw Error(`Cannot resolve a Slate range from a DOM event: ${t}`);
          }
          let s;
          try {
            s = K.toSlateNode(e, t.target);
          } catch (e) {
            if (r) return null;
            throw e;
          }
          let c;
          try {
            c = K.findPath(e, s);
          } catch (e) {
            if (r) return null;
            throw e;
          }
          if (L.isElement(s) && z.isVoid(e, s)) {
            let t = o.getBoundingClientRect(),
              n = e.isInline(s)
                ? i - t.left < t.left + t.width - i
                : a - t.top < t.top + t.height - a,
              r = z.point(e, c, { edge: n ? `start` : `end` }),
              l = n ? z.before(e, r) : z.after(e, r);
            if (l) return z.range(e, l);
          }
          let l,
            { document: u } = K.getWindow(e),
            d = K.findDocumentOrShadowRoot(e),
            f = d === u ? null : d,
            p = (e) => {
              if (!e) return null;
              let t = u.createRange();
              return (
                t.setStart(e.offsetNode, e.offset),
                t.setEnd(e.offsetNode, e.offset),
                t
              );
            };
          if (
            ((l =
              f && u.caretPositionFromPoint
                ? p(u.caretPositionFromPoint(i, a, { shadowRoots: [f] }))
                : u.caretRangeFromPoint
                  ? u.caretRangeFromPoint(i, a)
                  : p(u.caretPositionFromPoint(i, a))),
            !l)
          ) {
            if (r) return null;
            throw Error(`Cannot resolve a Slate range from a DOM event: ${t}`);
          }
          return K.toSlateRange(e, l, { exactMatch: !1, suppressThrow: r });
        },
        findKey: (e, t) => {
          let n = Da.get(t);
          return (n || ((n = new va()), Da.set(t, n)), n);
        },
        findPath: (e, t) => {
          let n = [],
            r = t;
          for (;;) {
            let t = xa.get(r);
            if (t == null) {
              if (r === e) return n;
              break;
            }
            let i = ba.get(r);
            if (i == null || t.children[i] !== r) break;
            (n.unshift(i), (r = t));
          }
          let i = L.findPath(e, t);
          if (i) return i;
          throw Error(
            `Unable to find the path for Slate node: ${H.stringify(t)}`,
          );
        },
        focus: (e, t = { retries: 5 }) => {
          if (Aa.get(e) || !K.isMounted(e)) return;
          if (t.retries <= 0)
            throw Error(
              `Could not set focus, editor seems stuck with pending operations`,
            );
          if (e.operations.length > 0) {
            setTimeout(() => {
              K.focus(e, { retries: t.retries - 1 });
            }, 10);
            return;
          }
          let n = K.toDOMNode(e, e),
            r = K.findDocumentOrShadowRoot(e);
          if (r.activeElement !== n) {
            let t =
              e.selection && r instanceof Document
                ? K.toDOMRange(e, e.selection)
                : null;
            if (
              (e.selection || W.select(e, z.start(e, [])),
              Aa.set(e, !0),
              n.focus({ preventScroll: !0 }),
              t)
            ) {
              let e = Yi(r);
              (e?.removeAllRanges(), e?.addRange(t));
            }
          }
        },
        getWindow: (e) => {
          let t = Sa.get(e);
          if (!t)
            throw Error(`Unable to find a host window element for this editor`);
          return t;
        },
        hasDOMNode: (e, t, n = {}) => {
          let { editable: r = !1 } = n;
          if (!K.isMounted(e)) return !1;
          let i = K.toDOMNode(e, e),
            a;
          try {
            a = Li(t) ? t : t.parentElement;
          } catch (e) {
            if (
              e instanceof Error &&
              !e.message.includes(
                `Permission denied to access property "nodeType"`,
              )
            )
              throw e;
          }
          if (!a || ea(a, `[data-slate-editor]`) !== i) return !1;
          let o = ea(
              a,
              `[contenteditable="true" i], [contenteditable=""], [contenteditable="plaintext-only" i]`,
            ),
            s = o && o !== i ? ea(o, `[contenteditable="false" i]`) : null;
          if (s && s !== i && ea(s, `[data-slate-editor]`) === i) {
            let e =
              ea(a, `[data-slate-node="text"]`) ??
              o?.querySelector(`[data-slate-node="text"]`);
            if (
              !e ||
              !(o != null && o.contains(e)) ||
              ea(e, `[data-slate-editor]`) !== i
            )
              return !1;
          }
          return !r || a.isContentEditable
            ? !0
            : (typeof a.isContentEditable == `boolean` &&
                ea(a, `[contenteditable="false"]`) === i) ||
                !!a.getAttribute(`data-slate-zero-width`);
        },
        hasEditableTarget: (e, t) =>
          Ri(t) && K.hasDOMNode(e, t, { editable: !0 }),
        hasRange: (e, t) => {
          if (typeof e.hasRange == `function`) return e.hasRange(t);
          let { anchor: n, focus: r } = t;
          return z.hasPath(e, n.path) && z.hasPath(e, r.path);
        },
        hasSelectableTarget: (e, t) =>
          K.hasEditableTarget(e, t) || K.isTargetInsideNonReadonlyVoid(e, t),
        hasTarget: (e, t) => Ri(t) && K.hasDOMNode(e, t),
        insertData: (e, t) => {
          e.insertData(t);
        },
        insertFragmentData: (e, t) => e.insertFragmentData(t),
        insertTextData: (e, t) => e.insertTextData(t),
        isComposing: (e) => !!ja.get(e),
        getWord: (e, t = {}) => {
          if (typeof z.word != `function`)
            throw Error(`DOMEditor.getWord needs slate 0.136.0 or later`);
          let n = K.isComposing(e) ? Ua(e) : void 0,
            r = n?.view ?? e,
            i = z.word(r, di(di({}, t), {}, { at: t.at ?? n?.point }));
          return i && { range: i, text: z.string(r, i) };
        },
        isFocused: (e) => !!Aa.get(e),
        isMounted: (e) => !!Ca.get(e),
        isReadOnly: (e) => !!ka.get(e),
        isTargetInsideNonReadonlyVoid: (e, t) => {
          if (ka.get(e) || !K.hasTarget(e, t)) return !1;
          let n = K.toSlateNode(e, t);
          return L.isElement(n) && z.isVoid(e, n);
        },
        setFragmentData: (e, t, n) => e.setFragmentData(t, n),
        toDOMNode: (e, t) => {
          let n = K.resolveDOMNode(e, t);
          if (!n)
            throw Error(
              `Cannot resolve a DOM node from Slate node: ${H.stringify(t)}`,
            );
          return n;
        },
        resolveDOMPoint: (e, t) => {
          if (!L.has(e, t.path)) return null;
          let n = Oa.get(e)?.get(K.findKey(e, L.get(e, t.path)));
          return n ? Ka(e, n, t) : null;
        },
        resolveDOMRange: (e, t) => {
          let n = K.resolveDOMPoint(e, t.anchor);
          if (!n) return null;
          let r = F.isCollapsed(t) ? n : K.resolveDOMPoint(e, t.focus),
            i = Sa.get(e) ?? n[0].ownerDocument?.defaultView;
          if (!r || !i) return null;
          try {
            return qa(i, n, r, F.isBackward(t));
          } catch {
            return null;
          }
        },
        resolveEventRange: (e, t) =>
          K.findEventRange(e, t, { suppressThrow: !0 }),
        resolveDOMNode: (e, t) =>
          (t === e ? Ca.get(e) : Oa.get(e)?.get(K.findKey(e, t))) ?? null,
        resolveSlateNode: (e, t) => {
          let n = Wa(t);
          return (n && Ta.get(n)) ?? null;
        },
        resolveSlatePoint: (e, t, n = {}) => {
          try {
            return K.toSlatePoint(e, t, {
              exactMatch: n.exactMatch ?? !1,
              searchDirection: n.searchDirection,
              suppressThrow: !0,
            });
          } catch {
            return null;
          }
        },
        resolveSlateRange: (e, t, n = {}) => {
          try {
            return K.toSlateRange(e, t, {
              exactMatch: n.exactMatch ?? !1,
              suppressThrow: !0,
            });
          } catch {
            return null;
          }
        },
        toDOMPoint: (e, t) => {
          let [n] = z.node(e, t.path),
            r = K.toDOMNode(e, n),
            i = Ka(e, r, t);
          if (!i) throw Error(Ga(t));
          return i;
        },
        toDOMRange: (e, t) => {
          let { anchor: n, focus: r } = t,
            i = K.toDOMPoint(e, n),
            a = F.isCollapsed(t) ? i : K.toDOMPoint(e, r);
          return qa(K.getWindow(e), i, a, F.isBackward(t));
        },
        toSlateNode: (e, t) => {
          let n = Wa(t),
            r = n ? Ta.get(n) : null;
          if (!r)
            throw Error(`Cannot resolve a Slate node from DOM node: ${n}`);
          return r;
        },
        toSlatePoint: (e, t, n) => {
          let { exactMatch: r, suppressThrow: i } = n,
            [a, o] = r ? t : Hi(t),
            s = a.parentNode,
            c = n.searchDirection,
            l = null,
            u = 0;
          if (s) {
            var d, f;
            let t = K.toDOMNode(e, e),
              n = s.closest(`[data-slate-void="true"]`),
              i = n && ta(t, n) ? n : null,
              p = s.closest(`[contenteditable="false"]`),
              m = p && ta(t, p) ? p : null,
              h = s.closest(`[data-slate-leaf]`),
              g = null;
            if (h) {
              if (((l = h.closest(`[data-slate-node="text"]`)), l)) {
                let t = K.getWindow(e).document.createRange();
                (t.setStart(l, 0),
                  t.setEnd(
                    a,
                    s.hasAttribute(`data-slate-trailing`) &&
                      a === s.lastChild &&
                      a.textContent ===
                        `
`
                      ? 0
                      : o,
                  ));
                let n = t.cloneContents();
                ([
                  ...Array.prototype.slice.call(
                    n.querySelectorAll(`[data-slate-zero-width]`),
                  ),
                  ...Array.prototype.slice.call(
                    n.querySelectorAll(`[contenteditable=false]`),
                  ),
                ].forEach((e) => {
                  aa &&
                  !r &&
                  e.hasAttribute(`data-slate-zero-width`) &&
                  e.textContent.length > 0 &&
                  e.textContext !== `﻿`
                    ? e.textContent.startsWith(`﻿`) &&
                      (e.textContent = e.textContent.slice(1))
                    : e.parentNode.removeChild(e);
                }),
                  (u = n.textContent.length),
                  (g = l));
              }
            } else if (i) {
              let t = i.querySelectorAll(`[data-slate-leaf]`);
              for (let n = 0; n < t.length; n++) {
                let r = t[n];
                if (K.hasDOMNode(e, r)) {
                  h = r;
                  break;
                }
              }
              h
                ? ((l = h.closest(`[data-slate-node="text"]`)),
                  (g = h),
                  (u = g.textContent.length),
                  g.querySelectorAll(`[data-slate-zero-width]`).forEach((e) => {
                    u -= e.textContent.length;
                  }))
                : (u = 1);
            } else if (m) {
              let e = (e) =>
                  e
                    ? e.querySelectorAll(
                        `[data-slate-leaf]:not(:scope [data-slate-editor] [data-slate-leaf])`,
                      )
                    : [],
                t = m.closest(`[data-slate-node="element"]`);
              ((c !== `backward` && c) ||
                ((h =
                  [...e(t?.previousElementSibling), ...e(t)].findLast((e) =>
                    Qi(m, e),
                  ) ?? null),
                h && (c = `backward`)),
                (c !== `forward` && c) ||
                  ((h =
                    [...e(t), ...e(t?.nextElementSibling)].find((e) =>
                      $i(m, e),
                    ) ?? null),
                  h && (c = `forward`)),
                h &&
                  ((l = h.closest(`[data-slate-node="text"]`)),
                  (g = h),
                  c === `forward`
                    ? (u = 0)
                    : ((u = g.textContent.length),
                      g
                        .querySelectorAll(`[data-slate-zero-width]`)
                        .forEach((e) => {
                          u -= e.textContent.length;
                        }))));
            }
            g &&
              u === g.textContent.length &&
              aa &&
              g.getAttribute(`data-slate-zero-width`) === `z` &&
              (d = g.textContent) != null &&
              d.startsWith(`﻿`) &&
              (s.hasAttribute(`data-slate-zero-width`) ||
                (oa &&
                  (f = g.textContent) != null &&
                  f.endsWith(`

`))) &&
              u--;
          }
          if (aa && s && !l && !r) {
            let t = s.hasAttribute(`data-slate-node`)
              ? s
              : s.closest(`[data-slate-node]`);
            if (t && K.hasDOMNode(e, t, { editable: !0 })) {
              let n = K.toSlateNode(e, t),
                r;
              try {
                r = K.findPath(e, n);
              } catch (e) {
                if (i) return null;
                throw e;
              }
              let { path: a, offset: s } = z.start(e, r);
              return (
                t.querySelector(`[data-slate-leaf]`) || (s = o),
                { path: a, offset: s }
              );
            }
          }
          if (!l) {
            if (i) return null;
            throw Error(`Cannot resolve a Slate point from DOM point: ${t}`);
          }
          let p;
          try {
            p = K.toSlateNode(e, l);
          } catch (e) {
            if (i) return null;
            throw e;
          }
          let m;
          try {
            m = K.findPath(e, p);
          } catch (e) {
            if (i) return null;
            throw e;
          }
          return { path: m, offset: u };
        },
        toSlateRange: (e, t, n) => {
          var r, i;
          let { exactMatch: a, suppressThrow: o } = n,
            s = zi(t) ? t.anchorNode : t.startContainer,
            c,
            l,
            u,
            d,
            f;
          if (s) {
            if (zi(t)) {
              if (oa && t.rangeCount > 1) {
                u = t.focusNode;
                let e = t.getRangeAt(0),
                  n = t.getRangeAt(t.rangeCount - 1);
                if (
                  u instanceof HTMLTableRowElement &&
                  e.startContainer instanceof HTMLTableRowElement &&
                  n.startContainer instanceof HTMLTableRowElement
                ) {
                  function t(e) {
                    return e.childElementCount > 0 ? t(e.children[0]) : e;
                  }
                  let r = e.startContainer,
                    i = n.startContainer,
                    a = t(r.children[e.startOffset]),
                    o = t(i.children[n.startOffset]);
                  ((d = 0),
                    (c = o.childNodes.length > 0 ? o.childNodes[0] : o),
                    (u = a.childNodes.length > 0 ? a.childNodes[0] : a),
                    (l = o instanceof HTMLElement ? o.innerHTML.length : 0));
                } else
                  e.startContainer === u
                    ? ((c = n.endContainer),
                      (l = n.endOffset),
                      (d = e.startOffset))
                    : ((c = e.startContainer),
                      (l = e.endOffset),
                      (d = n.startOffset));
              } else
                ((c = t.anchorNode),
                  (l = t.anchorOffset),
                  (u = t.focusNode),
                  (d = t.focusOffset));
              f =
                (la && Ui(c)) || oa
                  ? t.anchorNode === t.focusNode &&
                    t.anchorOffset === t.focusOffset
                  : t.isCollapsed;
            } else
              ((c = t.startContainer),
                (l = t.startOffset),
                (u = t.endContainer),
                (d = t.endOffset),
                (f = t.collapsed));
          }
          if (c == null || u == null || l == null || d == null)
            throw Error(`Cannot resolve a Slate range from DOM range: ${t}`);
          oa &&
            !(
              (r = u.parentElement) != null &&
              r.hasAttribute(`data-slate-trailing`)
            ) &&
            (i = u.textContent) != null &&
            i.endsWith(`

`) &&
            d === u.textContent.length &&
            d--;
          let p = K.toSlatePoint(e, [c, l], {
            exactMatch: a,
            suppressThrow: o,
          });
          if (!p) return null;
          let m = Qi(c, u) || (c === u && d < l),
            h = f
              ? p
              : K.toSlatePoint(e, [u, d], {
                  exactMatch: a,
                  suppressThrow: o,
                  searchDirection: m ? `forward` : `backward`,
                });
          if (!h) return null;
          let g = { anchor: p, focus: h };
          return (
            F.isExpanded(g) &&
              F.isForward(g) &&
              Li(u) &&
              !u.closest(`[data-slate-void="true"]`) &&
              z.void(e, { at: g.focus, mode: `highest` }) &&
              (g = z.unhangRange(e, g, { voids: !0 })),
            g
          );
        },
      }),
      (Ha = (e, t, n) =>
        e.map((e, r) =>
          r === t[0]
            ? t.length === 1
              ? di(di({}, e), {}, { text: n })
              : di(di({}, e), {}, { children: Ha(e.children, t.slice(1), n) })
            : e,
        )),
      (Ua = (e) => {
        let t = K.getWindow(e).getSelection();
        if (!(t != null && t.focusNode)) return;
        let n = K.toSlatePoint(e, [t.focusNode, t.focusOffset], {
          exactMatch: !1,
          suppressThrow: !0,
        });
        if (!n) return;
        let r = (K.toDOMNode(e, L.get(e, n.path)).textContent ?? ``).replace(
            /\uFEFF/g,
            ``,
          ),
          i = Kr();
        return (
          (i.isInline = e.isInline),
          (i.isVoid = e.isVoid),
          (i.children = Ha(e.children, n.path, r)),
          { view: i, point: n }
        );
      }),
      (Wa = (e) => {
        let t = Li(e) ? e : e.parentElement;
        return t != null && t.hasAttribute(`data-slate-node`)
          ? t
          : (t?.closest(`[data-slate-node]`) ?? null);
      }),
      (Ga = (e) =>
        `Cannot resolve a DOM point from Slate point: ${H.stringify(e)}`),
      (Ka = (e, t, n) => {
        let r = null;
        z.void(e, { at: n }) && (n = { path: n.path, offset: 0 });
        let i = Array.from(
            t.querySelectorAll(`[data-slate-string], [data-slate-zero-width]`),
          ),
          a = 0;
        for (let e = 0; e < i.length; e++) {
          let t = i[e],
            s = t.childNodes[0];
          if (s == null || s.textContent == null) continue;
          let { length: c } = s.textContent,
            l = t.getAttribute(`data-slate-length`),
            u = a + (l == null ? c : parseInt(l, 10)),
            d = i[e + 1];
          if (
            n.offset === u &&
            d != null &&
            d.hasAttribute(`data-slate-mark-placeholder`)
          ) {
            var o;
            let e = d.childNodes[0];
            r = [
              e instanceof Pi ? e : d,
              (o = d.textContent) != null && o.startsWith(`﻿`) ? 1 : 0,
            ];
            break;
          }
          if (n.offset <= u) {
            let e = Math.min(c, Math.max(0, n.offset - a));
            r =
              e === c && t.hasAttribute(`data-slate-trailing`)
                ? [t.lastChild, 0]
                : [s, e];
            break;
          }
          a = u;
        }
        return r;
      }),
      (qa = (e, t, n, r) => {
        let i = e.document.createRange(),
          [a, o] = r ? n : t,
          [s, c] = r ? t : n,
          l = !!(Li(a) ? a : a.parentElement).getAttribute(
            `data-slate-zero-width`,
          ),
          u = !!(Li(s) ? s : s.parentElement).getAttribute(
            `data-slate-zero-width`,
          );
        return (i.setStart(a, l ? 1 : o), i.setEnd(s, u ? 1 : c), i);
      }),
      (Ja = (e, t) => {
        let n = (t.top + t.bottom) / 2;
        return e.top <= n && e.bottom >= n;
      }),
      (Ya = (e, t, n) => {
        try {
          let r = K.toDOMRange(e, t),
            i = K.toDOMRange(e, n),
            a = r.getBoundingClientRect(),
            o = i.getBoundingClientRect();
          return Ja(a, o) && Ja(o, a);
        } catch {
          return !1;
        }
      }),
      (Xa = (e, t) => {
        let n = z.range(e, F.end(t)),
          r = Array.from(z.positions(e, { at: t })),
          i = 0,
          a = r.length,
          o = Math.floor(a / 2);
        if (Ya(e, z.range(e, r[i]), n)) return z.range(e, r[i], n);
        if (r.length < 2) return z.range(e, r[r.length - 1], n);
        for (; o !== r.length && o !== i;)
          (Ya(e, z.range(e, r[o]), n) ? (a = o) : (i = o),
            (o = Math.floor((i + a) / 2)));
        return z.range(e, r[i], n);
      }),
      (Za = new WeakSet()),
      (Qa = (e) =>
        xa.has(e) || Za.has(e) || (L.isElement(e) && e.children.some(Qa))),
      ($a = (e) =>
        L.isElement(e)
          ? Di(Di({}, e), {}, { children: e.children.map($a) })
          : Di({}, e)),
      (eo = (e) => {
        (Za.add(e), L.isElement(e) && e.children.forEach(eo));
      }),
      (to = (e) => {
        let t = Qa(e) ? $a(e) : e;
        return (eo(t), t);
      }),
      (no = [`children`]),
      (ro = [`children`]),
      (io = [`children`]),
      (ao = (e, t, n, r) => {
        let i = e.querySelector(`li`) !== null,
          a = e;
        for (
          let e = Li(t) ? t : t.parentElement;
          e && e !== n;
          e = e.parentElement
        )
          if (
            (i && [`OL`, `UL`, `LI`].includes(e.nodeName)) ||
            (r &&
              e.getAttribute(`data-slate-inline`) === `true` &&
              !e.hasAttribute(`data-slate-void`))
          ) {
            let t = e.cloneNode(!1);
            (t.appendChild(a),
              (a = e.ownerDocument.createDocumentFragment()),
              a.appendChild(t));
          }
        return a;
      }),
      (oo = (e, t = `x-slate-fragment`) => {
        let n = e,
          {
            apply: r,
            onChange: i,
            deleteBackward: a,
            addMark: o,
            removeMark: s,
            insertNodes: c,
          } = n;
        return (
          (n.insertNodes = (e, t) => {
            c(L.isNode(e) ? to(e) : e.map(to), t);
          }),
          Oa.set(n, new WeakMap()),
          (n.addMark = (e, t) => {
            var r, i;
            ((r = Pa.get(n)) == null || r(),
              !Fa.get(n) &&
                (i = G.get(n)) != null &&
                i.length &&
                Fa.set(n, null),
              Ia.delete(n),
              o(e, t));
          }),
          (n.removeMark = (e) => {
            var t;
            (!Fa.get(n) &&
              (t = G.get(n)) != null &&
              t.length &&
              Fa.set(n, null),
              Ia.delete(n),
              s(e));
          }),
          (n.deleteBackward = (e) => {
            if (e !== `line`) return a(e);
            if (n.selection && F.isCollapsed(n.selection)) {
              let e = z.above(n, {
                match: (e) => L.isElement(e) && z.isBlock(n, e),
                at: n.selection,
              });
              if (e) {
                let [, t] = e,
                  r = z.range(n, t, n.selection.anchor),
                  i = Xa(n, r);
                F.isCollapsed(i) ? a(`character`) : W.delete(n, { at: i });
              }
            }
          }),
          (n.apply = (t) => {
            let i = [],
              a = [],
              o = G.get(n);
            if (o != null && o.length) {
              let e = o.map((e) => Ti(e, t)).filter(Boolean);
              G.set(n, e);
            }
            let s = Ra.get(n);
            s && Ra.set(n, wi(n, s, t));
            let c = La.get(n);
            if (c != null && c.at) {
              let e = B.isPoint(c?.at) ? Ci(n, c.at, t) : wi(n, c.at, t);
              La.set(n, e ? ki(ki({}, c), {}, { at: e }) : null);
            }
            switch (t.type) {
              case `insert_text`:
              case `remove_text`:
              case `set_node`:
              case `split_node`:
                i.push(...so(n, t.path));
                break;
              case `set_selection`:
                var l;
                ((l = Ma.get(n)) == null || l.unref(), Ma.delete(n));
                break;
              case `insert_node`:
              case `remove_node`:
                i.push(...so(n, P.parent(t.path)));
                break;
              case `merge_node`: {
                let e = P.previous(t.path);
                i.push(...so(n, e));
                break;
              }
              case `move_node`: {
                let r = P.common(P.parent(t.path), P.parent(t.newPath));
                i.push(...so(n, r));
                let o;
                P.isBefore(t.path, t.newPath)
                  ? (i.push(...so(n, P.parent(t.path))), (o = t.newPath))
                  : (i.push(...so(n, P.parent(t.newPath))), (o = t.path));
                let s = L.get(e, P.parent(o)),
                  c = K.findKey(n, s),
                  l = z.pathRef(n, P.parent(o));
                a.push([l, c]);
                break;
              }
            }
            switch ((r(t), t.type)) {
              case `insert_node`:
              case `remove_node`:
              case `merge_node`:
              case `move_node`:
              case `split_node`:
              case `insert_text`:
              case `remove_text`:
              case `set_selection`:
                ya.set(n, !0);
            }
            for (let [e, t] of i) {
              let [r] = z.node(n, e);
              Da.set(r, t);
            }
            for (let [e, t] of a) {
              if (e.current) {
                let [r] = z.node(n, e.current);
                Da.set(r, t);
              }
              e.unref();
            }
          }),
          (n.onDOMError = (e) => {
            typeof globalThis.reportError == `function`
              ? globalThis.reportError(e)
              : setTimeout(() => {
                  throw e;
                });
          }),
          (n.setFragmentData = (e) => {
            let { selection: r } = n;
            if (!r) return;
            let [i, a] = F.edges(r),
              o = z.void(n, { at: i.path }),
              s = z.void(n, { at: a.path });
            if (F.isCollapsed(r) && !o) return;
            let c = K.toDOMRange(n, r),
              l = c.cloneContents(),
              u = c.commonAncestorContainer,
              d = l.childNodes[0];
            if (
              (l.childNodes.forEach((e) => {
                e.textContent && e.textContent.trim() !== `` && (d = e);
              }),
              s)
            ) {
              let [e] = s,
                t = c.cloneRange(),
                r = K.toDOMNode(n, e);
              (t.setEndAfter(r),
                (l = t.cloneContents()),
                (u = t.commonAncestorContainer));
            }
            if (
              (o && (d = l.querySelector(`[data-slate-spacer]`)),
              Array.from(l.querySelectorAll(`[data-slate-zero-width]`)).forEach(
                (e) => {
                  let t = e.getAttribute(`data-slate-zero-width`) === `n`;
                  ((e.textContent = ``),
                    t && e.appendChild(e.ownerDocument.createElement(`br`)));
                },
              ),
              Bi(d))
            ) {
              let e = d.ownerDocument.createElement(`span`);
              ((e.style.whiteSpace = `pre`),
                e.appendChild(d),
                l.appendChild(e),
                (d = e));
            }
            let f = n.getFragment(),
              p = JSON.stringify(f),
              m = window.btoa(encodeURIComponent(p));
            (d.setAttribute(`data-slate-fragment`, m),
              e.setData(`application/${t}`, m),
              (l = ao(l, u, K.toDOMNode(n, n), !o && !s)));
            let h = l.ownerDocument.createElement(`div`);
            return (
              h.appendChild(l),
              h.setAttribute(`hidden`, `true`),
              l.ownerDocument.body.appendChild(h),
              e.setData(`text/html`, h.innerHTML),
              e.setData(`text/plain`, Ki(h)),
              l.ownerDocument.body.removeChild(h),
              e
            );
          }),
          (n.insertData = (e) => {
            n.insertFragmentData(e) || n.insertTextData(e);
          }),
          (n.insertFragmentData = (e) => {
            let r = e.getData(`application/${t}`) || Ji(e);
            if (r) {
              let e = decodeURIComponent(window.atob(r)),
                t = JSON.parse(e);
              return (n.insertFragment(t), !0);
            }
            return !1;
          }),
          (n.insertTextData = (e) => {
            let t = e.getData(`text/plain`);
            if (!t) return !1;
            let r = t.split(/\r\n|\r|\n/);
            if (r.length === 1) return (n.insertText(t), !0);
            if (co(n)) return (lo(n, r), !0);
            let i = uo(n, r);
            return (i && n.insertFragment(i), !0);
          }),
          (n.onChange = (e) => {
            let t = Na.get(n);
            (t && t(e), i(e));
          }),
          n
        );
      }),
      (so = (e, t) => {
        let n = [];
        for (let [r, i] of z.levels(e, { at: t })) {
          let t = K.findKey(e, r);
          n.push([i, t]);
        }
        return n;
      }),
      (co = (e) =>
        !!e.selection &&
        !!z.above(e, {
          at: F.start(e.selection),
          match: (t) => I.isElement(t) && z.isInline(e, t),
        })),
      (lo = (e, t) => {
        let n = z.marks(e) ?? {},
          r = t.slice(1, -1);
        if (
          (e.insertText(t[0]),
          W.splitNodes(e, { always: !0 }),
          r.length && e.selection)
        ) {
          let { anchor: t } = e.selection,
            [[i, a]] = z.nodes(e, {
              at: t,
              match: (t) => I.isElement(t) && z.isBlock(e, t),
              mode: `lowest`,
            }),
            { children: o } = i,
            s = pi(i, no),
            c = Array.from(
              z.nodes(e, {
                at: t,
                match: (t) => I.isElement(t) && z.isInline(e, t),
              }),
              ([e]) => {
                let { children: t } = e;
                return pi(e, ro);
              },
            ),
            l = (e) =>
              c.reduceRight(
                (e, t) => ki(ki({}, t), {}, { children: [e] }),
                ki(ki({}, n), {}, { text: e }),
              );
          W.insertNodes(
            e,
            r.map((e) => ki(ki({}, s), {}, { children: [l(e)] })),
            { at: a, select: !1 },
          );
        }
        e.insertText(t[t.length - 1]);
      }),
      (uo = (e, t) => {
        if (!e.selection) return null;
        let n = z.above(e, {
          at: F.start(e.selection),
          match: (t) => I.isElement(t) && z.isBlock(e, t),
          mode: `lowest`,
        });
        if (!n) return null;
        let [r] = n,
          { children: i } = r,
          a = pi(r, io),
          o = z.marks(e) ?? {};
        return t.map((e) =>
          ki(ki({}, a), {}, { children: [ki(ki({}, o), {}, { text: e })] }),
        );
      }),
      (fo = {
        bold: `mod+b`,
        compose: [`down`, `left`, `right`, `up`, `backspace`, `enter`],
        moveBackward: `left`,
        moveForward: `right`,
        moveWordBackward: `ctrl+left`,
        moveWordForward: `ctrl+right`,
        deleteBackward: `shift?+backspace`,
        deleteForward: `shift?+delete`,
        extendBackward: `shift+left`,
        extendForward: `shift+right`,
        italic: `mod+i`,
        insertSoftBreak: `shift+enter`,
        splitBlock: `enter`,
        undo: `mod+z`,
      }),
      (po = {
        moveLineBackward: `opt+up`,
        moveLineForward: `opt+down`,
        moveWordBackward: `opt+left`,
        moveWordForward: `opt+right`,
        deleteBackward: [`ctrl+backspace`, `ctrl+h`],
        deleteForward: [`ctrl+delete`, `ctrl+d`],
        deleteLineBackward: `cmd+shift?+backspace`,
        deleteLineForward: [`cmd+shift?+delete`, `ctrl+k`],
        deleteWordBackward: `opt+shift?+backspace`,
        deleteWordForward: `opt+shift?+delete`,
        extendLineBackward: `opt+shift+up`,
        extendLineForward: `opt+shift+down`,
        redo: `cmd+shift+z`,
        transposeCharacter: `ctrl+t`,
      }),
      (mo = {
        deleteWordBackward: `ctrl+shift?+backspace`,
        deleteWordForward: `ctrl+shift?+delete`,
        redo: [`ctrl+y`, `ctrl+shift+z`],
      }),
      (q = (e) => {
        let t = fo[e],
          n = po[e],
          r = mo[e],
          i = t && (0, Mi.isHotkey)(t),
          a = n && (0, Mi.isHotkey)(n),
          o = r && (0, Mi.isHotkey)(r);
        return (e) =>
          !!((i && i(e)) || (ia && a && a(e)) || (!ia && o && o(e)));
      }),
      (J = {
        isBold: q(`bold`),
        isCompose: q(`compose`),
        isMoveBackward: q(`moveBackward`),
        isMoveForward: q(`moveForward`),
        isDeleteBackward: q(`deleteBackward`),
        isDeleteForward: q(`deleteForward`),
        isDeleteLineBackward: q(`deleteLineBackward`),
        isDeleteLineForward: q(`deleteLineForward`),
        isDeleteWordBackward: q(`deleteWordBackward`),
        isDeleteWordForward: q(`deleteWordForward`),
        isExtendBackward: q(`extendBackward`),
        isExtendForward: q(`extendForward`),
        isExtendLineBackward: q(`extendLineBackward`),
        isExtendLineForward: q(`extendLineForward`),
        isItalic: q(`italic`),
        isMoveLineBackward: q(`moveLineBackward`),
        isMoveLineForward: q(`moveLineForward`),
        isMoveWordBackward: q(`moveWordBackward`),
        isMoveWordForward: q(`moveWordForward`),
        isRedo: q(`redo`),
        isSoftBreak: q(`insertSoftBreak`),
        isSplitBlock: q(`splitBlock`),
        isTransposeCharacter: q(`transposeCharacter`),
        isUndo: q(`undo`),
      }),
      (ho = [`anchor`, `focus`]),
      (go = [`anchor`, `focus`]),
      (_o = (e, t) =>
        Object.keys(e).length === Object.keys(t).length &&
        Object.keys(e).every((n) => t.hasOwnProperty(n) && e[n] === t[n])),
      (vo = (e, t) => {
        let { anchor: n, focus: r } = e,
          i = pi(e, ho),
          { anchor: a, focus: o } = t,
          s = pi(t, go);
        return e[Ba] === t[Ba] && _o(i, s);
      }),
      (yo = (e, t) => {
        if (e === t) return !0;
        if (!e || !t || e.length !== t.length) return !1;
        for (let n = 0; n < e.length; n++) {
          let r = e[n],
            i = t[n];
          if (!F.equals(r, i) || !vo(r, i)) return !1;
        }
        return !0;
      }),
      (bo = (e, t) => {
        if (e === t) return !0;
        if (!e || !t || e.length !== t.length) return !1;
        for (let n = 0; n < e.length; n++) {
          let r = e[n],
            i = t[n];
          if (
            r.anchor.offset !== i.anchor.offset ||
            r.focus.offset !== i.focus.offset ||
            !vo(r, i)
          )
            return !1;
        }
        return !0;
      }),
      (xo = (e, t, n) => {
        let r = Array.from(t.children, () => []);
        if (n.length === 0) return r;
        let i = K.findPath(e, t),
          a = i.length,
          o = z.range(e, i),
          s = Array(t.children.length),
          c = (t) => {
            let n = s[t];
            if (n) return n;
            let r = z.range(e, [...i, t]);
            return ((s[t] = r), r);
          };
        for (let e of n) {
          let t = F.intersection(o, e);
          if (!t) continue;
          let [n, i] = F.edges(t),
            s = n.path[a],
            l = i.path[a];
          for (let t = s; t <= l; t++) {
            let n = r[t];
            if (!n) continue;
            let i = c(t),
              a = F.intersection(i, e);
            a && n.push(ji(ji({}, e), a));
          }
        }
        return r;
      }));
  }))();
}
var Co;
function wo() {
  return (wo = e(() => {
    Co = [];
  }))();
}
var To;
function Eo() {
  return (Eo = e(() => {
    (wo(),
      (To = function () {
        return Co.some(function (e) {
          return e.activeTargets.length > 0;
        });
      }));
  }))();
}
var Do;
function Oo() {
  return (Oo = e(() => {
    (wo(),
      (Do = function () {
        return Co.some(function (e) {
          return e.skippedTargets.length > 0;
        });
      }));
  }))();
}
var ko, Ao;
function jo() {
  return (jo = e(() => {
    ((ko = `ResizeObserver loop completed with undelivered notifications.`),
      (Ao = function () {
        var e;
        (typeof ErrorEvent == `function`
          ? (e = new ErrorEvent(`error`, { message: ko }))
          : ((e = document.createEvent(`Event`)),
            e.initEvent(`error`, !1, !1),
            (e.message = ko)),
          window.dispatchEvent(e));
      }));
  }))();
}
var Mo;
function No() {
  return (No = e(() => {
    (function (e) {
      ((e.BORDER_BOX = `border-box`),
        (e.CONTENT_BOX = `content-box`),
        (e.DEVICE_PIXEL_CONTENT_BOX = `device-pixel-content-box`));
    })((Mo ||= {}));
  }))();
}
var Po;
function Fo() {
  return (Fo = e(() => {
    Po = function (e) {
      return Object.freeze(e);
    };
  }))();
}
var Io;
function Lo() {
  return (Lo = e(() => {
    (Fo(),
      (Io = (function () {
        function e(e, t) {
          ((this.inlineSize = e), (this.blockSize = t), Po(this));
        }
        return e;
      })()));
  }))();
}
var Ro;
function zo() {
  return (zo = e(() => {
    (Fo(),
      (Ro = (function () {
        function e(e, t, n, r) {
          return (
            (this.x = e),
            (this.y = t),
            (this.width = n),
            (this.height = r),
            (this.top = this.y),
            (this.left = this.x),
            (this.bottom = this.top + this.height),
            (this.right = this.left + this.width),
            Po(this)
          );
        }
        return (
          (e.prototype.toJSON = function () {
            var e = this;
            return {
              x: e.x,
              y: e.y,
              top: e.top,
              right: e.right,
              bottom: e.bottom,
              left: e.left,
              width: e.width,
              height: e.height,
            };
          }),
          (e.fromRect = function (t) {
            return new e(t.x, t.y, t.width, t.height);
          }),
          e
        );
      })()));
  }))();
}
var Bo, Vo, Ho, Uo;
function Wo() {
  return (Wo = e(() => {
    ((Bo = function (e) {
      return e instanceof SVGElement && `getBBox` in e;
    }),
      (Vo = function (e) {
        if (Bo(e)) {
          var t = e.getBBox(),
            n = t.width,
            r = t.height;
          return !n && !r;
        }
        var i = e,
          a = i.offsetWidth,
          o = i.offsetHeight;
        return !(a || o || e.getClientRects().length);
      }),
      (Ho = function (e) {
        if (e instanceof Element) return !0;
        var t = e?.ownerDocument?.defaultView;
        return !!(t && e instanceof t.Element);
      }),
      (Uo = function (e) {
        switch (e.tagName) {
          case `INPUT`:
            if (e.type !== `image`) break;
          case `VIDEO`:
          case `AUDIO`:
          case `EMBED`:
          case `OBJECT`:
          case `CANVAS`:
          case `IFRAME`:
          case `IMG`:
            return !0;
        }
        return !1;
      }));
  }))();
}
var Go;
function Ko() {
  return (Ko = e(() => {
    Go = typeof window < `u` ? window : {};
  }))();
}
var qo, Jo, Yo, Xo, Zo, Qo, $o, es, ts;
function ns() {
  return (ns = e(() => {
    (No(),
      Lo(),
      zo(),
      Wo(),
      Fo(),
      Ko(),
      (qo = new WeakMap()),
      (Jo = /auto|scroll/),
      (Yo = /^tb|vertical/),
      (Xo = /msie|trident/i.test(Go.navigator && Go.navigator.userAgent)),
      (Zo = function (e) {
        return parseFloat(e || `0`);
      }),
      (Qo = function (e, t, n) {
        return (
          e === void 0 && (e = 0),
          t === void 0 && (t = 0),
          n === void 0 && (n = !1),
          new Io((n ? t : e) || 0, (n ? e : t) || 0)
        );
      }),
      ($o = Po({
        devicePixelContentBoxSize: Qo(),
        borderBoxSize: Qo(),
        contentBoxSize: Qo(),
        contentRect: new Ro(0, 0, 0, 0),
      })),
      (es = function (e, t) {
        if ((t === void 0 && (t = !1), qo.has(e) && !t)) return qo.get(e);
        if (Vo(e)) return (qo.set(e, $o), $o);
        var n = getComputedStyle(e),
          r = Bo(e) && e.ownerSVGElement && e.getBBox(),
          i = !Xo && n.boxSizing === `border-box`,
          a = Yo.test(n.writingMode || ``),
          o = !r && Jo.test(n.overflowY || ``),
          s = !r && Jo.test(n.overflowX || ``),
          c = r ? 0 : Zo(n.paddingTop),
          l = r ? 0 : Zo(n.paddingRight),
          u = r ? 0 : Zo(n.paddingBottom),
          d = r ? 0 : Zo(n.paddingLeft),
          f = r ? 0 : Zo(n.borderTopWidth),
          p = r ? 0 : Zo(n.borderRightWidth),
          m = r ? 0 : Zo(n.borderBottomWidth),
          h = r ? 0 : Zo(n.borderLeftWidth),
          g = d + l,
          _ = c + u,
          v = h + p,
          y = f + m,
          b = s ? e.offsetHeight - y - e.clientHeight : 0,
          x = o ? e.offsetWidth - v - e.clientWidth : 0,
          S = i ? g + v : 0,
          C = i ? _ + y : 0,
          w = r ? r.width : Zo(n.width) - S - x,
          T = r ? r.height : Zo(n.height) - C - b,
          E = w + g + x + v,
          ee = T + _ + b + y,
          D = Po({
            devicePixelContentBoxSize: Qo(
              Math.round(w * devicePixelRatio),
              Math.round(T * devicePixelRatio),
              a,
            ),
            borderBoxSize: Qo(E, ee, a),
            contentBoxSize: Qo(w, T, a),
            contentRect: new Ro(d, c, w, T),
          });
        return (qo.set(e, D), D);
      }),
      (ts = function (e, t, n) {
        var r = es(e, n),
          i = r.borderBoxSize,
          a = r.contentBoxSize,
          o = r.devicePixelContentBoxSize;
        switch (t) {
          case Mo.DEVICE_PIXEL_CONTENT_BOX:
            return o;
          case Mo.BORDER_BOX:
            return i;
          default:
            return a;
        }
      }));
  }))();
}
var rs;
function is() {
  return (is = e(() => {
    (ns(),
      Fo(),
      (rs = (function () {
        function e(e) {
          var t = es(e);
          ((this.target = e),
            (this.contentRect = t.contentRect),
            (this.borderBoxSize = Po([t.borderBoxSize])),
            (this.contentBoxSize = Po([t.contentBoxSize])),
            (this.devicePixelContentBoxSize = Po([
              t.devicePixelContentBoxSize,
            ])));
        }
        return e;
      })()));
  }))();
}
var as;
function os() {
  return (os = e(() => {
    (Wo(),
      (as = function (e) {
        if (Vo(e)) return 1 / 0;
        for (var t = 0, n = e.parentNode; n;) ((t += 1), (n = n.parentNode));
        return t;
      }));
  }))();
}
var ss;
function cs() {
  return (cs = e(() => {
    (wo(),
      is(),
      os(),
      ns(),
      (ss = function () {
        var e = 1 / 0,
          t = [];
        Co.forEach(function (n) {
          if (n.activeTargets.length !== 0) {
            var r = [];
            (n.activeTargets.forEach(function (t) {
              var n = new rs(t.target),
                i = as(t.target);
              (r.push(n),
                (t.lastReportedSize = ts(t.target, t.observedBox)),
                i < e && (e = i));
            }),
              t.push(function () {
                n.callback.call(n.observer, r, n.observer);
              }),
              n.activeTargets.splice(0, n.activeTargets.length));
          }
        });
        for (var n = 0, r = t; n < r.length; n++) (0, r[n])();
        return e;
      }));
  }))();
}
var ls;
function us() {
  return (us = e(() => {
    (wo(),
      os(),
      (ls = function (e) {
        Co.forEach(function (t) {
          (t.activeTargets.splice(0, t.activeTargets.length),
            t.skippedTargets.splice(0, t.skippedTargets.length),
            t.observationTargets.forEach(function (n) {
              n.isActive() &&
                (as(n.target) > e
                  ? t.activeTargets.push(n)
                  : t.skippedTargets.push(n));
            }));
        });
      }));
  }))();
}
var ds;
function fs() {
  return (fs = e(() => {
    (Eo(),
      Oo(),
      jo(),
      cs(),
      us(),
      (ds = function () {
        var e = 0;
        for (ls(e); To();) ((e = ss()), ls(e));
        return (Do() && Ao(), e > 0);
      }));
  }))();
}
var ps, ms, hs, gs;
function _s() {
  return (_s = e(() => {
    ((ms = []),
      (hs = function () {
        return ms.splice(0).forEach(function (e) {
          return e();
        });
      }),
      (gs = function (e) {
        if (!ps) {
          var t = 0,
            n = document.createTextNode(``);
          (new MutationObserver(function () {
            return hs();
          }).observe(n, { characterData: !0 }),
            (ps = function () {
              n.textContent = `${t ? t-- : t++}`;
            }));
        }
        (ms.push(e), ps());
      }));
  }))();
}
var vs;
function ys() {
  return (ys = e(() => {
    (_s(),
      (vs = function (e) {
        gs(function () {
          requestAnimationFrame(e);
        });
      }));
  }))();
}
var bs, xs, Ss, Cs, ws, Ts, Es, Ds, Os;
function ks() {
  return (ks = e(() => {
    (fs(),
      Ko(),
      ys(),
      (bs = 0),
      (xs = function () {
        return !!bs;
      }),
      (Ss = 250),
      (Cs = { attributes: !0, characterData: !0, childList: !0, subtree: !0 }),
      (ws = [
        `resize`,
        `load`,
        `transitionend`,
        `animationend`,
        `animationstart`,
        `animationiteration`,
        `keyup`,
        `keydown`,
        `mouseup`,
        `mousedown`,
        `mouseover`,
        `mouseout`,
        `blur`,
        `focus`,
      ]),
      (Ts = function (e) {
        return (e === void 0 && (e = 0), Date.now() + e);
      }),
      (Es = !1),
      (Ds = new ((function () {
        function e() {
          var e = this;
          ((this.stopped = !0),
            (this.listener = function () {
              return e.schedule();
            }));
        }
        return (
          (e.prototype.run = function (e) {
            var t = this;
            if ((e === void 0 && (e = Ss), !Es)) {
              Es = !0;
              var n = Ts(e);
              vs(function () {
                var r = !1;
                try {
                  r = ds();
                } finally {
                  if (((Es = !1), (e = n - Ts()), !xs())) return;
                  r ? t.run(1e3) : e > 0 ? t.run(e) : t.start();
                }
              });
            }
          }),
          (e.prototype.schedule = function () {
            (this.stop(), this.run());
          }),
          (e.prototype.observe = function () {
            var e = this,
              t = function () {
                return e.observer && e.observer.observe(document.body, Cs);
              };
            document.body ? t() : Go.addEventListener(`DOMContentLoaded`, t);
          }),
          (e.prototype.start = function () {
            var e = this;
            this.stopped &&
              ((this.stopped = !1),
              (this.observer = new MutationObserver(this.listener)),
              this.observe(),
              ws.forEach(function (t) {
                return Go.addEventListener(t, e.listener, !0);
              }));
          }),
          (e.prototype.stop = function () {
            var e = this;
            this.stopped ||=
              (this.observer && this.observer.disconnect(),
              ws.forEach(function (t) {
                return Go.removeEventListener(t, e.listener, !0);
              }),
              !0);
          }),
          e
        );
      })())()),
      (Os = function (e) {
        (!bs && e > 0 && Ds.start(), (bs += e), !bs && Ds.stop());
      }));
  }))();
}
var As, js;
function Ms() {
  return (Ms = e(() => {
    (No(),
      ns(),
      Wo(),
      (As = function (e) {
        return !Bo(e) && !Uo(e) && getComputedStyle(e).display === `inline`;
      }),
      (js = (function () {
        function e(e, t) {
          ((this.target = e),
            (this.observedBox = t || Mo.CONTENT_BOX),
            (this.lastReportedSize = { inlineSize: 0, blockSize: 0 }));
        }
        return (
          (e.prototype.isActive = function () {
            var e = ts(this.target, this.observedBox, !0);
            return (
              As(this.target) && (this.lastReportedSize = e),
              this.lastReportedSize.inlineSize !== e.inlineSize ||
                this.lastReportedSize.blockSize !== e.blockSize
            );
          }),
          e
        );
      })()));
  }))();
}
var Ns;
function Ps() {
  return (Ps = e(() => {
    Ns = (function () {
      function e(e, t) {
        ((this.activeTargets = []),
          (this.skippedTargets = []),
          (this.observationTargets = []),
          (this.observer = e),
          (this.callback = t));
      }
      return e;
    })();
  }))();
}
var Fs, Is, Ls;
function Rs() {
  return (Rs = e(() => {
    (ks(),
      Ms(),
      Ps(),
      wo(),
      (Fs = new WeakMap()),
      (Is = function (e, t) {
        for (var n = 0; n < e.length; n += 1) if (e[n].target === t) return n;
        return -1;
      }),
      (Ls = (function () {
        function e() {}
        return (
          (e.connect = function (e, t) {
            var n = new Ns(e, t);
            Fs.set(e, n);
          }),
          (e.observe = function (e, t, n) {
            var r = Fs.get(e),
              i = r.observationTargets.length === 0;
            Is(r.observationTargets, t) < 0 &&
              (i && Co.push(r),
              r.observationTargets.push(new js(t, n && n.box)),
              Os(1),
              Ds.schedule());
          }),
          (e.unobserve = function (e, t) {
            var n = Fs.get(e),
              r = Is(n.observationTargets, t),
              i = n.observationTargets.length === 1;
            r >= 0 &&
              (i && Co.splice(Co.indexOf(n), 1),
              n.observationTargets.splice(r, 1),
              Os(-1));
          }),
          (e.disconnect = function (e) {
            var t = this,
              n = Fs.get(e);
            (n.observationTargets.slice().forEach(function (n) {
              return t.unobserve(e, n.target);
            }),
              n.activeTargets.splice(0, n.activeTargets.length));
          }),
          e
        );
      })()));
  }))();
}
var zs;
function Bs() {
  return (Bs = e(() => {
    (Rs(),
      Wo(),
      (zs = (function () {
        function e(e) {
          if (arguments.length === 0)
            throw TypeError(
              `Failed to construct 'ResizeObserver': 1 argument required, but only 0 present.`,
            );
          if (typeof e != `function`)
            throw TypeError(
              `Failed to construct 'ResizeObserver': The callback provided as parameter 1 is not a function.`,
            );
          Ls.connect(this, e);
        }
        return (
          (e.prototype.observe = function (e, t) {
            if (arguments.length === 0)
              throw TypeError(
                `Failed to execute 'observe' on 'ResizeObserver': 1 argument required, but only 0 present.`,
              );
            if (!Ho(e))
              throw TypeError(
                `Failed to execute 'observe' on 'ResizeObserver': parameter 1 is not of type 'Element`,
              );
            Ls.observe(this, e, t);
          }),
          (e.prototype.unobserve = function (e) {
            if (arguments.length === 0)
              throw TypeError(
                `Failed to execute 'unobserve' on 'ResizeObserver': 1 argument required, but only 0 present.`,
              );
            if (!Ho(e))
              throw TypeError(
                `Failed to execute 'unobserve' on 'ResizeObserver': parameter 1 is not of type 'Element`,
              );
            Ls.unobserve(this, e);
          }),
          (e.prototype.disconnect = function () {
            Ls.disconnect(this);
          }),
          (e.toString = function () {
            return `function ResizeObserver () { [polyfill code] }`;
          }),
          e
        );
      })()));
  }))();
}
function Vs() {
  return (Vs = e(() => {
    (Bs(), is());
  }))();
}
function Hs(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
function Us(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = Hs(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (r = 0; r < a.length; r++)
      ((n = a[r]),
        t.indexOf(n) === -1 &&
          {}.propertyIsEnumerable.call(e, n) &&
          (i[n] = e[n]));
  }
  return i;
}
function Ws(e) {
  '@babel/helpers - typeof';
  return (
    (Ws =
      typeof Symbol == `function` && typeof Symbol.iterator == `symbol`
        ? function (e) {
            return typeof e;
          }
        : function (e) {
            return e &&
              typeof Symbol == `function` &&
              e.constructor === Symbol &&
              e !== Symbol.prototype
              ? `symbol`
              : typeof e;
          }),
    Ws(e)
  );
}
function Gs(e, t) {
  if (Ws(e) != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t);
    if (Ws(r) != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function Ks(e) {
  var t = Gs(e, `string`);
  return Ws(t) == `symbol` ? t : t + ``;
}
function Y(e, t, n) {
  return (
    (t = Ks(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function qs(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function Js(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? qs(Object(n), !0).forEach(function (t) {
          Y(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : qs(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function Ys({
  editor: e,
  scheduleOnDOMSelectionChange: t,
  onDOMSelectionChange: n,
}) {
  let r = !1,
    i = !1,
    a = null,
    o = null,
    s = null,
    c = 0,
    l = 0,
    u = !1,
    d = !1,
    f = 0,
    p = !1,
    m = () => {
      let t = Ra.get(e);
      if ((Ra.delete(e), t)) {
        let { selection: n } = e,
          r = Si(e, t);
        !r || (n && F.equals(r, n)) || W.select(e, r);
      }
    },
    h = () => {
      let { children: t } = e;
      if ((g(), d && e.children === t)) {
        var n;
        (n = za.get(e)) == null || n();
      }
      d = !1;
    },
    g = () => {
      let t = La.get(e);
      if ((La.delete(e), t)) {
        if (t.at) {
          let n = B.isPoint(t.at) ? xi(e, t.at) : Si(e, t.at);
          if (!n) return;
          let r = z.range(e, n);
          (e.selection && F.equals(e.selection, r)) || W.select(e, n);
        }
        t.run();
      }
    },
    _ = () => {
      if (!ja.get(e) || u) return !1;
      try {
        let t = Z.toDOMNode(e, e),
          { activeElement: n } = Z.getWindow(e).document;
        if (n !== t && !t.contains(n)) return !1;
      } catch {}
      return Date.now() - c < kc;
    },
    v = () => {
      var t;
      return !!(
        (t = G.get(e)) != null &&
        t.some(({ path: t }) => {
          try {
            return L.leaf(e, t).text.length === 0;
          } catch {
            return !1;
          }
        })
      );
    },
    y = () => v() || (O() && Fa.get(e) !== void 0),
    b = () => {
      if (
        ((o &&= (clearTimeout(o), null)),
        (s &&= (clearTimeout(s), null)),
        !i && _() && y())
      ) {
        o = setTimeout(b, Ac);
        return;
      }
      if (!O() && !D()) {
        m();
        return;
      }
      (r || ((r = !0), setTimeout(() => (r = !1))), D() && (r = `action`));
      let a =
        e.selection && z.rangeRef(e, e.selection, { affinity: `forward` });
      (Ia.set(e, e.marks), La.get(e), G.get(e));
      let c = O(),
        l;
      for (; (l = (u = G.get(e))?.[0]);) {
        var u;
        let i = Fa.get(e);
        (i !== void 0 && (Fa.delete(e), (e.marks = i)),
          i && p === !1 && (p = null));
        let o = bi(l);
        ((e.selection && F.equals(e.selection, o)) || W.select(e, o),
          l.diff.text ? z.insertText(e, l.diff.text) : z.deleteFragment(e),
          G.set(
            e,
            G.get(e)?.filter(({ id: e }) => e !== l.id),
          ),
          mi(e, l) ||
            ((c = !1),
            La.delete(e),
            Ia.delete(e),
            (r = `action`),
            Ra.delete(e),
            t.cancel(),
            n.cancel(),
            a?.unref()));
      }
      let d = a?.unref();
      if (
        (!d ||
          Ra.get(e) ||
          (e.selection && F.equals(d, e.selection)) ||
          W.select(e, d),
        D())
      ) {
        h();
        return;
      }
      (c && t(), t.flush(), n.flush(), m());
      let f = Ia.get(e);
      (Ia.delete(e),
        f !== void 0 && f !== e.marks && ((e.marks = f), e.onChange()));
    },
    x = () => {
      if (!r && _() && y()) {
        i = !0;
        try {
          b();
        } finally {
          i = !1;
        }
      }
    },
    S = (t) => {
      (a && clearTimeout(a),
        y() && !r
          ? (wc.flushSync(() => {
              (ja.set(e, !1), b());
            }),
            w())
          : (a = setTimeout(() => {
              if ((ja.set(e, !1), b(), u)) {
                var t;
                (t = za.get(e)) == null || t();
              }
              w();
            }, Dc)));
    },
    C = (t) => {
      (ja.set(e, !0),
        (c = Date.now()),
        (u = !1),
        (a &&= (clearTimeout(a), null)));
    },
    w = (t = !1) => {
      let n = wa.get(e);
      n &&
        (O() || t
          ? (n.style.display = `none`)
          : n.style.removeProperty(`display`));
    },
    T = (t, n) => {
      let r = G.get(e) ?? [];
      G.set(e, r);
      let i = L.leaf(e, t),
        a = r.findIndex((e) => P.equals(e.path, t));
      if (a < 0) {
        (vi(i.text, n) && r.push({ path: t, diff: n, id: f++ }), w());
        return;
      }
      let o = yi(i.text, r[a].diff, n);
      o ? (r[a] = Js(Js({}, r[a]), {}, { diff: o })) : (r.splice(a, 1), w());
    },
    E = (r, { at: i } = {}) => {
      ((p = !1),
        Ra.delete(e),
        t.cancel(),
        n.cancel(),
        D() && b(),
        s && clearTimeout(s),
        La.set(e, { at: i, run: r }),
        (s = setTimeout(b)));
    },
    ee = (t) => {
      o &&= (clearTimeout(o), null);
      let n = ya.get(e),
        { inputType: r } = t,
        i = oa && r === `insertText` && Date.now() - l < Dc;
      if (
        (r === `insertText` && (l = Date.now()),
        r === `insertCompositionText` || r === `deleteCompositionText`)
      ) {
        if (((c = Date.now()), t.data)) u = !1;
        else {
          u = !0;
          let t = G.get(e);
          t != null &&
            t.length &&
            t.every(({ path: t }) => {
              try {
                return L.leaf(e, t).text.length === 0;
              } catch {
                return !1;
              }
            }) &&
            (G.set(e, []), Ra.delete(e));
        }
      }
      let a = null,
        s = t.dataTransfer || t.data || void 0;
      p !== !1 &&
        r !== `insertText` &&
        r !== `insertCompositionText` &&
        (p = !1);
      let [d] = t.getTargetRanges(),
        f = !!d && !Z.hasDOMNode(e, d.startContainer);
      d &&
        !n &&
        (a = Z.toSlateRange(e, d, { exactMatch: !1, suppressThrow: !0 }));
      let m = Z.getWindow(e).getSelection();
      if (
        (!a &&
          m &&
          !n &&
          ((d = m),
          (a = Z.toSlateRange(e, m, { exactMatch: !1, suppressThrow: !0 }))),
        (a ??= e.selection),
        !a)
      )
        return;
      let h = !0;
      if (r.startsWith(`delete`)) {
        let t = r.endsWith(`Backward`) ? `backward` : `forward`,
          [n, i] = F.edges(a),
          [o, s] = z.leaf(e, n.path);
        if (F.isExpanded(a) && o.text.length === n.offset && i.offset === 0) {
          let r = z.next(e, { at: n.path, match: L.isText });
          r &&
            P.equals(r[1], i.path) &&
            (t === `backward`
              ? ((a = { anchor: i, focus: i }), (n = i), ([o, s] = r))
              : ((a = { anchor: n, focus: n }), (i = n)));
        }
        let c = { text: ``, start: n.offset, end: i.offset },
          l = G.get(e)?.find((e) => P.equals(e.path, s)),
          u = l ? [l.diff, c] : [c];
        if ((hi(o.text, ...u).length === 0 && (h = !1), F.isExpanded(a))) {
          if (h && P.equals(a.anchor.path, a.focus.path)) {
            let t = { path: a.anchor.path, offset: n.offset },
              o = z.range(e, t, t);
            (j(o),
              T(a.anchor.path, { text: ``, end: i.offset, start: n.offset }),
              r === `deleteContentBackward` && re());
            return;
          }
          return E(() => z.deleteFragment(e, { direction: t }), { at: a });
        }
      }
      switch (r) {
        case `deleteByComposition`:
        case `deleteByCut`:
        case `deleteByDrag`:
          return E(() => z.deleteFragment(e), { at: a });
        case `deleteContent`:
        case `deleteContentForward`: {
          let { anchor: t } = a;
          if (h && F.isCollapsed(a)) {
            let n = L.leaf(e, t.path);
            if (t.offset < n.text.length)
              return T(t.path, {
                text: ``,
                start: t.offset,
                end: t.offset + 1,
              });
          }
          return E(() => z.deleteForward(e), { at: a });
        }
        case `deleteContentBackward`: {
          var g;
          let { anchor: t } = a,
            n = zi(d) ? d.isCollapsed : !!((g = d) != null && g.collapsed);
          if (h && n && F.isCollapsed(a) && t.offset > 0) {
            (T(t.path, { text: ``, start: t.offset - 1, end: t.offset }), re());
            return;
          }
          return E(() => z.deleteBackward(e), { at: a });
        }
        case `deleteEntireSoftLine`:
          return E(
            () => {
              (z.deleteBackward(e, { unit: `line` }),
                z.deleteForward(e, { unit: `line` }));
            },
            { at: a },
          );
        case `deleteHardLineBackward`:
          return E(() => z.deleteBackward(e, { unit: `block` }), { at: a });
        case `deleteSoftLineBackward`:
          return E(() => z.deleteBackward(e, { unit: `line` }), { at: a });
        case `deleteHardLineForward`:
          return E(() => z.deleteForward(e, { unit: `block` }), { at: a });
        case `deleteSoftLineForward`:
          return E(() => z.deleteForward(e, { unit: `line` }), { at: a });
        case `deleteWordBackward`:
          return E(() => z.deleteBackward(e, { unit: `word` }), { at: a });
        case `deleteWordForward`:
          return E(() => z.deleteForward(e, { unit: `word` }), { at: a });
        case `insertLineBreak`:
          return E(() => z.insertSoftBreak(e), { at: a });
        case `insertParagraph`:
          return E(() => z.insertBreak(e), { at: a });
        case `insertCompositionText`:
        case `deleteCompositionText`:
        case `insertFromComposition`:
        case `insertFromDrop`:
        case `insertFromPaste`:
        case `insertFromYank`:
        case `insertReplacementText`:
        case `insertText`: {
          if (jc(s)) return E(() => Z.insertData(e, s), { at: a });
          let n = s ?? ``;
          if (
            (Fa.get(e) && (n = n.replace(`﻿`, ``)),
            i && e.selection && !F.equals(a, e.selection))
          )
            return (t.preventDefault(), E(() => z.insertText(e, n)));
          if (f && F.isCollapsed(a))
            return (
              t.preventDefault(),
              E(() => z.insertText(e, n), { at: Mc(e, a.anchor, n) ?? a })
            );
          if (
            (r === `insertText` && /.*\n.*\n$/.test(n) && (n = n.slice(0, -1)),
            n.includes(`
`))
          )
            return E(
              () => {
                let t = n.split(`
`);
                t.forEach((n, r) => {
                  (n && z.insertText(e, n),
                    r !== t.length - 1 && z.insertSoftBreak(e));
                });
              },
              { at: a },
            );
          if (
            r === `insertText` &&
            !Z.isComposing(e) &&
            F.isCollapsed(a) &&
            typeof z.insertionPoint == `function` &&
            !V.equals(z.insertionPoint(e, a.anchor), a.anchor)
          ) {
            let r = zi(d) ? d.anchorNode : d?.startContainer,
              i =
                Ri(r) && r.nodeType === 3
                  ? { node: r, text: r.textContent }
                  : null;
            return (
              t.preventDefault(),
              E(
                () => {
                  (i &&
                    i.node.isConnected &&
                    i.node.textContent !== i.text &&
                    (i.node.textContent = i.text),
                    z.insertText(e, n));
                },
                { at: a },
              )
            );
          }
          if (P.equals(a.anchor.path, a.focus.path)) {
            let [t, i] = F.edges(a),
              o = { start: t.offset, end: i.offset, text: n };
            if (n && p && r === `insertCompositionText`) {
              let e = p.start + p.text.search(/\S|$/);
              o.start + o.text.search(/\S|$/) === e + 1 &&
              o.end === p.start + p.text.length
                ? (--o.start, (p = null), re())
                : (p = !1);
            } else
              p =
                r === `insertText`
                  ? p === null
                    ? o
                    : p &&
                        F.isCollapsed(a) &&
                        p.end + p.text.length === t.offset
                      ? Js(Js({}, p), {}, { text: p.text + n })
                      : !1
                  : !1;
            if (h) {
              let r = e.selection;
              if ((T(t.path, o), r)) {
                let e = { path: t.path, offset: t.offset + n.length };
                E(() => {}, { at: e });
              }
              return;
            }
          }
          return E(() => z.insertText(e, n), { at: a });
        }
      }
    },
    D = () => !!La.get(e),
    O = () => {
      var t;
      return !!((t = G.get(e)) != null && t.length);
    },
    k = () => D() || O(),
    A = () => r,
    j = (t) => {
      (Ra.set(e, t), (o &&= (clearTimeout(o), null)));
      let { selection: n } = e;
      if (!t) return;
      let r = !n || !P.equals(n.anchor.path, t.anchor.path),
        i =
          !n ||
          !P.equals(n.anchor.path.slice(0, -1), t.anchor.path.slice(0, -1));
      (((r && p) || i) && (p = !1), (r || O()) && (o = setTimeout(b, Oc)));
    },
    te = () => {
      (D() || !O()) && b();
    },
    ne = (e) => {
      O() || (w(!0), setTimeout(w));
    },
    re = () => {
      D() || (s && clearTimeout(s), (s = setTimeout(b)));
    };
  return {
    flush: b,
    flushDeferredDiffs: x,
    scheduleFlush: re,
    hasPendingDiffs: O,
    hasPendingAction: D,
    hasPendingChanges: k,
    isFlushing: A,
    handleUserSelect: j,
    handleCompositionEnd: S,
    handleCompositionStart: C,
    handleDOMBeforeInput: ee,
    handleKeyDown: ne,
    handleDomMutations: (t) => {
      var n;
      O() ||
        (t.some((n) => Xi(e, n, t)) &&
          (D() ? (d = !0) : (n = za.get(e)) == null || n()));
    },
    handleInput: te,
  };
}
function Xs() {
  let e = (0, X.useRef)(!1);
  return (
    (0, X.useEffect)(
      () => (
        (e.current = !0),
        () => {
          e.current = !1;
        }
      ),
      [],
    ),
    e.current
  );
}
function Zs(e, t, n) {
  let [r] = (0, X.useState)(() => new MutationObserver(t));
  (Pc(() => {
    r.takeRecords();
  }),
    (0, X.useEffect)(() => {
      if (!e.current)
        throw Error('Failed to attach MutationObserver, `node` is undefined');
      return (r.observe(e.current, n), () => r.disconnect());
    }, [r, e, n]));
}
function Qs(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function $s(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? Qs(Object(n), !0).forEach(function (t) {
          Y(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : Qs(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function ec(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function tc(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? ec(Object(n), !0).forEach(function (t) {
          Y(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : ec(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function nc(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function rc(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? nc(Object(n), !0).forEach(function (t) {
          Y(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : nc(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function ic(e, t) {
  e.current && (e.current.disconnect(), t && (e.current = null));
}
function ac(e) {
  e.current &&= (clearTimeout(e.current), null);
}
function oc(e, t) {
  let [, n] = (0, X.useReducer)((e) => e + 1, 0),
    r = (0, X.useRef)(void 0),
    i = (0, X.useRef)(() => null),
    a = (0, X.useRef)(null),
    o;
  try {
    if (e !== i.current || r.current) {
      let n = e();
      o = t(a.current, n) ? a.current : n;
    } else o = a.current;
  } catch (e) {
    throw (
      r.current &&
        sc(e) &&
        (e.message += `\nThe error may be correlated with this previous error:\n${r.current.stack}\n\n`),
      e
    );
  }
  ((i.current = e), (a.current = o), (r.current = void 0));
  let s = (0, X.useCallback)(() => {
    try {
      let e = i.current();
      if (t(a.current, e)) return;
      a.current = e;
    } catch (e) {
      e instanceof Error ? (r.current = e) : (r.current = Error(String(e)));
    }
    n();
  }, []);
  return [o, s];
}
function sc(e) {
  return e instanceof Error;
}
function cc(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function lc(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? cc(Object(n), !0).forEach(function (t) {
          Y(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : cc(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function uc(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function dc(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? uc(Object(n), !0).forEach(function (t) {
          Y(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : uc(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function fc(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function pc(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? fc(Object(n), !0).forEach(function (t) {
          Y(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : fc(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function mc(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function hc(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? mc(Object(n), !0).forEach(function (t) {
          Y(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : mc(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function gc() {
  let e = (0, X.useRef)(new Set()),
    t = (0, X.useRef)(new Set()),
    n = (0, X.useCallback)(() => {
      e.current.forEach((e) => e());
    }, []),
    r = (0, X.useCallback)(() => {
      (t.current.forEach((e) => e()), t.current.clear());
    }, []),
    i = (0, X.useCallback)((n, { deferred: r = !1 } = {}) => {
      let i = r ? () => t.current.add(n) : n;
      return (
        e.current.add(i),
        () => {
          e.current.delete(i);
        }
      );
    }, []);
  return {
    selectorContext: (0, X.useMemo)(
      () => ({ addEventListener: i, flushDeferred: r }),
      [i, r],
    ),
    onChange: n,
  };
}
function _c() {
  let { flushDeferred: e } = (0, X.useContext)(Tl);
  Pc(e);
}
function vc() {
  let e = Ec(),
    t = (0, X.useRef)(!1),
    n = (0, X.useRef)(0),
    r = (0, X.useCallback)(() => {
      if (t.current) return;
      t.current = !0;
      let r = Z.getWindow(e);
      (r.cancelAnimationFrame(n.current),
        (n.current = r.requestAnimationFrame(() => {
          t.current = !1;
        })));
    }, [e]);
  return (
    (0, X.useEffect)(() => () => cancelAnimationFrame(n.current), []),
    { receivedUserInput: t, onUserInput: r }
  );
}
function yc(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function bc(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? yc(Object(n), !0).forEach(function (t) {
          Y(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : yc(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
var xc,
  Sc,
  Cc,
  X,
  wc,
  Tc,
  Ec,
  Z,
  Dc,
  Oc,
  kc,
  Ac,
  jc,
  Mc,
  Nc,
  Pc,
  Fc,
  Ic,
  Lc,
  Rc,
  zc,
  Bc,
  Vc,
  Hc,
  Uc,
  Wc,
  Gc,
  Kc,
  qc,
  Jc,
  Yc,
  Xc,
  Zc,
  Qc,
  $c,
  el,
  tl,
  nl,
  rl,
  il,
  al,
  ol,
  sl,
  cl,
  ll,
  ul,
  dl,
  fl,
  pl,
  ml,
  hl,
  gl,
  _l,
  vl,
  yl,
  bl,
  xl,
  Sl,
  Cl,
  wl,
  Tl,
  El,
  Dl,
  Ol,
  kl,
  Al,
  jl,
  Ml,
  Nl,
  Pl,
  Fl,
  Il,
  Ll,
  Rl,
  zl,
  Bl,
  Vl,
  Hl,
  Ul,
  Wl,
  Gl,
  Kl,
  ql,
  Jl,
  Yl,
  Xl,
  Zl,
  Ql,
  $l,
  eu,
  tu,
  nu,
  ru,
  iu,
  au,
  Q,
  ou,
  su,
  cu,
  lu,
  uu,
  du,
  fu,
  pu,
  mu;
function hu() {
  return (hu = e(() => {
    ((xc = t(Jr())),
      (Sc = t(d())),
      (Cc = t(f())),
      (X = t(o())),
      ii(),
      qr(),
      So(),
      (wc = t(a())),
      Vs(),
      (Tc = (0, X.createContext)(null)),
      (Ec = () => {
        let e = (0, X.useContext)(Tc);
        if (!e)
          throw Error(
            "The `useSlateStatic` hook must be used inside the <Slate> component's context.",
          );
        return e;
      }),
      (Z = K),
      (Dc = 25),
      (Oc = 200),
      (kc = 5e3),
      (Ac = 50),
      (jc = (e) => e?.constructor.name === `DataTransfer`),
      (Mc = (e, t, n) => {
        let r = z.before(e, t, { unit: `word` });
        if (!r || !P.equals(r.path, t.path)) return null;
        let i = z.string(e, { anchor: r, focus: t });
        return !/\s/.test(i) && n[0]?.toLowerCase() === i[0].toLowerCase()
          ? { anchor: r, focus: t }
          : null;
      }),
      (Nc = new WeakMap()),
      (Pc = ha ? X.useLayoutEffect : X.useEffect),
      (Fc = [`node`]),
      (Ic = { subtree: !0, childList: !0, characterData: !0 }),
      (Lc = aa
        ? (e) => {
            let { node: t } = e,
              n = Us(e, Fc);
            if (!aa) return null;
            let r = Ec(),
              i = Xs(),
              [a] = (0, X.useState)(() => Ys($s({ editor: r }, n)));
            return (
              Zs(t, a.handleDomMutations, Ic),
              Pa.set(r, a.scheduleFlush),
              Nc.set(r, a.flushDeferredDiffs),
              i && a.flush(),
              a
            );
          }
        : () => null),
      (Rc = (e) => {
        let { isLast: t, leaf: n, parent: r, text: i } = e,
          a = Ec(),
          o = Z.findPath(a, i),
          s = P.parent(o),
          c = !!n[Va];
        return a.isVoid(r)
          ? X.createElement(Vc, { length: L.string(r).length })
          : n.text === `` &&
              r.children[r.children.length - 1] === i &&
              !a.isInline(r) &&
              z.string(a, s) === ``
            ? X.createElement(Vc, { isLineBreak: !0, isMarkPlaceholder: c })
            : n.text === ``
              ? X.createElement(Vc, { isMarkPlaceholder: c })
              : t &&
                  n.text.slice(-1) ===
                    `
`
                ? X.createElement(zc, { isTrailing: !0, text: n.text })
                : X.createElement(zc, { text: n.text });
      }),
      (zc = (e) => {
        let { text: t, isTrailing: n = !1 } = e,
          r = Ec(),
          i = (0, X.useRef)(null),
          a = () =>
            `${t ?? ``}${
              n
                ? `
`
                : ``
            }`,
          [o] = (0, X.useState)(a);
        return (
          Pc(() => {
            let e = a();
            if (i.current && i.current.textContent !== e) {
              if (aa && ja.get(r)) {
                let e = Z.getWindow(r).getSelection()?.anchorNode;
                if (e && i.current.contains(e)) return;
              }
              i.current.textContent = e;
            }
            if (oa) {
              var o;
              (o = i.current) == null ||
                o.toggleAttribute(`data-slate-trailing`, n);
            }
            let s = i.current?.firstChild;
            oa &&
              n &&
              i.current?.childNodes.length === 1 &&
              s?.nodeType === 3 &&
              s.splitText(t.length);
          }),
          X.createElement(Bc, { ref: i }, o)
        );
      }),
      (Bc = (0, X.memo)(
        (0, X.forwardRef)((e, t) =>
          X.createElement(
            `span`,
            { 'data-slate-string': !0, ref: t },
            e.children,
          ),
        ),
      )),
      (Vc = (e) => {
        let {
            length: t = 0,
            isLineBreak: n = !1,
            isMarkPlaceholder: r = !1,
          } = e,
          i = {
            'data-slate-zero-width': n ? `n` : `z`,
            'data-slate-length': t,
          };
        return (
          r && (i[`data-slate-mark-placeholder`] = !0),
          X.createElement(
            `span`,
            tc({}, i),
            `﻿`,
            n ? X.createElement(`br`, null) : null,
          )
        );
      }),
      (Hc = (e, t) => {
        let n = Object.keys(e).filter((e) => e !== `children`),
          r = Object.keys(t).filter((e) => e !== `children`);
        return n.length === r.length && n.every((n) => n in t && e[n] === t[n]);
      }),
      (Uc = (e, t) => e.children[e.children.length - 1] === t),
      (Wc = (e, t, n, r) =>
        e === t ||
        (Hc(e, t) &&
          Uc(e, n) === Uc(t, r) &&
          (r.text !== `` || (L.string(e) === ``) == (L.string(t) === ``)))),
      (Gc = aa ? 300 : 0),
      (Kc = (e) => X.createElement(Yc, rc({}, e))),
      (qc = (e) => {
        let {
            leaf: t,
            isLast: n,
            text: r,
            parent: i,
            renderPlaceholder: a,
            renderLeaf: o = Kc,
            leafPosition: s,
          } = e,
          c = Ec(),
          l = (0, X.useRef)(null),
          u = (0, X.useRef)(null),
          [d, f] = (0, X.useState)(!1),
          p = (0, X.useRef)(null),
          m = (0, X.useCallback)(
            (e) => {
              if ((ic(l, e == null), e == null)) {
                var n;
                (wa.delete(c),
                  (n = t.onPlaceholderResize) == null || n.call(t, null));
              } else {
                if ((wa.set(c, e), !l.current)) {
                  let n = window.ResizeObserver || zs;
                  l.current = new n(() => {
                    var n;
                    (n = t.onPlaceholderResize) == null || n.call(t, e);
                  });
                }
                (l.current.observe(e), (u.current = e));
              }
            },
            [u, t, c],
          ),
          h = X.createElement(Rc, { isLast: n, leaf: t, parent: i, text: r }),
          g = !!t[Ba];
        if (
          ((0, X.useEffect)(
            () => (
              g
                ? (p.current ||= setTimeout(() => {
                    (f(!0), (p.current = null));
                  }, Gc))
                : (ac(p), f(!1)),
              () => ac(p)
            ),
            [g, f],
          ),
          g && d)
        ) {
          let e = {
            children: t.placeholder,
            attributes: {
              'data-slate-placeholder': !0,
              'aria-hidden': !0,
              style: {
                position: `absolute`,
                top: 0,
                pointerEvents: `none`,
                width: `100%`,
                maxWidth: `100%`,
                display: `block`,
                opacity: `0.333`,
                userSelect: `none`,
                WebkitUserSelect: `none`,
                textDecoration: `none`,
                WebkitUserModify: sa ? `inherit` : void 0,
              },
              contentEditable: !1,
              ref: m,
            },
          };
          h = X.createElement(X.Fragment, null, h, a(e));
        }
        return o({
          attributes: { 'data-slate-leaf': !0 },
          children: h,
          leaf: t,
          text: r,
          leafPosition: s,
        });
      }),
      (Jc = X.memo(
        qc,
        (e, t) =>
          Wc(e.parent, t.parent, e.text, t.text) &&
          t.isLast === e.isLast &&
          t.renderLeaf === e.renderLeaf &&
          t.renderPlaceholder === e.renderPlaceholder &&
          t.text === e.text &&
          U.equals(t.leaf, e.leaf) &&
          t.leaf[Ba] === e.leaf[Ba],
      )),
      (Yc = (e) => {
        let { attributes: t, children: n } = e;
        return X.createElement(`span`, rc({}, t), n);
      }),
      (Xc = (0, X.createContext)({})),
      (Zc = (e, t) => {
        let n = Ec(),
          { decorate: r, addEventListener: i } = (0, X.useContext)(Xc),
          [a, o] = oc(
            () => {
              let t = Z.findPath(n, e),
                i = r([e, t]);
              if (L.isText(e)) {
                let e = z.range(n, t);
                return i.flatMap((t) => {
                  let n = F.intersection(t, e);
                  return n ? [n] : [];
                });
              }
              return i;
            },
            L.isText(e) ? bo : yo,
          );
        return (
          Pc(() => {
            let e = i(o);
            return (o(), e);
          }, [i, o]),
          (0, X.useMemo)(() => [...a, ...t], [a, t])
        );
      }),
      (Qc = (e) => {
        let [, t] = (0, X.useReducer)((e) => e + 1, 0),
          n = (0, X.useRef)(new Set()),
          r = (0, X.useRef)(!1),
          i = (0, X.useRef)(e);
        Pc(() => {
          ((i.current = e),
            n.current.forEach((e) => e()),
            r.current ? t() : (r.current = !0));
        }, [e]);
        let a = (0, X.useCallback)((e) => i.current(e), []),
          o = (0, X.useCallback)(
            (e) => (
              n.current.add(e),
              () => {
                n.current.delete(e);
              }
            ),
            [],
          );
        return (0, X.useMemo)(
          () => ({ decorate: a, addEventListener: o }),
          [a, o],
        );
      }),
      ($c = (e) => X.createElement(nl, lc({}, e))),
      (el = (e) => {
        let {
            decorations: t,
            isLast: n,
            parent: r,
            renderPlaceholder: i,
            renderLeaf: a,
            renderText: o = $c,
            text: s,
          } = e,
          c = Ec(),
          l = (0, X.useRef)(null),
          u = Zc(s, t),
          d = U.decorations(s, u),
          f = Z.findKey(c, s),
          p = [];
        for (let e = 0; e < d.length; e++) {
          let { leaf: t, position: o } = d[e];
          p.push(
            X.createElement(Jc, {
              isLast: n && e === d.length - 1,
              key: `${f.id}-${e}`,
              renderPlaceholder: i,
              leaf: t,
              leafPosition: o,
              text: s,
              parent: r,
              renderLeaf: a,
            }),
          );
        }
        return o({
          text: s,
          children: p,
          attributes: {
            'data-slate-node': `text`,
            ref: (0, X.useCallback)(
              (e) => {
                let t = Oa.get(c);
                (e
                  ? (t?.set(f, e), Ea.set(s, e), Ta.set(e, s))
                  : (t?.delete(f),
                    Ea.delete(s),
                    l.current && Ta.delete(l.current)),
                  (l.current = e));
              },
              [l, c, f, s],
            ),
          },
        });
      }),
      (tl = X.memo(
        el,
        (e, t) =>
          Wc(e.parent, t.parent, e.text, t.text) &&
          t.isLast === e.isLast &&
          t.renderText === e.renderText &&
          t.renderLeaf === e.renderLeaf &&
          t.renderPlaceholder === e.renderPlaceholder &&
          t.text === e.text &&
          bo(t.decorations, e.decorations),
      )),
      (nl = (e) => {
        let { attributes: t, children: n } = e;
        return X.createElement(`span`, lc({}, t), n);
      }),
      (rl = (e) => {
        for (let t of e) {
          let e = (0, xc.default)(L.string(t));
          if (e !== `neutral`) return e;
        }
      }),
      (il = (e) => {
        let t = xa.get(e),
          n = ba.get(e);
        if (!t || n === void 0) return;
        let r = t.children.slice(0, n).reverse(),
          i = t.children.slice(n + 1);
        return rl(r) ?? rl(i);
      }),
      (al = (e, t) =>
        z.isVoid(e, t) ? [L.texts(t).next().value[0]] : t.children),
      (ol = (e, t) => al(e, t).findIndex((e) => !Ea.has(e))),
      (sl = (e) => X.createElement(ul, dc({}, e))),
      (cl = (e) => {
        let {
            decorations: t,
            element: n,
            renderElement: r = sl,
            renderChunk: i,
            renderPlaceholder: a,
            renderLeaf: o,
            renderText: s,
          } = e,
          c = Ec(),
          l = wl(),
          u = c.isInline(n),
          d = Zc(n, t),
          f = Z.findKey(c, n),
          p = (0, X.useCallback)(
            (e) => {
              let t = Oa.get(c);
              e
                ? (t?.set(f, e), Ea.set(n, e), Ta.set(e, n))
                : (t?.delete(f), Ea.delete(n));
            },
            [c, f, n],
          );
        Pc(() => {
          let e = ol(c, n);
          if (e !== -1) {
            let t = n.type,
              r = Z.findPath(c, n);
            c.onDOMError(
              Error(
                `renderElement didn't render the children of the ${typeof t == `string` ? `"${t}" ` : ``}element at path ${JSON.stringify(r)}: child ${e} has no DOM node. Render the \`children\` prop inside the element.`,
              ),
            );
          }
        }, [c, n]);
        let m = xl({
            decorations: d,
            node: n,
            renderElement: r,
            renderChunk: i,
            renderPlaceholder: a,
            renderLeaf: o,
            renderText: s,
          }),
          h = { 'data-slate-node': `element`, ref: p };
        if ((u && (h[`data-slate-inline`] = !0), !u && z.hasInlines(c, n))) {
          let e = L.string(n),
            t = e === `` ? il(n) : (0, xc.default)(e);
          t === `rtl` && (h.dir = t);
        }
        if (z.isVoid(c, n)) {
          ((h[`data-slate-void`] = !0), !l && u && (h.contentEditable = !1));
          let e = u ? `span` : `div`,
            [[t]] = L.texts(n);
          ((m = X.createElement(
            e,
            {
              'data-slate-spacer': !0,
              style: {
                height: `0`,
                color: `transparent`,
                outline: `none`,
                position: `absolute`,
                userSelect: `none`,
                WebkitUserSelect: `none`,
              },
            },
            X.createElement(tl, {
              renderPlaceholder: a,
              decorations: [],
              isLast: !1,
              parent: n,
              text: t,
            }),
          )),
            ba.set(t, 0),
            xa.set(t, n));
        }
        return r({ attributes: h, children: m, element: n });
      }),
      (ll = X.memo(
        cl,
        (e, t) =>
          e.element === t.element &&
          e.renderElement === t.renderElement &&
          e.renderChunk === t.renderChunk &&
          e.renderText === t.renderText &&
          e.renderLeaf === t.renderLeaf &&
          e.renderPlaceholder === t.renderPlaceholder &&
          yo(e.decorations, t.decorations),
      )),
      (ul = (e) => {
        let { attributes: t, children: n, element: r } = e,
          i = Ec().isInline(r) ? `span` : `div`;
        return X.createElement(
          i,
          dc(dc({}, t), {}, { style: { position: `relative` } }),
          n,
        );
      }),
      (dl = class {
        constructor(e, { chunkSize: t, debug: n }) {
          (Y(this, `root`, void 0),
            Y(this, `chunkSize`, void 0),
            Y(this, `debug`, void 0),
            Y(this, `reachedEnd`, void 0),
            Y(this, `pointerChunk`, void 0),
            Y(this, `pointerIndex`, void 0),
            Y(this, `pointerIndexStack`, void 0),
            Y(this, `cachedPointerNode`, void 0),
            (this.root = e),
            (this.chunkSize = t),
            (this.debug = n ?? !1),
            (this.pointerChunk = e),
            (this.pointerIndex = -1),
            (this.pointerIndexStack = []),
            (this.reachedEnd = !1),
            this.validateState());
        }
        readLeaf() {
          if (this.reachedEnd) return null;
          for (;;)
            if (this.pointerIndex + 1 < this.pointerSiblings.length) {
              (this.pointerIndex++, (this.cachedPointerNode = void 0));
              break;
            } else if (this.pointerChunk.type === `root`)
              return ((this.reachedEnd = !0), null);
            else this.exitChunk();
          return (
            this.validateState(), this.enterChunkUntilLeaf(!1), this.pointerNode
          );
        }
        returnToPreviousLeaf() {
          if (this.reachedEnd)
            ((this.reachedEnd = !1), this.enterChunkUntilLeaf(!0));
          else {
            for (;;)
              if (this.pointerIndex >= 1) {
                (this.pointerIndex--, (this.cachedPointerNode = void 0));
                break;
              } else if (this.pointerChunk.type === `root`) {
                this.pointerIndex = -1;
                return;
              } else this.exitChunk();
            (this.validateState(), this.enterChunkUntilLeaf(!0));
          }
        }
        insertBefore(e) {
          (this.returnToPreviousLeaf(), this.insertAfter(e), this.readLeaf());
        }
        insertAfter(e) {
          if (e.length === 0) return;
          let t = 0,
            n = 0;
          for (
            ;
            this.pointerChunk.type === `chunk` &&
            this.pointerIndex === this.pointerSiblings.length - 1;
          ) {
            let n = this.chunkSize - this.pointerSiblings.length,
              r = Math.min(n, e.length);
            if (r > 0) {
              let n = e.splice(0, r);
              this.rawInsertAfter(n, t);
            }
            (this.exitChunk(), t++);
          }
          if (e.length === 0) return;
          let r = this.savePointer(),
            i = null;
          if (this.readLeaf())
            for (
              ;
              this.pointerChunk.type === `chunk` && this.pointerIndex === 0;
            ) {
              let t = this.chunkSize - this.pointerSiblings.length,
                r = Math.min(t, e.length);
              if (r > 0) {
                let t = e.splice(-r, r);
                ((this.pointerIndex = -1),
                  (this.cachedPointerNode = void 0),
                  this.rawInsertAfter(t, n),
                  (i ||= this.savePointer()));
              }
              (this.exitChunk(), n++);
            }
          this.restorePointer(r);
          let a = Math.max(t, n);
          (this.rawInsertAfter(e, a),
            i && this.restorePointer(i),
            this.validateState());
        }
        remove() {
          (this.pointerSiblings.splice(this.pointerIndex--, 1),
            (this.cachedPointerNode = void 0),
            this.pointerSiblings.length === 0 &&
            this.pointerChunk.type === `chunk`
              ? (this.exitChunk(), this.remove())
              : this.invalidateChunk(),
            this.validateState());
        }
        invalidateChunk() {
          for (let e = this.pointerChunk; e.type === `chunk`; e = e.parent)
            this.root.modifiedChunks.add(e);
        }
        get atStart() {
          return this.pointerChunk.type === `root` && this.pointerIndex === -1;
        }
        get pointerSiblings() {
          return this.pointerChunk.children;
        }
        getPointerNode() {
          return this.reachedEnd || this.pointerIndex === -1
            ? null
            : this.pointerSiblings[this.pointerIndex];
        }
        get pointerNode() {
          if (this.cachedPointerNode !== void 0) return this.cachedPointerNode;
          let e = this.getPointerNode();
          return ((this.cachedPointerNode = e), e);
        }
        getChunkPath(e) {
          let t = [];
          for (let n = e; n.type === `chunk`; n = n.parent) {
            let e = n.parent.children.indexOf(n);
            if (e === -1) return null;
            t.unshift(e);
          }
          return t;
        }
        savePointer() {
          if (this.atStart) return `start`;
          if (!this.pointerNode)
            throw Error(`Cannot save pointer when pointerNode is null`);
          return { chunk: this.pointerChunk, node: this.pointerNode };
        }
        restorePointer(e) {
          if (e === `start`) {
            ((this.pointerChunk = this.root),
              (this.pointerIndex = -1),
              (this.pointerIndexStack = []),
              (this.reachedEnd = !1),
              (this.cachedPointerNode = void 0));
            return;
          }
          let { chunk: t, node: n } = e,
            r = t.children.indexOf(n);
          if (r === -1)
            throw Error(
              `Cannot restore point because saved node is no longer in saved chunk`,
            );
          let i = this.getChunkPath(t);
          if (!i)
            throw Error(
              `Cannot restore point because saved chunk is no longer connected to root`,
            );
          ((this.pointerChunk = t),
            (this.pointerIndex = r),
            (this.pointerIndexStack = i),
            (this.reachedEnd = !1),
            (this.cachedPointerNode = n),
            this.validateState());
        }
        enterChunk(e) {
          if (this.pointerNode?.type !== `chunk`)
            throw Error(`Cannot enter non-chunk`);
          if (
            (this.pointerIndexStack.push(this.pointerIndex),
            (this.pointerChunk = this.pointerNode),
            (this.pointerIndex = e ? this.pointerSiblings.length - 1 : 0),
            (this.cachedPointerNode = void 0),
            this.validateState(),
            this.pointerChunk.children.length === 0)
          )
            throw Error(`Cannot enter empty chunk`);
        }
        enterChunkUntilLeaf(e) {
          for (; (t = this.pointerNode)?.type === `chunk`;) {
            var t;
            this.enterChunk(e);
          }
        }
        exitChunk() {
          if (this.pointerChunk.type === `root`)
            throw Error(`Cannot exit root`);
          let e = this.pointerChunk;
          ((this.pointerChunk = e.parent),
            (this.pointerIndex = this.pointerIndexStack.pop()),
            (this.cachedPointerNode = void 0),
            this.validateState());
        }
        rawInsertAfter(e, t) {
          if (e.length === 0) return;
          let n = (e, t, r) => {
              if (r === 1) return e;
              let i = [];
              for (let a = 0; a < this.chunkSize; a++) {
                let o = e.slice(a * r, (a + 1) * r);
                if (o.length === 0) break;
                let s = {
                  type: `chunk`,
                  key: new va(),
                  parent: t,
                  children: [],
                };
                ((s.children = n(o, s, r / this.chunkSize)), i.push(s));
              }
              return i;
            },
            r = this.pointerSiblings.length + e.length,
            i = 0;
          for (let e = this.chunkSize; e < r; e *= this.chunkSize) i++;
          let a = Math.max(i, t),
            o = this.chunkSize ** +a,
            s = n(e, this.pointerChunk, o);
          (this.pointerSiblings.splice(this.pointerIndex + 1, 0, ...s),
            (this.pointerIndex += s.length),
            (this.cachedPointerNode = void 0),
            this.invalidateChunk(),
            this.validateState());
        }
        validateState() {
          if (!this.debug) return;
          let e = (t) => {
            if (t.type === `chunk`) {
              let { parent: n, children: r } = t;
              if (!n.children.includes(t))
                throw Error(
                  `Debug: Chunk ${t.key.id} has an incorrect parent property`,
                );
              r.forEach(e);
            }
          };
          if (
            (this.root.children.forEach(e),
            this.cachedPointerNode !== void 0 &&
              this.cachedPointerNode !== this.getPointerNode())
          )
            throw Error(
              `Debug: The cached pointer is incorrect and has not been invalidated`,
            );
          let t = this.getChunkPath(this.pointerChunk);
          if (!t)
            throw Error(
              `Debug: The pointer chunk is not connected to the root`,
            );
          if (!P.equals(this.pointerIndexStack, t))
            throw Error(
              `Debug: The cached index stack [${this.pointerIndexStack.join(`, `)}] does not match the path of the pointer chunk [${t.join(`, `)}]`,
            );
        }
      }),
      (fl = class {
        constructor(e, t) {
          (Y(this, `editor`, void 0),
            Y(this, `children`, void 0),
            Y(this, `cachedKeys`, void 0),
            Y(this, `pointerIndex`, void 0),
            (this.editor = e),
            (this.children = t),
            (this.cachedKeys = Array(t.length)),
            (this.pointerIndex = 0));
        }
        read(e) {
          if (e === 1) return [this.children[this.pointerIndex++]];
          let t = this.remaining(e);
          return ((this.pointerIndex += e), t);
        }
        remaining(e) {
          return e === void 0
            ? this.children.slice(this.pointerIndex)
            : this.children.slice(this.pointerIndex, this.pointerIndex + e);
        }
        get reachedEnd() {
          return this.pointerIndex >= this.children.length;
        }
        lookAhead(e, t) {
          let n = this.children.indexOf(e, this.pointerIndex);
          if (n > -1) return n - this.pointerIndex;
          for (let e = this.pointerIndex; e < this.children.length; e++) {
            let n = this.children[e];
            if (this.findKey(n, e) === t) return e - this.pointerIndex;
          }
          return -1;
        }
        toChunkLeaves(e, t) {
          return e.map((e, n) => ({
            type: `leaf`,
            node: e,
            key: this.findKey(e, t + n),
            index: t + n,
          }));
        }
        findKey(e, t) {
          let n = this.cachedKeys[t];
          if (n) return n;
          let r = Z.findKey(this.editor, e);
          return ((this.cachedKeys[t] = r), r);
        }
      }),
      (pl = (
        e,
        {
          chunkTree: t,
          children: n,
          chunkSize: r,
          rerenderChildren: i = [],
          onInsert: a,
          onUpdate: o,
          onIndexChange: s,
          debug: c,
        },
      ) => {
        let l = new dl(t, { chunkSize: r, debug: c }),
          u = new fl(e, n),
          d;
        for (; (d = l.readLeaf());) {
          let e = u.lookAhead(d.node, d.key),
            n = e > 0 && t.movedNodeKeys.has(d.key);
          if (e === -1 || n) {
            l.remove();
            continue;
          }
          let r = u.pointerIndex,
            c = u.read(e + 1),
            f = c.pop();
          if (c.length) {
            let e = u.toChunkLeaves(c, r);
            (l.insertBefore(e),
              c.forEach((e, t) => {
                a?.(e, r + t);
              }));
          }
          let p = u.pointerIndex - 1;
          (d.node !== f && ((d.node = f), l.invalidateChunk(), o?.(f, p)),
            d.index !== p && ((d.index = p), s?.(f, p)),
            i.includes(p) && l.invalidateChunk());
        }
        if (!u.reachedEnd) {
          let e = u.remaining(),
            t = u.toChunkLeaves(e, u.pointerIndex);
          (l.returnToPreviousLeaf(),
            l.insertAfter(t),
            e.forEach((e, t) => {
              a?.(e, u.pointerIndex + t);
            }));
        }
        t.movedNodeKeys.clear();
      }),
      (ml = new WeakMap()),
      (hl = (e, t, n = {}) => {
        let r = Z.findKey(e, t),
          i = ml.get(r);
        return (
          i ||
            ((i = {
              type: `root`,
              movedNodeKeys: new Set(),
              modifiedChunks: new Set(),
              children: [],
            }),
            ml.set(r, i)),
          n.reconcile &&
            pl(e, pc({ chunkTree: i, children: t.children }, n.reconcile)),
          i
        );
      }),
      (gl = ({ children: e }) => e),
      (_l = (e) => {
        let { root: t, ancestor: n, renderElement: r, renderChunk: i = gl } = e;
        return n.children.map((e) => {
          if (e.type === `chunk`) {
            let a = e.key.id,
              o = i({
                highest: n === t,
                lowest: e.children.some((e) => e.type === `leaf`),
                attributes: { 'data-slate-chunk': !0 },
                children: X.createElement(yl, {
                  root: t,
                  ancestor: e,
                  renderElement: r,
                  renderChunk: i,
                }),
              });
            return X.createElement(X.Fragment, { key: a }, o);
          }
          let a = e.node;
          return r(a, e.index, e.key);
        });
      }),
      (vl = (e) => (
        (0, X.useEffect)(() => {
          e.root.modifiedChunks.clear();
        }),
        X.createElement(_l, hc({}, e))
      )),
      (yl = X.memo(
        _l,
        (e, t) =>
          e.root === t.root &&
          e.renderElement === t.renderElement &&
          e.renderChunk === t.renderChunk &&
          !t.root.modifiedChunks.has(t.ancestor),
      )),
      (bl = (0, X.createContext)(null)),
      (xl = (e) => {
        let {
            decorations: t,
            node: n,
            renderElement: r,
            renderChunk: i,
            renderPlaceholder: a,
            renderText: o,
            renderLeaf: s,
          } = e,
          c = Ec();
        ya.set(c, !1);
        let l =
            L.isElement(n) && !c.isInline(n) && z.hasInlines(c, n)
              ? null
              : c.getChunkSize(n),
          u = !!l,
          { decorationsByChild: d, childrenToRedecorate: f } = Sl(c, n, t);
        u ||
          n.children.forEach((e, t) => {
            (ba.set(e, t), xa.set(e, n));
          });
        let p = (0, X.useCallback)(
            (e, t, n) => {
              let l = n ?? Z.findKey(c, e);
              return X.createElement(
                bl.Provider,
                { key: `provider-${l.id}`, value: e },
                X.createElement(ll, {
                  decorations: d[t],
                  element: e,
                  key: l.id,
                  renderElement: r,
                  renderChunk: i,
                  renderPlaceholder: a,
                  renderLeaf: s,
                  renderText: o,
                }),
              );
            },
            [c, d, r, i, a, s, o],
          ),
          m = (e, t) => {
            let r = Z.findKey(c, e);
            return X.createElement(tl, {
              decorations: d[t],
              key: r.id,
              isLast: t === n.children.length - 1,
              parent: n,
              renderPlaceholder: a,
              renderLeaf: s,
              renderText: o,
              text: e,
            });
          };
        if (!u)
          return n.children.map((e, t) => (L.isText(e) ? m(e, t) : p(e, t)));
        let h = hl(c, n, {
          reconcile: {
            chunkSize: l,
            rerenderChildren: f,
            onInsert: (e, t) => {
              (ba.set(e, t), xa.set(e, n));
            },
            onUpdate: (e, t) => {
              (ba.set(e, t), xa.set(e, n));
            },
            onIndexChange: (e, t) => {
              ba.set(e, t);
            },
          },
        });
        return X.createElement(vl, {
          root: h,
          ancestor: h,
          renderElement: p,
          renderChunk: i,
        });
      }),
      (Sl = (e, t, n) => {
        let r = xo(e, t, n),
          i = (0, X.useRef)(r).current,
          a = [];
        i.length = r.length;
        for (let e = 0; e < r.length; e++) {
          let t = r[e],
            n = i[e] ?? null;
          yo(n, t) || ((i[e] = t), a.push(e));
        }
        return { decorationsByChild: i, childrenToRedecorate: a };
      }),
      (Cl = (0, X.createContext)(!1)),
      (wl = () => (0, X.useContext)(Cl)),
      (Tl = (0, X.createContext)({})),
      (El = () => {
        let { addEventListener: e } = (0, X.useContext)(Tl),
          [, t] = (0, X.useReducer)((e) => e + 1, 0);
        if (!e)
          throw Error(
            "The `useSlate` hook must be used inside the <Slate> component's context.",
          );
        return (Pc(() => e(t), [e]), Ec());
      }),
      (Dl = (e) => Li(e) && e.hasAttribute(`data-slate-placeholder`)),
      (Ol = ({ addedNodes: e, removedNodes: t }) => {
        let n = [...Array.from(e), ...Array.from(t)];
        return n.length > 0 && n.every(Dl);
      }),
      (kl = (e, t) => {
        let n = [],
          r = () => {
            n = [];
          },
          i = (r) => {
            if (!t.current) return;
            let i = r.filter((t) => !Ol(t) && Xi(e, t, r));
            n.push(...i);
          };
        function a() {
          n.length > 0 &&
            (n.reverse().forEach((e) => {
              e.type !== `characterData` &&
                (e.removedNodes.forEach((t) => {
                  e.target.insertBefore(t, e.nextSibling);
                }),
                e.addedNodes.forEach((t) => {
                  e.target.removeChild(t);
                }));
            }),
            r());
        }
        return { registerMutations: i, restoreDOM: a, clear: r };
      }),
      (Al = (e) => {
        let t = (0, X.useMemo)(() => {
          let t = kl(e, { current: !0 }),
            n = null,
            r = () => {
              var e;
              ((e = n) == null || e.disconnect(), (n = null), t.clear());
            },
            i = () => {
              ((n ??= new MutationObserver(t.registerMutations)),
                n.observe(Z.toDOMNode(e, e), { childList: !0, subtree: !0 }));
            },
            a = (e) => {
              (n ||
                (e != null &&
                  e.includes(`
`))) &&
                i();
            },
            o = () => {
              n && (t.registerMutations(n.takeRecords()), n.disconnect());
            };
          return {
            observe: i,
            track: a,
            pause: o,
            restore: () => {
              (o(), t.restoreDOM());
            },
            clear: r,
          };
        }, [e]);
        return ((0, X.useEffect)(() => () => t.clear(), [t]), t);
      }),
      (jl = (e) => {
        let { target: t } = e;
        if (e.type === `characterData`) t.nodeValue = e.oldValue;
        else if (e.type === `attributes` && Li(t)) {
          let n = e.attributeName;
          e.oldValue === null
            ? t.removeAttribute(n)
            : t.setAttribute(n, e.oldValue);
        } else
          (e.addedNodes.forEach((e) => e.parentNode?.removeChild(e)),
            e.removedNodes.forEach((n) => t.insertBefore(n, e.nextSibling)));
      }),
      (Ml = (e) => {
        let t = (0, X.useMemo)(() => {
          let t = [],
            n = null,
            r = (e) => {
              (t.length === 0 &&
                setTimeout(() => {
                  t = [];
                }),
                t.push(...e));
            };
          return {
            observe: () => {
              ((n ??= new MutationObserver(r)),
                n.observe(Z.toDOMNode(e, e), {
                  attributes: !0,
                  attributeOldValue: !0,
                  characterData: !0,
                  characterDataOldValue: !0,
                  childList: !0,
                  subtree: !0,
                }));
            },
            disconnect: () => {
              var e;
              ((e = n) == null || e.disconnect(), (t = []));
            },
            revert: () => {
              let e = [...t, ...(n?.takeRecords() ?? [])];
              ((t = []), e.reverse().forEach(jl));
            },
          };
        }, [e]);
        return ((0, X.useEffect)(() => (t.observe(), t.disconnect), [t]), t);
      }),
      (Nl = (e, t) => {
        let n = Z.resolveDOMRange(e, { anchor: t, focus: t });
        if (!n) return null;
        let [r] = Array.from(n.getClientRects());
        return (r ?? n.getBoundingClientRect()).top;
      }),
      (Pl = (e, t) => {
        let n = z.above(e, {
          at: t,
          match: (t) => L.isElement(t) && z.isBlock(e, t),
        });
        if (!n) return null;
        let r = z.start(e, n[1]),
          i = z.before(e, r);
        if (
          !i ||
          !z.leaf(e, i)[0].text.endsWith(`
`)
        )
          return null;
        if (V.equals(t, r)) return i;
        let a = Nl(e, t),
          o = Nl(e, r);
        return a === null || o === null || Math.abs(a - o) > 2 ? null : i;
      }),
      (Fl = (e, t, n) => {
        let r = z.above(e, {
          at: t,
          match: (t) => L.isElement(t) && e.isInline(t),
        });
        if (
          !r ||
          e.isVoid(r[0]) ||
          e.isElementReadOnly(r[0]) ||
          !(n ? z.isStart(e, t, r[1]) : z.isEnd(e, t, r[1])) ||
          (n && !P.hasPrevious(r[1]))
        )
          return `character`;
        let i = n ? P.previous(r[1]) : P.next(r[1]);
        if (!z.hasPath(e, i)) return `character`;
        let a = L.get(e, i);
        return L.isText(a) && a.text === `` ? `offset` : `character`;
      }),
      (Il = (e) => Ri(e) && e.nodeType === e.TEXT_NODE),
      (Ll = (e, t) => {
        let { selection: n } = e;
        if (!n || !F.isCollapsed(n)) return;
        let r = Yi(Z.findDocumentOrShadowRoot(e)),
          i = r?.anchorNode;
        if (!r || !Il(i)) return;
        let a = r.anchorOffset,
          o = a - t.length;
        if (
          o < 0 ||
          i.data.slice(o, a) !== t ||
          !Z.hasDOMNode(e, i, { editable: !0 })
        )
          return;
        let s = Z.findPath(e, Z.toSlateNode(e, i));
        (!P.equals(s, n.anchor.path) || z.void(e, { at: n })) &&
          i.deleteData(o, t.length);
      }),
      (Rl = (e, t) =>
        z.above(e, {
          at: t,
          match: (t) => L.isElement(t) && z.isBlock(e, t),
        })?.[1]),
      (zl = (e, t) => {
        let [n, r] = F.edges(t),
          i = Rl(e, n),
          a = Rl(e, r);
        return !i ||
          !a ||
          i.length !== 1 ||
          a.length !== 1 ||
          i[0] >= a[0] ||
          !z.isStart(e, n, i) ||
          !z.isStart(e, r, a)
          ? null
          : Array.from({ length: a[0] - i[0] }, (e, t) => [i[0] + t]);
      }),
      (Bl = (e, t) => (zl(e, t) ? t : z.unhangRange(e, t))),
      (Vl = (e, t) => {
        if (F.isCollapsed(t)) {
          let n = z.void(e, { at: t });
          n && W.removeNodes(e, { at: n[1], voids: !0 });
          return;
        }
        let n = zl(e, t);
        if (!n) {
          (W.select(e, t), z.deleteFragment(e));
          return;
        }
        let r = z.pathRef(e, P.next(n[n.length - 1]));
        z.withoutNormalizing(e, () => {
          for (let t of [...n].reverse()) W.removeNodes(e, { at: t });
        });
        let i = r.unref();
        i && W.select(e, z.start(e, i));
      }),
      (Hl = {
        subtree: !0,
        childList: !0,
        characterData: !0,
        characterDataOldValue: !0,
      }),
      (Ul = class extends X.Component {
        constructor(...e) {
          (super(...e),
            Y(this, `context`, null),
            Y(this, `manager`, null),
            Y(this, `mutationObserver`, null));
        }
        observe() {
          var e;
          let { node: t } = this.props;
          if (!t.current)
            throw Error(
              'Failed to attach MutationObserver, `node` is undefined',
            );
          (e = this.mutationObserver) == null || e.observe(t.current, Hl);
        }
        componentDidMount() {
          let { receivedUserInput: e } = this.props,
            t = this.context;
          ((this.manager = kl(t, e)),
            (this.mutationObserver = new MutationObserver(
              this.manager.registerMutations,
            )),
            this.observe());
        }
        getSnapshotBeforeUpdate() {
          var e, t;
          let n = this.mutationObserver?.takeRecords();
          if (n != null && n.length) {
            var r;
            (r = this.manager) == null || r.registerMutations(n);
          }
          return (
            (e = this.mutationObserver) == null || e.disconnect(),
            (t = this.manager) == null || t.restoreDOM(),
            null
          );
        }
        componentDidUpdate() {
          var e;
          ((e = this.manager) == null || e.clear(), this.observe());
        }
        componentWillUnmount() {
          var e;
          (e = this.mutationObserver) == null || e.disconnect();
        }
        render() {
          return this.props.children;
        }
      }),
      Y(Ul, `contextType`, Tc),
      (Wl = aa
        ? Ul
        : ({ children: e }) => X.createElement(X.Fragment, null, e)),
      (Gl = new WeakMap()),
      (Kl = (0, X.createContext)(!1)),
      (ql = [
        `autoFocus`,
        `decorate`,
        `onDOMBeforeInput`,
        `placeholder`,
        `readOnly`,
        `renderElement`,
        `renderChunk`,
        `renderLeaf`,
        `renderText`,
        `renderPlaceholder`,
        `scrollSelectionIntoView`,
        `style`,
        `as`,
        `disableDefaultStyles`,
      ]),
      (Jl = [`text`]),
      (Yl = (e) => Ri(e) && e.nodeType === 3),
      (Xl = (e, t, n) => {
        if (!F.isCollapsed(t) || !F.isCollapsed(n)) return !1;
        let [r, i] = P.isBefore(t.anchor.path, n.anchor.path)
          ? [t.anchor, n.anchor]
          : [n.anchor, t.anchor];
        if (i.offset !== 0 || !P.equals(P.next(r.path), i.path)) return !1;
        let a = L.get(e, r.path);
        return L.isText(a) && r.offset === a.text.length;
      }),
      (Zl = (e) => X.createElement(X.Fragment, null, xl(e))),
      (Ql = (0, X.forwardRef)((e, t) => {
        let n = (0, X.useCallback)((e) => X.createElement(ru, bc({}, e)), []),
          {
            autoFocus: r,
            decorate: i = iu,
            onDOMBeforeInput: a,
            placeholder: o,
            readOnly: s = !1,
            renderElement: c,
            renderChunk: l,
            renderLeaf: u,
            renderText: d,
            renderPlaceholder: f = n,
            scrollSelectionIntoView: p = au,
            style: m = {},
            as: h = `div`,
            disableDefaultStyles: g = !1,
          } = e,
          _ = Us(e, ql),
          v = El(),
          [y, b] = (0, X.useState)(!1),
          x = (0, X.useCallback)(
            (e) => {
              (b(e), ja.set(v, e));
            },
            [v],
          );
        Pc(
          () => (
            Gl.set(v, y),
            () => {
              Gl.delete(v);
            }
          ),
          [v, y],
        );
        let S = (0, X.useRef)(null),
          C = (0, X.useRef)(v.children),
          w = (0, X.useRef)(v.selection),
          T = (0, X.useRef)(!1),
          E = (0, X.useRef)(!1),
          ee = (0, X.useRef)([]),
          D = (0, X.useRef)(null),
          [O, k] = (0, X.useState)(),
          A = (0, X.useRef)(!1),
          j = Al(v),
          te = Ml(v),
          ne = (0, X.useRef)(!1),
          { onUserInput: re, receivedUserInput: ie } = vc(),
          [, ae] = (0, X.useReducer)((e) => e + 1, 0);
        (za.set(v, ae), ka.set(v, s));
        let M = (0, X.useMemo)(
          () => ({
            isBlurring: !1,
            isDraggingInternally: !1,
            isTabbing: !1,
            pendingSelection: null,
            isUpdatingSelection: !1,
            latestElement: null,
            hasMarkPlaceholder: !1,
          }),
          [],
        );
        (0, X.useEffect)(() => {
          S.current &&
            r &&
            (v.children.length > 0 ? Z.focus(v) : S.current.focus());
        }, [r, v]);
        let oe = (0, X.useRef)(void 0),
          N = (0, X.useMemo)(
            () =>
              (0, Cc.default)(() => {
                if (ya.get(v)) {
                  N();
                  return;
                }
                M.pendingSelection = null;
                let e = Z.toDOMNode(v, v).getRootNode();
                if (!A.current && sa && e instanceof ShadowRoot) {
                  ((A.current = !0),
                    Zi() ? document.execCommand(`indent`) : W.deselect(v),
                    (A.current = !1));
                  return;
                }
                let t = oe.current;
                if (
                  (aa || !Z.isComposing(v)) &&
                  (!M.isUpdatingSelection || (t != null && t.isFlushing())) &&
                  !M.isDraggingInternally
                ) {
                  let e = Z.findDocumentOrShadowRoot(v),
                    { activeElement: n } = e,
                    r = Z.toDOMNode(v, v),
                    i = Yi(e);
                  if (
                    (n === r
                      ? ((M.latestElement = n), Aa.set(v, !0))
                      : Aa.delete(v),
                    !i)
                  )
                    return W.deselect(v);
                  let { anchorNode: a, focusNode: o } = i,
                    c =
                      Z.hasEditableTarget(v, a) ||
                      Z.isTargetInsideNonReadonlyVoid(v, a),
                    l = Z.hasTarget(v, o),
                    u = Ri(n) && r.contains(n);
                  if (c && l && (s || u || M.isBlurring)) {
                    let e = Z.toSlateRange(v, i, {
                      exactMatch: !1,
                      suppressThrow: !0,
                    });
                    e &&
                      (!Z.isComposing(v) &&
                      !(t != null && t.hasPendingChanges()) &&
                      !(t != null && t.isFlushing())
                        ? i.isCollapsed &&
                          !eu(a) &&
                          v.selection &&
                          F.equals(e, v.selection)
                          ? tu(v, i, M)
                          : W.select(v, e)
                        : t?.handleUserSelect(e));
                  }
                  !s || (c && l) || W.deselect(v);
                }
              }, 100),
            [v, s, M],
          ),
          se = (0, X.useMemo)(() => (0, Sc.default)(N, 0), [N]),
          ce = (0, X.useCallback)(() => {
            let e = Z.toDOMNode(v, v).getRootNode();
            (se.flush(), (sa && e instanceof ShadowRoot) || N(), N.flush());
          }, [v, N, se]);
        ((oe.current = Lc({
          node: S,
          onDOMSelectionChange: N,
          scheduleOnDOMSelectionChange: se,
        })),
          Pc(() => {
            var e;
            let t;
            S.current && (t = Fi(S.current))
              ? (Sa.set(v, t),
                Ca.set(v, S.current),
                Ea.set(v, S.current),
                Ta.set(S.current, v))
              : Ea.delete(v);
            let { selection: n } = v,
              r = T.current;
            T.current = !1;
            let i = E.current;
            E.current = !1;
            let a =
              ((r && C.current !== v.children) || i) &&
              !!n &&
              (!w.current || !F.equals(w.current, n));
            ((C.current = v.children), (w.current = n));
            let o = Z.findDocumentOrShadowRoot(v),
              s = Yi(o);
            if (
              !s ||
              !Z.isFocused(v) ||
              ((e = oe.current) != null && e.hasPendingAction())
            )
              return;
            let c = (e) => {
              let t = s.type !== `None`;
              if (!n && !t) return;
              let r = s.focusNode,
                i;
              if (oa && s.rangeCount > 1) {
                let e = s.getRangeAt(0),
                  t = s.getRangeAt(s.rangeCount - 1);
                i = e.startContainer === r ? t.endContainer : e.startContainer;
              } else i = s.anchorNode;
              let o = Ca.get(v),
                c = !1;
              if ((ta(o, i) && ta(o, r) && (c = !0), t && c && n && !e)) {
                var l;
                let e = Z.toSlateRange(v, s, {
                  exactMatch: !0,
                  suppressThrow: !0,
                });
                if (
                  e &&
                  F.equals(e, n) &&
                  (!M.hasMarkPlaceholder ||
                    ((l = i) != null &&
                      (l = l.parentElement) != null &&
                      l.hasAttribute(`data-slate-mark-placeholder`)))
                ) {
                  a && p(v, s.getRangeAt(0));
                  return;
                }
              }
              if (n && !Z.hasRange(v, n)) {
                v.selection = Z.toSlateRange(v, s, {
                  exactMatch: !1,
                  suppressThrow: !0,
                });
                return;
              }
              let u = M.pendingSelection;
              if (
                ((M.pendingSelection = null),
                u && !e && u.basedOn === n && !(n && F.equals(u.range, n)))
              ) {
                W.select(v, u.range);
                return;
              }
              M.isUpdatingSelection = !0;
              let d = n && Z.resolveDOMRange(v, n);
              return (
                d
                  ? (Z.isComposing(v) && !aa
                      ? s.rangeCount > 0 && s.collapseToEnd()
                      : F.isBackward(n)
                        ? s.setBaseAndExtent(
                            d.endContainer,
                            d.endOffset,
                            d.startContainer,
                            d.startOffset,
                          )
                        : s.setBaseAndExtent(
                            d.startContainer,
                            d.startOffset,
                            d.endContainer,
                            d.endOffset,
                          ),
                    p(v, d))
                  : s.removeAllRanges(),
                d
              );
            };
            s.rangeCount <= 1 && c();
            let l = oe.current?.isFlushing() === `action`;
            if (!aa || !l) {
              setTimeout(() => {
                M.isUpdatingSelection = !1;
              });
              return;
            }
            let u = null,
              d = requestAnimationFrame(() => {
                if (l) {
                  let e = (e) => {
                    let t = Ca.get(v);
                    t && (t.focus(), c(e));
                  };
                  (e(),
                    (u = setTimeout(() => {
                      (e(!0), (M.isUpdatingSelection = !1));
                    })));
                }
              });
            return () => {
              (cancelAnimationFrame(d), u && clearTimeout(u));
            };
          }));
        let le = (0, X.useCallback)(
            (e) => {
              if (s) {
                su(e, a);
                return;
              }
              if (!Z.hasEditableTarget(v, e.target)) return;
              cu(v, e);
              let t = Z.toDOMNode(v, v).getRootNode();
              if (A != null && A.current && sa && t instanceof ShadowRoot) {
                let t = e.getTargetRanges()[0],
                  n = new window.Range();
                (n.setStart(t.startContainer, t.startOffset),
                  n.setEnd(t.endContainer, t.endOffset));
                let r = Z.toSlateRange(v, n, {
                  exactMatch: !1,
                  suppressThrow: !0,
                });
                (r && W.select(v, r),
                  e.preventDefault(),
                  e.stopImmediatePropagation());
              } else if ((re(), (T.current = !0), !su(e, a))) {
                if (oe.current) return oe.current.handleDOMBeforeInput(e);
                ce();
                let { selection: t } = v,
                  { inputType: r } = e,
                  i = e.dataTransfer || e.data || void 0,
                  a =
                    r === `insertCompositionText` ||
                    r === `deleteCompositionText`;
                if (a && Z.isComposing(v)) {
                  (la || ne.current) && j.track(e.data);
                  return;
                }
                let o = !1,
                  s = null;
                if (
                  r === `insertText` &&
                  t &&
                  F.isCollapsed(t) &&
                  e.data &&
                  e.data.length === 1 &&
                  /[a-z ]/i.test(e.data) &&
                  t.anchor.offset !== 0
                ) {
                  ((o = !0),
                    (v.marks ||
                      (typeof z.insertionPoint == `function` &&
                        !V.equals(z.insertionPoint(v, t.anchor), t.anchor))) &&
                      (o = !1));
                  let e = Yi(Z.findDocumentOrShadowRoot(v)),
                    r = e?.anchorNode;
                  if ((eu(r) || (o = !1), !ya.get(v))) {
                    let { anchor: i } = t,
                      a = Z.resolveDOMPoint(v, i);
                    if (!a) o = !1;
                    else {
                      var n;
                      let [t, c] = a,
                        l = t.parentElement?.closest(`a`),
                        u = Z.getWindow(v);
                      if (o && l && Z.hasDOMNode(v, l)) {
                        let e = u?.document
                          .createTreeWalker(l, NodeFilter.SHOW_TEXT)
                          .lastChild();
                        e === t && e.textContent?.length === c && (o = !1);
                      }
                      if (
                        o &&
                        t.parentElement &&
                        (u == null ||
                        (n = u.getComputedStyle(t.parentElement)) == null
                          ? void 0
                          : n.whiteSpace) === `pre`
                      ) {
                        let e = z.above(v, {
                          at: i.path,
                          match: (e) => L.isElement(e) && z.isBlock(v, e),
                        });
                        e && L.string(e[0]).includes(`	`) && (o = !1);
                      }
                      o &&
                        Yl(t) &&
                        (s =
                          e != null && e.isCollapsed && Yl(r)
                            ? [r, e.anchorOffset]
                            : [t, c]);
                    }
                  }
                }
                if (
                  (!r.startsWith(`delete`) || r.startsWith(`deleteBy`)) &&
                  !ya.get(v)
                ) {
                  let [n] = e.getTargetRanges();
                  if (n) {
                    let e = Z.toSlateRange(v, n, {
                      exactMatch: !1,
                      suppressThrow: !0,
                    });
                    if (!e) o = !1;
                    else if (!t || !F.equals(t, e)) {
                      o = !1;
                      let t =
                        !a &&
                        v.selection &&
                        !Xl(v, v.selection, e) &&
                        z.rangeRef(v, v.selection);
                      (W.select(v, e), t && Ma.set(v, t));
                    }
                    o &&
                      Yl(n.startContainer) &&
                      (s = [n.startContainer, n.startOffset]);
                  }
                }
                if (a) return;
                if (
                  (o || ((D.current = null), e.preventDefault()),
                  t && F.isExpanded(t) && r.startsWith(`delete`))
                ) {
                  let e = r.endsWith(`Backward`) ? `backward` : `forward`;
                  z.deleteFragment(v, { direction: e });
                  return;
                }
                switch (r) {
                  case `deleteByComposition`:
                  case `deleteByCut`:
                  case `deleteByDrag`:
                    z.deleteFragment(v);
                    break;
                  case `deleteContent`:
                  case `deleteContentForward`:
                    z.deleteForward(v);
                    break;
                  case `deleteContentBackward`:
                    z.deleteBackward(v);
                    break;
                  case `deleteEntireSoftLine`:
                    (z.deleteBackward(v, { unit: `line` }),
                      z.deleteForward(v, { unit: `line` }));
                    break;
                  case `deleteHardLineBackward`:
                    z.deleteBackward(v, { unit: `block` });
                    break;
                  case `deleteSoftLineBackward`:
                    z.deleteBackward(v, { unit: `line` });
                    break;
                  case `deleteHardLineForward`:
                    z.deleteForward(v, { unit: `block` });
                    break;
                  case `deleteSoftLineForward`:
                    z.deleteForward(v, { unit: `line` });
                    break;
                  case `deleteWordBackward`:
                    z.deleteBackward(v, { unit: `word` });
                    break;
                  case `deleteWordForward`:
                    z.deleteForward(v, { unit: `word` });
                    break;
                  case `insertLineBreak`:
                    z.insertSoftBreak(v);
                    break;
                  case `insertParagraph`:
                    z.insertBreak(v);
                    break;
                  case `insertFromComposition`:
                  case `insertFromDrop`:
                  case `insertFromPaste`:
                  case `insertFromYank`:
                  case `insertReplacementText`:
                  case `insertText`:
                    if (
                      (r === `insertFromComposition` &&
                        Z.isComposing(v) &&
                        x(!1),
                      i?.constructor.name === `DataTransfer`)
                    )
                      Z.insertData(v, i);
                    else if (typeof i == `string`) {
                      if (o) {
                        if (((D.current = null), s && t)) {
                          let [e] = z.leaf(v, t.anchor),
                            [n, r] = s;
                          D.current = {
                            point: t.anchor,
                            text: e.text,
                            domNode: n,
                            domOffset: r,
                            domText: n.data,
                            char: i,
                          };
                        }
                        ee.current.push(() => z.insertText(v, i));
                      } else z.insertText(v, i);
                    }
                }
                let c = Ma.get(v)?.unref();
                (Ma.delete(v),
                  !c ||
                    (v.selection && F.equals(v.selection, c)) ||
                    W.select(v, c));
              }
            },
            [v, re, a, j, ce, s, x],
          ),
          ue = (0, X.useCallback)(
            (e) => {
              (e == null
                ? (N.cancel(),
                  se.cancel(),
                  Ca.delete(v),
                  Ea.delete(v),
                  S.current &&
                    ga &&
                    S.current.removeEventListener(`beforeinput`, le))
                : ga && e.addEventListener(`beforeinput`, le),
                (S.current = e),
                typeof t == `function` ? t(e) : t && (t.current = e));
            },
            [N, se, v, le, t],
          );
        Pc(() => {
          let e = Z.getWindow(v),
            t = () => {
              let e = oe.current;
              if (
                M.isUpdatingSelection ||
                M.isDraggingInternally ||
                Z.isComposing(v) ||
                (e != null && e.hasPendingChanges()) ||
                (e != null && e.isFlushing()) ||
                ya.get(v)
              )
                return null;
              let t = Yi(Z.findDocumentOrShadowRoot(v));
              if (
                !t ||
                !(
                  Z.hasEditableTarget(v, t.anchorNode) ||
                  Z.isTargetInsideNonReadonlyVoid(v, t.anchorNode)
                ) ||
                !Z.hasTarget(v, t.focusNode)
              )
                return null;
              let n = Z.toSlateRange(v, t, {
                exactMatch: !1,
                suppressThrow: !0,
              });
              return n ? { range: n, basedOn: v.selection } : null;
            },
            n = ({ target: e }) => {
              let n = (e instanceof HTMLElement ? e : null)?.tagName;
              n !== `INPUT` &&
                n !== `TEXTAREA` &&
                ((M.pendingSelection = t()), se());
            };
          e.document.addEventListener(`selectionchange`, n);
          let r = (e) => {
              M.isTabbing = e.key === `Tab`;
            },
            i = () => {
              M.isTabbing = !1;
            };
          (e.document.addEventListener(`keydown`, r, !0),
            e.document.addEventListener(`keyup`, i, !0),
            e.document.addEventListener(`pointerdown`, i, !0));
          let a = () => {
            M.isDraggingInternally = !1;
          };
          return (
            e.document.addEventListener(`dragend`, a),
            e.document.addEventListener(`drop`, a),
            () => {
              (e.document.removeEventListener(`selectionchange`, n),
                e.document.removeEventListener(`keydown`, r, !0),
                e.document.removeEventListener(`keyup`, i, !0),
                e.document.removeEventListener(`pointerdown`, i, !0),
                e.document.removeEventListener(`dragend`, a),
                e.document.removeEventListener(`drop`, a));
            }
          );
        }, [v, se, M]);
        let de = i([v, []]),
          fe = Qc(i),
          pe =
            o &&
            v.children.length === 1 &&
            Array.from(L.texts(v)).length === 1 &&
            L.string(v) === `` &&
            !y,
          me = (0, X.useCallback)(
            (e) => {
              k(e && pe ? e.getBoundingClientRect()?.height : void 0);
            },
            [pe],
          );
        if (pe) {
          let e = z.start(v, []);
          de.push({
            [Ba]: !0,
            placeholder: o,
            onPlaceholderResize: me,
            anchor: e,
            focus: e,
          });
        }
        let { marks: he } = v;
        if (
          ((M.hasMarkPlaceholder = !1),
          v.selection && F.isCollapsed(v.selection) && he)
        ) {
          let { anchor: e } = v.selection,
            t = L.leaf(v, e.path),
            { text: n } = t,
            r = Us(t, Jl);
          if (!U.equals(t, he, { loose: !0 })) {
            M.hasMarkPlaceholder = !0;
            let t = Object.fromEntries(Object.keys(r).map((e) => [e, null]));
            de.push(
              bc(bc(bc({ [Va]: !0 }, t), he), {}, { anchor: e, focus: e }),
            );
          }
        }
        return (
          (0, X.useEffect)(() => {
            setTimeout(() => {
              let { selection: e } = v;
              if (e) {
                let { anchor: t } = e,
                  n = L.leaf(v, t.path);
                if (he && !U.equals(n, he, { loose: !0 })) {
                  Fa.set(v, he);
                  return;
                }
              }
              Fa.delete(v);
            });
          }),
          _c(),
          X.createElement(
            Cl.Provider,
            { value: s },
            X.createElement(
              Kl.Provider,
              { value: y },
              X.createElement(
                Xc.Provider,
                { value: fe },
                X.createElement(
                  Wl,
                  { node: S, receivedUserInput: ie },
                  X.createElement(
                    h,
                    bc(
                      bc(
                        {
                          role: s ? void 0 : `textbox`,
                          'aria-multiline': !s || void 0,
                          'aria-placeholder': pe ? o : void 0,
                          translate: `no`,
                        },
                        _,
                      ),
                      {},
                      {
                        spellCheck: ga || !ha ? _.spellCheck : !1,
                        autoCorrect: ga || !ha ? _.autoCorrect : `false`,
                        autoCapitalize: ga || !ha ? _.autoCapitalize : `false`,
                        'data-slate-editor': !0,
                        'data-slate-node': `value`,
                        contentEditable: !s,
                        zindex: -1,
                        suppressContentEditableWarning: !0,
                        ref: ue,
                        style: bc(
                          bc(
                            {},
                            g
                              ? {}
                              : bc(
                                  {
                                    position: `relative`,
                                    whiteSpace: `pre-wrap`,
                                    wordWrap: `break-word`,
                                  },
                                  O ? { minHeight: O } : {},
                                ),
                          ),
                          m,
                        ),
                        onBeforeInput: (0, X.useCallback)(
                          (e) => {
                            if (s) Q(e, _.onBeforeInput);
                            else if (
                              !ga &&
                              !Q(e, _.onBeforeInput) &&
                              Z.hasSelectableTarget(v, e.target) &&
                              (e.preventDefault(), !Z.isComposing(v))
                            ) {
                              let t = e.data;
                              z.insertText(v, t);
                            }
                          },
                          [_.onBeforeInput, v, s],
                        ),
                        onInput: (0, X.useCallback)(
                          (e) => {
                            var t;
                            if (s) {
                              Q(e, _.onInput);
                              return;
                            }
                            if (
                              !Z.hasEditableTarget(v, e.target) ||
                              (j.pause(), Q(e, _.onInput))
                            )
                              return;
                            if (oe.current) {
                              oe.current.handleInput();
                              return;
                            }
                            if (
                              (t = e.nativeEvent.inputType) != null &&
                              t.startsWith(`format`)
                            ) {
                              let e = Yi(Z.findDocumentOrShadowRoot(v)),
                                t = e && Z.resolveSlateRange(v, e);
                              (te.revert(),
                                e && t && (W.select(v, t), tu(v, e, M)));
                              return;
                            }
                            for (let e of ee.current) e();
                            ee.current = [];
                            let n = D.current;
                            if (((D.current = null), n)) {
                              let {
                                  point: e,
                                  text: t,
                                  domNode: i,
                                  domOffset: a,
                                  domText: o,
                                  char: s,
                                } = n,
                                c = L.getIf(v, e.path);
                              if (
                                U.isText(c) &&
                                c.text === t &&
                                i.isConnected &&
                                i.data === o.slice(0, a) + s + o.slice(a) &&
                                (i.deleteData(a, s.length),
                                v.selection &&
                                  F.isCollapsed(v.selection) &&
                                  V.equals(v.selection.anchor, e))
                              ) {
                                var r;
                                (r = Yi(Z.findDocumentOrShadowRoot(v))) ==
                                  null || r.collapse(i, a);
                              }
                            }
                            Z.isFocused(v) || cu(v, e.nativeEvent);
                          },
                          [s, _.onInput, v, j, te, M],
                        ),
                        onBlur: (0, X.useCallback)(
                          (e) => {
                            if (s) {
                              Q(e, _.onBlur);
                              return;
                            }
                            if (
                              M.isUpdatingSelection ||
                              !Z.hasSelectableTarget(v, e.target) ||
                              Q(e, _.onBlur)
                            )
                              return;
                            let t = Z.findDocumentOrShadowRoot(v);
                            if (M.latestElement === t.activeElement) return;
                            let { relatedTarget: n } = e;
                            if (
                              n !== Z.toDOMNode(v, v) &&
                              !(Li(n) && n.hasAttribute(`data-slate-spacer`))
                            ) {
                              if (n != null && Ri(n) && Z.hasDOMNode(v, n)) {
                                let e = Z.toSlateNode(v, n);
                                if (L.isElement(e) && !v.isVoid(e)) return;
                              }
                              M.isBlurring = !0;
                              try {
                                ce();
                              } finally {
                                M.isBlurring = !1;
                              }
                              (sa && Yi(t)?.removeAllRanges(), Aa.delete(v));
                            }
                          },
                          [s, M, v, _.onBlur, ce],
                        ),
                        onClick: (0, X.useCallback)(
                          (e) => {
                            if (
                              (Z.hasTarget(v, e.target) && ce(),
                              Z.hasTarget(v, e.target) &&
                                !Q(e, _.onClick) &&
                                Ri(e.target))
                            ) {
                              let t = Z.toSlateNode(v, e.target),
                                n;
                              try {
                                n = Z.findPath(v, t);
                              } catch {
                                return;
                              }
                              if (!z.hasPath(v, n) || L.get(v, n) !== t) return;
                              if (e.detail === 3 && n.length >= 1) {
                                let e = n;
                                (L.isElement(t) && z.isBlock(v, t)) ||
                                  (e =
                                    z.above(v, {
                                      match: (e) =>
                                        L.isElement(e) && z.isBlock(v, e),
                                      at: n,
                                    })?.[1] ?? n.slice(0, 1));
                                let r = z.above(v, {
                                  at: z.start(v, e),
                                  match: (e) => {
                                    var t;
                                    return (
                                      L.isElement(e) &&
                                      !!(
                                        (t = v.isIsolated) != null &&
                                        t.call(v, e)
                                      )
                                    );
                                  },
                                });
                                if (e.length > 1 || r) {
                                  let t = z.range(v, e);
                                  W.select(v, t);
                                  return;
                                }
                              }
                              if (s) return;
                              let r = z.start(v, n),
                                i = z.end(v, n),
                                a = z.void(v, { at: r }),
                                o = z.void(v, { at: i }),
                                c =
                                  v.selection &&
                                  F.isCollapsed(v.selection) &&
                                  z.void(v, { at: v.selection.anchor });
                              if (
                                e.shiftKey &&
                                c &&
                                !P.isAncestor(c[1], n) &&
                                !(a && P.equals(a[1], c[1]))
                              ) {
                                let t = Z.resolveEventRange(v, e);
                                if (!t) return;
                                let n = z.start(v, c[1]),
                                  r = z.end(v, c[1]),
                                  i = V.isBefore(t.anchor, n) ? r : n;
                                W.select(v, { anchor: i, focus: t.anchor });
                                return;
                              }
                              if (a && o && P.equals(a[1], o[1])) {
                                if (e.shiftKey && v.selection) {
                                  let { anchor: e } = v.selection,
                                    t = V.isBefore(e, r) ? i : r;
                                  W.select(v, { anchor: e, focus: t });
                                  return;
                                }
                                let t = z.range(v, r);
                                W.select(v, t);
                              }
                            }
                          },
                          [v, _.onClick, s, ce],
                        ),
                        onCompositionEnd: (0, X.useCallback)(
                          (e) => {
                            if (s) Q(e, _.onCompositionEnd);
                            else if (
                              !ou(e) &&
                              Z.hasSelectableTarget(v, e.target)
                            ) {
                              var t;
                              (Promise.resolve().then(() => {
                                x(!1);
                              }),
                                (t = oe.current) == null ||
                                  t.handleCompositionEnd(e));
                              let n = ne.current;
                              if (
                                ((ne.current = !1),
                                Q(e, _.onCompositionEnd) || aa)
                              ) {
                                j.clear();
                                return;
                              }
                              if (
                                (n &&
                                  !e.data &&
                                  (j.restore(), z.deleteFragment(v)),
                                !sa && !fa && !ra && !ma && !pa && e.data)
                              ) {
                                let t = Fa.get(v);
                                (Fa.delete(v),
                                  t !== void 0 &&
                                    (Ia.set(v, v.marks), (v.marks = t)),
                                  j.restore(),
                                  Ll(v, e.data),
                                  z.insertText(v, e.data));
                                let n = Ia.get(v);
                                (Ia.delete(v), n !== void 0 && (v.marks = n));
                              }
                              j.clear();
                            }
                          },
                          [s, _.onCompositionEnd, v, j, x],
                        ),
                        onCompositionUpdate: (0, X.useCallback)(
                          (e) => {
                            s
                              ? Q(e, _.onCompositionUpdate)
                              : !Z.hasSelectableTarget(v, e.target) ||
                                Q(e, _.onCompositionUpdate) ||
                                ou(e) ||
                                Z.isComposing(v) ||
                                x(!0);
                          },
                          [s, _.onCompositionUpdate, v, x],
                        ),
                        onCompositionStart: (0, X.useCallback)(
                          (e) => {
                            if (s) Q(e, _.onCompositionStart);
                            else if (
                              !ou(e) &&
                              Z.hasSelectableTarget(v, e.target)
                            ) {
                              var t;
                              if (
                                ((t = oe.current) == null ||
                                  t.handleCompositionStart(e),
                                Q(e, _.onCompositionStart) || aa)
                              )
                                return;
                              (j.clear(), b(!0), ce());
                              let { selection: n } = v;
                              if (n && F.isExpanded(n)) {
                                if (oa && !fa) {
                                  (j.observe(), (ne.current = !0));
                                  return;
                                }
                                z.deleteFragment(v);
                                return;
                              }
                            }
                          },
                          [s, _.onCompositionStart, v, j, ce],
                        ),
                        onCopy: (0, X.useCallback)(
                          (e) => {
                            (Z.hasSelectableTarget(v, e.target) &&
                              !ou(e) &&
                              ce(),
                              Z.hasSelectableTarget(v, e.target) &&
                                !Q(e, _.onCopy) &&
                                !ou(e) &&
                                (e.preventDefault(),
                                Z.setFragmentData(v, e.clipboardData, `copy`)));
                          },
                          [_.onCopy, v, ce],
                        ),
                        onCut: (0, X.useCallback)(
                          (e) => {
                            if (s) Q(e, _.onCut);
                            else if (
                              (Z.hasSelectableTarget(v, e.target) &&
                                !ou(e) &&
                                ce(),
                              Z.hasSelectableTarget(v, e.target) &&
                                !Q(e, _.onCut) &&
                                !ou(e))
                            ) {
                              (e.preventDefault(),
                                nu(v),
                                Z.setFragmentData(v, e.clipboardData, `cut`));
                              let { selection: t } = v;
                              if (t) {
                                if (F.isExpanded(t)) Vl(v, t);
                                else {
                                  let e = L.parent(v, t.anchor.path);
                                  z.isVoid(v, e) && W.delete(v);
                                }
                              }
                            }
                          },
                          [s, v, _.onCut, ce],
                        ),
                        onDragOver: (0, X.useCallback)(
                          (e) => {
                            if (s) Q(e, _.onDragOver);
                            else if (
                              Z.hasTarget(v, e.target) &&
                              !Q(e, _.onDragOver)
                            ) {
                              let t = Z.toSlateNode(v, e.target);
                              L.isElement(t) &&
                                z.isVoid(v, t) &&
                                e.preventDefault();
                            }
                          },
                          [s, _.onDragOver, v],
                        ),
                        onDragStart: (0, X.useCallback)(
                          (e) => {
                            if (s) Q(e, _.onDragStart);
                            else if (
                              Z.hasTarget(v, e.target) &&
                              !Q(e, _.onDragStart)
                            ) {
                              let t = Z.toSlateNode(v, e.target),
                                n = Z.findPath(v, t);
                              if (
                                (L.isElement(t) && z.isVoid(v, t)) ||
                                z.void(v, { at: n, voids: !0 })
                              ) {
                                let e = z.range(v, n);
                                W.select(v, e);
                              }
                              (nu(v),
                                (M.isDraggingInternally = !0),
                                Z.setFragmentData(v, e.dataTransfer, `drag`));
                            }
                          },
                          [s, v, _.onDragStart, M],
                        ),
                        onDrop: (0, X.useCallback)(
                          (e) => {
                            if (s) Q(e, _.onDrop);
                            else if (
                              Z.hasTarget(v, e.target) &&
                              !Q(e, _.onDrop)
                            ) {
                              e.preventDefault();
                              let t = v.selection,
                                n = Z.findEventRange(v, e, {
                                  suppressThrow: !0,
                                }),
                                r = e.dataTransfer;
                              if (!n && M.isDraggingInternally) return;
                              if (n) {
                                if (
                                  (W.select(v, n), M.isDraggingInternally && t)
                                ) {
                                  if (F.includes(t, n.anchor)) return;
                                  if (!z.void(v, { at: n, voids: !0 })) {
                                    let e = z.rangeRef(v, n);
                                    Vl(v, t);
                                    let r = e.unref();
                                    r && W.select(v, r);
                                  }
                                }
                              } else
                                !v.selection &&
                                  v.children.length > 0 &&
                                  W.select(v, z.end(v, []));
                              (Z.insertData(v, r),
                                Z.isFocused(v) || Z.focus(v));
                            }
                          },
                          [s, v, _.onDrop, M],
                        ),
                        onDragEnd: (0, X.useCallback)(
                          (e) => {
                            s
                              ? Q(e, _.onDragEnd)
                              : M.isDraggingInternally &&
                                _.onDragEnd &&
                                Z.hasTarget(v, e.target) &&
                                _.onDragEnd(e);
                          },
                          [s, M, _, v],
                        ),
                        onFocus: (0, X.useCallback)(
                          (e) => {
                            if (s) Q(e, _.onFocus);
                            else if (
                              !M.isUpdatingSelection &&
                              Z.hasEditableTarget(v, e.target) &&
                              !Q(e, _.onFocus)
                            ) {
                              let t = Z.toDOMNode(v, v),
                                n = Z.findDocumentOrShadowRoot(v);
                              if (
                                ((M.latestElement = n.activeElement),
                                oa && e.target !== t)
                              ) {
                                t.focus();
                                return;
                              }
                              if (
                                (Aa.set(v, !0), M.isTabbing && e.target === t)
                              ) {
                                let e = Yi(n);
                                (e &&
                                  v.selection &&
                                  ((M.pendingSelection = null), tu(v, e, M)),
                                  (M.isTabbing = !1));
                              }
                            }
                          },
                          [s, M, v, _.onFocus],
                        ),
                        onKeyDown: (0, X.useCallback)(
                          (e) => {
                            if (s) Q(e, _.onKeyDown);
                            else if (Z.hasEditableTarget(v, e.target)) {
                              var t;
                              (t = oe.current) == null || t.handleKeyDown(e);
                              let { nativeEvent: n } = e;
                              if (
                                (Z.isComposing(v) &&
                                  (n.isComposing === !1 || $l(v, n)) &&
                                  x(!1),
                                Q(e, _.onKeyDown) || Z.isComposing(v))
                              )
                                return;
                              E.current = [
                                `ArrowUp`,
                                `ArrowDown`,
                                `ArrowLeft`,
                                `ArrowRight`,
                                `Home`,
                                `End`,
                                `PageUp`,
                                `PageDown`,
                              ].includes(n.key);
                              let { selection: r } = v,
                                i =
                                  v.children[r === null ? 0 : r.focus.path[0]],
                                a = (0, xc.default)(L.string(i)) === `rtl`;
                              if (J.isRedo(n)) {
                                e.preventDefault();
                                let t = v;
                                typeof t.redo == `function` && t.redo();
                                return;
                              }
                              if (J.isUndo(n)) {
                                e.preventDefault();
                                let t = v;
                                typeof t.undo == `function` && t.undo();
                                return;
                              }
                              if (
                                (la || sa) &&
                                n.key === `ArrowUp` &&
                                !n.altKey &&
                                !n.ctrlKey &&
                                !n.metaKey &&
                                r &&
                                (n.shiftKey || F.isCollapsed(r))
                              ) {
                                let t = Pl(v, r.focus);
                                if (t) {
                                  (e.preventDefault(),
                                    W.select(
                                      v,
                                      n.shiftKey
                                        ? { anchor: r.anchor, focus: t }
                                        : t,
                                    ));
                                  return;
                                }
                              }
                              if (J.isMoveLineBackward(n)) {
                                (e.preventDefault(),
                                  W.move(v, { unit: `line`, reverse: !0 }));
                                return;
                              }
                              if (J.isMoveLineForward(n)) {
                                (e.preventDefault(),
                                  W.move(v, { unit: `line` }));
                                return;
                              }
                              if (J.isExtendLineBackward(n)) {
                                (e.preventDefault(),
                                  W.move(v, {
                                    unit: `line`,
                                    edge: `focus`,
                                    reverse: !0,
                                  }));
                                return;
                              }
                              if (J.isExtendLineForward(n)) {
                                (e.preventDefault(),
                                  W.move(v, { unit: `line`, edge: `focus` }));
                                return;
                              }
                              if (J.isMoveBackward(n)) {
                                (e.preventDefault(),
                                  r && F.isCollapsed(r)
                                    ? W.move(v, {
                                        reverse: !a,
                                        unit: Fl(v, r.focus, !a),
                                      })
                                    : W.collapse(v, {
                                        edge: a ? `end` : `start`,
                                      }));
                                return;
                              }
                              if (J.isMoveForward(n)) {
                                (e.preventDefault(),
                                  r && F.isCollapsed(r)
                                    ? W.move(v, {
                                        reverse: a,
                                        unit: Fl(v, r.focus, a),
                                      })
                                    : W.collapse(v, {
                                        edge: a ? `start` : `end`,
                                      }));
                                return;
                              }
                              let o = J.isMoveWordBackward(n);
                              if (o || J.isMoveWordForward(n)) {
                                e.preventDefault();
                                let t = Z.findDocumentOrShadowRoot(v),
                                  n = Yi(t);
                                if (n != null && n.modify) {
                                  n.modify(
                                    `move`,
                                    o ? `left` : `right`,
                                    `word`,
                                  );
                                  let e = Z.toSlateRange(v, n, {
                                    exactMatch: !1,
                                    suppressThrow: !0,
                                  });
                                  if (e) {
                                    W.select(v, e);
                                    return;
                                  }
                                }
                                (r &&
                                  F.isExpanded(r) &&
                                  W.collapse(v, { edge: `focus` }),
                                  W.move(v, {
                                    unit: `word`,
                                    reverse: o ? !a : a,
                                  }));
                                return;
                              }
                              if (ga) {
                                if (
                                  (la || sa) &&
                                  r &&
                                  (J.isDeleteBackward(n) ||
                                    J.isDeleteForward(n)) &&
                                  F.isCollapsed(r)
                                ) {
                                  let t = L.parent(v, r.anchor.path);
                                  if (
                                    L.isElement(t) &&
                                    z.isVoid(v, t) &&
                                    (z.isInline(v, t) || z.isBlock(v, t))
                                  ) {
                                    (e.preventDefault(),
                                      J.isDeleteForward(n)
                                        ? z.deleteForward(v, { unit: `block` })
                                        : z.deleteBackward(v, {
                                            unit: `block`,
                                          }));
                                    return;
                                  }
                                }
                                if (sa && r && F.isCollapsed(r)) {
                                  if (
                                    J.isDeleteBackward(n) &&
                                    z.isStart(v, r.anchor, [])
                                  ) {
                                    (e.preventDefault(), z.deleteBackward(v));
                                    return;
                                  }
                                  if (
                                    J.isDeleteForward(n) &&
                                    z.isEnd(v, r.anchor, [])
                                  ) {
                                    (e.preventDefault(), z.deleteForward(v));
                                    return;
                                  }
                                }
                              } else {
                                if (
                                  J.isBold(n) ||
                                  J.isItalic(n) ||
                                  J.isTransposeCharacter(n)
                                ) {
                                  e.preventDefault();
                                  return;
                                }
                                if (J.isSoftBreak(n)) {
                                  (e.preventDefault(), z.insertSoftBreak(v));
                                  return;
                                }
                                if (J.isSplitBlock(n)) {
                                  (e.preventDefault(), z.insertBreak(v));
                                  return;
                                }
                                if (J.isDeleteBackward(n)) {
                                  (e.preventDefault(),
                                    r && F.isExpanded(r)
                                      ? z.deleteFragment(v, {
                                          direction: `backward`,
                                        })
                                      : z.deleteBackward(v));
                                  return;
                                }
                                if (J.isDeleteForward(n)) {
                                  (e.preventDefault(),
                                    r && F.isExpanded(r)
                                      ? z.deleteFragment(v, {
                                          direction: `forward`,
                                        })
                                      : z.deleteForward(v));
                                  return;
                                }
                                if (J.isDeleteLineBackward(n)) {
                                  (e.preventDefault(),
                                    r && F.isExpanded(r)
                                      ? z.deleteFragment(v, {
                                          direction: `backward`,
                                        })
                                      : z.deleteBackward(v, { unit: `line` }));
                                  return;
                                }
                                if (J.isDeleteLineForward(n)) {
                                  (e.preventDefault(),
                                    r && F.isExpanded(r)
                                      ? z.deleteFragment(v, {
                                          direction: `forward`,
                                        })
                                      : z.deleteForward(v, { unit: `line` }));
                                  return;
                                }
                                if (J.isDeleteWordBackward(n)) {
                                  (e.preventDefault(),
                                    r && F.isExpanded(r)
                                      ? z.deleteFragment(v, {
                                          direction: `backward`,
                                        })
                                      : z.deleteBackward(v, { unit: `word` }));
                                  return;
                                }
                                if (J.isDeleteWordForward(n)) {
                                  (e.preventDefault(),
                                    r && F.isExpanded(r)
                                      ? z.deleteFragment(v, {
                                          direction: `forward`,
                                        })
                                      : z.deleteForward(v, { unit: `word` }));
                                  return;
                                }
                              }
                            }
                          },
                          [s, v, _.onKeyDown, x],
                        ),
                        onPaste: (0, X.useCallback)(
                          (e) => {
                            s
                              ? Q(e, _.onPaste)
                              : Z.hasEditableTarget(v, e.target) &&
                                !Q(e, _.onPaste) &&
                                (!ga || Vi(e.nativeEvent) || sa) &&
                                (e.preventDefault(),
                                Z.insertData(v, e.clipboardData));
                          },
                          [s, v, _.onPaste],
                        ),
                      },
                    ),
                    X.createElement(Zl, {
                      decorations: de,
                      node: v,
                      renderElement: c,
                      renderChunk: l,
                      renderPlaceholder: f,
                      renderLeaf: u,
                      renderText: d,
                    }),
                  ),
                ),
              ),
            ),
          )
        );
      })),
      ($l = (e, t) => {
        let { selection: n } = e;
        return (
          !!n &&
          F.isCollapsed(n) &&
          (J.isDeleteBackward(t) || J.isDeleteForward(t)) &&
          !!z.void(e, { at: n })
        );
      }),
      (eu = (e) => {
        var t;
        return (
          Ri(e) &&
          e.nodeType === e.TEXT_NODE &&
          !!(
            (t = e.parentElement) != null &&
            t.closest(`[data-slate-string], [data-slate-zero-width]`)
          )
        );
      }),
      (tu = (e, t, n) => {
        if (!e.selection) return;
        let r = Z.resolveDOMRange(e, e.selection);
        if (!r) return;
        let i = F.isBackward(e.selection);
        ((n.isUpdatingSelection = !0),
          t.setBaseAndExtent(
            i ? r.endContainer : r.startContainer,
            i ? r.endOffset : r.startOffset,
            i ? r.startContainer : r.endContainer,
            i ? r.startOffset : r.endOffset,
          ),
          setTimeout(() => {
            n.isUpdatingSelection = !1;
          }));
      }),
      (nu = (e) => {
        let { selection: t } = e;
        if (t && F.isExpanded(t)) {
          let n = Bl(e, t);
          F.equals(n, t) || W.select(e, n);
        }
      }),
      (ru = ({ attributes: e, children: t }) =>
        X.createElement(
          `span`,
          bc({}, e),
          t,
          aa && X.createElement(`br`, null),
        )),
      (iu = () => []),
      (au = (e, t) => {
        let { selection: n } = e,
          r = !!n && F.isBackward(n),
          i = n && !r && F.isExpanded(n) ? z.unhangRange(e, n) : n,
          a =
            i && n && !F.equals(i, n)
              ? (Z.resolveDOMRange(e, i) ?? t.cloneRange())
              : t.cloneRange();
        if ((a.collapse(r), a.getBoundingClientRect)) {
          let e = a.startContainer.parentElement,
            t = a.getBoundingClientRect();
          if (t.width === 0 && t.height === 0 && t.x === 0 && t.y === 0) {
            let t = e.getBoundingClientRect();
            if (t.width > 0 || t.height > 0) return;
          }
          ((e.getBoundingClientRect = a.getBoundingClientRect.bind(a)),
            ni(e, {
              scrollMode: `if-needed`,
              block: `nearest`,
              inline: `nearest`,
            }),
            delete e.getBoundingClientRect);
        }
      }),
      (Q = (e, t) =>
        t
          ? (t(e) ?? (e.isDefaultPrevented() || e.isPropagationStopped()))
          : !1),
      (ou = (e) =>
        Ri(e.target) &&
        (e.target instanceof HTMLInputElement ||
          e.target instanceof HTMLTextAreaElement)),
      (su = (e, t) => (t ? (t(e) ?? e.defaultPrevented) : !1)),
      (cu = (e, t) => {
        let n = e;
        t.inputType === `historyUndo` && typeof n.undo == `function`
          ? n.undo()
          : t.inputType === `historyRedo` &&
            typeof n.redo == `function` &&
            n.redo();
      }),
      (lu = (0, X.createContext)(!1)),
      (uu = parseInt(`19.3.1`.split(`.`)[0], 10)),
      (du = [
        `editor`,
        `children`,
        `onChange`,
        `onSelectionChange`,
        `onValueChange`,
        `initialValue`,
        `value`,
      ]),
      (fu = (e) => {
        let {
            editor: t,
            children: n,
            onChange: r,
            onSelectionChange: i,
            onValueChange: a,
            initialValue: o,
            value: s,
          } = e,
          c = Us(e, du),
          l = (0, X.useRef)(null),
          u = (0, X.useRef)(void 0),
          d = (0, X.useRef)(void 0),
          f = (0, X.useRef)(void 0);
        if (s !== void 0 && o !== void 0)
          throw Error(
            `[Slate] value and initialValue cannot be used together.`,
          );
        if (s !== void 0 && !L.isNodeList(s))
          throw Error(
            `[Slate] value is invalid! Expected a list of elements but got: ${H.stringify(s)}`,
          );
        if (l.current !== t) {
          if (!z.isEditor(t))
            throw Error(
              `[Slate] editor is invalid! You passed: ${H.stringify(t)}`,
            );
          if (o === void 0 && s === void 0 && t.children.length === 0)
            throw Error(
              `[Slate] editor.children is empty and no initialValue was provided. If this is intentional, pass initialValue={[]} to the Slate component.`,
            );
          let e = o ?? s ?? t.children;
          if (!L.isNodeList(e))
            throw Error(
              `[Slate] initialValue is invalid! Expected a list of elements but got: ${H.stringify(e)}`,
            );
          let n = o === void 0 && s === void 0 ? e : e.map(to),
            r = n.every((t, n) => t === e[n]) ? e : n;
          ((t.children = r.length > 0 ? r : [{ children: [{ text: `` }] }]),
            Object.assign(t, c),
            (l.current = t),
            (u.current = void 0),
            (d.current = s));
        }
        let { selectorContext: p, onChange: m } = gc(),
          h = (0, X.useCallback)(() => {
            let e = t.operations.some((e) => e.type !== `set_selection`),
              n = e && t.children === f.current;
            ((f.current = void 0),
              e && !n && (u.current = t.children),
              r && r(t.children),
              i &&
                t.operations.find((e) => e.type === `set_selection`) &&
                i(t.selection),
              a && e && !n && a(t.children),
              m());
          }, [t, m, r, i, a]),
          g = s !== void 0,
          _ = (0, X.useCallback)(() => {
            let e = () => h();
            return (
              Na.set(t, e),
              () => {
                Na.get(t) === e && Na.delete(t);
              }
            );
          }, [t, h]);
        ((0, X.useEffect)(() => {
          if (!g) return _();
        }, [g, _]),
          Pc(() => {
            if (g) return _();
          }, [g, _]),
          Pc(() => {
            let e,
              n = () => {
                var r;
                if (s === void 0) return;
                if (s === u.current) {
                  d.current = s;
                  return;
                }
                if (s === d.current) return;
                if (
                  Z.isComposing(t) ||
                  Gl.get(t) ||
                  La.get(t) ||
                  ((r = G.get(t)) != null && r.length)
                ) {
                  e = window.requestAnimationFrame(n);
                  return;
                }
                let i = t.children;
                ((d.current = s),
                  W.setChildren(t, s),
                  i !== t.children && ((f.current = t.children), m()));
              };
            return (
              n(),
              () => {
                e !== void 0 && window.cancelAnimationFrame(e);
              }
            );
          }, [t, s, m]));
        let [v, y] = (0, X.useState)(Z.isFocused(t));
        return (
          (0, X.useEffect)(() => {
            y(Z.isFocused(t));
          }, [t]),
          Pc(() => {
            let e = () => y(Z.isFocused(t));
            return uu >= 17
              ? (document.addEventListener(`focusin`, e),
                document.addEventListener(`focusout`, e),
                () => {
                  (document.removeEventListener(`focusin`, e),
                    document.removeEventListener(`focusout`, e));
                })
              : (document.addEventListener(`focus`, e, !0),
                document.addEventListener(`blur`, e, !0),
                () => {
                  (document.removeEventListener(`focus`, e, !0),
                    document.removeEventListener(`blur`, e, !0));
                });
          }, [t]),
          X.createElement(
            Tl.Provider,
            { value: p },
            X.createElement(
              Tc.Provider,
              { value: t },
              X.createElement(lu.Provider, { value: v }, n),
            ),
          )
        );
      }),
      (pu = new Set([`insert_node`, `move_node`, `remove_node`, `set_node`])),
      (mu = (e, t = `x-slate-fragment`) => {
        let n = e;
        n = oo(n, t);
        let { onChange: r, apply: i, insertText: a } = n;
        return (
          (n.getChunkSize = () => null),
          aa && (n.insertText = (e, t) => (Ra.delete(n), a(e, t))),
          (n.onChange = (e) => {
            (uu < 18 ? wc.unstable_batchedUpdates : (e) => e())(() => {
              r(e);
            });
          }),
          (n.apply = (e) => {
            if (aa && pu.has(e.type)) {
              var t;
              (t = Nc.get(n)) == null || t();
            }
            if (e.type === `move_node`) {
              let t = L.parent(n, e.path);
              if (n.getChunkSize(t)) {
                let r = L.get(n, e.path),
                  i = hl(n, t),
                  a = Z.findKey(n, r);
                i.movedNodeKeys.add(a);
              }
            }
            i(e);
          }),
          n
        );
      }));
  }))();
}
var gu = n({ default: () => wu });
function _u(e) {
  return e.some((e) => e.children.some((e) => e.text.trim() !== ``))
    ? g(e).length
    : 0;
}
var vu, $, yu, bu, xu, Su, Cu, wu;
function Tu() {
  return (Tu = e(() => {
    (c(),
      (vu = t(o(), 1)),
      qr(),
      h(),
      m(),
      hu(),
      l(),
      v(),
      ($ = i()),
      (yu = (e, t) => {
        let n = z.marks(e);
        return n ? Reflect.get(n, t) === !0 : !1;
      }),
      (bu = (e, t) => {
        yu(e, t) ? z.removeMark(e, t) : z.addMark(e, t, !0);
      }),
      (xu = (e) => {
        let t = p.sanitize(e);
        return _(t);
      }),
      (Su = 24),
      (Cu = ({ format: e, icon: t, label: n, editor: r }) =>
        (0, $.jsx)(`button`, {
          type: `button`,
          className: `btn btn-light btn-sm me-2`,
          style: { minWidth: Su },
          onMouseDown: (t) => {
            (t.preventDefault(), bu(r, e));
          },
          'aria-label': n,
          title: n,
          children: (0, $.jsx)(`span`, { children: xu(t) }),
        })),
      (wu = ({
        value: e,
        setValue: t,
        placeholder: n,
        onSubmit: r,
        maxCharacters: i,
      }) => {
        let a = (0, vu.useMemo)(() => mu(Kr()), []),
          [o, c] = vu.useState([]),
          l = i ?? 1e3,
          [d, f] = vu.useState(0);
        return (0, $.jsx)(`form`, {
          className: `mb-4`,
          onSubmit: (t) => {
            (t.preventDefault(), c([]));
            let n = _u(e);
            n === 0
              ? c([`Message cannot be empty or spaces only`])
              : n > l
                ? c([
                    `Message cannot exceed ${l} characters (including formatting)`,
                  ])
                : r?.();
          },
          children: (0, $.jsxs)(fu, {
            editor: a,
            initialValue: e,
            onChange: (e) => {
              let n = _u(e);
              if ((f(n), t(e), n <= l))
                c((e) =>
                  e.filter((e) => !e.startsWith(`Message cannot exceed`)),
                );
              else {
                let e = `Message cannot exceed ${l} characters (including formatting)`;
                c((t) => (t.includes(e) ? t : [...t, e]));
              }
            },
            children: [
              (0, $.jsx)(Ql, {
                id: `slate-editor`,
                'aria-label': s(n, `Message NMI`),
                placeholder: s(n, `Message NMI`),
                className: `form-control mb-0 border border-bottom-0`,
                style: { minHeight: `4rem` },
                spellCheck: !0,
                renderLeaf: ({ attributes: e, children: t, leaf: n }) => {
                  let r = (0, $.jsx)($.Fragment, { children: t });
                  return (
                    n.bold && (r = (0, $.jsx)(`strong`, { children: r })),
                    n.italic && (r = (0, $.jsx)(`em`, { children: r })),
                    n.underline && (r = (0, $.jsx)(`u`, { children: r })),
                    (0, $.jsx)(`span`, { ...e, children: r })
                  );
                },
              }),
              (0, $.jsxs)(`div`, {
                className: `d-flex justify-content-between mb-0 py-2 px-3 bg-light border border-top-0`,
                children: [
                  (0, $.jsxs)(`div`, {
                    children: [
                      (0, $.jsx)(Cu, {
                        format: `bold`,
                        icon: `<b>B</b>`,
                        label: `Bold`,
                        editor: a,
                      }),
                      (0, $.jsx)(Cu, {
                        format: `italic`,
                        icon: `<i>I</i>`,
                        label: `Italic`,
                        editor: a,
                      }),
                      (0, $.jsx)(Cu, {
                        format: `underline`,
                        icon: `<u>U</u>`,
                        label: `Underline`,
                        editor: a,
                      }),
                    ],
                  }),
                  (0, $.jsx)(`div`, {
                    className: `text-end`,
                    children: (0, $.jsxs)(u, {
                      'data-testid': `send-button`,
                      type: `submit`,
                      size: `sm`,
                      title: `Send message`,
                      className: `d-flex align-items-center justify-content-center p-2`,
                      children: [
                        (0, $.jsx)(`span`, {
                          className: `d-flex align-items-center justify-content-center w-100 h-100`,
                          children: (0, $.jsx)(`i`, {
                            className: `icon icon-send`,
                            'aria-hidden': `true`,
                          }),
                        }),
                        (0, $.jsx)(`span`, {
                          className: `visually-hidden`,
                          children: `Send`,
                        }),
                      ],
                    }),
                  }),
                ],
              }),
              (0, $.jsxs)(`div`, {
                className: `d-flex justify-content-between`,
                children: [
                  (0, $.jsx)(`div`, {
                    className: `text-start mt-1`,
                    children:
                      o.length > 0 &&
                      (0, $.jsx)(`span`, {
                        className: `text-danger ms-2`,
                        children: o.at(-1),
                      }),
                  }),
                  (0, $.jsx)(`div`, {
                    className: `text-end mt-1`,
                    children: (0, $.jsxs)(`span`, {
                      className: `me-2 small text-muted`,
                      children: [d, ` /`, l],
                    }),
                  }),
                ],
              }),
            ],
          }),
        });
      }));
  }))();
}
export { gu as n, Tu as r, wu as t };
