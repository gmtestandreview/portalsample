'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import {
  A as t,
  G as n,
  L as r,
  M as i,
  _t as a,
  a as o,
  c as s,
  f as c,
  gt as l,
  ht as u,
  k as d,
  l as f,
  m as p,
  n as m,
  p as h,
  r as g,
  s as _,
} from './iframe-CffCyD2k.js';
import { c as v, g as y, t as b, y as x } from './react-runtime-CRRwjgl8.js';
import { o as S, s as C } from './browser-X-SPwIES.js';
import { _ as ee, d as w, g as te, t as ne } from './auth-D86Cnsxy.js';
import {
  O as T,
  c as re,
  i as E,
  k as ie,
  m as D,
  p as O,
  r as k,
  s as A,
} from './ui-CQTUr4_P.js';
import { n as j, t as M } from './types-Bt4vXtWh.js';
import { n as ae, t as oe } from './NotificationMessage-D8zfEK7Q.js';
import { n as se, t as ce } from './BlockUISpinner-CYOs6fVk.js';
import { n as le, t as ue } from './useHtmlTitle-BpYmpedM.js';
import { n as de, t as fe } from './useBodyClass-2A_FMJQt.js';
import { n as N, t as P } from './GoogleAnalytics-CLW8fd84.js';
import { i as pe, r as me, t as he } from './hooks-U-__0z3o.js';
import { n as F, t as I } from './types-DELf2zEt.js';
import { d as ge, l as _e, n as ve, r as ye } from './notification-Cmv39Nl4.js';
import {
  a as be,
  c as xe,
  d as Se,
  f as Ce,
  i as we,
  l as Te,
  m as Ee,
  n as De,
  o as Oe,
  p as ke,
  r as Ae,
  s as je,
  t as Me,
  u as Ne,
} from './dashboardRoute-DabIFyC4.js';
import {
  C as Pe,
  b as Fe,
  g as Ie,
  p as Le,
} from './helperFunctions-o35Al9dn.js';
import { n as Re, r as ze } from './react-number-format.es-DhcBAKbO.js';
import { n as Be, t as Ve } from './silentRequest-DpZYktsX.js';
import { n as He, t as Ue } from './AppLogger-C-6zMpdQ.js';
import { n as We, t as Ge } from './useDebounce-pZv90v6s.js';
import { n as Ke, t as qe } from './Pagination-CNFcuQzO.js';
import { n as Je, t as Ye } from './PaginationHeader-wEO61pRr.js';
import { n as Xe, t as Ze } from './requestItem-C28AJx-v.js';
import { n as Qe, t as $e } from './instrumentItem-CR6jInis.js';
import { r as et, t as L } from './constants-DJqPdWtw.js';
import { n as tt, t as nt } from './SearchFilter-D9xDOKPu.js';
import { n as rt, t as it } from './ModalAwareLoadingRegion-0FwY6Pec.js';
import { n as at, t as ot } from './enums-Xsx6qo-J.js';
import {
  i as st,
  n as ct,
  r as lt,
  t as ut,
} from './dashboardShared-BFM8Sr89.js';
var R, dt;
function ft() {
  return (ft = e(() => {
    ((R = x()),
      s(),
      Ge(),
      F(),
      et(),
      Le(),
      at(),
      (dt = ({
        accountDetails: e,
        accountDispatch: t,
        branchSelectionModalMode: n,
      }) => {
        let [r, i] = (0, R.useState)(() =>
            e?.userProfile ? Ie(e.userProfile) : void 0,
          ),
          a = e?.userProfile,
          [o, s] = (0, R.useState)(r?.filterCurrentPage ?? 1),
          [c, l] = (0, R.useState)(r?.filterActiveTab ?? I.Drafts),
          u = (e) => {
            t?.setUserProfile({ testingCalibrationDashboard: f(e) });
          },
          d = (e) => {
            if ((l(e), s(1), r)) {
              let t = { ...r, filterActiveTab: e, filterCurrentPage: 1 };
              (i(t), u(t));
            }
          },
          p = (e) => {
            if ((s(e), r)) {
              let t = { ...r, filterCurrentPage: e };
              (i(t), u(t));
            }
          },
          [m, h] = (0, R.useState)(void 0);
        if (a && a !== m) {
          h(a);
          let e = Ie(a);
          (l(e.filterActiveTab ?? I.Drafts),
            s(e.filterCurrentPage ?? L.filterCurrentPage),
            i((t) => t ?? e));
        }
        let g = (0, R.useRef)(null);
        (0, R.useEffect)(() => {
          let r = `${n ?? ``}:${e?.defaultOrganisationId ?? ``}`;
          if (a && n === ot.SelectAndEditOrg && g.current !== r) {
            g.current = r;
            let e = a.testingCalibrationDashboard,
              n = {
                filterYearType: e?.filterYearType,
                filterStatusType: e?.filterStatusType,
                filtersChanged: e?.filtersChanged,
                filterSortOrder: e?.filterSortOrder,
                filterCurrentPage: L.filterCurrentPage,
                filterActiveTab: Pe(e?.filterActiveTab),
                filterSearchText: e?.filterSearchText,
              };
            (l(n.filterActiveTab ?? I.Drafts),
              s(n.filterCurrentPage),
              t?.setUserProfile({ testingCalibrationDashboard: f(n) }),
              i(n));
          }
        }, [t, e?.defaultOrganisationId, n, a]);
        let _ = We(r?.filterSearchText, 300);
        return {
          initialFilters: r,
          setInitialFilters: i,
          currentPage: o,
          setCurrentPage: s,
          activeTab: c,
          changeTab: d,
          changePage: p,
          stableFilters: (0, R.useMemo)(
            () => ({
              filterActiveTab: r?.filterActiveTab,
              filterCurrentPage: r?.filterCurrentPage,
              filterYearType: r?.filterYearType,
              filterStatusType: r?.filterStatusType,
              filterSortOrder: r?.filterSortOrder,
              filterSearchText: _,
            }),
            [
              r?.filterActiveTab,
              r?.filterCurrentPage,
              r?.filterYearType,
              r?.filterStatusType,
              r?.filterSortOrder,
              _,
            ],
          ),
        };
      }));
  }))();
}
var z, pt;
function mt() {
  return (mt = e(() => {
    ((z = x()),
      ee(),
      ne(),
      u(),
      Ve(),
      He(),
      et(),
      ct(),
      Se(),
      (pt = ({
        stableFilters: e,
        organisationCRMGuid: t,
        accountHomeAccountId: r,
        userAcceptedTermsOfUse: i,
        showBranchSelector: a,
        showRFQDeleteModal: o,
        setCurrentPage: s,
        setErrorStatus: c,
      }) => {
        let { inProgress: l, accounts: u, instance: d } = w(),
          [f, p] = (0, z.useState)([]),
          [m, h] = (0, z.useState)(!1),
          [g, _] = (0, z.useState)(!1),
          [v, y] = (0, z.useState)(!1),
          [b, x] = (0, z.useState)(1),
          [S, C] = (0, z.useState)(0);
        return (
          (0, z.useEffect)(() => {
            let f = new AbortController();
            return (
              (async () => {
                if (t && e.filterActiveTab && l === te.None && u.length !== 0)
                  try {
                    Ue.verbose(`Dashboard.loadDataForDisplay`, {
                      homeAccountId: r,
                    });
                    let l = new n(),
                      m = await d.acquireTokenSilent(Be(u[0]));
                    (l.setAuthToken(m.accessToken),
                      c((e) => ({ ...e, hasError: !1 })),
                      _(a || o || !i),
                      h(!0));
                    let { actualYear: g, actualStatus: v } = Ce(
                        e.filterYearType,
                        e.filterStatusType,
                      ),
                      y = await xe({
                        tab: e.filterActiveTab,
                        client: l,
                        sortOrder: `descending`,
                        currentPage: e.filterCurrentPage ?? 1,
                        pageSize: 10,
                        accountDetailsCrmGuid: t,
                        filterSearchText: e.filterSearchText,
                        actualYear: g,
                        actualStatus: v,
                        signal: f.signal,
                      });
                    (je(y),
                      p(y.items ?? []),
                      s(y.currentPage ?? L.filterCurrentPage),
                      x(y.totalPages ?? 0),
                      C(y.totalCount ?? 0));
                  } catch (e) {
                    if (e.name === `AbortError`) return;
                    (Ue.error(`Failed to load dashboard.`, e), Te(e, c));
                  } finally {
                    (h(!1), y(!1));
                  }
              })(),
              () => {
                f.abort();
              }
            );
          }, [u, r, l, d, t, v, s, c, a, o, e, i]),
          {
            requests: f,
            setRequests: p,
            isDataLoading: m,
            isModalOpen: g,
            totalPages: b,
            totalCount: S,
          }
        );
      }));
  }))();
}
var B, V, H;
function ht() {
  return (ht = e(() => {
    ((B = x()),
      v(),
      ie(),
      re(),
      E(),
      D(),
      ze(),
      se(),
      _e(),
      ue(),
      fe(),
      he(),
      c(),
      tt(),
      Xe(),
      Qe(),
      Ee(),
      F(),
      Ke(),
      Je(),
      Le(),
      P(),
      ct(),
      Se(),
      we(),
      Me(),
      rt(),
      ft(),
      mt(),
      (V = y()),
      (H = () => {
        let e = pe(),
          t = me(),
          n = e?.details,
          r = p(),
          i = h(),
          [a, o] = (0, B.useState)({
            hasError: !1,
            status: 0,
            forbidden: !1,
            noThirdPartyAccess: !1,
          }),
          s = st(),
          c = lt(),
          l = e?.details?.targetOrganisation?.targetOrganisationName,
          u = n?.organisationCRMGuid,
          d = n?.userAcceptedTermsOfUse,
          f = n?.homeAccountId,
          m = r?.branchSelectionModalMode,
          g = !!r?.showBranchSelector,
          _ = !!r?.showRFQDeleteModal,
          {
            initialFilters: v,
            setInitialFilters: y,
            currentPage: x,
            setCurrentPage: S,
            activeTab: C,
            changeTab: ee,
            changePage: w,
            stableFilters: te,
          } = dt({
            accountDetails: n,
            accountDispatch: t,
            branchSelectionModalMode: m,
          }),
          ne = (0, B.useMemo)(
            () =>
              C === I.Instruments ? `Search by instrument/artefact...` : be,
            [C],
          ),
          re = (e) => {
            (e.preventDefault(), i?.setShowBranchSelector(!0));
          };
        (le(`Dashboard | NMI Services portal`),
          de(`dashboard`),
          (0, B.useEffect)(() => {
            Ne();
          }, []),
          (0, B.useEffect)(() => {
            ve();
          }, []));
        let {
            requests: E,
            setRequests: ie,
            isDataLoading: D,
            isModalOpen: j,
            totalPages: M,
            totalCount: ae,
          } = pt({
            stableFilters: te,
            organisationCRMGuid: u,
            accountHomeAccountId: f,
            userAcceptedTermsOfUse: d,
            showBranchSelector: g,
            showRFQDeleteModal: _,
            setCurrentPage: S,
            setErrorStatus: o,
          }),
          oe = (e) => {
            (ie([]), ee(e));
          };
        (0, B.useEffect)(() => {
          Oe(
            a.forbidden,
            a.noThirdPartyAccess,
            l,
            e?.details?.abn,
            e?.details?.organisation,
            t,
            o,
          );
        }, [
          a.forbidden,
          a.noThirdPartyAccess,
          l,
          e?.details?.abn,
          e?.details?.organisation,
          t,
        ]);
        let se = () =>
            (0, V.jsxs)(V.Fragment, {
              children: [
                (0, V.jsx)(A, {
                  className: `mb-2`,
                  children: (0, V.jsxs)(T, {
                    className: `d-flex justify-content-between align-items-md-center`,
                    children: [
                      (0, V.jsx)(`h2`, {
                        id: `dash-type-title`,
                        className: `mb-0 me-3`,
                        children: `Manage Testing and Calibration`,
                      }),
                      (0, V.jsx)(`span`, {
                        className: `text-end`,
                        children: (0, V.jsxs)(b, {
                          'data-testid': `new-request-button`,
                          to: `/request-for-quote-create`,
                          className: `btn btn-primary text-nowrap`,
                          onClick: () => {
                            N(`New request`);
                          },
                          children: [
                            (0, V.jsx)(`i`, {
                              className: `icon-plus me-md-2`,
                              'aria-hidden': `true`,
                            }),
                            (0, V.jsx)(`span`, {
                              className: `d-none d-md-inline-block`,
                              children: `New request`,
                            }),
                          ],
                        }),
                      }),
                    ],
                  }),
                }),
                (0, V.jsx)(A, {
                  className: `mb-2`,
                  children:
                    v &&
                    (0, V.jsx)(nt, {
                      setCurrentPage: S,
                      initialFilters: v,
                      setInitialFilters: y,
                      placeholder: ne,
                      className: `mb-md-1`,
                    }),
                }),
              ],
            }),
          ue = (e, t) =>
            (0, V.jsx)(V.Fragment, {
              children:
                E.length > 0 && t
                  ? (0, V.jsx)(`ol`, {
                      className: `list-unstyled`,
                      children: e.map((e) =>
                        (0, V.jsx)(Ze, { request: e }, e.referenceId),
                      ),
                    })
                  : !D && (0, V.jsx)(ke, {}),
            }),
          fe = (e, t) =>
            (0, V.jsx)(V.Fragment, {
              children:
                E.length > 0 && t
                  ? (0, V.jsx)(`ol`, {
                      className: `list-unstyled`,
                      children: e.map((e) =>
                        (0, V.jsx)($e, { request: e }, e.referenceId),
                      ),
                    })
                  : !D && (0, V.jsx)(ke, {}),
            }),
          P = (0, V.jsx)(it, {
            isModalOpen: j,
            isDataLoading: D,
            children: (0, V.jsxs)(V.Fragment, {
              children: [
                (0, V.jsx)(`div`, {
                  className: `dashboard-items mb-5`,
                  children: ue(E, n?.userAcceptedTermsOfUse),
                }),
                (0, V.jsx)(qe, {
                  currentPage: x,
                  totalPages: M,
                  onPageChange: (e) => {
                    (w(e), ut(), N(`Request/pagechange`));
                  },
                  containerClassName: `d-flex justify-content-center`,
                }),
              ],
            }),
          }),
          he = (0, V.jsx)(A, {
            className: `mb-4`,
            children: (0, V.jsx)(T, {
              inert: j,
              'aria-busy': !j && D,
              'aria-live': j ? void 0 : `polite`,
              children:
                !j && D
                  ? (0, V.jsx)(ce, {
                      partial: !0,
                      children: (0, V.jsx)(`p`, {
                        children: `Loading data...`,
                      }),
                    })
                  : (0, V.jsxs)(V.Fragment, {
                      children: [
                        (0, V.jsx)(`div`, {
                          className: `dashboard-items mb-5`,
                          children: fe(E, n?.userAcceptedTermsOfUse),
                        }),
                        (0, V.jsx)(qe, {
                          currentPage: x,
                          totalPages: M,
                          onPageChange: (e) => {
                            (w(e), ut(), N(`Instrument/pagechange`));
                          },
                          containerClassName: `d-flex justify-content-center`,
                        }),
                      ],
                    }),
            }),
          }),
          F = () =>
            (0, V.jsx)(A, {
              className: `mb-3`,
              children: (0, V.jsx)(T, {
                children: (0, V.jsxs)(k.Container, {
                  id: `dashboard-type`,
                  activeKey: C,
                  onSelect: (e) => {
                    Fe(e, (e) => {
                      (oe(e), N(e));
                    });
                  },
                  children: [
                    (0, V.jsxs)(O, {
                      as: `ul`,
                      variant: `underline`,
                      className: `align-items-center overflow-x-auto no-scrollbars mb-md-3`,
                      'aria-label': `Select your dashboard view`,
                      children: [
                        (0, V.jsxs)(`span`, {
                          className: `d-flex flex-nowrap`,
                          children: [
                            (0, V.jsx)(O.Item, {
                              as: `li`,
                              role: `presentation`,
                              children: (0, V.jsx)(O.Link, {
                                id: I.Drafts,
                                eventKey: I.Drafts,
                                className: `px-3`,
                                children: `Drafts`,
                              }),
                            }),
                            (0, V.jsx)(O.Item, {
                              as: `li`,
                              role: `presentation`,
                              children: (0, V.jsx)(O.Link, {
                                id: I.Requests,
                                eventKey: I.Requests,
                                className: `px-3`,
                                children: `Requests`,
                              }),
                            }),
                            (0, V.jsx)(O.Item, {
                              as: `li`,
                              role: `presentation`,
                              children: (0, V.jsx)(O.Link, {
                                id: I.Instruments,
                                eventKey: I.Instruments,
                                className: `px-3`,
                                children: `Instrument/artefacts`,
                              }),
                            }),
                          ],
                        }),
                        !D &&
                          (0, V.jsx)(`span`, {
                            className: `d-flex justify-content-end ms-auto p-2 ps-4 small text-nowrap`,
                            children: (0, V.jsx)(Ye, {
                              currentPage: x,
                              totalCount: ae,
                              pageSize: 10,
                            }),
                          }),
                      ],
                    }),
                    (0, V.jsxs)(k.Content, {
                      children: [
                        (0, V.jsx)(k.Pane, {
                          eventKey: I.Drafts,
                          tabIndex: 0,
                          children: P,
                        }),
                        (0, V.jsx)(k.Pane, {
                          eventKey: I.Requests,
                          tabIndex: 0,
                          children: P,
                        }),
                        (0, V.jsx)(k.Pane, {
                          eventKey: I.Instruments,
                          tabIndex: 0,
                          children: he,
                        }),
                      ],
                    }),
                  ],
                }),
              }),
            }),
          ge =
            e?.details &&
            (0, V.jsxs)(V.Fragment, {
              children: [
                (0, V.jsxs)(`h2`, {
                  className: `h1 text-body mb-3`,
                  'aria-describedby': `orgABN`,
                  children: [
                    (0, V.jsx)(`span`, {
                      className: `d-block mb-1 fs-5 fw-normal`,
                      children: `Currently managing `,
                    }),
                    (0, V.jsxs)(`span`, {
                      className: `d-block text-break`,
                      children: [
                        !!e.details.trading && e.details.trading,
                        !!e.details.trading && !!e.details.branch && ` - `,
                        !!e.details.branch && e.details.branch,
                      ],
                    }),
                    (0, V.jsx)(`span`, {
                      className: `d-block text-break`,
                      children:
                        !!e.details.organisation && e.details.organisation,
                    }),
                  ],
                }),
                !!e.details.abn &&
                  (0, V.jsxs)(V.Fragment, {
                    children: [
                      (0, V.jsxs)(`span`, {
                        id: `orgABN`,
                        className: `d-inline-block me-3 fw-normal`,
                        children: [
                          `ABN: `,
                          (0, V.jsx)(Re, {
                            value: e.details.abn,
                            displayType: `text`,
                            format: `## ### ### ###`,
                            'aria-hidden': `true`,
                            role: `presentation`,
                            valueIsNumericString: !1,
                          }),
                        ],
                      }),
                      (0, V.jsx)(`span`, {
                        className: `visually-hidden`,
                        children: e.details.abn.split(``).join(` `),
                      }),
                    ],
                  }),
                (0, V.jsx)(b, {
                  'data-testid': `open-manage-branch-division-button`,
                  role: `button`,
                  onClick: re,
                  to: `#0`,
                  className: `text-nowrap`,
                  children: `Add or manage branch/location`,
                }),
              ],
            });
        return De({
          errorStatus: a,
          isModalOpen: j,
          dashboardMessage: s,
          dashboardInfoMessage: c,
          organisationSummary: ge,
          renderContent: () =>
            (0, V.jsxs)(V.Fragment, {
              children: [se(), F(), (0, V.jsx)(Ae, {})],
            }),
        });
      }));
    try {
      ((H.displayName = `dashboard`),
        (H.__docgenInfo = {
          description: `Renders the dashboard of the user's requests and instruments.`,
          displayName: `dashboard`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/routes/dashboard/index.tsx`,
          methods: [],
          props: {},
          tags: {},
        }));
    } catch {}
  }))();
}
var gt, U, W, G, _t, vt, K, yt, bt, xt, q, J, St, Y, X, Z, Q, $, Ct;
function wt() {
  return (wt = e(() => {
    (m(),
      (gt = x()),
      a(),
      C(),
      ht(),
      F(),
      o(),
      t(),
      r(),
      _e(),
      j(),
      ae(),
      (U = y()),
      ({
        within: W,
        expect: G,
        userEvent: _t,
        fn: vt,
        waitFor: K,
      } = __STORYBOOK_MODULE_TEST__),
      (yt = d.filter((e) => e.status === i.QuoteDrafted)),
      (bt = d.filter((e) => e.status !== i.ReportIssued)),
      (xt = d.filter((e) => e.status === i.ReportIssued)),
      (q = (e = d) =>
        S.json({
          items: e,
          currentPage: 1,
          totalPages: 1,
          totalCount: e.length,
        })),
      (J = vt(() => q([]))),
      (St = (e) => (
        ge({ message: `Quote request saved as draft.`, severity: M.Success }),
        (0, gt.useEffect)(
          () => () => {
            ye();
          },
          [],
        ),
        (0, U.jsxs)(U.Fragment, {
          children: [
            (0, U.jsx)(oe, {
              canClose: !0,
              message: `Quote request saved as draft.`,
              severity: M.Success,
            }),
            (0, U.jsx)(e, {}),
          ],
        })
      )),
      (Y = g.meta({
        title: `Routes/Dashboard`,
        component: H,
        decorators: [_],
        beforeEach({ msw: e }) {
          e.use(
            l.get(`/api/dashboard/get-filtered-dashboard-drafts`, () => q(yt)),
            l.get(`/api/dashboard/get-filtered-dashboard-quotes`, () => q(bt)),
            l.get(`/api/dashboard/get-filtered-dashboard-artefacts`, () =>
              q(xt),
            ),
          );
        },
        parameters: {
          layout: `fullscreen`,
          portal: {
            initialEntries: [`/dashboard`],
            accountDetails: {
              userProfile: {
                testingCalibrationDashboard: {
                  filterYearType: ``,
                  filterStatusType: ``,
                  filterSortOrder: `descending`,
                  filtersChanged: !1,
                  filterCurrentPage: 1,
                  filterActiveTab: I.Drafts,
                  filterSearchText: ``,
                },
              },
            },
          },
        },
      })),
      (X = Y.story({
        play: async ({ canvasElement: e }) => {
          let t = W(e),
            n = await t.findByRole(`tablist`, {
              name: `Select your dashboard view`,
            });
          (await G(n).toBeVisible(),
            await G(
              await t.findByRole(`heading`, { name: `Fluke 87V` }),
            ).toBeVisible());
        },
      })),
      (Z = Y.story({
        beforeEach({ msw: e }) {
          e.use(
            l.get(`/api/dashboard/get-filtered-dashboard-drafts`, J),
            l.get(`/api/dashboard/get-filtered-dashboard-quotes`, () => q([])),
            l.get(`/api/dashboard/get-filtered-dashboard-artefacts`, () =>
              q([]),
            ),
          );
        },
        play: async ({ canvasElement: e }) => {
          let t = W(e);
          (await K(() => G(J).toHaveBeenCalled()),
            await K(() =>
              G(t.queryByText(`Loading data...`)).not.toBeInTheDocument(),
            ));
          let n = await t.findAllByText(/you currently have no requests/i);
          await G(n[0]).toBeVisible();
        },
      })),
      (Q = Y.story({
        decorators: [St],
        parameters: {
          portal: {
            initialEntries: [`/dashboard`],
            accountDetails: {
              userProfile: {
                testingCalibrationDashboard: {
                  filterYearType: ``,
                  filterStatusType: ``,
                  filterSortOrder: `descending`,
                  filtersChanged: !1,
                  filterCurrentPage: 1,
                  filterActiveTab: I.Requests,
                  filterSearchText: `Keysight`,
                },
              },
            },
          },
        },
        play: async ({ canvasElement: e }) => {
          let t = W(e),
            n = await t.findAllByText(/quote request saved as draft/i);
          (await K(() =>
            G(
              t.getByRole(`heading`, { name: /Keysight U1242C/ }),
            ).toBeVisible(),
          ),
            await G(n[0]).toBeVisible());
          let r = t.queryAllByRole(`button`, { name: /close|dismiss/i });
          await G(r[0]).toBeInTheDocument();
        },
      })),
      ($ = Y.story({
        play: async ({ canvasElement: e }) => {
          let t = W(e),
            n = _t.setup();
          await G(
            await t.findByRole(`heading`, { name: `Fluke 87V` }),
          ).toBeVisible();
          let r = await t.findByRole(`tablist`, {
            name: `Select your dashboard view`,
          });
          await G(r).toBeVisible();
          let i = W(r).getAllByRole(`tab`);
          await G(i.length).toBeGreaterThanOrEqual(2);
          let a = i[1];
          if (!a) throw Error(`Expected a second dashboard tab`);
          (await n.click(a),
            await G(a).toHaveAttribute(`aria-selected`, `true`),
            await K(async () => {
              let t = e.querySelectorAll(`.tab-pane.active`);
              (await G(t).toHaveLength(1), await G(t[0]).toHaveClass(`show`));
            }),
            await K(() =>
              G(
                t.getByRole(`heading`, { name: /Keysight U1242C/ }),
              ).toBeVisible(),
            ));
        },
      })),
      (Ct = [
        `Populated`,
        `EmptyState`,
        `RequestsTabWithNotification`,
        `TabNavigation`,
      ]),
      (X.input.parameters = {
        ...X.input.parameters,
        docs: {
          ...X.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const tabList = await canvas.findByRole('tablist', {
      name: 'Select your dashboard view'
    });
    await expect(tabList).toBeVisible();
    await expect(await canvas.findByRole('heading', {
      name: 'Fluke 87V'
    })).toBeVisible();
  }
})`,
            ...X.input.parameters?.docs?.source,
          },
        },
      }),
      (Z.input.parameters = {
        ...Z.input.parameters,
        docs: {
          ...Z.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  beforeEach({
    msw
  }) {
    msw.use(http.get('/api/dashboard/get-filtered-dashboard-drafts', emptyDraftsResponse), http.get('/api/dashboard/get-filtered-dashboard-quotes', () => buildDashboardResponse([])), http.get('/api/dashboard/get-filtered-dashboard-artefacts', () => buildDashboardResponse([])));
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    // The empty message also exists before loading starts, so first wait for the request.
    await waitFor(() => expect(emptyDraftsResponse).toHaveBeenCalled());
    await waitFor(() => expect(canvas.queryByText('Loading data...')).not.toBeInTheDocument());
    const noRequestsTexts = await canvas.findAllByText(/you currently have no requests/i);
    await expect(noRequestsTexts[0]).toBeVisible();
  }
})`,
            ...Z.input.parameters?.docs?.source,
          },
        },
      }),
      (Q.input.parameters = {
        ...Q.input.parameters,
        docs: {
          ...Q.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  decorators: [NotificationDecorator],
  parameters: {
    portal: {
      initialEntries: ['/dashboard'],
      accountDetails: {
        userProfile: {
          testingCalibrationDashboard: {
            filterYearType: '',
            filterStatusType: '',
            filterSortOrder: 'descending',
            filtersChanged: false,
            filterCurrentPage: 1,
            filterActiveTab: DashboardTab.Requests,
            filterSearchText: 'Keysight'
          }
        }
      }
    }
  },
  // SB-016: notification renders and dismiss button is present
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const notifications = await canvas.findAllByText(/quote request saved as draft/i);
    await waitFor(() => expect(canvas.getByRole('heading', {
      name: /Keysight U1242C/
    })).toBeVisible());
    await expect(notifications[0]).toBeVisible();

    // Dismiss button exists (NotificationMessage renders a close × button when dismissible)
    const dismissButtons = canvas.queryAllByRole('button', {
      name: /close|dismiss/i
    });
    await expect(dismissButtons[0]).toBeInTheDocument();
  }
})`,
            ...Q.input.parameters?.docs?.source,
          },
        },
      }),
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
    const user = userEvent.setup();
    await expect(await canvas.findByRole('heading', {
      name: 'Fluke 87V'
    })).toBeVisible();
    const tabList = await canvas.findByRole('tablist', {
      name: 'Select your dashboard view'
    });
    await expect(tabList).toBeVisible();

    // Three tabs are present
    const tabs = within(tabList).getAllByRole('tab');
    await expect(tabs.length).toBeGreaterThanOrEqual(2);

    // Click the second tab and assert it becomes selected
    const secondTab = tabs[1];
    if (!secondTab) throw new Error('Expected a second dashboard tab');
    await user.click(secondTab);
    await expect(secondTab).toHaveAttribute('aria-selected', 'true');

    // react-bootstrap's Tabs fade the panels with a <Transition>; wait for it to
    // finish (one active panel, fully shown) so its state updates settle inside
    // the play function rather than leaking out as act() warnings.
    await waitFor(async () => {
      const activePanels = canvasElement.querySelectorAll('.tab-pane.active');
      await expect(activePanels).toHaveLength(1);
      await expect(activePanels[0]).toHaveClass('show');
    });
    await waitFor(() => expect(canvas.getByRole('heading', {
      name: /Keysight U1242C/
    })).toBeVisible());
  }
})`,
            ...$.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
wt();
export {
  Z as EmptyState,
  X as Populated,
  Q as RequestsTabWithNotification,
  $ as TabNavigation,
  Ct as __namedExportsOrder,
};
