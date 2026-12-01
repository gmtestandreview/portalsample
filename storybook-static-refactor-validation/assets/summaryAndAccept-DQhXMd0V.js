'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import {
  C as t,
  G as n,
  J as r,
  R as i,
  T as a,
  b as o,
  ft as s,
  ht as c,
  nt as l,
  ot as u,
  rt as d,
  x as f,
} from './iframe-CffCyD2k.js';
import {
  c as p,
  g as m,
  p as h,
  t as g,
  y as _,
} from './react-runtime-CRRwjgl8.js';
import { d as v, t as y } from './auth-D86Cnsxy.js';
import {
  I as ee,
  L as b,
  O as x,
  b as te,
  c as S,
  k as C,
  s as w,
  y as T,
} from './ui-CQTUr4_P.js';
import { n as ne, r as re, t as ie } from './Accordion-Dio9L3m1.js';
import { n as ae, t as oe } from './types-Bt4vXtWh.js';
import { n as se, t as ce } from './BlockUISpinner-CYOs6fVk.js';
import { n as le, t as ue } from './EditButton-CoLdxpBz.js';
import { n as de, t as fe } from './ExternalLinkIcon-BH6tiCxg.js';
import { n as pe, t as me } from './InTextLink-BcuacGE8.js';
import { n as he, t as ge } from './useBodyClass-2A_FMJQt.js';
import { n as _e, t as ve } from './HeaderIntroText-DhTdJ8B-.js';
import { i as ye, t as be } from './hooks-U-__0z3o.js';
import { d as xe, l as Se, n as Ce } from './notification-Cmv39Nl4.js';
import { c as we, s as Te } from './utils-Dql9EB1N.js';
import {
  o as Ee,
  p as De,
  s as E,
  v as Oe,
} from './helperFunctions-o35Al9dn.js';
import {
  a as ke,
  i as Ae,
  n as je,
  t as Me,
} from './SummaryDisplay-DzHDAccP.js';
import { n as Ne, t as D } from './RhfTextInput-CV6JRHVx.js';
import { n as Pe, t as Fe } from './RhfCheckbox-CH98z0Bl.js';
import { n as Ie, t as Le } from './phoneFormat-Dx8HoO81.js';
import { n as Re, t as ze } from './RhfNumberInput-BoTBXjI3.js';
import { n as Be, t as Ve } from './RhfTextAreaInput-B2NzJEI7.js';
import { n as He, t as O } from './RhfRadioButtonGroup-JPRFkrB6.js';
import { n as Ue, t as We } from './RhfAddressLookup-DUZmLLqC.js';
import { n as Ge, t as Ke } from './silentRequest-DpZYktsX.js';
import { n as k, t as A } from './AppLogger-C-6zMpdQ.js';
import { n as qe, r as Je } from './utils-D9AvB0Qb.js';
import { n as Ye, t as Xe } from './rhfFormApiContext-BlnJBzo9.js';
import { n as Ze, t as j } from './RhfHidableField-DtuH_I3n.js';
import { n as Qe, t as $e } from './AcceptQuoteStepInfo-Cax644mV.js';
import { n as et, t as tt } from './ContactSummary-Ce2c20GN.js';
import { n as nt, t as rt } from './authenticatedClient-8sL1H35f.js';
import {
  a as it,
  i as at,
  n as ot,
  o as st,
  r as ct,
  t as lt,
} from './quoteDetails-BoNBcRN4.js';
import { n as ut, t as dt } from './RhfContactDetails-D6VyCKMH.js';
import { n as ft, t as pt } from './NoDeliveryInfoPanel-CJb1EgzN.js';
import { n as mt, t as ht } from './NMIContactDetails-DDzAs4ye.js';
import { a as gt, i as _t, n as vt } from './dashboardShared-BFM8Sr89.js';
import { i as yt, n as bt, r as xt, t as St } from './ViewPdfQuote-BOqhTRWp.js';
var M, Ct;
function wt() {
  return (wt = e(() => {
    (S(),
      c(),
      Ue(),
      He(),
      Ne(),
      Ze(),
      De(),
      (M = m()),
      (Ct = ({ streetAddress: e, postalAddress: t }) =>
        (0, M.jsxs)(w, {
          className: `mb-4`,
          children: [
            (0, M.jsx)(`h2`, { children: `Report recipient organisation` }),
            (0, M.jsx)(D, {
              label: `Organisation name for report`,
              name: `organisationName`,
            }),
            (0, M.jsx)(O, {
              legend: `Organisation address for report`,
              name: `reportAddressType`,
              id: `q-reportAddressType`,
              containerClassName: `mb-3`,
              options: [
                {
                  label: `Business street address`,
                  value: d.BusinessAddress,
                  descriptor: E(e),
                  id: `returnAddressType-BusinessAddress`,
                },
                {
                  label: `Business postal address`,
                  value: d.PostalAddress,
                  descriptor: E(t),
                  id: `returnAddressType-PostalAddress`,
                },
                {
                  label: `Other`,
                  value: d.Other,
                  id: `returnAddressType-Other`,
                },
              ],
            }),
            (0, M.jsx)(j, {
              name: `businessStreetAddress`,
              children: (0, M.jsx)(`div`, {
                className: `px-5`,
                children: (0, M.jsx)(We, {
                  name: `businessStreetAddress`,
                  label: `Business street address`,
                  maxResults: 10,
                  placeholder: `Start typing the business street address`,
                }),
              }),
            }),
          ],
        })));
    try {
      ((Ct.displayName = `reportRecipientFormFields`),
        (Ct.__docgenInfo = {
          description: ``,
          displayName: `reportRecipientFormFields`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/routes/acceptQuote/reportRecipientFormFields.tsx`,
          methods: [],
          props: {
            streetAddress: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/reportRecipientFormFields.tsx`,
                  name: `ReportRecipientFormFieldsProps`,
                },
              ],
              description: ``,
              name: `streetAddress`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/reportRecipientFormFields.tsx`,
                name: `ReportRecipientFormFieldsProps`,
              },
              required: !1,
              tags: {},
              type: { name: `AddressDetailsDto | undefined` },
            },
            postalAddress: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/reportRecipientFormFields.tsx`,
                  name: `ReportRecipientFormFieldsProps`,
                },
              ],
              description: ``,
              name: `postalAddress`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/reportRecipientFormFields.tsx`,
                name: `ReportRecipientFormFieldsProps`,
              },
              required: !1,
              tags: {},
              type: { name: `AddressDetailsDto | undefined` },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
var N, Tt, Et, Dt;
function Ot() {
  return (Ot = e(() => {
    (S(),
      c(),
      je(),
      De(),
      (N = m()),
      (Tt = `Organisation address for report`),
      (Et = ({ address: e }) =>
        (0, N.jsxs)(N.Fragment, {
          children: [
            (0, N.jsx)(`div`, { className: `form-label mb-0`, children: Tt }),
            (0, N.jsx)(`p`, { children: E(e) }),
          ],
        })),
      (Dt = ({
        values: e,
        reportAddressType: t,
        streetAddress: n,
        postalAddress: r,
      }) => {
        let { organisationName: i, businessStreetAddress: a } =
          e.reportRecipient ?? {};
        return (0, N.jsxs)(w, {
          className: `mb-4`,
          children: [
            (0, N.jsx)(`h2`, {
              className: `h3 my-3`,
              children: `Report recipient organisation`,
            }),
            (0, N.jsx)(Me, {
              label: `Organisation name for report`,
              id: `reportRecipient.organisationName`,
              as: `p`,
              value: i,
            }),
            t === d.Other &&
              (0, N.jsx)(Me, {
                label: Tt,
                id: `reportRecipient.businessStreetAddress`,
                as: `span`,
                value: a ? E(a) : `-`,
              }),
            t === d.BusinessAddress && (0, N.jsx)(Et, { address: n }),
            t === d.PostalAddress && (0, N.jsx)(Et, { address: r }),
          ],
        });
      }));
    try {
      ((Dt.displayName = `ReportRecipientSummary`),
        (Dt.__docgenInfo = {
          description:
            'Read-only report recipient section. Form-free twin of `ReportRecipient` in\nsummary mode.',
          displayName: `ReportRecipientSummary`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/routes/acceptQuote/summary/ReportRecipientSummary.tsx`,
          methods: [],
          props: {
            reportAddressType: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/summary/ReportRecipientSummary.tsx`,
                  name: `ReportRecipientSummaryProps`,
                },
              ],
              description: ``,
              name: `reportAddressType`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/summary/ReportRecipientSummary.tsx`,
                name: `ReportRecipientSummaryProps`,
              },
              required: !0,
              tags: {},
              type: {
                name: `enum`,
                raw: `ReportAddressTypeValues | undefined`,
                value: [
                  { value: `undefined` },
                  {
                    value: `"BusinessAddress"`,
                    description: ``,
                    fullComment: ``,
                    tags: {},
                  },
                  {
                    value: `"PostalAddress"`,
                    description: ``,
                    fullComment: ``,
                    tags: {},
                  },
                  {
                    value: `"Other"`,
                    description: ``,
                    fullComment: ``,
                    tags: {},
                  },
                ],
              },
            },
            streetAddress: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/summary/ReportRecipientSummary.tsx`,
                  name: `ReportRecipientSummaryProps`,
                },
              ],
              description: ``,
              name: `streetAddress`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/summary/ReportRecipientSummary.tsx`,
                name: `ReportRecipientSummaryProps`,
              },
              required: !0,
              tags: {},
              type: { name: `AddressDetailsDto | undefined` },
            },
            postalAddress: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/summary/ReportRecipientSummary.tsx`,
                  name: `ReportRecipientSummaryProps`,
                },
              ],
              description: ``,
              name: `postalAddress`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/summary/ReportRecipientSummary.tsx`,
                name: `ReportRecipientSummaryProps`,
              },
              required: !0,
              tags: {},
              type: { name: `AddressDetailsDto | undefined` },
            },
            values: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/summary/types.ts`,
                  name: `AcceptQuoteSummarySectionProps`,
                },
              ],
              description: ``,
              name: `values`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/summary/types.ts`,
                name: `AcceptQuoteSummarySectionProps`,
              },
              required: !0,
              tags: {},
              type: { name: `SummaryAndAcceptStep` },
            },
            hidden: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/summary/types.ts`,
                  name: `AcceptQuoteSummarySectionProps`,
                },
              ],
              description:
                "The page's hiding rules, keyed like the values (see `summaryAndAcceptProps`).",
              name: `hidden`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/summary/types.ts`,
                name: `AcceptQuoteSummarySectionProps`,
              },
              required: !0,
              tags: {},
              type: {
                name: `Hideable<Partial<SummaryAndAcceptStep>, Partial<SummaryAndAcceptStep>>`,
              },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
var P, F, I;
function kt() {
  return (kt = e(() => {
    (y(),
      (P = _()),
      c(),
      be(),
      wt(),
      k(),
      Ke(),
      Ot(),
      Qe(),
      (F = m()),
      (I = (e) => {
        let { isSummary: t, id: n } = e,
          { accounts: r, instance: a } = v(),
          [o, s] = (0, P.useState)(!1),
          [c, l] = (0, P.useState)(),
          [u, d] = (0, P.useState)(),
          [f, p] = (0, P.useState)(),
          m = ye()?.details?.homeAccountId,
          h = (0, P.useRef)(0),
          g = (0, P.useCallback)(async () => {
            try {
              A.verbose(`ReportRecipient.getAcceptQuotePreInfo`, {
                homeAccountId: m,
              });
              let e = new i(),
                t = await a.acquireTokenSilent(Ge(r[0]));
              return (
                e.setAuthToken(t.accessToken),
                n === void 0
                  ? { kind: `inactive` }
                  : { kind: `loaded`, step: await e.getReportRecipient(n) }
              );
            } catch (e) {
              return (
                A.error(`Failed to load AcceptQuotePreInfo`, e, { Id: n }),
                { kind: `inactive` }
              );
            }
          }, [r, m, n, a]);
        return (
          (0, P.useEffect)(() => {
            let e = ++h.current,
              t = !0;
            return (
              (async () => {
                s(!0);
                let n = await g();
                if (t && h.current === e) {
                  if (n.kind === `loaded`) {
                    let { step: e } = n;
                    (l(e),
                      p(e.rfqOrganisation?.streetAddress),
                      d(
                        e.rfqOrganisation?.postalAddressSameAsStreetAddress
                          ? e.rfqOrganisation.streetAddress
                          : e.rfqOrganisation?.postalAddress,
                      ));
                  }
                  s(!1);
                }
              })(),
              () => {
                t = !1;
              }
            );
          }, [g]),
          (0, F.jsxs)(F.Fragment, {
            children: [
              (0, F.jsxs)($e, {
                isLoading: o,
                showInfo: !t,
                children: [
                  (0, F.jsx)(`strong`, { children: `Important information` }),
                  (0, F.jsx)(`p`, {
                    children: `You may nominate an organisation for the report by filling out the details below.`,
                  }),
                  (0, F.jsxs)(`p`, {
                    children: [
                      (0, F.jsx)(`strong`, { children: `Note:` }),
                      ` The Measurement report will be addressed to the organisation provided below. The report will be made available only through the Portal and to the organisation submitting the request.`,
                    ],
                  }),
                ],
              }),
              !t && (0, F.jsx)(Ct, { streetAddress: f, postalAddress: u }),
              t &&
                (0, F.jsx)(Dt, {
                  values: e.summaryValues ?? {},
                  hidden: e.summaryHidden ?? {},
                  reportAddressType: c?.reportAddressType,
                  streetAddress: f,
                  postalAddress: u,
                }),
            ],
          })
        );
      }));
    try {
      ((I.displayName = `reportRecipient`),
        (I.__docgenInfo = {
          description: `Collects and displays the recipient details for an accepted quote.`,
          displayName: `reportRecipient`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/routes/acceptQuote/reportRecipient.tsx`,
          methods: [],
          props: {
            id: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/types.ts`,
                  name: `AcceptQuoteStepProps`,
                },
              ],
              description: ``,
              name: `id`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/types.ts`,
                name: `AcceptQuoteStepProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            name: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/types.ts`,
                  name: `AcceptQuoteStepProps`,
                },
              ],
              description: ``,
              name: `name`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/types.ts`,
                name: `AcceptQuoteStepProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            isSummary: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/types.ts`,
                  name: `AcceptQuoteStepProps`,
                },
              ],
              description: ``,
              name: `isSummary`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/types.ts`,
                name: `AcceptQuoteStepProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            cRMQuoteRequestId: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/types.ts`,
                  name: `AcceptQuoteStepProps`,
                },
              ],
              description: ``,
              name: `cRMQuoteRequestId`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/types.ts`,
                name: `AcceptQuoteStepProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            isSubmitted: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/types.ts`,
                  name: `AcceptQuoteStepProps`,
                },
              ],
              description: ``,
              name: `isSubmitted`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/types.ts`,
                name: `AcceptQuoteStepProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            summaryValues: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/types.ts`,
                  name: `AcceptQuoteStepProps`,
                },
              ],
              description: ``,
              name: `summaryValues`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/types.ts`,
                name: `AcceptQuoteStepProps`,
              },
              required: !1,
              tags: {},
              type: { name: `SummaryAndAcceptStep | undefined` },
            },
            summaryHidden: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/types.ts`,
                  name: `AcceptQuoteStepProps`,
                },
              ],
              description: ``,
              name: `summaryHidden`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/types.ts`,
                name: `AcceptQuoteStepProps`,
              },
              required: !1,
              tags: {},
              type: {
                name: `Hideable<Partial<SummaryAndAcceptStep>, Partial<SummaryAndAcceptStep>> | undefined`,
              },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
var L, R, At, jt, Mt, Nt, Pt, Ft, It;
function Lt() {
  return (Lt = e(() => {
    (C(),
      te(),
      S(),
      o(),
      c(),
      ke(),
      Ie(),
      (L = m()),
      (R = ({ name: e, label: n, placeholder: r, inlineHelp: i }) => {
        let { control: a } = t(),
          {
            field: o,
            fieldState: s,
            formState: c,
          } = f({ control: a, name: e }),
          l = i ? `help-${e}` : void 0,
          u = `${e}-validation-msg`,
          d = (s.isTouched || c.isSubmitted) && s.error?.message;
        return (0, L.jsxs)(T.Group, {
          className: `form-field-container`,
          controlId: e,
          children: [
            (0, L.jsx)(T.Label, { children: n }),
            i
              ? (0, L.jsx)(T.Text, {
                  as: `p`,
                  id: l,
                  className: `contextual-help`,
                  children: i,
                })
              : null,
            (0, L.jsx)(T.Control, {
              ...o,
              className: `form-field form-text-input`,
              value: o.value ?? ``,
              placeholder: r,
              isInvalid: !!d,
              'aria-describedby': d ? u : l,
              onBlur: () => {
                (o.onChange((o.value ?? ``).trim()), o.onBlur());
              },
            }),
            d &&
              (0, L.jsx)(T.Control.Feedback, {
                type: `invalid`,
                id: u,
                className: `form-validation-message`,
                children: s.error?.message,
              }),
          ],
        });
      }),
      (At = [
        {
          label: `The main contact person for this request`,
          value: r.SamePerson,
          id: `invoiceSentTo-SamePerson`,
        },
        {
          label: `A different invoice contact person`,
          value: r.DifferentPerson,
          id: `invoiceSentTo-DifferentPerson`,
        },
      ]),
      (jt = () => {
        let { control: e } = t(),
          { field: n } = f({ control: e, name: `invoiceSentTo` });
        return (0, L.jsxs)(`fieldset`, {
          children: [
            (0, L.jsx)(`legend`, {
              id: `q-invoiceSentTo`,
              children: `The invoice will be sent to the following contact`,
            }),
            (0, L.jsx)(T.Group, {
              id: `invoiceSentTo`,
              className: `form-field-container`,
              tabIndex: -1,
              children: At.map((e) =>
                (0, L.jsxs)(
                  `div`,
                  {
                    className: `radio-button`,
                    children: [
                      (0, L.jsx)(`input`, {
                        ref: n.ref,
                        name: n.name,
                        type: `radio`,
                        id: e.id,
                        value: e.value,
                        checked: n.value === e.value,
                        onChange: () => {
                          n.onChange(e.value);
                        },
                        onBlur: n.onBlur,
                      }),
                      (0, L.jsx)(`label`, {
                        htmlFor: e.id,
                        'data-testid': e.id,
                        className: `form-field`,
                        children: e.label,
                      }),
                    ],
                  },
                  e.value,
                ),
              ),
            }),
          ],
        });
      }),
      (Mt = Object.values(s).map((e) => ({
        value: e,
        displayText: e.replace(/([A-Z])/g, ` $1`).trim(),
      }))),
      (Nt = () => {
        let { control: e } = t(),
          {
            field: n,
            fieldState: r,
            formState: i,
          } = f({ control: e, name: `contact.title` }),
          a = `contact.title-validation-msg`,
          o = (r.isTouched || i.isSubmitted) && r.error?.message;
        return (0, L.jsxs)(T.Group, {
          controlId: `contact.title`,
          className: `form-field-container`,
          children: [
            (0, L.jsx)(T.Label, { children: `Title (optional)` }),
            (0, L.jsxs)(`div`, {
              className: `d-grid gap-2`,
              children: [
                (0, L.jsxs)(T.Control, {
                  ...n,
                  as: `select`,
                  value: n.value ?? ``,
                  className: `form-field form-select`,
                  isInvalid: !!o,
                  'aria-describedby': o ? a : void 0,
                  children: [
                    (0, L.jsx)(`option`, {
                      value: ``,
                      children: `Please select`,
                    }),
                    Mt.map((e) =>
                      (0, L.jsx)(
                        `option`,
                        { value: e.value, children: e.displayText },
                        e.value,
                      ),
                    ),
                  ],
                }),
                o &&
                  (0, L.jsx)(T.Control.Feedback, {
                    type: `invalid`,
                    id: a,
                    children: r.error?.message,
                  }),
              ],
            }),
          ],
        });
      }),
      (Pt = ({ name: e, label: n, format: r }) => {
        let { control: i } = t(),
          {
            field: a,
            fieldState: o,
            formState: s,
          } = f({ control: i, name: e }),
          c = `${e}-validation-msg`,
          l = (o.isTouched || s.isSubmitted) && o.error?.message,
          u = typeof r == `function` ? r(a.value) : r,
          { ref: d, ...p } = a;
        return (0, L.jsxs)(T.Group, {
          className: `form-field-container`,
          controlId: e,
          children: [
            (0, L.jsx)(T.Label, { children: n }),
            (0, L.jsx)(Ae, {
              ...p,
              getInputRef: d,
              customInput: T.Control,
              type: `text`,
              className: `form-field form-text-input mb-0`,
              value: a.value ?? ``,
              format: u,
              isInvalid: !!l,
              'aria-describedby': l ? c : void 0,
            }),
            l &&
              (0, L.jsx)(T.Control.Feedback, {
                type: `invalid`,
                id: c,
                className: `form-validation-message`,
                children: o.error?.message,
              }),
          ],
        });
      }),
      (Ft = () => {
        let { control: e } = t(),
          n = a({ control: e, name: `contact.title` });
        return (0, L.jsxs)(T.Group, {
          children: [
            (0, L.jsxs)(w, {
              children: [
                (0, L.jsx)(x, { md: 6, children: (0, L.jsx)(Nt, {}) }),
                (0, L.jsx)(x, {
                  md: 6,
                  children:
                    n === s.Other &&
                    (0, L.jsx)(R, {
                      name: `contact.titleOther`,
                      label: `If "Other"`,
                      placeholder: `Please enter title`,
                    }),
                }),
              ],
            }),
            (0, L.jsx)(w, {
              children: (0, L.jsx)(x, {
                children: (0, L.jsx)(R, {
                  name: `contact.firstName`,
                  label: `First name (optional)`,
                }),
              }),
            }),
            (0, L.jsx)(w, {
              children: (0, L.jsx)(x, {
                children: (0, L.jsx)(R, {
                  name: `contact.lastName`,
                  label: `Last name (optional)`,
                }),
              }),
            }),
            (0, L.jsx)(w, {
              children: (0, L.jsx)(x, {
                children: (0, L.jsx)(R, {
                  name: `contact.role`,
                  label: `Role (optional)`,
                }),
              }),
            }),
            (0, L.jsx)(w, {
              children: (0, L.jsx)(x, {
                children: (0, L.jsx)(Pt, {
                  name: `contact.phone`,
                  label: `Business phone (optional)`,
                  format: Le,
                }),
              }),
            }),
            (0, L.jsx)(w, {
              children: (0, L.jsx)(x, {
                children: (0, L.jsx)(Pt, {
                  name: `contact.mobile`,
                  label: `Mobile phone (optional)`,
                  format: `#### ### ###`,
                }),
              }),
            }),
            (0, L.jsx)(w, {
              children: (0, L.jsx)(x, {
                children: (0, L.jsx)(R, {
                  name: `contact.email`,
                  label: `Email address`,
                }),
              }),
            }),
          ],
        });
      }),
      (It = ({ quotationId: e }) => {
        let { control: n } = t(),
          i = a({ control: n, name: `invoiceSentTo` });
        return (0, L.jsxs)(L.Fragment, {
          children: [
            (0, L.jsxs)(w, {
              className: `mb-4`,
              children: [
                (0, L.jsx)(R, {
                  label: `Purchase Order (PO) number (optional)`,
                  name: `purchaseOrderNo`,
                  placeholder: `Enter purchase order number`,
                  inlineHelp: (0, L.jsxs)(L.Fragment, {
                    children: [
                      `Purchase order can be provided at a later date.`,
                      (0, L.jsxs)(`span`, {
                        className: `d-block pt-1`,
                        children: [`Your NMI Quotation ID`, e && ` ${e}`],
                      }),
                    ],
                  }),
                }),
                (0, L.jsx)(jt, {}),
              ],
            }),
            i !== r.SamePerson &&
              (0, L.jsxs)(w, {
                className: `mb-4`,
                children: [
                  (0, L.jsx)(`h2`, { children: `Invoice contact person` }),
                  (0, L.jsx)(Ft, {}),
                ],
              }),
          ],
        });
      }));
    try {
      ((It.displayName = `paymentDetailsFormFields`),
        (It.__docgenInfo = {
          description: ``,
          displayName: `paymentDetailsFormFields`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/routes/acceptQuote/paymentDetailsFormFields.tsx`,
          methods: [],
          props: {
            quotationId: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/paymentDetailsFormFields.tsx`,
                  name: `PaymentDetailsFormFieldsProps`,
                },
              ],
              description: ``,
              name: `quotationId`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/paymentDetailsFormFields.tsx`,
                name: `PaymentDetailsFormFieldsProps`,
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
var Rt, z;
function zt() {
  return (zt = e(() => {
    (et(),
      (Rt = m()),
      (z = ({ name: e, contact: t, hideTitleOther: n, labels: r }) => {
        if (t === ``)
          return (0, Rt.jsx)(`span`, { children: `No details added` });
        let i = t?.title;
        return (0, Rt.jsx)(tt, {
          name: e,
          contact: i === `` ? { ...t, title: void 0 } : t,
          hideTitleOther: n,
          ...(r === void 0 ? {} : { labels: r }),
        });
      }));
    try {
      ((z.displayName = `ContactBlockSummary`),
        (z.__docgenInfo = {
          description: `Read-only contact block of an accept-quote step. Form-free twin of
\`ContactDetailsInput\` in summary mode, which printed the empty title row
only for the request-for-quote contact and never for these contacts.`,
          displayName: `ContactBlockSummary`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/routes/acceptQuote/summary/ContactBlockSummary.tsx`,
          methods: [],
          props: {
            name: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/summary/ContactBlockSummary.tsx`,
                  name: `ContactBlockSummaryProps`,
                },
              ],
              description:
                'Id prefix for the rows, e.g. `paymentDetails.contact`.',
              name: `name`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/summary/ContactBlockSummary.tsx`,
                name: `ContactBlockSummaryProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            contact: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/summary/ContactBlockSummary.tsx`,
                  name: `ContactBlockSummaryProps`,
                },
              ],
              description: ``,
              name: `contact`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/summary/ContactBlockSummary.tsx`,
                name: `ContactBlockSummaryProps`,
              },
              required: !0,
              tags: {},
              type: { name: `ContactDto | undefined` },
            },
            hideTitleOther: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/summary/ContactBlockSummary.tsx`,
                  name: `ContactBlockSummaryProps`,
                },
              ],
              description: ``,
              name: `hideTitleOther`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/summary/ContactBlockSummary.tsx`,
                name: `ContactBlockSummaryProps`,
              },
              required: !0,
              tags: {},
              type: { name: `boolean` },
            },
            labels: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/summary/ContactBlockSummary.tsx`,
                  name: `ContactBlockSummaryProps`,
                },
              ],
              description: ``,
              name: `labels`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/summary/ContactBlockSummary.tsx`,
                name: `ContactBlockSummaryProps`,
              },
              required: !1,
              tags: {},
              type: { name: `ContactSummaryLabels | undefined` },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
var Bt, B;
function Vt() {
  return (Vt = e(() => {
    (je(),
      (Bt = m()),
      (B = ({ legend: e, id: t, value: n, options: r }) =>
        n
          ? (0, Bt.jsx)(Me, {
              label: e,
              value: r.find((e) => e.value === n)?.label ?? `No details added`,
              id: t,
              as: `span`,
            })
          : null));
    try {
      ((B.displayName = `OptionSummary`),
        (B.__docgenInfo = {
          description:
            'Read-only radio answer: the label of the chosen option, or nothing while\nno answer was given. Form-free twin of `RadioButtonGroup` in summary mode.',
          displayName: `OptionSummary`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/routes/acceptQuote/summary/OptionSummary.tsx`,
          methods: [],
          props: {
            legend: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/summary/OptionSummary.tsx`,
                  name: `OptionSummaryProps`,
                },
              ],
              description: ``,
              name: `legend`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/summary/OptionSummary.tsx`,
                name: `OptionSummaryProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            id: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/summary/OptionSummary.tsx`,
                  name: `OptionSummaryProps`,
                },
              ],
              description: ``,
              name: `id`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/summary/OptionSummary.tsx`,
                name: `OptionSummaryProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            value: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/summary/OptionSummary.tsx`,
                  name: `OptionSummaryProps`,
                },
              ],
              description: ``,
              name: `value`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/summary/OptionSummary.tsx`,
                name: `OptionSummaryProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string | undefined` },
            },
            options: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/summary/OptionSummary.tsx`,
                  name: `OptionSummaryProps`,
                },
              ],
              description: ``,
              name: `options`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/summary/OptionSummary.tsx`,
                name: `OptionSummaryProps`,
              },
              required: !0,
              tags: {},
              type: { name: `readonly { label: string; value: string; }[]` },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
var V;
function Ht() {
  return (Ht = e(() => {
    (qe(), (V = ({ hidden: e, values: t }, n) => Je(n, e, t)));
  }))();
}
var H, Ut, Wt, Gt;
function Kt() {
  return (Kt = e(() => {
    (S(),
      je(),
      zt(),
      Vt(),
      Ht(),
      (H = m()),
      (Ut = [
        {
          label: `The main contact person for this request`,
          value: `SamePerson`,
        },
        {
          label: `A different invoice contact person`,
          value: `DifferentPerson`,
        },
      ]),
      (Wt = {
        firstName: `First name (optional)`,
        lastName: `Last name (optional)`,
        phone: `Business phone (optional)`,
        mobile: `Mobile phone (optional)`,
      }),
      (Gt = (e) => {
        let { values: t } = e,
          n = t.paymentDetails;
        return (0, H.jsxs)(H.Fragment, {
          children: [
            (0, H.jsxs)(w, {
              className: `mb-4`,
              children: [
                (0, H.jsx)(Me, {
                  label: `Purchase Order (PO) number (optional)`,
                  id: `paymentDetails.purchaseOrderNo`,
                  as: `p`,
                  value: n?.purchaseOrderNo,
                }),
                (0, H.jsx)(B, {
                  legend: `The invoice will be sent to the following contact`,
                  id: `q-invoiceSentTo`,
                  value: n?.invoiceSentTo,
                  options: Ut,
                }),
              ],
            }),
            !V(e, `paymentDetails.rfqHide`) &&
              (0, H.jsxs)(w, {
                className: `mb-4`,
                children: [
                  (0, H.jsx)(`h2`, {
                    className: `h4 my-3`,
                    children: `Invoice contact person`,
                  }),
                  (0, H.jsx)(z, {
                    name: `requestForQuote.contact`,
                    contact: t.requestForQuote?.contact,
                    hideTitleOther: V(e, `requestForQuote.contact.titleOther`),
                  }),
                ],
              }),
            !V(e, `paymentDetails.contactHide`) &&
              (0, H.jsxs)(w, {
                className: `mb-4`,
                children: [
                  (0, H.jsx)(`h2`, {
                    className: `h4 my-3`,
                    children: `Invoice contact person`,
                  }),
                  (0, H.jsx)(z, {
                    name: `paymentDetails.contact`,
                    contact: n?.contact,
                    hideTitleOther: V(e, `paymentDetails.contact.titleOther`),
                    labels: Wt,
                  }),
                ],
              }),
          ],
        });
      }));
    try {
      ((Gt.displayName = `PaymentDetailsSummary`),
        (Gt.__docgenInfo = {
          description:
            'Read-only payment section. Form-free twin of `PaymentDetails` in summary\nmode.',
          displayName: `PaymentDetailsSummary`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/routes/acceptQuote/summary/PaymentDetailsSummary.tsx`,
          methods: [],
          props: {
            values: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/summary/types.ts`,
                  name: `AcceptQuoteSummarySectionProps`,
                },
              ],
              description: ``,
              name: `values`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/summary/types.ts`,
                name: `AcceptQuoteSummarySectionProps`,
              },
              required: !0,
              tags: {},
              type: { name: `SummaryAndAcceptStep` },
            },
            hidden: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/summary/types.ts`,
                  name: `AcceptQuoteSummarySectionProps`,
                },
              ],
              description:
                "The page's hiding rules, keyed like the values (see `summaryAndAcceptProps`).",
              name: `hidden`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/summary/types.ts`,
                name: `AcceptQuoteSummarySectionProps`,
              },
              required: !0,
              tags: {},
              type: {
                name: `Hideable<Partial<SummaryAndAcceptStep>, Partial<SummaryAndAcceptStep>>`,
              },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
var U, W, qt;
function Jt() {
  return (Jt = e(() => {
    (y(),
      (U = _()),
      c(),
      Ke(),
      k(),
      Lt(),
      Kt(),
      Qe(),
      (W = m()),
      (qt = (e) => {
        let { isSummary: t, id: n } = e,
          { accounts: r, instance: a } = v(),
          [o, s] = (0, U.useState)(!1),
          [c, l] = (0, U.useState)(),
          u = (0, U.useRef)(0),
          d = (0, U.useCallback)(async () => {
            try {
              A.verbose(`PaymentDetails.getAcceptQuotePreInfo`, { Id: n });
              let e = new i(),
                t = await a.acquireTokenSilent(Ge(r[0]));
              return (
                e.setAuthToken(t.accessToken),
                n === void 0
                  ? { kind: `inactive` }
                  : {
                      kind: `loaded`,
                      preInfo: (await e.getPaymentDetails(n))
                        .acceptQuotePreInfo,
                    }
              );
            } catch (e) {
              return (
                A.error(`Failed to load Payment details`, e, { Id: n }),
                { kind: `inactive` }
              );
            }
          }, [r, n, a]);
        return (
          (0, U.useEffect)(() => {
            let e = ++u.current,
              t = !0;
            return (
              (async () => {
                s(!0);
                let n = await d();
                t &&
                  u.current === e &&
                  (l(n.kind === `loaded` ? n.preInfo : void 0), s(!1));
              })(),
              () => {
                t = !1;
              }
            );
          }, [d]),
          (0, W.jsxs)(W.Fragment, {
            children: [
              (0, W.jsxs)($e, {
                isLoading: o && !t,
                showInfo: !t,
                children: [
                  (0, W.jsx)(`p`, {
                    className: `mb-0`,
                    children: (0, W.jsx)(`strong`, {
                      children: `Important information`,
                    }),
                  }),
                  (0, W.jsx)(`p`, {
                    children: `A payment reference number will be provided on the invoice with payment details.`,
                  }),
                  c?.paymentTerms !== `Prepaid` &&
                    (0, W.jsxs)(`p`, {
                      children: [
                        (0, W.jsx)(`strong`, {
                          children: `Invoices must be paid within 30 days of NMI invoice date.`,
                        }),
                        ` `,
                        `Clients not meeting this condition may have this option withdrawn on future occasions.`,
                      ],
                    }),
                  c?.paymentTerms === `Prepaid` &&
                    (0, W.jsxs)(`p`, {
                      children: [
                        (0, W.jsx)(`strong`, {
                          children: `Prepayment required`,
                        }),
                        ` - An invoice will be forwarded following the receipt of this accepted quotation. Payment of the invoice is required and calibration may only commence once payment has been received.`,
                      ],
                    }),
                ],
              }),
              t
                ? (0, W.jsx)(Gt, {
                    values: e.summaryValues ?? {},
                    hidden: e.summaryHidden ?? {},
                  })
                : (0, W.jsx)(It, { quotationId: c?.quotationIdNum }),
            ],
          })
        );
      }));
    try {
      ((qt.displayName = `paymentDetails`),
        (qt.__docgenInfo = {
          description: ``,
          displayName: `paymentDetails`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/routes/acceptQuote/paymentDetails.tsx`,
          methods: [],
          props: {
            id: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/types.ts`,
                  name: `AcceptQuoteStepProps`,
                },
              ],
              description: ``,
              name: `id`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/types.ts`,
                name: `AcceptQuoteStepProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            name: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/types.ts`,
                  name: `AcceptQuoteStepProps`,
                },
              ],
              description: ``,
              name: `name`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/types.ts`,
                name: `AcceptQuoteStepProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            isSummary: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/types.ts`,
                  name: `AcceptQuoteStepProps`,
                },
              ],
              description: ``,
              name: `isSummary`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/types.ts`,
                name: `AcceptQuoteStepProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            cRMQuoteRequestId: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/types.ts`,
                  name: `AcceptQuoteStepProps`,
                },
              ],
              description: ``,
              name: `cRMQuoteRequestId`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/types.ts`,
                name: `AcceptQuoteStepProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            isSubmitted: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/types.ts`,
                  name: `AcceptQuoteStepProps`,
                },
              ],
              description: ``,
              name: `isSubmitted`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/types.ts`,
                name: `AcceptQuoteStepProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            summaryValues: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/types.ts`,
                  name: `AcceptQuoteStepProps`,
                },
              ],
              description: ``,
              name: `summaryValues`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/types.ts`,
                name: `AcceptQuoteStepProps`,
              },
              required: !1,
              tags: {},
              type: { name: `SummaryAndAcceptStep | undefined` },
            },
            summaryHidden: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/types.ts`,
                  name: `AcceptQuoteStepProps`,
                },
              ],
              description: ``,
              name: `summaryHidden`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/types.ts`,
                name: `AcceptQuoteStepProps`,
              },
              required: !1,
              tags: {},
              type: {
                name: `Hideable<Partial<SummaryAndAcceptStep>, Partial<SummaryAndAcceptStep>> | undefined`,
              },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
var Yt, Xt;
function Zt() {
  return (Zt = e(() => {
    ((Yt = [
      {
        label: `The main contact person for this request`,
        value: `SamePerson`,
        id: `returnContactType-SamePerson`,
      },
      {
        label: `A different return contact person`,
        value: `DifferentPerson`,
        id: `returnContactType-DifferentPerson`,
      },
    ]),
      (Xt = [
        {
          label: `Client to arrange when completed`,
          value: `ClientToArrange`,
          id: `returnMethod-ClientToArrange`,
        },
        {
          label: `Client will collect/pickup when completed`,
          value: `ClientWillCollect`,
          id: `returnMethod-ClientWillCollect`,
        },
        {
          label: `Client will provide carrier details below`,
          value: `ClientWillProvide`,
          id: `returnMethod-ClientWillProvide`,
        },
      ]));
  }))();
}
var G, Qt, $t, en, tn, nn, rn, an, on, sn, cn, ln, un;
function dn() {
  return (dn = e(() => {
    (S(),
      Ue(),
      Re(),
      He(),
      Be(),
      Ne(),
      ut(),
      Ze(),
      De(),
      Zt(),
      (G = m()),
      (Qt = 300),
      ($t = 3),
      (en = 13),
      (tn = 2),
      (nn = [
        { label: `Road`, value: `Road`, id: `shipmentMode-Road` },
        { label: `Air`, value: `Air`, id: `shipmentMode-Air` },
      ]),
      (rn = [
        { label: `Standard`, value: `Standard` },
        { label: `Same day`, value: `SameDay` },
        { label: `Next day`, value: `NextDay` },
        { label: `Off peak`, value: `OffPeak` },
        { label: `Economy`, value: `Economy` },
        { label: `Express`, value: `Express` },
        { label: `Overnight`, value: `Overnight` },
        {
          label: `Overnight first class priority`,
          value: `OvernightFirstClassPriority`,
        },
        { label: `Priority`, value: `Priority` },
      ].map((e) => ({ ...e, id: `shipmentPriority-${e.value}` }))),
      (an = () =>
        (0, G.jsxs)(G.Fragment, {
          children: [
            (0, G.jsxs)(w, {
              className: `mb-4`,
              children: [
                (0, G.jsx)(`h2`, { children: `Instrument/artefact return` }),
                (0, G.jsx)(`h3`, { children: `Return contact person` }),
                (0, G.jsx)(O, {
                  legend: `Please select your contact person for the returned instrument/artefact when the job has completed`,
                  name: `returnContactType`,
                  id: `q-returnContactType`,
                  options: Yt,
                }),
              ],
            }),
            (0, G.jsx)(j, {
              name: `contactHide`,
              children: (0, G.jsxs)(w, {
                className: `mb-4`,
                children: [
                  (0, G.jsx)(`h4`, {
                    children: `Return contact person details`,
                  }),
                  (0, G.jsx)(dt, { name: `contact` }, `contact`),
                ],
              }),
            }),
          ],
        })),
      (on = ({ streetAddress: e, postalAddress: t }) =>
        (0, G.jsxs)(w, {
          className: `mb-2`,
          children: [
            (0, G.jsx)(`h3`, {
              children: `Return organisation and address label`,
            }),
            (0, G.jsx)(D, {
              label: `Return organisation name (optional)`,
              name: `returnOrganisationName`,
              inlineHelp: (0, G.jsx)(`span`, {
                children: `Please confirm return organisation name and address for the return label for the instrument/artefact`,
              }),
            }),
            (0, G.jsx)(O, {
              legend: `Instrument/artefact return address`,
              name: `returnAddressType`,
              id: `q-returnAddressType`,
              inlineHelp: (0, G.jsxs)(`span`, {
                children: [
                  `Please select your return address for the instrument/artefact.`,
                  (0, G.jsx)(`br`, {}),
                  `To update your stored organisation details go to`,
                  (0, G.jsx)(`br`, {}),
                  `Dashboard >`,
                  `  Settings menu `,
                  (0, G.jsx)(`i`, { className: `icon-settings me-1` }),
                  `>`,
                  ` Manage organisation`,
                ],
              }),
              containerClassName: `mb-3`,
              options: [
                {
                  label: `Business street address`,
                  value: `BusinessAddress`,
                  descriptor: E(e),
                  id: `returnAddressType-BusinessAddress`,
                },
                {
                  label: `Business postal address`,
                  value: `PostalAddress`,
                  descriptor: E(t),
                  id: `returnAddressType-PostalAddress`,
                },
                {
                  label: `Other`,
                  value: `Other`,
                  id: `returnAddressType-Other`,
                },
              ],
            }),
            (0, G.jsx)(j, {
              name: `returnAddress`,
              children: (0, G.jsx)(`div`, {
                className: `px-5`,
                children: (0, G.jsx)(
                  We,
                  {
                    name: `returnAddress`,
                    label: `Return address`,
                    maxResults: 10,
                    placeholder: `Start typing and then select your address from the drop-down list`,
                  },
                  `returnAddress`,
                ),
              }),
            }),
          ],
        })),
      (sn = () =>
        (0, G.jsx)(`span`, {
          className: `d-block pt-1`,
          children: `Enter a maximum of 300 characters.`,
        })),
      (cn = () =>
        (0, G.jsxs)(j, {
          name: `carrierHide`,
          children: [
            (0, G.jsx)(Ve, {
              label: `Packaging notes (optional)`,
              name: `packagingNotes`,
              inlineHelp: (0, G.jsxs)(G.Fragment, {
                children: [
                  `Please specify packaging requirements if different to that as received at this Laboratory, extra charges may apply.`,
                  (0, G.jsx)(sn, {}),
                ],
              }),
              rows: $t,
              maxCharacters: Qt,
            }),
            (0, G.jsx)(`h3`, { className: `h4 my-3`, children: `Carrier` }),
            (0, G.jsx)(D, { label: `Carrier name`, name: `carrierName` }),
            (0, G.jsx)(D, {
              label: `Carrier account number or Pre-paid shipment reference`,
              name: `carrierAccountNumber`,
            }),
            (0, G.jsx)(D, {
              label: `Carrier contact person (optional)`,
              name: `carrierContactPerson`,
            }),
            (0, G.jsx)(ze, {
              label: `Carrier contact phone (optional)`,
              name: `carrierContactPhone`,
              format: `checkPhoneFormat`,
            }),
            (0, G.jsx)(O, {
              legend: `Shipment mode`,
              name: `shipmentMode`,
              id: `q-shipmentMode`,
              options: nn,
            }),
            (0, G.jsx)(O, {
              legend: `Shipment priority`,
              name: `shipmentPriority`,
              id: `q-shipmentPriority`,
              options: rn,
            }),
            (0, G.jsx)(Ve, {
              label: `Insurance notes (optional)`,
              name: `insuranceNotes`,
              inlineHelp: (0, G.jsxs)(G.Fragment, {
                children: [
                  `If the instrument/artefact is insured, are there any instructions that NMI must convey to your carrier?`,
                  (0, G.jsx)(sn, {}),
                ],
              }),
              rows: $t,
              maxCharacters: Qt,
            }),
            (0, G.jsx)(ze, {
              label: `For overseas client, Value for Australian Customs purposes (optional)`,
              name: `customsValue`,
              containerClassName: `col-md-12 col-lg-10`,
              prepend: `AUD$`,
              placeholder: `0.00`,
              allowNegative: !1,
              thousandSeparator: !0,
              fixedDecimalScale: !0,
              decimalScale: tn,
              valueIsNumericString: !0,
              maxLength: en,
            }),
            (0, G.jsx)(Ve, {
              label: `Special instructions (optional)`,
              name: `specialInstructions`,
              inlineHelp: (0, G.jsx)(sn, {}),
              rows: $t,
              maxCharacters: Qt,
            }),
          ],
        })),
      (ln = () =>
        (0, G.jsxs)(w, {
          className: `mb-4`,
          children: [
            (0, G.jsx)(`h3`, { children: `Return method` }),
            (0, G.jsx)(O, {
              legend: `Choose your return method for the instrument/artefact`,
              name: `returnMethod`,
              id: `q-returnMethod`,
              options: Xt,
            }),
            (0, G.jsx)(cn, {}),
          ],
        })),
      (un = (e) =>
        (0, G.jsxs)(G.Fragment, {
          children: [
            (0, G.jsx)(an, {}),
            (0, G.jsx)(on, { ...e }),
            (0, G.jsx)(ln, {}),
          ],
        })));
    try {
      ((un.displayName = `deliveryAndReturnFormFields`),
        (un.__docgenInfo = {
          description: ``,
          displayName: `deliveryAndReturnFormFields`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/routes/acceptQuote/deliveryAndReturnFormFields.tsx`,
          methods: [],
          props: {
            streetAddress: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/deliveryAndReturnFormFields.tsx`,
                  name: `ReturnAddressFieldsProps`,
                },
              ],
              description: ``,
              name: `streetAddress`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/deliveryAndReturnFormFields.tsx`,
                name: `ReturnAddressFieldsProps`,
              },
              required: !1,
              tags: {},
              type: { name: `AddressDetailsDto | undefined` },
            },
            postalAddress: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/deliveryAndReturnFormFields.tsx`,
                  name: `ReturnAddressFieldsProps`,
                },
              ],
              description: ``,
              name: `postalAddress`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/deliveryAndReturnFormFields.tsx`,
                name: `ReturnAddressFieldsProps`,
              },
              required: !1,
              tags: {},
              type: { name: `AddressDetailsDto | undefined` },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
var K, fn, pn, mn;
function hn() {
  return (hn = e(() => {
    (S(),
      c(),
      De(),
      Zt(),
      zt(),
      Vt(),
      Ht(),
      (K = m()),
      (fn = ({
        deliveryAndReturnStep: e,
        streetAddress: t,
        postalAddress: n,
      }) => {
        let {
            returnAddressType: r,
            rfqOrganisation: i,
            returnOrganisationName: a,
            returnAddress: o,
          } = e,
          s;
        switch (r) {
          case u.BusinessAddress:
            s = t;
            break;
          case u.PostalAddress:
            s = i?.postalAddressSameAsStreetAddress ? t : n;
            break;
          case u.Other:
            s = o;
            break;
          default:
            return null;
        }
        return (0, K.jsxs)(K.Fragment, {
          children: [
            (0, K.jsx)(`h3`, {
              children: `Instrument/artefact return address`,
            }),
            (0, K.jsxs)(`div`, {
              className: `mb-4`,
              children: [
                (0, K.jsx)(`div`, {
                  className: `form-label mb-0`,
                  children: `Return organisation name (optional)`,
                }),
                a
                  ? (0, K.jsx)(`p`, { children: a })
                  : (0, K.jsx)(`p`, { children: `-` }),
              ],
            }),
            s &&
              (0, K.jsxs)(K.Fragment, {
                children: [
                  (0, K.jsx)(`div`, {
                    className: `form-label mb-0`,
                    children: `Return address`,
                  }),
                  (0, K.jsx)(`p`, { children: E(s) }),
                ],
              }),
          ],
        });
      }),
      (pn = `Return contact person details`),
      (mn = (e) => {
        let {
            values: t,
            deliveryAndReturnStep: n,
            streetAddress: r,
            postalAddress: i,
          } = e,
          a = t.deliveryAndReturn;
        return (0, K.jsxs)(K.Fragment, {
          children: [
            (0, K.jsxs)(w, {
              className: `mb-4`,
              children: [
                (0, K.jsx)(`h2`, {
                  className: `h3 my-3`,
                  children: `Instrument/artefact return`,
                }),
                (0, K.jsx)(`h3`, {
                  className: `h4 my-3`,
                  children: `Return contact person`,
                }),
                (0, K.jsx)(B, {
                  legend: `Please select your contact person for the returned instrument/artefact when the job has completed`,
                  id: `q-returnContactType`,
                  value: a?.returnContactType,
                  options: Yt,
                }),
              ],
            }),
            !V(e, `deliveryAndReturn.rfqHide`) &&
              (0, K.jsxs)(w, {
                className: `mb-4`,
                children: [
                  (0, K.jsx)(`h4`, { className: `h5 my-3`, children: pn }),
                  (0, K.jsx)(z, {
                    name: `requestForQuote.contact`,
                    contact: t.requestForQuote?.contact,
                    hideTitleOther: V(e, `requestForQuote.contact.titleOther`),
                  }),
                ],
              }),
            !V(e, `deliveryAndReturn.contactHide`) &&
              (0, K.jsxs)(w, {
                className: `mb-4`,
                children: [
                  (0, K.jsx)(`h4`, { className: `h5 my-3`, children: pn }),
                  (0, K.jsx)(z, {
                    name: `deliveryAndReturn.contact`,
                    contact: a?.contact,
                    hideTitleOther: V(
                      e,
                      `deliveryAndReturn.contact.titleOther`,
                    ),
                  }),
                ],
              }),
            n &&
              (0, K.jsx)(fn, {
                deliveryAndReturnStep: n,
                streetAddress: r,
                postalAddress: i,
              }),
            (0, K.jsxs)(w, {
              className: `mb-4`,
              children: [
                (0, K.jsx)(`h3`, {
                  className: `h4 my-3`,
                  children: `Return method`,
                }),
                (0, K.jsx)(B, {
                  legend: `Choose your return method for the instrument/artefact`,
                  id: `q-returnMethod`,
                  value: a?.returnMethod,
                  options: Xt,
                }),
              ],
            }),
          ],
        });
      }));
    try {
      ((mn.displayName = `DeliveryAndReturnSummary`),
        (mn.__docgenInfo = {
          description:
            'Read-only return section. Form-free twin of `DeliveryAndReturn` in summary\nmode, below the delivery label that the page still loads itself.',
          displayName: `DeliveryAndReturnSummary`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/routes/acceptQuote/summary/DeliveryAndReturnSummary.tsx`,
          methods: [],
          props: {
            deliveryAndReturnStep: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/summary/DeliveryAndReturnSummary.tsx`,
                  name: `DeliveryAndReturnSummaryProps`,
                },
              ],
              description: ``,
              name: `deliveryAndReturnStep`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/summary/DeliveryAndReturnSummary.tsx`,
                name: `DeliveryAndReturnSummaryProps`,
              },
              required: !0,
              tags: {},
              type: { name: `DeliveryAndReturnStep | undefined` },
            },
            values: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/summary/types.ts`,
                  name: `AcceptQuoteSummarySectionProps`,
                },
              ],
              description: ``,
              name: `values`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/summary/types.ts`,
                name: `AcceptQuoteSummarySectionProps`,
              },
              required: !0,
              tags: {},
              type: { name: `SummaryAndAcceptStep` },
            },
            hidden: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/summary/types.ts`,
                  name: `AcceptQuoteSummarySectionProps`,
                },
              ],
              description:
                "The page's hiding rules, keyed like the values (see `summaryAndAcceptProps`).",
              name: `hidden`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/summary/types.ts`,
                name: `AcceptQuoteSummarySectionProps`,
              },
              required: !0,
              tags: {},
              type: {
                name: `Hideable<Partial<SummaryAndAcceptStep>, Partial<SummaryAndAcceptStep>>`,
              },
            },
            streetAddress: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/summary/DeliveryAndReturnSummary.tsx`,
                  name: `AddressSources`,
                },
              ],
              description: ``,
              name: `streetAddress`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/summary/DeliveryAndReturnSummary.tsx`,
                name: `AddressSources`,
              },
              required: !0,
              tags: {},
              type: { name: `AddressDetailsDto | undefined` },
            },
            postalAddress: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/summary/DeliveryAndReturnSummary.tsx`,
                  name: `AddressSources`,
                },
              ],
              description: ``,
              name: `postalAddress`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/summary/DeliveryAndReturnSummary.tsx`,
                name: `AddressSources`,
              },
              required: !0,
              tags: {},
              type: { name: `AddressDetailsDto | undefined` },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
var q, J, gn, Y;
function _n() {
  return (_n = e(() => {
    (y(),
      b(),
      C(),
      S(),
      (q = _()),
      c(),
      nt(),
      be(),
      Ye(),
      st(),
      k(),
      at(),
      dn(),
      hn(),
      Qe(),
      ft(),
      (J = m()),
      (gn = (e) => {
        let t = e.rfqOrganisation;
        return {
          step: e,
          streetAddress: t?.streetAddress,
          postalAddress: t?.postalAddressSameAsStreetAddress
            ? t.streetAddress
            : t?.postalAddress,
        };
      }),
      (Y = (e) => {
        let { isSummary: t, id: n } = e,
          { accounts: r, instance: a } = v(),
          [o, s] = (0, q.useState)(!1),
          [c, l] = (0, q.useState)(!1),
          [u, d] = (0, q.useState)(),
          f = (0, q.use)(Xe)?.setSubmitBlocked,
          p = ye()?.details?.homeAccountId,
          m = u?.step.acceptQuotePreInfo,
          { streetAddress: h, postalAddress: g } = u ?? {},
          _ = () =>
            (0, J.jsxs)(`p`, {
              className: `mb-0`,
              children: [
                `This quotation does not require the delivery or return of the instrument/artefact to the NMI.`,
                (0, J.jsx)(`br`, {}),
                `Contact your NMI test officer for further details.`,
              ],
            }),
          y = c && !t;
        return (
          (0, q.useEffect)(
            () => (
              f?.(y),
              () => {
                f?.(!1);
              }
            ),
            [y, f],
          ),
          (0, q.useEffect)(() => {
            let e = new AbortController(),
              { signal: t } = e;
            return (
              (async () => {
                if (n === void 0) (s(!1), l(!1), d(void 0));
                else {
                  (s(!0), l(!1), d(void 0));
                  try {
                    A.verbose(`DeliveryAndReturn.getAcceptQuotePreInfo.`, {
                      homeAccountId: p,
                    });
                    let e = await (
                      await rt(i, r, a)
                    ).getDeliveryAndReturn(n, t);
                    if (t.aborted) return;
                    d(gn(e));
                  } catch (e) {
                    if (t.aborted) return;
                    (l(!0),
                      A.error(`Failed to load AcceptQuotePreInfo`, e, {
                        Id: n,
                      }));
                  } finally {
                    t.aborted || s(!1);
                  }
                }
              })(),
              () => {
                e.abort();
              }
            );
          }, [p, r, n, a]),
          (0, J.jsxs)(J.Fragment, {
            children: [
              (0, J.jsxs)($e, {
                isLoading: o,
                showInfo: !t,
                children: [
                  (0, J.jsx)(`strong`, { children: `Important information` }),
                  m?.receiptAndDispatchNA
                    ? _()
                    : (0, J.jsxs)(J.Fragment, {
                        children: [
                          (0, J.jsx)(`p`, {
                            children: `Delays in shipping instruments/artefacts to NMI may impact our service time frames. Please allow extra time for shipping to us.`,
                          }),
                          (0, J.jsx)(`p`, {
                            children: `Instruments/artefacts not clearly labelled with the Quotation ID may experience additional delays for calibration.`,
                          }),
                          (0, J.jsxs)(`p`, {
                            children: [
                              (0, J.jsx)(`strong`, { children: `Note:` }),
                              ` The client is responsible for all costs associated with delivery to NMI and all arrangements and costs associated with return.`,
                            ],
                          }),
                        ],
                      }),
                ],
              }),
              c &&
                (0, J.jsx)(ee, {
                  variant: `danger`,
                  role: `alert`,
                  className: `mb-4`,
                  children: `We could not load your delivery and return details. Please refresh the page or try again later.`,
                }),
              !c &&
                !m?.receiptAndDispatchNA &&
                (0, J.jsxs)(J.Fragment, {
                  children: [
                    (0, J.jsxs)(w, {
                      className: `mb-4`,
                      children: [
                        (0, J.jsx)(`h2`, {
                          className: t ? `h3 my-3` : ``,
                          children: `Instrument/artefact delivery`,
                        }),
                        (0, J.jsx)(`h3`, {
                          className: t ? `h4 my-3` : ``,
                          children: `Please deliver the instrument/artefact to NMI with the following label attached`,
                        }),
                        (0, J.jsx)(it, { ...m }),
                        (0, J.jsx)(ct, {
                          deliveryInstructions:
                            m?.nmiFacilityDeliveryInstructions,
                        }),
                      ],
                    }),
                    t
                      ? (0, J.jsx)(mn, {
                          values: e.summaryValues ?? {},
                          hidden: e.summaryHidden ?? {},
                          deliveryAndReturnStep: u?.step,
                          streetAddress: h,
                          postalAddress: g,
                        })
                      : (0, J.jsx)(un, { streetAddress: h, postalAddress: g }),
                  ],
                }),
              m?.receiptAndDispatchNA &&
                t &&
                (0, J.jsx)(w, {
                  className: `mb-4`,
                  children: (0, J.jsx)(x, {
                    md: 12,
                    children: (0, J.jsx)(pt, { variant: `basic` }),
                  }),
                }),
            ],
          })
        );
      }));
    try {
      ((Y.displayName = `deliveryAndReturn`),
        (Y.__docgenInfo = {
          description: ``,
          displayName: `deliveryAndReturn`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/routes/acceptQuote/deliveryAndReturn.tsx`,
          methods: [],
          props: {
            id: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/types.ts`,
                  name: `AcceptQuoteStepProps`,
                },
              ],
              description: ``,
              name: `id`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/types.ts`,
                name: `AcceptQuoteStepProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            name: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/types.ts`,
                  name: `AcceptQuoteStepProps`,
                },
              ],
              description: ``,
              name: `name`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/types.ts`,
                name: `AcceptQuoteStepProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            isSummary: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/types.ts`,
                  name: `AcceptQuoteStepProps`,
                },
              ],
              description: ``,
              name: `isSummary`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/types.ts`,
                name: `AcceptQuoteStepProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            cRMQuoteRequestId: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/types.ts`,
                  name: `AcceptQuoteStepProps`,
                },
              ],
              description: ``,
              name: `cRMQuoteRequestId`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/types.ts`,
                name: `AcceptQuoteStepProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            isSubmitted: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/types.ts`,
                  name: `AcceptQuoteStepProps`,
                },
              ],
              description: ``,
              name: `isSubmitted`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/types.ts`,
                name: `AcceptQuoteStepProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            summaryValues: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/types.ts`,
                  name: `AcceptQuoteStepProps`,
                },
              ],
              description: ``,
              name: `summaryValues`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/types.ts`,
                name: `AcceptQuoteStepProps`,
              },
              required: !1,
              tags: {},
              type: { name: `SummaryAndAcceptStep | undefined` },
            },
            summaryHidden: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/types.ts`,
                  name: `AcceptQuoteStepProps`,
                },
              ],
              description: ``,
              name: `summaryHidden`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/types.ts`,
                name: `AcceptQuoteStepProps`,
              },
              required: !1,
              tags: {},
              type: {
                name: `Hideable<Partial<SummaryAndAcceptStep>, Partial<SummaryAndAcceptStep>> | undefined`,
              },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
var vn, X, yn;
function bn() {
  return (bn = e(() => {
    (y(),
      (vn = _()),
      S(),
      C(),
      c(),
      se(),
      ot(),
      mt(),
      yt(),
      bt(),
      Ke(),
      k(),
      (X = m()),
      (yn = (e) => {
        let { isSummary: t, cRMQuoteRequestId: n } = e,
          { accounts: r, instance: i } = v(),
          [a, o] = (0, vn.useState)(!1),
          [s, c] = (0, vn.useState)(),
          [u, d] = (0, vn.useState)(!1);
        return (
          (0, vn.useEffect)(() => {
            let e = async () => {
              try {
                A.verbose(`QuotationSummary.getQuoteDetails`, {
                  CrmQuoteRequestId: n,
                });
                let e = new l(),
                  t = await i.acquireTokenSilent(Ge(r[0]));
                e.setAuthToken(t.accessToken);
                let a = await e.getQuoteRequestDetails(n);
                c(a);
              } catch (e) {
                (d(!0), A.error(`Failed to get Quotedetails: ${n ?? ``}`, e));
              }
            };
            (async () => {
              (o(!0), await e(), o(!1));
            })();
          }, [r, n, i]),
          (0, X.jsxs)(X.Fragment, {
            children: [
              a &&
                !t &&
                (0, X.jsx)(ce, {
                  children: (0, X.jsx)(`p`, { children: `Loading...` }),
                }),
              (0, X.jsxs)(X.Fragment, {
                children: [
                  (0, X.jsx)(lt, {
                    quotationData: s,
                    isSummary: t,
                    fileError: u,
                  }),
                  (0, X.jsx)(w, {
                    className: `mb-3`,
                    children: (0, X.jsxs)(x, {
                      md: 12,
                      children: [
                        (0, X.jsx)(`div`, {
                          children: (0, X.jsx)(xt, {
                            quotationData: s,
                            setFileError: d,
                            setIsLoading: o,
                            prefixText: `A minimum handling fee of AUD $250 will be charged for any
                            instrument that, on receipt, is found to be faulty [see  `,
                            suffixText: `clause 11 (a)] and for any quotation accepted by the client
                            and subsequently cancelled before delivery of the instrument to NMI.`,
                          }),
                        }),
                        (0, X.jsx)(`div`, {
                          className: `text-end`,
                          children: (0, X.jsx)(St, {
                            quotationData: s,
                            setFileError: d,
                            setIsLoading: o,
                            text: `View detailed PDF quote`,
                          }),
                        }),
                      ],
                    }),
                  }),
                  (0, X.jsx)(ht, {
                    heading: `Contact your NMI test officer if any of the details are not correct before proceeding.`,
                    quotationData: s,
                  }),
                ],
              }),
            ],
          })
        );
      }));
    try {
      ((yn.displayName = `quotationSummary`),
        (yn.__docgenInfo = {
          description: ``,
          displayName: `quotationSummary`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/routes/acceptQuote/quotationSummary.tsx`,
          methods: [],
          props: {
            id: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/types.ts`,
                  name: `AcceptQuoteStepProps`,
                },
              ],
              description: ``,
              name: `id`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/types.ts`,
                name: `AcceptQuoteStepProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            name: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/types.ts`,
                  name: `AcceptQuoteStepProps`,
                },
              ],
              description: ``,
              name: `name`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/types.ts`,
                name: `AcceptQuoteStepProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            isSummary: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/types.ts`,
                  name: `AcceptQuoteStepProps`,
                },
              ],
              description: ``,
              name: `isSummary`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/types.ts`,
                name: `AcceptQuoteStepProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            cRMQuoteRequestId: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/types.ts`,
                  name: `AcceptQuoteStepProps`,
                },
              ],
              description: ``,
              name: `cRMQuoteRequestId`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/types.ts`,
                name: `AcceptQuoteStepProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            isSubmitted: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/types.ts`,
                  name: `AcceptQuoteStepProps`,
                },
              ],
              description: ``,
              name: `isSubmitted`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/types.ts`,
                name: `AcceptQuoteStepProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            summaryValues: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/types.ts`,
                  name: `AcceptQuoteStepProps`,
                },
              ],
              description: ``,
              name: `summaryValues`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/types.ts`,
                name: `AcceptQuoteStepProps`,
              },
              required: !1,
              tags: {},
              type: { name: `SummaryAndAcceptStep | undefined` },
            },
            summaryHidden: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/types.ts`,
                  name: `AcceptQuoteStepProps`,
                },
              ],
              description: ``,
              name: `summaryHidden`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/types.ts`,
                name: `AcceptQuoteStepProps`,
              },
              required: !1,
              tags: {},
              type: {
                name: `Hideable<Partial<SummaryAndAcceptStep>, Partial<SummaryAndAcceptStep>> | undefined`,
              },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
var Z, xn, Sn, Cn, wn, Tn;
function En() {
  return (En = e(() => {
    (Pe(),
      He(),
      Be(),
      Ze(),
      (Z = m()),
      (xn = 300),
      (Sn = 4),
      (Cn = [
        { label: `Yes`, value: `Yes`, id: `associatedDisputes-Yes` },
        { label: `No`, value: `No`, id: `associatedDisputes-No` },
      ]),
      (wn = () =>
        (0, Z.jsxs)(Z.Fragment, {
          children: [
            (0, Z.jsx)(O, {
              legend: `Any associated disputes?`,
              name: `associatedDisputes`,
              id: `q-associatedDisputes`,
              inlineHelp: (0, Z.jsx)(Z.Fragment, {
                children: `Are the services requested in connection with a dispute`,
              }),
              options: Cn,
            }),
            (0, Z.jsx)(j, {
              name: `associatedDispute`,
              children: (0, Z.jsx)(Ve, {
                label: `Please provide details of the associated dispute`,
                name: `associatedDispute`,
                inlineHelp: (0, Z.jsxs)(Z.Fragment, {
                  children: [
                    `NMI reserves the right to require a discussion between all parties to the dispute before providing the services.`,
                    ` `,
                    (0, Z.jsx)(`span`, {
                      className: `d-block pt-1`,
                      children: `Enter a maximum of 300 characters.`,
                    }),
                  ],
                }),
                rows: Sn,
                maxCharacters: xn,
              }),
            }),
          ],
        })),
      (Tn = () =>
        (0, Z.jsx)(Fe, {
          label: `Yes, on behalf of my organisation, I accept the quotation`,
          name: `acceptanceOfQuote`,
          containerClassName: `mb-0 pe-1 w-auto`,
        })));
    try {
      ((wn.displayName = `AssociatedDisputeFields`),
        (wn.__docgenInfo = {
          description: `The associated-dispute question and its conditional details.`,
          displayName: `AssociatedDisputeFields`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/routes/acceptQuote/summaryAndAcceptFormFields.tsx`,
          methods: [],
          props: {},
          tags: {},
        }));
    } catch {}
    try {
      ((Tn.displayName = `AcceptanceField`),
        (Tn.__docgenInfo = {
          description: `The acceptance of the quotation.`,
          displayName: `AcceptanceField`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/routes/acceptQuote/summaryAndAcceptFormFields.tsx`,
          methods: [],
          props: {},
          tags: {},
        }));
    } catch {}
  }))();
}
var Q, $, Dn;
function On() {
  return (On = e(() => {
    ((Q = _()),
      o(),
      y(),
      C(),
      S(),
      p(),
      re(),
      le(),
      _e(),
      ge(),
      kt(),
      _n(),
      Jt(),
      En(),
      c(),
      pe(),
      be(),
      bn(),
      Ke(),
      Te(),
      se(),
      Se(),
      vt(),
      ae(),
      de(),
      De(),
      k(),
      ($ = m()),
      (Dn = (e) => {
        let { id: r } = h(),
          { isSubmitted: o, cRMQuoteRequestId: s } = e,
          { control: c } = t(),
          l = a({ control: c }),
          u = e.summaryHidden ?? {},
          { accounts: d, instance: f } = v(),
          p = ye(),
          [m, _] = (0, Q.useState)(),
          [y, ee] = (0, Q.useState)(),
          [b, te] = (0, Q.useState)(),
          [S, C] = (0, Q.useState)(!1),
          [T, re] = (0, Q.useState)(!1),
          ae = _t(),
          se = async () => {
            try {
              (A.verbose(`SummaryAndAccept.downloadQuoteTermsPagePdf`, {
                crmQuoteId: m?.crmQuoteId,
              }),
                C(!0));
              let e = new n(),
                t = await f.acquireTokenSilent(Ge(d[0]));
              e.setAuthToken(t.accessToken);
              let r = await e.getQuoteOfferPDFByQuoteID(m?.crmQuoteId, !0);
              if (r?.fileData && r.mimeType && r.filename) {
                let e = Ee(r.fileData);
                Oe(e, `2`);
              }
              C(!1);
            } catch (e) {
              (re(!0), C(!1), A.error(`Failed to download Quote terms`, e));
            }
          };
        (0, Q.useEffect)(() => {
          let e = async () => {
            if (r && d.length !== 0)
              try {
                A.verbose(`SummaryAndAccept.getAcceptQuotePreInfo`, { Id: r });
                let e = new i(),
                  t = await f.acquireTokenSilent(Ge(d[0]));
                e.setAuthToken(t.accessToken);
                let n = await e.getSummaryAndAccept(r);
                (_(n.acceptQuotePreInfo),
                  ee(n.requestForQuote),
                  te(n.rfqOrganisation));
              } catch (e) {
                A.error(`Failed to retrieve getAcceptQuotePreInfo`, e, {
                  Id: r,
                });
              }
          };
          (async () => {
            await e();
          })();
        }, [d, r, f]);
        let le = b?.branchOrLocationName;
        return (
          b?.businessOrTradingName &&
            ((le = b.businessOrTradingName),
            b.branchOrLocationName &&
              (le = `${b.businessOrTradingName} - ${b.branchOrLocationName}`)),
          T
            ? xe({
                message: `Oops - An unexpected error has occurred with downloading the PDF quote. Please wait a minute before reloading this page to try again.`,
                severity: oe.Error,
              })
            : Ce(),
          he(`summary`),
          (0, $.jsxs)($.Fragment, {
            children: [
              S &&
                (0, $.jsx)(ce, {
                  children: (0, $.jsx)(`p`, { children: `Loading...` }),
                }),
              gt(ae),
              (0, $.jsxs)(w, {
                className: `mb-4`,
                children: [
                  !o &&
                    (0, $.jsxs)(ve, {
                      children: [
                        `Before you accept and submit our offer, please review the information you have provided. `,
                        (0, $.jsx)(`span`, {
                          className: `text-nowrap`,
                          children: `To make any changes,`,
                        }),
                        ` click on the Edit button.`,
                      ],
                    }),
                  (0, $.jsx)(ie, {
                    id: `quotationSummary`,
                    children: (0, $.jsx)(ne, {
                      name: `Quotation summary`,
                      eventKey: `0`,
                      className: `mb-4 py-2`,
                      children: (0, $.jsx)(yn, {
                        isSummary: !0,
                        name: `quotationSummary`,
                        cRMQuoteRequestId: s,
                      }),
                    }),
                  }),
                  (0, $.jsx)(ie, {
                    id: `reportRecipient`,
                    children: (0, $.jsxs)(ne, {
                      name: `Report recipient`,
                      eventKey: `1`,
                      className: `mb-4 py-2`,
                      children: [
                        (0, $.jsx)(I, {
                          isSummary: !0,
                          name: `reportRecipient`,
                          id: r,
                          summaryValues: l,
                          summaryHidden: u,
                        }),
                        !o &&
                          r !== void 0 &&
                          (0, $.jsx)(ue, {
                            link: `/accept-quote/${r}/report-recipient`,
                          }),
                      ],
                    }),
                  }),
                  (0, $.jsx)(ie, {
                    id: `deliveryAndReturn`,
                    children: (0, $.jsxs)(ne, {
                      name: `Instrument/artefact delivery and return`,
                      eventKey: `2`,
                      className: `mb-4 py-2`,
                      children: [
                        (0, $.jsx)(Y, {
                          isSummary: !0,
                          name: `deliveryAndReturn`,
                          id: r,
                          summaryValues: l,
                          summaryHidden: u,
                        }),
                        !o &&
                          r !== void 0 &&
                          (0, $.jsx)(ue, {
                            link: `/accept-quote/${r}/delivery-and-return`,
                          }),
                      ],
                    }),
                  }),
                  (0, $.jsx)(ie, {
                    id: `paymentDetails`,
                    children: (0, $.jsxs)(ne, {
                      name: `Payment details`,
                      eventKey: `3`,
                      className: `mb-4 py-2`,
                      children: [
                        (0, $.jsx)(qt, {
                          isSummary: !0,
                          name: `paymentDetails`,
                          id: r,
                          summaryValues: l,
                          summaryHidden: u,
                        }),
                        !o &&
                          r !== void 0 &&
                          (0, $.jsx)(ue, {
                            link: `/accept-quote/${r}/payment-details`,
                          }),
                      ],
                    }),
                  }),
                  (0, $.jsx)(ie, {
                    id: `quotationTermsAndConditions`,
                    children: (0, $.jsx)(ne, {
                      name: `Quotation terms and conditions`,
                      eventKey: `0`,
                      className: `mb-4 py-2`,
                      children: (0, $.jsxs)(w, {
                        className: `mb-4`,
                        children: [
                          (0, $.jsx)(wn, {}),
                          (0, $.jsxs)(`p`, {
                            children: [
                              (0, $.jsx)(`strong`, {
                                children: `By accepting this Quotation and the`,
                              }),
                              ` `,
                              (0, $.jsxs)(me, {
                                onClick: () => void se(),
                                children: [
                                  `Terms`,
                                  (0, $.jsx)(fe, { className: `ms-2` }),
                                  (0, $.jsx)(`span`, {
                                    className: `visually-hidden`,
                                    children: ` Opens in a new tab`,
                                  }),
                                ],
                              }),
                              ` `,
                              (0, $.jsx)(`strong`, {
                                children: `form a contract between the Client and NMI ('Contract').`,
                              }),
                            ],
                          }),
                          (0, $.jsxs)(x, {
                            md: 6,
                            children: [
                              (0, $.jsxs)(`p`, {
                                children: [
                                  (0, $.jsx)(`strong`, {
                                    children: `Accepting for Client`,
                                  }),
                                  (0, $.jsx)(`br`, {}),
                                  p?.details &&
                                    (0, $.jsxs)(`span`, {
                                      className: `text-break`,
                                      children: [
                                        we(
                                          p.details.givenName,
                                          p.details.familyName,
                                        ),
                                        (0, $.jsx)(`br`, {}),
                                      ],
                                    }),
                                ],
                              }),
                              y?.contact &&
                                (0, $.jsxs)(`p`, {
                                  children: [
                                    (0, $.jsx)(`i`, {
                                      children: `Request for quote by`,
                                    }),
                                    (0, $.jsx)(`br`, {}),
                                    (0, $.jsxs)(`span`, {
                                      className: `text-break`,
                                      children: [
                                        y.contact.firstName,
                                        y.contact.lastName &&
                                          ` ${y.contact.lastName}`,
                                        (0, $.jsx)(`br`, {}),
                                      ],
                                    }),
                                    y.contact.role &&
                                      (0, $.jsxs)(`span`, {
                                        className: `text-break`,
                                        children: [
                                          y.contact.role,
                                          (0, $.jsx)(`br`, {}),
                                        ],
                                      }),
                                    y.contact.phone &&
                                      (0, $.jsxs)(`span`, {
                                        className: `text-break`,
                                        children: [
                                          y.contact.phone,
                                          (0, $.jsx)(`br`, {}),
                                        ],
                                      }),
                                    y.contact.email &&
                                      (0, $.jsxs)(`span`, {
                                        className: `text-break`,
                                        children: [
                                          y.contact.email,
                                          (0, $.jsx)(`br`, {}),
                                        ],
                                      }),
                                  ],
                                }),
                              b &&
                                (0, $.jsxs)(`p`, {
                                  className: `mb-0`,
                                  children: [
                                    le &&
                                      (0, $.jsxs)(`span`, {
                                        className: `text-break`,
                                        children: [le, (0, $.jsx)(`br`, {})],
                                      }),
                                    b.name &&
                                      (0, $.jsxs)(`span`, {
                                        className: `text-break`,
                                        children: [
                                          b.name,
                                          (0, $.jsx)(`br`, {}),
                                        ],
                                      }),
                                    b.abn &&
                                      (0, $.jsxs)(`span`, {
                                        className: `text-break`,
                                        children: [
                                          (0, $.jsx)(`span`, {
                                            className: `visually-hidden`,
                                            children: `ABN: `,
                                          }),
                                          (0, $.jsx)(`span`, {
                                            children: b.abn,
                                          }),
                                          (0, $.jsx)(`br`, {}),
                                        ],
                                      }),
                                  ],
                                }),
                              b?.streetAddress &&
                                (0, $.jsxs)(`p`, {
                                  children: [
                                    b.streetAddress.line1 &&
                                      (0, $.jsxs)(`span`, {
                                        className: `text-break`,
                                        children: [
                                          b.streetAddress.line1,
                                          (0, $.jsx)(`br`, {}),
                                        ],
                                      }),
                                    b.streetAddress.line2 &&
                                      (0, $.jsxs)(`span`, {
                                        className: `text-break`,
                                        children: [
                                          b.streetAddress.line2,
                                          (0, $.jsx)(`br`, {}),
                                        ],
                                      }),
                                    b.streetAddress.line3 &&
                                      (0, $.jsxs)(`span`, {
                                        className: `text-break`,
                                        children: [
                                          b.streetAddress.line3,
                                          (0, $.jsx)(`br`, {}),
                                        ],
                                      }),
                                    (0, $.jsxs)(`span`, {
                                      className: `text-break`,
                                      children: [
                                        b.streetAddress.suburb,
                                        b.streetAddress.state &&
                                          ` ${b.streetAddress.state}`,
                                        b.streetAddress.postcode &&
                                          ` ${b.streetAddress.postcode}`,
                                      ],
                                    }),
                                  ],
                                }),
                            ],
                          }),
                          (0, $.jsxs)(x, {
                            md: 6,
                            children: [
                              (0, $.jsxs)(`p`, {
                                children: [
                                  (0, $.jsxs)(`strong`, {
                                    children: [
                                      `Accepting for the National Measurement Institute (NMI)`,
                                      (0, $.jsx)(`br`, {}),
                                    ],
                                  }),
                                  m?.nmiCheckedByName &&
                                    (0, $.jsxs)(`span`, {
                                      className: `text-break`,
                                      children: [
                                        m.nmiCheckedByName,
                                        (0, $.jsx)(`br`, {}),
                                      ],
                                    }),
                                  m?.nmiCheckedByJobTitle &&
                                    (0, $.jsxs)(`span`, {
                                      className: `text-break`,
                                      children: [
                                        m.nmiCheckedByJobTitle,
                                        (0, $.jsx)(`br`, {}),
                                      ],
                                    }),
                                  m?.nmiCheckedByPhone &&
                                    (0, $.jsxs)(`span`, {
                                      className: `text-break`,
                                      children: [
                                        m.nmiCheckedByPhone,
                                        (0, $.jsx)(`br`, {}),
                                      ],
                                    }),
                                  m?.nmiCheckedByEmail &&
                                    (0, $.jsxs)(`span`, {
                                      className: `text-break`,
                                      children: [
                                        m.nmiCheckedByEmail,
                                        (0, $.jsx)(`br`, {}),
                                      ],
                                    }),
                                ],
                              }),
                              (0, $.jsxs)(`p`, {
                                className: `mb-0`,
                                children: [
                                  (0, $.jsx)(`span`, {
                                    className: `text-break`,
                                    children: `National Measurement Institute`,
                                  }),
                                  (0, $.jsx)(`br`, {}),
                                  (0, $.jsx)(`span`, {
                                    className: `text-break`,
                                    children: `ABN 74 599 608 295`,
                                  }),
                                  (0, $.jsx)(`br`, {}),
                                  (0, $.jsx)(`span`, {
                                    className: `text-break`,
                                    children: `36 Bradfield Road`,
                                  }),
                                  (0, $.jsx)(`br`, {}),
                                  (0, $.jsx)(`span`, {
                                    className: `text-break`,
                                    children: `West Lindfield NSW 2070`,
                                  }),
                                  (0, $.jsx)(`br`, {}),
                                  (0, $.jsx)(`span`, {
                                    className: `text-break`,
                                    children: `Australia`,
                                  }),
                                ],
                              }),
                            ],
                          }),
                          (0, $.jsxs)(`p`, {
                            children: [
                              (0, $.jsx)(`strong`, { children: `Note:` }),
                              ` This quotation for services, together with any written quotation price adjustment, upon payment, is a complying TAX INVOICE as per ATO GSTR2000/17`,
                            ],
                          }),
                          (0, $.jsx)(Tn, {}),
                          (0, $.jsxs)(me, {
                            onClick: () => void se(),
                            className: `ms-5 ms-lg-0 mt-0 mt-lg-1 p-0 w-auto`,
                            children: [
                              `terms and conditions`,
                              (0, $.jsx)(fe, { className: `ms-2` }),
                              (0, $.jsx)(`span`, {
                                className: `visually-hidden`,
                                children: ` Opens in a new tab`,
                              }),
                            ],
                          }),
                        ],
                      }),
                    }),
                  }),
                ],
              }),
              o &&
                r !== void 0 &&
                (0, $.jsx)(w, {
                  className: `mb-4`,
                  children: (0, $.jsx)(`div`, {
                    className: `d-grid d-md-block`,
                    children: (0, $.jsxs)(g, {
                      'data-testid': `back-button`,
                      to: `/submitted-success/${r}`,
                      replace: !0,
                      className: `btn btn-tertiary`,
                      children: [
                        (0, $.jsx)(`i`, {
                          className: `icon-back me-1`,
                          'aria-hidden': `true`,
                        }),
                        ` Submit and accept`,
                      ],
                    }),
                  }),
                }),
            ],
          })
        );
      }));
    try {
      ((Dn.displayName = `summaryAndAccept`),
        (Dn.__docgenInfo = {
          description: ``,
          displayName: `summaryAndAccept`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/routes/acceptQuote/summaryAndAccept.tsx`,
          methods: [],
          props: {
            id: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/types.ts`,
                  name: `AcceptQuoteStepProps`,
                },
              ],
              description: ``,
              name: `id`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/types.ts`,
                name: `AcceptQuoteStepProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            name: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/types.ts`,
                  name: `AcceptQuoteStepProps`,
                },
              ],
              description: ``,
              name: `name`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/types.ts`,
                name: `AcceptQuoteStepProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            isSummary: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/types.ts`,
                  name: `AcceptQuoteStepProps`,
                },
              ],
              description: ``,
              name: `isSummary`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/types.ts`,
                name: `AcceptQuoteStepProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            cRMQuoteRequestId: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/types.ts`,
                  name: `AcceptQuoteStepProps`,
                },
              ],
              description: ``,
              name: `cRMQuoteRequestId`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/types.ts`,
                name: `AcceptQuoteStepProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            isSubmitted: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/types.ts`,
                  name: `AcceptQuoteStepProps`,
                },
              ],
              description: ``,
              name: `isSubmitted`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/types.ts`,
                name: `AcceptQuoteStepProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            summaryValues: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/types.ts`,
                  name: `AcceptQuoteStepProps`,
                },
              ],
              description: ``,
              name: `summaryValues`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/types.ts`,
                name: `AcceptQuoteStepProps`,
              },
              required: !1,
              tags: {},
              type: { name: `SummaryAndAcceptStep | undefined` },
            },
            summaryHidden: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/types.ts`,
                  name: `AcceptQuoteStepProps`,
                },
              ],
              description: ``,
              name: `summaryHidden`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/types.ts`,
                name: `AcceptQuoteStepProps`,
              },
              required: !1,
              tags: {},
              type: {
                name: `Hideable<Partial<SummaryAndAcceptStep>, Partial<SummaryAndAcceptStep>> | undefined`,
              },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
export {
  Y as a,
  Jt as c,
  bn as i,
  I as l,
  On as n,
  _n as o,
  yn as r,
  qt as s,
  Dn as t,
  kt as u,
};
