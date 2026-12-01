'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { n as t, r as n } from './iframe-CffCyD2k.js';
import { g as r } from './react-runtime-CRRwjgl8.js';
import { n as i, t as a } from './BlockUISpinner-CYOs6fVk.js';
var o, s, c, l, u;
function d() {
  return (d = e(() => {
    (t(),
      i(),
      (o = r()),
      (s = n.meta({
        title: `Components/BlockUISpinner`,
        component: a,
        parameters: { layout: `fullscreen` },
        args: { children: (0, o.jsx)(`p`, { children: `Loading data...` }) },
      })),
      (c = s.story()),
      (l = s.story({
        args: {
          partial: !0,
          children: (0, o.jsx)(`p`, { children: `Refreshing results...` }),
        },
        render: (e) =>
          (0, o.jsx)(`div`, {
            className: `p-5`,
            style: { minHeight: 240, maxWidth: 640 },
            children: (0, o.jsx)(a, { ...e }),
          }),
      })),
      (u = [`FullPage`, `Inline`]),
      (c.input.parameters = {
        ...c.input.parameters,
        docs: {
          ...c.input.parameters?.docs,
          source: {
            originalSource: `meta.story()`,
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
    partial: true,
    children: <p>Refreshing results...</p>
  },
  render: args => <div className='p-5' style={{
    minHeight: 240,
    maxWidth: 640
  }}>\r
      <BlockUISpinner {...args} />\r
    </div>
})`,
            ...l.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
d();
export { c as FullPage, l as Inline, u as __namedExportsOrder };
