'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { n as t, r as n } from './iframe-CffCyD2k.js';
import { n as r, t as i } from './FormattedAbn-DRB-ziyJ.js';
var a, o, s, c, l;
function u() {
  return (u = e(() => {
    (t(),
      r(),
      ({ expect: a } = __STORYBOOK_MODULE_TEST__),
      (o = n.meta({ title: `Routes/Common/FormattedAbn`, component: i })),
      (s = o.story({
        args: { value: `12345678901` },
        play: async ({ canvas: e }) => {
          (await a(e.getByText(`ABN:`)).toBeVisible(),
            await a(e.getByText(`12 345 678 901`)).toBeVisible());
        },
      })),
      (c = o.story({
        args: { value: void 0 },
        play: async ({ canvas: e }) => {
          (await a(e.getByText(`ABN:`)).toBeVisible(),
            await a(e.queryByText(`undefined`)).toBeNull());
        },
      })),
      (l = [`SpacedAbn`, `MissingAbn`]),
      (s.input.parameters = {
        ...s.input.parameters,
        docs: {
          ...s.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: {
    value: '12345678901'
  },
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByText('ABN:')).toBeVisible();
    await expect(canvas.getByText('12 345 678 901')).toBeVisible();
  }
})`,
            ...s.input.parameters?.docs?.source,
          },
        },
      }),
      (c.input.parameters = {
        ...c.input.parameters,
        docs: {
          ...c.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: {
    value: undefined
  },
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByText('ABN:')).toBeVisible();
    await expect(canvas.queryByText('undefined')).toBeNull();
  }
})`,
            ...c.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
u();
export { c as MissingAbn, s as SpacedAbn, l as __namedExportsOrder };
