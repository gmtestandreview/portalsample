'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { ht as t, mt as n } from './iframe-CffCyD2k.js';
import { c as r, r as i, s as a } from './forms-D2peIh7Y.js';
import {
  a as o,
  d as s,
  l as c,
  o as l,
  r as u,
  t as d,
  u as f,
} from './common-DM2Xo07H.js';
var p, m, h, g, _, v, y, b, x, S, C, w, T;
function E() {
  return (E = e(() => {
    (r(),
      c(),
      t(),
      s(),
      u(),
      (p = (e, t = !0) =>
        (t ? l(e) : o(e)).minEntered(2).maxLength(100).nameAllowedFormat(!1)),
      (m = (e, t = !0) =>
        (t ? l(e) : o(e))
          .nameAllowedFormat(!1)
          .maxLength(100)
          .allowedFormat(
            !1,
            `Other title`,
            `Please enter a valid other title`,
          )),
      (h = (e, t, n = !0) =>
        (n ? l(e) : o(e)).minEntered(2).maxLength(t).nameAllowedFormat(!1)),
      (g = (e, t = !0) =>
        (t ? l(e) : o(e)).minEntered(2).maxLength(99).allowedFormat(!0)),
      (_ = () => (e, t) =>
        f(e) || t.parent.mobile?.length !== 0 || t.parent.phone?.length !== 0),
      (v = (e, t = !0, n = `Please enter a valid Business phone`) =>
        o(e)
          .minEntered(6)
          .maxLength(12)
          .phone(!1, void 0, n)
          .test(
            `Please provide at least one phone number.`,
            `${e} is required`,
            t ? _() : () => !0,
          )),
      (y = (e, t = !0) =>
        o(e)
          .minEntered(10)
          .maxLength(12)
          .phone(!0, void 0, `Please enter a valid Mobile phone`)
          .test(
            `Please provide at least one phone number.`,
            `${e} is required`,
            t ? _() : () => !0,
          )),
      (b = () =>
        i({
          title: p(`Title`, !1),
          titleOther: m(`Title other`),
          firstName: h(`First name`, 50),
          lastName: h(`Last name`, 99),
          role: g(`Role`, !1),
          phone: v(`Business phone`),
          mobile: y(`Mobile phone`),
          email: d(`Email address`),
        })),
      (x = () =>
        i({
          title: p(`Title`, !1),
          titleOther: m(`Title other`, !1),
          firstName: h(`First name`, 50, !1),
          lastName: h(`Last name`, 99, !1),
          role: g(`Role`, !1),
          phone: v(`Business phone`, !1),
          mobile: y(`Mobile phone`, !1),
          email: d(`Email address`, !1),
        })),
      (S = () => x().shape({ email: d(`Email address`) })),
      (C = b),
      (w = x),
      (T = (e, t) =>
        a().when(e, { is: (e) => e === n.No, then: t, otherwise: () => a() })));
  }))();
}
export { x as a, T as c, S as i, w as n, E as o, b as r, v as s, C as t };
