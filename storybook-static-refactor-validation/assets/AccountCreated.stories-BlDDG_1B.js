'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { a as t, n, r, s as i } from './iframe-CffCyD2k.js';
import { n as a, t as o } from './created-DY36SpeE.js';
var s, c, l;
function u() {
  return (u = e(() => {
    (n(),
      a(),
      t(),
      (s = r.meta({
        title: `Routes/Account/AccountCreated`,
        component: o,
        decorators: [i],
        parameters: {
          layout: `fullscreen`,
          portal: { initialEntries: [`/success-creating-account`] },
        },
      })),
      (c = s.story()),
      (l = [`Default`]),
      (c.input.parameters = {
        ...c.input.parameters,
        docs: {
          ...c.input.parameters?.docs,
          source: {
            originalSource: `meta.story()`,
            ...c.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
u();
export { c as Default, l as __namedExportsOrder };
