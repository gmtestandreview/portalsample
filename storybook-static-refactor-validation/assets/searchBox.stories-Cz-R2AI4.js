'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { n as t, r as n } from './iframe-CffCyD2k.js';
import { n as r, t as i } from './searchBox-NnMLQXtU.js';
var a, o, s, c, l, u, d, f, p;
function m() {
  return (m = e(() => {
    (t(),
      r(),
      ({
        within: a,
        expect: o,
        userEvent: s,
        fn: c,
      } = __STORYBOOK_MODULE_TEST__),
      (l = n.meta({
        title: `Components/SearchFilter/SearchBox`,
        component: i,
        parameters: { layout: `padded` },
        args: {
          onSearchSubmit: c(),
          placeholder: `Search manufacturer, model, serial`,
        },
      })),
      (u = l.story({
        play: async ({ canvasElement: e }) => {
          let t = a(e);
          (await o(t.getByRole(`textbox`)).toBeVisible(),
            await o(t.queryByTestId(`clear-search-button`)).toBeNull());
        },
      })),
      (d = l.story({
        play: async ({ canvasElement: e, args: t }) => {
          let n = a(e),
            r = s.setup(),
            i = n.getByRole(`textbox`);
          (await r.type(i, `Keysight`),
            await o(n.getByTestId(`clear-search-button`)).toBeVisible(),
            await r.keyboard(`{Enter}`),
            await o(t.onSearchSubmit).toHaveBeenCalledWith(`Keysight`));
        },
      })),
      (f = l.story({
        args: { initialSearchValue: `Fluke` },
        play: async ({ canvasElement: e }) => {
          let t = a(e);
          (await o(t.getByRole(`textbox`)).toHaveValue(`Fluke`),
            await o(t.getByTestId(`clear-search-button`)).toBeVisible());
        },
      })),
      (p = [`Empty`, `TypeAndSubmit`, `Prefilled`]),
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
    await expect(canvas.getByRole('textbox')).toBeVisible();
    // No clear button until there is a value.
    await expect(canvas.queryByTestId('clear-search-button')).toBeNull();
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
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    const user = userEvent.setup();
    const input = canvas.getByRole('textbox');
    await user.type(input, 'Keysight');

    // Clear button appears once a value is present.
    await expect(canvas.getByTestId('clear-search-button')).toBeVisible();
    await user.keyboard('{Enter}');
    await expect(args.onSearchSubmit).toHaveBeenCalledWith('Keysight');
  }
})`,
            ...d.input.parameters?.docs?.source,
          },
        },
      }),
      (f.input.parameters = {
        ...f.input.parameters,
        docs: {
          ...f.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: {
    initialSearchValue: 'Fluke'
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('textbox')).toHaveValue('Fluke');
    await expect(canvas.getByTestId('clear-search-button')).toBeVisible();
  }
})`,
            ...f.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
m();
export {
  u as Empty,
  f as Prefilled,
  d as TypeAndSubmit,
  p as __namedExportsOrder,
};
