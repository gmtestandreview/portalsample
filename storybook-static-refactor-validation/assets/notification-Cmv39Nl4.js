'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { n as t, t as n } from './sessionStorageCache-QAxaqva5.js';
var r, i, a, o, s, c, l, u, d, f, p, m, h, g, _;
function v() {
  return (v = e(() => {
    (t(),
      (r = `branchModalNotification`),
      (i = `dashboardNotification`),
      (a = `getStartedNotification`),
      (o = `dashboardInfoNotification`),
      (s = () => n().getItem(r)),
      (c = () => n().getItem(i)),
      (l = () => n().getItem(a)),
      (u = () => n().getItem(o)),
      (d = (e) => {
        n().setItem(e, r);
      }),
      (f = (e) => {
        n().setItem(e, i);
      }),
      (p = (e) => {
        n().setItem(e, a);
      }),
      (m = () => {
        n().removeItem(r);
      }),
      (h = () => {
        n().removeItem(i);
      }),
      (g = () => {
        n().removeItem(a);
      }),
      (_ = () => {
        n().removeItem(o);
      }));
  }))();
}
export {
  s as a,
  l as c,
  f as d,
  p as f,
  g as i,
  v as l,
  _ as n,
  u as o,
  h as r,
  c as s,
  m as t,
  d as u,
};
