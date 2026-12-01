'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { a as t, n, r, s as i } from './iframe-CffCyD2k.js';
import { g as a, y as o } from './react-runtime-CRRwjgl8.js';
import { n as s, t as c } from './types-Bt4vXtWh.js';
import { f as l, i as u, l as d } from './notification-Cmv39Nl4.js';
import { n as f, t as p } from './get-started-CJLmQyne.js';
var m, h, g, _, v, y, b;
function x() {
  return (x = e(() => {
    (n(),
      (m = o()),
      f(),
      d(),
      s(),
      t(),
      (h = a()),
      (g = (e) => (
        l({
          message: `Your Digital ID has been disconnected. Log in again to continue.`,
          severity: c.Information,
        }),
        (0, m.useEffect)(
          () => () => {
            u();
          },
          [],
        ),
        (0, h.jsx)(e, {})
      )),
      (_ = r.meta({
        title: `Routes/Home/GetStarted`,
        component: p,
        decorators: [i],
        parameters: {
          layout: `fullscreen`,
          portal: { authenticated: !1, initialEntries: [`/`] },
        },
      })),
      (v = _.story()),
      (y = _.story({ decorators: [g] })),
      (b = [`PublicLanding`, `WithInformationBanner`]),
      (v.input.parameters = {
        ...v.input.parameters,
        docs: {
          ...v.input.parameters?.docs,
          source: {
            originalSource: `meta.story()`,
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
  decorators: [NotificationDecorator]
})`,
            ...y.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
x();
export {
  v as PublicLanding,
  y as WithInformationBanner,
  b as __namedExportsOrder,
};
