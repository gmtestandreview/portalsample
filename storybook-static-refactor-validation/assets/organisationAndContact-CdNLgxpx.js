'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { c as t, l as n, r } from './common-DM2Xo07H.js';
import { a as i, c as a, o, r as s } from './contactValidation-DU3hZdlR.js';
var c, l;
function u() {
  return (u = e(() => {
    (o(),
      n(),
      r(),
      (c = () => ({
        businessWebsiteAddress: t(
          `Business website address is not a valid website address`,
        )
          .label(`Business website address`)
          .maxLength(100)
          .optional(),
        contact: a(`isPrincipalContact`, s),
      })),
      (l = () => ({
        businessWebsiteAddress: t(
          `Business website address is not a valid website address`,
        )
          .label(`Business website address`)
          .nullable()
          .maxLength(100),
        contact: a(`isPrincipalContact`, i),
      })));
  }))();
}
export { l as n, c as r, u as t };
