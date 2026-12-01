'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { a as t, n, r, s as i } from './iframe-CffCyD2k.js';
import { n as a, t as o } from './RhfCheckbox-CH98z0Bl.js';
var s, c, l, u, d, f, p, m, h;
function g() {
  return (g = e(() => {
    (n(),
      a(),
      t(),
      ({ within: s, expect: c, userEvent: l } = __STORYBOOK_MODULE_TEST__),
      (u = r.meta({
        title: `Components/Inputs/RhfCheckbox`,
        component: o,
        decorators: [i],
        parameters: {
          layout: `padded`,
          portal: { rhf: { defaultValues: { acceptanceOfQuote: !1 } } },
        },
        args: {
          label: `Yes, on behalf of my organisation, I accept the quotation`,
          name: `acceptanceOfQuote`,
        },
      })),
      (d = u.story({
        play: async ({ canvasElement: e }) => {
          let t = s(e),
            n = l.setup(),
            r = t.getByLabelText(
              `Yes, on behalf of my organisation, I accept the quotation`,
            );
          (await c(
            t.getByLabelText(
              `Yes, on behalf of my organisation, I accept the quotation`,
            ),
          ).not.toBeChecked(),
            await n.click(r),
            await c(r).toBeChecked());
        },
      })),
      (f = u.story({
        args: { inlineHelp: `You must accept to continue.` },
        play: async ({ canvasElement: e }) => {
          let t = s(e);
          (await c(t.getByText(`You must accept to continue.`)).toHaveAttribute(
            `id`,
            `help-acceptanceOfQuote`,
          ),
            await c(t.getByRole(`checkbox`)).toHaveAttribute(
              `aria-describedby`,
              `help-acceptanceOfQuote`,
            ));
        },
      })),
      (p = u.story({
        args: { disabled: !0 },
        play: async ({ canvasElement: e }) => {
          let t = s(e);
          await c(t.getByRole(`checkbox`)).toBeDisabled();
        },
      })),
      (m = u.story({
        args: { isSummary: !0 },
        play: async ({ canvasElement: e }) => {
          let t = s(e);
          (await c(t.getByText(`No`)).toBeInTheDocument(),
            await c(t.queryByRole(`checkbox`)).not.toBeInTheDocument());
        },
      })),
      (h = [`Default`, `WithInlineHelp`, `Disabled`, `Summary`]),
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
    const checkbox = canvas.getByLabelText('Yes, on behalf of my organisation, I accept the quotation');
    await expect(canvas.getByLabelText('Yes, on behalf of my organisation, I accept the quotation')).not.toBeChecked();
    await user.click(checkbox);
    await expect(checkbox).toBeChecked();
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
    inlineHelp: 'You must accept to continue.'
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('You must accept to continue.')).toHaveAttribute('id', 'help-acceptanceOfQuote');
    await expect(canvas.getByRole('checkbox')).toHaveAttribute('aria-describedby', 'help-acceptanceOfQuote');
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
    disabled: true
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('checkbox')).toBeDisabled();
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
  args: {
    isSummary: true
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('No')).toBeInTheDocument();
    await expect(canvas.queryByRole('checkbox')).not.toBeInTheDocument();
  }
})`,
            ...m.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
g();
export {
  d as Default,
  p as Disabled,
  m as Summary,
  f as WithInlineHelp,
  h as __namedExportsOrder,
};
