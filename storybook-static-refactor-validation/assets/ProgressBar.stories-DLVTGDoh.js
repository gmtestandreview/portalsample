'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { n as t, r as n } from './iframe-CffCyD2k.js';
import { n as r, t as i } from './ProgressBar-WHeSpp5T.js';
var a, o, s, c, l, u, d, f;
function p() {
  return (p = e(() => {
    (t(),
      r(),
      ({ within: a, expect: o } = __STORYBOOK_MODULE_TEST__),
      (s = n.meta({
        title: `Components/Progress/ProgressBar`,
        component: i,
        parameters: { layout: `padded` },
        args: { percent: 42, status: `Uploading` },
      })),
      (c = s.story({
        play: async ({ canvasElement: e }) => {
          let t = a(e),
            n = t.getByRole(`progressbar`, { name: `Uploading` });
          (await o(n).toBeVisible(),
            await o(n).toHaveProperty(`value`, 42),
            await o(n).toHaveProperty(`max`, 100),
            await o(n).toHaveAttribute(`aria-valuetext`, `42%`),
            await o(t.getByText(`Uploading`)).toBeVisible(),
            await o(t.getByText(/42%/)).toBeVisible());
        },
      })),
      (l = s.story({
        args: { percent: 0, status: `Preparing upload` },
        play: async ({ canvasElement: e }) => {
          let t = a(e);
          await o(t.getByText(/0%/)).toBeVisible();
        },
      })),
      (u = s.story({
        args: { percent: 100, status: `Upload complete` },
        play: async ({ canvasElement: e }) => {
          let t = a(e);
          await o(t.getByText(/100%/)).toBeVisible();
        },
      })),
      (d = s.story({ args: { percent: 120, status: `` } })),
      (f = [
        `InProgress`,
        `JustStarted`,
        `Complete`,
        `NormalizesProgressInput`,
      ]),
      (c.input.parameters = {
        ...c.input.parameters,
        docs: {
          ...c.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    // Native <progress> exposes its numeric value; aria-valuetext provides its spoken form.
    const bar = canvas.getByRole('progressbar', {
      name: 'Uploading'
    });
    await expect(bar).toBeVisible();
    await expect(bar).toHaveProperty('value', 42);
    await expect(bar).toHaveProperty('max', 100);
    await expect(bar).toHaveAttribute('aria-valuetext', '42%');
    await expect(canvas.getByText('Uploading')).toBeVisible();
    await expect(canvas.getByText(/42%/)).toBeVisible();
  }
})`,
            ...c.input.parameters?.docs?.source,
          },
        },
      }),
      (l.input.parameters = {
        ...l.input.parameters,
        docs: {
          ...l.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: {
    percent: 0,
    status: 'Preparing upload'
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText(/0%/)).toBeVisible();
  }
})`,
            ...l.input.parameters?.docs?.source,
          },
        },
      }),
      (u.input.parameters = {
        ...u.input.parameters,
        docs: {
          ...u.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: {
    percent: 100,
    status: 'Upload complete'
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText(/100%/)).toBeVisible();
  }
})`,
            ...u.input.parameters?.docs?.source,
          },
        },
      }),
      (d.input.parameters = {
        ...d.input.parameters,
        docs: {
          ...d.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: {
    percent: 120,
    status: ''
  }
})`,
            ...d.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
p();
export {
  u as Complete,
  c as InProgress,
  l as JustStarted,
  d as NormalizesProgressInput,
  f as __namedExportsOrder,
};
