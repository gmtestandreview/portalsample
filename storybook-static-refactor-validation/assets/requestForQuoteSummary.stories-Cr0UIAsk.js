'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { a as t, n, r, s as i } from './iframe-CffCyD2k.js';
import { n as a, t as o } from './requestForQuoteSummary-DFh5xwpI.js';
var s, c, l, u, d, f;
function p() {
  return (p = e(() => {
    (n(),
      t(),
      a(),
      ({ expect: s } = __STORYBOOK_MODULE_TEST__),
      (c = async (e) => {
        await s(await e.findByText(`Request details`)).toBeInTheDocument();
      }),
      (l = r.meta({
        title: `Routes/RequestForQuote/RequestForQuoteSummary`,
        component: o,
        decorators: [i],
        parameters: {
          layout: `fullscreen`,
          portal: {
            initialEntries: [`/request-for-quote/QR-1/view-summary`],
            rhf: {
              defaultValues: {
                organisationAndContact: {},
                instrumentAndRequest: {},
              },
            },
          },
        },
        args: { isSubmitted: !1 },
      })),
      (u = l.story({
        play: async ({ canvas: e }) => {
          (await s(e.getByText(`Organisation and Contact`)).toBeVisible(),
            await s(e.getByText(`Instrument and Request`)).toBeVisible(),
            await c(e),
            await s(
              e.getByText(/before you submit your request/i),
            ).toBeVisible());
        },
      })),
      (d = l.story({
        args: { isSubmitted: !0 },
        play: async ({ canvas: e }) => {
          (await c(e),
            await s(e.getByTestId(`back-button`)).toBeVisible(),
            await s(
              e.queryByText(/before you submit your request/i),
            ).toBeNull());
        },
      })),
      (f = [`Editable`, `Submitted`]),
      (u.input.parameters = {
        ...u.input.parameters,
        docs: {
          ...u.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByText('Organisation and Contact')).toBeVisible();
    await expect(canvas.getByText('Instrument and Request')).toBeVisible();
    await expectInstrumentSectionReady(canvas);

    // Review guidance is shown while still editable.
    await expect(canvas.getByText(/before you submit your request/i)).toBeVisible();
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
  args: {
    isSubmitted: true
  },
  play: async ({
    canvas
  }) => {
    await expectInstrumentSectionReady(canvas);

    // Submitted view replaces guidance/edit with a back-to-dashboard link.
    await expect(canvas.getByTestId('back-button')).toBeVisible();
    await expect(canvas.queryByText(/before you submit your request/i)).toBeNull();
  }
})`,
            ...d.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
p();
export { u as Editable, d as Submitted, f as __namedExportsOrder };
