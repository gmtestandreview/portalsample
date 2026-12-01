'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { a as t, n, r, s as i } from './iframe-CffCyD2k.js';
import { n as a, t as o } from './RhfTextInput-CV6JRHVx.js';
var s, c, l, u, d, f, p, m, h;
function g() {
  return (g = e(() => {
    (n(),
      a(),
      t(),
      ({ within: s, expect: c, userEvent: l } = __STORYBOOK_MODULE_TEST__),
      (u = r.meta({
        title: `Components/Inputs/RhfTextInput`,
        component: o,
        decorators: [i],
        parameters: {
          layout: `padded`,
          portal: {
            rhf: { defaultValues: { organisationName: `Acme Pty Ltd` } },
          },
        },
        args: {
          label: `Organisation name for report`,
          name: `organisationName`,
        },
      })),
      (d = u.story({
        play: async ({ canvasElement: e }) => {
          let t = s(e),
            n = l.setup(),
            r = t.getByLabelText(`Organisation name for report`);
          (await c(
            t.getByLabelText(`Organisation name for report`),
          ).toHaveValue(`Acme Pty Ltd`),
            await n.clear(r),
            await n.type(r, `Beta Labs`),
            await c(r).toHaveValue(`Beta Labs`));
        },
      })),
      (f = u.story({
        args: { inlineHelp: `The name printed on the measurement report.` },
        play: async ({ canvasElement: e }) => {
          let t = s(e);
          (await c(
            t.getByText(`The name printed on the measurement report.`),
          ).toHaveAttribute(`id`, `help-organisationName`),
            await c(
              t.getByLabelText(`Organisation name for report`),
            ).toHaveAttribute(`aria-describedby`, `help-organisationName`));
        },
      })),
      (p = u.story({
        args: { disabled: !0 },
        play: async ({ canvasElement: e }) => {
          let t = s(e);
          await c(
            t.getByLabelText(`Organisation name for report`),
          ).toBeDisabled();
        },
      })),
      (m = u.story({
        args: { isSummary: !0 },
        play: async ({ canvasElement: e }) => {
          let t = s(e);
          (await c(t.getByText(`Acme Pty Ltd`)).toBeInTheDocument(),
            await c(t.queryByRole(`textbox`)).not.toBeInTheDocument());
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
    const input = canvas.getByLabelText('Organisation name for report');
    await expect(canvas.getByLabelText('Organisation name for report')).toHaveValue('Acme Pty Ltd');
    await user.clear(input);
    await user.type(input, 'Beta Labs');
    await expect(input).toHaveValue('Beta Labs');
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
    inlineHelp: 'The name printed on the measurement report.'
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('The name printed on the measurement report.')).toHaveAttribute('id', 'help-organisationName');
    await expect(canvas.getByLabelText('Organisation name for report')).toHaveAttribute('aria-describedby', 'help-organisationName');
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
    await expect(canvas.getByLabelText('Organisation name for report')).toBeDisabled();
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
    await expect(canvas.getByText('Acme Pty Ltd')).toBeInTheDocument();
    await expect(canvas.queryByRole('textbox')).not.toBeInTheDocument();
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
