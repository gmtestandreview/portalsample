'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { c as t, u as n, y as r } from './react-runtime-CRRwjgl8.js';
var i, a;
function o() {
  return (o = e(() => {
    ((i = r()),
      t(),
      (a = (e = `NMI`) => {
        let t = n();
        (0, i.useEffect)(() => {
          let t = document.title;
          return (
            (document.title = e),
            () => {
              document.title = t;
            }
          );
        }, [t, e]);
      }));
    try {
      ((a.displayName = `useHtmlTitle`),
        (a.__docgenInfo = {
          description: ``,
          displayName: `useHtmlTitle`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/Utilities/useHtmlTitle.tsx`,
          methods: [],
          props: {},
          tags: {},
        }));
    } catch {}
  }))();
}
export { a as n, o as t };
