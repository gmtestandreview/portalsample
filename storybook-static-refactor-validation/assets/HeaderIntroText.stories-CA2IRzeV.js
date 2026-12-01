'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { n as t, r as n } from './iframe-CffCyD2k.js';
import { n as r, t as i } from './HeaderIntroText-DhTdJ8B-.js';
var a, o, s, c;
function l() {
  return (l = e(() => {
    (t(),
      r(),
      (a = n.meta({ component: i })),
      (o = a.story({
        args: {
          children: `Use this portal to submit and manage your service requests.`,
        },
      })),
      (s = a.story({
        args: {
          children: `This guide explains account setup and access management.`,
          className: `mb-0`,
        },
      })),
      (c = [`Default`, `WithClass`]),
      (o.input.parameters = {
        ...o.input.parameters,
        docs: {
          ...o.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: {
    children: 'Use this portal to submit and manage your service requests.'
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
    children: 'This guide explains account setup and access management.',
    className: 'mb-0'
  }
})`,
            ...s.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
l();
export { o as Default, s as WithClass, c as __namedExportsOrder };
