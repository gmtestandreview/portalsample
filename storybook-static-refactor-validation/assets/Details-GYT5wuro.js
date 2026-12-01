'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { g as t } from './react-runtime-CRRwjgl8.js';
var n, r;
function i() {
  return (i = e(() => {
    ((n = t()),
      (r = ({ id: e, title: t, inlineHelp: r }) =>
        (0, n.jsxs)(`details`, {
          id: e,
          className: `details`,
          children: [
            (0, n.jsx)(`summary`, {
              className: `details-summary`,
              children: (0, n.jsxs)(`span`, {
                className: `details-summary-title`,
                children: [
                  (0, n.jsx)(`i`, {
                    className: `icon-chevron-right me-1`,
                    'aria-hidden': `true`,
                  }),
                  (0, n.jsx)(`span`, { children: t }),
                ],
              }),
            }),
            (0, n.jsx)(`div`, { className: `details-text`, children: r }),
          ],
        })));
    try {
      ((r.displayName = `Details`),
        (r.__docgenInfo = {
          description: ``,
          displayName: `Details`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/forms/Details/index.tsx`,
          methods: [],
          props: {
            id: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/Details/types.ts`,
                  name: `DetailsProps`,
                },
              ],
              description: ``,
              name: `id`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/Details/types.ts`,
                name: `DetailsProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            title: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/Details/types.ts`,
                  name: `DetailsProps`,
                },
              ],
              description: ``,
              name: `title`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/Details/types.ts`,
                name: `DetailsProps`,
              },
              required: !0,
              tags: {},
              type: { name: `ReactNode` },
            },
            inlineHelp: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/Details/types.ts`,
                  name: `DetailsProps`,
                },
              ],
              description: ``,
              name: `inlineHelp`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/Details/types.ts`,
                name: `DetailsProps`,
              },
              required: !1,
              tags: {},
              type: { name: `ReactNode` },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
export { i as n, r as t };
