'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { g as t } from './react-runtime-CRRwjgl8.js';
import { n, t as r } from './ExternalLinkIcon-BH6tiCxg.js';
var i, a, o;
function s() {
  return (s = e(() => {
    (n(),
      (i = t()),
      (a = () =>
        (0, i.jsxs)(i.Fragment, {
          children: [
            (0, i.jsx)(r, { className: `bodyTextExternalLinkIcon` }),
            (0, i.jsx)(`span`, {
              className: `visually-hidden`,
              children: ` Opens in a new tab`,
            }),
          ],
        })),
      (o = ({ target: e, children: t, className: n, ...r }) => {
        let o = e === `_blank` ? `nofollow noreferrer noopener` : void 0;
        return (0, i.jsxs)(`a`, {
          ...r,
          className: `nmi-in-text-link ${n ?? ``}`,
          rel: o,
          target: e,
          children: [t, e === `_blank` && (0, i.jsx)(a, {})],
        });
      }));
    try {
      ((o.displayName = `InTextLink`),
        (o.__docgenInfo = {
          description: `Renders an inline link within a block of text.`,
          displayName: `InTextLink`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/InTextLink/index.tsx`,
          methods: [],
          props: {},
          tags: {},
        }));
    } catch {}
  }))();
}
export { s as n, o as t };
