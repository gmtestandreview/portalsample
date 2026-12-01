'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { n as t, r as n } from './iframe-CffCyD2k.js';
import { n as r, t as i } from './BodyText-DhNuSD8g.js';
var a, o, s, c;
function l() {
  return (l = e(() => {
    (t(),
      r(),
      (a = n.meta({ component: i })),
      (o = a.story({
        args: {
          children: `This service helps organisations manage calibration and measurement requests.`,
        },
      })),
      (s = a.story({
        args: {
          children: `Read this guidance before continuing to the next step.`,
          className: `fw-bold`,
        },
      })),
      (c = [`Default`, `Emphasis`]),
      (o.input.parameters = {
        ...o.input.parameters,
        docs: {
          ...o.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: {
    children: 'This service helps organisations manage calibration and measurement requests.'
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
    children: 'Read this guidance before continuing to the next step.',
    className: 'fw-bold'
  }
})`,
            ...s.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
l();
export { o as Default, s as Emphasis, c as __namedExportsOrder };
