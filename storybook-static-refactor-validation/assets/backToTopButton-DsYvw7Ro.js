'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { g as t } from './react-runtime-CRRwjgl8.js';
import { n, t as r } from './hashLink-DAxqp-VX.js';
var i, a;
function o() {
  return (o = e(() => {
    (n(),
      (i = t()),
      (a = ({ className: e = ``, to: t = `#page-top` }) =>
        (0, i.jsxs)(`nav`, {
          'aria-labelledby': `btt`,
          className: `position-fixed bottom-0 end-0`,
          children: [
            (0, i.jsx)(`h3`, {
              id: `btt`,
              className: `d-none`,
              children: `Back to top navigation`,
            }),
            (0, i.jsxs)(r, {
              to: t,
              className: `mb-3 me-3 btn btn-backtotop ${e} fade show`,
              aria: `Back to top`,
              children: [
                (0, i.jsx)(`i`, {
                  className: `icon-arrow-up`,
                  'aria-hidden': `true`,
                }),
                (0, i.jsx)(`span`, {
                  className: `d-none d-md-inline-block ms-1`,
                  children: `Back to top`,
                }),
              ],
            }),
          ],
        })));
    try {
      ((a.displayName = `backToTopButton`),
        (a.__docgenInfo = {
          description: ``,
          displayName: `backToTopButton`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/Utilities/backToTopButton.tsx`,
          methods: [],
          props: {
            className: {
              defaultValue: { value: `` },
              description: ``,
              name: `className`,
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            to: {
              defaultValue: { value: `#page-top` },
              description: ``,
              name: `to`,
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
export { o as n, a as t };
