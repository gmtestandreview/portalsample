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
    (l(),
      a(),
      m(),
      (g = u()),
      (_ = () => {
        let { id: e } = d();
        return (0, g.jsx)(h, {
          action: {
            type: `copy`,
            applicationType: t.QuoteRequest,
            sourceId: e,
          },
          redirectTo: (e) => `/request-for-quote/${e}/organisation-and-contact`,
          lifecycle: `wait-for-account`,
        });
      }));
    try {
      ((_.displayName = `copy`),
        (_.__docgenInfo = {
          description: `Loads an existing request and creates a copy for further editing.`,
          displayName: `copy`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/routes/requestForQuote/copy/index.tsx`,
          methods: [],
          props: {},
          tags: {},
        }));
    } catch {}
  }))();
}
var y, b, x, S, C, w, T, E, D, O, k, A;
function j() {
  return (j = e(() => {
    (n(),
      p(),
      l(),
      o(),
      v(),
      r(),
      (y = u()),
      ({ expect: b, waitFor: x } = __STORYBOOK_MODULE_TEST__),
      (S = `RFQ-2024-000100`),
      (C = `RFQ-2024-000200`),
      (w = { requests: [], release: () => void 0 }),
      (T = () => {
        let { id: e } = d();
        return (0, y.jsx)(`h1`, {
          children: `Organisation and contact for request ${e ?? ``}`,
        });
      }),
      (E = async (e, t) => {
        w.requests.push({
          sourceReference: t,
          body: await e.json(),
          authorization: e.headers.get(`Authorization`),
        });
      }),
      (D = s.meta({
        title: `Routes/RequestForQuote/Copy`,
        component: _,
        decorators: [c],
        beforeEach: () => (
          (w.requests = []),
          () => {
            (w.release(), (w.requests = []));
          }
        ),
        parameters: {
          layout: `fullscreen`,
          portal: {
            authenticated: !0,
            routePath: `/request-for-quote-copy/:id/*`,
            initialEntries: [`/request-for-quote-copy/${S}`],
            destinationRoutes: [
              {
                path: `/request-for-quote/:id/organisation-and-contact`,
                element: (0, y.jsx)(T, {}),
              },
            ],
          },
        },
      })),
      (O = D.story({
        parameters: { docs: { story: { inline: !1 } } },
        beforeEach({ msw: e }) {
          let t = new Promise((e) => {
            w.release = e;
          });
          e.use(
            i.post(
              `/api/application/:id/copy`,
              async ({ request: e, params: n }) => (
                await E(e, n.id),
                await t,
                f.json({ referenceId: C })
              ),
            ),
          );
        },
        play: async ({ canvas: e }) => {
          (await b(await e.findByText(`Loading...`)).toBeVisible(),
            await x(() => b(w.requests).toHaveLength(1)),
            await b(w.requests[0]).toEqual({
              sourceReference: S,
              body: { applicationType: `QuoteRequest` },
              authorization: `Bearer mock-access-token`,
            }),
            await b(
              e.queryByRole(`heading`, { name: /Organisation and contact/u }),
            ).not.toBeInTheDocument(),
            w.release(),
            await b(
              await e.findByRole(`heading`, {
                name: `Organisation and contact for request ${C}`,
              }),
            ).toBeVisible(),
            await b(w.requests).toHaveLength(1));
        },
      })),
      (k = D.story({
        parameters: { docs: { story: { inline: !1 } } },
        beforeEach({ msw: e }) {
          e.use(
            i.post(
              `/api/application/:id/copy`,
              async ({ request: e, params: t }) => (
                await E(e, t.id),
                f.json({ title: `Not allowed` }, { status: 403 })
              ),
            ),
          );
        },
        play: async ({ canvas: e }) => {
          (await x(() => b(w.requests).toHaveLength(1)),
            await b(await e.findByText(`Loading...`)).toBeVisible(),
            await b(
              e.queryByRole(`heading`, { name: /Organisation and contact/u }),
            ).not.toBeInTheDocument(),
            await b(w.requests).toHaveLength(1));
        },
      })),
      (A = [
        `CopiesSourceThenOrganisationAndContact`,
        `CopyRejectionKeepsLoading`,
      ]),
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
    const gate = new Promise<void>(resolve => {
      state.release = resolve;
    });
    msw.use(http.post('/api/application/:id/copy', async ({
      request,
      params
    }) => {
      await observeCopyRequest(request, params['id']);
      await gate;
      return HttpResponse.json({
        referenceId: COPIED_REFERENCE
      });
    }));
  },
  play: async ({
    canvas
  }) => {
    await expect(await canvas.findByText('Loading...')).toBeVisible();
    await waitFor(() => expect(state.requests).toHaveLength(1));
    await expect(state.requests[0]).toEqual({
      sourceReference: SOURCE_REFERENCE,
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
      name: \`Organisation and contact for request \${COPIED_REFERENCE}\`
    })).toBeVisible();
    await expect(state.requests).toHaveLength(1);
  }
})`,
            ...O.input.parameters?.docs?.source,
          },
        },
      }),
      (k.input.parameters = {
        ...k.input.parameters,
        docs: {
          ...k.input.parameters?.docs,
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
    msw.use(http.post('/api/application/:id/copy', async ({
      request,
      params
    }) => {
      await observeCopyRequest(request, params['id']);
      return HttpResponse.json({
        title: 'Not allowed'
      }, {
        status: 403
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
            ...k.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
j();
export {
  O as CopiesSourceThenOrganisationAndContact,
  k as CopyRejectionKeepsLoading,
  A as __namedExportsOrder,
};
