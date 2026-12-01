'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { g as t, y as n } from './react-runtime-CRRwjgl8.js';
var r, i;
function a() {
  return (a = e(() => {
    ((r = (function (e) {
      return (
        (e.Completed = `Completed`),
        (e.Failed = `Failed`),
        (e.Uploading = `Uploading`),
        (e.Cancelled = `Cancelled`),
        (e.Pending = `Pending`),
        e
      );
    })({})),
      (i = (function (e) {
        return (
          (e.RequiredDoc = `Upload at least one supporting document before proceeding.`),
          (e.RequiredTag = `Select a category that best describes this document.`),
          e
        );
      })({})));
  }))();
}
var o, s, c, l, u, d;
function f() {
  return (f = e(() => {
    ((o = n()),
      a(),
      (s = t()),
      (c = (e) =>
        e < 1024
          ? `${e} B`
          : e < 1048576
            ? `${(e / 1024).toFixed(2)} KB`
            : `${(e / 1048576).toFixed(2)} MB`),
      (l = (e) =>
        Array.from(e, (e) =>
          Number(e.codePointAt(0)).toString(16).padStart(6, `0`),
        ).join(``)),
      (u = (e) => {
        let t = new Map();
        return e.map((e) => {
          let n = JSON.stringify([e.blobUrl ?? null, e.fileName ?? null]),
            r = t.get(n) ?? 0;
          return (
            t.set(n, r + 1),
            {
              file: e,
              key: `file-progress:${n}:${r}`,
              domId: `file-progress-${l(n)}-${r}`,
            }
          );
        });
      }),
      (d = ({ files: e, onCancelFile: t }) => {
        let [n, i] = (0, o.useState)(() => new Map()),
          a = u(e),
          l = (e, t, n) => {
            (i((t) => new Map(t).set(e, !0)), n(t));
          };
        return (0, s.jsx)(`ul`, {
          className: `unstyled-list mt-2 p-0`,
          children: a.map(({ file: e, key: i, domId: a }) => {
            let { fileName: o, bytesUploaded: u, totalBytes: d } = e,
              f = u !== void 0 && d !== void 0,
              p = f ? Math.round((u / d) * 100) : 0,
              m = e.status === r.Uploading || e.status === r.Pending;
            return (0, s.jsxs)(
              `li`,
              {
                className: `attachment d-flex flex-column mb-4 p-4 bg-white shadow text-body small`,
                children: [
                  (0, s.jsxs)(`div`, {
                    className: `d-flex align-items-top`,
                    children: [
                      (0, s.jsx)(`i`, {
                        className: `icon-file fs-2 me-2`,
                        'aria-hidden': `true`,
                      }),
                      (0, s.jsx)(`span`, {
                        className: `visually-hidden`,
                        children: `Uploading attachment`,
                      }),
                      (0, s.jsxs)(`div`, {
                        className: `attachment-description d-flex flex-column mb-2 ms-1 me-2 w-100`,
                        children: [
                          (0, s.jsx)(`span`, {
                            className: `attachment-name pt-0 text-left text-break`,
                            children: e.fileName,
                          }),
                          (0, s.jsx)(`span`, {
                            className: `attachment-size mt-1 fs-8 fw-normal text-left`,
                            children: f ? c(d) : ``,
                          }),
                        ],
                      }),
                      (0, s.jsx)(`div`, {
                        className: `d-flex align-items-top ms-3`,
                        children:
                          m &&
                          t &&
                          o !== void 0 &&
                          (n.get(i) === !0
                            ? (0, s.jsx)(`span`, {
                                className: `text-danger ms-2`,
                                children: `Cancelling...`,
                              })
                            : (0, s.jsxs)(`button`, {
                                type: `button`,
                                'data-testid': `cancel-button-${a}`,
                                id: `cancel-button-${a}`,
                                name: `cancel-button-${a}`,
                                title: `Cancel uploading`,
                                'aria-label': `Cancel uploading ${o}`,
                                className: `d-flex align-self-top mt-1 p-0 btn btn-flat fs-7`,
                                onClick: () => {
                                  l(i, o, t);
                                },
                                children: [
                                  (0, s.jsx)(`i`, {
                                    className: `icon-close`,
                                    'aria-hidden': `true`,
                                  }),
                                  (0, s.jsxs)(`span`, {
                                    className: `visually-hidden`,
                                    children: [`Cancel uploading `, e.fileName],
                                  }),
                                ],
                              })),
                      }),
                    ],
                  }),
                  f &&
                    (0, s.jsxs)(`div`, {
                      className: `mt-1`,
                      children: [
                        (0, s.jsxs)(`div`, {
                          className: `d-flex justify-content-between ms-1 mb-1`,
                          children: [
                            (0, s.jsxs)(`span`, {
                              className: `fs-8 text-muted`,
                              children: [c(u), ` / `, c(d)],
                            }),
                            (0, s.jsx)(`span`, {
                              className: `fs-8 text-muted`,
                              children: ` ${p}%`,
                            }),
                          ],
                        }),
                        (0, s.jsx)(`progress`, {
                          className: `w-100 rounded-pill`,
                          style: { height: 6 },
                          'aria-label':
                            o === void 0 ? `Uploading file` : `Uploading ${o}`,
                          value: p,
                          max: 100,
                        }),
                      ],
                    }),
                ],
              },
              i,
            );
          }),
        });
      }));
  }))();
}
export { a, i, f as n, r, d as t };
