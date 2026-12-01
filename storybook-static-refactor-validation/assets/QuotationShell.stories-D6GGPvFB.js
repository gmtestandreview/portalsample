'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import {
  A as t,
  F as n,
  H as ee,
  L as r,
  _t as i,
  a,
  gt as o,
  ht as s,
  j as c,
  n as l,
  nt as u,
  r as d,
  s as f,
} from './iframe-CffCyD2k.js';
import {
  c as p,
  f as te,
  g as m,
  p as ne,
  t as h,
  y as g,
} from './react-runtime-CRRwjgl8.js';
import { o as _, s as v } from './browser-X-SPwIES.js';
import { d as re, t as y } from './auth-D86Cnsxy.js';
import {
  D as b,
  E as x,
  M as ie,
  N as S,
  O as C,
  c as ae,
  k as oe,
  s as w,
} from './ui-CQTUr4_P.js';
import { n as T, t as se } from './types-Bt4vXtWh.js';
import { n as E, t as D } from './NotificationMessage-D8zfEK7Q.js';
import { n as ce, t as le } from './BlockUISpinner-CYOs6fVk.js';
import { n as ue, t as de } from './Breadcrumb-BS4bgwKn.js';
import { n as fe, t as pe } from './useHtmlTitle-BpYmpedM.js';
import { n as me, t as he } from './useBodyClass-2A_FMJQt.js';
import { n as ge, t as _e } from './HeaderIntroText-DhTdJ8B-.js';
import { i as ve, t as ye } from './hooks-U-__0z3o.js';
import { n as be, t as O } from './sessionStorageCache-QAxaqva5.js';
import {
  d as xe,
  l as Se,
  n as k,
  o as Ce,
  r as A,
  s as we,
} from './notification-Cmv39Nl4.js';
import { D as j, d as Te, p as Ee } from './helperFunctions-o35Al9dn.js';
import { n as M, t as De } from './silentRequest-DpZYktsX.js';
import { n as Oe, t as N } from './AppLogger-C-6zMpdQ.js';
import { n as ke, t as Ae } from './ConfirmationModal-C5NVuR9e.js';
import { n as je, t as Me } from './quoteStatus-BsUr8rIK.js';
import { n as Ne, t as Pe } from './quoteDetails-BoNBcRN4.js';
import { n as Fe, t as Ie } from './NMIContactDetails-DDzAs4ye.js';
import { i as Le, n as Re, r as ze, t as Be } from './ViewPdfQuote-BOqhTRWp.js';
var P, F, I, L, R, z;
function B() {
  return (B = e(() => {
    ((P = g()),
      oe(),
      ae(),
      b(),
      S(),
      y(),
      p(),
      ce(),
      Se(),
      E(),
      pe(),
      he(),
      ye(),
      T(),
      ue(),
      ge(),
      s(),
      De(),
      Ne(),
      Fe(),
      ke(),
      r(),
      Le(),
      Re(),
      Me(),
      Ee(),
      Oe(),
      be(),
      (F = m()),
      (I = (e) =>
        (0, F.jsx)(F.Fragment, {
          children:
            e &&
            (0, F.jsx)(x, {
              children: (0, F.jsx)(w, {
                children: (0, F.jsx)(C, { children: e }),
              }),
            }),
        })),
      (L = () => {
        let e = we();
        return e
          ? (0, F.jsx)(D, {
              id: `notif-message-1`,
              canClose: !0,
              onClose: A,
              ...e,
            })
          : null;
      }),
      (R = () => {
        let e = Ce();
        return e
          ? (0, F.jsx)(D, {
              id: `notif-info-message-2`,
              canClose: !0,
              onClose: k,
              ...e,
            })
          : null;
      }),
      (z = (e) => {
        let { id: t } = ne(),
          { isSummary: r } = e,
          { accounts: i, instance: a } = re(),
          [o, s] = (0, P.useState)(!1),
          [c, l] = (0, P.useState)(),
          [d, f] = (0, P.useState)(!1),
          [p, m] = (0, P.useState)(!1),
          g = () => {
            f(!1);
          },
          _ = () => {
            f(!0);
          },
          v = ve(),
          y = L(),
          b = R(),
          S = te(),
          ae = [
            { to: `/`, text: `Dashboard` },
            { to: ``, text: `Testing and calibration service - Quotation` },
          ],
          oe = (0, P.useMemo)(() => {
            let e = j(c?.quoteRequestStatus);
            return e !== void 0 && je.includes(e);
          }, [c?.quoteRequestStatus]),
          T = async () => {
            s(!0);
            try {
              let e = new u(),
                t = await a.acquireTokenSilent(M(i[0]));
              (e.setAuthToken(t.accessToken),
                c?.crmQuoteRequestId &&
                  (await e.declineQuote(
                    c.crmQuoteRequestId,
                    v?.details?.givenName,
                    v?.details?.familyName,
                  ),
                  S(`/`)));
            } catch (e) {
              (m(!0), N.error(`Failed to decline quote`, e, { Id: t }));
            } finally {
              s(!1);
            }
          };
        ((0, P.useEffect)(() => {
          let e = !0;
          return (
            (async () => {
              try {
                (N.verbose(`Quotation.getQuotationDetails`, { Id: t }),
                  s(!0),
                  m(!1));
                let r = new u(),
                  o = await a.acquireTokenSilent(M(i[0]));
                r.setAuthToken(o.accessToken);
                let c = await r.getQuoteRequestDetailsByRefId(
                  ee.QuoteRequest,
                  t,
                );
                if (!e) return;
                let d = O().getItem(`view-quote-id`);
                (d &&
                  (c.quoteRequestIdNum === d &&
                    c.quoteRequestStatus === n.QuoteAvailable &&
                    ((c.quoteRequestStatus = n.QuoteAccepted),
                    (c.outcomeDate = new Date())),
                  O().removeItem(`view-quote-id`)),
                  l(c));
              } catch (n) {
                if (!e) return;
                (m(!0),
                  N.error(`Failed to load quotation details`, n, { Id: t }),
                  S(`/not-found`));
              } finally {
                e && s(!1);
              }
            })(),
            () => {
              e = !1;
            }
          );
        }, [i, t, a, S]),
          (0, P.useEffect)(() => {
            p
              ? (Te(),
                xe({
                  message: `Oops - An unexpected error has occurred with downloading the PDF quote. Please wait a minute before reloading this page to try again.`,
                  severity: se.Error,
                }))
              : A();
          }, [p]),
          fe(
            `Quotation - Testing and calibration service | NMI Services portal`,
          ),
          me(`quotation`),
          (0, P.useEffect)(() => {
            k();
          }, []));
        let E = j(c?.quoteRequestStatus);
        return (0, F.jsxs)(F.Fragment, {
          children: [
            o &&
              (0, F.jsx)(le, {
                children: (0, F.jsx)(`p`, { children: `Loading...` }),
              }),
            !p && I(y),
            !p && I(b),
            (0, F.jsxs)(`div`, {
              'aria-busy': o,
              'aria-live': `polite`,
              children: [
                (0, F.jsx)(x, {
                  fluid: !0,
                  className: `default-banner-background mb-5`,
                  children: (0, F.jsxs)(x, {
                    children: [
                      (0, F.jsx)(w, {
                        children: (0, F.jsx)(C, {
                          children: (0, F.jsx)(de, { breadcrumbs: ae }),
                        }),
                      }),
                      (0, F.jsx)(w, {
                        className: `gs-wrapper-sm`,
                        children: (0, F.jsxs)(C, {
                          md: 12,
                          lg: 9,
                          children: [
                            (0, F.jsx)(`h1`, {
                              id: `page-title`,
                              tabIndex: -1,
                              className: `banner-title mb-2`,
                              children: `Quotation`,
                            }),
                            (0, F.jsx)(_e, {
                              children: (0, F.jsx)(`strong`, {
                                children: `Testing and calibration service`,
                              }),
                            }),
                          ],
                        }),
                      }),
                    ],
                  }),
                }),
                (0, F.jsx)(x, {
                  children: (0, F.jsxs)(F.Fragment, {
                    children: [
                      (0, F.jsx)(Pe, {
                        quotationData: c,
                        isSummary: r,
                        fileError: p,
                      }),
                      c?.quoteRequestStatus !== void 0 &&
                        E !== n.QuoteExpired &&
                        (0, F.jsx)(w, {
                          className: `mb-3`,
                          children: (0, F.jsxs)(C, {
                            md: 12,
                            children: [
                              (0, F.jsx)(`div`, {
                                children: (0, F.jsx)(ze, {
                                  quotationData: c,
                                  setFileError: m,
                                  setIsLoading: s,
                                  prefixText: `A minimum handling fee of AUD $250 will be charged for
                                                any instrument that, on receipt, is found to be faulty [see `,
                                  suffixText: `clause 11 (a)] and for any quotation accepted by the client
                                                and subsequently cancelled before delivery of the instrument to NMI.`,
                                }),
                              }),
                              (0, F.jsx)(`div`, {
                                className: `d-grid w-100 gap-1 d-md-flex flex-column justify-content-md-between text-end`,
                                children: (0, F.jsx)(Be, {
                                  quotationData: c,
                                  setFileError: m,
                                  setIsLoading: s,
                                  text: `View detailed PDF quote`,
                                }),
                              }),
                            ],
                          }),
                        }),
                      (0, F.jsx)(Ie, {
                        heading: `Contact your NMI test officer if any of the details are not correct before proceeding.`,
                        quotationData: c,
                      }),
                    ],
                  }),
                }),
                (0, F.jsx)(x, {
                  children: (0, F.jsx)(w, {
                    className: `mb-4`,
                    children: (0, F.jsx)(C, {
                      children: (0, F.jsx)(`div`, {
                        className: `mt-5 d-grid w-100 gap-3 d-md-flex justify-content-md-between`,
                        children: oe
                          ? (0, F.jsx)(w, {
                              className: `mb-4`,
                              children: (0, F.jsx)(`div`, {
                                className: `d-grid d-md-block`,
                                children: (0, F.jsxs)(h, {
                                  'data-testid': `back-button`,
                                  to: `/dashboard`,
                                  replace: !0,
                                  className: `btn btn-tertiary`,
                                  children: [
                                    (0, F.jsx)(`i`, {
                                      className: `icon-back me-1`,
                                      'aria-hidden': `true`,
                                    }),
                                    ` Back to dashboard`,
                                  ],
                                }),
                              }),
                            })
                          : (0, F.jsxs)(F.Fragment, {
                              children: [
                                (0, F.jsxs)(h, {
                                  'data-testid': `go-to-dashboard-button`,
                                  to: `/dashboard`,
                                  className: `btn btn-tertiary order-3 order-md-0`,
                                  children: [
                                    (0, F.jsx)(`i`, {
                                      className: `icon-close me-1`,
                                      'aria-hidden': `true`,
                                    }),
                                    ` Cancel`,
                                  ],
                                }),
                                (0, F.jsx)(ie, {
                                  variant: `secondary`,
                                  'data-testid': `decline-button`,
                                  className: `ms-md-auto`,
                                  onClick: _,
                                  children: `Decline quote`,
                                }),
                                (0, F.jsx)(h, {
                                  'data-testid': `new-request-button`,
                                  to: `/accept-quote-create/${t ?? ``}`,
                                  className: `btn btn-primary`,
                                  children: `Proceed with quote`,
                                }),
                              ],
                            }),
                      }),
                    }),
                  }),
                }),
              ],
            }),
            (0, F.jsx)(Ae, {
              closeModal: g,
              isOpen: d,
              titleText: `Decline quote`,
              bodyText: (0, F.jsxs)(F.Fragment, {
                children: [
                  (0, F.jsxs)(`p`, {
                    children: [
                      `Are you sure you want to decline this Quotation ID `,
                      (0, F.jsx)(`strong`, { children: c?.quotationIdNum }),
                      `?`,
                    ],
                  }),
                  (0, F.jsxs)(`p`, {
                    children: [
                      (0, F.jsx)(`strong`, { children: `Note: ` }),
                      ` Declining this quote cannot be undone`,
                    ],
                  }),
                ],
              }),
              onModalNo: g,
              onModalYes: () => void T(),
              noButtonTitle: `Cancel`,
              yesButtonTitle: `Decline quote`,
            }),
          ],
        });
      }));
    try {
      ((z.displayName = `quotation`),
        (z.__docgenInfo = {
          description: `Shows a quotation and handles its available review actions.`,
          displayName: `quotation`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/routes/quotation/index.tsx`,
          methods: [],
          props: {
            isSummary: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/quotation/types.ts`,
                  name: `QuotationtProps`,
                },
              ],
              description: ``,
              name: `isSummary`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/quotation/types.ts`,
                name: `QuotationtProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
var V, H, U, W, G, K, q, J, Y, X, Z, Q, Ve;
function $() {
  return ($ = e(() => {
    (i(),
      v(),
      l(),
      B(),
      r(),
      a(),
      t(),
      (V = m()),
      ({ expect: H, waitFor: U } = __STORYBOOK_MODULE_TEST__),
      (W = `RFQ-2024-000892`),
      (G = `view-quote-id`),
      (K = { lookups: [] }),
      (q = (e) =>
        o.get(
          `/api/quote/get-quote-request-details-byrefid`,
          ({ request: t }) => {
            let n = new URL(t.url);
            return (
              K.lookups.push({
                applicationType: n.searchParams.get(`ApplicationType`),
                quoteReference: n.searchParams.get(`QuoteReferenceID`),
              }),
              e()
            );
          },
        )),
      (J = d.meta({
        title: `Routes/Quotation/Shell`,
        component: z,
        decorators: [f],
        beforeEach: () => (
          (K.lookups = []),
          globalThis.sessionStorage.removeItem(G),
          () => {
            ((K.lookups = []), globalThis.sessionStorage.removeItem(G));
          }
        ),
        parameters: {
          layout: `fullscreen`,
          portal: {
            authenticated: !0,
            routePath: `/quotation/:id/*`,
            initialEntries: [`/quotation/${W}`],
            destinationRoutes: [
              {
                path: `/not-found`,
                element: (0, V.jsx)(`h1`, {
                  children: `Not found destination`,
                }),
              },
            ],
          },
        },
      })),
      (Y = J.story({
        parameters: { docs: { story: { inline: !1 } } },
        beforeEach({ msw: e }) {
          e.use(q(() => _.json(c)));
        },
        play: async ({ canvas: e }) => {
          (await H(await e.findByText(`MY12345678`)).toBeVisible(),
            await H(K.lookups).toEqual([
              { applicationType: `QuoteRequest`, quoteReference: W },
            ]),
            await H(
              e.getAllByText(`Testing and calibration service - Quotation`)
                .length,
            ).toBeGreaterThan(0));
        },
      })),
      (X = J.story({
        parameters: { docs: { story: { inline: !1 } } },
        beforeEach({ msw: e }) {
          e.use(q(() => _.json({ title: `Server error` }, { status: 500 })));
        },
        play: async ({ canvas: e }) => {
          (await H(
            await e.findByRole(`heading`, { name: `Not found destination` }),
          ).toBeVisible(),
            await H(K.lookups).toHaveLength(1));
        },
      })),
      (Z = J.story({
        parameters: { docs: { story: { inline: !1 } } },
        beforeEach({ msw: e }) {
          (globalThis.sessionStorage.setItem(G, JSON.stringify(W)),
            e.use(
              q(() => _.json({ ...c, quoteRequestStatus: n.QuoteAvailable })),
            ));
        },
        play: async ({ canvas: e }) => {
          (await H(await e.findByText(`MY12345678`)).toBeVisible(),
            await H(await e.findByText(`Quotation accepted`)).toBeVisible(),
            await H(e.queryByTestId(`info-summary`)).toBeNull(),
            await U(() => H(globalThis.sessionStorage.getItem(G)).toBeNull()));
        },
      })),
      (Q = J.story({
        parameters: { docs: { story: { inline: !1 } } },
        beforeEach({ msw: e }) {
          (globalThis.sessionStorage.setItem(G, JSON.stringify(`RFQ-OTHER`)),
            e.use(q(() => _.json(c))));
        },
        play: async ({ canvas: e }) => {
          (await H(await e.findByText(`MY12345678`)).toBeVisible(),
            await H(e.getByTestId(`info-summary`)).toBeVisible(),
            await H(e.queryByText(`Quotation accepted`)).toBeNull());
        },
      })),
      (Ve = [
        `LoadsQuotationForReference`,
        `LookupFailureIsNotFound`,
        `NewlyAcceptedQuoteShowsAccepted`,
        `OtherQuoteKeepsAvailableStatus`,
      ]),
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
    msw.use(lookupHandler(() => HttpResponse.json(requestForQuoteDetailsFixture)));
  },
  play: async ({
    canvas
  }) => {
    await expect(await canvas.findByText('MY12345678')).toBeVisible();
    await expect(state.lookups).toEqual([{
      applicationType: 'QuoteRequest',
      quoteReference: QUOTE_REFERENCE
    }]);
    await expect(canvas.getAllByText('Testing and calibration service - Quotation').length).toBeGreaterThan(0);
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
    docs: {
      story: {
        inline: false
      }
    }
  },
  beforeEach({
    msw
  }) {
    globalThis.sessionStorage.setItem(VIEW_QUOTE_KEY, JSON.stringify(QUOTE_REFERENCE));
    msw.use(lookupHandler(() => HttpResponse.json({
      ...requestForQuoteDetailsFixture,
      quoteRequestStatus: QuoteStatus.QuoteAvailable
    })));
  },
  play: async ({
    canvas
  }) => {
    await expect(await canvas.findByText('MY12345678')).toBeVisible();
    await expect(await canvas.findByText('Quotation accepted')).toBeVisible();
    await expect(canvas.queryByTestId('info-summary')).toBeNull();
    await waitFor(() => expect(globalThis.sessionStorage.getItem(VIEW_QUOTE_KEY)).toBeNull());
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
    globalThis.sessionStorage.setItem(VIEW_QUOTE_KEY, JSON.stringify('RFQ-OTHER'));
    msw.use(lookupHandler(() => HttpResponse.json(requestForQuoteDetailsFixture)));
  },
  play: async ({
    canvas
  }) => {
    await expect(await canvas.findByText('MY12345678')).toBeVisible();
    await expect(canvas.getByTestId('info-summary')).toBeVisible();
    await expect(canvas.queryByText('Quotation accepted')).toBeNull();
  }
})`,
            ...Q.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
$();
export {
  Y as LoadsQuotationForReference,
  X as LookupFailureIsNotFound,
  Z as NewlyAcceptedQuoteShowsAccepted,
  Q as OtherQuoteKeepsAvailableStatus,
  Ve as __namedExportsOrder,
};
