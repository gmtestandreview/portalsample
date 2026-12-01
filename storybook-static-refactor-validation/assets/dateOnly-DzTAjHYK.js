'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { ct as t, i as n, r, st as i } from './utilities-BrV7kQdP.js';
var a, o, s, c, l, u, d, f, p, m, h;
function g() {
  return (g = e(() => {
    (t(),
      n(),
      (a = /^(\d{4})-(\d{2})-(\d{2})$/),
      (o = /^(\d{4})-(\d{2})-(\d{2})T/),
      (s = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/),
      (c = (e, t, n) => {
        let r = new Date(Date.UTC(e, t - 1, n));
        if (
          r.getUTCFullYear() === e &&
          r.getUTCMonth() === t - 1 &&
          r.getUTCDate() === n
        )
          return `${e}-${String(t).padStart(2, `0`)}-${String(n).padStart(2, `0`)}`;
      }),
      (l = (e) => {
        let t = a.exec(e.trim());
        if (t) return c(Number(t[1]), Number(t[2]), Number(t[3]));
      }),
      (u = (e) => {
        if (e == null) return;
        if (e instanceof Date)
          return Number.isNaN(e.getTime())
            ? void 0
            : c(e.getFullYear(), e.getMonth() + 1, e.getDate());
        let t = e.trim(),
          n = o.exec(t);
        if (n) return c(Number(n[1]), Number(n[2]), Number(n[3]));
        let r = l(t);
        if (r) return r;
        let i = s.exec(t);
        if (i) return c(Number(i[3]), Number(i[2]), Number(i[1]));
      }),
      (d = (e) =>
        e instanceof Date
          ? Number.isNaN(e.getTime())
            ? void 0
            : c(e.getUTCFullYear(), e.getUTCMonth() + 1, e.getUTCDate())
          : u(e)),
      (f = (e) => {
        let [t = NaN, n = NaN, r = NaN] = e.split(`-`).map(Number);
        return new Date(t, n - 1, r, 12);
      }),
      (p = (e) => {
        let [t = NaN, n = NaN, r = NaN] = e.split(`-`).map(Number);
        return new Date(Date.UTC(t, n - 1, r));
      }),
      (m = (e) => `${e}T00:00:00+00:00`),
      (h = (e, t = `dd LLL yyyy`) => i(f(e), t, { locale: r })));
  }))();
}
export { g as a, h as i, f as n, d as o, m as r, u as s, p as t };
