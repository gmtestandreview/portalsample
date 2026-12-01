'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { a as t, n, r, s as i } from './iframe-CffCyD2k.js';
import { n as a, t as o } from './instrumentInfoPanel-C3hNmG5a.js';
var s, c, l, u, d, f;
function p() {
  return (p = e(() => {
    (n(),
      t(),
      a(),
      ({ within: s, expect: c } = __STORYBOOK_MODULE_TEST__),
      (l = r.meta({
        title: `Routes/TypeApproval/InstrumentInfoPanel`,
        component: o,
        decorators: [i],
        parameters: { layout: `padded`, portal: { authenticated: !0 } },
        args: { name: `instrument`, isNewCustomer: !0 },
      })),
      (u = l.story({
        args: { selectedInstrumentCategoryId: `category-area-measurement` },
        play: async ({ canvasElement: e }) => {
          let t = s(e);
          (await c(
            t.getByText(`References for this instrument type`),
          ).toBeVisible(),
            await c(
              t.getByText(`Technical specification documents`),
            ).toBeVisible(),
            await c(
              t.getByRole(`link`, {
                name: /download credit check application form/i,
              }),
            ).toBeVisible());
        },
      })),
      (d = l.story({
        play: async ({ canvasElement: e }) => {
          let t = s(e);
          await c(
            t.getByText(/no references for this instrument type/i),
          ).toBeInTheDocument();
        },
      })),
      (f = [`WithReferences`, `NoSelection`]),
      (u.input.parameters = {
        ...u.input.parameters,
        docs: {
          ...u.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: {
    selectedInstrumentCategoryId: 'category-area-measurement'
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('References for this instrument type')).toBeVisible();
    await expect(canvas.getByText('Technical specification documents')).toBeVisible();
    // New customers also see the credit-check form link.
    await expect(canvas.getByRole('link', {
      name: /download credit check application form/i
    })).toBeVisible();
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
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText(/no references for this instrument type/i)).toBeInTheDocument();
  }
})`,
            ...d.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
p();
export { d as NoSelection, u as WithReferences, f as __namedExportsOrder };
