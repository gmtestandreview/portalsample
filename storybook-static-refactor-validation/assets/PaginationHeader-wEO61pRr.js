'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { g as t } from './react-runtime-CRRwjgl8.js';
var n, r;
function i() {
  return (i = e(() => {
    ((n = t()),
      (r = ({ totalCount: e, pageSize: t, currentPage: r }) => {
        let i = (r - 1) * t + 1,
          a = Math.min(r * t, e);
        return (0, n.jsxs)(`span`, {
          hidden: e <= 0,
          children: [
            `Displaying `,
            (0, n.jsxs)(`strong`, { children: [i, ` - `, a] }),
            ` of `,
            (0, n.jsx)(`strong`, { children: e }),
            (0, n.jsx)(`span`, {
              className: `visually-hidden`,
              children: ` Results`,
            }),
          ],
        });
      }));
    try {
      ((r.displayName = `PaginationHeader`),
        (r.__docgenInfo = {
          description: `Displays the visible result range and total result count for a page.`,
          displayName: `PaginationHeader`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/PaginationHeader/index.tsx`,
          methods: [],
          props: {
            totalCount: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/PaginationHeader/index.tsx`,
                  name: `CustomPaginationHeaderProps`,
                },
              ],
              description: ``,
              name: `totalCount`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/PaginationHeader/index.tsx`,
                name: `CustomPaginationHeaderProps`,
              },
              required: !0,
              tags: {},
              type: { name: `number` },
            },
            pageSize: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/PaginationHeader/index.tsx`,
                  name: `CustomPaginationHeaderProps`,
                },
              ],
              description: ``,
              name: `pageSize`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/PaginationHeader/index.tsx`,
                name: `CustomPaginationHeaderProps`,
              },
              required: !0,
              tags: {},
              type: { name: `number` },
            },
            currentPage: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/PaginationHeader/index.tsx`,
                  name: `CustomPaginationHeaderProps`,
                },
              ],
              description: ``,
              name: `currentPage`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/PaginationHeader/index.tsx`,
                name: `CustomPaginationHeaderProps`,
              },
              required: !0,
              tags: {},
              type: { name: `number` },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
export { i as n, r as t };
