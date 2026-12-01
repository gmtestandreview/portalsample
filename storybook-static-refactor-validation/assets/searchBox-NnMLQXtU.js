'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { g as t, y as n } from './react-runtime-CRRwjgl8.js';
import {
  M as r,
  N as i,
  _ as a,
  b as o,
  v as s,
  y as c,
} from './ui-CQTUr4_P.js';
var l, u, d;
function f() {
  return (f = e(() => {
    (i(),
      o(),
      s(),
      (l = n()),
      (u = t()),
      (d = (e) => {
        let {
            containerClassName: t = ``,
            className: n = ``,
            onSearchSubmit: i,
            initialSearchValue: o = ``,
            placeholder: s = ``,
          } = e,
          [d, f] = (0, l.useState)(o),
          p = (0, l.useRef)(null);
        function m(e) {
          (f(``), p.current?.focus(), i(void 0));
        }
        return (0, u.jsxs)(c.Group, {
          id: `dash-search`,
          className: `form-field-container ${t} ${d ? `active` : ``}`,
          children: [
            (0, u.jsx)(c.Label, {
              htmlFor: `dash-search-input`,
              className: `visually-hidden`,
              children: `Search manufacturer, model, serial`,
            }),
            (0, u.jsxs)(a, {
              className: n,
              children: [
                (0, u.jsx)(a.Text, {
                  id: `search-icon`,
                  className: `border-0`,
                  children: (0, u.jsx)(`i`, {
                    className: `icon-search text-primary`,
                    'aria-hidden': `true`,
                  }),
                }),
                (0, u.jsx)(c.Control, {
                  ref: p,
                  id: `dash-search-input`,
                  type: `text`,
                  className: `-mb-0 px-0 outline-0 border-0`,
                  placeholder: s,
                  'aria-label': `Type keyword and press Enter key to search.`,
                  value: d || ``,
                  onChange: (e) => {
                    e.target.value.length === 0 ? m() : f(e.target.value);
                  },
                  onKeyDown: (e) => {
                    e.key === `Enter` && (e.preventDefault(), i(d));
                  },
                  autoComplete: `off`,
                  'data-pii': `SearchBox`,
                }),
                d &&
                  (0, u.jsx)(a.Text, {
                    className: `p-0 border-0`,
                    children: (0, u.jsxs)(r, {
                      'data-testid': `clear-search-button`,
                      onClick: (e) => {
                        m(e);
                      },
                      variant: `tertiary`,
                      className: `ms-md-auto`,
                      children: [
                        (0, u.jsx)(`i`, {
                          className: `icon-close me-1`,
                          'aria-hidden': `true`,
                        }),
                        (0, u.jsx)(`span`, {
                          className: `visually-hidden`,
                          children: `Clear keyword`,
                        }),
                      ],
                    }),
                  }),
              ],
            }),
          ],
        });
      }));
    try {
      ((d.displayName = `searchBox`),
        (d.__docgenInfo = {
          description: `Renders the dashboard search field and its submit control.`,
          displayName: `searchBox`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/SearchFilter/searchBox.tsx`,
          methods: [],
          props: {
            containerClassName: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/searchBoxProps.ts`,
                  name: `SearchBoxProps`,
                },
              ],
              description: ``,
              name: `containerClassName`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/searchBoxProps.ts`,
                name: `SearchBoxProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            className: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/searchBoxProps.ts`,
                  name: `SearchBoxProps`,
                },
              ],
              description: ``,
              name: `className`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/searchBoxProps.ts`,
                name: `SearchBoxProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            onSearchSubmit: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/searchBoxProps.ts`,
                  name: `SearchBoxProps`,
                },
              ],
              description: ``,
              name: `onSearchSubmit`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/searchBoxProps.ts`,
                name: `SearchBoxProps`,
              },
              required: !0,
              tags: {},
              type: { name: `(searchValue?: string | undefined) => void` },
            },
            initialSearchValue: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/searchBoxProps.ts`,
                  name: `SearchBoxProps`,
                },
              ],
              description: ``,
              name: `initialSearchValue`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/searchBoxProps.ts`,
                name: `SearchBoxProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            placeholder: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/searchBoxProps.ts`,
                  name: `SearchBoxProps`,
                },
              ],
              description: ``,
              name: `placeholder`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/searchBoxProps.ts`,
                name: `SearchBoxProps`,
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
export { f as n, d as t };
