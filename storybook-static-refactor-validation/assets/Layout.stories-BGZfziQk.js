'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { a as t, n, r, s as i } from './iframe-CffCyD2k.js';
import { g as a } from './react-runtime-CRRwjgl8.js';
import { D as o, E as s } from './ui-CQTUr4_P.js';
import { n as c, t as l } from './Layout-D_6gteO6.js';
var u, d, f, p, m, h, g;
function _() {
  return (_ = e(() => {
    (n(),
      o(),
      c(),
      t(),
      (u = a()),
      ({ expect: d, screen: f, waitFor: p } = __STORYBOOK_MODULE_TEST__),
      (m = r.meta({
        title: `Components/Layout`,
        component: l,
        decorators: [i],
        parameters: { layout: `fullscreen` },
      })),
      (h = m.story({
        args: { children: null },
        render: () =>
          (0, u.jsx)(l, {
            children: (0, u.jsxs)(s, {
              className: `py-5`,
              children: [
                (0, u.jsx)(`h1`, {
                  className: `mb-3`,
                  children: `Example content`,
                }),
                (0, u.jsx)(`p`, {
                  className: `mb-0`,
                  children: `This story exercises the full page chrome that route stories inherit: skip links, header, footer, analytics wrapper and accessibility helpers.`,
                }),
              ],
            }),
          }),
        play: async () => {
          await p(() =>
            d(f.getByRole(`status`)).toHaveTextContent(`Navigated to`),
          );
        },
      })),
      (g = [`PortalShell`]),
      (h.input.parameters = {
        ...h.input.parameters,
        docs: {
          ...h.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: {
    children: null
  },
  render: () => <Layout>\r
      <Container className='py-5'>\r
        <h1 className='mb-3'>Example content</h1>\r
        <p className='mb-0'>\r
          This story exercises the full page chrome that route stories inherit:\r
          skip links, header, footer, analytics wrapper and accessibility\r
          helpers.\r
        </p>\r
      </Container>\r
    </Layout>,
  play: async () => {
    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('Navigated to'));
  }
})`,
            ...h.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
_();
export { h as PortalShell, g as __namedExportsOrder };
