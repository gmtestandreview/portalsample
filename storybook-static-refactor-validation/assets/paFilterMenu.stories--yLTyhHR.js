'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { a as t, n, r, s as i } from './iframe-CffCyD2k.js';
import { n as a, t as o } from './paFilterMenu-DuugNsQb.js';
var s, c, l, u, d, f, p, m;
function h() {
  return (h = e(() => {
    (n(),
      t(),
      a(),
      ({
        within: s,
        expect: c,
        userEvent: l,
        fn: u,
      } = __STORYBOOK_MODULE_TEST__),
      (d = r.meta({
        title: `Components/SearchFilter/TypeApproval/PaFilterMenu`,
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
          setInitialFilters: u(),
          setCurrentPage: u(),
        },
      })),
      (f = d.story({
        play: async ({ canvasElement: e }) => {
          let t = s(e);
          await c(t.getByRole(`button`, { name: /filters/i })).toBeVisible();
        },
      })),
      (p = d.story({
        play: async ({ canvasElement: e }) => {
          let t = s(e);
          (await l.setup().click(t.getByRole(`button`, { name: /filters/i })),
            await c(
              await t.findByText(`In progress - with NMI`),
            ).toBeVisible());
        },
      })),
      (m = [`Closed`, `Opened`]),
      (f.input.parameters = {
        ...f.input.parameters,
        docs: {
          ...f.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('button', {
      name: /filters/i
    })).toBeVisible();
  }
})`,
            ...f.input.parameters?.docs?.source,
          },
        },
      }),
      (p.input.parameters = {
        ...p.input.parameters,
        docs: {
          ...p.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const user = userEvent.setup();
    await user.click(canvas.getByRole('button', {
      name: /filters/i
    }));
    await expect(await canvas.findByText('In progress - with NMI')).toBeVisible();
  }
})`,
            ...p.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
h();
export { f as Closed, p as Opened, m as __namedExportsOrder };
