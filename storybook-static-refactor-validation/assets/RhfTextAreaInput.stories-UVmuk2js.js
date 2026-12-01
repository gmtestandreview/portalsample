'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { a as t, n, r, s as i } from './iframe-CffCyD2k.js';
import { n as a, t as o } from './RhfTextAreaInput-B2NzJEI7.js';
var s, c, l, u, d, f, p, m;
function h() {
  return (h = e(() => {
    (n(),
      a(),
      t(),
      ({ within: s, expect: c, userEvent: l } = __STORYBOOK_MODULE_TEST__),
      (u = r.meta({
        title: `Components/Inputs/RhfTextAreaInput`,
        component: o,
        decorators: [i],
        parameters: {
          layout: `padded`,
          portal: { rhf: { defaultValues: { packagingNotes: `Fragile` } } },
        },
        args: { label: `Packaging notes (optional)`, name: `packagingNotes` },
      })),
      (d = u.story({
        play: async ({ canvasElement: e }) => {
          let t = s(e),
            n = l.setup(),
            r = t.getByLabelText(`Packaging notes (optional)`);
          (await c(t.getByLabelText(`Packaging notes (optional)`)).toHaveValue(
            `Fragile`,
          ),
            await n.clear(r),
            await n.type(r, `Keep dry`),
            await c(r).toHaveValue(`Keep dry`));
        },
      })),
      (f = u.story({
        args: { maxCharacters: 300, rows: 4 },
        play: async ({ canvasElement: e }) => {
          let t = s(e);
          await c(t.getByText(`7 of 300 characters used`)).toBeInTheDocument();
        },
      })),
      (p = u.story({
        args: { isSummary: !0 },
        play: async ({ canvasElement: e }) => {
          let t = s(e);
          (await c(t.getByText(`Fragile`)).toBeInTheDocument(),
            await c(t.queryByRole(`textbox`)).not.toBeInTheDocument());
        },
      })),
      (m = [`Default`, `WithCharacterCounter`, `Summary`]),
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
    const user = userEvent.setup();
    const input = canvas.getByLabelText('Packaging notes (optional)');
    await expect(canvas.getByLabelText('Packaging notes (optional)')).toHaveValue('Fragile');
    await user.clear(input);
    await user.type(input, 'Keep dry');
    await expect(input).toHaveValue('Keep dry');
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
    maxCharacters: 300,
    rows: 4
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('7 of 300 characters used')).toBeInTheDocument();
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
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('Fragile')).toBeInTheDocument();
    await expect(canvas.queryByRole('textbox')).not.toBeInTheDocument();
  }
})`,
            ...p.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
h();
export {
  d as Default,
  p as Summary,
  f as WithCharacterCounter,
  m as __namedExportsOrder,
};
