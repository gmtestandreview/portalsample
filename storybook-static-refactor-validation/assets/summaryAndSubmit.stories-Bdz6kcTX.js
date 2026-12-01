'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { a as t, n, r, s as i } from './iframe-CffCyD2k.js';
import { n as a, t as o } from './summaryAndSubmit-CIQo2TcQ.js';
var s, c, l, u, d, f;
function p() {
  return (p = e(() => {
    (n(),
      t(),
      a(),
      ({ within: s, expect: c } = __STORYBOOK_MODULE_TEST__),
      (l = r.meta({
        title: `Routes/TypeApproval/SummaryAndSubmit`,
        component: o,
        decorators: [i],
        parameters: {
          layout: `fullscreen`,
          portal: {
            authenticated: !0,
            initialEntries: [`/ta/PA-1/summary`],
            rhf: {
              defaultValues: {
                organisationAndContact: {},
                applicationAndInstrument: {},
                supportingDocuments: { form: { documents: [] } },
                acceptNMIP106: !1,
                acceptTermsAndConditions: !1,
                acceptDeclaration: !1,
              },
            },
          },
        },
        args: { name: `summaryAndSubmit`, isSubmitted: !1 },
      })),
      (u = l.story({
        play: async ({ canvasElement: e }) => {
          let t = s(e);
          (await c(t.getByText(`Organisation details`)).toBeVisible(),
            await c(t.getByText(`Terms and conditions`)).toBeVisible(),
            await c(
              t.getByText(/before you submit your request/i),
            ).toBeVisible());
        },
      })),
      (d = l.story({
        args: { isSubmitted: !0 },
        play: async ({ canvasElement: e }) => {
          let t = s(e);
          (await c(t.getByTestId(`back-button`)).toBeVisible(),
            await c(
              t.queryByText(/before you submit your request/i),
            ).toBeNull());
        },
      })),
      (f = [`Editable`, `Submitted`]),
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
    await expect(canvas.getByText('Organisation details')).toBeVisible();
    await expect(canvas.getByText('Terms and conditions')).toBeVisible();
    await expect(canvas.getByText(/before you submit your request/i)).toBeVisible();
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
    isSubmitted: true
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId('back-button')).toBeVisible();
    await expect(canvas.queryByText(/before you submit your request/i)).toBeNull();
  }
})`,
            ...d.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
p();
export { u as Editable, d as Submitted, f as __namedExportsOrder };
