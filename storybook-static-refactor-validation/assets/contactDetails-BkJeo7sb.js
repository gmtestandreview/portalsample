'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { g as t } from './react-runtime-CRRwjgl8.js';
import { c as n, s as r } from './ui-CQTUr4_P.js';
import { n as i, t as a } from './RhfContactDetails-D6VyCKMH.js';
import { n as o, t as s } from './ContactInfoAlert-C0Wgtf_9.js';
var c, l;
function u() {
  return (u = e(() => {
    (n(),
      i(),
      o(),
      (c = t()),
      (l = () =>
        (0, c.jsxs)(c.Fragment, {
          children: [
            (0, c.jsxs)(s, {
              children: [
                (0, c.jsx)(`p`, {
                  className: `mb-0`,
                  children: (0, c.jsx)(`strong`, {
                    children: `Important information`,
                  }),
                }),
                (0, c.jsx)(`p`, {
                  children: `Your contact details are the stored contact information which can be used for new request that you submit on this portal.`,
                }),
              ],
            }),
            (0, c.jsxs)(r, {
              className: `mb-4`,
              children: [
                (0, c.jsx)(`h2`, { className: `mb-2 h3`, children: `Contact` }),
                (0, c.jsx)(`p`, {
                  className: `mb-4`,
                  children: `Please fill out your contact details`,
                }),
                (0, c.jsx)(
                  a,
                  { name: `contact`, roleLabel: `Role (optional)` },
                  `contact`,
                ),
              ],
            }),
          ],
        })));
    try {
      ((l.displayName = `contactDetails`),
        (l.__docgenInfo = {
          description: `Renders the contact details fields used in account and request forms.`,
          displayName: `contactDetails`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/routes/contact/contactDetails.tsx`,
          methods: [],
          props: {},
          tags: {},
        }));
    } catch {}
  }))();
}
export { u as n, l as t };
