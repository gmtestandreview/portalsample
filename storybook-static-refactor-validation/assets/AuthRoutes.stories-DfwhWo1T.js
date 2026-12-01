'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { a as t, n, o as r, r as i, s as a } from './iframe-CffCyD2k.js';
import { g as o } from './react-runtime-CRRwjgl8.js';
import { _ as s, g as c } from './auth-D86Cnsxy.js';
import {
  a as l,
  i as u,
  n as d,
  o as f,
  r as p,
  t as m,
} from './sign-out-ynbWBx5X.js';
var h, g, _, v, y, b;
function x() {
  return (x = e(() => {
    (n(),
      s(),
      f(),
      d(),
      u(),
      t(),
      (h = o()),
      (g = i.meta({
        title: `Routes/Auth`,
        component: l,
        decorators: [a],
        parameters: { layout: `fullscreen` },
      })),
      (_ = g.story()),
      (v = g.story({
        render: () => (0, h.jsx)(m, {}),
        parameters: {
          portal: {
            authenticated: !0,
            msalContext: { inProgress: c.None, accounts: [r] },
          },
        },
      })),
      (y = g.story({
        render: () => (0, h.jsx)(p, {}),
        parameters: {
          portal: { authenticated: !1, initialEntries: [`/sign-out-helper`] },
        },
      })),
      (b = [`SignInLoading`, `SignOutLoading`, `SignOutCompletion`]),
      (_.input.parameters = {
        ..._.input.parameters,
        docs: {
          ..._.input.parameters?.docs,
          source: {
            originalSource: `meta.story()`,
            ..._.input.parameters?.docs?.source,
          },
        },
      }),
      (v.input.parameters = {
        ...v.input.parameters,
        docs: {
          ...v.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  render: () => <SignOut />,
  parameters: {
    portal: {
      authenticated: true,
      msalContext: {
        inProgress: InteractionStatus.None,
        accounts: [mockMsalAccount]
      }
    }
  }
})`,
            ...v.input.parameters?.docs?.source,
          },
        },
      }),
      (y.input.parameters = {
        ...y.input.parameters,
        docs: {
          ...y.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  render: () => <SignOutHelper />,
  parameters: {
    portal: {
      authenticated: false,
      initialEntries: ['/sign-out-helper']
    }
  }
})`,
            ...y.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
x();
export {
  _ as SignInLoading,
  y as SignOutCompletion,
  v as SignOutLoading,
  b as __namedExportsOrder,
};
