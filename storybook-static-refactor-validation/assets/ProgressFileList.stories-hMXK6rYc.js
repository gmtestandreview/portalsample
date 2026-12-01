'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { n as t, r as n } from './iframe-CffCyD2k.js';
import { a as r, n as i, r as a, t as o } from './ProgressFileList-C9Ds_dAb.js';
var s, c, l, u, d, f, p, m, h, g;
function _() {
  return (_ = e(() => {
    (t(),
      r(),
      i(),
      ({
        within: s,
        expect: c,
        userEvent: l,
        fn: u,
      } = __STORYBOOK_MODULE_TEST__),
      (d = [
        {
          fileName: `calibration-certificate.pdf`,
          status: a.Uploading,
          bytesUploaded: 524288,
          totalBytes: 1048576,
        },
        {
          fileName: `instrument-photo.jpg`,
          status: a.Pending,
          bytesUploaded: 0,
          totalBytes: 2097152,
        },
        {
          fileName: `declaration.docx`,
          status: a.Completed,
          bytesUploaded: 32e3,
          totalBytes: 32e3,
        },
      ]),
      (f = n.meta({
        title: `Components/Progress/ProgressFileList`,
        component: o,
        parameters: { layout: `padded` },
        args: { files: d, onCancelFile: u() },
      })),
      (p = f.story({
        play: async ({ canvasElement: e }) => {
          let t = s(e);
          (await c(t.getByText(`calibration-certificate.pdf`)).toBeVisible(),
            await c(t.getByText(`instrument-photo.jpg`)).toBeVisible(),
            await c(
              t.getByRole(`button`, {
                name: /cancel uploading calibration-certificate\.pdf/i,
              }),
            ).toBeVisible());
          let n = t.getByRole(`progressbar`, {
            name: `Uploading calibration-certificate.pdf`,
          });
          await c(n).toHaveAttribute(`value`, `50`);
        },
      })),
      (m = f.story({
        play: async ({ canvasElement: e, args: t }) => {
          let n = s(e),
            r = l.setup(),
            i = n.getByRole(`button`, {
              name: /cancel uploading calibration-certificate\.pdf/i,
            });
          (await r.click(i),
            await c(t.onCancelFile).toHaveBeenCalledWith(
              `calibration-certificate.pdf`,
            ),
            await c(n.getByText(/cancelling/i)).toBeVisible());
        },
      })),
      (h = f.story({
        args: { files: [] },
        play: async ({ canvasElement: e }) => {
          let t = s(e);
          await c(
            t.queryByRole(`button`, { name: /cancel uploading/i }),
          ).toBeNull();
        },
      })),
      (g = [`Uploading`, `CancelInvokesCallback`, `Empty`]),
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
    await expect(canvas.getByText('calibration-certificate.pdf')).toBeVisible();
    await expect(canvas.getByText('instrument-photo.jpg')).toBeVisible();
    // A cancellable (Uploading) file exposes a cancel button.
    await expect(canvas.getByRole('button', {
      name: /cancel uploading calibration-certificate\\.pdf/i
    })).toBeVisible();

    // Each row's progressbar has to name the file it belongs to and carry its value.
    // The native progress element carries its value in the value attribute.
    const bar = canvas.getByRole('progressbar', {
      name: 'Uploading calibration-certificate.pdf'
    });
    await expect(bar).toHaveAttribute('value', '50');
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
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    const user = userEvent.setup();
    const cancel = canvas.getByRole('button', {
      name: /cancel uploading calibration-certificate\\.pdf/i
    });
    await user.click(cancel);
    await expect(args.onCancelFile).toHaveBeenCalledWith('calibration-certificate.pdf');
    // Row switches to the "Cancelling..." state once clicked.
    await expect(canvas.getByText(/cancelling/i)).toBeVisible();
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
    files: []
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.queryByRole('button', {
      name: /cancel uploading/i
    })).toBeNull();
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
  m as CancelInvokesCallback,
  h as Empty,
  p as Uploading,
  g as __namedExportsOrder,
};
