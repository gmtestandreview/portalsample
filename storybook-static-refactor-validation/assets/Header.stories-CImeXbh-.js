'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { a as t, n, r, s as i } from './iframe-CffCyD2k.js';
import { n as a, t as o } from './orIfEmpty-h7FM9MxE.js';
import { n as s, t as c } from './Header-BlkElUjv.js';
var l, u, d, f, p, m;
function h() {
  return (h = e(() => {
    (o(),
      n(),
      s(),
      t(),
      ({ expect: l, within: u } = __STORYBOOK_MODULE_TEST__),
      (d = r.meta({
        title: `Components/Header`,
        component: c,
        decorators: [i],
        parameters: { layout: `fullscreen` },
      })),
      (f = d.story({
        play: async ({ canvasElement: e }) => {
          let t = u(e);
          await l(
            e.querySelector(`header`) ?? e.querySelector(`[role="banner"]`),
          ).toBeTruthy();
          let n = t
            .getAllByRole(`link`)
            .find((e) => a(e.getAttribute(`aria-label`), e.textContent.trim()));
          (await l(n).toBeTruthy(),
            await l(
              e.querySelector(`nav`) ?? e.querySelector(`[role="navigation"]`),
            ).toBeTruthy());
        },
      })),
      (p = d.story({ parameters: { portal: { authenticated: !1 } } })),
      (m = [`Authenticated`, `Public`]),
      (f.input.parameters = {
        ...f.input.parameters,
        docs: {
          ...f.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvasElement.querySelector('header') ?? canvasElement.querySelector('[role="banner"]')).toBeTruthy();

    // NMI logo link is present and has accessible text
    const logoLink = canvas.getAllByRole('link').find(l => orIfEmpty(l.getAttribute('aria-label'), l.textContent.trim()));
    await expect(logoLink).toBeTruthy();
    await expect(canvasElement.querySelector('nav') ?? canvasElement.querySelector('[role="navigation"]')).toBeTruthy();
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
  parameters: {
    portal: {
      authenticated: false
    }
  }
})`,
            ...p.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
h();
export { f as Authenticated, p as Public, m as __namedExportsOrder };
