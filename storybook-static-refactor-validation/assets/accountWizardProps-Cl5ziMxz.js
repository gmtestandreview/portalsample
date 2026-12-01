'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { ft as t, ht as n, z as r } from './iframe-CffCyD2k.js';
import { n as i, t as a } from './silentRequest-DpZYktsX.js';
import { c as o, o as s, r as c, s as l } from './forms-D2peIh7Y.js';
import { a as u, c as d, l as f, r as p } from './common-DM2Xo07H.js';
import { n as m, t as h } from './addressValidation-DzfReEJB.js';
var g, _, v;
function y() {
  return (y = e(() => {
    (o(),
      m(),
      p(),
      f(),
      (g = (e) =>
        c({
          businessOrTradingName: u(e.businessOrTradingName)
            .allowedFormat(!0)
            .minEntered(2)
            .maxLength(160),
          branchOrLocationName: u(e.branchOrLocationName)
            .allowedFormat(!0)
            .minEntered(2)
            .maxLength(160),
          isDefaultOrganisation: s().optional(),
          businessWebsiteAddress: d(
            `Business website address is not a valid website address`,
          )
            .label(`Business website address`)
            .maxLength(100)
            .optional(),
          streetAddress: h(`Street address`),
          postalAddressSameAsStreetAddress: s().optional(),
          postalAddress: l().when(`postalAddressSameAsStreetAddress`, {
            is: !1,
            then: (e) => h(`Postal address`),
            otherwise: (e) => l(),
          }),
        })),
      (_ = g({
        businessOrTradingName: `Business/trading name`,
        branchOrLocationName: `Branch/location name`,
      })),
      (v = g({
        businessOrTradingName: `Business or trading name`,
        branchOrLocationName: `Branch or location name`,
      })));
  }))();
}
var b, x, S, C, w, T;
function E() {
  return (E = e(() => {
    (n(),
      a(),
      (b = (e, t) => {
        if (e.length === 0) throw Error(t);
      }),
      (x = async (e, t) => {
        let n = new r(),
          a = await t.acquireTokenSilent(i(e[0]));
        return (
          n.setAuthToken(a.accessToken),
          { client: n, accessToken: a.accessToken }
        );
      }),
      (S = async (e, t, n, r) => {
        let { client: i } = await x(e, t);
        await i.completeAccountDetails({ formStep: { ...n } }, r);
      }),
      (C = (e, t, n, r) => async (i) => {
        b(e, r);
        let { client: a } = await x(e, t);
        return { stepValues: { ...(await n(a, i)).stepValues } };
      }),
      (w = () => ({
        id: ``,
        abn: ``,
        branchOrLocationName: ``,
        isDefaultOrganisation: void 0,
        businessWebsiteAddress: ``,
        businessEmailAddress: ``,
        contact: {},
        streetAddress: {},
        postalAddressSameAsStreetAddress: void 0,
        postalAddress: {},
        timestamp: ``,
      })),
      (T = (e) => ({
        isDefaultOrganisation: e,
        postalAddress: (e) => e.postalAddressSameAsStreetAddress === !0,
        contact: { titleOther: (e) => e.contact?.title !== t.Other },
      })));
  }))();
}
export {
  C as a,
  v as c,
  E as i,
  y as l,
  x as n,
  b as o,
  w as r,
  S as s,
  T as t,
  _ as u,
};
