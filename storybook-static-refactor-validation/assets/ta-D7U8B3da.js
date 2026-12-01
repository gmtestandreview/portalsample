'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import {
  $ as t,
  U as n,
  Y as r,
  ft as i,
  ht as a,
  it as o,
  mt as s,
} from './iframe-CffCyD2k.js';
import { c, f as l, g as u, p as d, y as f } from './react-runtime-CRRwjgl8.js';
import { d as p, t as m } from './auth-D86Cnsxy.js';
import { n as h, t as ee } from './BlockUISpinner-CYOs6fVk.js';
import { n as te, t as g } from './useBodyClass-2A_FMJQt.js';
import { n as ne, t as re } from './hooks-U-__0z3o.js';
import { n as _, p as v } from './helperFunctions-o35Al9dn.js';
import { n as y, t as b } from './silentRequest-DpZYktsX.js';
import { n as x, t as S } from './AppLogger-C-6zMpdQ.js';
import { n as ie, r as ae } from './constants-DJqPdWtw.js';
import { n as oe, t as C } from './WizardStep-CvPlvJta.js';
import { n as se, t as ce } from './RhfWizardForm-CUeGstKC.js';
import { n as w, t as T } from './authenticatedClient-8sL1H35f.js';
import { n as le, t as E } from './displayRules-BPtBBQdD.js';
import { n as ue, t as de } from './rhfSupportingDocuments-CIwErLQu.js';
import {
  a as fe,
  c as pe,
  d as me,
  f as he,
  i as ge,
  l as _e,
  n as ve,
  o as D,
  r as ye,
  s as be,
  t as xe,
  u as Se,
} from './useUploadState-CDUj4SbI.js';
import {
  n as Ce,
  t as we,
} from './organisationAndContactCommonProps-CZhPMKki.js';
import { n as Te, t as Ee } from './applicationAndInstrument-CAzMEOZm.js';
import { n as De, t as Oe } from './summaryAndSubmit-CIQo2TcQ.js';
import { n as ke, t as Ae } from './organisationAndContact-DbPbD4-F.js';
var O, k, A;
function j() {
  return (j = e(() => {
    (a(),
      b(),
      w(),
      D(),
      le(),
      ae(),
      v(),
      x(),
      (O = (e, i, a) => async (s) => {
        if (i.length > 0)
          try {
            let c = new o(),
              l = new r(),
              u = await a.acquireTokenSilent(y(i[0]));
            (c.setAuthToken(u.accessToken), l.setAuthToken(u.accessToken));
            let [d, f, p, m, h] = await Promise.all([
              l.getLookup(n.PAPortalCategory, s),
              l.getLookup(n.PAPortalInstrumentType, s),
              l.getAllInfoPanelContent(s),
              l.getNmiApplication(s),
              c.getApplicationAndInstrument(e, s),
            ]);
            return {
              stepValues: {
                ...h,
                patternApprovalType: h.patternApprovalType ?? t.NewCertificate,
                instrumentCategoryLookup: d,
                instrumentTypeLookup: f,
                instrumentTypeContent: p,
                certNameOptions: m,
              },
            };
          } catch (t) {
            throw (
              S.error(
                `Failed to load PA application and instrument details`,
                t,
                { Id: e },
              ),
              Error(
                `Failed to load PA application and instrument details. Id: ${e}`,
                { cause: t },
              )
            );
          }
        throw (
          S.verbose(
            `There are no accounts available to load PA application and instrument details`,
            { Id: e, Accounts: i },
          ),
          Error(
            `There are no accounts available to load PA application and instrument details. Id: ${e}`,
          )
        );
      }),
      (k = (e, t, n, r) => async (i, a, s) => {
        if (t.length > 0)
          try {
            let a = await T(o, t, n),
              c = { ...i };
            (delete c.certNameOptions,
              delete c.instrumentCategoryLookup,
              delete c.instrumentTypeLookup,
              delete c.instrumentTypeContent,
              await a.saveApplicationAndInstrument(
                e,
                { applicationId: e, formStep: c, isCompletingStep: r },
                s,
              ));
          } catch (t) {
            throw (
              S.error(
                `Failed to save PA application and instrument details`,
                t,
                { Id: e },
              ),
              Error(
                `Failed to save PA application and instrument details. Id: ${e}`,
                { cause: t },
              )
            );
          }
        else
          throw (
            S.verbose(
              `There are no accounts available to save PA application and instrument details`,
              { Id: e, Accounts: t },
            ),
            Error(
              `There are no accounts available to save PA application and instrument details. Id: ${e}`,
            )
          );
      }),
      (A = (e, t, n, r, i, a) => ({
        initialValues: {},
        stepStatuses: i,
        loadStepValues: O(e, t, n),
        location: `/application-details`,
        title: `Application details`,
        hidingFields: {
          isApplNewHide: (e) => E.isNewCertificateHiddenP(e),
          isApplNewInstrumentHide: (e) => E.isApplNewInstrumentHiddenP(e),
          isApplVariationHide: (e) => E.isVariationHiddenP(e),
          isApplOtherHide: (e) => E.isApplOtherHiddenP(e),
          isApplOIMLHide: (e) => E.isOIMLHiddenP(e),
        },
        validateHard: fe,
        validateSoft: ge,
        onSaveAndExit: k(e, t, n, !1),
        onSaveAndNext: k(e, t, n, !0),
        bannerTitle: a,
        bannerRefTitle: `Ref ID: ${e}`,
        bannerSubTitle: _(r),
        discard: ie,
      })));
  }))();
}
var M, N, P, F;
function I() {
  return (I = e(() => {
    (a(),
      b(),
      w(),
      x(),
      v(),
      le(),
      D(),
      (M = (e, t, i) => async (a) => {
        if (t.length > 0)
          try {
            let s = new o(),
              c = new r(),
              l = await i.acquireTokenSilent(y(t[0]));
            (s.setAuthToken(l.accessToken), c.setAuthToken(l.accessToken));
            let [u, d, f] = await Promise.all([
                c.getLookup(n.PAPortalCategory, a),
                c.getLookup(n.PAPortalInstrumentType, a),
                s.getSummary(e, a),
              ]),
              { ...p } = f.applicationAndInstrument;
            return {
              stepValues: {
                ...f,
                applicationAndInstrument: {
                  ...p,
                  instrumentCategoryLookup: u,
                  instrumentTypeLookup: d,
                },
              },
            };
          } catch (t) {
            throw (
              S.error(`Failed to load PA summary`, t, { Id: e }),
              Error(`Failed to load PA summary. Id: ${e}`, { cause: t })
            );
          }
        throw (
          S.verbose(`There are no accounts available to load PA summary`, {
            Id: e,
            Accounts: t,
          }),
          Error(`There are no accounts available to load PA summary. Id: ${e}`)
        );
      }),
      (N = (e) => (e, t) => `/not-found`),
      (P = (e, t, n) => async (r, i, a) => {
        if (t.length > 0)
          try {
            let i = await T(o, t, n),
              s = { ...r };
            await i.submit(
              e,
              { applicationId: e, formStep: s, isCompletingStep: !0 },
              a,
            );
          } catch (t) {
            throw (
              S.error(`Failed to submit PA summary`, t, { Id: e }),
              Error(`Failed to submit PA summary. Id: ${e}`, { cause: t })
            );
          }
        else
          throw (
            S.verbose(`There are no accounts available to submit PA summary`, {
              Id: e,
              Accounts: t,
            }),
            Error(
              `There are no accounts available to submit PA summary. Id: ${e}`,
            )
          );
      }),
      (F = (e, n, r, a, o, c) => ({
        initialValues: {},
        stepStatuses: o,
        loadStepValues: M(e, n, r),
        location: `/summary`,
        title: `Summary and submit`,
        hidingFields: {
          organisationAndContact: {
            branchOrLocationName: (e) =>
              !e.organisationAndContact?.branchOrLocationName,
            isManufacturerHide: (e) =>
              e.organisationAndContact?.isManufacturer === s.Yes ||
              e.organisationAndContact?.isManufacturer === void 0,
            principalInvoiceContactHide: (e) =>
              e.organisationAndContact?.isPrincipalInvoiceContact === s.Yes ||
              e.organisationAndContact?.isPrincipalInvoiceContact === void 0,
            isCurrentOrganisationHide: (e) =>
              e.organisationAndContact?.isManufacturer === s.No,
            contact: {
              titleOther: (e) =>
                e.organisationAndContact?.contact?.title !== i.Other,
            },
            invoiceContact: {
              titleOther: (e) =>
                e.organisationAndContact?.invoiceContact?.title !== i.Other,
            },
          },
          applicationAndInstrument: {
            isApplNewHide: (e) =>
              e.applicationAndInstrument?.patternApprovalType !==
              t.NewCertificate,
            isApplVariationHide: (e) =>
              e.applicationAndInstrument?.patternApprovalType !== t.Variation,
            isApplOtherHide: (e) =>
              e.applicationAndInstrument?.patternApprovalType !==
              t.OtherApproval,
            isApplOIMLHide: (e) => E.isOIMLHidden(e),
          },
        },
        validateHard: Se,
        validateSoft: _e,
        onSaveAndNext: P(e, n, r),
        bannerTitle: c,
        bannerRefTitle: `Ref ID: ${e}`,
        bannerSubTitle: _(a),
        getRedirectionLocationOnError: N(e),
        isSummaryPage: !0,
        disableLinkedError: !1,
        suppressErrorSummaryPath: !0,
      })));
  }))();
}
var L;
function R() {
  return (R = e(() => {
    (a(),
      w(),
      x(),
      (L = (e, t, n, r, i) => async (a) => {
        if (t.length === 0)
          throw (
            S.verbose(i.missingAccounts, { Id: e, Accounts: t }),
            Error(`${i.missingAccounts}. Id: ${e}`)
          );
        try {
          return { stepValues: { ...(await r(await T(o, t, n), e, a)) } };
        } catch (t) {
          throw (
            S.error(i.failure, t, { Id: e }),
            Error(`${i.failure}. Id: ${e}`, { cause: t })
          );
        }
      }));
  }))();
}
var z, B, V, H, U;
function W() {
  return (W = e(() => {
    (a(),
      w(),
      x(),
      v(),
      D(),
      R(),
      (z = (e, t, n) =>
        L(e, t, n, (e, t, n) => e.getSupportingDocuments(t, n), {
          failure: `Failed to load PA supporting documents`,
          missingAccounts: `There are no accounts available to load PA supporting documents`,
        })),
      (B = (e, t, n, r) => async (i, a, s) => {
        if (t.length > 0)
          try {
            let a = await T(o, t, n),
              c;
            ((c = i.form?.documents ? { ...i } : i),
              await a.saveSupportingDocuments(
                e,
                { applicationId: e, formStep: c, isCompletingStep: r },
                s,
              ));
          } catch (t) {
            throw (
              S.error(`Failed to save PA supporting documents`, t, { Id: e }),
              Error(`Failed to save PA supporting documents. Id: ${e}`, {
                cause: t,
              })
            );
          }
        else
          throw (
            S.verbose(
              `There are no accounts available to save PA supporting documents`,
              { Id: e, Accounts: t },
            ),
            Error(
              `There are no accounts available to save PA supporting documents. Id: ${e}`,
            )
          );
      }),
      (V = (e) => (e, t) => `/not-found`),
      (H = { locationOnDiscard: `/`, showCancelButton: !1 }),
      (U = (e, t, n, r, i, a) => ({
        initialValues: {},
        stepStatuses: i,
        loadStepValues: z(e, t, n),
        location: `/supporting-documents`,
        title: `Supporting documents`,
        hidingFields: {},
        onSaveAndExit: B(e, t, n, !1),
        onSaveAndNext: B(e, t, n, !0),
        validateHard: he,
        validateSoft: me,
        bannerTitle: a,
        bannerRefTitle: `Ref ID: ${e}`,
        bannerSubTitle: _(r),
        discard: H,
        getRedirectionLocationOnError: V(e),
        isSummaryPage: !0,
        suppressErrorSummary: !0,
        suppressErrorSummaryPath: !0,
      })));
  }))();
}
var G, K, q;
function J() {
  return (J = e(() => {
    (a(),
      w(),
      Ce(),
      D(),
      x(),
      R(),
      (G = (e, t, n) =>
        L(e, t, n, (e, t, n) => e.getOrganisationAndContact(t, n), {
          failure: `Failed to load PA org and contact details`,
          missingAccounts: `There are no accounts available to load PA organisation and contact details`,
        })),
      (K = (e, t, n, r) => async (i, a, s) => {
        if (t.length > 0)
          try {
            await (
              await T(o, t, n)
            ).saveOrganisationAndContact(
              e,
              { applicationId: e, formStep: i, isCompletingStep: r },
              s,
            );
          } catch (t) {
            throw (
              S.error(`Failed to save PA org and contact details`, t, {
                Id: e,
              }),
              Error(`Failed to save PA org and contact details. Id: ${e}`, {
                cause: t,
              })
            );
          }
        else
          throw (
            S.verbose(
              `There are no accounts available to save PA organisation and contact details`,
              { Id: e, Accounts: t },
            ),
            Error(
              `There are no accounts available to save PA organisation and contact details. Id: ${e}`,
            )
          );
      }),
      (q = (e, t, n, r, a, o) => ({
        initialValues: {},
        stepStatuses: a,
        loadStepValues: G(e, t, n),
        location: `/organisation-details`,
        title: `Organisation details`,
        hidingFields: {
          isManufacturerHide: (e) =>
            e.isManufacturer === s.Yes || e.isManufacturer === void 0,
          isCurrentOrganisationHide: (e) => !0,
          principalContactHide: (e) =>
            e.isPrincipalContact === s.Yes || e.isPrincipalContact === void 0,
          principalInvoiceContactHide: (e) =>
            e.isPrincipalInvoiceContact === s.Yes ||
            e.isPrincipalInvoiceContact === void 0,
          contact: { titleOther: (e) => e.contact?.title !== i.Other },
          invoiceContact: {
            titleOther: (e) => e.invoiceContact?.title !== i.Other,
          },
        },
        validateHard: pe,
        ...we({
          id: e,
          accounts: t,
          instance: n,
          accountDetails: r,
          bannerTitle: o,
          validateSoft: be,
          saveStep: K,
        }),
      })));
  }))();
}
var Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    (m(),
      c(),
      (Y = f()),
      se(),
      oe(),
      g(),
      re(),
      a(),
      b(),
      h(),
      x(),
      Te(),
      j(),
      De(),
      I(),
      ue(),
      W(),
      J(),
      ke(),
      ve(),
      (X = u()),
      (Z = `Pattern/type approval - Application`),
      (Q = () => {
        let { accounts: e, instance: t } = p(),
          { id: n } = d(),
          r = ne(),
          i = l(),
          [a, s] = (0, Y.useState)([]),
          c = (0, Y.useCallback)(
            (e) => {
              let { message: t, status: r } = xe(e);
              (s([t]),
                S.error(`Failed to load application documents`, e, {
                  Id: n,
                  Status: r,
                }));
            },
            [n],
          ),
          {
            uploading: u,
            progress: f,
            setProgress: m,
            handleCancelFile: h,
            onUploadAttachments: g,
          } = ye({
            accounts: e,
            instance: t,
            id: n,
            fallbackUploadId: ``,
            onUploadError: c,
          });
        te(`wizard`);
        let re = {
            locationOnCompletion: `/ta/type-approval-success/${n ?? ``}`,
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
          },
          _ = (0, Y.useRef)(!1),
          [v, b] = (0, Y.useState)();
        if (
          ((0, Y.useEffect)(
            () => (
              _.current ||
                (async () => {
                  if (!v && e.length > 0) {
                    let r = new o(),
                      a = await t.acquireTokenSilent(y(e[0]));
                    r.setAuthToken(a.accessToken);
                    try {
                      let e = await r.getStepStatuses(n ?? ``);
                      b(e);
                    } catch (e) {
                      (S.error(`Failed to load application steps`, e, {
                        Id: n,
                      }),
                        i(`/not-found`));
                    }
                  }
                })(),
              () => {
                _.current = !0;
              }
            ),
            [e, n, t, _, i, v],
          ),
          !r?.details)
        )
          return null;
        let x = r.details;
        return v
          ? (0, X.jsxs)(ce, {
              ...re,
              children: [
                (0, X.jsx)(C, {
                  ...q(n ?? ``, e, t, x, v, Z),
                  children: (0, X.jsx)(Ae, { name: `` }),
                }),
                (0, X.jsx)(C, {
                  ...A(n ?? ``, e, t, x, v, Z),
                  children: (0, X.jsx)(Ee, { name: `` }),
                }),
                (0, X.jsx)(C, {
                  ...U(n ?? ``, e, t, x, v, Z),
                  children: (0, X.jsx)(de, {
                    name: `form.documents`,
                    isSummary: !1,
                    onUploadAttachment: g,
                    attachment: { onUploadFiles: () => Promise.resolve([]) },
                    progress: f,
                    setProgress: m,
                    uploading: u,
                    handleCancelFile: h,
                    externalErrors: a,
                    setExternalErrors: s,
                  }),
                }),
                (0, X.jsx)(C, {
                  ...F(n ?? ``, e, t, x, v, Z),
                  children: (0, X.jsx)(Oe, { name: `` }),
                }),
              ],
            })
          : (0, X.jsx)(ee, {
              children: (0, X.jsx)(`p`, { children: `Loading...` }),
            });
      }));
    try {
      ((Q.displayName = `ta`),
        (Q.__docgenInfo = {
          description: `Renders the multi-step pattern approval application workflow.`,
          displayName: `ta`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/routes/ta/index.tsx`,
          methods: [],
          props: {},
          tags: {},
        }));
    } catch {}
  }))();
}
export { $ as n, Q as t };
