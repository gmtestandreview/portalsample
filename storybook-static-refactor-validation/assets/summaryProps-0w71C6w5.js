'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { ft as t, ht as n } from './iframe-CffCyD2k.js';
import { n as r, t as i } from './AppLogger-C-6zMpdQ.js';
import { n as a, t as o } from './wizardStepBannerProps-CiM85D1j.js';
import { a as s, o as c, s as l } from './requestForQuoteSummary-DFh5xwpI.js';
var u, d, f, p;
function m() {
  return (m = e(() => {
    (n(),
      r(),
      s(),
      o(),
      (u = (e) => (e, t) => `/not-found`),
      (d = (e, n, r, o, s, d, f) => ({
        initialValues: {},
        stepStatuses: s,
        loadStepValues: c(
          e,
          n,
          r,
          (e, t, n) => (f ? e.getSubmittedSummary(t, n) : e.getSummary(t, n)),
          f
            ? void 0
            : (t) => {
                throw (
                  i.error(`Failed to load summary`, t, { Id: e }),
                  Error(`There was an error retrieving your details.`)
                );
              },
        ),
        location: f ? `` : `/summary`,
        title: f ? `Summary` : `Summary and submit`,
        hidingFields: {
          organisationAndContact: {
            branchOrLocationName: (e) =>
              !e.organisationAndContact?.branchOrLocationName,
            ...(f ? {} : { principalContactHide: (e) => !1 }),
            contact: {
              titleOther: (e) =>
                e.organisationAndContact?.contact?.title !== t.Other,
            },
          },
        },
        onSaveAndNext: l(
          e,
          n,
          r,
          !0,
          (e, t, n, r, i) =>
            e.submit(
              t,
              { applicationId: t, formStep: n, isCompletingStep: !0 },
              i,
            ),
          f
            ? void 0
            : (t) => {
                i.error(`failoed to submit form`, t, { Id: e });
              },
        ),
        ...a(e, o, d),
        getRedirectionLocationOnError: u(e),
        isSummaryPage: !0,
      })),
      (f = (e, t, n, r, i, a) => d(e, t, n, r, i, a, !1)),
      (p = (e, t, n, r, i, a) => d(e, t, n, r, i, a, !0)));
  }))();
}
export { f as n, p as r, m as t };
