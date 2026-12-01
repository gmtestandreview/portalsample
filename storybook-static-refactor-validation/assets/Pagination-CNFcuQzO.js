'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { g as t, y as n } from './react-runtime-CRRwjgl8.js';
import { l as r, u as i } from './ui-CQTUr4_P.js';
var a, o, s, c, l, u;
function d() {
  return (d = e(() => {
    ((a = n()),
      (o = (e) => {
        let t,
          n = () => {
            (clearTimeout(t), (t = setTimeout(e, 500)));
          };
        return (
          globalThis.addEventListener(`resize`, n),
          () => {
            (globalThis.removeEventListener(`resize`, n), clearTimeout(t));
          }
        );
      }),
      (s = () => globalThis.innerWidth),
      (c = () => 0),
      (l = (e, t) =>
        e >= 992
          ? 10
          : e >= 768
            ? 7
            : e >= 576
              ? 5
              : typeof globalThis.innerWidth == `number`
                ? 3
                : t),
      (u = (e) => {
        let t = (0, a.useSyncExternalStore)(o, s, c);
        return (0, a.useMemo)(() => l(t, e), [e, t]);
      }));
    try {
      ((u.displayName = `useVisiblePageRange`),
        (u.__docgenInfo = {
          description: ``,
          displayName: `useVisiblePageRange`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/Pagination/useVisiblePageRange.tsx`,
          methods: [],
          props: {},
          tags: {},
        }));
    } catch {}
  }))();
}
var f, p;
function m() {
  return (m = e(() => {
    (i(),
      d(),
      (f = t()),
      (p = (e) => {
        let {
            containerClassName: t = ``,
            className: n = ``,
            currentPage: i,
            totalPages: a,
            onPageChange: o,
            visiblePageRange: s = 10,
          } = e,
          c = u(s),
          l = (e) => {
            e >= 1 && e <= a && o(e);
          },
          d = () => {
            let e = [],
              t = Math.floor(c / 2),
              n = Math.max(1, i - t),
              o = Math.min(a, i + t);
            i <= t
              ? (o = Math.min(a, c))
              : i + t > a && (n = Math.max(1, a - c + 1));
            for (let t of Array.from({ length: o - n + 1 }, (e, t) => n + t))
              e.push(
                (0, f.jsx)(
                  r.Item,
                  {
                    active: t === i,
                    onClick: () => {
                      l(t);
                    },
                    'aria-label': `Page ${t}`,
                    children: t,
                  },
                  t,
                ),
              );
            return { items: e, startPage: n, endPage: o };
          };
        return (0, f.jsxs)(`nav`, {
          className: `pagination-nav`,
          'aria-labelledby': `pagination`,
          hidden: a <= 1,
          children: [
            (0, f.jsx)(`h2`, {
              id: `pagination`,
              className: `visually-hidden`,
              children: `Results page navigation`,
            }),
            (0, f.jsx)(`div`, {
              className: t,
              children: (0, f.jsxs)(r, {
                className: n,
                children: [
                  (0, f.jsx)(r.First, {
                    linkClassName: `firstpage ${d().startPage > 1 ? `` : `d-none`}`,
                    onClick: () => {
                      l(1);
                    },
                    title: `Go to first page`,
                    children: (0, f.jsx)(`i`, {
                      className: `icon icon-doublechevron-left fs-7`,
                    }),
                  }),
                  (0, f.jsx)(r.Prev, {
                    linkClassName: `prev ${i === 1 ? `d-none` : ``}`,
                    onClick: () => {
                      l(i - 1);
                    },
                    title: `Go back a page`,
                    children: (0, f.jsx)(`i`, {
                      className: `icon icon-chevron-left fs-7`,
                    }),
                  }),
                  d().items,
                  (0, f.jsx)(r.Next, {
                    linkClassName: `next ${i === a ? `d-none` : ``}`,
                    onClick: () => {
                      l(i + 1);
                    },
                    title: `Go forward a page`,
                    children: (0, f.jsx)(`i`, {
                      className: `icon icon-chevron-right fs-7`,
                    }),
                  }),
                  (0, f.jsx)(r.Last, {
                    linkClassName: `lastpage ${d().endPage < a ? `` : `d-none`}`,
                    onClick: () => {
                      l(a);
                    },
                    title: `Go to last page`,
                    children: (0, f.jsx)(`i`, {
                      className: `icon icon-doublechevron-right fs-7`,
                    }),
                  }),
                ],
              }),
            }),
            (0, f.jsx)(`p`, {
              className: `small text-center`,
              children: (0, f.jsxs)(`span`, {
                children: [`Page `, i, ` of `, a],
              }),
            }),
          ],
        });
      }));
    try {
      ((p.displayName = `Pagination`),
        (p.__docgenInfo = {
          description: `Renders page navigation controls for a paginated result set.`,
          displayName: `Pagination`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/Pagination/index.tsx`,
          methods: [],
          props: {
            containerClassName: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Pagination/types.ts`,
                  name: `CustomPaginationProps`,
                },
              ],
              description: ``,
              name: `containerClassName`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Pagination/types.ts`,
                name: `CustomPaginationProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            className: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Pagination/types.ts`,
                  name: `CustomPaginationProps`,
                },
              ],
              description: ``,
              name: `className`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Pagination/types.ts`,
                name: `CustomPaginationProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            currentPage: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Pagination/types.ts`,
                  name: `CustomPaginationProps`,
                },
              ],
              description: ``,
              name: `currentPage`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Pagination/types.ts`,
                name: `CustomPaginationProps`,
              },
              required: !0,
              tags: {},
              type: { name: `number` },
            },
            totalPages: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Pagination/types.ts`,
                  name: `CustomPaginationProps`,
                },
              ],
              description: ``,
              name: `totalPages`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Pagination/types.ts`,
                name: `CustomPaginationProps`,
              },
              required: !0,
              tags: {},
              type: { name: `number` },
            },
            onPageChange: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Pagination/types.ts`,
                  name: `CustomPaginationProps`,
                },
              ],
              description: ``,
              name: `onPageChange`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Pagination/types.ts`,
                name: `CustomPaginationProps`,
              },
              required: !0,
              tags: {},
              type: { name: `(page: number) => void` },
            },
            visiblePageRange: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Pagination/types.ts`,
                  name: `CustomPaginationProps`,
                },
              ],
              description: ``,
              name: `visiblePageRange`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Pagination/types.ts`,
                name: `CustomPaginationProps`,
              },
              required: !1,
              tags: {},
              type: { name: `number | undefined` },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
export { m as n, p as t };
