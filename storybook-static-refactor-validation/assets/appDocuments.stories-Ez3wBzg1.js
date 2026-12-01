'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { a as t, n, r, s as i } from './iframe-CffCyD2k.js';
import { n as a, t as o } from './appDocuments-D3hNPUxl.js';
var s, c, l, u, d;
function f() {
  return (f = e(() => {
    (n(),
      t(),
      a(),
      ({ within: s, expect: c } = __STORYBOOK_MODULE_TEST__),
      (l = r.meta({
        title: `Routes/TypeApproval/Manage/ApplicationDocuments`,
        component: o,
        decorators: [i],
        parameters: {
          layout: `fullscreen`,
          portal: {
            authenticated: !0,
            initialEntries: [`/ta/PA-1/manage?tab=documents`],
          },
        },
      })),
      (u = l.story({
        play: async ({ canvasElement: e }) => {
          let t = s(e);
          await c(
            t.getByRole(`heading`, { name: `Documents` }),
          ).toBeInTheDocument();
        },
      })),
      (d = [`DocumentsTab`]),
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
    await expect(canvas.getByRole('heading', {
      name: 'Documents'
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
export { u as DocumentsTab, d as __namedExportsOrder };
