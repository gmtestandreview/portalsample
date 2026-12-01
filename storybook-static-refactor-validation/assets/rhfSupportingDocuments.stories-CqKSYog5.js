'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { a as t, n, r, s as i } from './iframe-CffCyD2k.js';
import { n as a, t as o } from './rhfSupportingDocuments-CIwErLQu.js';
var s, c, l, u, d, f;
function p() {
  return (p = e(() => {
    (n(),
      t(),
      a(),
      ({ within: s, expect: c, fn: l } = __STORYBOOK_MODULE_TEST__),
      (u = r.meta({
        title: `Routes/TypeApproval/SupportingDocuments`,
        component: o,
        decorators: [i],
        parameters: {
          layout: `fullscreen`,
          portal: {
            authenticated: !0,
            initialEntries: [`/ta/PA-1/supporting-documents`],
            rhf: {
              defaultValues: {
                supportingDocuments: { form: { documents: [] } },
              },
            },
          },
        },
        args: {
          name: `supportingDocuments.form.documents`,
          isSummary: !1,
          attachment: { onUploadFiles: l(() => Promise.resolve([])) },
          onUploadAttachment: l(() => Promise.resolve([])),
        },
      })),
      (d = u.story({
        play: async ({ canvasElement: e }) => {
          let t = s(e);
          await c(
            t.getByRole(`heading`, {
              name: `Upload one or more supporting documents`,
            }),
          ).toBeVisible();
        },
      })),
      (f = [`EditStep`]),
      (d.input.parameters = {
        ...d.input.parameters,
        docs: {
          ...d.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('heading', {
      name: 'Upload one or more supporting documents'
    })).toBeVisible();
  }
})`,
            ...d.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
p();
export { d as EditStep, f as __namedExportsOrder };
