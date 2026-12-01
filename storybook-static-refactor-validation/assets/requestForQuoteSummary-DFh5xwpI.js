'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import {
  T as t,
  U as n,
  Y as r,
  at as i,
  b as a,
  ht as o,
  mt as s,
} from './iframe-CffCyD2k.js';
import {
  c,
  g as l,
  p as ee,
  t as te,
  y as ne,
} from './react-runtime-CRRwjgl8.js';
import { d as re, t as ie } from './auth-D86Cnsxy.js';
import { c as u, s as d } from './ui-CQTUr4_P.js';
import { n as f, r as ae, t as p } from './Accordion-Dio9L3m1.js';
import { n as oe, t as se } from './BlockUISpinner-CYOs6fVk.js';
import { n as ce, t as m } from './EditButton-CoLdxpBz.js';
import { n as le, t as ue } from './useBodyClass-2A_FMJQt.js';
import { n as de, t as fe } from './HeaderIntroText-DhTdJ8B-.js';
import { i as pe, t as me } from './hooks-U-__0z3o.js';
import { p as he, r as ge, x as _e } from './helperFunctions-o35Al9dn.js';
import { n as ve, t as h } from './SummaryDisplay-DzHDAccP.js';
import { n as ye, t as be } from './silentRequest-DpZYktsX.js';
import { n as xe, t as Se } from './AppLogger-C-6zMpdQ.js';
import {
  a as g,
  i as Ce,
  o as _,
  s as we,
  t as Te,
} from './dateOnly-DzTAjHYK.js';
import { n as Ee, r as De } from './constants-DJqPdWtw.js';
import { n as Oe, r as ke } from './hiddenRulesContext-DNZcKjdX.js';
import { n as Ae, r as je } from './utils-D9AvB0Qb.js';
import { a as v, c as Me, i as y, r as b, s as x } from './forms-D2peIh7Y.js';
import { n as Ne, t as Pe } from './ContactSummary-Ce2c20GN.js';
import {
  i as Fe,
  l as Ie,
  n as S,
  r as Le,
  s as C,
} from './common-DM2Xo07H.js';
import { n as Re, t as ze } from './FormattedAbn-DRB-ziyJ.js';
import {
  n as Be,
  r as Ve,
  t as He,
} from './organisationAndContact-CdNLgxpx.js';
import { n as Ue, t as We } from './wizardStepBannerProps-CiM85D1j.js';
var w, T, E, D;
function O() {
  return (O = e(() => {
    (Me(),
      Ie(),
      Le(),
      He(),
      o(),
      g(),
      (w = b({
        ...Ve(),
        isCorrectBranchOrLocation: v().when(`organisationCount`, {
          is: (e) => e > 1,
          then: (e) =>
            e
              .required(`Please confirm this is the correct branch/location.`)
              .notOneOf(
                [`No`],
                `Please select a branch/location name before proceeding.`,
              ),
          otherwise: (e) => e.notRequired(),
        }),
      })),
      (T = b({ ...Be() })),
      (E = b({
        hasSerialNumber: x()
          .label(
            `Does this instrument/artefact have a serial number available?`,
          )
          .required()
          .oneOf(
            Object.values(s),
            `Does this instrument/artefact have a serial number available? is required`,
          ),
        serialNumber: v().when(`hasSerialNumber`, {
          is: (e) => e === s.Yes,
          then: () =>
            v()
              .label(`Serial number`)
              .required()
              .minEntered(1)
              .maxLength(100)
              .matches(
                C,
                `Serial number has invalid characters. Please use only letters, periods, numbers, and keyboard characters.`,
              ),
        }),
        manufacturer: v()
          .label(`Manufacturer`)
          .required(`Enter a manufacturer.`)
          .minEntered(2)
          .maxLength(100),
        model: v().label(`Model`).required().minEntered(2).maxLength(100),
        description: v()
          .label(`Description`)
          .optional()
          .minEntered(2)
          .maxLength(400)
          .test(
            `description-valid-characters`,
            String.raw`Description has invalid characters. Please remove any invalid characters such as degrees (°), semicolon (;), backslash (\), or pipe (|) to continue`,
            (e) => !e || e.trim() === `` || S.test(e),
          ),
        numberOfItems: y()
          .label(`Number of items`)
          .typeError(`Number of items is a required field`)
          .required()
          .min(1, `Number of items cannot be less than 1`)
          .max(100, `Number of items cannot be greater than 100`),
        measurementCategory: v().label(`Measurement category`).required(),
        instrumentOrArtefactType: v()
          .label(`Instrument or artefact type`)
          .required(),
        previousQuoteOrReportNumber: v()
          .label(`Previous NMI Quote or Report number`)
          .minEntered(2)
          .maxLength(100),
        testingAndCalibrationRequirements: v()
          .label(`Testing and calibration requirements`)
          .required()
          .minEntered(2)
          .maxLength(2e3)
          .test(
            `testing-calib-valid-characters`,
            String.raw`Testing and calibration requirements has invalid characters. Please remove any invalid characters such as degrees (°), semicolon (;), backslash (\), or pipe (|) to continue`,
            (e) => !e || e.trim() === `` || S.test(e),
          ),
        measurementReportAndCertificateRequired: v()
          .label(`Measurement report and certificate required`)
          .required(),
        preferredInstrumentOrArtefactAvailabilityDate: Fe(
          `Preferred date must be a valid date format (dd/mm/yyyy)`,
        ).test(
          `is-future-date`,
          `Cannot select a date earlier than today`,
          (e) => {
            if (!e) return !0;
            let t = we(new Date()),
              n = _(e);
            return !!(n && t && n >= t);
          },
        ),
      })),
      (D = b({
        hasSerialNumber: x()
          .label(
            `Does this instrument/artefact have a serial number available?`,
          )
          .nullable(),
        serialNumber: v().when(`hasSerialNumber`, {
          is: (e) => e === s.Yes,
          then: () =>
            v()
              .label(`Serial number`)
              .nullable()
              .minEntered(1)
              .maxLength(100)
              .matches(
                C,
                `Serial number has invalid characters. Please use only letters, periods, numbers, and keyboard characters.`,
              ),
        }),
        manufacturer: v()
          .label(`Manufacturer`)
          .nullable()
          .minEntered(2)
          .maxLength(100),
        model: v().label(`Model`).nullable().minEntered(2).maxLength(100),
        description: v()
          .label(`Description`)
          .optional()
          .minEntered(2)
          .maxLength(400)
          .test(
            `description-valid-characters`,
            `Description has invalid characters. Please use only letters, periods, numbers, and keyboard characters.`,
            (e) => !e || e.trim() === `` || S.test(e),
          ),
        numberOfItems: y()
          .label(`Number of items`)
          .transform((e) => {
            if (e === null) return null;
            if (typeof e == `number` && !Number.isNaN(e)) return e;
          })
          .nullable()
          .min(1, `Number of items cannot be less than 1`)
          .max(100, `Number of items cannot be greater than 100`),
        measurementCategory: v().label(`Measurement category`).nullable(),
        instrumentOrArtefactType: v()
          .label(`Instrument or artefact type`)
          .nullable(),
        previousQuoteOrReportNumber: v()
          .label(`Previous NMI Quote or Report number`)
          .nullable()
          .minEntered(2)
          .maxLength(100),
        testingAndCalibrationRequirements: v()
          .label(`Testing and calibration requirements`)
          .nullable()
          .minEntered(2)
          .maxLength(2e3)
          .test(
            `testing-calib-valid-characters`,
            `Testing and calibration requirements has invalid characters. Please use only letters, periods, numbers, and keyboard characters.`,
            (e) => !e || e.trim() === `` || S.test(e),
          ),
        measurementReportAndCertificateRequired: v()
          .label(`Measurement report and certificate required`)
          .nullable(),
      })));
  }))();
}
var k, A, j;
function M() {
  return (M = e(() => {
    (o(),
      be(),
      (k = async (e, t, n, r, a) => {
        if (e.length === 0) throw Error(n);
        try {
          let n = new i(),
            a = await t.acquireTokenSilent(ye(e[0]));
          return (n.setAuthToken(a.accessToken), await r(n));
        } catch (e) {
          if (a) return a(e);
          throw e;
        }
      }),
      (A = (e, t, n, r, i) => async (a) => ({
        stepValues: {
          ...(await k(
            t,
            n,
            `There was an error retrieving your details.`,
            (t) => r(t, e, a),
            i,
          )),
        },
      })),
      (j = (e, t, n, r, i, a) => async (o, s, c) =>
        k(t, n, `error`, (t) => i(t, e, o, r, c), a)));
  }))();
}
var N, P, F;
function I() {
  return (I = e(() => {
    (o(),
      De(),
      O(),
      g(),
      M(),
      We(),
      (N = (e, t, n, r) =>
        j(e, t, n, r, async (e, t, n, r, i) => {
          let a;
          if (n.preferredInstrumentOrArtefactAvailabilityDate) {
            let e = _(n.preferredInstrumentOrArtefactAvailabilityDate);
            a = {
              ...n,
              preferredInstrumentOrArtefactAvailabilityDate: e
                ? Te(e)
                : n.preferredInstrumentOrArtefactAvailabilityDate,
            };
          } else a = n;
          await e.saveInstrumentAndRequest(
            t,
            { applicationId: t, formStep: a, isCompletingStep: r },
            i,
          );
        })),
      (P = (e) => e.hasSerialNumber !== s.Yes),
      (F = (e, t, n, r, i, a) => ({
        initialValues: {},
        stepStatuses: i,
        loadStepValues: A(e, t, n, (e, t, n) =>
          e.getInstrumentAndRequest(t, n),
        ),
        location: `/instrument-and-request`,
        title: `Instrument and request`,
        hidingFields: { serialNumber: P },
        validateHard: E,
        validateSoft: D,
        onSaveAndExit: N(e, t, n, !1),
        onSaveAndNext: N(e, t, n, !0),
        ...Ue(e, r, a),
        discard: Ee,
      })));
  }))();
}
var L;
function R() {
  return (R = e(() => {
    (Ae(), (L = ({ hidden: e, values: t }, n) => je(n, e, t)));
  }))();
}
var z, B, V, Ge, Ke, qe, H;
function Je() {
  return (Je = e(() => {
    (u(),
      ve(),
      Ne(),
      he(),
      o(),
      R(),
      Re(),
      (z = l()),
      (B = `organisationAndContact`),
      (V = [
        { value: `Yes`, label: `Use my contact details` },
        { value: `No`, label: `A different contact person` },
      ]),
      (Ge = ({ organisation: e, branchOrLocationName: t }) => {
        let n = e?.abn;
        return (0, z.jsxs)(z.Fragment, {
          children: [
            (0, z.jsx)(d, {
              className: `mb-4`,
              children: (0, z.jsx)(`h2`, {
                id: `orgDetails`,
                className: `h3 my-3`,
                children: `Organisation`,
              }),
            }),
            (0, z.jsx)(d, {
              className: `mb-4`,
              children: (0, z.jsxs)(`h2`, {
                className: `h3 mb-0`,
                'aria-describedby': `orgABN`,
                children: [
                  (0, z.jsx)(`span`, {
                    className: `d-block text-break`,
                    children: ge(e?.businessOrTradingName, t),
                  }),
                  (0, z.jsx)(`span`, {
                    className: `d-block text-break`,
                    children: e?.name,
                  }),
                  (0, z.jsx)(ze, { value: n }),
                  (0, z.jsx)(`span`, {
                    className: `visually-hidden`,
                    children: n?.split(``).join(` `),
                  }),
                ],
              }),
            }),
          ],
        });
      }),
      (Ke = ({ principal: e, currentContact: t }) =>
        (0, z.jsxs)(z.Fragment, {
          children: [
            e
              ? (0, z.jsx)(h, {
                  label: `Who is the main contact person for this request?`,
                  id: `q-isPrincipalContact`,
                  as: `span`,
                  value:
                    V.find((t) => t.value === e)?.label ?? `No details added`,
                })
              : null,
            e === s.Yes && t
              ? (0, z.jsxs)(`p`, {
                  id: `q-currentContact`,
                  className: `mb-4 text-break`,
                  children: [t.name, (0, z.jsx)(`br`, {}), t.email],
                })
              : null,
          ],
        })),
      (qe = ({ props: e, contact: t, hideTitleOther: n }) =>
        L(e, `${B}.principalContactHide`)
          ? null
          : (0, z.jsx)(Pe, {
              name: `${B}.contact`,
              contact: t,
              hideTitleOther: n,
            })),
      (H = (e) => {
        let { currentContact: t } = e,
          n = e.values.organisationAndContact,
          r = n?.isPrincipalContact,
          i = L(e, `${B}.branchOrLocationName`)
            ? void 0
            : n?.branchOrLocationName,
          a = L(e, `${B}.contact.titleOther`);
        return (0, z.jsxs)(z.Fragment, {
          children: [
            (0, z.jsx)(Ge, { organisation: n, branchOrLocationName: i }),
            (0, z.jsxs)(d, {
              className: `mb-4`,
              children: [
                (0, z.jsx)(`h2`, { className: `h3 my-3`, children: `Contact` }),
                (0, z.jsx)(Ke, { principal: r, currentContact: t }),
                (0, z.jsx)(qe, {
                  props: e,
                  contact: n?.contact,
                  hideTitleOther: a,
                }),
              ],
            }),
          ],
        });
      }));
    try {
      ((H.displayName = `RfqOrganisationSummary`),
        (H.__docgenInfo = {
          description:
            'Read-only organisation and contact section. Form-free twin of\n`OrganisationAndContact` in summary mode.',
          displayName: `RfqOrganisationSummary`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/routes/requestForQuote/summary/RfqOrganisationSummary.tsx`,
          methods: [],
          props: {
            currentContact: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/requestForQuote/summary/RfqOrganisationSummary.tsx`,
                  name: `RfqOrganisationSummaryProps`,
                },
              ],
              description: `Omit to leave the account holder out, as the editable summary always did.`,
              name: `currentContact`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/requestForQuote/summary/RfqOrganisationSummary.tsx`,
                name: `RfqOrganisationSummaryProps`,
              },
              required: !1,
              tags: {},
              type: { name: `RfqCurrentContact | undefined` },
            },
            values: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/requestForQuote/summary/types.ts`,
                  name: `RfqSummarySectionProps`,
                },
              ],
              description: ``,
              name: `values`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/requestForQuote/summary/types.ts`,
                name: `RfqSummarySectionProps`,
              },
              required: !0,
              tags: {},
              type: { name: `RfqSummaryValues` },
            },
            hidden: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/requestForQuote/summary/types.ts`,
                  name: `RfqSummarySectionProps`,
                },
              ],
              description:
                "The page's hiding rules, keyed like the values (see `requestForQuoteSummaryProps`).",
              name: `hidden`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/requestForQuote/summary/types.ts`,
                name: `RfqSummarySectionProps`,
              },
              required: !0,
              tags: {},
              type: {
                name: `Hideable<Partial<RfqSummaryValues>, Partial<RfqSummaryValues>>`,
              },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
var U, Ye, Xe, W, Ze, Qe, $e;
function et() {
  return (et = e(() => {
    ((U = ne()),
      ie(),
      o(),
      be(),
      xe(),
      he(),
      (Ye = `No measurement`),
      (Xe = `No instrument`),
      (W = (e) => ({ displayText: e.label ?? ``, value: e.id ?? `` })),
      (Ze = (e, t) => {
        let [n] = _e([...e], Ye, `label`),
          [r] = _e(t.map(W), Xe, `displayText`);
        return { measurementCategories: n.map(W), artefactTypes: r };
      }),
      (Qe = async (e) => {
        let t = new r();
        t.setAuthToken(e);
        let [i, a] = await Promise.all([
          t.getLookup(n.TCPortalMeasurementCategory),
          t.getLookup(n.TCArtefactTypePortalCategory),
        ]);
        return Ze(i, a);
      }),
      ($e = () => {
        let { accounts: e, instance: t } = re(),
          [n, r] = (0, U.useState)();
        return (
          (0, U.useEffect)(() => {
            if (e.length === 0) return;
            let n = !0;
            return (
              (async () => {
                try {
                  let i = await t.acquireTokenSilent(ye(e[0])),
                    a = await Qe(i.accessToken);
                  n && r(a);
                } catch (e) {
                  Se.error(
                    `Failed to retrieve look ups`,
                    e instanceof Error ? e : Error(String(e)),
                  );
                }
              })(),
              () => {
                n = !1;
              }
            );
          }, [e, t]),
          n
        );
      }));
  }))();
}
var G, K, q, tt, J, Y, X, nt, rt, it, Z;
function at() {
  return (at = e(() => {
    (u(),
      oe(),
      ve(),
      g(),
      I(),
      et(),
      (G = l()),
      (K = `instrumentAndRequest`),
      (q = [
        { value: `Yes`, label: `Yes` },
        { value: `No`, label: `No` },
      ]),
      (tt = [
        { value: `MeasurementReportOnly`, label: `Measurement report only` },
        { value: `Regulation13Only`, label: `Regulation 13 only` },
        {
          value: `Regulation13WithMeasurementReport`,
          label: `Regulation 13 with measurement report`,
        },
        { value: `Regulation34cOnly`, label: `Regulation 34c only` },
        {
          value: `Regulation34cWithMeasurementReport`,
          label: `Regulation 34c with measurement report`,
        },
        { value: `UnsurePleaseAdvise`, label: `Not sure, please advise` },
      ]),
      (J = ({ label: e, field: t, value: n, className: r }) =>
        (0, G.jsx)(h, {
          label: e,
          value: n,
          as: `p`,
          id: `${K}.${t}`,
          className: r,
        })),
      (Y = ({ legend: e, field: t, value: n, options: r }) =>
        n
          ? (0, G.jsx)(h, {
              label: e,
              value: r.find((e) => e.value === n)?.label ?? `No details added`,
              id: `${K}.${t}`,
              as: `span`,
            })
          : null),
      (X = ({ label: e, field: t, value: n, options: r }) =>
        n
          ? (0, G.jsx)(h, {
              label: e,
              id: `${K}.${t}`,
              as: `p`,
              value: r.find((e) => e.value === n)?.displayText ?? ``,
            })
          : null),
      (nt = (e) => {
        let t = _(e);
        return t ? Ce(t) : typeof e == `string` ? e : void 0;
      }),
      (rt = ({ step: e, lookups: t }) =>
        (0, G.jsxs)(d, {
          className: ``,
          children: [
            (0, G.jsx)(`h2`, {
              className: `h3 my-3`,
              children: `Instrument/artefact details`,
            }),
            (0, G.jsx)(Y, {
              legend: `Does this instrument/artefact have a serial number available?`,
              field: `hasSerialNumber`,
              value: e?.hasSerialNumber,
              options: q,
            }),
            P(e ?? {})
              ? null
              : (0, G.jsx)(J, {
                  label: `Serial number`,
                  field: `serialNumber`,
                  value: e?.serialNumber,
                }),
            (0, G.jsx)(J, {
              label: `Manufacturer`,
              field: `manufacturer`,
              value: e?.manufacturer,
            }),
            (0, G.jsx)(J, { label: `Model`, field: `model`, value: e?.model }),
            (0, G.jsx)(J, {
              label: `Description (optional)`,
              field: `description`,
              value: e?.description,
              className: `pre-wrap`,
            }),
            (0, G.jsx)(h, {
              label: `Number of items`,
              value: e?.numberOfItems ? String(e.numberOfItems) : void 0,
              as: `span`,
              id: `${K}.numberOfItems`,
            }),
            (0, G.jsx)(X, {
              label: `Measurement category`,
              field: `measurementCategory`,
              value: e?.measurementCategory,
              options: t.measurementCategories,
            }),
            (0, G.jsx)(X, {
              label: `Instrument/artefact type`,
              field: `instrumentOrArtefactType`,
              value: e?.instrumentOrArtefactType,
              options: t.artefactTypes,
            }),
          ],
        })),
      (it = ({ step: e }) =>
        (0, G.jsxs)(d, {
          className: `mb-4`,
          children: [
            (0, G.jsx)(`h2`, {
              className: `h3 my-3`,
              children: `Request details`,
            }),
            (0, G.jsx)(J, {
              label: `Previous NMI Quote or Report number (optional)`,
              field: `previousQuoteOrReportNumber`,
              value: e?.previousQuoteOrReportNumber,
            }),
            (0, G.jsx)(J, {
              label: `Testing/calibration requirements`,
              field: `testingAndCalibrationRequirements`,
              value: e?.testingAndCalibrationRequirements,
              className: `pre-wrap`,
            }),
            (0, G.jsx)(h, {
              as: `p`,
              id: `q-preferredInstrumentOrArtefactAvailabilityDate`,
              label: `Preferred Instrument/artefact availability date (optional)`,
              value: nt(e?.preferredInstrumentOrArtefactAvailabilityDate),
            }),
            (0, G.jsx)(Y, {
              legend: `Measurement report/certificate required`,
              field: `measurementReportAndCertificateRequired`,
              value: e?.measurementReportAndCertificateRequired,
              options: tt,
            }),
          ],
        })),
      (Z = ({ values: e }) => {
        let t = $e(),
          n = e.instrumentAndRequest;
        return t === void 0
          ? (0, G.jsx)(se, {
              children: (0, G.jsx)(`p`, { children: `Loading...` }),
            })
          : (0, G.jsxs)(G.Fragment, {
              children: [
                (0, G.jsx)(rt, { step: n, lookups: t }),
                (0, G.jsx)(it, { step: n }),
              ],
            });
      }));
    try {
      ((Z.displayName = `RfqInstrumentSummary`),
        (Z.__docgenInfo = {
          description:
            'Read-only instrument and request section. Form-free twin of\n`InstrumentAndRequest` in summary mode.',
          displayName: `RfqInstrumentSummary`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/routes/requestForQuote/summary/RfqInstrumentSummary.tsx`,
          methods: [],
          props: {
            values: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/requestForQuote/summary/types.ts`,
                  name: `RfqSummarySectionProps`,
                },
              ],
              description: ``,
              name: `values`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/requestForQuote/summary/types.ts`,
                name: `RfqSummarySectionProps`,
              },
              required: !0,
              tags: {},
              type: { name: `RfqSummaryValues` },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
var Q, $;
function ot() {
  return (ot = e(() => {
    (u(),
      c(),
      a(),
      ae(),
      ce(),
      de(),
      ue(),
      Je(),
      at(),
      me(),
      Oe(),
      (Q = l()),
      ($ = ({ isSubmitted: e }) => {
        let { id: n } = ee(),
          r = !e,
          i = t(),
          a = ke(),
          o = pe()?.details,
          s = [o?.givenName, o?.familyName].filter(Boolean).join(` `),
          c = s && o?.email ? { name: s, email: o.email } : void 0;
        return (
          le(`summary`),
          (0, Q.jsxs)(Q.Fragment, {
            children: [
              (0, Q.jsxs)(d, {
                className: `mb-4`,
                children: [
                  r &&
                    (0, Q.jsxs)(fe, {
                      children: [
                        `Before you submit your request, please review the information you have provided. `,
                        (0, Q.jsx)(`span`, {
                          className: `text-nowrap`,
                          children: `To make any changes,`,
                        }),
                        ` click on the Edit button.`,
                      ],
                    }),
                  (0, Q.jsx)(p, {
                    id: `organisationAndContact`,
                    children: (0, Q.jsxs)(f, {
                      name: `Organisation and Contact`,
                      eventKey: `0`,
                      className: `mb-4 py-2`,
                      children: [
                        (0, Q.jsx)(H, {
                          values: i,
                          hidden: a,
                          ...(c && { currentContact: c }),
                        }),
                        r
                          ? (0, Q.jsx)(m, {
                              link: `/request-for-quote/${n ?? ``}/organisation-and-contact`,
                            })
                          : null,
                      ],
                    }),
                  }),
                  (0, Q.jsx)(p, {
                    id: `instrumentAndRequest`,
                    children: (0, Q.jsxs)(f, {
                      name: `Instrument and Request`,
                      eventKey: `1`,
                      className: `mb-4 py-2`,
                      children: [
                        (0, Q.jsx)(Z, { values: i }),
                        r
                          ? (0, Q.jsx)(m, {
                              link: `/request-for-quote/${n ?? ``}/instrument-and-request`,
                            })
                          : null,
                      ],
                    }),
                  }),
                ],
              }),
              e &&
                (0, Q.jsx)(d, {
                  className: `mb-4`,
                  children: (0, Q.jsx)(`div`, {
                    className: `d-grid d-md-block`,
                    children: (0, Q.jsx)(te, {
                      'data-testid': `back-button`,
                      to: `/dashboard`,
                      replace: !0,
                      className: `btn btn-tertiary`,
                      children: (0, Q.jsxs)(`span`, {
                        children: [
                          (0, Q.jsx)(`i`, {
                            className: `icon-back me-1`,
                            'aria-hidden': `true`,
                          }),
                          ` Back to dashboard`,
                        ],
                      }),
                    }),
                  }),
                }),
            ],
          })
        );
      }));
    try {
      (($.displayName = `requestForQuoteSummary`),
        ($.__docgenInfo = {
          description: `Summarizes request-for-quote details for review or submission.`,
          displayName: `requestForQuoteSummary`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/routes/requestForQuote/requestForQuoteSummary.tsx`,
          methods: [],
          props: {
            isSubmitted: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/requestForQuote/types.ts`,
                  name: `SummaryProps`,
                },
              ],
              description: ``,
              name: `isSubmitted`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/requestForQuote/types.ts`,
                name: `SummaryProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            name: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/requestForQuote/types.ts`,
                  name: `SummaryProps`,
                },
              ],
              description: ``,
              name: `name`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/requestForQuote/types.ts`,
                name: `SummaryProps`,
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
export {
  M as a,
  O as c,
  F as i,
  T as l,
  ot as n,
  A as o,
  I as r,
  j as s,
  $ as t,
  w as u,
};
