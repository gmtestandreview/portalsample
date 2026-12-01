'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { n as t, r as n } from './iframe-CffCyD2k.js';
import { g as r } from './react-runtime-CRRwjgl8.js';
import {
  n as i,
  o as a,
  r as o,
  t as s,
} from './AutoSuggestOption-CZpkYvbH.js';
var c, l, u, d, f, p;
function m() {
  return (m = e(() => {
    (t(),
      a(),
      i(),
      (c = r()),
      ({ expect: l } = __STORYBOOK_MODULE_TEST__),
      (u = n.meta({
        title: `Components/Inputs/AutoSuggest/AutoSuggestOption`,
        component: s,
        parameters: { layout: `centered` },
        decorators: [
          (e) =>
            (0, c.jsx)(o, {
              'aria-label': `Suggestions`,
              selectionMode: `single`,
              children: (0, c.jsx)(e, {}),
            }),
        ],
        args: {
          id: `opt-1`,
          displayText: `National Measurement Institute`,
          ariaLabel: `National Measurement Institute`,
          value: `nmi`,
        },
      })),
      (d = u.story({
        play: async ({ canvas: e }) => {
          await l(
            await e.findByRole(`option`, {
              name: `National Measurement Institute`,
            }),
          ).toBeVisible();
        },
      })),
      (f = u.story({
        args: { selected: `opt-1` },
        play: async ({ canvas: e }) => {
          let t = await e.findByRole(`option`, {
            name: `National Measurement Institute`,
          });
          await l(t).toHaveClass(`highlighted`);
        },
      })),
      (p = [`Default`, `Highlighted`]),
      (d.input.parameters = {
        ...d.input.parameters,
        docs: {
          ...d.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  play: async ({
    canvas
  }) => {
    await expect(await canvas.findByRole('option', {
      name: 'National Measurement Institute'
    })).toBeVisible();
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
    selected: 'opt-1'
  },
  play: async ({
    canvas
  }) => {
    const option = await canvas.findByRole('option', {
      name: 'National Measurement Institute'
    });
    await expect(option).toHaveClass('highlighted');
  }
})`,
            ...f.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
m();
export { d as Default, f as Highlighted, p as __namedExportsOrder };
