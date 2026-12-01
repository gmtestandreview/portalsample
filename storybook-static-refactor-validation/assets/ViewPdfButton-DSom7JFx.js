'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { g as t } from './react-runtime-CRRwjgl8.js';
import { M as n, N as r } from './ui-CQTUr4_P.js';
import { n as i, t as a } from './BlockUISpinner-CYOs6fVk.js';
import './media-print-Ir11H7f3.js';
import { n as o, t as s } from './GoogleAnalytics-CLW8fd84.js';
var c, l;
function u() {
  return (u = e(() => {
    (r(),
      i(),
      s(),
      (c = t()),
      (l = (e) => {
        let { text: t, fileSize: r, isLoaded: i, getPdf: s, gaLabel: l } = e;
        return (0, c.jsx)(`div`, {
          className: `text-end`,
          children: i
            ? (0, c.jsxs)(c.Fragment, {
                children: [
                  (0, c.jsxs)(n, {
                    variant: `secondary`,
                    className: `ms-md-auto mb-3`,
                    onClick: (e) => {
                      (s(), o(l, `download`));
                    },
                    children: [
                      t,
                      (0, c.jsx)(`i`, {
                        className: `icon-download ms-2`,
                        'aria-hidden': `true`,
                      }),
                    ],
                  }),
                  (0, c.jsxs)(`span`, {
                    id: `acrobat-note`,
                    className: `d-block small`,
                    children: [
                      `Requires Acrobat PDF reader - PDF file size `,
                      r,
                    ],
                  }),
                ],
              })
            : (0, c.jsx)(a, {
                partial: !0,
                children: (0, c.jsx)(`p`, { children: `Loading data...` }),
              }),
        });
      }));
    try {
      ((l.displayName = `ViewPdfButton`),
        (l.__docgenInfo = {
          description: `Show the quote button and open in a new tab to view the pdf`,
          displayName: `ViewPdfButton`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/Utilities/ViewPdfButton.tsx`,
          methods: [],
          props: {
            text: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Utilities/ViewPdfButton.tsx`,
                  name: `ViewPdfButtonProps`,
                },
              ],
              description: ``,
              name: `text`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Utilities/ViewPdfButton.tsx`,
                name: `ViewPdfButtonProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            fileSize: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Utilities/ViewPdfButton.tsx`,
                  name: `ViewPdfButtonProps`,
                },
              ],
              description: ``,
              name: `fileSize`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Utilities/ViewPdfButton.tsx`,
                name: `ViewPdfButtonProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            isLoaded: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Utilities/ViewPdfButton.tsx`,
                  name: `ViewPdfButtonProps`,
                },
              ],
              description: ``,
              name: `isLoaded`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Utilities/ViewPdfButton.tsx`,
                name: `ViewPdfButtonProps`,
              },
              required: !0,
              tags: {},
              type: { name: `boolean` },
            },
            getPdf: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Utilities/ViewPdfButton.tsx`,
                  name: `ViewPdfButtonProps`,
                },
              ],
              description: ``,
              name: `getPdf`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Utilities/ViewPdfButton.tsx`,
                name: `ViewPdfButtonProps`,
              },
              required: !0,
              tags: {},
              type: { name: `() => void` },
            },
            gaLabel: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Utilities/ViewPdfButton.tsx`,
                  name: `ViewPdfButtonProps`,
                },
              ],
              description: ``,
              name: `gaLabel`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Utilities/ViewPdfButton.tsx`,
                name: `ViewPdfButtonProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
          },
          tags: { param: `props ViewPdfQuoteProps`, returns: `jsx` },
        }));
    } catch {}
  }))();
}
export { u as n, l as t };
