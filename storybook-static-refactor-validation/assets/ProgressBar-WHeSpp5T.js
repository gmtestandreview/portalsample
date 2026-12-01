'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { g as t } from './react-runtime-CRRwjgl8.js';
var n, r;
function i() {
  return (i = e(() => {
    ((n = t()),
      (r = ({ percent: e, status: t }) => {
        let r = Number.isFinite(e) ? Math.min(100, Math.max(0, e)) : 0,
          i = t.trim() || `Upload progress`;
        return (0, n.jsxs)(`div`, {
          className: `w-100 mt-2`,
          children: [
            (0, n.jsxs)(`h3`, {
              className: `d-flex justify-content-between mb-1 h5`,
              children: [
                (0, n.jsx)(`span`, { children: i }),
                (0, n.jsx)(`span`, { children: `${r}%` }),
              ],
            }),
            (0, n.jsx)(`progress`, {
              'aria-label': i,
              'aria-valuetext': `${r}%`,
              className: `w-100`,
              value: r,
              max: 100,
              style: { height: 24 },
            }),
          ],
        });
      }));
  }))();
}
export { i as n, r as t };
