'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { a as t, n, r, s as i } from './iframe-CffCyD2k.js';
import { n as a, t as o } from './paSearchFilter-Bt696i9Q.js';
var s, c, l, u, d, f;
function p() {
  return (p = e(() => {
    (n(),
      t(),
      a(),
      ({ within: s, expect: c, fn: l } = __STORYBOOK_MODULE_TEST__),
      (u = r.meta({
        title: `Components/SearchFilter/TypeApproval/PaSearchFilter`,
        component: o,
        decorators: [i],
        parameters: { layout: `padded`, portal: { authenticated: !0 } },
        args: {
          initialFilters: {
            filterStatusType: `allStatuses`,
            filterYearType: `allYears`,
            filterSortOrder: `descending`,
            filtersChanged: !1,
            filterCurrentPage: 1,
            filterActiveTab: `requests`,
            filterSearchText: ``,
          },
          setInitialFilters: l(),
          setCurrentPage: l(),
        },
      })),
      (d = u.story({
        play: async ({ canvasElement: e }) => {
          let t = s(e);
          await c(
            t.getByRole(`button`, { name: `Filters applied` }),
          ).toBeVisible();
        },
      })),
      (f = [`Default`]),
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
    await expect(canvas.getByRole('button', {
      name: 'Filters applied'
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
export { d as Default, f as __namedExportsOrder };
