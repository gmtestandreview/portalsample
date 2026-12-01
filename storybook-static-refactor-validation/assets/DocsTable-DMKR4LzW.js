'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { g as t } from './react-runtime-CRRwjgl8.js';
var n, r;
function i() {
  return (i = e(() => {
    ((n = t()),
      (r = ({ headers: e, rows: t }) =>
        (0, n.jsxs)(`table`, {
          children: [
            (0, n.jsx)(`thead`, {
              children: (0, n.jsx)(`tr`, {
                children: e.map((e, t) =>
                  (0, n.jsx)(`th`, { children: e }, `header-${t}`),
                ),
              }),
            }),
            (0, n.jsx)(`tbody`, {
              children: t.map((e, t) =>
                (0, n.jsx)(
                  `tr`,
                  {
                    children: e.map((e, r) =>
                      (0, n.jsx)(`td`, { children: e }, `cell-${t}-${r}`),
                    ),
                  },
                  `row-${t}`,
                ),
              ),
            }),
          ],
        })));
  }))();
}
export { i as n, r as t };
