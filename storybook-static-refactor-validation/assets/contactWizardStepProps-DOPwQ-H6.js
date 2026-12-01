'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { W as t, ft as n, ht as r, q as i } from './iframe-CffCyD2k.js';
import { c as a, g as o, p as s } from './react-runtime-CRRwjgl8.js';
import { n as c, t as l } from './types-ByCYDKcu.js';
import { d as u, t as d } from './auth-D86Cnsxy.js';
import { n as f, t as p } from './types-Bt4vXtWh.js';
import { n as m, t as h } from './useHtmlTitle-BpYmpedM.js';
import { n as g, t as _ } from './useBodyClass-2A_FMJQt.js';
import { i as v, r as y, t as b } from './hooks-U-__0z3o.js';
import { d as x, l as S } from './notification-Cmv39Nl4.js';
import { n as C, t as w } from './silentRequest-DpZYktsX.js';
import { c as T, r as E } from './forms-D2peIh7Y.js';
import { l as D } from './common-DM2Xo07H.js';
import { o as O, r as k } from './contactValidation-DU3hZdlR.js';
import {
  a as A,
  i as j,
  o as M,
  r as N,
} from './accountContactWizardProps-C3XB9X6q.js';
import { n as P, t as F } from './accountContextHelpers-D-jn4rKU.js';
import { n as I, t as L } from './contactDetails-BkJeo7sb.js';
var R, z, B;
function V() {
  return (V = e(() => {
    (d(),
      a(),
      M(),
      F(),
      h(),
      _(),
      r(),
      b(),
      I(),
      (R = o()),
      (z = [{ status: i.NotStarted }]),
      (B = ({ pageTitle: e, wizard: t, getStepProps: n }) => {
        let { accounts: r, instance: i } = u(),
          { id: a } = s(),
          o = P(v(), y());
        return (
          m(e),
          g(`wizard`),
          (0, R.jsx)(A, {
            wizard: t,
            step: n(r, i, z, o, Number(a ?? 0)),
            children: (0, R.jsx)(L, {}),
          })
        );
      }));
    try {
      ((B.displayName = `ContactWizard`),
        (B.__docgenInfo = {
          description: ``,
          displayName: `ContactWizard`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/routes/contact/ContactWizard.tsx`,
          methods: [],
          props: {
            pageTitle: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/contact/ContactWizard.tsx`,
                  name: `ContactWizardProps`,
                },
              ],
              description: ``,
              name: `pageTitle`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/contact/ContactWizard.tsx`,
                name: `ContactWizardProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            wizard: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/contact/ContactWizard.tsx`,
                  name: `ContactWizardProps`,
                },
              ],
              description: ``,
              name: `wizard`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/contact/ContactWizard.tsx`,
                name: `ContactWizardProps`,
              },
              required: !0,
              tags: {},
              type: {
                name: `Pick<RhfWizardRoutedStepProps<FormValues>, "canSaveDraft" | "locationOnCompletion" | "lastStepNextButtonTitle" | "confirmationOnSubmission">`,
              },
            },
            getStepProps: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/contact/ContactWizard.tsx`,
                  name: `ContactWizardProps`,
                },
              ],
              description: ``,
              name: `getStepProps`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/contact/ContactWizard.tsx`,
                name: `ContactWizardProps`,
              },
              required: !0,
              tags: {},
              type: {
                name: `(accounts: AccountInfo[], instance: IPublicClientApplication, statuses: FormStepStatusDto[], accountContext: AccountContextState | null, _contactId: number) => WizardStepProps<...>`,
              },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
var H;
function U() {
  return (U = e(() => {
    (T(), O(), D(), (H = E({ contact: k() })));
  }))();
}
var W, G, K, q, J;
function Y() {
  return (Y = e(() => {
    (r(),
      w(),
      c(),
      S(),
      f(),
      U(),
      N(),
      (W = async (e, t) => (await t.acquireTokenSilent(C(e[0]))).accessToken),
      (G = (e, n) => async (r) => {
        if (e.length === 0)
          throw Error(`There was an error retrieving your contact details.`);
        let i = new t();
        return (
          i.setAuthToken(await W(e, n)),
          { stepValues: { ...(await i.getUserContact(void 0, r)) } }
        );
      }),
      (K = (e) => {
        e?.status === l.PreconditionFailed
          ? x({
              message: `This contact already exists. Please review the details and try again.`,
              severity: p.Error,
            })
          : x({
              message: `There was an error saving your contact details.`,
              severity: p.Error,
            });
      }),
      (q = (e, n, r) => async (i, a, o) => {
        if (e.length === 0)
          throw Error(`There was an error saving your contact details.`);
        try {
          let a = new t();
          (a.setAuthToken(await W(e, n)),
            await a.saveContactDetails({ formStep: { ...i } }, o),
            r?.setContactCompleted(),
            x({
              message: `Your contact details have been successfully saved.`,
              severity: p.Success,
            }));
        } catch (e) {
          K(e);
        }
      }),
      (J =
        ({ bannerTitle: e, discard: t }) =>
        (r, i, a, o, s) => ({
          initialValues: {},
          stepStatuses: a,
          loadStepValues: G(r, i),
          location: `/`,
          title: `My contact details`,
          hidingFields: {
            contact: { titleOther: (e) => e.contact?.title !== n.Other },
          },
          validateHard: H,
          onSaveAndNext: q(r, i, o),
          bannerTitle: e,
          discard: t,
          getRedirectionLocationOnError: j,
        })));
  }))();
}
export { V as i, Y as n, B as r, J as t };
