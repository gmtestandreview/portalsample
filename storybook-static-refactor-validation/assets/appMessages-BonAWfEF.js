const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      './SlateEditor-C8ELtL6K.js',
      './rolldown-runtime-DDwgbJsN.js',
      './react-runtime-CRRwjgl8.js',
      './orIfEmpty-h7FM9MxE.js',
      './PrimaryButton-CmBKod6n.js',
      './iframe-CffCyD2k.js',
      './storybook-runtime-Bcu2wW89.js',
      './preload-helper-DSb8v9u0.js',
      './components-BmzwyQv5.js',
      './chunk-DRQKCCAG-CxyyC9A8.js',
      './chunk-W22LQPXL-C_nYUnI8.js',
      './theming-B2H4q8UQ.js',
      './chunk-242VQQM5-D7x23TY9.js',
      './react-18-BH7MkBYP.js',
      './blocks-L7k6zN4Q.js',
      './chunk-QQBDHPVZ-DvhDIEj5.js',
      './react-B9xLkbvg.js',
      './chunk-UAWMPV5J-B4_PAqgC.js',
      './browser-X-SPwIES.js',
      './auth-D86Cnsxy.js',
      './iframe-ufoNZdMb.css',
      './Button-iq_MS9wY.js',
      './useHover-CgsBrvit.js',
      './ui-CQTUr4_P.js',
      './buttonClassName-D2cPXW97.js',
      './utilities-BrV7kQdP.js',
      './purify.es-BShXrkZw.js',
      './slateHtml-Cb554W1B.js',
    ]),
) => i.map((i) => d[i]);
('use client');
import { n as e, r as t } from './rolldown-runtime-DDwgbJsN.js';
import { K as n, ht as r, it as i } from './iframe-CffCyD2k.js';
import { n as a, t as o } from './preload-helper-DSb8v9u0.js';
import { c as s, g as c, p as l, y as u } from './react-runtime-CRRwjgl8.js';
import { d, t as f } from './auth-D86Cnsxy.js';
import {
  A as p,
  O as m,
  b as h,
  c as g,
  j as _,
  k as v,
  s as y,
  y as b,
} from './ui-CQTUr4_P.js';
import { n as x, t as S } from './orIfEmpty-h7FM9MxE.js';
import { n as C, t as w } from './BlockUISpinner-CYOs6fVk.js';
import { n as T, t as E } from './useHtmlTitle-BpYmpedM.js';
import { n as D, t as O } from './useBodyClass-2A_FMJQt.js';
import { i as k, s as A } from './utils-Dql9EB1N.js';
import { p as j, w as M, y as N } from './helperFunctions-o35Al9dn.js';
import { n as P, t as F } from './AppLogger-C-6zMpdQ.js';
import { n as I, t as L } from './Pagination-CNFcuQzO.js';
import { n as R, t as z } from './PaginationHeader-wEO61pRr.js';
import { i as B, n as V, r as H, t as U } from './slateHtml-Cb554W1B.js';
import { n as W, t as G } from './authenticatedClient-8sL1H35f.js';
var K = t({ default: () => Z }),
  q,
  J,
  Y,
  X,
  Z;
function Q() {
  return (Q = e(() => {
    (S(),
      f(),
      (q = u()),
      s(),
      _(),
      g(),
      v(),
      h(),
      B(),
      U(),
      E(),
      O(),
      P(),
      r(),
      W(),
      A(),
      I(),
      C(),
      R(),
      j(),
      (J = c()),
      a(),
      (Y = (0, q.lazy)(() =>
        o(
          () => import(`./SlateEditor-C8ELtL6K.js`).then((e) => (e.r(), e.n)),
          __vite__mapDeps([
            0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18,
            19, 20, 21, 22, 23, 24, 25, 26, 27,
          ]),
          import.meta.url,
        ),
      )),
      (X = 10),
      (Z = () => {
        let { accounts: e, instance: t } = d(),
          { id: r } = l(),
          [a, o] = (0, q.useState)(!1),
          [s, c] = (0, q.useState)(),
          [u, f] = (0, q.useState)(1),
          [h, g] = (0, q.useState)(1),
          [_, v] = (0, q.useState)(0),
          [S, C] = (0, q.useState)(0),
          [E, O] = (0, q.useState)(0),
          [A, j] = (0, q.useState)(n.ShowAllMessages);
        (T(`Application Messages | NMI Services portal`),
          D(`pa-application-messages`));
        let P = [{ type: `paragraph`, children: [{ text: `` }] }],
          [I, R] = (0, q.useState)(P);
        (0, q.useEffect)(() => {
          (async () => {
            o(!0);
            try {
              if (e.length > 0 && r) {
                let n = await (await G(i, e, t)).getAppMessages(r, X, u, A, r);
                (n.requestForPatternApprovalMessageDetails?.currentPage &&
                  f(n.requestForPatternApprovalMessageDetails.currentPage),
                  n.requestForPatternApprovalMessageDetails?.totalPages &&
                    g(n.requestForPatternApprovalMessageDetails.totalPages),
                  n.requestForPatternApprovalMessageDetails?.totalCount &&
                    v(n.requestForPatternApprovalMessageDetails.totalCount),
                  c(n));
              }
            } catch (e) {
              F.error(`Failed to load application messages`, e, { Id: r });
            } finally {
              o(!1);
            }
          })();
        }, [e, r, t, u, E, A]);
        let B = (e) => {
            f(e);
          },
          U = async (n) => {
            let a = V(n),
              s = N(a);
            o(!0);
            try {
              e.length > 0 &&
                r &&
                (await (await G(i, e, t)).addAppMessage(r, s),
                R(P),
                C((e) => e + 1),
                f(1),
                O((e) => e + 1));
            } catch (e) {
              F.error(`Failed to submit application message`, e, { Id: r });
            } finally {
              o(!1);
            }
          },
          W = () =>
            (0, J.jsx)(q.Suspense, {
              fallback: (0, J.jsx)(w, {
                partial: !0,
                children: (0, J.jsx)(`p`, { children: `Loading editor...` }),
              }),
              children: (0, J.jsx)(
                Y,
                {
                  value: I,
                  onSubmit: () => {
                    U(I);
                  },
                  setValue: R,
                  placeholder: `Message NMI`,
                },
                S,
              ),
            }),
          K = s?.requestForPatternApprovalMessageDetails?.items?.length,
          Z = () =>
            (0, J.jsxs)(J.Fragment, {
              children: [
                (0, J.jsx)(m, {
                  children: (0, J.jsxs)(b.Select, {
                    'aria-label': `Select your view`,
                    className: `form-select w-auto`,
                    value: A,
                    disabled: a,
                    onChange: (e) => {
                      let t = M(e.target.value);
                      (t !== void 0 && j(t), f(1), O((e) => e + 1));
                    },
                    children: [
                      (0, J.jsx)(`option`, {
                        value: n.ShowAllMessages,
                        children: `All Messages`,
                      }),
                      (0, J.jsx)(`option`, {
                        value: n.ShowNmiMessages,
                        children: `NMI Messages`,
                      }),
                      (0, J.jsx)(`option`, {
                        value: n.ShowPortalMessages,
                        children: `Portal Messages`,
                      }),
                    ],
                  }),
                }),
                (0, J.jsx)(m, {
                  className: `text-end`,
                  children: (0, J.jsx)(`span`, {
                    children:
                      !a &&
                      K !== void 0 &&
                      K > 0 &&
                      (0, J.jsx)(z, {
                        currentPage: u,
                        totalCount: _,
                        pageSize: X,
                      }),
                  }),
                }),
              ],
            }),
          Q = (e) =>
            (0, J.jsx)(`div`, {
              className: `d-flex align-items-center justify-content-center rounded-circle bg-nmi-navbar mb-3 mb-sm-0 me-3`,
              style: { width: 36, height: 36 },
              children: (0, J.jsx)(`span`, {
                className: `fs-6 capitalized text-white`,
                children: e,
              }),
            }),
          $ = (e) =>
            (0, J.jsx)(`div`, {
              className: `d-flex align-items-center justify-content-center rounded-circle bg-primary mb-3 mb-sm-0 me-3`,
              style: { width: 36, height: 36 },
              children: (0, J.jsx)(`span`, {
                className: `fs-6 capitalized text-white`,
                children: x(e, `?`),
              }),
            }),
          ee = () => {
            document
              .getElementById(`application-messages`)
              ?.scrollIntoView({ behavior: `smooth`, block: `start` });
          },
          te = (e) => {
            let t = N(e);
            return H(t);
          },
          ne = (e) =>
            e &&
            (0, J.jsxs)(J.Fragment, {
              children: [
                (0, J.jsx)(`p`, {
                  className: `mt-2 mb-0`,
                  children: `Regards,`,
                }),
                (0, J.jsx)(`p`, { className: `my-0`, children: e }),
              ],
            });
        return (0, J.jsxs)(J.Fragment, {
          children: [
            (0, J.jsx)(y, {
              id: `appl-messages-editor`,
              className: `mb-0`,
              children: W(),
            }),
            (0, J.jsx)(y, {
              id: `appl-messages-toolbar`,
              className: `align-items-center mb-4`,
              children: Z(),
            }),
            (0, J.jsx)(y, {
              id: `application-messages`,
              className: `message-items mb-4`,
              children: a
                ? (0, J.jsx)(w, {
                    partial: !0,
                    children: (0, J.jsx)(`p`, { children: `Loading...` }),
                  })
                : (0, J.jsxs)(`ol`, {
                    className: `list-unstyled`,
                    children: [
                      s &&
                        K !== void 0 &&
                        K === 0 &&
                        (0, J.jsx)(`li`, {
                          className: `text-center text-muted`,
                          children: `No messages to display`,
                        }),
                      s &&
                        K !== void 0 &&
                        K > 0 &&
                        s.requestForPatternApprovalMessageDetails?.items?.map(
                          (e) =>
                            (0, J.jsx)(
                              `li`,
                              {
                                id: e.id,
                                children: (0, J.jsx)(p, {
                                  className: `border-0 border-bottom mb-1 shadow-sm`,
                                  tabIndex: 0,
                                  children: (0, J.jsx)(p.Body, {
                                    className: `p-3 ${e.messageRead ? `read` : `unread`}`,
                                    children: (0, J.jsxs)(`div`, {
                                      className: `d-flex flex-row mb-2`,
                                      children: [
                                        (0, J.jsx)(`div`, {
                                          className: `d-flex justify-content-center justify-content-md-start mb-3 mb-md-0 `,
                                          title: e.senderName,
                                          children:
                                            e.avatar === `NMI`
                                              ? Q(e.avatar)
                                              : $(e.avatar),
                                        }),
                                        (0, J.jsxs)(`div`, {
                                          className: `flex-row flex-grow-1`,
                                          children: [
                                            (0, J.jsxs)(`p`, {
                                              className: `d-flex flex-column flex-md-row justify-content-md-between mt-2 mb-1`,
                                              children: [
                                                (0, J.jsx)(`span`, {
                                                  children: (0, J.jsx)(
                                                    `strong`,
                                                    { children: e.subject },
                                                  ),
                                                }),
                                                (0, J.jsx)(`span`, {
                                                  className: `text-end small text-muted`,
                                                  children:
                                                    !!e.messageSent &&
                                                    k(e.messageSent),
                                                }),
                                              ],
                                            }),
                                            typeof e.body == `string`
                                              ? (0, J.jsxs)(J.Fragment, {
                                                  children: [
                                                    (0, J.jsx)(`div`, {
                                                      className: `body-text`,
                                                      children: te(e.body),
                                                    }),
                                                    ne(e.footer),
                                                  ],
                                                })
                                              : (0, J.jsx)(`div`, {
                                                  className: `body-text`,
                                                  children: e.body,
                                                }),
                                          ],
                                        }),
                                      ],
                                    }),
                                  }),
                                }),
                              },
                              e.id,
                            ),
                        ),
                    ],
                  }),
            }),
            (0, J.jsx)(y, {
              children: (0, J.jsx)(m, {
                children:
                  !a &&
                  (0, J.jsx)(L, {
                    currentPage: u,
                    totalPages: h,
                    onPageChange: (e) => {
                      (B(e), ee());
                    },
                    containerClassName: `d-flex justify-content-center`,
                  }),
              }),
            }),
          ],
        });
      }));
    try {
      ((Z.displayName = `appMessages`),
        (Z.__docgenInfo = {
          description: `Displays the message history for a pattern approval application.`,
          displayName: `appMessages`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/routes/ta/manage/appMessages.tsx`,
          methods: [],
          props: {},
          tags: {},
        }));
    } catch {}
  }))();
}
export { K as n, Q as r, Z as t };
