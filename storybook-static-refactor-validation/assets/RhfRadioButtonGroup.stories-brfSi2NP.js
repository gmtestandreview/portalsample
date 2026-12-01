'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { a as t, n, r, s as i } from './iframe-CffCyD2k.js';
import { n as a, t as o } from './RhfRadioButtonGroup-JPRFkrB6.js';
var s, c, l, u, d, f, p, m;
function h() {
  return (h = e(() => {
    (n(),
      a(),
      t(),
      ({ within: s, expect: c, userEvent: l } = __STORYBOOK_MODULE_TEST__),
      (u = r.meta({
        title: `Components/Inputs/RhfRadioButtonGroup`,
        component: o,
        decorators: [i],
        parameters: {
          layout: `padded`,
          portal: { rhf: { defaultValues: { contactOption: `same` } } },
        },
        args: {
          legend: `Invoice contact`,
          name: `contactOption`,
          id: `invoice-contact-option`,
          options: [
            {
              id: `contact-same`,
              label: `Use the request contact`,
              value: `same`,
            },
            {
              id: `contact-different`,
              label: `Use a different contact`,
              value: `different`,
            },
          ],
        },
      })),
      (d = u.story({
        play: async ({ canvasElement: e }) => {
          let t = s(e),
            n = l.setup();
          (await c(t.getByLabelText(`Use the request contact`)).toBeChecked(),
            await n.click(t.getByLabelText(`Use a different contact`)),
            await c(t.getByLabelText(`Use a different contact`)).toBeChecked(),
            await c(
              t.getByLabelText(`Use the request contact`),
            ).not.toBeChecked());
        },
      })),
      (f = u.story({
        args: { disabled: !0 },
        play: async ({ canvasElement: e }) => {
          let t = s(e);
          (await c(t.getByLabelText(`Use the request contact`)).toBeDisabled(),
            await c(
              t.getByLabelText(`Use a different contact`),
            ).toBeDisabled());
        },
      })),
      (p = u.story({
        args: { inlineHelp: `Invoices are emailed to the chosen contact.` },
        play: async ({ canvasElement: e }) => {
          let t = s(e);
          (await c(
            t.getByText(`Invoices are emailed to the chosen contact.`),
          ).toHaveAttribute(`id`, `help-invoice-contact-option`),
            await c(t.getByTestId(`fs-invoice-contact-option`)).toHaveAttribute(
              `aria-describedby`,
              `help-invoice-contact-option`,
            ));
        },
      })),
      (m = [`Default`, `Disabled`, `WithInlineHelp`]),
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
    await expect(canvas.getByLabelText('Use the request contact')).toBeChecked();
    await user.click(canvas.getByLabelText('Use a different contact'));
    await expect(canvas.getByLabelText('Use a different contact')).toBeChecked();
    await expect(canvas.getByLabelText('Use the request contact')).not.toBeChecked();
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
    await expect(canvas.getByLabelText('Use the request contact')).toBeDisabled();
    await expect(canvas.getByLabelText('Use a different contact')).toBeDisabled();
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
    inlineHelp: 'Invoices are emailed to the chosen contact.'
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('Invoices are emailed to the chosen contact.')).toHaveAttribute('id', 'help-invoice-contact-option');
    await expect(canvas.getByTestId('fs-invoice-contact-option')).toHaveAttribute('aria-describedby', 'help-invoice-contact-option');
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
  f as Disabled,
  p as WithInlineHelp,
  m as __namedExportsOrder,
};
