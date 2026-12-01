'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { ht as t, ut as n } from './iframe-CffCyD2k.js';
import { a as r, c as i, o as a, r as o, s } from './forms-D2peIh7Y.js';
import { a as c, l, o as u, r as d } from './common-DM2Xo07H.js';
var f;
function p() {
  return (p = e(() => {
    (i(),
      l(),
      t(),
      d(),
      (f = (e) =>
        o().shape({
          isManuallyEntered: a(),
          line1: r().when(`isManuallyEntered`, {
            is: !0,
            then: (e) => u(`Address line 1`).allowedFormat(!0).maxLength(250),
            otherwise: (e) => r(),
          }),
          line2: r().when(`isManuallyEntered`, {
            is: !0,
            then: (e) => c(`Address line 2`).allowedFormat(!0).maxLength(250),
            otherwise: (e) => r(),
          }),
          line3: r().when(`isManuallyEntered`, {
            is: !0,
            then: (e) => c(`Address line 3`).allowedFormat(!0).maxLength(250),
            otherwise: (e) => r(),
          }),
          postcode: r().when(`isManuallyEntered`, {
            is: !0,
            then: (e) =>
              u(`Postcode`).fixedDigits(
                4,
                `Postcode`,
                `Please enter a valid postcode`,
              ),
            otherwise: (e) => r(),
          }),
          state: s().when([`isManuallyEntered`], {
            is: !0,
            then: (e) => s().oneOf(Object.values(n), `State is required`),
            otherwise: (e) => s(),
          }),
          suburb: r().when([`isManuallyEntered`], {
            is: !0,
            then: (e) => u(`Suburb`).allowedFormat(!0).maxLength(80),
            otherwise: (e) => r(),
          }),
          searchText: r().when([`isManuallyEntered`], {
            is: !0,
            then: (e) => r(),
            otherwise: (t) => r().required(`${e} is required`),
          }),
        })));
  }))();
}
export { p as n, f as t };
