'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import {
  L as t,
  P as n,
  a as r,
  n as i,
  r as a,
  s as o,
} from './iframe-CffCyD2k.js';
import { n as s, t as c } from './types-DELf2zEt.js';
import { n as l, t as u } from './paRequestItem-DQCDT72y.js';
var d, f, p, m, h, g, _, v, y;
function b() {
  return (b = e(() => {
    (i(),
      t(),
      s(),
      r(),
      l(),
      ({ within: d, expect: f, fn: p } = __STORYBOOK_MODULE_TEST__),
      (m = {
        referenceId: `PA-2024-0001`,
        portalReferenceId: `P-0001`,
        title: `Non-automatic weighing instrument`,
        status: n.PaDraft,
        statusDetail: `Draft`,
        summary: `Pattern approval for a benchtop precision balance.`,
        appliedFor: `Class II`,
        assessedAs: ``,
        lastUpdated: `2024-03-28T09:00:00Z`,
        unreadMessageCount: 0,
      }),
      (h = {
        ...m,
        referenceId: `PA-2024-0002`,
        portalReferenceId: `P-0002`,
        title: `Fuel dispenser flow meter`,
        status: n.PaSubmitted,
        statusDetail: `Submitted`,
        unreadMessageCount: 3,
      }),
      (g = a.meta({
        title: `Components/RequestList/PaRequestItem`,
        component: u,
        decorators: [o],
        parameters: {
          layout: `padded`,
          portal: { authenticated: !0, initialEntries: [`/dashboard-ta`] },
        },
        args: { request: m, tab: c.Drafts, setDeleteSuccess: p() },
      })),
      (_ = g.story({
        play: async ({ canvasElement: e }) => {
          let t = d(e);
          (await f(
            t.getByRole(`heading`, {
              name: /non-automatic weighing instrument/i,
            }),
          ).toBeVisible(),
            await f((await t.findAllByText(`Draft`))[0]).toBeVisible());
        },
      })),
      (v = g.story({
        args: { request: h, tab: c.Requests },
        play: async ({ canvasElement: e }) => {
          let t = d(e);
          (await f(
            t.getByRole(`heading`, { name: /fuel dispenser flow meter/i }),
          ).toBeVisible(),
            await f((await t.findAllByText(`Submitted`))[0]).toBeVisible());
        },
      })),
      (y = [`DraftApplication`, `SubmittedApplication`]),
      (_.input.parameters = {
        ..._.input.parameters,
        docs: {
          ..._.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('heading', {
      name: /non-automatic weighing instrument/i
    })).toBeVisible();
    // Draft status appears in the pill (and status detail) after mount.
    await expect((await canvas.findAllByText('Draft'))[0]).toBeVisible();
  }
})`,
            ..._.input.parameters?.docs?.source,
          },
        },
      }),
      (v.input.parameters = {
        ...v.input.parameters,
        docs: {
          ...v.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: {
    request: submittedRequest,
    tab: DashboardTab.Requests
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('heading', {
      name: /fuel dispenser flow meter/i
    })).toBeVisible();
    await expect((await canvas.findAllByText('Submitted'))[0]).toBeVisible();
  }
})`,
            ...v.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
b();
export {
  _ as DraftApplication,
  v as SubmittedApplication,
  y as __namedExportsOrder,
};
