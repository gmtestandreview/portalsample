'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
var t, n, r, i, a;
function o() {
  return (o = e(() => {
    ((t = (e, t) => {
      let n = globalThis.sessionStorage,
        r = n.getItem(e);
      if (r && r !== ``)
        try {
          let e = JSON.parse(r);
          return t ? t(e) : e;
        } catch {
          n.removeItem(e);
          return;
        }
    }),
      (n = (e, t, n = JSON.stringify) => {
        globalThis.sessionStorage.setItem(t, n(e));
      }),
      (r = (e) => {
        globalThis.sessionStorage.removeItem(e);
      }),
      (i = () => {
        globalThis.sessionStorage.clear();
      }),
      (a = () => ({ getItem: t, setItem: n, removeItem: r, clear: i })));
  }))();
}
export { o as n, a as t };
