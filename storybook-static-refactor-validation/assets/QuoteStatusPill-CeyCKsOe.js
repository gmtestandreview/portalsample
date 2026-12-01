'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { g as t } from './react-runtime-CRRwjgl8.js';
import { F as n, P as r } from './ui-CQTUr4_P.js';
import { D as i, p as a } from './helperFunctions-o35Al9dn.js';
var o, s;
function c() {
  return (c = e(() => {
    (n(),
      a(),
      (o = t()),
      (s = ({ status: e }) => {
        let t = ((e) => {
          switch (e) {
            case `Report - In progress`:
            case `Report - Issued`:
            case `Report - Withdrawn`:
            case `Artefact - Received`:
            case `Quote - Accepted`:
              return {
                bgColour: `success-dark`,
                textColour: `light`,
                text: `Quotation accepted`,
              };
            case `Quote - Declined`:
              return {
                bgColour: `danger`,
                textColour: `light`,
                text: `Quotation declined`,
              };
            case `Quote - Expired`:
              return {
                bgColour: `danger-light`,
                textColour: `dark`,
                text: `Quotation expired`,
              };
            case `Quote - Closed`:
              return {
                bgColour: `dark-gray`,
                textColour: `light`,
                text: `Quotation closed`,
              };
            default:
              return { bgColour: `info`, textColour: `light`, text: e };
          }
        })(i(e) ?? e);
        return (0, o.jsx)(r, {
          pill: !0,
          bg: t.bgColour,
          text: t.textColour,
          children: t.text,
        });
      }));
    try {
      ((s.displayName = `QuoteStatusPill`),
        (s.__docgenInfo = {
          description: `Show the status pill according to the status of the requestitem`,
          displayName: `QuoteStatusPill`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/Pill/QuoteStatusPill.tsx`,
          methods: [],
          props: {
            status: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Pill/QuoteStatusPill.tsx`,
                  name: `StatusPillProps`,
                },
              ],
              description: ``,
              name: `status`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Pill/QuoteStatusPill.tsx`,
                name: `StatusPillProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
          },
          tags: { param: `props StatusPillProps`, returns: `jsx` },
        }));
    } catch {}
  }))();
}
export { c as n, s as t };
