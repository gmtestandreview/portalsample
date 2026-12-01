'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { S as t, b as n, y as r } from './iframe-CffCyD2k.js';
import { g as i, y as a } from './react-runtime-CRRwjgl8.js';
import {
  D as o,
  E as s,
  M as c,
  N as l,
  O as u,
  S as d,
  b as f,
  c as p,
  k as m,
  s as h,
  x as g,
  y as _,
} from './ui-CQTUr4_P.js';
import { n as v, t as y } from './GoogleAnalytics-CLW8fd84.js';
import { n as b, t as x } from './RhfRadioButtonGroup-JPRFkrB6.js';
import { r as S, t as C } from './constants-DJqPdWtw.js';
var w, T, E;
function D() {
  return (D = e(() => {
    (S(),
      (w = (e) => {
        let t = 0;
        return (
          e?.filterYearType &&
            e.filterYearType !== C.filterYearType &&
            (t += 1),
          e?.filterStatusType &&
            e.filterStatusType !== C.filterStatusType &&
            (t += 1),
          e?.filterSortOrder &&
            e.filterSortOrder !== C.filterSortOrder &&
            (t += 1),
          t
        );
      }),
      (T = (e, t, n) => {
        let { filterYearType: r, filterStatusType: i, filterSortOrder: a } = e,
          o = i !== C.filterStatusType || r !== C.filterYearType;
        return (
          n(1),
          {
            filterYearType: r,
            filterStatusType: i,
            filtersChanged: o,
            filterSortOrder: a,
            filterCurrentPage: 1,
            filterActiveTab: t?.filterActiveTab,
            filterSearchText: t?.filterSearchText,
          }
        );
      }),
      (E = (e, t) => (
        t(1),
        {
          filterYearType: C.filterYearType,
          filterStatusType: C.filterStatusType,
          filtersChanged: C.filtersChanged,
          filterCurrentPage: 1,
          filterActiveTab: e?.filterActiveTab,
          filterSearchText: e?.filterSearchText,
        }
      )));
  }))();
}
var O, k;
function A() {
  return (A = e(() => {
    (p(),
      m(),
      l(),
      f(),
      d(),
      o(),
      n(),
      b(),
      S(),
      y(),
      D(),
      (O = i()),
      (k = ({
        containerClassName: e,
        initialFilters: t,
        formValues: n,
        methods: i,
        filterStatus: a,
        filterYear: o,
        show: l,
        setShow: d,
        closeBtnRef: f,
        statusFilterDisabled: p,
        yearClassName: m,
        handleClose: y,
        handleResetFilters: b,
        onSubmit: S,
      }) => {
        let { handleSubmit: T, reset: E } = i;
        return (0, O.jsxs)(g, {
          align: `end`,
          id: `search-filter-dropdown`,
          'data-testid': `search-filter-dropdown`,
          className: e,
          show: l,
          onToggle: (e) => {
            (v(`search-filter-dropdown`), d(e), e || f.current?.click());
          },
          children: [
            (0, O.jsxs)(g.Toggle, {
              id: `filter-dropdown`,
              'aria-haspopup': `true`,
              'aria-expanded': l,
              className: `btn btn-secondary`,
              title: t?.filtersChanged
                ? `${w(t)} filters have been applied`
                : `No filters applied`,
              children: [
                (0, O.jsx)(`i`, {
                  className: `icon-article ms-md-1 me-md-2`,
                  'aria-hidden': `true`,
                }),
                (0, O.jsxs)(`span`, {
                  children: [
                    (0, O.jsx)(`span`, {
                      className: `d-none d-md-inline-block`,
                      children: `Filters `,
                    }),
                    (0, O.jsx)(`span`, {
                      className: `me-md-2`,
                      children: (0, O.jsx)(`output`, {
                        className: `badge badge-sm rounded-pill d-inline fade show ${t?.filtersChanged ? `bg-dark-red text-white` : `bg-transparent text-dark`}`,
                        style: { fontFamily: `monospace`, top: `-10px` },
                        children: t?.filtersChanged
                          ? `${w(t)}`
                          : (0, O.jsx)(`span`, {
                              'aria-hidden': `true`,
                              children: `\xA0`,
                            }),
                      }),
                    }),
                    (0, O.jsx)(`span`, {
                      className: `visually-hidden`,
                      children: ` applied`,
                    }),
                  ],
                }),
              ],
            }),
            (0, O.jsx)(g.Menu, {
              flip: !1,
              className: `filter-menu ${e} shadow`,
              'aria-label': `Filter Menu`,
              children: (0, O.jsx)(r, {
                ...i,
                children: (0, O.jsx)(_, {
                  children: (0, O.jsxs)(s, {
                    children: [
                      (0, O.jsxs)(h, {
                        className: `mb-3 g-0`,
                        children: [
                          (0, O.jsx)(u, {
                            xs: 10,
                            md: 11,
                            children: (0, O.jsxs)(h, {
                              children: [
                                (0, O.jsx)(`h3`, {
                                  className: `visually-hidden`,
                                  children: `Select your dashboard filter options`,
                                }),
                                (0, O.jsx)(u, {
                                  xs: 12,
                                  sm: 6,
                                  className: `pt-2`,
                                  children: (0, O.jsx)(x, {
                                    legend: `Status`,
                                    name: `filterStatusType`,
                                    isSummary: !1,
                                    id: `q-filterStatusType`,
                                    options: a,
                                    onChange: () => {
                                      v(`FilterStatusType`);
                                    },
                                    disabled: p,
                                  }),
                                }),
                                (0, O.jsx)(u, {
                                  xs: 12,
                                  sm: 6,
                                  className: `pt-2`,
                                  children: (0, O.jsx)(x, {
                                    legend: `Year`,
                                    name: `filterYearType`,
                                    id: `q-filterYearType`,
                                    isSummary: !1,
                                    className: m,
                                    options: o,
                                    onChange: () => {
                                      v(`Filteryeartype`);
                                    },
                                  }),
                                }),
                              ],
                            }),
                          }),
                          (0, O.jsx)(u, {
                            xs: 2,
                            md: 1,
                            className: `text-end`,
                            children: (0, O.jsxs)(c, {
                              ref: f,
                              'data-testid': `close-filter-button`,
                              onClick: (e) => {
                                (v(`CloseFilter`), y(e), E(n));
                              },
                              variant: `tertiary`,
                              className: `ms-md-auto`,
                              children: [
                                (0, O.jsx)(`i`, {
                                  className: `icon-close me-1`,
                                  'aria-hidden': `true`,
                                }),
                                (0, O.jsx)(`span`, {
                                  className: `visually-hidden`,
                                  children: `Close filter menu`,
                                }),
                              ],
                            }),
                          }),
                        ],
                      }),
                      (0, O.jsx)(h, {
                        className: `mb-3`,
                        children: (0, O.jsx)(u, {
                          children: (0, O.jsxs)(`div`, {
                            className: `d-grid w-100 gap-3 d-md-flex justify-content-md-between`,
                            children: [
                              (0, O.jsxs)(c, {
                                'data-testid': `cancel-filter-button`,
                                onClick: (e) => {
                                  (v(`CancelFilter`), y(e), E(n));
                                },
                                variant: `tertiary`,
                                className: `me-md-auto -mb-4 order-2 order-md-0`,
                                children: [
                                  (0, O.jsx)(`i`, {
                                    className: `icon-close me-1`,
                                    'aria-hidden': `true`,
                                  }),
                                  ` Cancel`,
                                ],
                              }),
                              (0, O.jsxs)(`div`, {
                                className: `d-grid gap-4 d-md-flex`,
                                children: [
                                  (0, O.jsx)(c, {
                                    'data-testid': `reset-filter-button`,
                                    onClick: (e) => {
                                      (v(`ResetFilter`), b(e), E(C));
                                    },
                                    variant: `secondary`,
                                    className: `me-md-auto order-2 order-md-0`,
                                    children: `Reset`,
                                  }),
                                  (0, O.jsx)(c, {
                                    'data-testid': `apply-filter-button`,
                                    onClick: (e) => {
                                      (v(`ApplyFilter`), T(S)(), y(e));
                                    },
                                    variant: `primary`,
                                    className: `ms-md-auto`,
                                    children: `Show results`,
                                  }),
                                ],
                              }),
                            ],
                          }),
                        }),
                      }),
                    ],
                  }),
                }),
              }),
            }),
          ],
        });
      }));
    try {
      ((k.displayName = `renderFilterMenu`),
        (k.__docgenInfo = {
          description: ``,
          displayName: `renderFilterMenu`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/SearchFilter/renderFilterMenu.tsx`,
          methods: [],
          props: {
            containerClassName: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/renderFilterMenu.tsx`,
                  name: `RenderFilterMenuProps`,
                },
              ],
              description: ``,
              name: `containerClassName`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/renderFilterMenu.tsx`,
                name: `RenderFilterMenuProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            initialFilters: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/renderFilterMenu.tsx`,
                  name: `RenderFilterMenuProps`,
                },
              ],
              description: ``,
              name: `initialFilters`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/renderFilterMenu.tsx`,
                name: `RenderFilterMenuProps`,
              },
              required: !0,
              tags: {},
              type: { name: `FilterMenuState<string> | undefined` },
            },
            formValues: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/renderFilterMenu.tsx`,
                  name: `RenderFilterMenuProps`,
                },
              ],
              description: ``,
              name: `formValues`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/renderFilterMenu.tsx`,
                name: `RenderFilterMenuProps`,
              },
              required: !0,
              tags: {},
              type: { name: `FilterFormValues` },
            },
            methods: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/renderFilterMenu.tsx`,
                  name: `RenderFilterMenuProps`,
                },
              ],
              description: ``,
              name: `methods`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/renderFilterMenu.tsx`,
                name: `RenderFilterMenuProps`,
              },
              required: !0,
              tags: {},
              type: { name: `UseFormReturn<FilterFormValues>` },
            },
            filterStatus: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/renderFilterMenu.tsx`,
                  name: `RenderFilterMenuProps`,
                },
              ],
              description: ``,
              name: `filterStatus`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/renderFilterMenu.tsx`,
                name: `RenderFilterMenuProps`,
              },
              required: !0,
              tags: {},
              type: { name: `RadioButtonProps<string>[]` },
            },
            filterYear: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/renderFilterMenu.tsx`,
                  name: `RenderFilterMenuProps`,
                },
              ],
              description: ``,
              name: `filterYear`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/renderFilterMenu.tsx`,
                name: `RenderFilterMenuProps`,
              },
              required: !0,
              tags: {},
              type: { name: `RadioButtonProps<string>[]` },
            },
            show: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/renderFilterMenu.tsx`,
                  name: `RenderFilterMenuProps`,
                },
              ],
              description: ``,
              name: `show`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/renderFilterMenu.tsx`,
                name: `RenderFilterMenuProps`,
              },
              required: !0,
              tags: {},
              type: { name: `boolean` },
            },
            setShow: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/renderFilterMenu.tsx`,
                  name: `RenderFilterMenuProps`,
                },
              ],
              description: ``,
              name: `setShow`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/renderFilterMenu.tsx`,
                name: `RenderFilterMenuProps`,
              },
              required: !0,
              tags: {},
              type: { name: `React.Dispatch<React.SetStateAction<boolean>>` },
            },
            closeBtnRef: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/renderFilterMenu.tsx`,
                  name: `RenderFilterMenuProps`,
                },
              ],
              description: ``,
              name: `closeBtnRef`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/renderFilterMenu.tsx`,
                name: `RenderFilterMenuProps`,
              },
              required: !0,
              tags: {},
              type: { name: `React.RefObject<HTMLButtonElement | null>` },
            },
            statusFilterDisabled: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/renderFilterMenu.tsx`,
                  name: `RenderFilterMenuProps`,
                },
              ],
              description: ``,
              name: `statusFilterDisabled`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/renderFilterMenu.tsx`,
                name: `RenderFilterMenuProps`,
              },
              required: !0,
              tags: {},
              type: { name: `boolean` },
            },
            yearClassName: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/renderFilterMenu.tsx`,
                  name: `RenderFilterMenuProps`,
                },
              ],
              description: ``,
              name: `yearClassName`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/renderFilterMenu.tsx`,
                name: `RenderFilterMenuProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            handleClose: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/renderFilterMenu.tsx`,
                  name: `RenderFilterMenuProps`,
                },
              ],
              description: ``,
              name: `handleClose`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/renderFilterMenu.tsx`,
                name: `RenderFilterMenuProps`,
              },
              required: !0,
              tags: {},
              type: {
                name: `(event: React.MouseEvent<HTMLButtonElement>) => void`,
              },
            },
            handleResetFilters: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/renderFilterMenu.tsx`,
                  name: `RenderFilterMenuProps`,
                },
              ],
              description: ``,
              name: `handleResetFilters`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/renderFilterMenu.tsx`,
                name: `RenderFilterMenuProps`,
              },
              required: !0,
              tags: {},
              type: {
                name: `(event: React.MouseEvent<HTMLButtonElement>) => void`,
              },
            },
            onSubmit: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/renderFilterMenu.tsx`,
                  name: `RenderFilterMenuProps`,
                },
              ],
              description: ``,
              name: `onSubmit`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/renderFilterMenu.tsx`,
                name: `RenderFilterMenuProps`,
              },
              required: !0,
              tags: {},
              type: { name: `SubmitHandler<FilterFormValues>` },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
var j, M;
function N() {
  return (N = e(() => {
    ((j = a()),
      n(),
      S(),
      D(),
      (M = (e) => {
        let {
            initialFilters: n,
            setInitialFilters: r,
            setCurrentPage: i,
            saveProfile: a,
          } = e,
          [o, s] = (0, j.useState)(!1),
          c = (0, j.useRef)(null),
          l = n ?? C;
        return {
          show: o,
          setShow: s,
          closeBtnRef: c,
          formValues: l,
          methods: t({ values: l }),
          onSubmit: async (e) => {
            let t = T(e, n, i);
            (r(t), await a(t));
          },
          handleClose: (e) => {
            s(!1);
          },
          handleResetFilters: (e) => {
            let t = E(n, i);
            (r(t), a(t), s(!1));
          },
        };
      }));
  }))();
}
export { k as i, M as n, A as r, N as t };
