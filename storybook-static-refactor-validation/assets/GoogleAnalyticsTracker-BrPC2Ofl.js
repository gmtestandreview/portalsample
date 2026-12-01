'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { g as t, y as n } from './react-runtime-CRRwjgl8.js';
import { n as r, t as i } from './env-DlRr8fbY.js';
import { n as a, t as o } from './dist-Hl4_v7Kp.js';
var s, c, l;
function u() {
  return (u = e(() => {
    (o(),
      (s = n()),
      r(),
      (c = t()),
      (l = ({ children: e, anonymiseIp: t, testMode: n, sendPageView: r }) => (
        (0, s.useEffect)(() => {
          let e = i.VITE_GA_TRACKINGID;
          e &&
            !a.isInitialized &&
            a.initialize([
              { trackingId: e, gaOptions: { anonymizeIp: t, testMode: n } },
            ]);
        }, [t, n]),
        (0, c.jsx)(c.Fragment, { children: e })
      )));
  }))();
}
export { u as n, l as t };
