'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import {
  H as t,
  V as n,
  X as r,
  c as i,
  f as a,
  ht as o,
  l as s,
  m as c,
  p as l,
  pt as u,
} from './iframe-CffCyD2k.js';
import { c as d, f, g as p, t as m, y as h } from './react-runtime-CRRwjgl8.js';
import { _ as g, d as _, g as v, t as y } from './auth-D86Cnsxy.js';
import {
  I as b,
  L as x,
  M as S,
  N as C,
  O as w,
  c as T,
  g as E,
  h as D,
  k as O,
  n as k,
  s as A,
  t as ee,
} from './ui-CQTUr4_P.js';
import { n as te, t as ne } from './types-Bt4vXtWh.js';
import { n as re, t as ie } from './NotificationMessage-D8zfEK7Q.js';
import { n as ae, t as oe } from './BlockUISpinner-CYOs6fVk.js';
import { n as se, t as ce } from './ButtonGroup-C7Ij1R8A.js';
import { n as le, t as ue } from './PrimaryButton-CmBKod6n.js';
import { n as de, t as fe } from './GoogleAnalytics-CLW8fd84.js';
import { i as j, r as pe, t as M } from './hooks-U-__0z3o.js';
import { a as me, d as he, l as N, t as P } from './notification-Cmv39Nl4.js';
import { n as F, t as I } from './silentRequest-DpZYktsX.js';
import { n as L, t as R } from './AppLogger-C-6zMpdQ.js';
import { n as ge, t as z } from './enums-Xsx6qo-J.js';
var B, V;
function _e() {
  return (_e = e(() => {
    (C(),
      le(),
      (B = p()),
      (V = (e) => {
        let { showCloseButton: t, onClose: n, onSave: r } = e;
        return (0, B.jsxs)(`div`, {
          className: `d-grid w-100 gap-3 d-md-flex justify-content-md-between`,
          children: [
            t &&
              (0, B.jsxs)(S, {
                'data-testid': `exit-portal-button`,
                onClick: n,
                variant: `tertiary`,
                className: `me-md-auto order-2 order-md-0`,
                children: [
                  (0, B.jsx)(`i`, {
                    className: `icon-close me-1`,
                    'aria-hidden': `true`,
                  }),
                  ` Cancel`,
                ],
              }),
            (0, B.jsx)(ue, {
              'data-testid': `save-button`,
              onClick: r,
              className: `ms-md-auto`,
              children: `Save and continue`,
            }),
          ],
        });
      }));
    try {
      ((V.displayName = `BranchSelectorButtons`),
        (V.__docgenInfo = {
          description: ``,
          displayName: `BranchSelectorButtons`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/modals/BranchSelectorModal/BranchSelectorButtons.tsx`,
          methods: [],
          props: {
            showCloseButton: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/modals/BranchSelectorModal/BranchSelectorButtons.tsx`,
                  name: `BranchSelectorButtonsProps`,
                },
              ],
              description: ``,
              name: `showCloseButton`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/modals/BranchSelectorModal/BranchSelectorButtons.tsx`,
                name: `BranchSelectorButtonsProps`,
              },
              required: !0,
              tags: {},
              type: { name: `boolean` },
            },
            onClose: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/modals/BranchSelectorModal/BranchSelectorButtons.tsx`,
                  name: `BranchSelectorButtonsProps`,
                },
              ],
              description: ``,
              name: `onClose`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/modals/BranchSelectorModal/BranchSelectorButtons.tsx`,
                name: `BranchSelectorButtonsProps`,
              },
              required: !0,
              tags: {},
              type: { name: `() => void` },
            },
            onSave: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/modals/BranchSelectorModal/BranchSelectorButtons.tsx`,
                  name: `BranchSelectorButtonsProps`,
                },
              ],
              description: ``,
              name: `onSave`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/modals/BranchSelectorModal/BranchSelectorButtons.tsx`,
                name: `BranchSelectorButtonsProps`,
              },
              required: !0,
              tags: {},
              type: { name: `() => void` },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
var H, ve, U;
function ye() {
  return (ye = e(() => {
    (d(),
      ae(),
      (H = p()),
      (ve = ({
        branch: e,
        index: t,
        selectedBranch: n,
        showEditColumn: r,
        onChange: i,
        onClose: a,
      }) =>
        (0, H.jsxs)(`tr`, {
          children: [
            (0, H.jsx)(`td`, {
              className: `pe-0`,
              'data-header': `Set as default`,
              children: (0, H.jsx)(`div`, {
                className: `form-field-container mb-0`,
                tabIndex: -1,
                children: (0, H.jsxs)(`div`, {
                  className: `radio-button`,
                  children: [
                    (0, H.jsx)(`input`, {
                      type: `radio`,
                      id: `branch${t}`,
                      name: `branchSelector`,
                      value: e.organisationId,
                      checked:
                        e.organisationId !== void 0 && e.organisationId === n,
                      onChange: (t) => {
                        i(
                          t,
                          e.organisationId,
                          e.name,
                          e.businessOrTradingName,
                          e.branchOrLocationName,
                          e.abn,
                          e.crmGuid,
                        );
                      },
                    }),
                    (0, H.jsx)(`label`, {
                      htmlFor: `branch${t}`,
                      className: `form-field flex-column`,
                      title: `Set as default`,
                      children: (0, H.jsx)(`span`, {
                        className: `text-break`,
                        children: e.businessListName,
                      }),
                    }),
                  ],
                }),
              }),
            }),
            (0, H.jsx)(`td`, {
              'data-header': `Location`,
              className: `text-break`,
              children: (0, H.jsx)(`span`, {
                children: [e.streetAddress?.suburb, e.streetAddress?.state]
                  .filter(Boolean)
                  .join(`, `),
              }),
            }),
            r &&
              (0, H.jsx)(`td`, {
                children: (0, H.jsx)(`span`, {
                  children:
                    e.organisationId !== void 0 &&
                    (0, H.jsx)(m, {
                      to: `/update-organisation/${e.organisationId}`,
                      onClick: a,
                      'aria-label': `Edit details for this branch/location`,
                      children: `Edit`,
                    }),
                }),
              }),
          ],
        })),
      (U = ({
        isLoading: e,
        branches: t,
        selectedBranch: n,
        showEditColumn: r,
        onChange: i,
        onClose: a,
      }) =>
        e
          ? (0, H.jsx)(
              `tbody`,
              {
                children: (0, H.jsx)(`tr`, {
                  children: (0, H.jsx)(`td`, {
                    colSpan: 3,
                    children: (0, H.jsx)(oe, {
                      partial: !0,
                      children: (0, H.jsx)(`p`, {
                        children: `Loading data...`,
                      }),
                    }),
                  }),
                }),
              },
              `tBodyKey`,
            )
          : t !== void 0 && t.length > 0
            ? (0, H.jsx)(
                `tbody`,
                {
                  children: t.map((e, t) =>
                    (0, H.jsx)(
                      ve,
                      {
                        branch: e,
                        index: t,
                        selectedBranch: n,
                        showEditColumn: r,
                        onChange: i,
                        onClose: a,
                      },
                      e.organisationId,
                    ),
                  ),
                },
                `tBodyKey`,
              )
            : (0, H.jsx)(
                `tbody`,
                {
                  children: (0, H.jsx)(`tr`, {
                    children: (0, H.jsx)(`td`, {
                      colSpan: 3,
                      children: `No branch/locations available. Please create a new one.`,
                    }),
                  }),
                },
                `tBodyKey`,
              )));
    try {
      ((U.displayName = `BranchTableBody`),
        (U.__docgenInfo = {
          description: ``,
          displayName: `BranchTableBody`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/modals/BranchSelectorModal/BranchTableBody.tsx`,
          methods: [],
          props: {
            isLoading: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/modals/BranchSelectorModal/BranchTableBody.tsx`,
                  name: `BranchTableBodyProps`,
                },
              ],
              description: ``,
              name: `isLoading`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/modals/BranchSelectorModal/BranchTableBody.tsx`,
                name: `BranchTableBodyProps`,
              },
              required: !0,
              tags: {},
              type: { name: `boolean` },
            },
            branches: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/modals/BranchSelectorModal/BranchTableBody.tsx`,
                  name: `BranchTableBodyProps`,
                },
              ],
              description: ``,
              name: `branches`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/modals/BranchSelectorModal/BranchTableBody.tsx`,
                name: `BranchTableBodyProps`,
              },
              required: !0,
              tags: {},
              type: { name: `OrganisationDto[] | undefined` },
            },
            selectedBranch: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/modals/BranchSelectorModal/BranchTableBody.tsx`,
                  name: `BranchTableBodyProps`,
                },
              ],
              description: ``,
              name: `selectedBranch`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/modals/BranchSelectorModal/BranchTableBody.tsx`,
                name: `BranchTableBodyProps`,
              },
              required: !0,
              tags: {},
              type: { name: `number | undefined` },
            },
            showEditColumn: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/modals/BranchSelectorModal/BranchTableBody.tsx`,
                  name: `BranchTableBodyProps`,
                },
              ],
              description: ``,
              name: `showEditColumn`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/modals/BranchSelectorModal/BranchTableBody.tsx`,
                name: `BranchTableBodyProps`,
              },
              required: !0,
              tags: {},
              type: { name: `boolean` },
            },
            onChange: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/modals/BranchSelectorModal/BranchTableBody.tsx`,
                  name: `BranchTableBodyProps`,
                },
              ],
              description: ``,
              name: `onChange`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/modals/BranchSelectorModal/BranchTableBody.tsx`,
                name: `BranchTableBodyProps`,
              },
              required: !0,
              tags: {},
              type: {
                name: `(_event: ChangeEvent<HTMLInputElement, Element>, branchId: number | undefined, organisationName: string | undefined, tradingName: string | undefined, branchName: string | undefined, abn: string | undefined, crmGuid: string | undefined) => void`,
              },
            },
            onClose: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/modals/BranchSelectorModal/BranchTableBody.tsx`,
                  name: `BranchTableBodyProps`,
                },
              ],
              description: ``,
              name: `onClose`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/modals/BranchSelectorModal/BranchTableBody.tsx`,
                name: `BranchTableBodyProps`,
              },
              required: !0,
              tags: {},
              type: { name: `() => void` },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
var W, G;
function be() {
  return (be = e(() => {
    (x(),
      T(),
      O(),
      (W = p()),
      (G = (e) => {
        let { showError: t } = e;
        return t
          ? (0, W.jsx)(A, {
              className: `mb-4`,
              children: (0, W.jsx)(w, {
                children: (0, W.jsxs)(b, {
                  variant: `danger`,
                  className: `d-flex`,
                  role: `alert`,
                  'aria-live': `assertive`,
                  children: [
                    (0, W.jsx)(`div`, {
                      className: `d-flex justify-content-center justify-content-md-start mb-3 mb-md-0`,
                      children: (0, W.jsx)(`div`, {
                        className: `bgCircle me-3`,
                        children: (0, W.jsx)(`i`, {
                          className: `icon-warning`,
                          'aria-hidden': `true`,
                        }),
                      }),
                    }),
                    (0, W.jsx)(`div`, {
                      children: (0, W.jsx)(`p`, {
                        className: `mb-3`,
                        children: `Error trying to save default branch/location. Try again later!`,
                      }),
                    }),
                  ],
                }),
              }),
            })
          : null;
      }));
    try {
      ((G.displayName = `SavingBranchSelectorError`),
        (G.__docgenInfo = {
          description: ``,
          displayName: `SavingBranchSelectorError`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/modals/BranchSelectorModal/SavingBranchSelectorError.tsx`,
          methods: [],
          props: {
            showError: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/modals/BranchSelectorModal/SavingBranchSelectorError.tsx`,
                  name: `SavingBranchSelectorErrorProps`,
                },
              ],
              description: ``,
              name: `showError`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/modals/BranchSelectorModal/SavingBranchSelectorError.tsx`,
                name: `SavingBranchSelectorErrorProps`,
              },
              required: !0,
              tags: {},
              type: { name: `boolean` },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
var K, q, xe, J, Y, Se, Ce;
function X() {
  return (X = e(() => {
    (T(),
      O(),
      re(),
      N(),
      (K = p()),
      (q = (e) =>
        (0, K.jsx)(K.Fragment, {
          children:
            e &&
            (0, K.jsx)(A, {
              className: `mb-4`,
              children: (0, K.jsx)(w, { children: e }),
            }),
        })),
      (xe = () => {
        let e = me();
        return e
          ? (0, K.jsx)(ie, {
              id: `notif-message-1`,
              canClose: !0,
              onClose: P,
              ...e,
            })
          : null;
      }),
      (J = (e) => e != null),
      (Y = (e) => e?.toLowerCase() ?? ``),
      (Se = (e, t, n, r, i, a) => {
        e &&
          (e.setDefaultOrganisationId(t, n),
          r !== void 0 && e.setOrganisationAndBranch(r, i ?? ``, a ?? ``));
      }),
      (Ce = (e, t, n, r, i, a) => {
        e?.details?.accountCreationCompleted ||
          (t?.setCompleted(),
          t?.setDefaultOrganisationId(n, r),
          t?.setTargetOrganisation(i ?? ``, a ?? ``));
      }));
    try {
      ((q.displayName = `showBranchModalMessage`),
        (q.__docgenInfo = {
          description: ``,
          displayName: `showBranchModalMessage`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/modals/BranchSelectorModal/branchSelectorHelpers.tsx`,
          methods: [],
          props: {},
          tags: {},
        }));
    } catch {}
    try {
      ((J.displayName = `hasDefaultOrganisationId`),
        (J.__docgenInfo = {
          description: ``,
          displayName: `hasDefaultOrganisationId`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/modals/BranchSelectorModal/branchSelectorHelpers.tsx`,
          methods: [],
          props: {},
          tags: {},
        }));
    } catch {}
    try {
      ((Y.displayName = `toSortableText`),
        (Y.__docgenInfo = {
          description: ``,
          displayName: `toSortableText`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/modals/BranchSelectorModal/branchSelectorHelpers.tsx`,
          methods: [],
          props: {},
          tags: {},
        }));
    } catch {}
  }))();
}
var Z, we;
function Te() {
  return (Te = e(() => {
    ((Z = h()),
      y(),
      M(),
      o(),
      I(),
      L(),
      X(),
      (we = () => {
        let { accounts: e, instance: t } = _(),
          n = j(),
          [i, a] = (0, Z.useState)(!1),
          [o, s] = (0, Z.useState)(!1),
          [c, l] = (0, Z.useState)(),
          [u, d] = (0, Z.useState)(),
          [f, p] = (0, Z.useState)(),
          [m, h] = (0, Z.useState)(),
          [g, v] = (0, Z.useState)(),
          [y, b] = (0, Z.useState)(),
          [x, S] = (0, Z.useState)(),
          [C, w] = (0, Z.useState)({
            key: `branchOrLocationName`,
            direction: `asc`,
          });
        return (
          (0, Z.useEffect)(() => {
            let i = !0;
            return (
              (async () => {
                if (n?.details?.abn) {
                  let o = new r(),
                    c = await t.acquireTokenSilent(F(e[0]));
                  o.setAuthToken(c.accessToken);
                  try {
                    a(!0);
                    let e = await o.getOrganisationsByABN(n.details.abn, !0);
                    if (!i) return;
                    let t = e;
                    S(t ?? []);
                    let r = t?.[0];
                    if (!r)
                      throw Error(`No branches returned for organisation`);
                    (J(n.details.defaultOrganisationId)
                      ? (l(n.details.defaultOrganisationId),
                        b(n.details.organisationCRMGuid),
                        p(n.details.trading),
                        h(n.details.branch))
                      : (l(r.organisationId),
                        p(r.businessOrTradingName),
                        h(r.branchOrLocationName),
                        v(r.abn),
                        b(r.crmGuid)),
                      d(r.name));
                  } catch (e) {
                    if (!i) return;
                    (R.error(`Failed to load branches`, e), s(!0));
                  } finally {
                    i && a(!1);
                  }
                }
              })(),
              () => {
                i = !1;
              }
            );
          }, [n, e, t, n?.details?.defaultOrganisationId]),
          {
            isModalDataLoading: i,
            hasLoadError: o,
            branches: x,
            sortConfig: C,
            sortData: (e) => {
              let t = `asc`;
              C.key === e && C.direction === `asc` && (t = `desc`);
              let n = x?.slice();
              (n?.sort((n, r) => {
                let i = Y(Reflect.get(n, e)),
                  a = Y(Reflect.get(r, e)),
                  o = i.localeCompare(a);
                return t === `asc` ? o : -o;
              }),
                S(n),
                w({ key: e, direction: t }));
            },
            handleChange: (e, t, n, r, i, a, o) => {
              (l(t), d(n), p(r), h(i), v(a), b(o));
            },
            selectedBranch: c,
            selectedOrganisation: u,
            selectedTradingName: f,
            selectedBranchName: m,
            selectedABN: g,
            selectedCRMGuid: y,
          }
        );
      }));
  }))();
}
var Ee, De;
function Oe() {
  return (Oe = e(() => {
    ((Ee = h()),
      d(),
      g(),
      y(),
      M(),
      a(),
      o(),
      I(),
      N(),
      L(),
      ge(),
      i(),
      X(),
      (De = (e, t) => {
        let [n, r] = (0, Ee.useState)(!1),
          { inProgress: i, accounts: a, instance: o } = _(),
          d = j(),
          p = pe(),
          m = c(),
          h = l(),
          g = f(),
          y = m?.branchSelectionModalMode,
          {
            selectedBranch: b,
            selectedOrganisation: x,
            selectedTradingName: S,
            selectedBranchName: C,
            selectedABN: w,
            selectedCRMGuid: T,
          } = e;
        return {
          isSaving: n,
          onContinueBranchSelectorModal: async () => {
            if (i === v.None && a.length > 0) {
              r(!0);
              let e = !1,
                n = new u(),
                i = await o.acquireTokenSilent(F(a[0]));
              n.setAuthToken(i.accessToken);
              try {
                (y === z.RFQSelectOrg
                  ? await n.setDefaultOrganisation(
                      s({ defaultOrganisationId: b, rfqId: m?.rfqId }),
                    )
                  : y === z.SelectAndEditOrg &&
                    (await n.setDefaultOrganisation(
                      s({ defaultOrganisationId: b }),
                    )),
                  Se(p, b, T, x, S, C),
                  Ce(d, p, b, T, x, w),
                  (e = y === z.RFQSelectOrg));
              } catch (e) {
                (R.error(`Failed to select organisation`, e), t(!0));
              } finally {
                (r(!1),
                  h?.setShowBranchSelector(!1),
                  P(),
                  e ? globalThis.location.reload() : g(`/`));
              }
            }
          },
        };
      }));
  }))();
}
var ke, Q, Ae;
function je() {
  return (je = e(() => {
    ((ke = h()),
      d(),
      C(),
      E(),
      T(),
      O(),
      k(),
      M(),
      a(),
      ae(),
      N(),
      ge(),
      i(),
      _e(),
      ye(),
      be(),
      Te(),
      Oe(),
      X(),
      (Q = p()),
      (Ae = () => {
        let [e, t] = (0, ke.useState)(!1),
          n = xe(),
          r = j(),
          i = c(),
          a = l(),
          {
            isModalDataLoading: o,
            hasLoadError: u,
            branches: d,
            sortConfig: f,
            sortData: p,
            handleChange: h,
            selectedBranch: g,
            selectedOrganisation: _,
            selectedTradingName: v,
            selectedBranchName: y,
            selectedABN: b,
            selectedCRMGuid: x,
          } = we(),
          { isSaving: C, onContinueBranchSelectorModal: T } = De(
            {
              selectedBranch: g,
              selectedOrganisation: _,
              selectedTradingName: v,
              selectedBranchName: y,
              selectedABN: b,
              selectedCRMGuid: x,
            },
            t,
          ),
          E = J(r?.details?.defaultOrganisationId),
          O = i?.branchSelectionModalMode,
          k = () => {
            (a?.setShowBranchSelector(!1), P());
          },
          te = (e) =>
            f.key === e
              ? f.direction === `asc`
                ? (0, Q.jsx)(`i`, {
                    className: `icon-chevron-down text-primary`,
                    'aria-hidden': `true`,
                  })
                : (0, Q.jsx)(`i`, {
                    className: `icon-chevron-up text-primary`,
                    'aria-hidden': `true`,
                  })
              : (0, Q.jsx)(`i`, {
                  className: `icon-chevron-up text-muted`,
                  'aria-hidden': `true`,
                });
        return (0, Q.jsxs)(D, {
          size: `lg`,
          ...s({
            show: i?.showBranchSelector,
            enforceFocus: i?.showBranchSelector,
          }),
          'aria-labelledby': `modal-select-branch`,
          'aria-live': `assertive`,
          tabIndex: -1,
          backdrop: `static`,
          keyboard: !1,
          'data-testid': `prompt-branchselector-modal`,
          onHide: k,
          children: [
            (0, Q.jsxs)(D.Header, {
              closeButton: E,
              children: [
                O === z.SelectAndEditOrg &&
                  (0, Q.jsx)(D.Title, {
                    id: `modal-select-branch`,
                    as: `h3`,
                    children: `Manage your branch or location `,
                  }),
                O === z.RFQSelectOrg &&
                  (0, Q.jsx)(D.Title, {
                    id: `modal-select-branch`,
                    as: `h3`,
                    children: `Change branch/location `,
                  }),
              ],
            }),
            (0, Q.jsxs)(D.Body, {
              children: [
                O === z.SelectAndEditOrg &&
                  (0, Q.jsx)(A, {
                    children: (0, Q.jsxs)(w, {
                      children: [
                        (0, Q.jsx)(`p`, {
                          children: `Branches or locations are available for your organisation and can be used to help manage NMI Services portal requests.`,
                        }),
                        (0, Q.jsx)(`p`, {
                          className: `mb-0`,
                          children: `With this interface, you can:`,
                        }),
                        (0, Q.jsxs)(`ul`, {
                          className: `mb-4`,
                          children: [
                            (0, Q.jsxs)(`li`, {
                              children: [
                                (0, Q.jsx)(`strong`, { children: `Change` }),
                                ` the currently managed branch or location`,
                              ],
                            }),
                            (0, Q.jsxs)(`li`, {
                              children: [
                                (0, Q.jsx)(`strong`, { children: `Edit` }),
                                ` details for any branch or location`,
                              ],
                            }),
                            (0, Q.jsxs)(`li`, {
                              children: [
                                (0, Q.jsx)(`strong`, { children: `Add` }),
                                ` a new branch or location`,
                              ],
                            }),
                            (0, Q.jsxs)(`li`, {
                              children: [
                                (0, Q.jsx)(`strong`, { children: `Cancel` }),
                                ` anytime without saving changes`,
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                  }),
                O === z.RFQSelectOrg &&
                  (0, Q.jsx)(A, {
                    children: (0, Q.jsx)(w, {
                      children: (0, Q.jsx)(`p`, {
                        children: (0, Q.jsx)(`strong`, {
                          children: `Select default branch or location name to manage`,
                        }),
                      }),
                    }),
                  }),
                (0, Q.jsx)(G, { showError: e || u }),
                q(n),
                (0, Q.jsx)(A, {
                  className: `mb-4`,
                  children: (0, Q.jsx)(w, {
                    children: (0, Q.jsx)(`div`, {
                      children: (0, Q.jsxs)(`fieldset`, {
                        className: `w-100`,
                        children: [
                          (0, Q.jsx)(`legend`, {
                            className: `h4 visually-hidden`,
                            children: `Select a branch or location to view currently managing, edit or add a new one for `,
                          }),
                          (0, Q.jsxs)(`p`, {
                            children: [
                              `Entity name: `,
                              (0, Q.jsx)(`strong`, { children: _ }),
                            ],
                          }),
                          (0, Q.jsxs)(ee, {
                            id: `select-org-table`,
                            'data-testid': `select-org-table`,
                            className: `table-sm table-responsive-stack small mb-0`,
                            'aria-live': `off`,
                            children: [
                              (0, Q.jsx)(`caption`, {
                                id: `caption-org-select-list`,
                                className: `visually-hidden`,
                                children: `Add, edit or choose your default branch/location from the table list for this organisation (column headers with buttons are sortable).`,
                              }),
                              (0, Q.jsx)(
                                `thead`,
                                {
                                  children: (0, Q.jsxs)(`tr`, {
                                    className: `table-active`,
                                    children: [
                                      (0, Q.jsxs)(`th`, {
                                        scope: `col`,
                                        'aria-sort':
                                          f.direction === `asc`
                                            ? `ascending`
                                            : `descending`,
                                        className: `w-50 align-middle sortable-column`,
                                        children: [
                                          (0, Q.jsx)(`span`, {
                                            className: `visually-hidden text-nowrap`,
                                            children: `Set as default`,
                                          }),
                                          (0, Q.jsxs)(S, {
                                            variant: `flat`,
                                            'data-column-index': `0`,
                                            onClick: () => {
                                              p(`businessListName`);
                                            },
                                            className: `ms-2 p-0 px-2 body-text fs-6 fw-bold`,
                                            title: `Change sort order`,
                                            children: [
                                              (0, Q.jsx)(`span`, {
                                                className: `me-2`,
                                                children: `Branch/location name`,
                                              }),
                                              (0, Q.jsx)(`span`, {
                                                className: `sort-arrow`,
                                                'aria-hidden': `true`,
                                                children:
                                                  te(`businessListName`),
                                              }),
                                            ],
                                          }),
                                        ],
                                      }),
                                      (0, Q.jsx)(`th`, {
                                        scope: `col`,
                                        className: `w-50 align-middle text-nowrap`,
                                        children: `Location`,
                                      }),
                                      O === z.SelectAndEditOrg &&
                                        (0, Q.jsx)(`th`, {
                                          scope: `col`,
                                          className: `align-middle text-nowrap`,
                                          children: (0, Q.jsx)(`span`, {
                                            className: `visually-hidden`,
                                            children: `Action`,
                                          }),
                                        }),
                                    ],
                                  }),
                                },
                                `headKeyForThead`,
                              ),
                              (0, Q.jsx)(U, {
                                isLoading: o,
                                branches: d,
                                selectedBranch: g,
                                showEditColumn: O === z.SelectAndEditOrg,
                                onChange: h,
                                onClose: k,
                              }),
                            ],
                          }),
                        ],
                      }),
                    }),
                  }),
                }),
                O === z.SelectAndEditOrg &&
                  (0, Q.jsx)(A, {
                    children: (0, Q.jsx)(w, {
                      children: (0, Q.jsxs)(m, {
                        'data-testid': `open-branch-add-button`,
                        to: `/add-branch`,
                        className: `btn btn-flat btn-tertiary`,
                        onClick: k,
                        children: [
                          (0, Q.jsx)(`i`, {
                            className: `icon-add fs-2 me-2`,
                            'aria-hidden': `true`,
                          }),
                          ` Add branch or location`,
                        ],
                      }),
                    }),
                  }),
                C &&
                  (0, Q.jsx)(oe, {
                    children: (0, Q.jsx)(`p`, { children: `Saving...` }),
                  }),
              ],
            }),
            (0, Q.jsx)(D.Footer, {
              className: `d-inline`,
              children: (0, Q.jsx)(V, {
                showCloseButton: E,
                onClose: k,
                onSave: () => void T(),
              }),
            }),
          ],
        });
      }));
  }))();
}
var $, Me, Ne, Pe;
function Fe() {
  return (Fe = e(() => {
    (y(),
      C(),
      E(),
      d(),
      a(),
      le(),
      se(),
      o(),
      I(),
      N(),
      te(),
      L(),
      fe(),
      i(),
      ($ = p()),
      (Me = (e) => {
        let { onClick: t } = e;
        return (0, $.jsx)(ue, {
          'data-testid': `save-button`,
          onClick: t,
          className: `ms-md-auto`,
          children: `Yes, delete`,
        });
      }),
      (Ne = (e) => {
        let { left: t, right: n } = e;
        return (0, $.jsx)(ce, { left: t, right: n });
      }),
      (Pe = () => {
        let e = c(),
          r = l(),
          { accounts: i, instance: a } = _(),
          o = f(),
          u = () => {
            r?.setShowRFQDeleteModal(!1, ``);
          },
          d = async () => {
            try {
              let r = new n(),
                o = await a.acquireTokenSilent(F(i[0]));
              r.setAuthToken(o.accessToken);
              let { rfqId: s } = e ?? {};
              (s !== void 0 &&
                (await r.deleteApplication(s, {
                  applicationType: t.QuoteRequest,
                }),
                he({
                  message: `The draft request has been successfully deleted`,
                  severity: ne.Success,
                })),
                u());
            } catch (t) {
              R.error(`Failed to delete application: ${e?.rfqId ?? ``}`, t);
            } finally {
              (r?.setShowRFQDeleteModal(!1, ``), o(`/`));
            }
          },
          p = () =>
            (0, $.jsx)(Me, {
              onClick: () => {
                (d(), de(`Save RFQ Delete Modal`));
              },
            }),
          m = () =>
            (0, $.jsxs)(S, {
              'data-testid': `exit-portal-button`,
              onClick: () => {
                (u(), de(`Close RFQ Delete Modal`));
              },
              variant: `tertiary`,
              className: `me-md-auto order-2 order-md-0`,
              children: [
                (0, $.jsx)(`i`, {
                  className: `icon-close me-1`,
                  'aria-hidden': `true`,
                }),
                ` Cancel`,
              ],
            });
        return (0, $.jsxs)(D, {
          size: `lg`,
          ...s({
            show: e?.showRFQDeleteModal,
            enforceFocus: e?.showRFQDeleteModal,
          }),
          'aria-labelledby': `modal-delete-rfq`,
          tabIndex: -1,
          backdrop: `static`,
          keyboard: !1,
          'aria-live': `assertive`,
          'aria-atomic': `false`,
          'data-testid': `prompt-rfqdelete-modal`,
          onHide: u,
          children: [
            (0, $.jsx)(D.Header, {
              closeButton: !0,
              children: (0, $.jsx)(D.Title, {
                id: `modal-delete-rfq`,
                as: `h3`,
                children: `Confirm deletion`,
              }),
            }),
            (0, $.jsx)(D.Body, {
              'aria-live': `assertive`,
              children: (0, $.jsxs)(`p`, {
                children: [
                  `Are you sure you want to delete this Request Ref ID `,
                  (0, $.jsx)(`strong`, { children: e?.rfqId }),
                  `? Deleting this request cannot be undone.`,
                ],
              }),
            }),
            (0, $.jsx)(D.Footer, {
              className: `d-inline`,
              children: (0, $.jsx)(Ne, { left: () => m(), right: () => p() }),
            }),
          ],
        });
      }));
  }))();
}
export { je as i, Fe as n, Ae as r, Pe as t };
