'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
function t(e, t, n) {
  let r = u(t),
    i = e,
    a = 0;
  for (; i && a < r.length;) ((i = m(i, p(r, a))), (a += 1));
  return (a !== r.length && !i) || i === void 0 ? n : i;
}
function n(e, n, r) {
  let i = f(e),
    a = u(n),
    o = i,
    s = 0;
  for (; s < a.length - 1; s++) {
    let n = h(t(e, a.slice(0, s + 1)), p(a, s + 1));
    (Reflect.set(o, p(a, s), n), (o = n));
  }
  let c = p(a, s);
  return m(s === 0 ? e : o, c) === r
    ? e
    : (r === void 0 ? Reflect.deleteProperty(o, c) : Reflect.set(o, c, r), i);
}
var r, i, a, o, s, c, l, u, d, f, p, m, h;
function g() {
  return (g = e(() => {
    ((r = (e) => typeof e == `object` && !!e),
      (i = /[^.[\]]+/y),
      (a = /\[(-?\d+\.\d+|-?\d+)\]/y),
      (o = /\[(["'])((?:(?!\1)[^\\]|\\.)*?)\1\]/y),
      (s = /(?=(?:\.|\[\])(?:\.|\[\]|$))/y),
      (c = /\\(\\)?/g),
      (l = (e, t, n) => ((e.lastIndex = n), e.exec(t))),
      (u = (e) => {
        if (Array.isArray(e)) return e;
        let t = e.startsWith(`.`) ? [``] : [],
          n = 0;
        for (; n <= e.length;) {
          let r = l(i, e, n),
            u = r ? null : l(a, e, n),
            d = (r ?? u) ? null : l(o, e, n),
            f = r ?? u ?? d;
          f
            ? (t.push(d ? String(d[2]).replaceAll(c, `$1`) : (f[1] ?? f[0])),
              (n += f[0].length))
            : (l(s, e, n) && t.push(``), (n += 1));
        }
        return t;
      }),
      (d = (e) => String(Math.floor(Number(e))) === e && Number(e) >= 0),
      (f = (e) =>
        Array.isArray(e)
          ? [...e]
          : Object.assign(Object.create(Object.getPrototypeOf(e)), e)),
      (p = (e, t) => String(e.at(t))),
      (m = (e, t) => Reflect.get(Object(e), t)),
      (h = (e, t) => (r(e) ? f(e) : d(t) ? [] : {})));
  }))();
}
export { n as i, g as n, r, t };
