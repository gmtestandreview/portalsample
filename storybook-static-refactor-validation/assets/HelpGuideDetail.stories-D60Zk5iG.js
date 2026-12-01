'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { a as t, n, r, s as i } from './iframe-CffCyD2k.js';
import { g as a } from './react-runtime-CRRwjgl8.js';
import {
  i as o,
  n as s,
  r as c,
  t as l,
} from './how-to-setup-access-DjR6tmcQ.js';
var u, d, f, p, m;
function h() {
  return (h = e(() => {
    (n(),
      s(),
      o(),
      t(),
      (u = a()),
      (d = r.meta({
        title: `Routes/HelpGuide/Details`,
        component: l,
        decorators: [i],
        parameters: {
          layout: `fullscreen`,
          portal: {
            authenticated: !1,
            initialEntries: [`/help-guide/how-to-setup-access`],
          },
        },
      })),
      (f = d.story()),
      (p = d.story({
        render: () => (0, u.jsx)(c, {}),
        parameters: {
          portal: { authenticated: !1, initialEntries: [`/help-guide/faqs`] },
        },
      })),
      (m = [`HowToSetupAccess`, `FrequentlyAskedQuestions`]),
      (f.input.parameters = {
        ...f.input.parameters,
        docs: {
          ...f.input.parameters?.docs,
          source: {
            originalSource: `meta.story()`,
            ...f.input.parameters?.docs?.source,
          },
        },
      }),
      (p.input.parameters = {
        ...p.input.parameters,
        docs: {
          ...p.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  render: () => <FAQs />,
  parameters: {
    portal: {
      authenticated: false,
      initialEntries: ['/help-guide/faqs']
    }
  }
})`,
            ...p.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
h();
export {
  p as FrequentlyAskedQuestions,
  f as HowToSetupAccess,
  m as __namedExportsOrder,
};
