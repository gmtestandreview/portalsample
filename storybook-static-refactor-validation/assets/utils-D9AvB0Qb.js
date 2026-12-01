'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { f as t, s as n } from './utils-Dql9EB1N.js';
import { n as r, r as i, t as a } from './formPath-cb2D5ck4.js';
var o, s, c, l, u, d, f, p, m, h;
function g() {
  return (g = e(() => {
    (n(),
      r(),
      (o = async (e, t) => {
        if (e)
          try {
            await e.validate(t, { abortEarly: !1, context: t });
            return;
          } catch (e) {
            if (e.name !== `ValidationError`) throw e;
            return e;
          }
      }),
      (s = (e) => e.inner),
      (c = (e, t) =>
        e !== void 0 && (e === !0 || (typeof e == `function` && e(t)))),
      (l = (e) => {
        let t = e.length - 1,
          n = -1,
          r = e.lastIndexOf(`.`);
        if (
          (r >= 0 && r < t && !e.includes(`[`, r + 1) && (n = r),
          e.endsWith(`]`))
        ) {
          let r = e.indexOf(`[`, e.lastIndexOf(`]`, t - 1) + 1);
          r >= 0 && r < t - 1 && (n < 0 || r < n) && (n = r);
        }
        return n;
      }),
      (u = (e) => {
        let t = l(e);
        return t < 0 ? e : e.slice(0, t);
      }),
      (d = (e, t, n) => {
        let r = a(t, e);
        if (c(r, n)) return !0;
        let i = a(t, `${e}.this`);
        if (c(i, n)) return !0;
        let o = u(e);
        return o !== e && d(o, t, n);
      }),
      (f = (e, t, n, r) => {
        let a = i(e) ? e : {},
          o = Object.entries(a)
            .filter(([e]) => (r ? !d(`${r}.${e}`, n, t) : !d(e, n, t)))
            .map(([e, r]) => {
              if (Array.isArray(r)) {
                let a = [];
                return (
                  r.forEach((r) => {
                    i(r) ? a.push(f(r, t, n, e)) : a.push(r);
                  }),
                  [e, a]
                );
              }
              return [e, i(r) ? f(r, t, n, e) : r];
            });
        return Object.fromEntries(o);
      }),
      (p = (e) => {
        if (typeof e != `object` || !e) return !1;
        let t = Object.getPrototypeOf(e);
        return t === Object.prototype || t === null;
      }),
      (m = (e, t) => {
        let n = new Map(Object.entries(p(t) ? t : {})),
          r = Object.entries(e).flatMap(([e, t]) => {
            if (!p(t)) return [[e, t]];
            let r = n.get(e),
              i = m(t, r);
            return Object.keys(i).length === 0 && r === void 0 ? [] : [[e, i]];
          });
        return Object.fromEntries(r);
      }),
      (h = (e, n, r) => m(t(f(e, e, n)), r)));
  }))();
}
export { o as a, h as i, g as n, d as r, s as t };
