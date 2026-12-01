'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { g as t } from './react-runtime-CRRwjgl8.js';
import { n, t as r } from './hashLink-DAxqp-VX.js';
var i, a;
function o() {
  return (o = e(() => {
    (n(),
      (i = t()),
      (a = () =>
        (0, i.jsxs)(`div`, {
          id: `page-top`,
          tabIndex: -1,
          children: [
            (0, i.jsx)(`h1`, {
              className: `d-none`,
              'aria-hidden': `true`,
              children: document.title || `NMI Services portal`,
            }),
            (0, i.jsx)(`nav`, {
              className: `noindex`,
              'aria-labelledby': `skiplink-title`,
              children: (0, i.jsxs)(`div`, {
                className: `d-flex justify-content-center`,
                children: [
                  (0, i.jsx)(`h2`, {
                    id: `skiplink-title`,
                    className: `visually-hidden`,
                    'aria-hidden': `true`,
                    children: `In page nav`,
                  }),
                  (0, i.jsx)(r, {
                    to: `#main`,
                    scrollToBlock: `start`,
                    className: `btn btn-skiplinks position-absolute mx-auto visually-hidden-focusable`,
                    children: (0, i.jsx)(`span`, {
                      children: `Skip to main content`,
                    }),
                  }),
                ],
              }),
            }),
          ],
        })));
  }))();
}
export { o as n, a as t };
