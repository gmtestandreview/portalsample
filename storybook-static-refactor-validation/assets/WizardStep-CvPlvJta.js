'use client';
import { n as e, o as t } from './rolldown-runtime-DDwgbJsN.js';
import {
  C as n,
  b as r,
  c as i,
  ht as a,
  l as o,
  q as s,
  w as c,
} from './iframe-CffCyD2k.js';
import {
  c as l,
  f as u,
  g as d,
  n as f,
  t as p,
  y as m,
} from './react-runtime-CRRwjgl8.js';
import { n as h, t as g } from './types-ByCYDKcu.js';
import {
  D as _,
  E as v,
  M as y,
  N as b,
  O as x,
  c as S,
  k as C,
  s as w,
} from './ui-CQTUr4_P.js';
import { n as T, t as E } from './orIfEmpty-h7FM9MxE.js';
import { n as D, t as ee } from './types-Bt4vXtWh.js';
import { n as O, t as k } from './BlockUISpinner-CYOs6fVk.js';
import { n as te, t as A } from './PrimaryButton-CmBKod6n.js';
import {
  a as j,
  i as M,
  r as N,
  t as P,
} from './AppInsightsService-CIyiQv3p.js';
import { n as ne, t as re } from './ErrorBoundary-3Ad9KxZr.js';
import { n as ie, t as ae } from './useHtmlTitle-BpYmpedM.js';
import { n as oe, t as se } from './useBodyClass-2A_FMJQt.js';
import { n as ce, t as le } from './env-DlRr8fbY.js';
import { i as ue, r as de, t as fe } from './hooks-U-__0z3o.js';
import { d as pe, f as me, l as he } from './notification-Cmv39Nl4.js';
import { l as ge, s as _e } from './utils-Dql9EB1N.js';
import { n as ve, t as F } from './AppLogger-C-6zMpdQ.js';
import { n as ye, t as be } from './ConfirmationModal-C5NVuR9e.js';
import { n as xe, t as Se } from './GoogleAnalyticsTracker-BrPC2Ofl.js';
import { n as Ce, t as we } from './SteppedNavigation-D5kkUJLX.js';
import { n as Te, t as Ee } from './ErrorSummary-BKMdoKSQ.js';
import { n as De, t as Oe } from './RhfForm-Bx8EtA5e.js';
import { n as I, r as L } from './rhfFormApiContext-BlnJBzo9.js';
import { n as ke, t as Ae } from './FormBanner-KnPp25KL.js';
import { n as je, t as Me } from './RhfUnsavedFormPrompt-BXlfg8rr.js';
var R, Ne, z;
function Pe() {
  return (Pe = e(() => {
    ((R = m()),
      ke(),
      i(),
      (Ne = d()),
      (z = ({
        banner: e,
        showBanner: t,
        title: n,
        refTitle: r,
        subTitle: i,
        showGoToDashboardButton: a,
        discard: s,
        canSaveDraft: c,
      }) =>
        (0, R.isValidElement)(e)
          ? e
          : t
            ? (0, Ne.jsx)(Ae, {
                ...o({
                  title: n,
                  refTitle: r,
                  subTitle: i,
                  showGoToDashboardButton: a,
                  discard: s,
                }),
                showSaveAndExitButton: c ?? !0,
              })
            : null));
    try {
      ((z.displayName = `FormBannerSlot`),
        (z.__docgenInfo = {
          description: `The banner of a form. It holds no form-library state: Save and exit adapts
to the surrounding form itself.`,
          displayName: `FormBannerSlot`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/forms/FormBannerSlot/index.tsx`,
          methods: [],
          props: {
            banner: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/FormBannerSlot/index.tsx`,
                  name: `FormBannerSlotProps`,
                },
              ],
              description: `A caller-supplied banner replaces the standard one.`,
              name: `banner`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/FormBannerSlot/index.tsx`,
                name: `FormBannerSlotProps`,
              },
              required: !1,
              tags: {},
              type: { name: `ReactNode` },
            },
            showBanner: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/FormBannerSlot/index.tsx`,
                  name: `FormBannerSlotProps`,
                },
              ],
              description: ``,
              name: `showBanner`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/FormBannerSlot/index.tsx`,
                name: `FormBannerSlotProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            title: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/FormBannerSlot/index.tsx`,
                  name: `FormBannerSlotProps`,
                },
              ],
              description: ``,
              name: `title`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/FormBannerSlot/index.tsx`,
                name: `FormBannerSlotProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            refTitle: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/FormBannerSlot/index.tsx`,
                  name: `FormBannerSlotProps`,
                },
              ],
              description: ``,
              name: `refTitle`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/FormBannerSlot/index.tsx`,
                name: `FormBannerSlotProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            subTitle: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/FormBannerSlot/index.tsx`,
                  name: `FormBannerSlotProps`,
                },
              ],
              description: ``,
              name: `subTitle`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/FormBannerSlot/index.tsx`,
                name: `FormBannerSlotProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            showGoToDashboardButton: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/FormBannerSlot/index.tsx`,
                  name: `FormBannerSlotProps`,
                },
              ],
              description: ``,
              name: `showGoToDashboardButton`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/FormBannerSlot/index.tsx`,
                name: `FormBannerSlotProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            discard: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/FormBannerSlot/index.tsx`,
                  name: `FormBannerSlotProps`,
                },
              ],
              description: ``,
              name: `discard`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/FormBannerSlot/index.tsx`,
                name: `FormBannerSlotProps`,
              },
              required: !1,
              tags: {},
              type: { name: `DiscardProps | undefined` },
            },
            canSaveDraft: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/FormBannerSlot/index.tsx`,
                  name: `FormBannerSlotProps`,
                },
              ],
              description: `Shows Save and exit in the banner. Defaults to true.`,
              name: `canSaveDraft`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/FormBannerSlot/index.tsx`,
                name: `FormBannerSlotProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
var Fe, B, V;
function Ie() {
  return (Ie = e(() => {
    (E(),
      (Fe = t(m(), 1)),
      l(),
      (B = d()),
      (V = ({
        steps: e,
        currentStepIndex: t,
        title: n,
        url: r,
        className: i = ``,
      }) => {
        if (t < 1) return null;
        let a = e[t - 1];
        if (!Fe.isValidElement(a))
          throw Error(`WizardForm only accepts children of type WizardStep`);
        return (0, B.jsxs)(p, {
          'data-testid': `back-button`,
          to: `${r}${a.props.location}`,
          replace: !0,
          className: `btn btn-tertiary ${i}`,
          children: [
            (0, B.jsx)(`i`, {
              className: `icon-back me-1`,
              'aria-hidden': `true`,
            }),
            T(n, `Back`),
          ],
        });
      }));
    try {
      ((V.displayName = `PreviousStepButton`),
        (V.__docgenInfo = {
          description: ``,
          displayName: `PreviousStepButton`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/forms/WizardForm/PreviousStepButton.tsx`,
          methods: [],
          props: {
            steps: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/types.ts`,
                  name: `PreviousStepButtonProps`,
                },
              ],
              description: ``,
              name: `steps`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/types.ts`,
                name: `PreviousStepButtonProps`,
              },
              required: !0,
              tags: {},
              type: { name: `readonly WizardStepElement[]` },
            },
            currentStepIndex: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/types.ts`,
                  name: `PreviousStepButtonProps`,
                },
              ],
              description: ``,
              name: `currentStepIndex`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/types.ts`,
                name: `PreviousStepButtonProps`,
              },
              required: !0,
              tags: {},
              type: { name: `number` },
            },
            title: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/types.ts`,
                  name: `PreviousStepButtonProps`,
                },
              ],
              description: ``,
              name: `title`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/types.ts`,
                name: `PreviousStepButtonProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            url: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/types.ts`,
                  name: `PreviousStepButtonProps`,
                },
              ],
              description: ``,
              name: `url`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/types.ts`,
                name: `PreviousStepButtonProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            className: {
              defaultValue: { value: `` },
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/types.ts`,
                  name: `PreviousStepButtonProps`,
                },
              ],
              description: ``,
              name: `className`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/types.ts`,
                name: `PreviousStepButtonProps`,
              },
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
var Le, H, U;
function Re() {
  return (Re = e(() => {
    ((Le = m()),
      r(),
      E(),
      te(),
      ye(),
      I(),
      (H = d()),
      (U = ({ isFinalStep: e, title: t, confirmation: r }) => {
        let [i, a] = (0, Le.useState)(!1),
          { trigger: o } = n(),
          { submit: s } = L(),
          c = T(t, e ? `Submit` : `Save and next`);
        if (!r)
          return (0, H.jsx)(A, {
            type: `submit`,
            'data-testid': `save-and-next-button`,
            className: `ms-md-auto`,
            children: c,
          });
        let l = async () => {
          (await o()) ? a(!0) : await s(`next`);
        };
        return (0, H.jsxs)(H.Fragment, {
          children: [
            (0, H.jsx)(be, {
              isOpen: i,
              closeModal: () => {
                a(!1);
              },
              onModalNo: () => {},
              onModalYes: () => {
                s(`next`);
              },
              titleText: r.modalTitle ?? r.titleText ?? ``,
              bodyText: r.modalBodyText ?? r.bodyText ?? ``,
              noButtonTitle: r.noButtonTitle ?? `No`,
              yesButtonTitle: r.yesButtonTitle ?? `Yes`,
            }),
            (0, H.jsx)(A, {
              type: `button`,
              'data-testid': `save-and-next-button`,
              onClick: () => {
                l();
              },
              className: `ms-md-auto`,
              children: c,
            }),
          ],
        });
      }));
    try {
      ((U.displayName = `RhfNextStepButton`),
        (U.__docgenInfo = {
          description: ``,
          displayName: `RhfNextStepButton`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/forms/WizardForm/RhfNextStepButton.tsx`,
          methods: [],
          props: {
            isFinalStep: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/RhfNextStepButton.tsx`,
                  name: `TypeLiteral`,
                },
              ],
              description: ``,
              name: `isFinalStep`,
              required: !0,
              tags: {},
              type: { name: `boolean` },
            },
            title: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/RhfNextStepButton.tsx`,
                  name: `TypeLiteral`,
                },
              ],
              description: ``,
              name: `title`,
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            confirmation: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/RhfNextStepButton.tsx`,
                  name: `TypeLiteral`,
                },
              ],
              description: ``,
              name: `confirmation`,
              required: !1,
              tags: {},
              type: { name: `ModalProps | undefined` },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
var W;
function G() {
  return (G = e(() => {
    W = (function (e) {
      return ((e[(e.Load = 0)] = `Load`), (e[(e.Update = 1)] = `Update`), e);
    })({});
  }))();
}
function ze(e) {
  if (typeof e != `object` || !e) return !1;
  let t = e;
  if (t.headers === null || typeof t.headers != `object`) return !1;
  let n = t.headers;
  return (
    typeof n.server == `string` &&
    n.server.startsWith(`Microsoft-Azure-Application-Gateway`)
  );
}
function Be() {
  return (Be = e(() => {}))();
}
function Ve(e, t, n) {
  return t.title?.includes(`No third-party access`)
    ? { kind: `noThirdPartyAccess` }
    : n === W.Update && ze(e)
      ? { kind: `wafViolation`, details: t }
      : { kind: `serverError`, details: t };
}
function He(e, t, n) {
  let r = e;
  if (t && r.status) {
    let e = t(r.status, n);
    if (e) return { kind: `redirect`, location: e };
  }
  return r.status === g.NotFound
    ? { kind: `notFound` }
    : r.status === 401 || r.status === g.Gone
      ? { kind: `gone` }
      : r.status === g.Forbidden
        ? Ve(e, r, n)
        : r.status === g.Conflict
          ? { kind: `concurrency`, details: r }
          : n === W.Load
            ? e.name === `AbortError`
              ? { kind: `none` }
              : { kind: `loading` }
            : { kind: `serverError`, details: r };
}
function Ue() {
  return (Ue = e(() => {
    (h(), Be(), G());
  }))();
}
var K, q;
function We() {
  return (We = e(() => {
    ((K = (e) => {
      let t = Reflect.getPrototypeOf(e);
      return t === Object.prototype || t === null;
    }),
      (q = (e, t) => {
        if (
          e === t ||
          (typeof e == `number` &&
            typeof t == `number` &&
            Number.isNaN(e) &&
            Number.isNaN(t))
        )
          return !0;
        if (e instanceof Date || t instanceof Date) {
          if (!(e instanceof Date && t instanceof Date)) return !1;
          let n = e.getTime(),
            r = t.getTime();
          return n === r || (Number.isNaN(n) && Number.isNaN(r));
        }
        if (e === null || t === null || e === void 0 || t === void 0) return !1;
        if (Array.isArray(e) || Array.isArray(t))
          return (
            Array.isArray(e) &&
            Array.isArray(t) &&
            e.length === t.length &&
            e.every((e, n) => q(e, t.at(n)))
          );
        if (typeof e != `object` || typeof t != `object` || !K(e) || !K(t))
          return !1;
        let n = Object.keys(e),
          r = Object.keys(t);
        return (
          n.length === r.length &&
          n.every(
            (n) =>
              Object.prototype.hasOwnProperty.call(t, n) &&
              q(Reflect.get(e, n), Reflect.get(t, n)),
          )
        );
      }));
  }))();
}
var J, Ge, Ke, qe;
function Je() {
  return (Je = e(() => {
    (E(),
      (J = m()),
      l(),
      j(),
      G(),
      Ue(),
      a(),
      _e(),
      he(),
      D(),
      fe(),
      ce(),
      ve(),
      We(),
      (Ge = (e) => {
        if (typeof e != `object` || !e || !(`baseUrl` in e)) return;
        let t = e.baseUrl;
        return typeof t == `string` ? t : void 0;
      }),
      (Ke = (e, t) => {
        let {
            stepStatuses: n,
            loadStepValues: r,
            locationAfterExit: i,
            locationOnCompletion: a,
            currentStepIndex: o,
            allSteps: c,
            url: l,
            onSaveAndExit: d,
            onSaveAndNext: f,
            getRedirectionLocationOnError: p,
            discard: m,
          } = e,
          h = u(),
          g = ue(),
          _ = de(),
          v = (0, J.useRef)(null),
          y = (0, J.useRef)(r),
          b = (0, J.useRef)(p);
        ((0, J.useEffect)(() => {
          y.current = r;
        }, [r]),
          (0, J.useEffect)(() => {
            b.current = p;
          }, [p]));
        let x = () => {
            let e = new AbortController();
            v.current = e;
          },
          [S, C] = (0, J.useState)({ ...t }),
          [w, E] = (0, J.useState)(!0),
          [D, O] = (0, J.useState)({ kind: `none` }),
          [k, te] = (0, J.useState)(o);
        k !== o && (te(o), O({ kind: `none` }));
        let A = (0, J.useCallback)(async () => {
          try {
            x();
            let e = await y.current(v.current?.signal);
            C(ge(e.stepValues));
          } catch (e) {
            let t = e;
            F.error(`Could not load data for form step.`, t);
            let n = e;
            (F.trace(`Could not load data for form step.`, M.Error, {
              problemDetails: n,
              err: t,
            }),
              O(He(e, b.current, W.Load)),
              F.error(`Failed to Load step values`, t));
          } finally {
            E(!1);
          }
        }, []);
        ((0, J.useEffect)(() => {
          A();
        }, [o, A]),
          (0, J.useEffect)(() => {
            D.kind === `concurrency` && A();
          }, [D.kind, A]),
          (0, J.useEffect)(() => {
            D.kind === `noThirdPartyAccess` &&
              (pe({
                message: `You no longer have access to the records for ${g?.details?.targetOrganisation?.targetOrganisationName ?? ``}. Your changes have not been saved.`,
                severity: ee.Error,
              }),
              _ &&
                _.setTargetOrganisation(
                  g?.details?.abn ?? ``,
                  g?.details?.organisation ?? ``,
                ));
          }, [
            _,
            g?.details?.abn,
            g?.details?.organisation,
            g?.details?.targetOrganisation?.targetOrganisationName,
            D.kind,
          ]),
          (0, J.useEffect)(() => {
            D.kind === `gone` &&
              (me({
                message: `You currently do not have access. Please sign in again.`,
                severity: ee.Error,
              }),
              globalThis.location.replace(`/sign-out`));
          }, [D.kind]));
        let j = o < c.length - 1 && c.at(o + 1),
          N = (e, t) =>
            t && l !== t
              ? h(`${t}${e.props.location}`, { replace: !0 })
              : h(`${l}${e.props.location}`),
          P = (e, t) => {
            F.error(t, e, { stepIndex: o });
            let n = e;
            (F.trace(t, M.Error, {
              stepIndex: o,
              problemDetails: { status: n.status, title: n.title },
            }),
              O(He(e, b.current, W.Update)));
          };
        return {
          isLoading: w,
          stepValues: S,
          errorState: D,
          view: qe({
            errorState: D,
            isLoading: w,
            currentStepIndex: o,
            stepStatuses: n,
            allSteps: c,
            url: l,
          }),
          submitStep: async (e) => {
            if (f) {
              (x(), O({ kind: `none` }));
              try {
                let t = !q(S, e),
                  r = await f(e, t, v.current?.signal),
                  i = n.at(o);
                (i !== void 0 && n.splice(o, 1, { ...i, status: s.Completed }),
                  j ? N(j, Ge(r)) : h(a));
              } catch (e) {
                P(e, `Could not submit form step.`);
              }
            }
          },
          saveAndExitStep: async (e) => {
            if (d) {
              (x(), O({ kind: `none` }));
              try {
                let t = !q(S, e);
                (await d(e, t, v.current?.signal), h(T(i, `/`)));
              } catch (e) {
                P(e, `Could not save form step.`);
              }
            } else h(T(i, `/`));
          },
          cancel: () => {
            (m?.onDiscard && m.onDiscard(), m?.onCancel && m.onCancel());
            let e = m?.locationOnDiscard;
            e?.startsWith(`https://`)
              ? globalThis.location.replace(le.VITE_EXTERNAL_REDIRECT_URL)
              : h(T(m?.locationOnCancel, T(e, `/`)));
          },
        };
      }),
      (qe = ({
        errorState: e,
        isLoading: t,
        currentStepIndex: n,
        stepStatuses: r,
        allSteps: i,
        url: a,
      }) => {
        if (e.kind === `redirect`) return { kind: `navigate`, to: e.location };
        if (e.kind === `notFound`)
          return { kind: `navigate`, to: `/not-found` };
        if (e.kind === `loading`)
          return { kind: `navigate`, to: `/server-error` };
        if (e.kind === `noThirdPartyAccess`)
          return { kind: `navigate`, to: `/dashboard` };
        if (e.kind === `gone`) return { kind: `blank` };
        if (!t && n > 0) {
          let e = r.findIndex((e) => e.status !== s.Completed);
          if (e !== -1 && e < n)
            return {
              kind: `navigate`,
              to: [a, i.at(e)?.props.location].join(``),
            };
        }
        return { kind: `form` };
      }));
  }))();
}
var Y, Ye, Xe, X;
function Ze() {
  return (Ze = e(() => {
    (l(),
      b(),
      C(),
      _(),
      S(),
      r(),
      a(),
      i(),
      O(),
      Ce(),
      se(),
      ae(),
      Te(),
      Pe(),
      De(),
      I(),
      je(),
      Ie(),
      Re(),
      Je(),
      (Y = d()),
      (Ye = ({ isLoading: e }) => {
        let { isSubmitting: t } = c();
        return (0, Y.jsxs)(Y.Fragment, {
          children: [
            t &&
              (0, Y.jsx)(k, {
                children: (0, Y.jsx)(`p`, { children: `Saving...` }),
              }),
            e &&
              (0, Y.jsx)(k, {
                children: (0, Y.jsx)(`p`, { children: `Loading...` }),
              }),
          ],
        });
      }),
      (Xe = ({ step: e, errorState: t, cancel: n }) => {
        let { onFormSubmit: r } = L(),
          {
            allSteps: i,
            currentStepIndex: a,
            stepStatuses: c,
            url: l,
            title: u,
            isSummaryPage: d,
            previousButtonTitle: f,
            nextButtonTitle: p,
            lastStepNextButtonTitle: m,
            showSaveAndNextButton: h,
            confirmationOnSubmission: g,
            discard: _,
          } = e,
          b = `details` in t ? t.details : void 0,
          S = a === i.length - 1;
        return (0, Y.jsx)(v, {
          fluid: !0,
          id: `main`,
          role: `main`,
          className: `px-0`,
          tabIndex: -1,
          children: (0, Y.jsxs)(v, {
            className: `py-5`,
            children: [
              (0, Y.jsx)(w, {
                children:
                  i.length > 1 &&
                  (0, Y.jsx)(we, {
                    id: `wizard-stepper-id`,
                    activeStep: a,
                    steps: i.map((e, t) => ({
                      completed: c.at(t)?.status === s.Completed,
                      path: `${l}${e.props.location}`,
                      title: e.props.title,
                    })),
                  }),
              }),
              (0, Y.jsx)(w, {
                className: `mb-5`,
                children: (0, Y.jsxs)(x, {
                  sm: 12,
                  md: 10,
                  lg: 8,
                  className: `mx-auto`,
                  children: [
                    (0, Y.jsx)(`h1`, {
                      id: `page-title`,
                      tabIndex: -1,
                      children: u,
                    }),
                    !d &&
                      (0, Y.jsx)(`p`, {
                        id: `form-inst`,
                        className: `visually-hidden`,
                        children: `Form instructions: All form fields are required unless marked optional.`,
                      }),
                    (0, Y.jsx)(Ee, {
                      prefixToRemove: `formStep.`,
                      isWafViolation: t.kind === `wafViolation`,
                      ...o({ serverErrors: b, disableLinkedError: d }),
                    }),
                    (0, Y.jsxs)(`form`, {
                      'data-testid': `form`,
                      onSubmit: r,
                      autoComplete: `off`,
                      children: [
                        i.at(a),
                        (0, Y.jsxs)(`div`, {
                          className: `mt-5 d-grid w-100 gap-3 d-md-flex justify-content-md-between`,
                          children: [
                            (0, Y.jsx)(V, {
                              currentStepIndex: a,
                              steps: i,
                              ...o({ title: f }),
                              url: l,
                              className: `me-md-auto order-2 order-md-0`,
                            }),
                            _?.showCancelButton &&
                              (0, Y.jsxs)(y, {
                                type: `button`,
                                'data-testid': `cancel-button`,
                                onClick: n,
                                variant: `tertiary`,
                                className: `me-md-auto order-2 order-md-0`,
                                children: [
                                  (0, Y.jsx)(`i`, {
                                    className: `icon-close me-1`,
                                    'aria-hidden': `true`,
                                  }),
                                  _.cancelButtonTitle,
                                ],
                              }),
                            h !== !1 &&
                              (0, Y.jsx)(U, {
                                isFinalStep: S,
                                ...o({
                                  title: S ? m : p,
                                  confirmation: S ? g : void 0,
                                }),
                              }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              }),
            ],
          }),
        });
      }),
      (X = (e) => {
        let {
            initialValues: t,
            allSteps: n,
            currentStepIndex: r,
            url: i,
            location: a,
            validateHard: s,
            validateSoft: c,
            hidingFields: l,
            bannerTitle: u,
            bannerRefTitle: d,
            bannerSubTitle: p,
            canSaveDraft: m,
            showBanner: h,
            showGoToDashboardButton: g,
            discard: _,
          } = e,
          v = n.length > 1 ? `Step ${r + 1}: ` : ``;
        (ie(`${v}${u ?? ``} | NMI Services portal`), oe(`wizard`));
        let {
          isLoading: y,
          stepValues: b,
          errorState: x,
          view: S,
          submitStep: C,
          saveAndExitStep: w,
          cancel: T,
        } = Ke(e, t);
        return S.kind === `navigate`
          ? (0, Y.jsx)(f, { to: S.to })
          : S.kind === `blank`
            ? null
            : (0, Y.jsxs)(Oe, {
                initialValues: b,
                onSubmit: C,
                onSaveAndExit: w,
                ...o({ validateHard: s, validateSoft: c, hidingFields: l }),
                children: [
                  (0, Y.jsx)(z, {
                    showBanner: h !== !1,
                    title: u,
                    refTitle: d,
                    subTitle: p,
                    canSaveDraft: m,
                    showGoToDashboardButton: g,
                    discard: _,
                  }),
                  (0, Y.jsx)(Ye, { isLoading: y }),
                  (0, Y.jsx)(Me, { path: `${i}${a}` }),
                  (0, Y.jsx)(Xe, { step: e, errorState: x, cancel: T }),
                ],
              });
      }));
    try {
      ((X.displayName = `RhfWizardRoutedStep`),
        (X.__docgenInfo = {
          description: ``,
          displayName: `RhfWizardRoutedStep`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/forms/WizardForm/RhfWizardRoutedStep.tsx`,
          methods: [],
          props: {
            title: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/RhfWizardRoutedStep.tsx`,
                  name: `RhfWizardRoutedStepProps`,
                },
              ],
              description: ``,
              name: `title`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/RhfWizardRoutedStep.tsx`,
                name: `RhfWizardRoutedStepProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            location: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/RhfWizardRoutedStep.tsx`,
                  name: `RhfWizardRoutedStepProps`,
                },
              ],
              description: ``,
              name: `location`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/RhfWizardRoutedStep.tsx`,
                name: `RhfWizardRoutedStepProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            initialValues: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/RhfWizardRoutedStep.tsx`,
                  name: `RhfWizardRoutedStepProps`,
                },
              ],
              description: ``,
              name: `initialValues`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/RhfWizardRoutedStep.tsx`,
                name: `RhfWizardRoutedStepProps`,
              },
              required: !0,
              tags: {},
              type: { name: `FormValues` },
            },
            validateHard: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/RhfWizardRoutedStep.tsx`,
                  name: `RhfWizardRoutedStepProps`,
                },
              ],
              description: ``,
              name: `validateHard`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/RhfWizardRoutedStep.tsx`,
                name: `RhfWizardRoutedStepProps`,
              },
              required: !1,
              tags: {},
              type: { name: `ValidationSchema | undefined` },
            },
            validateSoft: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/RhfWizardRoutedStep.tsx`,
                  name: `RhfWizardRoutedStepProps`,
                },
              ],
              description: ``,
              name: `validateSoft`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/RhfWizardRoutedStep.tsx`,
                name: `RhfWizardRoutedStepProps`,
              },
              required: !1,
              tags: {},
              type: { name: `ValidationSchema | undefined` },
            },
            hidingFields: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/RhfWizardRoutedStep.tsx`,
                  name: `RhfWizardRoutedStepProps`,
                },
              ],
              description: ``,
              name: `hidingFields`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/RhfWizardRoutedStep.tsx`,
                name: `RhfWizardRoutedStepProps`,
              },
              required: !1,
              tags: {},
              type: { name: `Hideable<Partial<T>, Partial<T>> | undefined` },
            },
            bannerTitle: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/RhfWizardRoutedStep.tsx`,
                  name: `RhfWizardRoutedStepProps`,
                },
              ],
              description: ``,
              name: `bannerTitle`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/RhfWizardRoutedStep.tsx`,
                name: `RhfWizardRoutedStepProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            bannerRefTitle: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/RhfWizardRoutedStep.tsx`,
                  name: `RhfWizardRoutedStepProps`,
                },
              ],
              description: ``,
              name: `bannerRefTitle`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/RhfWizardRoutedStep.tsx`,
                name: `RhfWizardRoutedStepProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            bannerSubTitle: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/RhfWizardRoutedStep.tsx`,
                  name: `RhfWizardRoutedStepProps`,
                },
              ],
              description: ``,
              name: `bannerSubTitle`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/RhfWizardRoutedStep.tsx`,
                name: `RhfWizardRoutedStepProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            canSaveDraft: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/RhfWizardRoutedStep.tsx`,
                  name: `RhfWizardRoutedStepProps`,
                },
              ],
              description: ``,
              name: `canSaveDraft`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/RhfWizardRoutedStep.tsx`,
                name: `RhfWizardRoutedStepProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            showGoToDashboardButton: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/RhfWizardRoutedStep.tsx`,
                  name: `RhfWizardRoutedStepProps`,
                },
              ],
              description: ``,
              name: `showGoToDashboardButton`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/RhfWizardRoutedStep.tsx`,
                name: `RhfWizardRoutedStepProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            showBanner: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/RhfWizardRoutedStep.tsx`,
                  name: `RhfWizardRoutedStepProps`,
                },
              ],
              description: ``,
              name: `showBanner`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/RhfWizardRoutedStep.tsx`,
                name: `RhfWizardRoutedStepProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            isSummaryPage: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/RhfWizardRoutedStep.tsx`,
                  name: `RhfWizardRoutedStepProps`,
                },
              ],
              description: ``,
              name: `isSummaryPage`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/RhfWizardRoutedStep.tsx`,
                name: `RhfWizardRoutedStepProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            showSaveAndNextButton: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/RhfWizardRoutedStep.tsx`,
                  name: `RhfWizardRoutedStepProps`,
                },
              ],
              description: ``,
              name: `showSaveAndNextButton`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/RhfWizardRoutedStep.tsx`,
                name: `RhfWizardRoutedStepProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            confirmationOnSubmission: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/RhfWizardRoutedStep.tsx`,
                  name: `RhfWizardRoutedStepProps`,
                },
              ],
              description: ``,
              name: `confirmationOnSubmission`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/RhfWizardRoutedStep.tsx`,
                name: `RhfWizardRoutedStepProps`,
              },
              required: !1,
              tags: {},
              type: { name: `ModalProps | undefined` },
            },
            previousButtonTitle: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/RhfWizardRoutedStep.tsx`,
                  name: `RhfWizardRoutedStepProps`,
                },
              ],
              description: ``,
              name: `previousButtonTitle`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/RhfWizardRoutedStep.tsx`,
                name: `RhfWizardRoutedStepProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            nextButtonTitle: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/RhfWizardRoutedStep.tsx`,
                  name: `RhfWizardRoutedStepProps`,
                },
              ],
              description: ``,
              name: `nextButtonTitle`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/RhfWizardRoutedStep.tsx`,
                name: `RhfWizardRoutedStepProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            lastStepNextButtonTitle: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/RhfWizardRoutedStep.tsx`,
                  name: `RhfWizardRoutedStepProps`,
                },
              ],
              description: ``,
              name: `lastStepNextButtonTitle`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/RhfWizardRoutedStep.tsx`,
                name: `RhfWizardRoutedStepProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            stepStatuses: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/wizardStepContracts.ts`,
                  name: `WizardStepControllerOptions`,
                },
              ],
              description: ``,
              name: `stepStatuses`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/wizardStepContracts.ts`,
                name: `WizardStepControllerOptions`,
              },
              required: !0,
              tags: {},
              type: { name: `FormStepStatusDto[]` },
            },
            loadStepValues: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/wizardStepContracts.ts`,
                  name: `WizardStepControllerOptions`,
                },
              ],
              description: ``,
              name: `loadStepValues`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/wizardStepContracts.ts`,
                name: `WizardStepControllerOptions`,
              },
              required: !0,
              tags: {},
              type: { name: `WizardStepLoader<T>` },
            },
            onSaveAndNext: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/wizardStepContracts.ts`,
                  name: `WizardStepControllerOptions`,
                },
              ],
              description: ``,
              name: `onSaveAndNext`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/wizardStepContracts.ts`,
                name: `WizardStepControllerOptions`,
              },
              required: !1,
              tags: {},
              type: { name: `WizardStepSaver<T> | undefined` },
            },
            onSaveAndExit: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/wizardStepContracts.ts`,
                  name: `WizardStepControllerOptions`,
                },
              ],
              description: ``,
              name: `onSaveAndExit`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/wizardStepContracts.ts`,
                name: `WizardStepControllerOptions`,
              },
              required: !1,
              tags: {},
              type: { name: `WizardStepSaver<T> | undefined` },
            },
            getRedirectionLocationOnError: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/wizardStepContracts.ts`,
                  name: `WizardStepControllerOptions`,
                },
              ],
              description: ``,
              name: `getRedirectionLocationOnError`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/wizardStepContracts.ts`,
                name: `WizardStepControllerOptions`,
              },
              required: !1,
              tags: {},
              type: {
                name: `((errorCode: number, errorType: ErrorType) => string | undefined) | undefined`,
              },
            },
            discard: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/wizardStepContracts.ts`,
                  name: `WizardStepControllerOptions`,
                },
              ],
              description: ``,
              name: `discard`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/wizardStepContracts.ts`,
                name: `WizardStepControllerOptions`,
              },
              required: !1,
              tags: {},
              type: { name: `DiscardProps | undefined` },
            },
            url: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/wizardStepContracts.ts`,
                  name: `WizardStepControllerOptions`,
                },
              ],
              description: ``,
              name: `url`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/wizardStepContracts.ts`,
                name: `WizardStepControllerOptions`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            currentStepIndex: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/wizardStepContracts.ts`,
                  name: `WizardStepControllerOptions`,
                },
              ],
              description: ``,
              name: `currentStepIndex`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/wizardStepContracts.ts`,
                name: `WizardStepControllerOptions`,
              },
              required: !0,
              tags: {},
              type: { name: `number` },
            },
            allSteps: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/wizardStepContracts.ts`,
                  name: `WizardStepControllerOptions`,
                },
              ],
              description: ``,
              name: `allSteps`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/wizardStepContracts.ts`,
                name: `WizardStepControllerOptions`,
              },
              required: !0,
              tags: {},
              type: { name: `readonly WizardStepElement[]` },
            },
            locationAfterExit: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/wizardStepContracts.ts`,
                  name: `WizardStepControllerOptions`,
                },
              ],
              description: ``,
              name: `locationAfterExit`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/wizardStepContracts.ts`,
                name: `WizardStepControllerOptions`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            locationOnCompletion: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/wizardStepContracts.ts`,
                  name: `WizardStepControllerOptions`,
                },
              ],
              description: ``,
              name: `locationOnCompletion`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/wizardStepContracts.ts`,
                name: `WizardStepControllerOptions`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
var Z, Q;
function $() {
  return ($ = e(() => {
    (ne(),
      N(),
      xe(),
      (Z = d()),
      (Q = (e) => {
        let { children: t } = e;
        return (0, Z.jsx)(re, {
          appInsights: P.reactPlugin,
          children: (0, Z.jsx)(Se, {
            anonymiseIp: !1,
            testMode: !1,
            sendPageView: !0,
            children: t,
          }),
        });
      }));
    try {
      ((Q.displayName = `WizardStep`),
        (Q.__docgenInfo = {
          description: ``,
          displayName: `WizardStep`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/forms/WizardForm/WizardStep.tsx`,
          methods: [],
          props: {
            title: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/types.ts`,
                  name: `WizardStepProps`,
                },
              ],
              description: ``,
              name: `title`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/types.ts`,
                name: `WizardStepProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            location: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/types.ts`,
                  name: `WizardStepProps`,
                },
              ],
              description: ``,
              name: `location`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/types.ts`,
                name: `WizardStepProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            initialValues: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/types.ts`,
                  name: `WizardStepProps`,
                },
              ],
              description: ``,
              name: `initialValues`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/types.ts`,
                name: `WizardStepProps`,
              },
              required: !0,
              tags: {},
              type: { name: `InitialValue<T>` },
            },
            isSummaryPage: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/types.ts`,
                  name: `WizardStepProps`,
                },
              ],
              description: ``,
              name: `isSummaryPage`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/types.ts`,
                name: `WizardStepProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            getRedirectionLocationOnError: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/types.ts`,
                  name: `WizardStepProps`,
                },
              ],
              description: ``,
              name: `getRedirectionLocationOnError`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/types.ts`,
                name: `WizardStepProps`,
              },
              required: !1,
              tags: {},
              type: {
                name: `((errorCode: number, errorType: ErrorType) => string | undefined) | undefined`,
              },
            },
            discard: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/types.ts`,
                  name: `WizardStepProps`,
                },
              ],
              description: ``,
              name: `discard`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/types.ts`,
                name: `WizardStepProps`,
              },
              required: !1,
              tags: {},
              type: { name: `DiscardProps | undefined` },
            },
            onSaveAndExit: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/types.ts`,
                  name: `WizardStepProps`,
                },
              ],
              description: ``,
              name: `onSaveAndExit`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/types.ts`,
                name: `WizardStepProps`,
              },
              required: !1,
              tags: {},
              type: {
                name: `((values: T, isDirty: boolean, abortSignal?: AbortSignal | undefined) => Promise<unknown> | undefined) | undefined`,
              },
            },
            onSaveAndNext: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/types.ts`,
                  name: `WizardStepProps`,
                },
              ],
              description: ``,
              name: `onSaveAndNext`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/types.ts`,
                name: `WizardStepProps`,
              },
              required: !1,
              tags: {},
              type: {
                name: `((values: T, isDirty: boolean, abortSignal?: AbortSignal | undefined) => Promise<unknown> | undefined) | undefined`,
              },
            },
            stepStatuses: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/types.ts`,
                  name: `WizardStepProps`,
                },
              ],
              description: ``,
              name: `stepStatuses`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/types.ts`,
                name: `WizardStepProps`,
              },
              required: !0,
              tags: {},
              type: { name: `FormStepStatusDto[]` },
            },
            loadStepValues: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/types.ts`,
                  name: `WizardStepProps`,
                },
              ],
              description: ``,
              name: `loadStepValues`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/types.ts`,
                name: `WizardStepProps`,
              },
              required: !0,
              tags: {},
              type: {
                name: `(abortSignal?: AbortSignal | undefined) => WizardFormStepValues<T> | Promise<WizardFormStepValues<T>>`,
              },
            },
            validateHard: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/types.ts`,
                  name: `WizardStepProps`,
                },
              ],
              description: ``,
              name: `validateHard`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/types.ts`,
                name: `WizardStepProps`,
              },
              required: !1,
              tags: {},
              type: { name: `ValidationSchema | undefined` },
            },
            validateSoft: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/types.ts`,
                  name: `WizardStepProps`,
                },
              ],
              description: ``,
              name: `validateSoft`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/types.ts`,
                name: `WizardStepProps`,
              },
              required: !1,
              tags: {},
              type: { name: `ValidationSchema | undefined` },
            },
            hidingFields: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/types.ts`,
                  name: `WizardStepProps`,
                },
              ],
              description: ``,
              name: `hidingFields`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/types.ts`,
                name: `WizardStepProps`,
              },
              required: !1,
              tags: {},
              type: { name: `Hideable<Partial<T>, Partial<T>> | undefined` },
            },
            bannerTitle: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/types.ts`,
                  name: `WizardStepProps`,
                },
              ],
              description: ``,
              name: `bannerTitle`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/types.ts`,
                name: `WizardStepProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            bannerRefTitle: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/types.ts`,
                  name: `WizardStepProps`,
                },
              ],
              description: ``,
              name: `bannerRefTitle`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/types.ts`,
                name: `WizardStepProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            bannerSubTitle: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/types.ts`,
                  name: `WizardStepProps`,
                },
              ],
              description: ``,
              name: `bannerSubTitle`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/types.ts`,
                name: `WizardStepProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            canSaveDraft: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/types.ts`,
                  name: `WizardStepProps`,
                },
              ],
              description: ``,
              name: `canSaveDraft`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/types.ts`,
                name: `WizardStepProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            showSaveAndNextButton: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/types.ts`,
                  name: `WizardStepProps`,
                },
              ],
              description: ``,
              name: `showSaveAndNextButton`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/types.ts`,
                name: `WizardStepProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            showGoToDashboardButton: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/types.ts`,
                  name: `WizardStepProps`,
                },
              ],
              description: ``,
              name: `showGoToDashboardButton`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/types.ts`,
                name: `WizardStepProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            showBanner: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/types.ts`,
                  name: `WizardStepProps`,
                },
              ],
              description: ``,
              name: `showBanner`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/types.ts`,
                name: `WizardStepProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
export { W as a, Ze as i, $ as n, G as o, X as r, Q as t };
