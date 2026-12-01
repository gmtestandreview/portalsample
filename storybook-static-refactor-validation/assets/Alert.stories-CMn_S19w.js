'use client';
import { n as e, r as t } from './rolldown-runtime-DDwgbJsN.js';
import { n, r } from './iframe-CffCyD2k.js';
import { g as i } from './react-runtime-CRRwjgl8.js';
import { a, i as o, n as s, r as c, t as l } from './Alert-BNX-2uw_.js';
var u = t({
    ErrorDismissible: () => _,
    Info: () => m,
    Success: () => h,
    Warning: () => g,
    __namedExportsOrder: () => v,
  }),
  d,
  f,
  p,
  m,
  h,
  g,
  _,
  v;
function y() {
  return (y = e(() => {
    (n(),
      a(),
      (d = i()),
      ({ expect: f } = __STORYBOOK_MODULE_TEST__),
      (p = r.meta({ component: s })),
      (m = p.story({
        args: { children: `This is informational guidance for users.` },
        play: async ({ canvas: e }) => {
          await f(
            e.getByText(`This is informational guidance for users.`),
          ).toBeVisible();
        },
      })),
      (h = p.story({
        render: (e) => (0, d.jsx)(c, { ...e }),
        args: { children: `Saved successfully.` },
        play: async ({ canvas: e }) => {
          await f(e.getByText(`Saved successfully.`)).toBeVisible();
        },
      })),
      (g = p.story({
        render: (e) => (0, d.jsx)(o, { ...e }),
        args: { children: `Please review this warning before you continue.` },
        play: async ({ canvas: e }) => {
          await f(
            e.getByText(`Please review this warning before you continue.`),
          ).toBeVisible();
        },
      })),
      (_ = p.story({
        render: (e) => (0, d.jsx)(l, { ...e }),
        args: {
          children: `Something went wrong. Try again shortly.`,
          canClose: !0,
        },
        play: async ({ canvas: e }) => {
          await f(e.getByRole(`button`, { name: `Close alert` })).toBeVisible();
        },
      })),
      (v = [`Info`, `Success`, `Warning`, `ErrorDismissible`]),
      (m.input.parameters = {
        ...m.input.parameters,
        docs: {
          ...m.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: {
    children: 'This is informational guidance for users.'
  },
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByText('This is informational guidance for users.')).toBeVisible();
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
  render: args => <AlertSuccess {...args} />,
  args: {
    children: 'Saved successfully.'
  },
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByText('Saved successfully.')).toBeVisible();
  }
})`,
            ...h.input.parameters?.docs?.source,
          },
        },
      }),
      (g.input.parameters = {
        ...g.input.parameters,
        docs: {
          ...g.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  render: args => <AlertWarning {...args} />,
  args: {
    children: 'Please review this warning before you continue.'
  },
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByText('Please review this warning before you continue.')).toBeVisible();
  }
})`,
            ...g.input.parameters?.docs?.source,
          },
        },
      }),
      (_.input.parameters = {
        ..._.input.parameters,
        docs: {
          ..._.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  render: args => <AlertError {...args} />,
  args: {
    children: 'Something went wrong. Try again shortly.',
    canClose: true
  },
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByRole('button', {
      name: 'Close alert'
    })).toBeVisible();
  }
})`,
            ..._.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
export { y as n, u as t };
