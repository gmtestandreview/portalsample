'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import {
  H as t,
  V as n,
  _t as r,
  a as i,
  gt as a,
  ht as o,
  n as s,
  nt as c,
  r as l,
  s as u,
} from './iframe-CffCyD2k.js';
import {
  c as d,
  g as f,
  n as p,
  p as m,
  y as h,
} from './react-runtime-CRRwjgl8.js';
import { o as g, s as _ } from './browser-X-SPwIES.js';
import { d as v, t as y } from './auth-D86Cnsxy.js';
import { n as b, t as x } from './BlockUISpinner-CYOs6fVk.js';
import { n as S, t as C } from './silentRequest-DpZYktsX.js';
import { n as w, t as T } from './AppLogger-C-6zMpdQ.js';
var E, D, O;
function k() {
  return (k = e(() => {
    (y(),
      (E = h()),
      d(),
      o(),
      C(),
      b(),
      w(),
      (D = f()),
      (O = () => {
        let { id: e } = m(),
          { accounts: r, instance: i } = v(),
          a = (0, E.useRef)(!1),
          [o, s] = (0, E.useState)();
        return (
          (0, E.useEffect)(
            () => (
              a.current ||
                (async () => {
                  try {
                    T.verbose(`CreateAcceptQuote.createApplication`, { Id: e });
                    let a = new n(),
                      o = new c(),
                      l = await i.acquireTokenSilent(S(r[0]));
                    (a.setAuthToken(l.accessToken),
                      o.setAuthToken(l.accessToken));
                    let u = await o.getQuoteRequestDetailsByRefId(
                        t.QuoteRequest,
                        e,
                      ),
                      d = await a.createApplication({
                        applicationType: t.QuoteAccept,
                        referenceId: u.crmQuoteRequestId,
                      });
                    s(d.referenceId);
                  } catch (t) {
                    T.error(`Failed to create an application`, t, { Id: e });
                  }
                })(),
              () => {
                a.current = !0;
              }
            ),
            [r, e, i, a],
          ),
          o
            ? (0, D.jsx)(p, { to: `/accept-quote/${o}/report-recipient` })
            : (0, D.jsx)(x, {
                children: (0, D.jsx)(`p`, { children: `Loading...` }),
              })
        );
      }));
    try {
      ((O.displayName = `create`),
        (O.__docgenInfo = {
          description: `Loads the quote request and creates an acceptance application.`,
          displayName: `create`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/routes/acceptQuote/create/index.tsx`,
          methods: [],
          props: {},
          tags: {},
        }));
    } catch {}
  }))();
}
var A, j, M, N, P, F, I, L, R, z, B, V, H;
function U() {
  return (U = e(() => {
    (r(),
      _(),
      d(),
      s(),
      k(),
      i(),
      (A = f()),
      ({ expect: j, waitFor: M } = __STORYBOOK_MODULE_TEST__),
      (N = `Q-2024-000456`),
      (P = `CRM-QR-77`),
      (F = `QA-2024-000900`),
      (I = { requests: { lookups: [], creates: [] }, release: () => void 0 }),
      (L = () => {
        let { id: e } = m();
        return (0, A.jsx)(`h1`, {
          children: `Report recipient for acceptance ${e ?? ``}`,
        });
      }),
      (R = (e) =>
        a.get(
          `/api/quote/get-quote-request-details-byrefid`,
          ({ request: t }) => {
            let n = new URL(t.url);
            return (
              I.requests.lookups.push({
                applicationType: n.searchParams.get(`ApplicationType`),
                quoteReference: n.searchParams.get(`QuoteReferenceID`),
              }),
              e()
            );
          },
        )),
      (z = l.meta({
        title: `Routes/AcceptQuote/Create`,
        component: O,
        decorators: [u],
        beforeEach: () => (
          (I.requests = { lookups: [], creates: [] }),
          () => {
            (I.release(), (I.requests = { lookups: [], creates: [] }));
          }
        ),
        parameters: {
          layout: `fullscreen`,
          portal: {
            authenticated: !0,
            routePath: `/accept-quote-create/:id/*`,
            initialEntries: [`/accept-quote-create/${N}`],
            destinationRoutes: [
              {
                path: `/accept-quote/:id/report-recipient`,
                element: (0, A.jsx)(L, {}),
              },
            ],
          },
        },
      })),
      (B = z.story({
        parameters: { docs: { story: { inline: !1 } } },
        beforeEach({ msw: e }) {
          let t = new Promise((e) => {
            I.release = e;
          });
          e.use(
            R(() => g.json({ crmQuoteRequestId: P })),
            a.post(
              `/api/application`,
              async ({ request: e }) => (
                I.requests.creates.push(await e.json()),
                await t,
                g.json({ referenceId: F })
              ),
            ),
          );
        },
        play: async ({ canvas: e }) => {
          (await j(await e.findByText(`Loading...`)).toBeVisible(),
            await M(() => j(I.requests.creates).toHaveLength(1)),
            await j(I.requests.lookups).toEqual([
              { applicationType: `QuoteRequest`, quoteReference: N },
            ]),
            await j(I.requests.creates[0]).toEqual({
              applicationType: `QuoteAccept`,
              referenceId: P,
            }),
            await j(
              e.queryByRole(`heading`, { name: /Report recipient/u }),
            ).not.toBeInTheDocument(),
            I.release(),
            await j(
              await e.findByRole(`heading`, {
                name: `Report recipient for acceptance ${F}`,
              }),
            ).toBeVisible(),
            await j(I.requests.creates).toHaveLength(1));
        },
      })),
      (V = z.story({
        parameters: { docs: { story: { inline: !1 } } },
        beforeEach({ msw: e }) {
          e.use(
            R(() => g.json({ title: `Quote not found` }, { status: 404 })),
            a.post(
              `/api/application`,
              async ({ request: e }) => (
                I.requests.creates.push(await e.json()),
                g.json({ referenceId: F })
              ),
            ),
          );
        },
        play: async ({ canvas: e }) => {
          (await M(() => j(I.requests.lookups).toHaveLength(1)),
            await j(await e.findByText(`Loading...`)).toBeVisible(),
            await j(I.requests.creates).toHaveLength(0),
            await j(
              e.queryByRole(`heading`, { name: /Report recipient/u }),
            ).not.toBeInTheDocument());
        },
      })),
      (H = [
        `LooksUpQuoteThenReportRecipient`,
        `QuoteLookupFailureCreatesNothing`,
      ]),
      (B.input.parameters = {
        ...B.input.parameters,
        docs: {
          ...B.input.parameters?.docs,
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
    const gate = new Promise<void>(resolve => {
      state.release = resolve;
    });
    msw.use(lookupHandler(() => HttpResponse.json({
      crmQuoteRequestId: CRM_QUOTE_REQUEST_ID
    })), http.post('/api/application', async ({
      request
    }) => {
      state.requests.creates.push(await request.json());
      await gate;
      return HttpResponse.json({
        referenceId: ACCEPT_REFERENCE
      });
    }));
  },
  play: async ({
    canvas
  }) => {
    await expect(await canvas.findByText('Loading...')).toBeVisible();
    await waitFor(() => expect(state.requests.creates).toHaveLength(1));
    await expect(state.requests.lookups).toEqual([{
      applicationType: 'QuoteRequest',
      quoteReference: QUOTE_REFERENCE
    }]);
    await expect(state.requests.creates[0]).toEqual({
      applicationType: 'QuoteAccept',
      referenceId: CRM_QUOTE_REQUEST_ID
    });
    await expect(canvas.queryByRole('heading', {
      name: /Report recipient/u
    })).not.toBeInTheDocument();
    state.release();
    await expect(await canvas.findByRole('heading', {
      name: \`Report recipient for acceptance \${ACCEPT_REFERENCE}\`
    })).toBeVisible();
    await expect(state.requests.creates).toHaveLength(1);
  }
})`,
            ...B.input.parameters?.docs?.source,
          },
        },
      }),
      (V.input.parameters = {
        ...V.input.parameters,
        docs: {
          ...V.input.parameters?.docs,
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
      title: 'Quote not found'
    }, {
      status: 404
    })), http.post('/api/application', async ({
      request
    }) => {
      state.requests.creates.push(await request.json());
      return HttpResponse.json({
        referenceId: ACCEPT_REFERENCE
      });
    }));
  },
  play: async ({
    canvas
  }) => {
    await waitFor(() => expect(state.requests.lookups).toHaveLength(1));
    await expect(await canvas.findByText('Loading...')).toBeVisible();
    await expect(state.requests.creates).toHaveLength(0);
    await expect(canvas.queryByRole('heading', {
      name: /Report recipient/u
    })).not.toBeInTheDocument();
  }
})`,
            ...V.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
U();
export {
  B as LooksUpQuoteThenReportRecipient,
  V as QuoteLookupFailureCreatesNothing,
  H as __namedExportsOrder,
};
