'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { L as t, M as n } from './iframe-CffCyD2k.js';
import { c as r, g as i, n as a, t as o } from './react-runtime-CRRwjgl8.js';
import { n as s, t as c } from './types-ByCYDKcu.js';
import {
  D as l,
  E as ee,
  O as u,
  c as d,
  k as f,
  s as p,
} from './ui-CQTUr4_P.js';
import { n as m, t as h } from './types-Bt4vXtWh.js';
import { n as g, t as _ } from './HeaderIntroText-DhTdJ8B-.js';
import { n as v, t as y } from './types-DELf2zEt.js';
import { n as b, t as x } from './sessionStorageCache-QAxaqva5.js';
import { d as S, l as C } from './notification-Cmv39Nl4.js';
import { k as te, p as w } from './helperFunctions-o35Al9dn.js';
import { n as ne, t as T } from './StandardPathway-D9pH0bSZ.js';
import { n as E, t as D } from './AppLogger-C-6zMpdQ.js';
import { r as O, t as k } from './constants-DJqPdWtw.js';
import { n as re, t as ie } from './Welcome-9zwWC4cT.js';
import { a as A, n as j } from './dashboardShared-BFM8Sr89.js';
var M;
function N() {
  return (N = e(() => {
    (m(),
      s(),
      (M = {
        getForbiddenNotification: () => ({
          message: `We are unable to process your request. Your changes have not been saved. Please contact support.`,
          severity: h.Error,
        }),
        getConflictNotification: () => ({
          message: `We are unable to process your request. Your changes have not been saved. Please contact support.`,
          severity: h.Error,
        }),
        getNotFoundNotification: () => ({
          message: `We are unable to process your request. Your changes have not been saved. Please contact support.`,
          severity: h.Error,
        }),
        getPreconditionFailedNotification: () => ({
          message: `We are unable to process your request. Your changes have not been saved. Please contact support.`,
          severity: h.Error,
        }),
        getServiceUnavailableNotification: () => ({
          message: `We are unable to process your request. Your changes have not been saved. Please contact support.`,
          severity: h.Error,
        }),
        getUnprocessableNotification: () => ({
          message: `We are unable to process your request. Your changes have not been saved. Please contact support.`,
          severity: h.Error,
        }),
        getServerErrorNotification: () => ({
          message: `We are unable to process your request. Your changes have not been saved. Please contact support.`,
          severity: h.Error,
        }),
        getThirdPartyAccessNotification: (e) => ({
          message: `You no longer have access to the records for ${e}.  Your changes have not been saved.`,
          severity: h.Error,
        }),
        getReportFormsGeneratedNotification: () => ({
          message: `New initial reporting and/or ongoing reporting forms have been generated`,
          severity: h.Information,
        }),
        getDashboardErrorNotification: (e, t) => {
          switch (e) {
            case c.Conflict:
              return M.getConflictNotification();
            case c.Gone:
              return M.getNotFoundNotification();
            case c.PreconditionFailed:
              return M.getPreconditionFailedNotification();
            case c.ServiceUnavailable:
              return M.getServiceUnavailableNotification();
            case c.UnprocessableEntity:
              return M.getUnprocessableNotification();
            case c.Forbidden:
              return M.getForbiddenNotification();
            case c.InternalServerError:
            default:
              return M.getServerErrorNotification();
          }
        },
      }));
  }))();
}
var P, F;
function I() {
  return (I = e(() => {
    (f(),
      d(),
      r(),
      g(),
      (P = i()),
      (F = ({
        serviceName: e,
        serviceNameLinkTitle: t,
        serviceNameLinkUrl: n,
      } = {}) =>
        (0, P.jsx)(p, {
          className: `mb-3`,
          children: (0, P.jsx)(u, {
            children: (0, P.jsxs)(_, {
              className: `p-4`,
              children: [
                (0, P.jsx)(`span`, {
                  children: (0, P.jsx)(`i`, {
                    className: `icon-warning me-2 text-muted`,
                    'aria-hidden': `true`,
                  }),
                }),
                (0, P.jsxs)(`span`, {
                  children: [
                    `You currently have no ${e ?? `requests`}, please adjust your search filter options or create a `,
                    (0, P.jsx)(o, {
                      'data-testid': `new-request-link`,
                      to: n ?? `/services-we-offer`,
                      children: t ?? `new request`,
                    }),
                    `.`,
                  ],
                }),
              ],
            }),
          }),
        })));
    try {
      ((F.displayName = `noRequests`),
        (F.__docgenInfo = {
          description: ``,
          displayName: `noRequests`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/RequestList/noRequests.tsx`,
          methods: [],
          props: {
            serviceName: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/RequestList/noRequests.tsx`,
                  name: `NoRequestsProps`,
                },
              ],
              description: ``,
              name: `serviceName`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/RequestList/noRequests.tsx`,
                name: `NoRequestsProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            serviceNameLinkTitle: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/RequestList/noRequests.tsx`,
                  name: `NoRequestsProps`,
                },
              ],
              description: ``,
              name: `serviceNameLinkTitle`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/RequestList/noRequests.tsx`,
                name: `NoRequestsProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            serviceNameLinkUrl: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/RequestList/noRequests.tsx`,
                  name: `NoRequestsProps`,
                },
              ],
              description: ``,
              name: `serviceNameLinkUrl`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/RequestList/noRequests.tsx`,
                name: `NoRequestsProps`,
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
var L, R, z, B, V, H, U;
function W() {
  return (W = e(() => {
    (C(),
      E(),
      s(),
      N(),
      v(),
      O(),
      w(),
      b(),
      t(),
      (L = `Search by manufacturer, model, serial...`),
      (R = () => {
        document
          .querySelector(`[id^="notif-"]`)
          ?.scrollIntoView({ behavior: `smooth`, block: `start` });
      }),
      (z = async ({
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
          case y.Requests:
            return t.getDashboardQuotesByPortalID(a, s, c, n, o, r, i, l);
          case y.Instruments:
            return t.getDashboardArtefactsByPortalID(a, s, c, n, o, r, i, l);
          default:
            return t.getDashboardDraftsByPortalID(a, s, c, n, o, r, i, l);
        }
      }),
      (B = (e, t) => ({
        actualYear: e === k.filterYearType ? void 0 : e,
        actualStatus: t === k.filterStatusType ? void 0 : te(t),
      })),
      (V = (e) => {
        let t = x().getItem(`accepted-quote-id`);
        if (t) {
          let r = e.items;
          if (!r) {
            x().removeItem(`accepted-quote-id`);
            return;
          }
          let i = r.find((e) => e.referenceId === t);
          if (i?.status === n.QuoteAvailable) {
            ((i.status = n.QuoteAccepted),
              i.quote &&
                (i.quote.artefactName = i.requestForQuote?.artefactName),
              (i.lastUpdated = new Date()));
            let e = r.findIndex((e) => e.referenceId === t);
            (r.unshift(...r.splice(e, 1)), x().setItem(t, `view-quote-id`));
          }
          x().removeItem(`accepted-quote-id`);
        }
      }),
      (H = (e, t) => {
        let n = e,
          r = n.status ?? 0;
        (r > 0 && t((e) => ({ ...e, status: r })),
          n.status === c.Forbidden && n.title?.includes(`No third-party access`)
            ? t((e) => ({ ...e, noThirdPartyAccess: !0 }))
            : n.status === c.Forbidden
              ? t((e) => ({ ...e, forbidden: !0 }))
              : t((e) => ({ ...e, hasError: !0 })),
          D.info(`Dashboard load error values`, n));
      }),
      (U = (e, t, n, r, i, a, o) => {
        (e && S(M.getForbiddenNotification()),
          t &&
            (S(M.getThirdPartyAccessNotification(n ?? ``)),
            a && a.setTargetOrganisation(r ?? ``, i ?? ``),
            o((e) => ({ ...e, noThirdPartyAccess: !1 }))));
      }));
  }))();
}
var G, K, q;
function J() {
  return (J = e(() => {
    (f(),
      l(),
      d(),
      re(),
      ne(),
      (G = i()),
      (K = ({
        isModalOpen: e,
        dashboardMessage: t,
        dashboardInfoMessage: n,
        organisationSummary: r,
        children: i,
      }) =>
        (0, G.jsxs)(G.Fragment, {
          children: [
            (0, G.jsx)(`div`, {
              'aria-live': e ? void 0 : `off`,
              children: (0, G.jsx)(ie, {}),
            }),
            t,
            n,
            (0, G.jsxs)(ee, {
              children: [
                (0, G.jsx)(p, {
                  className: `mb-5`,
                  children: (0, G.jsx)(u, {
                    'aria-live': e ? void 0 : `off`,
                    children: r,
                  }),
                }),
                i,
              ],
            }),
          ],
        })),
      (q = ({
        serviceTitle: e = `Services we offer`,
        servicePath: t = `/services-we-offer`,
        feedbackTitle: n = `Give us your feedback`,
      } = {}) =>
        (0, G.jsxs)(p, {
          className: `mb-5`,
          children: [
            (0, G.jsx)(`h2`, {
              className: `pt-md-4 mb-3`,
              children: `Quick links`,
            }),
            (0, G.jsx)(u, {
              md: !0,
              children: (0, G.jsx)(T, {
                type: `internal`,
                title: e,
                linkDescription: ` `,
                bodyText: `The National Measurement Institute (NMI) offers a range of service. Find out more...`,
                to: t,
              }),
            }),
            (0, G.jsx)(u, {
              md: !0,
              children: (0, G.jsx)(T, {
                type: `internal`,
                title: `Help guide`,
                linkDescription: ` `,
                bodyText: `View help guides for common issues and troubleshooting tips`,
                to: `/help-guide`,
              }),
            }),
            (0, G.jsx)(u, {
              md: !0,
              children: (0, G.jsx)(T, {
                type: `external`,
                title: n,
                linkDescription: ` `,
                bodyText: `Your feedback about using the portal is important to us. Please take the time to let us know your experience.`,
                linkHref: `https://industry.au1.qualtrics.com/jfe/form/SV_9X41DIbsi8FvCQu`,
                target: `_blank`,
              }),
            }),
          ],
        })));
    try {
      ((K.displayName = `DashboardPageLayout`),
        (K.__docgenInfo = {
          description: ``,
          displayName: `DashboardPageLayout`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/routes/dashboard/dashboard.sections.tsx`,
          methods: [],
          props: {
            isModalOpen: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/dashboard/dashboard.sections.tsx`,
                  name: `DashboardPageLayoutProps`,
                },
              ],
              description: ``,
              name: `isModalOpen`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/dashboard/dashboard.sections.tsx`,
                name: `DashboardPageLayoutProps`,
              },
              required: !0,
              tags: {},
              type: { name: `boolean` },
            },
            dashboardMessage: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/dashboard/dashboard.sections.tsx`,
                  name: `DashboardPageLayoutProps`,
                },
              ],
              description: ``,
              name: `dashboardMessage`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/dashboard/dashboard.sections.tsx`,
                name: `DashboardPageLayoutProps`,
              },
              required: !0,
              tags: {},
              type: { name: `ReactNode` },
            },
            dashboardInfoMessage: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/dashboard/dashboard.sections.tsx`,
                  name: `DashboardPageLayoutProps`,
                },
              ],
              description: ``,
              name: `dashboardInfoMessage`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/dashboard/dashboard.sections.tsx`,
                name: `DashboardPageLayoutProps`,
              },
              required: !0,
              tags: {},
              type: { name: `ReactNode` },
            },
            organisationSummary: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/dashboard/dashboard.sections.tsx`,
                  name: `DashboardPageLayoutProps`,
                },
              ],
              description: ``,
              name: `organisationSummary`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/dashboard/dashboard.sections.tsx`,
                name: `DashboardPageLayoutProps`,
              },
              required: !0,
              tags: {},
              type: { name: `ReactNode` },
            },
          },
          tags: {},
        }));
    } catch {}
    try {
      ((q.displayName = `DashboardQuickLinks`),
        (q.__docgenInfo = {
          description: ``,
          displayName: `DashboardQuickLinks`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/routes/dashboard/dashboard.sections.tsx`,
          methods: [],
          props: {
            serviceTitle: {
              defaultValue: { value: `Services we offer` },
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/dashboard/dashboard.sections.tsx`,
                  name: `DashboardQuickLinksProps`,
                },
              ],
              description: ``,
              name: `serviceTitle`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/dashboard/dashboard.sections.tsx`,
                name: `DashboardQuickLinksProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            servicePath: {
              defaultValue: { value: `/services-we-offer` },
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/dashboard/dashboard.sections.tsx`,
                  name: `DashboardQuickLinksProps`,
                },
              ],
              description: ``,
              name: `servicePath`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/dashboard/dashboard.sections.tsx`,
                name: `DashboardQuickLinksProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            feedbackTitle: {
              defaultValue: { value: `Give us your feedback` },
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/dashboard/dashboard.sections.tsx`,
                  name: `DashboardQuickLinksProps`,
                },
              ],
              description: ``,
              name: `feedbackTitle`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/dashboard/dashboard.sections.tsx`,
                name: `DashboardQuickLinksProps`,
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
var Y;
function X() {
  return (X = e(() => {
    (s(),
      (Y = (e) => {
        switch (e) {
          case c.Conflict:
            return `/conflict`;
          case c.Gone:
            return `/no-longer-available`;
          case c.PreconditionFailed:
            return `/precondition-failed`;
          case c.ServiceUnavailable:
            return `/service-unavailable`;
          case c.UnprocessableEntity:
            return `/unprocessable`;
          case c.Forbidden:
            return `/forbidden`;
          case c.InternalServerError:
          default:
            return `/server-error`;
        }
      }));
  }))();
}
var Z, Q;
function $() {
  return ($ = e(() => {
    (r(),
      X(),
      j(),
      J(),
      (Z = i()),
      (Q = ({
        errorStatus: e,
        isModalOpen: t,
        dashboardMessage: n,
        dashboardInfoMessage: r,
        organisationSummary: i,
        renderContent: o,
      }) =>
        e.hasError
          ? (0, Z.jsx)(a, { to: Y(e.status) })
          : (0, Z.jsx)(K, {
              isModalOpen: t,
              dashboardMessage: A(n),
              dashboardInfoMessage: A(r),
              organisationSummary: i,
              children: o(),
            })));
    try {
      ((Q.displayName = `renderDashboardRoute`),
        (Q.__docgenInfo = {
          description: ``,
          displayName: `renderDashboardRoute`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/routes/dashboard/dashboardRoute.tsx`,
          methods: [],
          props: {
            errorStatus: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/dashboard/dashboardRoute.tsx`,
                  name: `DashboardRouteProps`,
                },
              ],
              description: ``,
              name: `errorStatus`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/dashboard/dashboardRoute.tsx`,
                name: `DashboardRouteProps`,
              },
              required: !0,
              tags: {},
              type: { name: `{ hasError: boolean; status: number; }` },
            },
            isModalOpen: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/dashboard/dashboardRoute.tsx`,
                  name: `DashboardRouteProps`,
                },
              ],
              description: ``,
              name: `isModalOpen`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/dashboard/dashboardRoute.tsx`,
                name: `DashboardRouteProps`,
              },
              required: !0,
              tags: {},
              type: { name: `boolean` },
            },
            dashboardMessage: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/dashboard/dashboardRoute.tsx`,
                  name: `DashboardRouteProps`,
                },
              ],
              description: ``,
              name: `dashboardMessage`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/dashboard/dashboardRoute.tsx`,
                name: `DashboardRouteProps`,
              },
              required: !0,
              tags: {},
              type: { name: `Element | null` },
            },
            dashboardInfoMessage: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/dashboard/dashboardRoute.tsx`,
                  name: `DashboardRouteProps`,
                },
              ],
              description: ``,
              name: `dashboardInfoMessage`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/dashboard/dashboardRoute.tsx`,
                name: `DashboardRouteProps`,
              },
              required: !0,
              tags: {},
              type: { name: `Element | null` },
            },
            organisationSummary: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/dashboard/dashboardRoute.tsx`,
                  name: `DashboardRouteProps`,
                },
              ],
              description: ``,
              name: `organisationSummary`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/dashboard/dashboardRoute.tsx`,
                name: `DashboardRouteProps`,
              },
              required: !0,
              tags: {},
              type: { name: `ReactNode` },
            },
            renderContent: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/dashboard/dashboardRoute.tsx`,
                  name: `DashboardRouteProps`,
                },
              ],
              description: ``,
              name: `renderContent`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/dashboard/dashboardRoute.tsx`,
                name: `DashboardRouteProps`,
              },
              required: !0,
              tags: {},
              type: { name: `() => ReactNode` },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
export {
  L as a,
  z as c,
  W as d,
  B as f,
  J as i,
  H as l,
  I as m,
  Q as n,
  U as o,
  F as p,
  q as r,
  V as s,
  $ as t,
  R as u,
};
