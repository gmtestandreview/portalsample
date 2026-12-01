'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import {
  L as t,
  M as n,
  _ as r,
  c as i,
  g as a,
  h as o,
  l as s,
  n as c,
  r as l,
} from './iframe-CffCyD2k.js';
import { g as u } from './react-runtime-CRRwjgl8.js';
import { n as d, t as f } from './requestItem-C28AJx-v.js';
var p, m, h, g, _, v, y, b, x, S, C, w, T, E, D, O;
function k() {
  return (k = e(() => {
    (c(),
      o(),
      d(),
      t(),
      i(),
      (p = u()),
      ({ fn: m } = __STORYBOOK_MODULE_TEST__),
      (h = m()),
      (g = {
        isLoading: !1,
        details: {
          organisation: `Storybook Organisation`,
          trading: `Storybook Trading Pty Ltd`,
          branch: `Main Branch`,
          homeAccountId: `mock-home-account-id`,
          givenName: `Test`,
          familyName: `User`,
          email: `test@example.com`,
          abn: `12345678901`,
          userAcceptedTermsOfUse: !0,
          accountCreationCompleted: !0,
          accountContactCompleted: !0,
          currentTermsVersion: `1`,
          defaultOrganisationId: 1,
          organisationIsCompleted: !0,
          isDefaultOrganisation: !0,
          showBranchSelector: !1,
        },
        setAgree: h,
        setCompleted: h,
        setContactCompleted: h,
        setDefaultOrganisationId: h,
        setTargetOrganisation: h,
        setOrganisationAndBranch: h,
        setShowBranchSelector: h,
        setShowRFQSelectModal: h,
        setUserProfile: () => Promise.resolve(!0),
      }),
      (_ = {
        referenceId: `RFQ-2024-001234`,
        status: n.QuoteDrafted,
        requestedFor: `Storybook Organisation`,
        lastUpdated: new Date(`2024-03-15`),
        requestForQuote: {
          id: 1,
          manufacturer: `Fluke`,
          model: `87V`,
          serialNumber: `SN123456`,
          measurementCategory: `Electrical`,
          artefactType: `Multimeter`,
          requestSubmitted: new Date(`2024-03-15`),
          contactDetails: {
            firstName: `Test`,
            lastName: `User`,
            email: `test@example.com`,
            businessPhone: `02 1234 5678`,
          },
          hideFromDashboard: !1,
        },
      }),
      (v = {
        referenceId: `RFQ-2024-000892`,
        status: n.QuoteAvailable,
        requestedFor: `Storybook Organisation`,
        lastUpdated: new Date(`2024-02-20`),
        requestForQuote: {
          id: 2,
          manufacturer: `Keysight`,
          model: `U1242C`,
          serialNumber: `MY12345678`,
          measurementCategory: `Electrical`,
          artefactType: `Handheld Multimeter`,
          requestSubmitted: new Date(`2024-01-10`),
          contactDetails: {
            firstName: `Test`,
            lastName: `User`,
            email: `test@example.com`,
            businessPhone: `02 1234 5678`,
          },
          hideFromDashboard: !1,
        },
        quote: {
          quotationId: `Q-2024-000456`,
          artefactName: `Keysight U1242C Handheld Multimeter`,
          dateRequired: new Date(`2024-03-01`),
          offerDate: new Date(`2024-02-20`),
          validUntil: new Date(`2024-04-20`),
          nmiContactDetails: {
            firstName: `NMI`,
            lastName: `Officer`,
            email: `nmi@industry.gov.au`,
            businessPhone: `02 6213 6800`,
          },
        },
      }),
      (y = {
        referenceId: `RFQ-2023-009012`,
        status: n.ReportIssued,
        requestedFor: `Storybook Organisation`,
        lastUpdated: new Date(`2023-11-28`),
        requestForQuote: {
          id: 3,
          manufacturer: `Mettler Toledo`,
          model: `XPE205`,
          serialNumber: `B123456789`,
          measurementCategory: `Mass`,
          artefactType: `Analytical Balance`,
          requestSubmitted: new Date(`2023-09-01`),
          contactDetails: {
            firstName: `Test`,
            lastName: `User`,
            email: `test@example.com`,
            businessPhone: `02 1234 5678`,
          },
          hideFromDashboard: !1,
        },
        quote: {
          quotationId: `Q-2023-007777`,
          artefactName: `Mettler Toledo XPE205 Analytical Balance`,
          dateRequired: new Date(`2023-09-15`),
          offerDate: new Date(`2023-09-10`),
          validUntil: new Date(`2023-11-10`),
          nmiContactDetails: {
            firstName: `NMI`,
            lastName: `Officer`,
            email: `nmi@industry.gov.au`,
            businessPhone: `02 6213 6800`,
          },
        },
        report: {
          reportId: `NMI/T/C/12345`,
          invoiceNumber: `INV-2023-009012`,
          dateRequired: new Date(`2023-09-15`),
          dateReceived: new Date(`2023-09-16`),
          dateIssued: new Date(`2023-11-25`),
          targetReportDate: new Date(`2023-11-28`),
          returnMethod: `Courier`,
          dateDispatched: new Date(`2023-11-28`),
          carrier: `TNT`,
          consignmentNote: `CON123456789`,
        },
      }),
      (b = { ...s({ isLoading: g.isLoading }), details: g.details }),
      (x = {
        setAgree: g.setAgree,
        setCompleted: g.setCompleted,
        setContactCompleted: g.setContactCompleted,
        setDefaultOrganisationId: g.setDefaultOrganisationId,
        setTargetOrganisation: g.setTargetOrganisation,
        setOrganisationAndBranch: g.setOrganisationAndBranch,
        setShowBranchSelector: g.setShowBranchSelector,
        setShowRFQSelectModal: g.setShowRFQSelectModal,
        setUserProfile: g.setUserProfile,
      }),
      (S = (e) =>
        (0, p.jsx)(r.Provider, {
          value: b,
          children: (0, p.jsx)(a.Provider, {
            value: x,
            children: (0, p.jsx)(`ul`, {
              style: { listStyle: `none`, padding: 0, margin: 0 },
              children: (0, p.jsx)(e, {}),
            }),
          }),
        })),
      (C = l.meta({
        title: `Dashboard/RequestItem`,
        component: f,
        parameters: { layout: `padded` },
        decorators: [S],
      })),
      (w = C.story({ args: { request: _ } })),
      (T = C.story({ args: { request: v } })),
      (E = C.story({ args: { request: y } })),
      (D = C.story({
        args: { request: _ },
        render: () =>
          (0, p.jsxs)(p.Fragment, {
            children: [
              (0, p.jsx)(f, { request: _ }),
              (0, p.jsx)(f, { request: v }),
              (0, p.jsx)(f, { request: y }),
            ],
          }),
      })),
      (O = [
        `DraftRequest`,
        `QuoteAvailable`,
        `ReportIssued`,
        `AllRequestStates`,
      ]),
      (w.input.parameters = {
        ...w.input.parameters,
        docs: {
          ...w.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: {
    request: draftRequest
  }
})`,
            ...w.input.parameters?.docs?.source,
          },
        },
      }),
      (T.input.parameters = {
        ...T.input.parameters,
        docs: {
          ...T.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: {
    request: quoteAvailableRequest
  }
})`,
            ...T.input.parameters?.docs?.source,
          },
        },
      }),
      (E.input.parameters = {
        ...E.input.parameters,
        docs: {
          ...E.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: {
    request: reportIssuedRequest
  }
})`,
            ...E.input.parameters?.docs?.source,
          },
        },
      }),
      (D.input.parameters = {
        ...D.input.parameters,
        docs: {
          ...D.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: {
    request: draftRequest
  },
  render: () => <>\r
      <RequestItem request={draftRequest} />\r
      <RequestItem request={quoteAvailableRequest} />\r
      <RequestItem request={reportIssuedRequest} />\r
    </>
})`,
            ...D.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
k();
export {
  D as AllRequestStates,
  w as DraftRequest,
  T as QuoteAvailable,
  E as ReportIssued,
  O as __namedExportsOrder,
};
