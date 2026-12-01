'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import {
  H as t,
  _t as n,
  a as r,
  gt as i,
  ht as a,
  n as o,
  r as s,
  s as c,
} from './iframe-CffCyD2k.js';
import { c as l, g as u, p as d } from './react-runtime-CRRwjgl8.js';
import { o as f, s as p } from './browser-X-SPwIES.js';
import { n as m, t as h } from './ApplicationSubmission-DpxS1909.js';
var g, _;
function v() {
  return (v = e(() => {
    (a(),
      m(),
      (g = u()),
      (_ = () =>
        (0, g.jsx)(h, {
          action: { type: `create`, applicationType: t.QuoteRequest },
          redirectTo: (e) => `/request-for-quote/${e}/organisation-and-contact`,
          lifecycle: `wait-for-account`,
        })));
    try {
      ((_.displayName = `create`),
        (_.__docgenInfo = {
          description: `Starts a new quote request and routes to its request form.`,
          displayName: `create`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/routes/requestForQuote/create/index.tsx`,
          methods: [],
          props: {},
          tags: {},
        }));
    } catch {}
  }))();
}
var y, b, x, S, C, w, T, E, D, O, k;
function A() {
  return (A = e(() => {
    (n(),
      p(),
      l(),
      o(),
      v(),
      r(),
      (y = u()),
      ({ expect: b, waitFor: x } = __STORYBOOK_MODULE_TEST__),
      (S = `RFQ-2024-000654`),
      (C = { requests: [], release: () => void 0 }),
      (w = () => {
        let { id: e } = d();
        return (0, y.jsx)(`h1`, {
          children: `Organisation and contact for request ${e ?? ``}`,
        });
      }),
      (T = async (e) => {
        C.requests.push({
          body: await e.json(),
          authorization: e.headers.get(`Authorization`),
        });
      }),
      (E = s.meta({
        title: `Routes/RequestForQuote/Create`,
        component: _,
        decorators: [c],
        beforeEach: () => (
          (C.requests = []),
          () => {
            (C.release(), (C.requests = []));
          }
        ),
        parameters: {
          layout: `fullscreen`,
          portal: {
            authenticated: !0,
            initialEntries: [`/request-for-quote-create`],
            destinationRoutes: [
              {
                path: `/request-for-quote/:id/organisation-and-contact`,
                element: (0, y.jsx)(w, {}),
              },
            ],
          },
        },
      })),
      (D = E.story({
        parameters: { docs: { story: { inline: !1 } } },
        beforeEach({ msw: e }) {
          let t = new Promise((e) => {
            C.release = e;
          });
          e.use(
            i.post(
              `/api/application`,
              async ({ request: e }) => (
                await T(e),
                await t,
                f.json({ referenceId: S })
              ),
            ),
          );
        },
        play: async ({ canvas: e }) => {
          (await b(await e.findByText(`Loading...`)).toBeVisible(),
            await x(() => b(C.requests).toHaveLength(1)),
            await b(C.requests[0]).toEqual({
              body: { applicationType: `QuoteRequest` },
              authorization: `Bearer mock-access-token`,
            }),
            await b(
              e.queryByRole(`heading`, { name: /Organisation and contact/u }),
            ).not.toBeInTheDocument(),
            C.release(),
            await b(
              await e.findByRole(`heading`, {
                name: `Organisation and contact for request ${S}`,
              }),
            ).toBeVisible(),
            await b(C.requests).toHaveLength(1));
        },
      })),
      (O = E.story({
        parameters: { docs: { story: { inline: !1 } } },
        beforeEach({ msw: e }) {
          e.use(
            i.post(
              `/api/application`,
              async ({ request: e }) => (
                await T(e),
                f.json({ title: `Server error` }, { status: 500 })
              ),
            ),
          );
        },
        play: async ({ canvas: e }) => {
          (await x(() => b(C.requests).toHaveLength(1)),
            await b(await e.findByText(`Loading...`)).toBeVisible(),
            await b(
              e.queryByRole(`heading`, { name: /Organisation and contact/u }),
            ).not.toBeInTheDocument(),
            await b(C.requests).toHaveLength(1));
        },
      })),
      (k = [`PendingThenOrganisationAndContact`, `CreateFailureKeepsLoading`]),
      (D.input.parameters = {
        ...D.input.parameters,
        docs: {
          ...D.input.parameters?.docs,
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
    msw.use(http.post('/api/application', async ({
      request
    }) => {
      await observeCreateRequest(request);
      await gate;
      return HttpResponse.json({
        referenceId: CREATED_REFERENCE
      });
    }));
  },
  play: async ({
    canvas
  }) => {
    await expect(await canvas.findByText('Loading...')).toBeVisible();
    await waitFor(() => expect(state.requests).toHaveLength(1));
    await expect(state.requests[0]).toEqual({
      body: {
        applicationType: 'QuoteRequest'
      },
      authorization: 'Bearer mock-access-token'
    });
    await expect(canvas.queryByRole('heading', {
      name: /Organisation and contact/u
    })).not.toBeInTheDocument();
    state.release();
    await expect(await canvas.findByRole('heading', {
      name: \`Organisation and contact for request \${CREATED_REFERENCE}\`
    })).toBeVisible();
    await expect(state.requests).toHaveLength(1);
  }
})`,
            ...D.input.parameters?.docs?.source,
          },
        },
      }),
      (O.input.parameters = {
        ...O.input.parameters,
        docs: {
          ...O.input.parameters?.docs,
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
    msw.use(http.post('/api/application', async ({
      request
    }) => {
      await observeCreateRequest(request);
      return HttpResponse.json({
        title: 'Server error'
      }, {
        status: 500
      });
    }));
  },
  play: async ({
    canvas
  }) => {
    await waitFor(() => expect(state.requests).toHaveLength(1));
    await expect(await canvas.findByText('Loading...')).toBeVisible();
    await expect(canvas.queryByRole('heading', {
      name: /Organisation and contact/u
    })).not.toBeInTheDocument();
    await expect(state.requests).toHaveLength(1);
  }
})`,
            ...O.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
A();
export {
  O as CreateFailureKeepsLoading,
  D as PendingThenOrganisationAndContact,
  k as __namedExportsOrder,
};
