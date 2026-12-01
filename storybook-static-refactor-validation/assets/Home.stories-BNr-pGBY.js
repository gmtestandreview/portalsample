'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { a as t, n, r, s as i } from './iframe-CffCyD2k.js';
import { g as a } from './react-runtime-CRRwjgl8.js';
import { n as o, t as s } from './get-started-CJLmQyne.js';
var c, l;
function u() {
  return (u = e(() => {
    (o(), (c = a()), (l = () => (0, c.jsx)(s, {})));
    try {
      ((l.displayName = `Home`),
        (l.__docgenInfo = {
          description: `Renders the public landing page with the get-started content.`,
          displayName: `Home`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/Home.tsx`,
          methods: [],
          props: {},
          tags: {},
        }));
    } catch {}
  }))();
}
var d, f, p, m, h;
function g() {
  return (g = e(() => {
    (n(),
      u(),
      t(),
      ({ within: d, expect: f } = __STORYBOOK_MODULE_TEST__),
      (p = r.meta({
        title: `Components/Home`,
        component: l,
        decorators: [i],
        parameters: {
          layout: `fullscreen`,
          portal: { authenticated: !1, initialEntries: [`/`] },
        },
      })),
      (m = p.story({
        play: async ({ canvasElement: e }) => {
          let t = await d(e).findByRole(`heading`, { level: 1 });
          (await f(t).toBeVisible(),
            await f(t).toHaveTextContent(
              `National Measurement Institute (NMI) Services portal`,
            ));
        },
      })),
      (h = [`PublicLanding`]),
      (m.input.parameters = {
        ...m.input.parameters,
        docs: {
          ...m.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    // GetStarted renders a heading; assert the landing surface mounts.
    const heading = await canvas.findByRole('heading', {
      level: 1
    });
    await expect(heading).toBeVisible();
    await expect(heading).toHaveTextContent('National Measurement Institute (NMI) Services portal');
  }
})`,
            ...m.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
g();
export { m as PublicLanding, h as __namedExportsOrder };
