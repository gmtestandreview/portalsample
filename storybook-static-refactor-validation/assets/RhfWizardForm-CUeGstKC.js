'use client';
import { n as e, o as t } from './rolldown-runtime-DDwgbJsN.js';
import { c as n, l as r } from './iframe-CffCyD2k.js';
import {
  c as i,
  g as a,
  i as o,
  m as s,
  n as c,
  o as l,
  y as u,
} from './react-runtime-CRRwjgl8.js';
import { i as d, n as f, r as p, t as m } from './WizardStep-CvPlvJta.js';
var h, g, _, v;
function y() {
  return (y = e(() => {
    ((h = t(u(), 1)),
      i(),
      n(),
      d(),
      f(),
      (g = a()),
      (_ = (e, t = !0) =>
        e == null
          ? t
            ? []
            : [e]
          : h.isValidElement(e) && e.type === h.Fragment
            ? _(e.props.children, t)
            : Array.isArray(e)
              ? e.flatMap((e) => _(e, !1))
              : [e]),
      (v = (e) => {
        let {
            children: t,
            lastStepNextButtonTitle: n,
            nextButtonTitle: i,
            previousButtonTitle: a,
            locationAfterExit: u,
            locationOnCompletion: d,
            canSaveDraft: f,
            showSaveAndNextButton: v,
            showGoToDashboardButton: y,
            showBanner: b,
            confirmationOnSubmission: x,
            getRedirectionLocationOnError: S,
          } = e,
          C = s(``).pathname,
          w = s(`..`).pathname,
          T = _(t).map((e) => {
            if (!h.isValidElement(e) || e.type !== m)
              throw Error(
                `RhfWizardForm only accepts children of type WizardStep`,
              );
            return e;
          }),
          E = T.reduce(
            (e, t) =>
              C.endsWith(t.props.location)
                ? C.slice(0, -t.props.location.length) || `/`
                : e,
            w,
          ),
          D = T;
        return (0, g.jsxs)(l, {
          children: [
            T.map((e, t) => {
              let {
                  initialValues: s,
                  location: c,
                  onSaveAndExit: l,
                  onSaveAndNext: m,
                  validateHard: h,
                  validateSoft: _,
                  stepStatuses: C,
                  loadStepValues: w,
                  title: T,
                  hidingFields: O,
                  bannerTitle: k,
                  bannerRefTitle: A,
                  bannerSubTitle: j,
                  getRedirectionLocationOnError: M,
                  isSummaryPage: N,
                  discard: P,
                } = e.props,
                F = {
                  allSteps: D,
                  currentStepIndex: t,
                  initialValues: s,
                  location: c,
                  locationOnCompletion: d,
                  title: T,
                  stepStatuses: C,
                  loadStepValues: w,
                  url: E,
                  ...r({
                    isSummaryPage: N,
                    locationAfterExit: u,
                    onSaveAndExit: l,
                    onSaveAndNext: m,
                    lastStepNextButtonTitle: n,
                    nextButtonTitle: i,
                    previousButtonTitle: a,
                    validateHard: h,
                    validateSoft: _,
                    hidingFields: O,
                    bannerTitle: k,
                    bannerRefTitle: A,
                    bannerSubTitle: j,
                    canSaveDraft: f,
                    showSaveAndNextButton: v,
                    showGoToDashboardButton: y,
                    discard: P,
                    getRedirectionLocationOnError: M ?? S,
                    showBanner: b,
                    confirmationOnSubmission: x,
                  }),
                };
              return (0, g.jsx)(
                o,
                { path: c, element: (0, g.jsx)(p, { ...F }) },
                c,
              );
            }),
            (0, g.jsx)(
              o,
              {
                path: `*`,
                element: (0, g.jsx)(c, {
                  to: [E, T.at(-1)?.props.location].join(``),
                  replace: !0,
                }),
              },
              E,
            ),
          ],
        });
      }));
    try {
      ((v.displayName = `RhfWizardForm`),
        (v.__docgenInfo = {
          description:
            'React Hook Form counterpart of `WizardForm`: one route per `WizardStep` child,\neach rendered by `RhfWizardRoutedStep`, with unknown paths redirected to the\nlast step.',
          displayName: `RhfWizardForm`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/forms/WizardForm/RhfWizardForm.tsx`,
          methods: [],
          props: {
            previousButtonTitle: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/types.ts`,
                  name: `WizardFormProps`,
                },
              ],
              description: ``,
              name: `previousButtonTitle`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/types.ts`,
                name: `WizardFormProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            nextButtonTitle: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/types.ts`,
                  name: `WizardFormProps`,
                },
              ],
              description: ``,
              name: `nextButtonTitle`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/types.ts`,
                name: `WizardFormProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            lastStepNextButtonTitle: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/types.ts`,
                  name: `WizardFormProps`,
                },
              ],
              description: ``,
              name: `lastStepNextButtonTitle`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/types.ts`,
                name: `WizardFormProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            locationAfterExit: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/types.ts`,
                  name: `WizardFormProps`,
                },
              ],
              description: ``,
              name: `locationAfterExit`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/types.ts`,
                name: `WizardFormProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            locationOnCompletion: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/types.ts`,
                  name: `WizardFormProps`,
                },
              ],
              description: ``,
              name: `locationOnCompletion`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/types.ts`,
                name: `WizardFormProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            canSaveDraft: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/types.ts`,
                  name: `WizardFormProps`,
                },
              ],
              description: ``,
              name: `canSaveDraft`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/types.ts`,
                name: `WizardFormProps`,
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
                  name: `WizardFormProps`,
                },
              ],
              description: ``,
              name: `showSaveAndNextButton`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/types.ts`,
                name: `WizardFormProps`,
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
                  name: `WizardFormProps`,
                },
              ],
              description: ``,
              name: `showGoToDashboardButton`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/types.ts`,
                name: `WizardFormProps`,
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
                  name: `WizardFormProps`,
                },
              ],
              description: ``,
              name: `showBanner`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/types.ts`,
                name: `WizardFormProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            confirmationOnSubmission: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/types.ts`,
                  name: `WizardFormProps`,
                },
              ],
              description: ``,
              name: `confirmationOnSubmission`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/types.ts`,
                name: `WizardFormProps`,
              },
              required: !1,
              tags: {},
              type: { name: `ModalProps | undefined` },
            },
            getRedirectionLocationOnError: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/types.ts`,
                  name: `WizardFormProps`,
                },
              ],
              description: ``,
              name: `getRedirectionLocationOnError`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/types.ts`,
                name: `WizardFormProps`,
              },
              required: !1,
              tags: {},
              type: {
                name: `((errorCode: number, errorType: ErrorType) => string | undefined) | undefined`,
              },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
export { y as n, v as t };
