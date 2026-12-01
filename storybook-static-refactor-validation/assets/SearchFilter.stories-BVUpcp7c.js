'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { a as t, n, r, s as i } from './iframe-CffCyD2k.js';
import { g as a, y as o } from './react-runtime-CRRwjgl8.js';
import { n as s, t as c } from './orIfEmpty-h7FM9MxE.js';
import { n as l, t as u } from './types-DELf2zEt.js';
import { n as d, t as f } from './SearchFilter-D9xDOKPu.js';
var p, m, h, g, _, v, y, b, x, S, C, w;
function T() {
  return (T = e(() => {
    (c(),
      n(),
      (p = o()),
      d(),
      l(),
      t(),
      (m = a()),
      ({ expect: h, userEvent: g, within: _ } = __STORYBOOK_MODULE_TEST__),
      (v = {
        filterYearType: ``,
        filterStatusType: ``,
        filterSortOrder: `descending`,
        filtersChanged: !1,
        filterCurrentPage: 1,
        filterActiveTab: u.Requests,
        filterSearchText: ``,
      }),
      (y = () => {
        let [e, t] = (0, p.useState)(v),
          [n, r] = (0, p.useState)(1);
        return (0, m.jsxs)(`div`, {
          className: `py-4`,
          style: { minWidth: 960 },
          children: [
            (0, m.jsx)(f, {
              initialFilters: e,
              setInitialFilters: t,
              setCurrentPage: r,
              placeholder: `Search by manufacturer, model, serial...`,
            }),
            (0, m.jsxs)(`p`, {
              className: `small mt-3 mb-0`,
              children: [
                `Current page: `,
                n,
                ` | Search text: `,
                s(e?.filterSearchText, `none`),
              ],
            }),
          ],
        });
      }),
      (b = () => {
        let [e, t] = (0, p.useState)({ ...v, filterSearchText: `Fluke` }),
          [n, r] = (0, p.useState)(1);
        return (0, m.jsxs)(`div`, {
          className: `py-4`,
          style: { minWidth: 960 },
          children: [
            (0, m.jsx)(f, {
              initialFilters: e,
              setInitialFilters: t,
              setCurrentPage: r,
              placeholder: `Search by manufacturer, model, serial...`,
            }),
            (0, m.jsxs)(`p`, {
              className: `small mt-3 mb-0`,
              children: [
                `Current page: `,
                n,
                ` | Search text: `,
                s(e?.filterSearchText, `none`),
              ],
            }),
          ],
        });
      }),
      (x = r.meta({
        title: `Components/SearchFilter`,
        component: f,
        decorators: [i],
        parameters: { layout: `centered` },
      })),
      (S = x.story({
        args: {
          initialFilters: v,
          setInitialFilters: () => void 0,
          setCurrentPage: () => void 0,
        },
        render: () => (0, m.jsx)(y, {}),
        play: async ({ canvasElement: e }) => {
          let t = _(e),
            n = g.setup(),
            r = t.getByRole(`textbox`);
          (await h(r).toBeVisible(),
            await n.clear(r),
            await n.type(r, `Keysight`),
            await h(r).toHaveValue(`Keysight`),
            await n.keyboard(`{Enter}`));
          let i = await t.findByText(/Keysight/i);
          await h(i).toBeVisible();
        },
      })),
      (C = x.story({
        args: {
          initialFilters: { ...v, filterSearchText: `Fluke` },
          setInitialFilters: () => void 0,
          setCurrentPage: () => void 0,
        },
        render: () => (0, m.jsx)(b, {}),
        play: async ({ canvasElement: e }) => {
          let t = _(e),
            n = t.getByRole(`textbox`);
          (await h(n).toHaveValue(`Fluke`),
            await h(t.getByText(/Fluke/i)).toBeVisible());
        },
      })),
      (w = [`DashboardFilters`, `WithSearchTerm`]),
      (S.input.parameters = {
        ...S.input.parameters,
        docs: {
          ...S.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: {
    initialFilters,
    setInitialFilters: () => undefined,
    setCurrentPage: () => undefined
  },
  render: () => <SearchFilterStory />,
  // SB-020: search input is accessible and submits correctly
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const user = userEvent.setup();
    // Search box renders with a text input
    const searchInput = canvas.getByRole('textbox');
    await expect(searchInput).toBeVisible();

    // Typing and submitting updates the displayed filter state
    await user.clear(searchInput);
    await user.type(searchInput, 'Keysight');
    await expect(searchInput).toHaveValue('Keysight');
    await user.keyboard('{Enter}');
    // The debug output below the component shows the current search text
    const searchLabel = await canvas.findByText(/Keysight/i);
    await expect(searchLabel).toBeVisible();
  }
})`,
            ...S.input.parameters?.docs?.source,
          },
        },
      }),
      (C.input.parameters = {
        ...C.input.parameters,
        docs: {
          ...C.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: {
    initialFilters: {
      ...initialFilters,
      filterSearchText: 'Fluke'
    },
    setInitialFilters: () => undefined,
    setCurrentPage: () => undefined
  },
  render: () => <SearchFilterWithSearchTermStory />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    // Pre-populated value appears in the search box
    const searchInput = canvas.getByRole('textbox');
    await expect(searchInput).toHaveValue('Fluke');
    // Status line reflects it
    await expect(canvas.getByText(/Fluke/i)).toBeVisible();
  }
})`,
            ...C.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
T();
export { S as DashboardFilters, C as WithSearchTerm, w as __namedExportsOrder };
