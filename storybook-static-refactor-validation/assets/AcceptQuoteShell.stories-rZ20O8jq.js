'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import {
  J as t,
  R as n,
  _t as r,
  a as i,
  ct as a,
  ft as o,
  gt as s,
  ht as c,
  mt as l,
  n as ee,
  nt as te,
  ot as u,
  r as ne,
  rt as re,
  s as d,
  st as f,
} from './iframe-CffCyD2k.js';
import {
  c as ie,
  f as ae,
  g as p,
  i as oe,
  n as se,
  o as ce,
  p as le,
  y as ue,
} from './react-runtime-CRRwjgl8.js';
import { o as m, s as de } from './browser-X-SPwIES.js';
import { n as fe, t as h } from './types-ByCYDKcu.js';
import { d as pe, t as me } from './auth-D86Cnsxy.js';
import { n as he, t as ge } from './types-Bt4vXtWh.js';
import { n as _e, t as ve } from './BlockUISpinner-CYOs6fVk.js';
import { n as ye, t as be } from './useBodyClass-2A_FMJQt.js';
import { i as xe, t as Se } from './hooks-U-__0z3o.js';
import { n as Ce, t as we } from './sessionStorageCache-QAxaqva5.js';
import { d as Te, l as Ee } from './notification-Cmv39Nl4.js';
import { n as g, p as _ } from './helperFunctions-o35Al9dn.js';
import { n as De, t as Oe } from './silentRequest-DpZYktsX.js';
import { n as v, t as y } from './AppLogger-C-6zMpdQ.js';
import { n as b, r as x } from './constants-DJqPdWtw.js';
import { a as S, c as ke, o as Ae, r as C, s as w } from './forms-D2peIh7Y.js';
import {
  a as T,
  i as je,
  n as Me,
  o as Ne,
  r as Pe,
  t as E,
} from './WizardStep-CvPlvJta.js';
import {
  a as Fe,
  c as Ie,
  l as Le,
  n as Re,
  o as ze,
  s as Be,
  t as Ve,
  u as He,
} from './summaryAndAccept-DQhXMd0V.js';
import { n as D, t as O } from './authenticatedClient-8sL1H35f.js';
import { l as Ue } from './common-DM2Xo07H.js';
import {
  i as We,
  o as Ge,
  r as Ke,
  s as qe,
} from './contactValidation-DU3hZdlR.js';
import { n as Je, t as Ye } from './addressValidation-DzfReEJB.js';
var Xe, Ze, Qe, $e, et, tt, nt, rt;
function k() {
  return (k = e(() => {
    (ke(),
      Ge(),
      Ue(),
      c(),
      Je(),
      (Xe = C({
        organisationName: S()
          .label(`Organisation name`)
          .maxLength(400)
          .optional(),
        businessStreetAddress: w().when(`reportAddressType`, {
          is: (e) => e === u.Other,
          then: () => Ye(`Organisation address for report`),
          otherwise: () => w(),
        }),
      })),
      (Ze = C({})),
      (Qe = C({
        contact: w().when(`returnContactType`, {
          is: (e) => e === f.DifferentPerson,
          then: () => Ke(),
          otherwise: () => w(),
        }),
        returnAddress: w().when([`returnMethod`, `returnAddressType`], {
          is: (e, t) => t === u.Other,
          then: () => Ye(`Return address`),
          otherwise: () => w(),
        }),
        packagingNotes: S().when(`returnMethod`, {
          is: (e) => e === a.ClientWillProvide,
          then: () => S().label(`Packaging notes`).maxLength(300).optional(),
        }),
        carrierName: S().when(`returnMethod`, {
          is: (e) => e === a.ClientWillProvide,
          then: () =>
            S()
              .label(`Carrier name`)
              .minEntered(2)
              .maxLength(100)
              .required(`Carrier name is required`),
        }),
        carrierAccountNumber: S().when(`returnMethod`, {
          is: (e) => e === a.ClientWillProvide,
          then: () =>
            S()
              .label(`Carrier account number or Pre-paid shipment reference`)
              .minEntered(2)
              .maxLength(100)
              .required(
                `Carrier account number or Pre-paid shipment reference is required`,
              ),
        }),
        carrierContactPerson: S().when(`returnMethod`, {
          is: (e) => e === a.ClientWillProvide,
          then: () =>
            S()
              .label(`Carrier contact person`)
              .minEntered(2)
              .maxLength(100)
              .optional(),
        }),
        carrierContactPhone: S().when(`returnMethod`, {
          is: (e) => e === a.ClientWillProvide,
          then: () =>
            qe(
              `Carrier contact phone`,
              !1,
              `Please enter a valid phone number`,
            ),
        }),
        insuranceNotes: S().when(`returnMethod`, {
          is: (e) => e === a.ClientWillProvide,
          then: () => S().label(`Insurance notes`).maxLength(300).optional(),
        }),
        specialInstructions: S().when(`returnMethod`, {
          is: (e) => e === a.ClientWillProvide,
          then: () =>
            S().label(`Special instructions`).maxLength(300).optional(),
        }),
        returnOrganisationName: S()
          .label(`Return organisation name`)
          .maxLength(400)
          .optional(),
      })),
      ($e = C({
        packagingNotes: S().when(`returnMethod`, {
          is: (e) => e === a.ClientWillProvide,
          then: () => S().label(`Packaging notes`).maxLength(300).nullable(),
        }),
        returnOrganisationName: S()
          .label(`Return organisation name`)
          .maxLength(400)
          .optional(),
      })),
      (et = C({
        purchaseOrderNo: S()
          .label(`Purchase Order No`)
          .optional()
          .maxLength(20),
        contact: w().when(`invoiceSentTo`, {
          is: (e) => e === t.DifferentPerson,
          then: () => We(),
          otherwise: () => w(),
        }),
      })),
      (tt = C({
        purchaseOrderNo: S()
          .label(`Purchase Order No`)
          .optional()
          .maxLength(20),
      })),
      (nt = C({
        associatedDispute: S().when(`associatedDisputes`, {
          is: (e) => e === l.Yes,
          then: () => S().label(`Associated dispute`).maxLength(300).required(),
        }),
        acceptanceOfQuote: Ae().oneOf(
          [!0],
          `You must accept our terms before accepting this quotation`,
        ),
      })),
      (rt = C({
        associatedDispute: S().when(`associatedDisputes`, {
          is: (e) => e === l.Yes,
          then: () => S().label(`Associated dispute`).maxLength(300).optional(),
        }),
      })));
  }))();
}
var A;
function j() {
  return (j = e(() => {
    (Ne(),
      Ee(),
      he(),
      fe(),
      (A = (e) => (t, n) => {
        if (t === h.PreconditionFailed && n === T.Load)
          return `/accept-quote/${e}/view-summary`;
        if (t === h.NotFound && n === T.Update)
          return (
            Te({
              message: `Another person has deleted this request. Your changes have not been saved.`,
              severity: ge.Error,
            }),
            `/`
          );
      }));
  }))();
}
var M;
function N() {
  return (N = e(() => {
    (c(),
      D(),
      (M = (e, t, r, i) => async (a) => {
        if (t.length === 0)
          throw Error(`There was an error retrieving your details.`);
        return { stepValues: { ...(await i(await O(n, t, r), e, a)) } };
      }));
  }))();
}
var it, P, at, ot;
function st() {
  return (st = e(() => {
    (c(),
      D(),
      k(),
      j(),
      _(),
      v(),
      N(),
      (it = (e, t, n) => M(e, t, n, (e, t, n) => e.getReportRecipient(t, n))),
      (P = (e, t, r, i) => async (a, o, s) => {
        if (t.length > 0)
          try {
            await (
              await O(n, t, r)
            ).saveReportRecipient(
              e,
              { applicationId: e, formStep: a, isCompletingStep: i },
              s,
            );
          } catch (t) {
            throw (
              y.error(`Failed to save payment report recipient`, t, { Id: e }),
              t
            );
          }
        else throw Error(`No authenticated account available to save form.`);
      }),
      (at = (e) => ({
        locationOnDiscard: `/`,
        showCancelButton: !0,
        cancelButtonTitle: `Cancel`,
        locationOnCancel: `/quotation/${e}`,
      })),
      (ot = (e, t, n, r, i, a, s) => ({
        initialValues: {
          businessStreetAddress: {},
          recipientMailingAddress: {},
        },
        stepStatuses: a,
        loadStepValues: it(e, n, r),
        location: `/report-recipient`,
        title: `Report recipient`,
        hidingFields: {
          contact: { titleOther: (e) => e.contact?.title !== o.Other },
          businessStreetAddress: (e) => e.reportAddressType !== re.Other,
        },
        validateHard: Xe,
        validateSoft: Ze,
        onSaveAndExit: P(e, n, r, !1),
        onSaveAndNext: P(e, n, r, !0),
        bannerTitle: s,
        bannerRefTitle: `Quotation ID: ${e}`,
        bannerSubTitle: g(i),
        getRedirectionLocationOnError: A(e),
        discard: at(t),
      })));
  }))();
}
var ct, F, I, L, lt, ut;
function dt() {
  return (dt = e(() => {
    (c(),
      D(),
      x(),
      k(),
      j(),
      _(),
      N(),
      (ct = (e, t, n) => M(e, t, n, (e, t, n) => e.getDeliveryAndReturn(t, n))),
      (F = (e, t, r, i) => async (a, o, s) => {
        if (t.length > 0)
          await (
            await O(n, t, r)
          ).saveDeliveryAndReturn(
            e,
            { applicationId: e, formStep: a, isCompletingStep: i },
            s,
          );
        else throw Error(`No authenticated account available to save form.`);
      }),
      (I = (e) => e.returnContactType === f.SamePerson),
      (L = (e) => e.returnMethod !== a.ClientWillProvide),
      (lt = {
        contactHide: I,
        contact: {
          this: I,
          titleOther: (e) => String(e.contact?.title) !== `Other`,
        },
        returnAddress: (e) => e.returnAddressType !== u.Other,
        carrierHide: L,
        packagingNotes: L,
        carrierName: L,
        carrierAccountNumber: L,
        carrierContactPerson: L,
        carrierContactPhone: L,
        shipmentMode: L,
        shipmentPriority: L,
        insuranceNotes: L,
        customsValue: L,
        specialInstructions: L,
      }),
      (ut = (e, t, n, r, i, a) => ({
        initialValues: { returnAddress: {} },
        stepStatuses: i,
        loadStepValues: ct(e, t, n),
        location: `/delivery-and-return`,
        title: `Instrument/artefact delivery and return`,
        hidingFields: lt,
        validateHard: Qe,
        validateSoft: $e,
        onSaveAndExit: F(e, t, n, !1),
        onSaveAndNext: F(e, t, n, !0),
        bannerTitle: a,
        bannerRefTitle: `Quotation ID: ${e}`,
        bannerSubTitle: g(r),
        getRedirectionLocationOnError: A(e),
        discard: b,
      })));
  }))();
}
var ft, R, pt;
function mt() {
  return (mt = e(() => {
    (c(),
      D(),
      x(),
      k(),
      j(),
      _(),
      v(),
      (ft = (e, t, r) => async (i) => {
        try {
          if (t.length > 0)
            return {
              stepValues: {
                ...(await (await O(n, t, r)).getPaymentDetails(e, i)),
              },
            };
        } catch (t) {
          y.error(`Failed to load payment details`, t, { Id: e });
        }
        throw Error(`There was an error retrieving your details.`);
      }),
      (R = (e, t, r, i) => async (a, o, s) => {
        if (t.length > 0)
          try {
            await (
              await O(n, t, r)
            ).savePaymentDetails(
              e,
              { applicationId: e, formStep: a, isCompletingStep: i },
              s,
            );
          } catch (t) {
            throw (
              y.error(`Failed to save payment details:`, t, {
                ApplicationId: e,
              }),
              t
            );
          }
        else throw Error(`No authenticated account available to save form.`);
      }),
      (pt = (e, n, r, i, a, s) => ({
        initialValues: {},
        stepStatuses: a,
        loadStepValues: ft(e, n, r),
        location: `/payment-details`,
        title: `Payment details`,
        hidingFields: {
          contactHide: (e) => e.invoiceSentTo === t.SamePerson,
          contact: { titleOther: (e) => e.contact?.title !== o.Other },
        },
        validateHard: et,
        validateSoft: tt,
        onSaveAndExit: R(e, n, r, !1),
        onSaveAndNext: R(e, n, r, !0),
        bannerTitle: s,
        bannerRefTitle: `Quotation ID: ${e}`,
        bannerSubTitle: g(i),
        getRedirectionLocationOnError: A(e),
        discard: b,
      })));
  }))();
}
var ht, gt, _t, vt, yt;
function bt() {
  return (bt = e(() => {
    (c(),
      D(),
      Ne(),
      Ee(),
      he(),
      fe(),
      x(),
      k(),
      _(),
      Ce(),
      N(),
      (ht = (e, t, n) => M(e, t, n, (e, t, n) => e.getSummaryAndAccept(t, n))),
      (gt = (e, t, r, i) => async (a, o, s) => {
        if (t.length > 0) {
          await (
            await O(n, t, r)
          ).saveSummaryAndAccept(
            e,
            { applicationId: e, formStep: a, isCompletingStep: i },
            s,
          );
          let o = a.acceptQuotePreInfo?.quoteRequestIdNum;
          i && o !== void 0 && we().setItem(o, `accepted-quote-id`);
        } else throw Error(`No authenticated account available to save form.`);
      }),
      (_t = (e) => (t, n) => {
        if (t === h.PreconditionFailed && n === T.Load)
          return `/request-for-quote/${e}/view-summary`;
        if (t === h.NotFound && n === T.Update)
          return (
            Te({
              message: `The request could not be submitted as it has already been deleted by another person.`,
              severity: ge.Error,
            }),
            `/`
          );
      }),
      (vt = { associatedDispute: (e) => e.associatedDisputes === l.No }),
      (yt = (e, n, r, i, a, s) => ({
        initialValues: {},
        stepStatuses: a,
        loadStepValues: ht(e, n, r),
        location: `/summary-and-accept`,
        title: `Summary and accept`,
        hidingFields: {
          ...vt,
          reportRecipient: {
            rfqHide: (e) => e.reportRecipient?.organisationDifferent !== l.No,
            organisationNameHide: (e) =>
              e.reportRecipient?.organisationDifferent === l.No,
            contact: {
              titleOther: (e) => e.reportRecipient?.contact?.title !== o.Other,
            },
            recipientMailingAddress: (e) =>
              e.reportRecipient?.isRecipientMailingAddressSame === !0,
          },
          deliveryAndReturn: {
            rfqHide: (e) =>
              e.deliveryAndReturn?.returnContactType !== f.SamePerson,
            contactHide: (e) =>
              e.deliveryAndReturn?.returnContactType === f.SamePerson,
            contact: {
              titleOther: (e) =>
                e.deliveryAndReturn?.contact?.title !== o.Other,
            },
          },
          paymentDetails: {
            rfqHide: (e) => e.paymentDetails?.invoiceSentTo !== t.SamePerson,
            contactHide: (e) =>
              e.paymentDetails?.invoiceSentTo === t.SamePerson,
            contact: {
              titleOther: (e) => e.paymentDetails?.contact?.title !== o.Other,
            },
          },
          requestForQuote: {
            contact: {
              titleOther: (e) => e.requestForQuote?.contact?.title !== o.Other,
            },
          },
        },
        validateHard: nt,
        validateSoft: rt,
        onSaveAndExit: gt(e, n, r, !1),
        onSaveAndNext: gt(e, n, r, !0),
        bannerTitle: s,
        bannerRefTitle: `Quotation ID: ${e}`,
        bannerSubTitle: g(i),
        getRedirectionLocationOnError: _t(e),
        isSummaryPage: !1,
        discard: b,
      })));
  }))();
}
var z, B, V, H;
function xt() {
  return (xt = e(() => {
    (me(),
      ie(),
      (z = ue()),
      je(),
      Me(),
      be(),
      Se(),
      c(),
      Oe(),
      _e(),
      He(),
      st(),
      ze(),
      dt(),
      Ie(),
      mt(),
      Re(),
      bt(),
      v(),
      (B = p()),
      (V = `Testing and calibration service - Quotation`),
      (H = () => {
        let { accounts: e, instance: t } = pe(),
          { id: r } = le(),
          i = xe(),
          a = ae();
        ye(`wizard`);
        let o = {
            locationOnCompletion: `/submitted-success/${r ?? ``}`,
            lastStepNextButtonTitle: `Submit and accept`,
            nextButtonTitle: `Save and next`,
            previousButtonTitle: `Back`,
            canSaveDraft: !0,
            confirmationOnSubmission: {
              modalTitle: `Are you sure you want to accept this quote?`,
              modalBodyText: `Once you have accepted this quote,
        you will not be able to make any further changes in the Portal.`,
              noButtonTitle: `No, go back`,
              yesButtonTitle: `Yes, submit`,
            },
          },
          s = (0, z.useRef)(!1),
          [c, l] = (0, z.useState)(),
          [ee, u] = (0, z.useState)(``),
          [ne, re] = (0, z.useState)(``);
        if (
          ((0, z.useEffect)(
            () => (
              s.current ||
                (async () => {
                  if (!c && e.length > 0) {
                    y.verbose(`AcceptQuote.loadApplicationSteps`, { Id: r });
                    let i = new n(),
                      o = new te(),
                      s = await t.acquireTokenSilent(De(e[0]));
                    (i.setAuthToken(s.accessToken),
                      o.setAuthToken(s.accessToken));
                    try {
                      let e = await i.getStepStatuses(r ?? ``),
                        t = e[0]?.crmQuoteRequestId;
                      if (!t) throw Error(`Quote request has no step statuses`);
                      let n = await o.getQuoteRequestDetails(t);
                      (re(n.quoteRequestIdNum ?? ``), l(e), u(t));
                    } catch (e) {
                      (y.error(`Failed to load quote request details`, e, {
                        Id: r,
                      }),
                        a(`/not-found`));
                    }
                  }
                })(),
              () => {
                s.current = !0;
              }
            ),
            [e, r, t, s, a, c],
          ),
          !i?.details)
        )
          return null;
        let d = i.details;
        if (!c)
          return (0, B.jsx)(ve, {
            children: (0, B.jsx)(`p`, { children: `Loading...` }),
          });
        let f = [
            ot(r ?? ``, ne, e, t, d, c, V),
            ut(r ?? ``, e, t, d, c, V),
            pt(r ?? ``, e, t, d, c, V),
            yt(r ?? ``, e, t, d, c, V),
          ],
          ie = [
            (0, B.jsx)(
              E,
              { ...f[0], children: (0, B.jsx)(Le, { id: r }) },
              `report-recipient`,
            ),
            (0, B.jsx)(
              E,
              { ...f[1], children: (0, B.jsx)(Fe, { id: r }) },
              `delivery-and-return`,
            ),
            (0, B.jsx)(
              E,
              { ...f[2], children: (0, B.jsx)(Be, { id: r }) },
              `payment-details`,
            ),
            (0, B.jsx)(
              E,
              {
                ...f[3],
                children: (0, B.jsx)(Ve, {
                  id: r,
                  cRMQuoteRequestId: ee,
                  summaryHidden: f[3].hidingFields ?? {},
                }),
              },
              `summary-and-accept`,
            ),
          ],
          p = r ? `/accept-quote/${r}` : `/accept-quote`;
        return (0, B.jsxs)(ce, {
          children: [
            f.map((e, t) => {
              let n = { ...o, ...e, allSteps: ie, currentStepIndex: t, url: p };
              return (0, B.jsx)(
                oe,
                { path: e.location, element: (0, B.jsx)(Pe, { ...n }) },
                e.location,
              );
            }),
            (0, B.jsx)(oe, {
              path: `*`,
              element: (0, B.jsx)(se, {
                to: `${p}${f[3].location}`,
                replace: !0,
              }),
            }),
          ],
        });
      }));
    try {
      ((H.displayName = `acceptQuote`),
        (H.__docgenInfo = {
          description: `Renders the multi-step flow for reviewing and accepting a quote.`,
          displayName: `acceptQuote`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/routes/acceptQuote/index.tsx`,
          methods: [],
          props: {},
          tags: {},
        }));
    } catch {}
  }))();
}
var St, U, Ct, W, G, wt, K, Tt, q, J, Et, Dt, Y, X, Z, Q, $, Ot;
function kt() {
  return (kt = e(() => {
    (r(),
      de(),
      ee(),
      xt(),
      i(),
      (St = p()),
      ({ expect: U, waitFor: Ct } = __STORYBOOK_MODULE_TEST__),
      (W = `QA-2024-000900`),
      (G = `CRM-QR-77`),
      (wt = `Q-2024-000456`),
      (K = { observed: { statusRequestIds: [], detailRequestIds: [] } }),
      (Tt = () => {
        K.observed = { statusRequestIds: [], detailRequestIds: [] };
      }),
      (q = (e) =>
        s.get(
          `/api/accept-quote/:id/step-statuses`,
          ({ params: t }) => (K.observed.statusRequestIds.push(t.id), e()),
        )),
      (J = (e) =>
        s.get(
          `/api/quote/get-quote-request-details`,
          ({ request: t }) => (
            K.observed.detailRequestIds.push(
              new URL(t.url).searchParams.get(`QuoteRequestID`),
            ),
            e()
          ),
        )),
      (Et = s.get(`/api/accept-quote/:id/report-recipient`, () =>
        m.json({
          reportAddressType: `BusinessAddress`,
          organisationName: `Storybook Organisation`,
          rfqOrganisation: {
            streetAddress: {
              line1: `100 Example Street`,
              suburb: `Canberra`,
              state: `ACT`,
              postcode: `2601`,
            },
            postalAddressSameAsStreetAddress: !0,
            postalAddress: {},
          },
          acceptQuotePreInfo: { quotationIdNum: wt },
        }),
      )),
      (Dt = () => [
        q(() => m.json([{ status: `NotStarted`, crmQuoteRequestId: G }])),
        J(() => m.json({ quoteRequestIdNum: wt })),
        Et,
      ]),
      (Y = ne.meta({
        title: `Routes/AcceptQuote/Shell`,
        component: H,
        decorators: [d],
        beforeEach: () => (Tt(), Tt),
        parameters: {
          layout: `fullscreen`,
          portal: {
            authenticated: !0,
            routePath: `/accept-quote/:id/*`,
            initialEntries: [`/accept-quote/${W}/report-recipient`],
            destinationRoutes: [
              {
                path: `/not-found`,
                element: (0, St.jsx)(`h1`, {
                  children: `Not found destination`,
                }),
              },
            ],
          },
        },
      })),
      (X = Y.story({
        parameters: { docs: { story: { inline: !1 } } },
        beforeEach({ msw: e }) {
          e.use(...Dt());
        },
        play: async ({ canvas: e }) => {
          (await U(
            await e.findByRole(`heading`, {
              name: /report recipient organisation/i,
            }),
          ).toBeVisible(),
            await U(K.observed.statusRequestIds).toEqual([W]),
            await U(K.observed.detailRequestIds).toEqual([G]),
            await U(
              e.getByText(`Testing and calibration service - Quotation`),
            ).toBeVisible(),
            await U(e.getByText(`Quotation ID: ${W}`)).toBeVisible());
        },
      })),
      (Z = Y.story({
        parameters: { docs: { story: { inline: !1 } } },
        beforeEach({ msw: e }) {
          e.use(
            q(() => m.json([])),
            J(() => m.json({})),
          );
        },
        play: async ({ canvas: e }) => {
          (await U(
            await e.findByRole(`heading`, { name: `Not found destination` }),
          ).toBeVisible(),
            await U(K.observed.statusRequestIds).toEqual([W]),
            await U(K.observed.detailRequestIds).toHaveLength(0));
        },
      })),
      (Q = Y.story({
        parameters: { docs: { story: { inline: !1 } } },
        beforeEach({ msw: e }) {
          e.use(
            q(() => m.json([{ status: `NotStarted`, crmQuoteRequestId: G }])),
            J(() => m.json({ title: `Server error` }, { status: 500 })),
          );
        },
        play: async ({ canvas: e }) => {
          (await U(
            await e.findByRole(`heading`, { name: `Not found destination` }),
          ).toBeVisible(),
            await Ct(() => U(K.observed.detailRequestIds).toEqual([G])));
        },
      })),
      ($ = Y.story({
        beforeEach({ msw: e }) {
          e.use(
            s.get(
              `/api/accept-quote/:id/step-statuses`,
              ({ params: e }) => (
                K.observed.statusRequestIds.push(e.id),
                e.id === W
                  ? m.json([{ status: `NotStarted`, crmQuoteRequestId: G }])
                  : m.json({ title: `Not found` }, { status: 404 })
              ),
            ),
          );
        },
        parameters: {
          docs: { story: { inline: !1 } },
          portal: {
            initialEntries: [`/accept-quote/QA-UNKNOWN/report-recipient`],
          },
        },
        play: async ({ canvas: e }) => {
          (await U(
            await e.findByRole(`heading`, { name: `Not found destination` }),
          ).toBeVisible(),
            await U(K.observed.statusRequestIds).toEqual([`QA-UNKNOWN`]),
            await U(K.observed.detailRequestIds).toHaveLength(0));
        },
      })),
      (Ot = [
        `LoadsStatusesThenFirstStep`,
        `NoStepStatusesIsNotFound`,
        `QuoteLookupFailureIsNotFound`,
        `UnknownApplicationIsNotFound`,
      ]),
      (X.input.parameters = {
        ...X.input.parameters,
        docs: {
          ...X.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  parameters: {
    docs: {
      story: {
        inline: false
      }
    }
  },
  beforeEach({
    msw
  }) {
    msw.use(...loadedHandlers());
  },
  play: async ({
    canvas
  }) => {
    await expect(await canvas.findByRole('heading', {
      name: /report recipient organisation/i
    })).toBeVisible();
    await expect(state.observed.statusRequestIds).toEqual([APPLICATION_ID]);
    await expect(state.observed.detailRequestIds).toEqual([CRM_QUOTE_REQUEST_ID]);
    await expect(canvas.getByText('Testing and calibration service - Quotation')).toBeVisible();
    await expect(canvas.getByText(\`Quotation ID: \${APPLICATION_ID}\`)).toBeVisible();
  }
})`,
            ...X.input.parameters?.docs?.source,
          },
        },
      }),
      (Z.input.parameters = {
        ...Z.input.parameters,
        docs: {
          ...Z.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  parameters: {
    docs: {
      story: {
        inline: false
      }
    }
  },
  beforeEach({
    msw
  }) {
    msw.use(stepStatusesHandler(() => HttpResponse.json([])), quoteDetailsHandler(() => HttpResponse.json({})));
  },
  play: async ({
    canvas
  }) => {
    await expect(await canvas.findByRole('heading', {
      name: 'Not found destination'
    })).toBeVisible();
    await expect(state.observed.statusRequestIds).toEqual([APPLICATION_ID]);
    await expect(state.observed.detailRequestIds).toHaveLength(0);
  }
})`,
            ...Z.input.parameters?.docs?.source,
          },
        },
      }),
      (Q.input.parameters = {
        ...Q.input.parameters,
        docs: {
          ...Q.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  parameters: {
    docs: {
      story: {
        inline: false
      }
    }
  },
  beforeEach({
    msw
  }) {
    msw.use(stepStatusesHandler(() => HttpResponse.json([{
      status: 'NotStarted',
      crmQuoteRequestId: CRM_QUOTE_REQUEST_ID
    }])), quoteDetailsHandler(() => HttpResponse.json({
      title: 'Server error'
    }, {
      status: 500
    })));
  },
  play: async ({
    canvas
  }) => {
    await expect(await canvas.findByRole('heading', {
      name: 'Not found destination'
    })).toBeVisible();
    await waitFor(() => expect(state.observed.detailRequestIds).toEqual([CRM_QUOTE_REQUEST_ID]));
  }
})`,
            ...Q.input.parameters?.docs?.source,
          },
        },
      }),
      ($.input.parameters = {
        ...$.input.parameters,
        docs: {
          ...$.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  beforeEach({
    msw
  }) {
    msw.use(http.get('/api/accept-quote/:id/step-statuses', ({
      params
    }) => {
      state.observed.statusRequestIds.push(params['id']);
      return params['id'] === APPLICATION_ID ? HttpResponse.json([{
        status: 'NotStarted',
        crmQuoteRequestId: CRM_QUOTE_REQUEST_ID
      }]) : HttpResponse.json({
        title: 'Not found'
      }, {
        status: 404
      });
    }));
  },
  parameters: {
    docs: {
      story: {
        inline: false
      }
    },
    portal: {
      initialEntries: ['/accept-quote/QA-UNKNOWN/report-recipient']
    }
  },
  play: async ({
    canvas
  }) => {
    await expect(await canvas.findByRole('heading', {
      name: 'Not found destination'
    })).toBeVisible();
    await expect(state.observed.statusRequestIds).toEqual(['QA-UNKNOWN']);
    await expect(state.observed.detailRequestIds).toHaveLength(0);
  }
})`,
            ...$.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
kt();
export {
  X as LoadsStatusesThenFirstStep,
  Z as NoStepStatusesIsNotFound,
  Q as QuoteLookupFailureIsNotFound,
  $ as UnknownApplicationIsNotFound,
  Ot as __namedExportsOrder,
};
