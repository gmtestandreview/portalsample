'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { g as t } from './react-runtime-CRRwjgl8.js';
import { D as n, E as r, O as i, c as a, k as o, s } from './ui-CQTUr4_P.js';
import { n as c, t as l } from './paFilterMenu-DuugNsQb.js';
var u, d;
function f() {
  return (f = e(() => {
    (n(),
      a(),
      o(),
      c(),
      (u = t()),
      (d = (e) => {
        let {
          containerClassName: t = ``,
          className: n = ``,
          initialFilters: a,
          setInitialFilters: o,
          setCurrentPage: c,
        } = e;
        return (0, u.jsx)(r, {
          className: t,
          children: (0, u.jsx)(s, {
            className: n,
            children: (0, u.jsx)(i, {
              className: `d-flex justify-content-end`,
              children: (0, u.jsx)(l, {
                setCurrentPage: c,
                initialFilters: a,
                setInitialFilters: o,
              }),
            }),
          }),
        });
      }));
    try {
      ((d.displayName = `paSearchFilter`),
        (d.__docgenInfo = {
          description: `Combines search and filter controls for pattern approval requests.`,
          displayName: `paSearchFilter`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/SearchFilter/TypeApproval/paSearchFilter.tsx`,
          methods: [],
          props: {
            containerClassName: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/types.ts`,
                  name: `PaSearchFilterProps`,
                },
              ],
              description: ``,
              name: `containerClassName`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/types.ts`,
                name: `PaSearchFilterProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            className: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/types.ts`,
                  name: `PaSearchFilterProps`,
                },
              ],
              description: ``,
              name: `className`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/types.ts`,
                name: `PaSearchFilterProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            initialFilters: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/types.ts`,
                  name: `PaSearchFilterProps`,
                },
              ],
              description: ``,
              name: `initialFilters`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/types.ts`,
                name: `PaSearchFilterProps`,
              },
              required: !0,
              tags: {},
              type: { name: `PatternApprovalDashboardDto` },
            },
            setInitialFilters: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/types.ts`,
                  name: `PaSearchFilterProps`,
                },
              ],
              description: ``,
              name: `setInitialFilters`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/types.ts`,
                name: `PaSearchFilterProps`,
              },
              required: !0,
              tags: {},
              type: {
                name: `Dispatch<SetStateAction<PatternApprovalDashboardDto | undefined>>`,
              },
            },
            setCurrentPage: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/types.ts`,
                  name: `PaSearchFilterProps`,
                },
              ],
              description: ``,
              name: `setCurrentPage`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/types.ts`,
                name: `PaSearchFilterProps`,
              },
              required: !0,
              tags: {},
              type: { name: `Dispatch<SetStateAction<number>>` },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
export { f as n, d as t };
