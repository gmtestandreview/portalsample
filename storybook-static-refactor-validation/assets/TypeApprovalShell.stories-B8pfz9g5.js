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
import { n as u, t as d } from './ta-D7U8B3da.js';
var f, p, m, h, g, _, v, y, b, x, S, C;
function w() {
  return (w = e(() => {
    (t(),
      l(),
      i(),
      u(),
      n(),
      (f = s()),
      ({ expect: p } = __STORYBOOK_MODULE_TEST__),
      (m = `TA-2024-000321`),
      (h = { observed: { statusRequestIds: [] } }),
      (g = () => {
        h.observed = { statusRequestIds: [] };
      }),
      (_ = (e) =>
        r.get(
          `/api/request-for-pattern-approval/:id/step-statuses`,
          ({ params: t }) => (h.observed.statusRequestIds.push(t.id), e(t.id)),
        )),
      (v = r.get(
        `/api/request-for-pattern-approval/:id/organisation-and-contact`,
        () => c.json({ name: `Storybook Organisation` }),
      )),
      (y = a.meta({
        title: `Routes/TypeApproval/Shell`,
        component: d,
        decorators: [o],
        beforeEach: () => (g(), g),
        parameters: {
          layout: `fullscreen`,
          portal: {
            authenticated: !0,
            routePath: `/ta/:id/*`,
            initialEntries: [`/ta/${m}/organisation-details`],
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
              c.json([
                { status: `NotStarted` },
                { status: `NotStarted` },
                { status: `NotStarted` },
                { status: `NotStarted` },
              ]),
            ),
            v,
          );
        },
        play: async ({ canvas: e }) => {
          (await p(await e.findByText(`Ref ID: ${m}`)).toBeVisible(),
            await p(h.observed.statusRequestIds).toEqual([m]),
            await p(
              e.getByText(`Pattern/type approval - Application`),
            ).toBeVisible());
        },
      })),
      (x = y.story({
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
      (S = y.story({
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
          portal: { initialEntries: [`/ta/TA-UNKNOWN/organisation-details`] },
        },
        play: async ({ canvas: e }) => {
          (await p(
            await e.findByRole(`heading`, { name: `Not found destination` }),
          ).toBeVisible(),
            await p(h.observed.statusRequestIds).toEqual([`TA-UNKNOWN`]));
        },
      })),
      (C = [
        `LoadsStatusesThenFirstStep`,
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
    }, {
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
    await expect(canvas.getByText('Pattern/type approval - Application')).toBeVisible();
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
      initialEntries: ['/ta/TA-UNKNOWN/organisation-details']
    }
  },
  play: async ({
    canvas
  }) => {
    await expect(await canvas.findByRole('heading', {
      name: 'Not found destination'
    })).toBeVisible();
    await expect(state.observed.statusRequestIds).toEqual(['TA-UNKNOWN']);
  }
})`,
            ...S.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
w();
export {
  b as LoadsStatusesThenFirstStep,
  x as StatusLoadFailureIsNotFound,
  S as UnknownApplicationIsNotFound,
  C as __namedExportsOrder,
};
