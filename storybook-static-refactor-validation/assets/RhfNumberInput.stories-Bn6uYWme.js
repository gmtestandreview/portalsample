'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { a as t, n, r, s as i } from './iframe-CffCyD2k.js';
import { n as a, t as o } from './RhfNumberInput-BoTBXjI3.js';
var s, c, l, u, d, f, p;
function m() {
  return (m = e(() => {
    (n(),
      a(),
      t(),
      ({ within: s, expect: c, userEvent: l } = __STORYBOOK_MODULE_TEST__),
      (u = r.meta({
        title: `Components/Inputs/RhfNumberInput`,
        component: o,
        decorators: [i],
        parameters: {
          layout: `padded`,
          portal: { rhf: { defaultValues: { carrierContactPhone: `` } } },
        },
        args: {
          label: `Carrier contact phone (optional)`,
          name: `carrierContactPhone`,
          format: `checkPhoneFormat`,
        },
      })),
      (d = u.story({
        play: async ({ canvasElement: e }) => {
          let t = s(e),
            n = l.setup(),
            r = t.getByLabelText(`Carrier contact phone (optional)`);
          (await n.type(r, `0291234567`),
            await c(
              t.getByLabelText(`Carrier contact phone (optional)`),
            ).toHaveValue(`02 9123 4567`));
        },
      })),
      (f = u.story({
        args: { isSummary: !0 },
        parameters: {
          portal: {
            rhf: { defaultValues: { carrierContactPhone: `0291234567` } },
          },
        },
        play: async ({ canvasElement: e }) => {
          let t = s(e);
          (await c(t.queryByRole(`textbox`)).not.toBeInTheDocument(),
            await c(
              t.getByText(`Carrier contact phone (optional)`),
            ).toBeInTheDocument());
        },
      })),
      (p = [`Phone`, `Summary`]),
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
    const input = canvas.getByLabelText('Carrier contact phone (optional)');
    await user.type(input, '0291234567');
    await expect(canvas.getByLabelText('Carrier contact phone (optional)')).toHaveValue('02 9123 4567');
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
    isSummary: true
  },
  parameters: {
    portal: {
      rhf: {
        defaultValues: {
          carrierContactPhone: '0291234567'
        }
      }
    }
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.queryByRole('textbox')).not.toBeInTheDocument();
    await expect(canvas.getByText('Carrier contact phone (optional)')).toBeInTheDocument();
  }
})`,
            ...f.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
m();
export { d as Phone, f as Summary, p as __namedExportsOrder };
