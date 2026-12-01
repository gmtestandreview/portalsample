'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { c as t, l as n } from './iframe-CffCyD2k.js';
import { g as r } from './react-runtime-CRRwjgl8.js';
import {
  D as i,
  E as a,
  O as o,
  c as s,
  k as c,
  s as l,
} from './ui-CQTUr4_P.js';
import { r as u, t as d } from './hooks-U-__0z3o.js';
import { n as f, t as p } from './filterMenu-DvhdOVTU.js';
import { n as m, t as h } from './searchBox-NnMLQXtU.js';
var g, _;
function v() {
  return (v = e(() => {
    (i(),
      s(),
      c(),
      f(),
      m(),
      d(),
      t(),
      (g = r()),
      (_ = (e) => {
        let {
            containerClassName: t = ``,
            className: r = ``,
            initialFilters: i,
            setInitialFilters: s,
            setCurrentPage: c,
            placeholder: d = ``,
          } = e,
          f = u();
        return (0, g.jsx)(a, {
          className: t,
          children: (0, g.jsx)(l, {
            className: r,
            children: (0, g.jsxs)(o, {
              className: `d-flex justify-content-between align-items-center`,
              children: [
                (0, g.jsx)(h, {
                  containerClassName: `d-block me-3 mb-0 col col-lg-7`,
                  onSearchSubmit: (e) => {
                    (c(1),
                      s((t) => ({
                        ...t,
                        filterSearchText: e,
                        filterCurrentPage: 1,
                      })));
                    let t = {
                      filterYearType: i?.filterYearType,
                      filterStatusType: i?.filterStatusType,
                      filtersChanged: i?.filtersChanged,
                      filterCurrentPage: 1,
                      filterActiveTab: i?.filterActiveTab,
                      filterSearchText: e,
                    };
                    f?.setUserProfile({ testingCalibrationDashboard: t });
                  },
                  ...n({ initialSearchValue: i?.filterSearchText }),
                  placeholder: d,
                }),
                (0, g.jsx)(`span`, {
                  className: `text-end`,
                  children: (0, g.jsx)(p, {
                    setCurrentPage: c,
                    initialFilters: i,
                    setInitialFilters: s,
                  }),
                }),
              ],
            }),
          }),
        });
      }));
    try {
      ((_.displayName = `SearchFilter`),
        (_.__docgenInfo = {
          description: `Combines the dashboard search box and filter menu.`,
          displayName: `SearchFilter`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/SearchFilter/index.tsx`,
          methods: [],
          props: {
            containerClassName: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/types.ts`,
                  name: `SearchFilterProps`,
                },
              ],
              description: ``,
              name: `containerClassName`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/types.ts`,
                name: `SearchFilterProps`,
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
                  name: `SearchFilterProps`,
                },
              ],
              description: ``,
              name: `className`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/types.ts`,
                name: `SearchFilterProps`,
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
                  name: `SearchFilterProps`,
                },
              ],
              description: ``,
              name: `initialFilters`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/types.ts`,
                name: `SearchFilterProps`,
              },
              required: !0,
              tags: {},
              type: { name: `UserProfile | undefined` },
            },
            setInitialFilters: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/types.ts`,
                  name: `SearchFilterProps`,
                },
              ],
              description: ``,
              name: `setInitialFilters`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/types.ts`,
                name: `SearchFilterProps`,
              },
              required: !0,
              tags: {},
              type: {
                name: `Dispatch<SetStateAction<UserProfile | undefined>>`,
              },
            },
            setCurrentPage: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/types.ts`,
                  name: `SearchFilterProps`,
                },
              ],
              description: ``,
              name: `setCurrentPage`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/types.ts`,
                name: `SearchFilterProps`,
              },
              required: !0,
              tags: {},
              type: { name: `Dispatch<SetStateAction<number>>` },
            },
            placeholder: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/types.ts`,
                  name: `SearchFilterProps`,
                },
              ],
              description: ``,
              name: `placeholder`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/types.ts`,
                name: `SearchFilterProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
export { v as n, _ as t };
