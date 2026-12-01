'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { n as t, r as n } from './iframe-CffCyD2k.js';
import { n as r, t as i } from './SteppedNavigation-D5kkUJLX.js';
var a, o, s, c, l, u;
function d() {
  return (d = e(() => {
    (t(),
      r(),
      ({ within: a, expect: o } = __STORYBOOK_MODULE_TEST__),
      (s = [
        {
          title: `Organisation and contact`,
          path: `/request-for-quote/123/organisation-and-contact`,
          completed: !0,
        },
        {
          title: `Instrument and request`,
          path: `/request-for-quote/123/instrument-and-request`,
          completed: !0,
        },
        {
          title: `Review and submit`,
          path: `/request-for-quote/123/summary`,
          completed: !1,
        },
      ]),
      (c = n.meta({
        title: `Components/SteppedNavigation`,
        component: i,
        parameters: { layout: `padded` },
      })),
      (l = c.story({
        args: { id: `rfq-stepper`, activeStep: 2, interactive: !0, steps: s },
        play: async ({ canvasElement: e }) => {
          let t = a(e);
          (await o(
            t.getByRole(`list`, { name: `Form progress` }),
          ).toBeVisible(),
            await o(
              t.getByRole(`link`, { name: /Organisation and contact/ }),
            ).toBeVisible());
        },
      })),
      (u = [`CurrentStep`]),
      (l.input.parameters = {
        ...l.input.parameters,
        docs: {
          ...l.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: {
    id: 'rfq-stepper',
    activeStep: 2,
    interactive: true,
    steps
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('list', {
      name: 'Form progress'
    })).toBeVisible();
    // The completion state each step announces is part of that contract.
    await expect(canvas.getByRole('link', {
      name: /Organisation and contact/
    })).toBeVisible();
  }
})`,
            ...l.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
d();
export { l as CurrentStep, u as __namedExportsOrder };
