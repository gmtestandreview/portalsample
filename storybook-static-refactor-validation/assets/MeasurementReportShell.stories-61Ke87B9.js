'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import {
  A as t,
  H as n,
  _t as r,
  a as i,
  gt as a,
  ht as o,
  j as s,
  n as c,
  nt as ee,
  r as l,
  s as u,
} from './iframe-CffCyD2k.js';
import {
  c as d,
  f as te,
  g as f,
  p as ne,
  t as re,
  y as p,
} from './react-runtime-CRRwjgl8.js';
import { o as m, s as h } from './browser-X-SPwIES.js';
import { _ as g, d as ie, g as ae, t as _ } from './auth-D86Cnsxy.js';
import {
  D as v,
  E as y,
  O as b,
  c as oe,
  k as se,
  s as x,
} from './ui-CQTUr4_P.js';
import { n as ce, t as S } from './NotificationMessage-D8zfEK7Q.js';
import { n as le, t as ue } from './BlockUISpinner-CYOs6fVk.js';
import { n as de, t as C } from './Breadcrumb-BS4bgwKn.js';
import { n as fe, t as pe } from './useHtmlTitle-BpYmpedM.js';
import { n as me, t as he } from './useBodyClass-2A_FMJQt.js';
import { n as ge, t as _e } from './HeaderIntroText-DhTdJ8B-.js';
import { i as ve, t as ye } from './hooks-U-__0z3o.js';
import {
  l as be,
  n as w,
  o as T,
  r as E,
  s as D,
} from './notification-Cmv39Nl4.js';
import { f as O, p as k } from './helperFunctions-o35Al9dn.js';
import { n as A, t as j } from './silentRequest-DpZYktsX.js';
import { n as M, t as N } from './AppLogger-C-6zMpdQ.js';
import { n as xe, t as P } from './ViewMeasurementReport-xHN5q9jd.js';
import { n as Se, t as Ce } from './NMIContactDetails-DDzAs4ye.js';
import { n as we, t as Te } from './reportDetails-D7i5AYZO.js';
var F, I, L, R, z, B;
function V() {
  return (V = e(() => {
    ((F = p()),
      se(),
      oe(),
      v(),
      g(),
      _(),
      d(),
      le(),
      be(),
      ce(),
      pe(),
      he(),
      ye(),
      de(),
      ge(),
      o(),
      we(),
      Se(),
      xe(),
      j(),
      k(),
      M(),
      (I = f()),
      (L = (e) =>
        (0, I.jsx)(I.Fragment, {
          children:
            e &&
            (0, I.jsx)(y, {
              children: (0, I.jsx)(x, {
                children: (0, I.jsx)(b, { children: e }),
              }),
            }),
        })),
      (R = () => {
        let e = D();
        return e
          ? (0, I.jsx)(S, {
              id: `notif-message-1`,
              canClose: !0,
              onClose: E,
              ...e,
            })
          : null;
      }),
      (z = () => {
        let e = T();
        return e
          ? (0, I.jsx)(S, {
              id: `notif-info-message-2`,
              canClose: !0,
              onClose: w,
              ...e,
            })
          : null;
      }),
      (B = () => {
        let { id: e } = ne(),
          { inProgress: t, accounts: r, instance: i } = ie(),
          [a, o] = (0, F.useState)(!1),
          [s, c] = (0, F.useState)(!1),
          [l, u] = (0, F.useState)(),
          [d, f] = (0, F.useState)(!1),
          p = ve(),
          m = R(),
          h = z(),
          g = te(),
          _ = [
            { to: `/`, text: `Dashboard` },
            { to: ``, text: `Testing and calibration service - Report` },
          ],
          v = p?.details?.targetOrganisation?.targetOrganisationAbn;
        return (
          (0, F.useEffect)(() => {
            let a = async () => {
              try {
                N.verbose(`MeasurementReport.getReportDetails`, { Id: e });
                let t = new ee(),
                  a = await i.acquireTokenSilent(A(r[0]));
                t.setAuthToken(a.accessToken);
                let o = await t.getQuoteRequestDetailsByRefId(n.QuoteAccept, e);
                u(o);
              } catch (t) {
                (O(),
                  f(!0),
                  o(!1),
                  N.error(`Failed to get Measurement report data`, t, {
                    Id: e,
                  }),
                  g(`/not-found`));
              }
            };
            (async () => {
              p?.details?.targetOrganisation?.targetOrganisationAbn &&
                t === ae.None &&
                r.length > 0 &&
                (o(!0), await a(), o(!1), c(!1));
            })();
          }, [p, v, r.length, t, s, r, i, e, g]),
          fe(`Report - Testing and calibration service | NMI Services portal`),
          me(`report`),
          w(),
          (0, I.jsxs)(I.Fragment, {
            children: [
              a &&
                (0, I.jsx)(ue, {
                  children: (0, I.jsx)(`p`, { children: `Loading...` }),
                }),
              !d && L(m),
              !d && L(h),
              (0, I.jsxs)(`div`, {
                'aria-busy': a,
                'aria-live': `polite`,
                children: [
                  (0, I.jsx)(y, {
                    fluid: !0,
                    className: `default-banner-background mb-5`,
                    children: (0, I.jsxs)(y, {
                      children: [
                        (0, I.jsx)(x, {
                          children: (0, I.jsx)(b, {
                            children: (0, I.jsx)(C, { breadcrumbs: _ }),
                          }),
                        }),
                        (0, I.jsx)(x, {
                          className: `gs-wrapper-sm`,
                          children: (0, I.jsxs)(b, {
                            md: 12,
                            lg: 9,
                            children: [
                              (0, I.jsx)(`h1`, {
                                id: `page-title`,
                                tabIndex: -1,
                                className: `banner-title mb-2`,
                                children: `Report`,
                              }),
                              (0, I.jsx)(_e, {
                                children: (0, I.jsx)(`strong`, {
                                  children: `Testing and calibration service`,
                                }),
                              }),
                            ],
                          }),
                        }),
                      ],
                    }),
                  }),
                  (0, I.jsx)(y, {
                    children: (0, I.jsxs)(I.Fragment, {
                      children: [
                        (0, I.jsx)(Te, { reportData: l, fileError: d }),
                        (0, I.jsx)(x, {
                          className: `mb-3`,
                          children: (0, I.jsx)(b, {
                            md: 12,
                            children: (0, I.jsx)(`div`, {
                              className: `d-grid w-100 gap-1 d-md-flex flex-column justify-content-md-between text-end`,
                              children: (0, I.jsx)(P, {
                                text: `View report PDF`,
                                quotationData: l,
                                setFileError: f,
                                setIsLoading: o,
                              }),
                            }),
                          }),
                        }),
                        (0, I.jsx)(Ce, {
                          heading: `Contact your NMI test officer if you have any questions about the report outcomes.`,
                          quotationData: l,
                        }),
                      ],
                    }),
                  }),
                  (0, I.jsx)(y, {
                    children: (0, I.jsx)(x, {
                      className: `mb-4`,
                      children: (0, I.jsx)(`div`, {
                        className: `d-grid d-md-block`,
                        children: (0, I.jsxs)(re, {
                          'data-testid': `go-to-dashboard-button`,
                          to: `/dashboard`,
                          replace: !0,
                          className: `btn btn-tertiary`,
                          children: [
                            (0, I.jsx)(`i`, {
                              className: `icon-back me-1`,
                              'aria-hidden': `true`,
                            }),
                            ` Back to dashboard`,
                          ],
                        }),
                      }),
                    }),
                  }),
                ],
              }),
            ],
          })
        );
      }));
    try {
      ((B.displayName = `measurementReport`),
        (B.__docgenInfo = {
          description: `Loads and displays a measurement report by its reference.`,
          displayName: `measurementReport`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/routes/measurementReport/index.tsx`,
          methods: [],
          props: {},
          tags: {},
        }));
    } catch {}
  }))();
}
var H, U, W, G, K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    (r(),
      h(),
      c(),
      V(),
      i(),
      t(),
      (H = f()),
      ({ expect: U } = __STORYBOOK_MODULE_TEST__),
      (W = `RFQ-2024-000892`),
      (G = { lookups: [] }),
      (K = (e) =>
        a.get(
          `/api/quote/get-quote-request-details-byrefid`,
          ({ request: t }) => {
            let n = new URL(t.url);
            return (
              G.lookups.push({
                applicationType: n.searchParams.get(`ApplicationType`),
                quoteReference: n.searchParams.get(`QuoteReferenceID`),
              }),
              e()
            );
          },
        )),
      (q = l.meta({
        title: `Routes/MeasurementReport/Shell`,
        component: B,
        decorators: [u],
        beforeEach: () => (
          (G.lookups = []),
          () => {
            G.lookups = [];
          }
        ),
        parameters: {
          layout: `fullscreen`,
          portal: {
            authenticated: !0,
            routePath: `/report/:id/*`,
            initialEntries: [`/report/${W}`],
            destinationRoutes: [
              {
                path: `/not-found`,
                element: (0, H.jsx)(`h1`, {
                  children: `Not found destination`,
                }),
              },
              {
                path: `/dashboard`,
                element: (0, H.jsx)(`h1`, {
                  children: `Dashboard destination`,
                }),
              },
            ],
          },
        },
      })),
      (J = q.story({
        parameters: { docs: { story: { inline: !1 } } },
        beforeEach({ msw: e }) {
          e.use(K(() => m.json(s)));
        },
        play: async ({ canvas: e }) => {
          (await U(await e.findByText(`MY12345678`)).toBeVisible(),
            await U(G.lookups).toEqual([
              { applicationType: `QuoteAccept`, quoteReference: W },
            ]),
            await U(e.getByRole(`heading`, { name: `Report` })).toBeVisible());
        },
      })),
      (Y = q.story({
        parameters: { docs: { story: { inline: !1 } } },
        beforeEach({ msw: e }) {
          e.use(K(() => m.json({ title: `Server error` }, { status: 500 })));
        },
        play: async ({ canvas: e }) => {
          (await U(
            await e.findByRole(`heading`, { name: `Not found destination` }),
          ).toBeVisible(),
            await U(G.lookups).toHaveLength(1));
        },
      })),
      (X = q.story({
        parameters: { docs: { story: { inline: !1 } } },
        beforeEach({ msw: e }) {
          e.use(K(() => m.json(s)));
        },
        play: async ({ canvas: e, userEvent: t }) => {
          (await e.findByText(`MY12345678`),
            await t.click(e.getByRole(`link`, { name: /Back to dashboard/u })),
            await U(
              await e.findByRole(`heading`, { name: `Dashboard destination` }),
            ).toBeVisible());
        },
      })),
      (Z = q.story({
        parameters: {
          portal: { accountDetails: { targetOrganisation: void 0 } },
        },
        play: async ({ canvas: e }) => {
          (await U(
            await e.findByRole(`heading`, { name: `Report` }),
          ).toBeVisible(),
            await U(G.lookups).toHaveLength(0));
        },
      })),
      (Q = [
        `LoadsReportForReference`,
        `LookupFailureIsNotFound`,
        `BackToDashboardLink`,
        `MissingTargetOrganisationDoesNotLoad`,
      ]),
      (J.input.parameters = {
        ...J.input.parameters,
        docs: {
          ...J.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  parameters: {
    docs: {
      story: {
        inline: false
      }
    }
  },
  beforeEach({
    msw
  }) {
    msw.use(lookupHandler(() => HttpResponse.json(requestForQuoteDetailsFixture)));
  },
  play: async ({
    canvas
  }) => {
    await expect(await canvas.findByText('MY12345678')).toBeVisible();
    await expect(state.lookups).toEqual([{
      applicationType: 'QuoteAccept',
      quoteReference: QUOTE_REFERENCE
    }]);
    await expect(canvas.getByRole('heading', {
      name: 'Report'
    })).toBeVisible();
  }
})`,
            ...J.input.parameters?.docs?.source,
          },
        },
      }),
      (Y.input.parameters = {
        ...Y.input.parameters,
        docs: {
          ...Y.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  parameters: {
    docs: {
      story: {
        inline: false
      }
    }
  },
  beforeEach({
    msw
  }) {
    msw.use(lookupHandler(() => HttpResponse.json({
      title: 'Server error'
    }, {
      status: 500
    })));
  },
  play: async ({
    canvas
  }) => {
    await expect(await canvas.findByRole('heading', {
      name: 'Not found destination'
    })).toBeVisible();
    await expect(state.lookups).toHaveLength(1);
  }
})`,
            ...Y.input.parameters?.docs?.source,
          },
        },
      }),
      (X.input.parameters = {
        ...X.input.parameters,
        docs: {
          ...X.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  parameters: {
    docs: {
      story: {
        inline: false
      }
    }
  },
  beforeEach({
    msw
  }) {
    msw.use(lookupHandler(() => HttpResponse.json(requestForQuoteDetailsFixture)));
  },
  play: async ({
    canvas,
    userEvent
  }) => {
    await canvas.findByText('MY12345678');
    await userEvent.click(canvas.getByRole('link', {
      name: /Back to dashboard/u
    }));
    await expect(await canvas.findByRole('heading', {
      name: 'Dashboard destination'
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
  parameters: {
    portal: {
      accountDetails: {
        targetOrganisation: undefined
      }
    }
  },
  play: async ({
    canvas
  }) => {
    await expect(await canvas.findByRole('heading', {
      name: 'Report'
    })).toBeVisible();
    await expect(state.lookups).toHaveLength(0);
  }
})`,
            ...Z.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
$();
export {
  X as BackToDashboardLink,
  J as LoadsReportForReference,
  Y as LookupFailureIsNotFound,
  Z as MissingTargetOrganisationDoesNotLoad,
  Q as __namedExportsOrder,
};
