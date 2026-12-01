'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { n as t, r as n } from './iframe-CffCyD2k.js';
import { n as r, t as i } from './SecondaryButton-Dhyy6IDo.js';
var a, o, s, c;
function l() {
  return (l = e(() => {
    (t(),
      r(),
      (a = n.meta({ component: i })),
      (o = a.story({ args: { children: `Cancel` } })),
      (s = a.story({ args: { children: `Cancel`, disabled: !0 } })),
      (c = [`Default`, `Disabled`]),
      (o.input.parameters = {
        ...o.input.parameters,
        docs: {
          ...o.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: {
    children: 'Cancel'
  }
})`,
            ...o.input.parameters?.docs?.source,
          },
        },
      }),
      (s.input.parameters = {
        ...s.input.parameters,
        docs: {
          ...s.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: {
    children: 'Cancel',
    disabled: true
  }
})`,
            ...s.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
l();
export { o as Default, s as Disabled, c as __namedExportsOrder };
