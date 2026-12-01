'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = /^[A-Za-z0-9][A-Za-z0-9-]{0,79}$/),
      (n = /^[1-9]\d*$/),
      (r = (e) => (!e || !t.test(e) ? null : e)),
      (i = (e) => {
        if (!e || !n.test(e)) return null;
        let t = Number(e);
        return Number.isSafeInteger(t) ? t : null;
      }));
  }))();
}
export { i as n, a as r, r as t };
