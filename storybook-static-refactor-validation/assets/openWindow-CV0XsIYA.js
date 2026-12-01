'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
var t, n, r, i, a, o;
function s() {
  return (s = e(() => {
    ((t = `_blank`),
      (n = `noopener,noreferrer`),
      (r = (e) =>
        e.startsWith(`/`) &&
        !e.startsWith(`//`) &&
        !/^[a-z][a-z\d+\-.]*:/i.test(e)),
      (i = (e) => {
        let r = window.open(e, t, n);
        r && (r.opener = null);
      }),
      (a = (e) => {
        r(e) && i(e);
      }),
      (o = (e, t) => {
        i(`${e}#page=${encodeURIComponent(t)}`);
      }));
  }))();
}
export { i, a as n, o as r, s as t };
