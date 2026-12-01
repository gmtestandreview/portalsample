'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { a as t, n, r, s as i } from './iframe-CffCyD2k.js';
import { n as a, t as o } from './help-guide-C4CeoUNq.js';
var s, c, l, u;
function d() {
  return (d = e(() => {
    (n(),
      a(),
      t(),
      (s = r.meta({
        title: `Routes/HelpGuide`,
        component: o,
        decorators: [i],
        parameters: {
          layout: `fullscreen`,
          portal: { initialEntries: [`/help-guide`] },
        },
      })),
      (c = s.story()),
      (l = s.story({
        parameters: {
          portal: { authenticated: !1, initialEntries: [`/help-guide`] },
        },
      })),
      (u = [`AuthenticatedJourney`, `PublicJourney`]),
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
  parameters: {
    portal: {
      authenticated: false,
      initialEntries: ['/help-guide']
    }
  }
})`,
            ...l.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
d();
export {
  c as AuthenticatedJourney,
  l as PublicJourney,
  u as __namedExportsOrder,
};
