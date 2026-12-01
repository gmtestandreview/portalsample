'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { S as t, b as n, ht as r, it as i, y as a } from './iframe-CffCyD2k.js';
import { c as o, g as s, p as c, y as l } from './react-runtime-CRRwjgl8.js';
import { d as u, t as d } from './auth-D86Cnsxy.js';
import {
  M as f,
  N as p,
  O as m,
  c as h,
  k as g,
  s as _,
} from './ui-CQTUr4_P.js';
import { n as v, t as y } from './BlockUISpinner-CYOs6fVk.js';
import { n as b, t as x } from './useHtmlTitle-BpYmpedM.js';
import { n as S, t as C } from './useBodyClass-2A_FMJQt.js';
import { n as w, t as T } from './AppLogger-C-6zMpdQ.js';
import { i as E, n as D, t as O } from './formPath-cb2D5ck4.js';
import { a as k, n as A, t as j } from './utils-D9AvB0Qb.js';
import { n as M, t as N } from './authenticatedClient-8sL1H35f.js';
import { n as P, t as F } from './rhfSupportingDocuments-CIwErLQu.js';
import {
  f as I,
  n as L,
  o as R,
  r as z,
  t as B,
} from './useUploadState-CDUj4SbI.js';
function V(e) {
  let t = {},
    n = j(e) ?? [];
  return (
    n.length > 0
      ? n.forEach((e) => {
          e.path &&
            O(t, e.path) === void 0 &&
            (t = E(t, e.path, { type: `validation`, message: e.message }));
        })
      : e.path &&
        (t = E(t, e.path, { type: `validation`, message: e.message })),
    t
  );
}
function H(e, t) {
  return async (n) => {
    let r = n.saveAndExit === !0 ? e : t,
      i = await k(r, n);
    return i ? { values: {}, errors: V(i) } : { values: n, errors: {} };
  };
}
function U() {
  return (U = e(() => {
    (D(), A());
  }))();
}
var W, G, K;
function q() {
  return (q = e(() => {
    (d(),
      (W = l()),
      o(),
      p(),
      g(),
      h(),
      n(),
      r(),
      x(),
      C(),
      v(),
      M(),
      w(),
      P(),
      U(),
      R(),
      L(),
      (G = s()),
      (K = () => {
        let { accounts: e, instance: n } = u(),
          { id: r } = c(),
          [o, s] = (0, W.useState)(!1),
          [l, d] = (0, W.useState)(null),
          [p, h] = (0, W.useState)(!1),
          [g, v] = (0, W.useState)(!1),
          [x, C] = (0, W.useState)([]);
        (b(`[New certificate] (${r ?? ``}) manage | NMI Services portal`),
          S(`pa-application-manage`));
        let w = (0, W.useCallback)(
            (e) => {
              T.error(`Failed to load application documents`, e, { Id: r });
            },
            [r],
          ),
          E = (0, W.useCallback)((e) => {
            h(e.some((e) => !e.documentLocked));
          }, []),
          D = (0, W.useCallback)(
            (e, t) => ({
              ...e,
              ...(t.documentLocked === void 0
                ? {}
                : { documentLocked: t.documentLocked }),
              ...(t.documentBytes === void 0
                ? {}
                : { documentBytes: t.documentBytes }),
            }),
            [],
          ),
          {
            uploading: O,
            progress: k,
            setProgress: A,
            handleCancelFile: j,
            onUploadAttachments: M,
          } = z({
            accounts: e,
            instance: n,
            id: r,
            onUploadError: w,
            mapUploadedDocument: D,
            onAttachmentsUploaded: E,
          });
        (0, W.useEffect)(() => {
          (async () => {
            s(!0);
            try {
              if (e.length > 0 && r) {
                let t = await (await N(i, e, n)).getAppDocuments(r);
                (d(t),
                  h(t.form?.documents?.some((e) => !e.documentLocked) ?? !1));
              }
            } catch (e) {
              T.error(`Failed to load application documents`, e, { Id: r });
            } finally {
              (s(!1), v(!1));
            }
          })();
        }, [e, r, n, g]);
        let P = async (t) => {
            if (r !== void 0)
              try {
                s(!0);
                let a = await N(i, e, n),
                  o = {
                    ...t,
                    form: {
                      ...t.form,
                      documents: t.form.documents.map((e) => ({
                        ...e,
                        documentBytes: void 0,
                      })),
                    },
                  };
                (await a.commitAppDocuments(r, o), v(!0));
              } catch (e) {
                let { message: t, status: n } = B(e);
                (C([t]),
                  T.error(`Failed to load application documents`, e, {
                    Id: r,
                    Status: n,
                  }));
              } finally {
                s(!1);
              }
          },
          L = t({
            values: {
              form: {
                documents: l?.form?.documents ?? [],
                ...(l?.form?.instrumentCategory
                  ? { instrumentCategory: l.form.instrumentCategory }
                  : {}),
                ...(l?.form?.instrumentType
                  ? { instrumentType: l.form.instrumentType }
                  : {}),
              },
            },
            resolver: H(void 0, I),
          });
        return (0, G.jsx)(_, {
          className: `mb-4`,
          id: `application-documents`,
          children: (0, G.jsx)(m, {
            'aria-busy': o,
            'aria-live': `polite`,
            children: o
              ? (0, G.jsx)(y, {
                  children: (0, G.jsx)(`p`, { children: `Loading...` }),
                })
              : (0, G.jsxs)(`div`, {
                  className: `appl-items mb-5`,
                  children: [
                    (0, G.jsx)(`h2`, {
                      className: `visually-hidden`,
                      children: `Documents`,
                    }),
                    (0, G.jsxs)(a, {
                      ...L,
                      children: [
                        (0, G.jsx)(F, {
                          isSummary: !1,
                          suppressDocChanges: !0,
                          name: `form.documents`,
                          onUploadAttachment: M,
                          attachment: {
                            onUploadFiles: () => Promise.resolve([]),
                          },
                          progress: k,
                          setProgress: A,
                          uploading: O,
                          handleCancelFile: j,
                          disableUpload:
                            l?.form?.applicationStatus === `Completed` || !1,
                          externalErrors: x,
                          setExternalErrors: C,
                        }),
                        (0, G.jsx)(_, {
                          children: (0, G.jsx)(m, {
                            md: 12,
                            className: `text-end`,
                            children:
                              p &&
                              (0, G.jsx)(f, {
                                variant: `primary`,
                                onClick: (e) => {
                                  (e.preventDefault(), L.handleSubmit(P)());
                                },
                                children: `Commit`,
                              }),
                          }),
                        }),
                      ],
                    }),
                  ],
                }),
          }),
        });
      }));
    try {
      ((K.displayName = `appDocuments`),
        (K.__docgenInfo = {
          description: `Displays and manages supporting documents for a pattern approval application.`,
          displayName: `appDocuments`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/routes/ta/manage/appDocuments.tsx`,
          methods: [],
          props: {},
          tags: {},
        }));
    } catch {}
  }))();
}
export { q as n, K as t };
