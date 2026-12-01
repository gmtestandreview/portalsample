'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { a as t, n, r, s as i } from './iframe-CffCyD2k.js';
import { n as a, t as o } from './BackToDashboardButton-CbQdkJGw.js';
var s, c, l, u, d, f, p;
function m() {
  return (m = e(() => {
    (n(),
      t(),
      a(),
      ({ expect: s, within: c } = __STORYBOOK_MODULE_TEST__),
      (l = r.meta({
        title: `Components/Buttons/BackToDashboardButton`,
        component: o,
        decorators: [i],
      })),
      (u = l.story({
        play: async ({ canvasElement: e }) => {
          let t = c(e).getByRole(`link`, { name: /back to dashboard/i });
          (await s(t).toBeInTheDocument(),
            await s(t).toHaveAttribute(`href`, `/dashboard`));
        },
      })),
      (d = l.story({ args: { containerClassName: `mt-4` } })),
      (f = l.story({ args: { className: `fw-bold` } })),
      (p = [`Default`, `CustomContainer`, `CustomClass`]),
      (u.input.parameters = {
        ...u.input.parameters,
        docs: {
          ...u.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const link = canvas.getByRole('link', {
      name: /back to dashboard/i
    });
    await expect(link).toBeInTheDocument();
    await expect(link).toHaveAttribute('href', '/dashboard');
  }
})`,
            ...u.input.parameters?.docs?.source,
          },
          description: {
            story: `Default — renders the button with no additional props.\r
Requires router context (Link) provided by withPortalProviders.`,
            ...u.input.parameters?.docs?.description,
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
    containerClassName: 'mt-4'
  }
})`,
            ...d.input.parameters?.docs?.source,
          },
          description: {
            story: `CustomContainer — applies extra margin to the wrapping div via containerClassName.`,
            ...d.input.parameters?.docs?.description,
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
    className: 'fw-bold'
  }
})`,
            ...f.input.parameters?.docs?.source,
          },
          description: {
            story: `CustomClass — applies additional CSS classes directly to the link element.`,
            ...f.input.parameters?.docs?.description,
          },
        },
      }));
  }))();
}
m();
export {
  f as CustomClass,
  d as CustomContainer,
  u as Default,
  p as __namedExportsOrder,
};
