'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { n as t, r as n } from './iframe-CffCyD2k.js';
import { n as r, t as i } from './Breadcrumb-BS4bgwKn.js';
var a, o, s, c, l;
function u() {
  return (u = e(() => {
    (t(),
      r(),
      ({ expect: a } = __STORYBOOK_MODULE_TEST__),
      (o = n.meta({ component: i })),
      (s = o.story({
        args: {
          breadcrumbs: [
            { to: `/`, text: `Home` },
            { to: `/dashboard`, text: `Dashboard` },
            { text: `Request for quote` },
          ],
        },
        play: async ({ canvas: e }) => {
          let t = await e.findByRole(`navigation`, { name: /breadcrumb/i }),
            n = await e.findByText(/request for quote/i);
          (await a(t).toBeInTheDocument(),
            await a(n).toHaveAttribute(`aria-current`, `page`));
        },
      })),
      (c = o.story({
        args: {
          breadcrumbs: [{ to: `/`, text: `Home` }, { text: `Help guide` }],
        },
        play: async ({ canvas: e }) => {
          let t = await e.findByRole(`navigation`, { name: /breadcrumb/i }),
            n = await e.findByRole(`link`, { name: `Home` }),
            r = await e.findByText(/help guide/i);
          (await a(t).toBeInTheDocument(),
            await a(n).toHaveAttribute(`href`, `/`),
            await a(r).toHaveAttribute(`aria-current`, `page`));
        },
      })),
      (l = [`ThreeLevels`, `TwoLevels`]),
      (s.input.parameters = {
        ...s.input.parameters,
        docs: {
          ...s.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: {
    breadcrumbs: [{
      to: '/',
      text: 'Home'
    }, {
      to: '/dashboard',
      text: 'Dashboard'
    }, {
      text: 'Request for quote'
    }]
  },
  play: async ({
    canvas
  }) => {
    const navigation = await canvas.findByRole('navigation', {
      name: /breadcrumb/i
    });
    const lastBreadcrumb = await canvas.findByText(/request for quote/i);
    await expect(navigation).toBeInTheDocument();
    await expect(lastBreadcrumb).toHaveAttribute('aria-current', 'page');
  }
})`,
            ...s.input.parameters?.docs?.source,
          },
        },
      }),
      (c.input.parameters = {
        ...c.input.parameters,
        docs: {
          ...c.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: {
    breadcrumbs: [{
      to: '/',
      text: 'Home'
    }, {
      text: 'Help guide'
    }]
  },
  play: async ({
    canvas
  }) => {
    const navigation = await canvas.findByRole('navigation', {
      name: /breadcrumb/i
    });
    const homeLink = await canvas.findByRole('link', {
      name: 'Home'
    });
    const lastBreadcrumb = await canvas.findByText(/help guide/i);
    await expect(navigation).toBeInTheDocument();
    await expect(homeLink).toHaveAttribute('href', '/');
    await expect(lastBreadcrumb).toHaveAttribute('aria-current', 'page');
  }
})`,
            ...c.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
u();
export { s as ThreeLevels, c as TwoLevels, l as __namedExportsOrder };
