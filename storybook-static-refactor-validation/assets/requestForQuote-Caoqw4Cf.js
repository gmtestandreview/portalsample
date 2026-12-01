'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { at as t, ft as n, ht as r, mt as i } from './iframe-CffCyD2k.js';
import {
  c as a,
  f as o,
  g as s,
  n as c,
  p as l,
  y as u,
} from './react-runtime-CRRwjgl8.js';
import { d, t as f } from './auth-D86Cnsxy.js';
import { n as p, t as m } from './BlockUISpinner-CYOs6fVk.js';
import { n as h, t as g } from './useBodyClass-2A_FMJQt.js';
import { i as ee, t as _ } from './hooks-U-__0z3o.js';
import { n as v, t as y } from './silentRequest-DpZYktsX.js';
import { n as b, t as x } from './AppLogger-C-6zMpdQ.js';
import { n as S, t as C } from './WizardStep-CvPlvJta.js';
import { n as w, t as te } from './RhfWizardForm-CUeGstKC.js';
import { r as T, t as E } from './routeParams-cdPgUBSz.js';
import {
  i as D,
  n as O,
  r as k,
  t as A,
} from './instrumentAndRequest-C5SUE54l.js';
import {
  n as j,
  t as M,
} from './organisationAndContactCommonProps-CZhPMKki.js';
import {
  a as N,
  c as P,
  i as F,
  l as I,
  n as L,
  o as R,
  r as z,
  s as B,
  t as V,
  u as H,
} from './requestForQuoteSummary-DFh5xwpI.js';
import { n as U, t as W } from './summaryProps-0w71C6w5.js';
var G, K;
function q() {
  return (q = e(() => {
    (r(),
      j(),
      P(),
      N(),
      (G = (e, t, n, r) =>
        B(e, t, n, r, (e, t, n, r, i) =>
          e.saveOrganisationAndContact(
            t,
            { applicationId: t, formStep: n, isCompletingStep: r },
            i,
          ),
        )),
      (K = (e, t, r, a, o, s) => ({
        initialValues: {},
        stepStatuses: o,
        loadStepValues: R(e, t, r, (e, t, n) =>
          e.getOrganisationAndContact(t, n),
        ),
        location: `/organisation-and-contact`,
        title: `Organisation and contact`,
        hidingFields: {
          businessOrTradingName: (e) => !1,
          branchOrLocationName: (e) => !1,
          principalContactHide: (e) => e.isPrincipalContact === i.Yes,
          contact: { titleOther: (e) => e.contact?.title !== n.Other },
        },
        validateHard: H,
        ...M({
          id: e,
          accounts: t,
          instance: r,
          accountDetails: a,
          bannerTitle: s,
          validateSoft: I,
          saveStep: G,
        }),
      })));
  }))();
}
function J() {
  return (J = e(() => {
    W();
  }))();
}
var Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    (f(),
      a(),
      (Y = u()),
      w(),
      S(),
      g(),
      _(),
      q(),
      O(),
      z(),
      r(),
      y(),
      p(),
      L(),
      J(),
      D(),
      b(),
      T(),
      (X = s()),
      (Z = `Testing and calibration service - Request for quote`),
      (Q = () => {
        let { accounts: e, instance: n } = d(),
          { id: r } = l(),
          i = E(r),
          a = ee()?.details,
          s = !!a,
          u = o();
        h(`wizard`);
        let f = (0, Y.useRef)(!1),
          [p, g] = (0, Y.useState)(),
          _ = (0, Y.useRef)(!1);
        if (
          ((0, Y.useEffect)(
            () => (
              (_.current = !1),
              () => {
                _.current = !0;
              }
            ),
            [],
          ),
          (0, Y.useEffect)(() => {
            (async () => {
              if (i && s && !p && e.length > 0 && !f.current) {
                f.current = !0;
                try {
                  let r = new t(),
                    a = await n.acquireTokenSilent(v(e[0]));
                  r.setAuthToken(a.accessToken);
                  let o = await r.getStepStatuses(i);
                  if (_.current) return;
                  g(o);
                } catch (e) {
                  if (_.current) return;
                  (x.error(`Failed to load application steps`, e, { Id: i }),
                    u(`/not-found`));
                } finally {
                  f.current = !1;
                }
              }
            })();
          }, [e, i, s, n, f, u, p]),
          !i)
        )
          return (0, X.jsx)(c, { to: `/not-found`, replace: !0 });
        if (!a)
          return (0, X.jsx)(m, {
            children: (0, X.jsx)(`p`, { children: `Loading...` }),
          });
        let y = {
          locationOnCompletion: `/request-for-quote-success/${i}`,
          lastStepNextButtonTitle: `Submit`,
          nextButtonTitle: `Save and next`,
          previousButtonTitle: `Back`,
          canSaveDraft: !0,
          confirmationOnSubmission: {
            modalTitle: `Are you sure you want to submit this request?`,
            modalBodyText: `Once you have submitted this request,
        you will not be able to make any further changes in the Portal.`,
            noButtonTitle: `No, go back`,
            yesButtonTitle: `Yes, submit`,
          },
        };
        return p
          ? (0, X.jsxs)(te, {
              ...y,
              children: [
                (0, X.jsx)(C, {
                  ...K(i, e, n, a, p, Z),
                  children: (0, X.jsx)(k, {}),
                }),
                (0, X.jsx)(C, {
                  ...F(i, e, n, a, p, Z),
                  children: (0, X.jsx)(A, {}),
                }),
                (0, X.jsx)(C, {
                  ...U(i, e, n, a, p, Z),
                  children: (0, X.jsx)(V, { name: `` }),
                }),
              ],
            })
          : (0, X.jsx)(m, {
              children: (0, X.jsx)(`p`, { children: `Loading...` }),
            });
      }));
    try {
      ((Q.displayName = `requestForQuote`),
        (Q.__docgenInfo = {
          description: `Renders the multi-step workflow for submitting a quote request.`,
          displayName: `requestForQuote`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/routes/requestForQuote/index.tsx`,
          methods: [],
          props: {},
          tags: {},
        }));
    } catch {}
  }))();
}
export { $ as n, Q as t };
