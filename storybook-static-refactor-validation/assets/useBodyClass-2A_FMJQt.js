'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { y as t } from './react-runtime-CRRwjgl8.js';
var n, r, i, a;
function o() {
  return (o = e(() => {
    ((n = t()),
      (r = (e) => {
        document.body.classList.add(e);
      }),
      (i = (e) => {
        document.body.classList.remove(e);
      }),
      (a = (e) => {
        (0, n.useEffect)(() => {
          let t = Array.isArray(e) ? e : [e];
          return (
            t.forEach(r),
            () => {
              t.forEach(i);
            }
          );
        }, [e]);
      }));
    try {
      ((a.displayName = `useBodyClass`),
        (a.__docgenInfo = {
          description: ``,
          displayName: `useBodyClass`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/Utilities/useBodyClass.tsx`,
          methods: [],
          props: {},
          tags: {},
        }));
    } catch {}
  }))();
}
export { a as n, o as t };
