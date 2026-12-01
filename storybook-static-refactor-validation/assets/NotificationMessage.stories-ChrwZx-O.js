'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { n as t, r as n } from './iframe-CffCyD2k.js';
import { n as r, t as i } from './types-Bt4vXtWh.js';
import { n as a, t as o } from './NotificationMessage-D8zfEK7Q.js';
var s, c, l, u, d, f, p, m, h;
function g() {
  return (g = e(() => {
    (t(),
      a(),
      r(),
      ({ expect: s, fn: c } = __STORYBOOK_MODULE_TEST__),
      (l = n.meta({
        title: `Components/Alert/NotificationMessage`,
        component: o,
      })),
      (u = l.story({
        args: {
          severity: i.Success,
          message: `Your request was submitted successfully.`,
          ariaLive: `polite`,
          role: `status`,
        },
        play: async ({ canvas: e }) => {
          let t = e.getByRole(`status`);
          (await s(
            e.getByText(`Your request was submitted successfully.`),
          ).toBeVisible(),
            await s(t).toHaveAttribute(`aria-live`, `polite`));
        },
      })),
      (d = l.story({
        args: {
          severity: i.Information,
          message: `Your profile will be updated within 24 hours.`,
          ariaLive: `polite`,
          role: `status`,
        },
        play: async ({ canvas: e }) => {
          await s(
            e.getByText(`Your profile will be updated within 24 hours.`),
          ).toBeVisible();
        },
      })),
      (f = l.story({
        args: {
          severity: i.Warning,
          message: `Please review this warning before continuing.`,
          ariaLive: `polite`,
          role: `alert`,
        },
        play: async ({ canvas: e }) => {
          await s(
            e.getByText(`Please review this warning before continuing.`),
          ).toBeVisible();
        },
      })),
      (p = l.story({
        name: `Error`,
        args: {
          severity: i.Error,
          message: `Something went wrong. Please try again.`,
          ariaLive: `assertive`,
          role: `alert`,
        },
        play: async ({ canvas: e }) => {
          await s(
            e.getByText(`Something went wrong. Please try again.`),
          ).toBeVisible();
        },
      })),
      (m = l.story({
        args: {
          severity: i.Error,
          message: `Failed to save your changes. Please check your connection and try again.`,
          ariaLive: `assertive`,
          role: `alert`,
          canClose: !0,
          onClose: c(),
        },
        play: async ({ canvas: e }) => {
          let t = e.getByRole(`button`, { name: `Close alert` });
          await s(t).toBeVisible();
        },
      })),
      (h = [
        `Success`,
        `Information`,
        `Warning`,
        `ErrorMessage`,
        `DismissibleError`,
      ]),
      (u.input.parameters = {
        ...u.input.parameters,
        docs: {
          ...u.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: {
    severity: NotificationSeverity.Success,
    message: 'Your request was submitted successfully.',
    ariaLive: 'polite',
    role: 'status'
  },
  play: async ({
    canvas
  }) => {
    const status = canvas.getByRole('status');
    await expect(canvas.getByText('Your request was submitted successfully.')).toBeVisible();
    await expect(status).toHaveAttribute('aria-live', 'polite');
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
    severity: NotificationSeverity.Information,
    message: 'Your profile will be updated within 24 hours.',
    ariaLive: 'polite',
    role: 'status'
  },
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByText('Your profile will be updated within 24 hours.')).toBeVisible();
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
    severity: NotificationSeverity.Warning,
    message: 'Please review this warning before continuing.',
    ariaLive: 'polite',
    role: 'alert'
  },
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByText('Please review this warning before continuing.')).toBeVisible();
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
  name: 'Error',
  args: {
    severity: NotificationSeverity.Error,
    message: 'Something went wrong. Please try again.',
    ariaLive: 'assertive',
    role: 'alert'
  },
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByText('Something went wrong. Please try again.')).toBeVisible();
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
    severity: NotificationSeverity.Error,
    message: 'Failed to save your changes. Please check your connection and try again.',
    ariaLive: 'assertive',
    role: 'alert',
    canClose: true,
    onClose: fn()
  },
  play: async ({
    canvas
  }) => {
    const closeButton = canvas.getByRole('button', {
      name: 'Close alert'
    });
    await expect(closeButton).toBeVisible();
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
  m as DismissibleError,
  p as ErrorMessage,
  d as Information,
  u as Success,
  f as Warning,
  h as __namedExportsOrder,
};
