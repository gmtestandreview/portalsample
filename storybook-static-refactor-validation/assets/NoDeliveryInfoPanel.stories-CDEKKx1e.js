'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { n as t, t as n } from './NoDeliveryInfoPanel-CJb1EgzN.js';
var r, i, a, o;
function s() {
  return (s = e(() => {
    (t(),
      (r = { title: `Routes/Common/NoDeliveryInfoPanel`, component: n }),
      (i = { args: { variant: `basic` } }),
      (a = { args: { variant: `info` } }),
      (o = [`Basic`, `Information`]),
      (i.parameters = {
        ...i.parameters,
        docs: {
          ...i.parameters?.docs,
          source: {
            originalSource: `{
  args: {
    variant: 'basic'
  }
}`,
            ...i.parameters?.docs?.source,
          },
        },
      }),
      (a.parameters = {
        ...a.parameters,
        docs: {
          ...a.parameters?.docs,
          source: {
            originalSource: `{
  args: {
    variant: 'info'
  }
}`,
            ...a.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
s();
export { i as Basic, a as Information, o as __namedExportsOrder, r as default };
