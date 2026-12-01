'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { a as t, n, r, s as i } from './iframe-CffCyD2k.js';
import { n as a, t as o } from './RhfSelectInput-b7fDsen_.js';
var s, c, l, u, d, f, p, m;
function h() {
  return (h = e(() => {
    (n(),
      a(),
      t(),
      ({ within: s, expect: c, userEvent: l } = __STORYBOOK_MODULE_TEST__),
      (u = r.meta({
        title: `Components/Inputs/RhfSelectInput`,
        component: o,
        decorators: [i],
        parameters: {
          layout: `padded`,
          portal: { rhf: { defaultValues: { category: `` } } },
        },
        args: {
          name: `category`,
          label: `Category`,
          addBlank: !0,
          defaultDisplayText: `Select`,
          options: [
            { displayText: `Certificate`, value: `Certificate` },
            { displayText: `Manuals`, value: `Manuals` },
          ],
        },
      })),
      (d = u.story({
        play: async ({ canvasElement: e }) => {
          let t = s(e),
            n = t.getByRole(`combobox`, { name: `Category` });
          (await c(t.getByRole(`combobox`, { name: `Category` })).toHaveValue(
            ``,
          ),
            await l.selectOptions(n, `Manuals`),
            await c(n).toHaveValue(`Manuals`));
        },
      })),
      (f = u.story({
        args: { disabled: !0 },
        play: async ({ canvasElement: e }) => {
          let t = s(e);
          await c(t.getByRole(`combobox`, { name: `Category` })).toBeDisabled();
        },
      })),
      (p = u.story({
        args: { isSummary: !0 },
        parameters: {
          portal: { rhf: { defaultValues: { category: `Certificate` } } },
        },
        play: async ({ canvasElement: e }) => {
          let t = s(e);
          (await c(t.getByText(`Certificate`)).toBeVisible(),
            await c(t.queryByRole(`combobox`)).not.toBeInTheDocument());
        },
      })),
      (m = [`Default`, `Disabled`, `Summary`]),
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
    const select = canvas.getByRole('combobox', {
      name: 'Category'
    });
    await expect(canvas.getByRole('combobox', {
      name: 'Category'
    })).toHaveValue('');
    await userEvent.selectOptions(select, 'Manuals');
    await expect(select).toHaveValue('Manuals');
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
    disabled: true
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('combobox', {
      name: 'Category'
    })).toBeDisabled();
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
  args: {
    isSummary: true
  },
  parameters: {
    portal: {
      rhf: {
        defaultValues: {
          category: 'Certificate'
        }
      }
    }
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('Certificate')).toBeVisible();
    await expect(canvas.queryByRole('combobox')).not.toBeInTheDocument();
  }
})`,
            ...p.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
h();
export { d as Default, f as Disabled, p as Summary, m as __namedExportsOrder };
