'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { n as t, r as n } from './iframe-CffCyD2k.js';
import { g as r } from './react-runtime-CRRwjgl8.js';
import { n as i, t as a } from './ExternalLinkIcon-BH6tiCxg.js';
var o, s, c, l;
function u() {
  return (u = e(() => {
    (t(),
      i(),
      (o = r()),
      (s = n.meta({
        title: `Components/Icons`,
        component: a,
        parameters: { layout: `centered` },
      })),
      (c = s.story({
        render: () =>
          (0, o.jsxs)(`div`, {
            className: `d-flex align-items-center gap-2 fs-5`,
            children: [
              (0, o.jsx)(`span`, { children: `Opens in a new tab` }),
              (0, o.jsx)(a, {}),
            ],
          }),
      })),
      (l = [`ExternalLink`]),
      (c.input.parameters = {
        ...c.input.parameters,
        docs: {
          ...c.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  render: () => <div className='d-flex align-items-center gap-2 fs-5'>\r
      <span>Opens in a new tab</span>\r
      <ExternalLinkIcon />\r
    </div>
})`,
            ...c.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
u();
export { c as ExternalLink, l as __namedExportsOrder };
