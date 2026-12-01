const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      './appMessages-BonAWfEF.js',
      './rolldown-runtime-DDwgbJsN.js',
      './iframe-CffCyD2k.js',
      './storybook-runtime-Bcu2wW89.js',
      './preload-helper-DSb8v9u0.js',
      './components-BmzwyQv5.js',
      './chunk-DRQKCCAG-CxyyC9A8.js',
      './react-runtime-CRRwjgl8.js',
      './chunk-W22LQPXL-C_nYUnI8.js',
      './theming-B2H4q8UQ.js',
      './chunk-242VQQM5-D7x23TY9.js',
      './react-18-BH7MkBYP.js',
      './blocks-L7k6zN4Q.js',
      './chunk-QQBDHPVZ-DvhDIEj5.js',
      './react-B9xLkbvg.js',
      './chunk-UAWMPV5J-B4_PAqgC.js',
      './browser-X-SPwIES.js',
      './auth-D86Cnsxy.js',
      './iframe-ufoNZdMb.css',
      './ui-CQTUr4_P.js',
      './orIfEmpty-h7FM9MxE.js',
      './BlockUISpinner-CYOs6fVk.js',
      './BlockUISpinner-BLHYnHi5.css',
      './useHtmlTitle-BpYmpedM.js',
      './useBodyClass-2A_FMJQt.js',
      './utils-Dql9EB1N.js',
      './utilities-BrV7kQdP.js',
      './helperFunctions-o35Al9dn.js',
      './types-Bt4vXtWh.js',
      './dist-Hl4_v7Kp.js',
      './types-DELf2zEt.js',
      './notification-Cmv39Nl4.js',
      './sessionStorageCache-QAxaqva5.js',
      './openWindow-CV0XsIYA.js',
      './purify.es-BShXrkZw.js',
      './AppLogger-C-6zMpdQ.js',
      './AppInsightsService-CIyiQv3p.js',
      './env-DlRr8fbY.js',
      './Pagination-CNFcuQzO.js',
      './PaginationHeader-wEO61pRr.js',
      './slateHtml-Cb554W1B.js',
      './authenticatedClient-8sL1H35f.js',
      './silentRequest-DpZYktsX.js',
    ]),
) => i.map((i) => d[i]);
('use client');
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import {
  $ as t,
  S as n,
  b as r,
  ft as i,
  ht as a,
  it as o,
  mt as s,
  y as c,
} from './iframe-CffCyD2k.js';
import { n as l, t as u } from './preload-helper-DSb8v9u0.js';
import { c as ee, g as d, p as te, y as f } from './react-runtime-CRRwjgl8.js';
import { d as ne, t as re } from './auth-D86Cnsxy.js';
import {
  D as ie,
  E as p,
  M as ae,
  N as m,
  O as h,
  c as g,
  i as _,
  k as v,
  m as y,
  p as b,
  r as x,
  s as S,
} from './ui-CQTUr4_P.js';
import { n as C, r as w, t as T } from './Accordion-Dio9L3m1.js';
import { n as E, t as oe } from './orIfEmpty-h7FM9MxE.js';
import { n as D, t as O } from './BlockUISpinner-CYOs6fVk.js';
import { n as k, t as se } from './Breadcrumb-BS4bgwKn.js';
import { n as A, t as ce } from './BackToDashboardButton-CbQdkJGw.js';
import { n as le, t as j } from './useHtmlTitle-BpYmpedM.js';
import { n as ue, t as M } from './useBodyClass-2A_FMJQt.js';
import { c as de, s as N } from './utils-Dql9EB1N.js';
import { T as fe, p as P } from './helperFunctions-o35Al9dn.js';
import { n as pe, t as F } from './silentRequest-DpZYktsX.js';
import { n as I, t as L } from './AppLogger-C-6zMpdQ.js';
import { n as R, t as z } from './StatusPill-BOqJI86G.js';
import { n as B, t as V } from './authenticatedClient-8sL1H35f.js';
import {
  i as H,
  n as me,
  r as he,
  t as ge,
} from './OrganisationSummary-BOO48Hoa.js';
import { n as _e, t as ve } from './displayRules-BPtBBQdD.js';
import { n as ye, t as be } from './rhfSupportingDocuments-CIwErLQu.js';
import { n as xe, t as Se } from './appDocuments-D3hNPUxl.js';
var U, W;
function G() {
  return (G = e(() => {
    (I(),
      a(),
      B(),
      _e(),
      (U = (e, t, n) => async (r) => {
        if (e === void 0)
          throw Error(`No application id is available to load app details.`);
        if (t.length > 0)
          try {
            return {
              formValues: { ...(await (await V(o, t, n)).getAppDetails(e, r)) },
            };
          } catch (t) {
            throw (
              L.error(`Failed to load app details`, t, { Id: e }),
              Error(`Failed to load app details. Id: ${e}`, { cause: t })
            );
          }
        throw (
          L.verbose(`There are no accounts available to load app details`, {
            Id: e,
            Accounts: t,
          }),
          Error(`There are no accounts available to load app details. Id: ${e}`)
        );
      }),
      (W = (e, n, r) => ({
        initialValues: {},
        loadStepValues: U(e, n, r),
        location: `/summary`,
        title: `Summary and submit`,
        hidingFields: {
          organisationAndContact: {
            branchOrLocationName: (e) =>
              !e.organisationAndContact?.branchOrLocationName,
            isManufacturerHide: (e) =>
              e.organisationAndContact?.isManufacturer === s.Yes ||
              e.organisationAndContact?.isManufacturer === void 0,
            principalInvoiceContactHide: (e) =>
              e.organisationAndContact?.isPrincipalInvoiceContact === s.Yes ||
              e.organisationAndContact?.isPrincipalInvoiceContact === void 0,
            isCurrentOrganisationHide: (e) =>
              e.organisationAndContact?.isManufacturer === s.No,
            contact: {
              titleOther: (e) =>
                e.organisationAndContact?.contact?.title !== i.Other,
            },
            invoiceContact: {
              titleOther: (e) =>
                e.organisationAndContact?.invoiceContact?.title !== i.Other,
            },
          },
          applicationAndInstrument: {
            isApplNewHide: (e) =>
              e.applicationAndInstrument?.patternApprovalType !==
              t.NewCertificate,
            isApplVariationHide: (e) =>
              e.applicationAndInstrument?.patternApprovalType !== t.Variation,
            isApplOtherHide: (e) =>
              e.applicationAndInstrument?.patternApprovalType !==
              t.OtherApproval,
            isApplOIMLHide: (e) =>
              ve.isOIMLHidden(e.applicationAndInstrument ?? {}),
          },
        },
        isSummaryPage: !0,
      })));
  }))();
}
var K;
function q() {
  return (q = e(() => {
    K = (e, t) => {
      e.stopPropagation();
      let n = new URLSearchParams(globalThis.location.search);
      n.set(`tab`, `documents`);
      let r = `${globalThis.location.pathname}?${n.toString()}`;
      (globalThis.history.pushState({}, ``, r),
        globalThis.scrollTo(0, 0),
        t(`documents`));
    };
  }))();
}
var J, Y, Ce, we, X, Z, Q;
function $() {
  return ($ = e(() => {
    (oe(),
      m(),
      v(),
      ie(),
      y(),
      g(),
      _(),
      ee(),
      (J = f()),
      re(),
      r(),
      j(),
      k(),
      M(),
      D(),
      w(),
      A(),
      a(),
      R(),
      P(),
      H(),
      G(),
      me(),
      ye(),
      xe(),
      F(),
      I(),
      N(),
      q(),
      (Y = d()),
      l(),
      (Ce = (0, J.lazy)(() =>
        u(
          () => import(`./appMessages-BonAWfEF.js`).then((e) => (e.r(), e.n)),
          __vite__mapDeps([
            0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18,
            19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35,
            36, 37, 38, 39, 40, 41, 42,
          ]),
          import.meta.url,
        ),
      )),
      (we = 5e3),
      (X = new Set([`details`, `messages`, `documents`, `timeline`])),
      (Z = () => {
        let e = new URLSearchParams(globalThis.location.search).get(`tab`);
        return e && X.has(e) ? e : `details`;
      }),
      (Q = () => {
        let [e, t] = (0, J.useState)(!1),
          [r, i] = (0, J.useState)({}),
          { id: a } = te(),
          { accounts: s, instance: l } = ne(),
          { loadStepValues: u, hidingFields: ee } = (0, J.useMemo)(
            () => W(a, s, l),
            [s, a, l],
          ),
          d = ee ?? {},
          f = n({ values: r }),
          [re, ie] = (0, J.useState)(null),
          [m, g] = (0, J.useState)(0),
          _ = (0, J.useRef)(null),
          v = (0, J.useRef)(0),
          y = (0, J.useCallback)(async () => {
            if (a && s.length !== 0)
              try {
                let e = new o(),
                  t = await l.acquireTokenSilent(pe(s[0]));
                return (
                  e.setAuthToken(t.accessToken),
                  (await e.getAppMessageCount(a, a)) || 0
                );
              } catch {
                return;
              }
          }, [s, a, l]),
          w = de(re, a === void 0 ? void 0 : `(${a})`),
          oe = [
            { to: `/`, text: `Dashboard` },
            { to: ``, text: w },
          ];
        (le(`${w} manage | NMI Services portal`), ue(`pa-application-manage`));
        let D = (e) =>
            e
              ? new Date(e).toLocaleDateString(`en-AU`, {
                  day: `2-digit`,
                  month: `short`,
                  year: `numeric`,
                })
              : ``,
          [k, A] = (0, J.useState)(Z),
          [j, M] = (0, J.useState)(() => Z() === `messages`),
          [N, P] = (0, J.useState)(0);
        ((0, J.useEffect)(() => {
          let e = () => {
            A(Z());
          };
          return (
            globalThis.addEventListener(`popstate`, e),
            () => {
              globalThis.removeEventListener(`popstate`, e);
            }
          );
        }, []),
          (0, J.useEffect)(() => {
            let e = ++v.current,
              t = async () => {
                let n = await y();
                v.current === e &&
                  (n !== void 0 && g(n),
                  (_.current = setTimeout(() => {
                    t();
                  }, we)));
              };
            return (
              t(),
              () => {
                ((v.current += 1),
                  _.current !== null &&
                    (clearTimeout(_.current), (_.current = null)));
              }
            );
          }, [y]));
        let F = () => {
            (M(!0), P((e) => e + 1));
          },
          I = (e) => {
            if (e && X.has(e)) {
              let t = new URLSearchParams(window.location.search);
              t.set(`tab`, e);
              let n = `${window.location.pathname}?${t.toString()}`;
              (window.history.pushState({}, ``, n),
                A(e),
                e === `messages` && F());
            }
          };
        (0, J.useEffect)(() => {
          (async () => {
            t(!0);
            try {
              let e = await u();
              i(e.formValues);
              let t = e.formValues.applicationDetails;
              (ie(E(t?.patternApprovalType, null)), g(t?.messageCount ?? 0));
            } catch (e) {
              L.error(`Failed to load application details`, e, { Id: a });
            } finally {
              t(!1);
            }
          })();
        }, [a, u]);
        function R() {
          I(`messages`);
        }
        let B = (t) => {
            let {
                referenceId: n,
                lastUpdated: r,
                assessedAs: i,
                status: a,
                statusDetail: o,
                title: s,
                submittedDate: c,
              } = t.applicationDetails ?? {},
              l = fe(a);
            return (0, Y.jsx)(S, {
              className: `mb-4`,
              children: (0, Y.jsx)(h, {
                'aria-busy': e,
                'aria-live': `polite`,
                children: e
                  ? (0, Y.jsx)(O, {
                      partial: !0,
                      children: (0, Y.jsx)(`p`, {
                        children: `Loading data...`,
                      }),
                    })
                  : (0, Y.jsxs)(`div`, {
                      className: `appl-items mb-5`,
                      children: [
                        (0, Y.jsx)(`h2`, {
                          className: `visually-hidden`,
                          children: `Details`,
                        }),
                        (0, Y.jsx)(S, {
                          className: `mb-5`,
                          children: (0, Y.jsxs)(h, {
                            children: [
                              (0, Y.jsx)(`h3`, {
                                id: `applStatus`,
                                className: `h2 mb-3`,
                                children: `Application status`,
                              }),
                              (0, Y.jsx)(T, {
                                id: `applicationStatus`,
                                containerClassName: `mb-3`,
                                children: (0, Y.jsxs)(C, {
                                  name: s ?? `Application details`,
                                  eventKey: `0`,
                                  className: `mb-4 py-2`,
                                  nameRHS: (0, Y.jsx)(z, {
                                    status: l ?? a ?? `Unknown status`,
                                  }),
                                  children: [
                                    (0, Y.jsxs)(S, {
                                      children: [
                                        (0, Y.jsxs)(h, {
                                          md: 12,
                                          children: [
                                            (0, Y.jsx)(`p`, {
                                              className: `fw-bold small pb-0 mb-0`,
                                              children: `Reference ID`,
                                            }),
                                            (0, Y.jsx)(`p`, {
                                              className: `small`,
                                              children: n,
                                            }),
                                          ],
                                        }),
                                        (0, Y.jsxs)(h, {
                                          md: 12,
                                          children: [
                                            (0, Y.jsx)(`p`, {
                                              className: `fw-bold small pb-0 mb-0`,
                                              children: `Last Updated`,
                                            }),
                                            (0, Y.jsx)(`p`, {
                                              className: `small`,
                                              children: D(r),
                                            }),
                                          ],
                                        }),
                                        (0, Y.jsxs)(h, {
                                          md: 12,
                                          children: [
                                            (0, Y.jsx)(`p`, {
                                              className: `fw-bold small pb-0 mb-0`,
                                              children: `Application submitted`,
                                            }),
                                            (0, Y.jsx)(`p`, {
                                              className: `small`,
                                              children: D(c),
                                            }),
                                          ],
                                        }),
                                        (0, Y.jsxs)(h, {
                                          md: 12,
                                          children: [
                                            (0, Y.jsx)(`p`, {
                                              className: `fw-bold small pb-0 mb-0`,
                                              children: `Assessed by NMI as`,
                                            }),
                                            (0, Y.jsx)(`p`, {
                                              className: `small`,
                                              children: i,
                                            }),
                                          ],
                                        }),
                                        (0, Y.jsxs)(h, {
                                          md: 12,
                                          children: [
                                            (0, Y.jsx)(`p`, {
                                              className: `fw-bold small pb-0 mb-0`,
                                              children: `Status detail`,
                                            }),
                                            (0, Y.jsxs)(`p`, {
                                              className: `small`,
                                              children: [
                                                (0, Y.jsx)(z, {
                                                  status:
                                                    l ?? a ?? `Unknown status`,
                                                  className: `visually-hidden -me-2`,
                                                }),
                                                o,
                                              ],
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                    (0, Y.jsx)(S, {
                                      children: (0, Y.jsx)(h, {
                                        md: 12,
                                        children: (0, Y.jsx)(ae, {
                                          onClick: () => {
                                            R();
                                          },
                                          type: `button`,
                                          className: `btn btn-secondary`,
                                          title: `${m} unread messages`,
                                          children: (0, Y.jsxs)(`span`, {
                                            children: [
                                              (0, Y.jsx)(`span`, {
                                                className: `d-none d-md-inline-block`,
                                                children: `Messages `,
                                              }),
                                              m > 0 &&
                                                (0, Y.jsxs)(Y.Fragment, {
                                                  children: [
                                                    (0, Y.jsx)(`span`, {
                                                      className: `-me-md-2`,
                                                      children: (0, Y.jsx)(
                                                        `output`,
                                                        {
                                                          className: `badge badge-sm rounded-pill d-inline fade show bg-dark-red text-white`,
                                                          style: {
                                                            fontFamily: `monospace`,
                                                            top: `-10px`,
                                                          },
                                                          children: m,
                                                        },
                                                      ),
                                                    }),
                                                    (0, Y.jsx)(`span`, {
                                                      className: `visually-hidden`,
                                                      children: ` unread`,
                                                    }),
                                                  ],
                                                }),
                                            ],
                                          }),
                                        }),
                                      }),
                                    }),
                                    (0, Y.jsx)(S, {
                                      children: (0, Y.jsx)(h, { md: 12 }),
                                    }),
                                  ],
                                }),
                              }),
                            ],
                          }),
                        }),
                        (0, Y.jsx)(S, {
                          className: `mb-5`,
                          children: (0, Y.jsxs)(h, {
                            children: [
                              (0, Y.jsx)(`h3`, {
                                id: `recordOfSubmittedAppl`,
                                className: `h2 mb-3`,
                                children: `Record of application submitted`,
                              }),
                              (0, Y.jsx)(T, {
                                id: `organisationAndContact`,
                                containerClassName: `mb-3`,
                                children: (0, Y.jsx)(C, {
                                  name: `Organisation details`,
                                  eventKey: `1`,
                                  className: `mb-4 py-2`,
                                  children: (0, Y.jsx)(ge, {
                                    values: t,
                                    hidden: d,
                                  }),
                                }),
                              }),
                              (0, Y.jsx)(T, {
                                id: `applicationAndInstrument`,
                                containerClassName: `mb-3`,
                                children: (0, Y.jsx)(C, {
                                  name: `Application details`,
                                  eventKey: `2`,
                                  className: `mb-4 py-2`,
                                  children: (0, Y.jsx)(he, {
                                    values: t,
                                    hidden: d,
                                  }),
                                }),
                              }),
                              (0, Y.jsx)(T, {
                                id: `supportingDocuments`,
                                containerClassName: `mb-3`,
                                children: (0, Y.jsx)(C, {
                                  name: `Supporting documents`,
                                  eventKey: `3`,
                                  className: `mb-4 py-2`,
                                  nameRHS: (0, Y.jsx)(`button`, {
                                    type: `button`,
                                    className: `btn btn-link text-nowrap`,
                                    title: `Jump to the documents tab`,
                                    onClick: (e) => {
                                      K(e, A);
                                    },
                                    children: `View documents`,
                                  }),
                                  children: (0, Y.jsx)(be, {
                                    isSummary: !0,
                                    suppressDocChanges: !0,
                                    name: `supportingDocuments.form.documents`,
                                    onUploadAttachment: () =>
                                      Promise.resolve([]),
                                    attachment: {
                                      onUploadFiles: () => Promise.resolve([]),
                                    },
                                  }),
                                }),
                              }),
                            ],
                          }),
                        }),
                      ],
                    }),
              }),
            });
          },
          V = (0, Y.jsx)(S, {
            className: `mb-4`,
            children: (0, Y.jsx)(h, {
              'aria-busy': e,
              'aria-live': `polite`,
              children: e
                ? (0, Y.jsx)(O, {
                    partial: !0,
                    children: (0, Y.jsx)(`p`, { children: `Loading data...` }),
                  })
                : (0, Y.jsxs)(`div`, {
                    className: `appl-items mb-5`,
                    children: [
                      (0, Y.jsx)(`h2`, {
                        className: `visually-hidden`,
                        children: `Timeline`,
                      }),
                      (0, Y.jsx)(`h3`, {
                        className: `mb-2`,
                        children: `Timeline tab content`,
                      }),
                    ],
                  }),
            }),
          }),
          H = (e) =>
            (0, Y.jsx)(S, {
              className: `mb-0`,
              children: (0, Y.jsx)(h, {
                className: `px-0`,
                children: (0, Y.jsxs)(x.Container, {
                  id: `appl-manage-tabs`,
                  activeKey: k,
                  onSelect: I,
                  children: [
                    (0, Y.jsx)(b, {
                      as: `ul`,
                      variant: `underline`,
                      className: `align-items-center overflow-x-auto no-scrollbars -mb-md-3`,
                      'aria-label': `Select your dashboard view`,
                      children: (0, Y.jsxs)(`span`, {
                        className: `d-flex flex-nowrap`,
                        children: [
                          (0, Y.jsx)(b.Item, {
                            as: `li`,
                            role: `presentation`,
                            children: (0, Y.jsx)(b.Link, {
                              id: `details-tab`,
                              eventKey: `details`,
                              className: `px-3`,
                              children: `Details`,
                            }),
                          }),
                          (0, Y.jsx)(b.Item, {
                            as: `li`,
                            role: `presentation`,
                            children: (0, Y.jsx)(b.Link, {
                              id: `messages-tab`,
                              eventKey: `messages`,
                              className: `px-3`,
                              onClick: () => {
                                k === `messages` && F();
                              },
                              children: `Messages`,
                            }),
                          }),
                          (0, Y.jsx)(b.Item, {
                            as: `li`,
                            role: `presentation`,
                            children: (0, Y.jsx)(b.Link, {
                              id: `documents-tab`,
                              eventKey: `documents`,
                              className: `px-3`,
                              children: `Documents`,
                            }),
                          }),
                        ],
                      }),
                    }),
                    (0, Y.jsxs)(x.Content, {
                      className: `tab-content-border -bg-white py-3`,
                      children: [
                        (0, Y.jsx)(x.Pane, {
                          eventKey: `details`,
                          tabIndex: 0,
                          children: B(e),
                        }),
                        (0, Y.jsx)(x.Pane, {
                          eventKey: `messages`,
                          tabIndex: 0,
                          children: j
                            ? (0, Y.jsx)(J.Suspense, {
                                fallback: (0, Y.jsx)(O, {
                                  partial: !0,
                                  children: (0, Y.jsx)(`p`, {
                                    children: `Loading messages...`,
                                  }),
                                }),
                                children: (0, Y.jsx)(Ce, {}, N),
                              })
                            : null,
                        }),
                        (0, Y.jsx)(x.Pane, {
                          eventKey: `documents`,
                          tabIndex: 0,
                          children: (0, Y.jsx)(Se, {}),
                        }),
                        (0, Y.jsx)(x.Pane, {
                          eventKey: `timeline`,
                          tabIndex: 0,
                          children: V,
                        }),
                      ],
                    }),
                  ],
                }),
              }),
            }),
          me = (e) =>
            (0, Y.jsxs)(Y.Fragment, {
              children: [
                (0, Y.jsx)(S, {
                  children: (0, Y.jsx)(h, {
                    children: (0, Y.jsx)(se, { breadcrumbs: oe }),
                  }),
                }),
                (0, Y.jsx)(S, {
                  className: `gs-wrapper-sm -mb-5`,
                  children: (0, Y.jsx)(h, {
                    md: 12,
                    lg: 9,
                    children: (0, Y.jsxs)(`h1`, {
                      id: `page-title`,
                      tabIndex: -1,
                      className: `h2 banner-title mb-5`,
                      children: [
                        (0, Y.jsx)(`span`, {
                          className: `visually-hidden`,
                          children: `Pattern/type approval:`,
                        }),
                        E(e.applicationDetails?.title, `Application details`),
                        (0, Y.jsx)(`span`, {
                          className: `visually-hidden`,
                          children: ` manage`,
                        }),
                      ],
                    }),
                  }),
                }),
              ],
            });
        return (0, Y.jsxs)(c, {
          ...f,
          children: [
            e &&
              (0, Y.jsx)(O, {
                children: (0, Y.jsx)(`p`, { children: `Loading...` }),
              }),
            (0, Y.jsxs)(`div`, {
              'aria-busy': e,
              'aria-live': `off`,
              children: [
                (0, Y.jsx)(p, {
                  fluid: !0,
                  className: `default-banner-background mb-5`,
                  children: (0, Y.jsx)(p, { children: me(r) }),
                }),
                (0, Y.jsx)(p, {
                  style: { marginTop: `-6.2rem` },
                  children: (0, Y.jsx)(p, { children: H(r) }),
                }),
              ],
            }),
            (0, Y.jsx)(p, {
              children: (0, Y.jsx)(S, {
                className: `mb-4`,
                children: (0, Y.jsx)(ce, {}),
              }),
            }),
          ],
        });
      }));
    try {
      ((Q.displayName = `appDetails`),
        (Q.__docgenInfo = {
          description: `Displays a pattern approval application's details and related sections.`,
          displayName: `appDetails`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/routes/ta/manage/appDetails.tsx`,
          methods: [],
          props: {},
          tags: {},
        }));
    } catch {}
  }))();
}
export { $ as n, Q as t };
