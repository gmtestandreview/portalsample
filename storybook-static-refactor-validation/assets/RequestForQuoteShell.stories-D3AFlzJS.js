'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import {
  _t as t,
  a as n,
  gt as r,
  n as i,
  r as a,
  s as o,
} from './iframe-CffCyD2k.js';
import { g as s } from './react-runtime-CRRwjgl8.js';
import { o as c, s as l } from './browser-X-SPwIES.js';
import { n as u, t as d } from './requestForQuote-Caoqw4Cf.js';
var f, p, m, h, g, _, v, y, b, x, S, C, w;
function T() {
  return (T = e(() => {
    (t(),
      l(),
      i(),
      u(),
      n(),
      (f = s()),
      ({ expect: p } = __STORYBOOK_MODULE_TEST__),
      (m = `RFQ-2024-000654`),
      (h = { observed: { statusRequestIds: [] } }),
      (g = () => {
        h.observed = { statusRequestIds: [] };
      }),
      (_ = (e) =>
        r.get(
          `/api/request-for-quote/:id/step-statuses`,
          ({ params: t }) => (h.observed.statusRequestIds.push(t.id), e(t.id)),
        )),
      (v = r.get(`/api/request-for-quote/:id/organisation-and-contact`, () =>
        c.json({ organisationName: `Storybook Organisation` }),
      )),
      (y = a.meta({
        title: `Routes/RequestForQuote/Shell`,
        component: d,
        decorators: [o],
        beforeEach: () => (g(), g),
        parameters: {
          layout: `fullscreen`,
          portal: {
            authenticated: !0,
            routePath: `/request-for-quote/:id/*`,
            initialEntries: [
              `/request-for-quote/${m}/organisation-and-contact`,
            ],
            destinationRoutes: [
              {
                path: `/not-found`,
                element: (0, f.jsx)(`h1`, {
                  children: `Not found destination`,
                }),
              },
            ],
          },
        },
      })),
      (b = y.story({
        parameters: { docs: { story: { inline: !1 } } },
        beforeEach({ msw: e }) {
          e.use(
            _(() =>
              c.json([{ status: `NotStarted` }, { status: `NotStarted` }]),
            ),
            v,
          );
        },
        play: async ({ canvas: e }) => {
          (await p(await e.findByText(`Ref ID: ${m}`)).toBeVisible(),
            await p(h.observed.statusRequestIds).toEqual([m]),
            await p(
              e.getByText(
                `Testing and calibration service - Request for quote`,
              ),
            ).toBeVisible());
        },
      })),
      (x = y.story({
        parameters: {
          docs: { story: { inline: !1 } },
          portal: {
            initialEntries: [
              `/request-for-quote/bad_id!/organisation-and-contact`,
            ],
          },
        },
        play: async ({ canvas: e }) => {
          (await p(
            await e.findByRole(`heading`, { name: `Not found destination` }),
          ).toBeVisible(),
            await p(h.observed.statusRequestIds).toHaveLength(0));
        },
      })),
      (S = y.story({
        parameters: { docs: { story: { inline: !1 } } },
        beforeEach({ msw: e }) {
          e.use(_(() => c.json({ title: `Server error` }, { status: 500 })));
        },
        play: async ({ canvas: e }) => {
          (await p(
            await e.findByRole(`heading`, { name: `Not found destination` }),
          ).toBeVisible(),
            await p(h.observed.statusRequestIds).toEqual([m]));
        },
      })),
      (C = y.story({
        beforeEach({ msw: e }) {
          e.use(
            _((e) =>
              e === m
                ? c.json([{ status: `NotStarted` }])
                : c.json({ title: `Not found` }, { status: 404 }),
            ),
          );
        },
        parameters: {
          docs: { story: { inline: !1 } },
          portal: {
            initialEntries: [
              `/request-for-quote/RFQ-UNKNOWN/organisation-and-contact`,
            ],
          },
        },
        play: async ({ canvas: e }) => {
          (await p(
            await e.findByRole(`heading`, { name: `Not found destination` }),
          ).toBeVisible(),
            await p(h.observed.statusRequestIds).toEqual([`RFQ-UNKNOWN`]));
        },
      })),
      (w = [
        `LoadsStatusesThenFirstStep`,
        `InvalidApplicationIdIsNotFound`,
        `StatusLoadFailureIsNotFound`,
        `UnknownApplicationIsNotFound`,
      ]),
      (b.input.parameters = {
        ...b.input.parameters,
        docs: {
          ...b.input.parameters?.docs,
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
    msw.use(stepStatusesHandler(() => HttpResponse.json([{
      status: 'NotStarted'
    }, {
      status: 'NotStarted'
    }])), organisationAndContactHandler);
  },
  play: async ({
    canvas
  }) => {
    await expect(await canvas.findByText(\`Ref ID: \${APPLICATION_ID}\`)).toBeVisible();
    await expect(state.observed.statusRequestIds).toEqual([APPLICATION_ID]);
    await expect(canvas.getByText('Testing and calibration service - Request for quote')).toBeVisible();
  }
})`,
            ...b.input.parameters?.docs?.source,
          },
        },
      }),
      (x.input.parameters = {
        ...x.input.parameters,
        docs: {
          ...x.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  parameters: {
    docs: {
      story: {
        inline: false
      }
    },
    portal: {
      initialEntries: ['/request-for-quote/bad_id!/organisation-and-contact']
    }
  },
  play: async ({
    canvas
  }) => {
    await expect(await canvas.findByRole('heading', {
      name: 'Not found destination'
    })).toBeVisible();
    await expect(state.observed.statusRequestIds).toHaveLength(0);
  }
})`,
            ...x.input.parameters?.docs?.source,
          },
        },
      }),
      (S.input.parameters = {
        ...S.input.parameters,
        docs: {
          ...S.input.parameters?.docs,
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
    msw.use(stepStatusesHandler(() => HttpResponse.json({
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
    await expect(state.observed.statusRequestIds).toEqual([APPLICATION_ID]);
  }
})`,
            ...S.input.parameters?.docs?.source,
          },
        },
      }),
      (C.input.parameters = {
        ...C.input.parameters,
        docs: {
          ...C.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  beforeEach({
    msw
  }) {
    msw.use(stepStatusesHandler(id => id === APPLICATION_ID ? HttpResponse.json([{
      status: 'NotStarted'
    }]) : HttpResponse.json({
      title: 'Not found'
    }, {
      status: 404
    })));
  },
  parameters: {
    docs: {
      story: {
        inline: false
      }
    },
    portal: {
      initialEntries: ['/request-for-quote/RFQ-UNKNOWN/organisation-and-contact']
    }
  },
  play: async ({
    canvas
  }) => {
    await expect(await canvas.findByRole('heading', {
      name: 'Not found destination'
    })).toBeVisible();
    await expect(state.observed.statusRequestIds).toEqual(['RFQ-UNKNOWN']);
  }
})`,
            ...C.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
T();
export {
  x as InvalidApplicationIdIsNotFound,
  b as LoadsStatusesThenFirstStep,
  S as StatusLoadFailureIsNotFound,
  C as UnknownApplicationIsNotFound,
  w as __namedExportsOrder,
};
