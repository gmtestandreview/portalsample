'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { a as t, i as n, n as r, r as i, s as a } from './iframe-CffCyD2k.js';
import { n as o, t as s } from './filterMenu-DvhdOVTU.js';
var c, l, u, d, f, p, m, h, g;
function _() {
  return (_ = e(() => {
    (r(),
      t(),
      o(),
      ({
        within: c,
        expect: l,
        userEvent: u,
        fn: d,
      } = __STORYBOOK_MODULE_TEST__),
      (f = i.meta({
        title: `Components/SearchFilter/FilterMenu`,
        component: s,
        decorators: [a],
        parameters: { layout: `padded`, portal: { authenticated: !0 } },
        args: {
          initialFilters: n,
          setInitialFilters: d(),
          setCurrentPage: d(),
        },
      })),
      (p = f.story({
        play: async ({ canvasElement: e }) => {
          let t = c(e);
          await l(t.getByRole(`button`, { name: /filters/i })).toBeVisible();
        },
      })),
      (m = f.story({
        play: async ({ canvasElement: e }) => {
          let t = c(e);
          (await u.setup().click(t.getByRole(`button`, { name: /filters/i })),
            await l(await t.findByText(`Show results`)).toBeVisible(),
            await l(t.getByText(`Quote offer is available`)).toBeVisible());
        },
      })),
      (h = f.story({
        args: {
          initialFilters: {
            ...n,
            filterStatusType: `QuoteAvailable`,
            filtersChanged: !0,
          },
        },
        play: async ({ canvasElement: e }) => {
          let t = c(e);
          await l(t.getByText(`1`)).toBeVisible();
        },
      })),
      (g = [`Closed`, `Opened`, `WithAppliedFilters`]),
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
    await expect(canvas.getByRole('button', {
      name: /filters/i
    })).toBeVisible();
  }
})`,
            ...p.input.parameters?.docs?.source,
          },
        },
      }),
      (m.input.parameters = {
        ...m.input.parameters,
        docs: {
          ...m.input.parameters?.docs,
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

    // The radio groups render once the menu is open.
    await expect(await canvas.findByText('Show results')).toBeVisible();
    await expect(canvas.getByText('Quote offer is available')).toBeVisible();
  }
})`,
            ...m.input.parameters?.docs?.source,
          },
        },
      }),
      (h.input.parameters = {
        ...h.input.parameters,
        docs: {
          ...h.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: {
    initialFilters: {
      ...defaultUserProfile,
      filterStatusType: 'QuoteAvailable',
      filtersChanged: true
    }
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);

    // Applied-filter count badge surfaces a non-zero value.
    await expect(canvas.getByText('1')).toBeVisible();
  }
})`,
            ...h.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
_();
export {
  p as Closed,
  m as Opened,
  h as WithAppliedFilters,
  g as __namedExportsOrder,
};
