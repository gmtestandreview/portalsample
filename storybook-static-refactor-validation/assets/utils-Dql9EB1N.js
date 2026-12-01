'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import {
  Ft as t,
  It as n,
  L as r,
  R as i,
  ct as a,
  i as o,
  r as s,
  st as c,
} from './utilities-BrV7kQdP.js';
function l(e) {
  return (t) => `${e}.${String(m(t))}`;
}
var u, d, f, p, m, h, g, _, v, y, b, x, S, C, w, T, E, D, O;
function k() {
  return (k = e(() => {
    (a(),
      t(),
      r(),
      o(),
      (u = `yyyy-MM-dd'T'HH:mm:ssxxx`),
      (d = `dd/MM/yyyy`),
      (f = (e) => (typeof e == `string` ? e.trim() : e)),
      (p = (e, t) =>
        Object.fromEntries(
          Object.entries(e)
            .filter(
              ([e, t]) => t !== null && t !== `` && t !== void 0 && f(t) !== ``,
            )
            .filter((e) => !t || t(e))
            .map(([e, t]) => {
              if (Array.isArray(t)) {
                let n = [];
                return (
                  t.forEach((e) => {
                    e === Object(e) ? n.push(p(e)) : n.push(e);
                  }),
                  [e, n]
                );
              }
              return [e, t === Object(t) ? p(t) : t];
            }),
        )),
      (m = (e) => e),
      (h = (e) =>
        Object.fromEntries(
          Object.entries(e).map(([e, t]) => {
            if (Array.isArray(t)) {
              let n = [];
              return (
                t.forEach((e) => {
                  e != null && e === Object(e) ? n.push(h(e)) : n.push(e);
                }),
                [e, n]
              );
            }
            return t == null ? [e, ``] : [e, t === Object(t) ? h(t) : t];
          }),
        )),
      (g = (e) => (e.length === 10 ? d : u)),
      (_ = (e, t) => {
        if (typeof e == `string`) return i(e, t(e), new Date(), { locale: s });
        if (e instanceof Date) return e;
      }),
      (v = (e) => (
        e.setHours(0),
        e.setMinutes(0),
        e.setSeconds(0),
        e.setMilliseconds(0),
        e
      )),
      (y = (e) => {
        let t = _(e, g);
        return t !== void 0 && n(t) ? v(t) : void 0;
      }),
      (b = (e) => {
        let t = _(e, g);
        return t !== void 0 && n(t) ? t : void 0;
      }),
      (x = (e) =>
        e == null || e.toString().trim() === ``
          ? !1
          : n(typeof e == `string` ? y(e) : e)),
      (S = (e, t = 2) => {
        if (e === 0) return `0 Bytes`;
        let n = 1024,
          r = Math.max(t, 0),
          i = [`bytes`, `kb`, `mb`, `gb`, `tb`, `pb`, `eb`, `zb`, `yb`],
          a = Math.min(
            Math.max(Math.floor(Math.log(e) / Math.log(n)), 0),
            i.length - 1,
          ),
          o = i.at(a) ?? `bytes`;
        return `${Number.parseFloat((e / n ** a).toFixed(r))} ${o}`;
      }),
      (C = (e, t = `d MMM yyyy`) => {
        if (e === null || !x(e) || e === void 0) return null;
        let n = y(e);
        return n ? c(n, t, { locale: s }) : null;
      }),
      (w = (e, t = `d MMM yyyy h:mm a`) => {
        if (e == null || !x(e)) return null;
        let n = b(e);
        return n ? c(n, t, { locale: s }) : null;
      }),
      (T = (e, t, n = 512) => {
        let r = atob(e),
          i = [];
        for (let e = 0; e < r.length; e += n) {
          let t = r.slice(e, e + n),
            a = [];
          for (let e = 0; e < t.length; e += 1) a.push(t.codePointAt(e) ?? 0);
          let o = new Uint8Array(a);
          i.push(o);
        }
        return new Blob(i, { type: t });
      }),
      (E = (...e) => e.filter(Boolean).join(` `)),
      (D = (e) => E(e?.firstName, e?.lastName)),
      (O = (e) =>
        e == null
          ? null
          : e.toLocaleString(`en-AU`, { style: `currency`, currency: `AUD` })));
  }))();
}
export {
  C as a,
  E as c,
  l as d,
  p as f,
  w as i,
  h as l,
  S as n,
  D as o,
  O as r,
  k as s,
  T as t,
  y as u,
};
