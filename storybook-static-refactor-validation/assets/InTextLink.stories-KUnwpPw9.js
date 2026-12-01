'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { n as t, r as n } from './iframe-CffCyD2k.js';
import { n as r, t as i } from './InTextLink-BcuacGE8.js';
var a, o, s, c, l, u;
function d() {
  return (d = e(() => {
    (t(),
      r(),
      ({ expect: a } = __STORYBOOK_MODULE_TEST__),
      (o = n.meta({ component: i })),
      (s = o.story({
        args: {
          children: `Read external guidance`,
          href: `https://www.measurement.gov.au/`,
          target: `_blank`,
        },
        play: async ({ canvas: e }) => {
          let t = e.getByRole(`link`, { name: /read external guidance/i });
          (await a(t).toHaveAttribute(`rel`, `nofollow noreferrer noopener`),
            await a(t).toHaveAttribute(`target`, `_blank`));
        },
      })),
      (c = o.story({
        args: {
          children: `View terms and conditions`,
          href: `https://www.measurement.gov.au/terms`,
          target: `_self`,
        },
        play: async ({ canvas: e }) => {
          let t = e.getByRole(`link`, { name: /view terms and conditions/i });
          await a(t).toHaveAttribute(`target`, `_self`);
        },
      })),
      (l = o.story({
        args: {
          children: `Open support content`,
          href: `https://www.measurement.gov.au/help`,
        },
        play: async ({ canvas: e }) => {
          let t = e.getByRole(`link`, { name: /open support content/i });
          await a(t).toBeVisible();
        },
      })),
      (u = [`External`, `SameTab`, `InlineText`]),
      (s.input.parameters = {
        ...s.input.parameters,
        docs: {
          ...s.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: {
    children: 'Read external guidance',
    href: 'https://www.measurement.gov.au/',
    target: '_blank'
  },
  play: async ({
    canvas
  }) => {
    const link = canvas.getByRole('link', {
      name: /read external guidance/i
    });
    await expect(link).toHaveAttribute('rel', 'nofollow noreferrer noopener');
    await expect(link).toHaveAttribute('target', '_blank');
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
    children: 'View terms and conditions',
    href: 'https://www.measurement.gov.au/terms',
    target: '_self'
  },
  play: async ({
    canvas
  }) => {
    const link = canvas.getByRole('link', {
      name: /view terms and conditions/i
    });
    await expect(link).toHaveAttribute('target', '_self');
  }
})`,
            ...c.input.parameters?.docs?.source,
          },
        },
      }),
      (l.input.parameters = {
        ...l.input.parameters,
        docs: {
          ...l.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: {
    children: 'Open support content',
    href: 'https://www.measurement.gov.au/help'
  },
  play: async ({
    canvas
  }) => {
    const link = canvas.getByRole('link', {
      name: /open support content/i
    });
    await expect(link).toBeVisible();
  }
})`,
            ...l.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
d();
export {
  s as External,
  l as InlineText,
  c as SameTab,
  u as __namedExportsOrder,
};
