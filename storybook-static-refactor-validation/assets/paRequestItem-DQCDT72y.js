'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import {
  H as t,
  L as n,
  P as r,
  V as i,
  c as a,
  ht as o,
  l as s,
} from './iframe-CffCyD2k.js';
import { c, f as ee, g as l, y as u } from './react-runtime-CRRwjgl8.js';
import { d as te, t as d } from './auth-D86Cnsxy.js';
import {
  A as f,
  M as p,
  N as m,
  O as h,
  c as g,
  j as _,
  k as v,
  s as y,
} from './ui-CQTUr4_P.js';
import { n as b, t as ne } from './Actions-DU-UFaIi.js';
import { n as x, t as S } from './types-Bt4vXtWh.js';
import { n as C, t as w } from './GoogleAnalytics-CLW8fd84.js';
import { n as T, t as re } from './types-DELf2zEt.js';
import { d as ie, l as E } from './notification-Cmv39Nl4.js';
import { T as D, p as O } from './helperFunctions-o35Al9dn.js';
import { n as ae, t as k } from './silentRequest-DpZYktsX.js';
import { n as A, t as oe } from './AppLogger-C-6zMpdQ.js';
import { n as j, t as se } from './ConfirmationModal-C5NVuR9e.js';
import { n as M, t as N } from './StatusPill-BOqJI86G.js';
var P, F, I, L, R;
function z() {
  return (z = e(() => {
    ((P = u()),
      c(),
      g(),
      v(),
      _(),
      m(),
      d(),
      o(),
      n(),
      M(),
      b(),
      w(),
      T(),
      j(),
      k(),
      A(),
      E(),
      x(),
      O(),
      a(),
      (F = l()),
      (I = (e) =>
        e
          ? new Date(e).toLocaleDateString(`en-AU`, {
              day: `2-digit`,
              month: `short`,
              year: `numeric`,
            })
          : ``),
      (L = (e) => typeof e == `string` && e.trim().length > 0),
      (R = ({ request: e, tab: n, setDeleteSuccess: a }) => {
        let {
            referenceId: o,
            portalReferenceId: c,
            status: l,
            title: u,
            lastUpdated: d,
            statusDetail: m,
            summary: g,
            appliedFor: _,
            assessedAs: v,
          } = e,
          b = u,
          [x, w] = (0, P.useState)(),
          [T, E] = (0, P.useState)(!1),
          { accounts: O, instance: k } = te(),
          A = [r.PaSubmitted, r.PaInProgress, r.PaOnHold, r.PaCompleted],
          j = D(l),
          M = j !== void 0 && A.includes(j),
          R = (0, P.useRef)(null),
          [z, B] = (0, P.useState)(!1),
          V = () => (e) => {
            (e.preventDefault(), L(c) && (w(c), E(!0)));
          },
          H = () => {
            E(!1);
          },
          U = async () => {
            if (!L(x)) H();
            else
              try {
                let e = new i(),
                  n = await k.acquireTokenSilent(ae(O[0]));
                (e.setAuthToken(n.accessToken),
                  await e.deleteApplication(x, {
                    applicationType: t.PatternApproval,
                  }),
                  ie({
                    message: `The draft request has been successfully deleted`,
                    severity: S.Success,
                  }),
                  H(),
                  a(!0));
              } catch (e) {
                (oe.error(`Failed to delete application: ${x}`, e), H());
              }
          },
          W = ee(),
          G = e.unreadMessageCount ?? 0,
          K = L(c) ? c : void 0,
          q = (e) => (K === void 0 ? void 0 : `/ta/${K}${e}`),
          J = (e, t = ``) => (K === void 0 ? void 0 : `${e}${K}${t}`),
          ce = q(`/manage?tab=messages`),
          Y = q(`/manage`),
          le = q(``),
          X = n === re.Drafts ? le : Y;
        function Z(e) {
          e !== void 0 && W(e);
        }
        function Q() {
          (Z(ce), C(`Application item/view messages`));
        }
        let ue = () => {
            let e = [];
            switch (j) {
              case r.PaDraft:
                e.push(
                  {
                    action: `Edit`,
                    text: `Resume application`,
                    ...s({ route: X }),
                    onClick: () => {
                      C(`Editapplication`);
                    },
                  },
                  {
                    action: `Delete`,
                    text: `Delete application`,
                    onClick: (e) => {
                      (V()(e), C(`Deleteapplication`));
                    },
                  },
                );
                break;
              case r.PaSubmitted:
              case r.PaInProgress:
              case r.PaOnHold:
              case r.PaCompleted:
                e.push(
                  {
                    action: `Edit`,
                    text: `View application details`,
                    ...s({ route: X }),
                    onClick: () => {
                      C(`Viewapplicationdetails`);
                    },
                  },
                  { action: `Messages`, text: `View messages`, onClick: Q },
                );
            }
            return e;
          },
          $ = J(`card-summary-`),
          de = z ? `` : $;
        return (0, F.jsxs)(F.Fragment, {
          children: [
            (0, F.jsx)(f, {
              ref: R,
              id: J(`RefId-`),
              className: `mb-4 p-2 shadow`,
              tabIndex: 0,
              'aria-labelledby': de,
              onFocus: () => {
                B(!0);
              },
              onBlur: () => {
                B(!1);
              },
              children: (0, F.jsxs)(f.Body, {
                children: [
                  (0, F.jsxs)(y, {
                    className: `mb-4 align-items-center`,
                    children: [
                      (0, F.jsx)(h, {
                        lg: 9,
                        children: (0, F.jsx)(`h3`, {
                          id: $,
                          className: `mb-1`,
                          children: b ? `${b} ` : `Draft request for Quote `,
                        }),
                      }),
                      (0, F.jsx)(h, {
                        lg: 2,
                        className: `py-1`,
                        'aria-hidden': !z,
                        children: (0, F.jsx)(h, {
                          className: `small d-flex justify-content-end`,
                          children: (0, F.jsx)(N, {
                            status: j ?? l ?? `Unknown status`,
                          }),
                        }),
                      }),
                      (0, F.jsx)(h, {
                        lg: 1,
                        className: `text-end`,
                        children: (0, F.jsx)(ne, {
                          ...s({ id: J(`actions-`) }),
                          as: `icon`,
                          variant: `Blue`,
                          dropDownActions: ue(),
                          align: `start`,
                          containerClassName: `dash-item-actions align-self-center`,
                          onItemClick: V(),
                        }),
                      }),
                    ],
                  }),
                  (0, F.jsx)(y, {
                    className: `-mb-3`,
                    children: (0, F.jsxs)(h, {
                      children: [
                        (0, F.jsxs)(y, {
                          children: [
                            (0, F.jsxs)(h, {
                              md: 6,
                              children: [
                                (0, F.jsx)(`p`, {
                                  className: `fw-bold small pb-0 mb-0 lh-sm`,
                                  children: `Reference ID`,
                                }),
                                (0, F.jsx)(`p`, {
                                  className: `small`,
                                  children: o,
                                }),
                              ],
                            }),
                            (0, F.jsxs)(h, {
                              md: 6,
                              children: [
                                (0, F.jsx)(`p`, {
                                  className: `fw-bold small pb-0 mb-0 lh-sm`,
                                  children: `Applied for`,
                                }),
                                (0, F.jsx)(`p`, {
                                  className: `small`,
                                  children: _,
                                }),
                              ],
                            }),
                          ],
                        }),
                        (0, F.jsxs)(y, {
                          children: [
                            (0, F.jsxs)(h, {
                              md: 6,
                              children: [
                                (0, F.jsx)(`p`, {
                                  className: `fw-bold small pb-0 mb-0 lh-sm`,
                                  children: `Last Updated`,
                                }),
                                (0, F.jsx)(`p`, {
                                  className: `small`,
                                  children: I(d),
                                }),
                              ],
                            }),
                            (0, F.jsxs)(h, {
                              md: 6,
                              children: [
                                (0, F.jsx)(`p`, {
                                  className: `fw-bold small pb-0 mb-0 lh-sm`,
                                  children: `Assessed by NMI as`,
                                }),
                                (0, F.jsx)(`p`, {
                                  className: `small`,
                                  children: v,
                                }),
                              ],
                            }),
                          ],
                        }),
                        (0, F.jsx)(y, {
                          children: (0, F.jsxs)(h, {
                            md: 12,
                            children: [
                              (0, F.jsx)(`p`, {
                                className: `fw-bold small pb-0 mb-0 lh-sm`,
                                children: `Summary of your application`,
                              }),
                              (0, F.jsx)(`p`, {
                                className: `small text-truncate text-truncate-2 lh-sm`,
                                children: g,
                              }),
                            ],
                          }),
                        }),
                        (0, F.jsx)(y, {
                          children: (0, F.jsxs)(h, {
                            md: 12,
                            children: [
                              (0, F.jsx)(`p`, {
                                className: `fw-bold small pb-0 mb-0 lh-sm`,
                                children: `Status detail`,
                              }),
                              (0, F.jsxs)(`p`, {
                                className: `small`,
                                children: [
                                  (0, F.jsx)(N, {
                                    status: j ?? l ?? `Unknown status`,
                                  }),
                                  m,
                                ],
                              }),
                            ],
                          }),
                        }),
                      ],
                    }),
                  }),
                  (0, F.jsx)(y, {
                    className: `-d-none`,
                    children: (0, F.jsxs)(h, {
                      md: !0,
                      className: `text-center`,
                      children: [
                        M
                          ? (0, F.jsx)(p, {
                              variant: `secondary`,
                              'data-testid': J(
                                `RefId-`,
                                `-view-details-button`,
                              ),
                              className: `ms-md-auto`,
                              onClick: () => {
                                (C(`Application item/view details`), Z(Y));
                              },
                              children: `View application details`,
                            })
                          : (0, F.jsx)(p, {
                              variant: `secondary`,
                              'data-testid': J(`RefId-`, `-resume-appl-button`),
                              className: `ms-md-auto`,
                              onClick: () => {
                                (C(`Application item/resume application`),
                                  Z(X));
                              },
                              children: `Resume application`,
                            }),
                        l !== r.PaDraft &&
                          (0, F.jsx)(p, {
                            onClick: () => {
                              Q();
                            },
                            type: `button`,
                            className: `btn btn-secondary ms-4`,
                            title: `${G} unread messages`,
                            children: (0, F.jsxs)(`span`, {
                              children: [
                                (0, F.jsx)(`span`, {
                                  className: `d-none d-md-inline-block`,
                                  children: `Messages `,
                                }),
                                G > 0 &&
                                  (0, F.jsxs)(F.Fragment, {
                                    children: [
                                      (0, F.jsx)(`span`, {
                                        className: `-me-md-2`,
                                        children: (0, F.jsx)(`output`, {
                                          className: `badge badge-sm rounded-pill d-inline fade show bg-dark-red text-white`,
                                          style: {
                                            fontFamily: `monospace`,
                                            top: `-10px`,
                                          },
                                          children: G,
                                        }),
                                      }),
                                      (0, F.jsx)(`span`, {
                                        className: `visually-hidden`,
                                        children: ` unread`,
                                      }),
                                    ],
                                  }),
                              ],
                            }),
                          }),
                      ],
                    }),
                  }),
                ],
              }),
            }),
            (0, F.jsx)(se, {
              closeModal: H,
              isOpen: T,
              titleText: `Confirm deletion`,
              bodyText: (0, F.jsxs)(`p`, {
                children: [
                  `Are you sure you want to delete this draft application with id: `,
                  (0, F.jsx)(`strong`, { className: `me-1`, children: c }),
                  `?`,
                ],
              }),
              onModalNo: H,
              onModalYes: () => {
                U();
              },
              noButtonTitle: `Cancel`,
              yesButtonTitle: `Yes, delete application`,
            }),
          ],
        });
      }));
    try {
      ((R.displayName = `paRequestItem`),
        (R.__docgenInfo = {
          description: `Renders a pattern approval request item with its status and actions.`,
          displayName: `paRequestItem`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/RequestList/paRequestItem.tsx`,
          methods: [],
          props: {
            request: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/RequestList/paRequestItem.tsx`,
                  name: `PaRequestItemProps`,
                },
              ],
              description: ``,
              name: `request`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/RequestList/paRequestItem.tsx`,
                name: `PaRequestItemProps`,
              },
              required: !0,
              tags: {},
              type: { name: `PatternApprovalDashboardDetailsDto` },
            },
            tab: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/RequestList/paRequestItem.tsx`,
                  name: `PaRequestItemProps`,
                },
              ],
              description: ``,
              name: `tab`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/RequestList/paRequestItem.tsx`,
                name: `PaRequestItemProps`,
              },
              required: !0,
              tags: {},
              type: {
                name: `enum`,
                raw: `DashboardTab`,
                value: [
                  {
                    value: `"drafts"`,
                    description: ``,
                    fullComment: ``,
                    tags: {},
                  },
                  {
                    value: `"requests"`,
                    description: ``,
                    fullComment: ``,
                    tags: {},
                  },
                  {
                    value: `"instruments"`,
                    description: ``,
                    fullComment: ``,
                    tags: {},
                  },
                ],
              },
            },
            setDeleteSuccess: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/RequestList/paRequestItem.tsx`,
                  name: `PaRequestItemProps`,
                },
              ],
              description: ``,
              name: `setDeleteSuccess`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/RequestList/paRequestItem.tsx`,
                name: `PaRequestItemProps`,
              },
              required: !0,
              tags: {},
              type: { name: `(success: boolean) => void` },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
export { z as n, R as t };
