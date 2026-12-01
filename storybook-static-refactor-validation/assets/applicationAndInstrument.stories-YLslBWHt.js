'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { a as t, n, r, s as i } from './iframe-CffCyD2k.js';
import { n as a, t as o } from './applicationAndInstrument-CAzMEOZm.js';
var s, c, l, u, d;
function f() {
  return (f = e(() => {
    (n(),
      t(),
      a(),
      ({ within: s, expect: c } = __STORYBOOK_MODULE_TEST__),
      (l = r.meta({
        title: `Routes/TypeApproval/ApplicationAndInstrument`,
        component: o,
        decorators: [i],
        parameters: {
          layout: `fullscreen`,
          portal: {
            authenticated: !0,
            initialEntries: [`/ta/PA-1/application-details`],
            rhf: {
              defaultValues: {
                patternApprovalType: `new`,
                applicationAndInstrument: {},
              },
            },
          },
        },
        args: { name: `applicationAndInstrument`, isSummary: !1 },
      })),
      (u = l.story({
        play: async ({ canvasElement: e }) => {
          let t = s(e);
          await c(
            await t.findByRole(`heading`, { name: `Instrument details` }),
          ).toBeInTheDocument();
        },
      })),
      (d = [`EditStep`]),
      (u.input.parameters = {
        ...u.input.parameters,
        docs: {
          ...u.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(await canvas.findByRole('heading', {
      name: 'Instrument details'
    })).toBeInTheDocument();
  }
})`,
            ...u.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
f();
export { u as EditStep, d as __namedExportsOrder };
