'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import {
  Z as t,
  a as n,
  c as r,
  ht as i,
  l as a,
  lt as o,
  n as s,
  r as c,
  s as l,
} from './iframe-CffCyD2k.js';
import {
  c as u,
  f as ee,
  g as d,
  t as f,
  y as p,
} from './react-runtime-CRRwjgl8.js';
import { n as te, t as m } from './types-ByCYDKcu.js';
import { _ as h, d as ne, g as re, t as g } from './auth-D86Cnsxy.js';
import {
  O as _,
  c as v,
  i as ie,
  k as y,
  m as b,
  p as x,
  r as S,
  s as C,
} from './ui-CQTUr4_P.js';
import { n as ae, t as w } from './useHtmlTitle-BpYmpedM.js';
import { n as oe, t as se } from './useBodyClass-2A_FMJQt.js';
import { n as T, t as E } from './GoogleAnalytics-CLW8fd84.js';
import { n as ce, r as le, t as D } from './hooks-U-__0z3o.js';
import { n as O, t as k } from './types-DELf2zEt.js';
import { n as ue, t as de } from './sessionStorageCache-QAxaqva5.js';
import { l as A, n as fe, r as pe } from './notification-Cmv39Nl4.js';
import {
  d as me,
  i as he,
  m as ge,
  n as _e,
  o as ve,
  p as j,
  r as ye,
  t as M,
} from './dashboardRoute-DabIFyC4.js';
import {
  C as N,
  E as be,
  b as xe,
  p as P,
} from './helperFunctions-o35Al9dn.js';
import { n as F, r as Se } from './react-number-format.es-DhcBAKbO.js';
import { n as Ce, t as I } from './silentRequest-DpZYktsX.js';
import { n as L, t as R } from './AppLogger-C-6zMpdQ.js';
import { n as z, t as B } from './Pagination-CNFcuQzO.js';
import { n as V, t as H } from './PaginationHeader-wEO61pRr.js';
import { n as we, t as Te } from './paRequestItem-DQCDT72y.js';
import { r as Ee, t as U } from './constants-DJqPdWtw.js';
import { n as De, t as Oe } from './paSearchFilter-Bt696i9Q.js';
import { n as ke, t as Ae } from './ModalAwareLoadingRegion-0FwY6Pec.js';
import { n as je, t as Me } from './enums-Xsx6qo-J.js';
import {
  i as Ne,
  n as Pe,
  r as Fe,
  t as Ie,
} from './dashboardShared-BFM8Sr89.js';
function Le() {
  let e = ce();
  return (0, Re.useMemo)(
    () => e?.details?.userProfile?.services ?? [],
    [e?.details?.userProfile?.services],
  );
}
var Re;
function ze() {
  return (ze = e(() => {
    ((Re = p()), D());
  }))();
}
var Be, Ve, He;
function Ue() {
  return (Ue = e(() => {
    (te(),
      O(),
      Ee(),
      P(),
      (Be = async ({
        tab: e,
        client: t,
        sortOrder: n,
        currentPage: r,
        pageSize: i,
        accountDetailsCrmGuid: a,
        filterSearchText: o,
        actualYear: s,
        actualStatus: c,
        signal: l,
      }) => {
        switch (e) {
          case k.Drafts:
            return t.getPatternApprovalApplicationDrafts(
              a,
              s,
              c,
              n,
              o,
              r,
              i,
              l,
            );
          case k.Requests:
            return t.getPatternApprovalApplications(a, s, c, n, o, r, i, l);
          default:
            throw Error(`Unsupported tab: ${e}`);
        }
      }),
      (Ve = (e, t) => ({
        actualYear: e === U.filterYearType ? void 0 : e,
        actualStatus: t === U.filterStatusType ? void 0 : be(t),
      })),
      (He = (e) => {
        let t = e.status ?? 0,
          n = t > 0 ? { status: t } : {};
        return e.status === m.Forbidden
          ? e.title?.includes(`No third-party access`)
            ? { ...n, noThirdPartyAccess: !0 }
            : { ...n, forbidden: !0 }
          : { ...n, hasError: !0 };
      }));
  }))();
}
var W, G, K, q, J, We;
function Ge() {
  return (Ge = e(() => {
    (u(),
      y(),
      v(),
      ie(),
      b(),
      Se(),
      ke(),
      he(),
      ge(),
      we(),
      O(),
      z(),
      V(),
      E(),
      De(),
      P(),
      Pe(),
      (W = d()),
      (G = ({
        services: e,
        initialFilters: t,
        setCurrentPage: n,
        setInitialFilters: r,
      }) =>
        (0, W.jsxs)(W.Fragment, {
          children: [
            (0, W.jsx)(C, {
              className: `mb-2`,
              children: (0, W.jsxs)(_, {
                className: `d-flex justify-content-between align-items-md-center`,
                children: [
                  (0, W.jsxs)(`h2`, {
                    id: `dash-type-title`,
                    className: `mb-0 me-3`,
                    tabIndex: -1,
                    children: [
                      `Manage Pattern/type approval`,
                      e.filter((e) => e.isActive).length > 1 &&
                        (0, W.jsx)(`span`, {
                          className: `text-start ms-3 me-3`,
                          children: (0, W.jsx)(f, {
                            to: `/services-we-offer?mode=manage`,
                            className: `fw-normal fs-6`,
                            children: `Change`,
                          }),
                        }),
                    ],
                  }),
                  (0, W.jsx)(`span`, {
                    className: `text-end`,
                    children: (0, W.jsxs)(f, {
                      'data-testid': `new-application-button`,
                      to: `/ta/type-approval-create-pre`,
                      className: `btn btn-primary text-nowrap`,
                      onClick: () => {
                        T(`New TA application`);
                      },
                      children: [
                        (0, W.jsx)(`i`, {
                          className: `icon-plus me-md-2`,
                          'aria-hidden': `true`,
                        }),
                        (0, W.jsx)(`span`, {
                          className: `d-none d-md-inline-block`,
                          children: `New application`,
                        }),
                      ],
                    }),
                  }),
                ],
              }),
            }),
            (0, W.jsx)(C, {
              className: `mb-2`,
              children:
                t &&
                (0, W.jsx)(Oe, {
                  setCurrentPage: n,
                  initialFilters: t,
                  setInitialFilters: r,
                  className: `mb-md-1`,
                }),
            }),
          ],
        })),
      (K = ({
        activeTab: e,
        changeTab: t,
        isDataLoading: n,
        currentPage: r,
        totalCount: i,
        children: a,
      }) =>
        (0, W.jsx)(C, {
          className: `mb-3`,
          children: (0, W.jsx)(_, {
            children: (0, W.jsxs)(S.Container, {
              id: `dashboard-type`,
              activeKey: e,
              onSelect: (e) => {
                xe(e, t);
              },
              children: [
                (0, W.jsxs)(x, {
                  as: `ul`,
                  variant: `underline`,
                  className: `align-items-center overflow-x-auto no-scrollbars mb-md-3`,
                  'aria-label': `Select your dashboard view`,
                  children: [
                    (0, W.jsxs)(`span`, {
                      className: `d-flex flex-nowrap`,
                      children: [
                        (0, W.jsx)(x.Item, {
                          as: `li`,
                          role: `presentation`,
                          children: (0, W.jsx)(x.Link, {
                            id: k.Drafts,
                            eventKey: k.Drafts,
                            className: `px-3`,
                            onClick: () => {
                              (t(k.Drafts), T(k.Drafts));
                            },
                            children: `Drafts`,
                          }),
                        }),
                        (0, W.jsx)(x.Item, {
                          as: `li`,
                          role: `presentation`,
                          children: (0, W.jsx)(x.Link, {
                            id: k.Requests,
                            eventKey: k.Requests,
                            className: `px-3`,
                            onClick: () => {
                              (t(k.Requests), T(k.Requests));
                            },
                            children: `Applications`,
                          }),
                        }),
                      ],
                    }),
                    !n &&
                      (0, W.jsx)(`span`, {
                        className: `d-flex justify-content-end ms-auto p-2 ps-4 small text-nowrap`,
                        children: (0, W.jsx)(H, {
                          currentPage: r,
                          totalCount: i,
                          pageSize: 10,
                        }),
                      }),
                  ],
                }),
                (0, W.jsxs)(S.Content, {
                  children: [
                    (0, W.jsx)(S.Pane, {
                      eventKey: k.Drafts,
                      tabIndex: 0,
                      children: a,
                    }),
                    (0, W.jsx)(S.Pane, {
                      eventKey: k.Requests,
                      tabIndex: 0,
                      children: a,
                    }),
                  ],
                }),
              ],
            }),
          }),
        })),
      (q = ({
        requests: e,
        isModalOpen: t,
        isDataLoading: n,
        userAcceptedTermsOfUse: r,
        currentPage: i,
        totalPages: a,
        activeTab: o,
        initialFilters: s,
        setDeleteSuccess: c,
        onPageChange: l,
      }) =>
        (0, W.jsx)(Ae, {
          isModalOpen: t,
          isDataLoading: n,
          children: (0, W.jsxs)(W.Fragment, {
            children: [
              (0, W.jsx)(`div`, {
                className: `dashboard-items mb-5`,
                children:
                  e.length > 0 && r
                    ? (0, W.jsx)(`ol`, {
                        className: `list-unstyled`,
                        children: e.map((e) =>
                          (0, W.jsx)(
                            `li`,
                            {
                              children: (0, W.jsx)(Te, {
                                setDeleteSuccess: c,
                                request: e,
                                tab: N(s?.filterActiveTab) ?? o,
                              }),
                            },
                            e.referenceId,
                          ),
                        ),
                      })
                    : !n &&
                      (0, W.jsx)(j, {
                        serviceName: `application`,
                        serviceNameLinkTitle: `new application`,
                        serviceNameLinkUrl: `/ta/type-approval-create-pre`,
                      }),
              }),
              (0, W.jsx)(B, {
                currentPage: i,
                totalPages: a,
                onPageChange: l,
                containerClassName: `d-flex justify-content-center`,
              }),
            ],
          }),
        })),
      (J = ({ details: e }) =>
        (0, W.jsxs)(W.Fragment, {
          children: [
            (0, W.jsxs)(`h2`, {
              className: `h1 text-body mb-1 lh-sm`,
              'aria-describedby': `orgABN`,
              children: [
                (0, W.jsx)(`span`, {
                  className: `d-block mb-1 fs-5 fw-normal`,
                  children: `Currently managing `,
                }),
                (0, W.jsxs)(`span`, {
                  className: `d-none d-block text-break`,
                  children: [
                    !!e.trading && e.trading,
                    !!e.trading && !!e.branch && ` - `,
                    !!e.branch && e.branch,
                  ],
                }),
                (0, W.jsx)(`span`, {
                  className: `d-block text-break`,
                  children: !!e.organisation && e.organisation,
                }),
              ],
            }),
            !!e.abn &&
              (0, W.jsxs)(W.Fragment, {
                children: [
                  (0, W.jsxs)(`span`, {
                    id: `orgABN`,
                    className: `d-inline-block me-3 fw-normal`,
                    children: [
                      `ABN: `,
                      (0, W.jsx)(F, {
                        value: e.abn,
                        displayType: `text`,
                        format: `## ### ### ###`,
                        'aria-hidden': `true`,
                        role: `presentation`,
                        valueIsNumericString: !1,
                      }),
                    ],
                  }),
                  (0, W.jsx)(`span`, {
                    className: `visually-hidden`,
                    children: e.abn.split(``).join(` `),
                  }),
                ],
              }),
          ],
        })),
      (We = () =>
        (0, W.jsx)(ye, {
          serviceTitle: `Add an NMI Service`,
          servicePath: `/services-we-offer?mode=manage`,
          feedbackTitle: `Your feedback`,
        })));
    try {
      ((G.displayName = `DashboardTaTitle`),
        (G.__docgenInfo = {
          description: ``,
          displayName: `DashboardTaTitle`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/routes/dashboard/dashboard-ta.sections.tsx`,
          methods: [],
          props: {
            services: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/dashboard/dashboard-ta.sections.tsx`,
                  name: `DashboardTaTitleProps`,
                },
              ],
              description: ``,
              name: `services`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/dashboard/dashboard-ta.sections.tsx`,
                name: `DashboardTaTitleProps`,
              },
              required: !0,
              tags: {},
              type: { name: `ServicesOffered[]` },
            },
            initialFilters: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/dashboard/dashboard-ta.sections.tsx`,
                  name: `DashboardTaTitleProps`,
                },
              ],
              description: ``,
              name: `initialFilters`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/dashboard/dashboard-ta.sections.tsx`,
                name: `DashboardTaTitleProps`,
              },
              required: !0,
              tags: {},
              type: { name: `PatternApprovalDashboardDto | undefined` },
            },
            setCurrentPage: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/dashboard/dashboard-ta.sections.tsx`,
                  name: `DashboardTaTitleProps`,
                },
              ],
              description: ``,
              name: `setCurrentPage`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/dashboard/dashboard-ta.sections.tsx`,
                name: `DashboardTaTitleProps`,
              },
              required: !0,
              tags: {},
              type: { name: `Dispatch<SetStateAction<number>>` },
            },
            setInitialFilters: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/dashboard/dashboard-ta.sections.tsx`,
                  name: `DashboardTaTitleProps`,
                },
              ],
              description: ``,
              name: `setInitialFilters`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/dashboard/dashboard-ta.sections.tsx`,
                name: `DashboardTaTitleProps`,
              },
              required: !0,
              tags: {},
              type: {
                name: `Dispatch<SetStateAction<PatternApprovalDashboardDto | undefined>>`,
              },
            },
          },
          tags: {},
        }));
    } catch {}
    try {
      ((K.displayName = `DashboardTaTabs`),
        (K.__docgenInfo = {
          description: ``,
          displayName: `DashboardTaTabs`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/routes/dashboard/dashboard-ta.sections.tsx`,
          methods: [],
          props: {
            activeTab: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/dashboard/dashboard-ta.sections.tsx`,
                  name: `DashboardTaTabsProps`,
                },
              ],
              description: ``,
              name: `activeTab`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/dashboard/dashboard-ta.sections.tsx`,
                name: `DashboardTaTabsProps`,
              },
              required: !0,
              tags: {},
              type: {
                name: `enum`,
                raw: `DashboardTab`,
                value: [
                  {
                    value: `"drafts"`,
                    description: ``,
                    fullComment: ``,
                    tags: {},
                  },
                  {
                    value: `"requests"`,
                    description: ``,
                    fullComment: ``,
                    tags: {},
                  },
                  {
                    value: `"instruments"`,
                    description: ``,
                    fullComment: ``,
                    tags: {},
                  },
                ],
              },
            },
            changeTab: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/dashboard/dashboard-ta.sections.tsx`,
                  name: `DashboardTaTabsProps`,
                },
              ],
              description: ``,
              name: `changeTab`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/dashboard/dashboard-ta.sections.tsx`,
                name: `DashboardTaTabsProps`,
              },
              required: !0,
              tags: {},
              type: { name: `(tab: DashboardTab) => void` },
            },
            isDataLoading: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/dashboard/dashboard-ta.sections.tsx`,
                  name: `DashboardTaTabsProps`,
                },
              ],
              description: ``,
              name: `isDataLoading`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/dashboard/dashboard-ta.sections.tsx`,
                name: `DashboardTaTabsProps`,
              },
              required: !0,
              tags: {},
              type: { name: `boolean` },
            },
            currentPage: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/dashboard/dashboard-ta.sections.tsx`,
                  name: `DashboardTaTabsProps`,
                },
              ],
              description: ``,
              name: `currentPage`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/dashboard/dashboard-ta.sections.tsx`,
                name: `DashboardTaTabsProps`,
              },
              required: !0,
              tags: {},
              type: { name: `number` },
            },
            totalCount: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/dashboard/dashboard-ta.sections.tsx`,
                  name: `DashboardTaTabsProps`,
                },
              ],
              description: ``,
              name: `totalCount`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/dashboard/dashboard-ta.sections.tsx`,
                name: `DashboardTaTabsProps`,
              },
              required: !0,
              tags: {},
              type: { name: `number` },
            },
          },
          tags: {},
        }));
    } catch {}
    try {
      ((q.displayName = `RequestTabContent`),
        (q.__docgenInfo = {
          description: ``,
          displayName: `RequestTabContent`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/routes/dashboard/dashboard-ta.sections.tsx`,
          methods: [],
          props: {
            requests: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/dashboard/dashboard-ta.sections.tsx`,
                  name: `RequestTabContentProps`,
                },
              ],
              description: ``,
              name: `requests`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/dashboard/dashboard-ta.sections.tsx`,
                name: `RequestTabContentProps`,
              },
              required: !0,
              tags: {},
              type: { name: `PatternApprovalDashboardDetailsDto[]` },
            },
            isModalOpen: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/dashboard/dashboard-ta.sections.tsx`,
                  name: `RequestTabContentProps`,
                },
              ],
              description: ``,
              name: `isModalOpen`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/dashboard/dashboard-ta.sections.tsx`,
                name: `RequestTabContentProps`,
              },
              required: !0,
              tags: {},
              type: { name: `boolean` },
            },
            isDataLoading: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/dashboard/dashboard-ta.sections.tsx`,
                  name: `RequestTabContentProps`,
                },
              ],
              description: ``,
              name: `isDataLoading`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/dashboard/dashboard-ta.sections.tsx`,
                name: `RequestTabContentProps`,
              },
              required: !0,
              tags: {},
              type: { name: `boolean` },
            },
            userAcceptedTermsOfUse: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/dashboard/dashboard-ta.sections.tsx`,
                  name: `RequestTabContentProps`,
                },
              ],
              description: ``,
              name: `userAcceptedTermsOfUse`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/dashboard/dashboard-ta.sections.tsx`,
                name: `RequestTabContentProps`,
              },
              required: !0,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            currentPage: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/dashboard/dashboard-ta.sections.tsx`,
                  name: `RequestTabContentProps`,
                },
              ],
              description: ``,
              name: `currentPage`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/dashboard/dashboard-ta.sections.tsx`,
                name: `RequestTabContentProps`,
              },
              required: !0,
              tags: {},
              type: { name: `number` },
            },
            totalPages: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/dashboard/dashboard-ta.sections.tsx`,
                  name: `RequestTabContentProps`,
                },
              ],
              description: ``,
              name: `totalPages`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/dashboard/dashboard-ta.sections.tsx`,
                name: `RequestTabContentProps`,
              },
              required: !0,
              tags: {},
              type: { name: `number` },
            },
            activeTab: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/dashboard/dashboard-ta.sections.tsx`,
                  name: `RequestTabContentProps`,
                },
              ],
              description: ``,
              name: `activeTab`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/dashboard/dashboard-ta.sections.tsx`,
                name: `RequestTabContentProps`,
              },
              required: !0,
              tags: {},
              type: {
                name: `enum`,
                raw: `DashboardTab`,
                value: [
                  {
                    value: `"drafts"`,
                    description: ``,
                    fullComment: ``,
                    tags: {},
                  },
                  {
                    value: `"requests"`,
                    description: ``,
                    fullComment: ``,
                    tags: {},
                  },
                  {
                    value: `"instruments"`,
                    description: ``,
                    fullComment: ``,
                    tags: {},
                  },
                ],
              },
            },
            initialFilters: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/dashboard/dashboard-ta.sections.tsx`,
                  name: `RequestTabContentProps`,
                },
              ],
              description: ``,
              name: `initialFilters`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/dashboard/dashboard-ta.sections.tsx`,
                name: `RequestTabContentProps`,
              },
              required: !0,
              tags: {},
              type: { name: `PatternApprovalDashboardDto | undefined` },
            },
            setDeleteSuccess: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/dashboard/dashboard-ta.sections.tsx`,
                  name: `RequestTabContentProps`,
                },
              ],
              description: ``,
              name: `setDeleteSuccess`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/dashboard/dashboard-ta.sections.tsx`,
                name: `RequestTabContentProps`,
              },
              required: !0,
              tags: {},
              type: { name: `Dispatch<SetStateAction<boolean>>` },
            },
            onPageChange: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/dashboard/dashboard-ta.sections.tsx`,
                  name: `RequestTabContentProps`,
                },
              ],
              description: ``,
              name: `onPageChange`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/dashboard/dashboard-ta.sections.tsx`,
                name: `RequestTabContentProps`,
              },
              required: !0,
              tags: {},
              type: { name: `(page: number) => void` },
            },
          },
          tags: {},
        }));
    } catch {}
    try {
      ((J.displayName = `DashboardTaOrgSummary`),
        (J.__docgenInfo = {
          description: ``,
          displayName: `DashboardTaOrgSummary`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/routes/dashboard/dashboard-ta.sections.tsx`,
          methods: [],
          props: {
            details: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/dashboard/dashboard-ta.sections.tsx`,
                  name: `TypeLiteral`,
                },
              ],
              description: ``,
              name: `details`,
              required: !0,
              tags: {},
              type: { name: `AccountDetails` },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
var Y, Ke, qe;
function Je() {
  return (Je = e(() => {
    ((Y = p()),
      D(),
      r(),
      L(),
      (Ke = 300),
      (qe = () => {
        let e = le(),
          t = (0, Y.useRef)(null),
          n = (0, Y.useCallback)(
            (t) => {
              let n = {
                filterYearType: t.filterYearType,
                filterStatusType: t.filterStatusType,
                filtersChanged: t.filtersChanged,
                filterSortOrder: t.filterSortOrder,
                filterCurrentPage: t.filterCurrentPage,
                filterActiveTab: t.filterActiveTab,
                filterSearchText: t.filterSearchText,
              };
              e?.setUserProfile({ patternApprovalDashboard: a(n) }).catch(
                (e) => {
                  R.error(`T & C Dashboard failed to save user profile.`, e);
                },
              );
            },
            [e],
          );
        return (
          (0, Y.useEffect)(
            () => () => {
              t.current !== null && window.clearTimeout(t.current);
            },
            [],
          ),
          {
            saveUserProfile: n,
            saveUserProfileDebounced: (e) => {
              (t.current !== null && window.clearTimeout(t.current),
                (t.current = window.setTimeout(() => {
                  (n(e), (t.current = null));
                }, Ke)));
            },
          }
        );
      }));
  }))();
}
var X, Z, Q;
function Ye() {
  return (Ye = e(() => {
    ((X = p()),
      u(),
      h(),
      g(),
      A(),
      w(),
      se(),
      D(),
      i(),
      I(),
      L(),
      me(),
      O(),
      E(),
      Ee(),
      je(),
      ze(),
      ue(),
      P(),
      Pe(),
      Ue(),
      Ge(),
      M(),
      Je(),
      (Z = d()),
      (Q = () => {
        let e = Le(),
          n = ee(),
          { inProgress: r, accounts: i, instance: a } = ne(),
          [s, c] = (0, X.useState)([]),
          [l, u] = (0, X.useState)(!1),
          [d, f] = (0, X.useState)(!1),
          [p, te] = (0, X.useState)(!1),
          m = ce(),
          h = le(),
          g = m?.details,
          [_, v] = (0, X.useState)({
            hasError: !1,
            status: 0,
            forbidden: !1,
            noThirdPartyAccess: !1,
          }),
          [ie, y] = (0, X.useState)(!1),
          [b, x] = (0, X.useState)(void 0),
          S = Ne(),
          C = Fe(),
          w = m?.details?.targetOrganisation?.targetOrganisationName ?? ``,
          [se, E] = (0, X.useState)(1),
          [D, O] = (0, X.useState)(1),
          [ue, A] = (0, X.useState)(k.Drafts),
          [me, he] = (0, X.useState)(0),
          ge = (0, X.useRef)(void 0),
          [j, ye] = (0, X.useState)(!1);
        (ae(`Dashboard Pattern/type approval | NMI Services portal`),
          oe([`dashboard`, `dashboard-ta`]));
        let { saveUserProfile: M, saveUserProfileDebounced: be } = qe(),
          xe = (e) => {
            (c([]),
              A(e),
              E(1),
              x((t) => ({ ...t, filterActiveTab: e, filterCurrentPage: 1 })));
            let t = {
              filterYearType: b?.filterYearType,
              filterStatusType: b?.filterStatusType,
              filtersChanged: b?.filtersChanged,
              filterSortOrder: b?.filterSortOrder,
              filterCurrentPage: 1,
              filterActiveTab: e,
              filterSearchText: b?.filterSearchText,
            };
            be(t);
          },
          P = (e) => {
            (E(e), x((t) => ({ ...t, filterCurrentPage: e })));
            let t = {
              filterYearType: b?.filterYearType,
              filterStatusType: b?.filterStatusType,
              filtersChanged: b?.filtersChanged,
              filterSortOrder: b?.filterSortOrder,
              filterCurrentPage: e,
              filterActiveTab: b?.filterActiveTab,
              filterSearchText: b?.filterSearchText,
            };
            M(t);
          };
        (0, X.useEffect)(
          () => () => {
            pe();
          },
          [],
        );
        let F = g?.userProfile?.patternApprovalDashboard;
        if (!j && F) {
          let e = de().getItem(`set-tabop-after-save`) ?? F.filterActiveTab,
            t = { ...F, filterActiveTab: e };
          (A(N(e) ?? k.Drafts), E(t.filterCurrentPage ?? 1), x(t), ye(!0));
        }
        (0, X.useEffect)(() => {
          j && de().removeItem(`set-tabop-after-save`);
        }, [j]);
        let Se =
            !!m &&
            !!g?.organisationCRMGuid &&
            !!b &&
            r === re.None &&
            i.length > 0,
          I = l || !Se,
          L = g?.userProfile,
          z = g?.branchSelectionModalMode,
          B = g?.defaultOrganisationId;
        ((0, X.useEffect)(() => {
          if (
            L &&
            z === Me.SelectAndEditOrg &&
            B !== void 0 &&
            ge.current !== B
          ) {
            ge.current = B;
            let e = {
              filterYearType: L.patternApprovalDashboard?.filterYearType,
              filterStatusType: L.patternApprovalDashboard?.filterStatusType,
              filtersChanged: L.patternApprovalDashboard?.filtersChanged,
              filterSortOrder: L.patternApprovalDashboard?.filterSortOrder,
              filterCurrentPage: U.filterCurrentPage,
              filterActiveTab: N(L.patternApprovalDashboard?.filterActiveTab),
              filterSearchText: L.patternApprovalDashboard?.filterSearchText,
            };
            (A(e.filterActiveTab ?? k.Drafts),
              E(e.filterCurrentPage),
              M(e),
              x(e));
          }
        }, [z, B, L, M]),
          (0, X.useEffect)(() => {
            let s = g?.userProfile !== void 0,
              l = e.some((e) => e.service === o.PatternApproval && e.isActive);
            s && !l
              ? n(`/services-we-offer`)
              : (async () => {
                  if (
                    m &&
                    g?.organisationCRMGuid &&
                    b &&
                    r === re.None &&
                    i.length !== 0
                  )
                    try {
                      R.verbose(`Dashboard.loadDataForDisplay`, m.details);
                      let e = new t(),
                        n = await a.acquireTokenSilent(Ce(i[0]));
                      (e.setAuthToken(n.accessToken),
                        v((e) => ({ ...e, hasError: !1 })),
                        f(g.showBranchSelector || !g.userAcceptedTermsOfUse),
                        u(!0));
                      let { actualYear: r, actualStatus: o } = Ve(
                          b.filterYearType,
                          b.filterStatusType,
                        ),
                        s = await Be({
                          tab: N(b.filterActiveTab) ?? k.Drafts,
                          client: e,
                          sortOrder: `descending`,
                          currentPage: b.filterCurrentPage ?? 1,
                          pageSize: 10,
                          accountDetailsCrmGuid: g.organisationCRMGuid,
                          filterSearchText: b.filterSearchText,
                          actualYear: r,
                          actualStatus: o,
                          signal: void 0,
                        });
                      (c(s.items ?? []),
                        E(s.currentPage ?? 1),
                        O(s.totalPages ?? 0),
                        he(s.totalCount ?? 0));
                    } catch (e) {
                      R.error(`Failed to load dashboard.`, e);
                      let t = e;
                      (v((e) => ({ ...e, ...He(t) })),
                        R.info(`Dashboard load error values`, t));
                    } finally {
                      (u(!1), te(!1), y(!1));
                    }
                })();
          }, [
            m,
            g?.organisationCRMGuid,
            g?.showBranchSelector,
            g?.userAcceptedTermsOfUse,
            g?.userProfile,
            i,
            a,
            r,
            p,
            b,
            ie,
            e,
            n,
          ]),
          (0, X.useEffect)(() => {
            fe();
          }, []));
        let V = g?.abn,
          H = g?.organisation;
        (0, X.useEffect)(() => {
          ve(_.forbidden, _.noThirdPartyAccess, w, V, H, h, v);
        }, [_.forbidden, _.noThirdPartyAccess, w, V, H, h]);
        let we = (0, Z.jsx)(q, {
          requests: s,
          isModalOpen: d,
          isDataLoading: I,
          userAcceptedTermsOfUse: g?.userAcceptedTermsOfUse,
          currentPage: se,
          totalPages: D,
          activeTab: ue,
          initialFilters: b,
          setDeleteSuccess: y,
          onPageChange: (e) => {
            (P(e), Ie(), T(`Request/pagechange`));
          },
        });
        return _e({
          errorStatus: _,
          isModalOpen: d,
          dashboardMessage: S,
          dashboardInfoMessage: C,
          organisationSummary:
            m?.details && (0, Z.jsx)(J, { details: m.details }),
          renderContent: () =>
            (0, Z.jsxs)(Z.Fragment, {
              children: [
                (0, Z.jsx)(G, {
                  services: e,
                  initialFilters: b,
                  setCurrentPage: E,
                  setInitialFilters: x,
                }),
                (0, Z.jsx)(K, {
                  activeTab: ue,
                  changeTab: xe,
                  isDataLoading: I,
                  currentPage: se,
                  totalCount: me,
                  children: we,
                }),
                (0, Z.jsx)(We, {}),
              ],
            }),
        });
      }));
    try {
      ((Q.displayName = `dashboardta`),
        (Q.__docgenInfo = {
          description: `Renders the dashboard for pattern approval applications.`,
          displayName: `dashboardta`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/routes/dashboard/dashboard-ta.tsx`,
          methods: [],
          props: {},
          tags: {},
        }));
    } catch {}
  }))();
}
var Xe, Ze, Qe, $, $e;
function et() {
  return (et = e(() => {
    (s(),
      n(),
      Ye(),
      ({ within: Xe, expect: Ze } = __STORYBOOK_MODULE_TEST__),
      (Qe = c.meta({
        title: `Routes/Dashboard/DashboardTypeApproval`,
        component: Q,
        decorators: [l],
        parameters: {
          layout: `fullscreen`,
          portal: { authenticated: !0, initialEntries: [`/dashboard-ta`] },
        },
      })),
      ($ = Qe.story({
        play: async ({ canvasElement: e }) => {
          let t = Xe(e);
          (await Ze(
            t.getByRole(`heading`, { name: `Quick links` }),
          ).toBeVisible(),
            await Ze(
              t.getByText(/your feedback about using the portal/i),
            ).toBeInTheDocument());
        },
      })),
      ($e = [`Shell`]),
      ($.input.parameters = {
        ...$.input.parameters,
        docs: {
          ...$.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('heading', {
      name: 'Quick links'
    })).toBeVisible();
    await expect(canvas.getByText(/your feedback about using the portal/i)).toBeInTheDocument();
  }
})`,
            ...$.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
et();
export { $ as Shell, $e as __namedExportsOrder };
