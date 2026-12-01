'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { n as t, r as n } from './iframe-CffCyD2k.js';
import { c as r, g as i, u as a, y as o } from './react-runtime-CRRwjgl8.js';
var s, c, l;
function u() {
  return (u = e(() => {
    ((s = o()),
      r(),
      (c = i()),
      (l = () => {
        let [e, t] = (0, s.useState)(document.title),
          n = a(),
          r = n.pathname,
          i = (0, s.useRef)(null),
          o = !r.slice(1);
        (0, s.useEffect)(() => {
          if (o) return;
          let e = setTimeout(() => {
            t(`Navigated to ${document.title} page.`);
          }, 100);
          return () => {
            clearTimeout(e);
          };
        }, [o, r, n]);
        let l = o ? `Navigated to ${document.title || ``} page.` : e;
        return (0, c.jsx)(`span`, {
          ref: i,
          className: `visually-hidden`,
          role: `status`,
          'aria-live': `polite`,
          children: l,
        });
      }));
    try {
      ((l.displayName = `routeAccessibleNavigation`),
        (l.__docgenInfo = {
          description: `Announces the current route title to assistive technology.`,
          displayName: `routeAccessibleNavigation`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/Utilities/routeAccessibleNavigation.tsx`,
          methods: [],
          props: {},
          tags: {},
        }));
    } catch {}
  }))();
}
var d, f, p, m, h, g;
function _() {
  return (_ = e(() => {
    (t(),
      u(),
      ({ within: d, expect: f, waitFor: p } = __STORYBOOK_MODULE_TEST__),
      (m = n.meta({
        title: `Components/Utilities/RouteAccessibleNavigation`,
        component: l,
        parameters: {
          layout: `centered`,
          portal: { initialEntries: [`/dashboard`] },
        },
      })),
      (h = m.story({
        play: async ({ canvasElement: e }) => {
          let t = d(e).getByRole(`status`);
          (await f(t).toHaveAttribute(`aria-live`, `polite`),
            await f(t).toHaveClass(`visually-hidden`),
            await p(() => f(t).toHaveTextContent(/^Navigated to .* page\.$/)));
        },
      })),
      (g = [`LiveRegion`]),
      (h.input.parameters = {
        ...h.input.parameters,
        docs: {
          ...h.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    // The announcer is a polite live region exposed to assistive technology only.
    const status = canvas.getByRole('status');
    await expect(status).toHaveAttribute('aria-live', 'polite');
    await expect(status).toHaveClass('visually-hidden');

    // The announcement itself, not just the region's presence. The component seeds the
    // region with document.title and replaces it from a 100ms setTimeout, so this is the
    // only assertion here that reaches the settled state - and the one that stops that
    // timer firing after the story has ended.
    await waitFor(() => expect(status).toHaveTextContent(/^Navigated to .* page\\.$/));
  }
})`,
            ...h.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
_();
export { h as LiveRegion, g as __namedExportsOrder };
