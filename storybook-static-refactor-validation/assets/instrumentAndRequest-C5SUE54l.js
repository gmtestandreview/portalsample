'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import {
  C as t,
  T as n,
  U as r,
  Y as i,
  b as a,
  f as o,
  ht as s,
  mt as c,
  p as l,
} from './iframe-CffCyD2k.js';
import {
  c as u,
  g as d,
  p as f,
  u as p,
  y as m,
} from './react-runtime-CRRwjgl8.js';
import { d as h, t as g } from './auth-D86Cnsxy.js';
import { M as _, N as v, c as y, s as b } from './ui-CQTUr4_P.js';
import { n as x, t as ee } from './BlockUISpinner-CYOs6fVk.js';
import { p as S, r as te, x as C } from './helperFunctions-o35Al9dn.js';
import { n as ne, t as w } from './RhfTextInput-CV6JRHVx.js';
import { n as re, t as T } from './RhfSelectInput-b7fDsen_.js';
import { n as ie, t as ae } from './RhfNumberInput-BoTBXjI3.js';
import { n as oe, t as E } from './RhfTextAreaInput-B2NzJEI7.js';
import { n as D, t as O } from './RhfRadioButtonGroup-JPRFkrB6.js';
import { n as se, t as ce } from './silentRequest-DpZYktsX.js';
import { n as le, t as ue } from './AppLogger-C-6zMpdQ.js';
import { n as de, t as fe } from './RhfDatePicker-CprNzoDN.js';
import { n as k, t as A } from './RhfHidableField-DtuH_I3n.js';
import { n as pe, t as me } from './RhfContactDetails-D6VyCKMH.js';
import { n as j, t as M } from './ContactInfoAlert-C0Wgtf_9.js';
import { n as he, t as ge } from './FormattedAbn-DRB-ziyJ.js';
import { n as _e, r as ve } from './PrincipalContactSelection-CLGz4Flv.js';
var N, P;
function F() {
  return (F = e(() => {
    (y(),
      u(),
      v(),
      a(),
      pe(),
      k(),
      D(),
      S(),
      o(),
      s(),
      j(),
      he(),
      ve(),
      (N = d()),
      (P = () => {
        let e = n(),
          {
            sourceReferenceId: t,
            abn: r,
            name: i,
            businessOrTradingName: a,
            branchOrLocationName: o,
            organisationCount: s,
            currentContact: u,
          } = e,
          d = l(),
          m = p(),
          { id: h } = f(),
          g = h ?? ``,
          v = e.isCorrectBranchOrLocation,
          y = (e) => {
            (e.preventDefault(), d?.setShowRFQSelectModal(!0, g, m.pathname));
          },
          x = () =>
            (0, N.jsx)(N.Fragment, {
              children: `Please use the "Change branch/location" below to change this request before proceeding. The updated branch/location selection will also be used for your dashboard view.`,
            });
        return (0, N.jsxs)(N.Fragment, {
          children: [
            (0, N.jsxs)(M, {
              children: [
                (0, N.jsx)(`p`, {
                  className: `mb-0`,
                  children: (0, N.jsx)(`strong`, {
                    children: `Important information`,
                  }),
                }),
                (0, N.jsx)(`p`, {
                  children: `The Entity, Business, Branch and/or location name can be used to help you group your NMI Service portal requests for simplified management. Ensure you are using the correct branch/location.`,
                }),
                !!t &&
                  (0, N.jsx)(`p`, {
                    children: `This "Recalibration Request" is prefilled based on the previous original quote request. Please review and update if any changes are required prior to submitting the new request.`,
                  }),
              ],
            }),
            (0, N.jsx)(b, {
              className: `mb-4`,
              children: (0, N.jsx)(`h2`, {
                id: `orgDetails`,
                className: `mb-0`,
                children: `Organisation details`,
              }),
            }),
            (0, N.jsx)(b, {
              className: `mb-4`,
              children: (0, N.jsxs)(`h2`, {
                className: `h2 text-body mb-0`,
                'aria-describedby': `orgABN`,
                children: [
                  (0, N.jsx)(`span`, {
                    className: `d-block mb-1 fs-5 fw-normal`,
                    children: `Currently managing `,
                  }),
                  (0, N.jsx)(`span`, {
                    className: `d-block text-break`,
                    children: te(a ?? ``, o ?? ``),
                  }),
                  (0, N.jsx)(`span`, {
                    className: `d-block text-break`,
                    children: i,
                  }),
                  (0, N.jsx)(ge, { value: r }),
                  (0, N.jsx)(`span`, {
                    className: `visually-hidden`,
                    children: r?.split(``).join(` `),
                  }),
                ],
              }),
            }),
            Number.parseInt(String(s ?? ``), 10) > 1 &&
              (0, N.jsxs)(b, {
                className: `mb-4`,
                children: [
                  (0, N.jsx)(O, {
                    legend: `Are you creating this request for the correct branch or location above?`,
                    name: `isCorrectBranchOrLocation`,
                    id: `q-isCorrectBranchOrLocation`,
                    containerClassName: `mb-1`,
                    inlineHelp: (0, N.jsxs)(N.Fragment, {
                      children: [
                        `Please ensure you are using the correct branch/location.`,
                        (0, N.jsx)(`br`, { 'aria-hidden': `true` }),
                        (0, N.jsx)(`span`, {
                          className: `visually-hidden`,
                          children: x(),
                        }),
                      ],
                    }),
                    options: [
                      {
                        label: `Yes, this is the correct branch/location`,
                        descriptor: ``,
                        value: `Yes`,
                        id: `isCorrectBranchOrLocation-Yes`,
                      },
                      {
                        label: `No, update this request to use a different branch/location.`,
                        descriptor: (0, N.jsx)(`span`, {
                          className: `body-mini-text`,
                          'aria-hidden': `true`,
                          children: x(),
                        }),
                        value: `No`,
                        id: `isCorrectBranchOrLocation-No`,
                      },
                    ],
                  }),
                  (0, N.jsx)(`div`, {
                    className: `mb-4 px-5`,
                    children: (0, N.jsx)(_, {
                      variant: `link`,
                      'data-testid': `open-manage-branch-division-button`,
                      role: `button`,
                      onClick: y,
                      className: `ms-2`,
                      disabled: v !== c.No,
                      children: `Change branch/location`,
                    }),
                  }),
                ],
              }),
            (0, N.jsxs)(b, {
              className: `mb-4`,
              children: [
                (0, N.jsx)(`h2`, {
                  className: ``,
                  children: `Contact information`,
                }),
                (0, N.jsx)(_e, {
                  legend: `Who is the main contact person for this request?`,
                  name: `isPrincipalContact`,
                  id: `q-isPrincipalContact`,
                  optionIdPrefix: `isPrincipalContact`,
                  currentContactDetails: (0, N.jsxs)(N.Fragment, {
                    children: [
                      u?.title,
                      ` `,
                      u?.firstName,
                      ` `,
                      u?.lastName,
                      (0, N.jsx)(`br`, {}),
                      u?.email,
                      (0, N.jsx)(`br`, {}),
                    ],
                  }),
                }),
                (0, N.jsx)(A, {
                  name: `principalContactHide`,
                  children: (0, N.jsx)(me, { name: `contact` }, `contact`),
                }),
              ],
            }),
          ],
        });
      }));
    try {
      ((P.displayName = `organisationAndContact`),
        (P.__docgenInfo = {
          description: `Renders the organisation and contact details step in a quote request.`,
          displayName: `organisationAndContact`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/routes/requestForQuote/organisationAndContact.tsx`,
          methods: [],
          props: {},
          tags: {},
        }));
    } catch {}
  }))();
}
var I, L, R;
function z() {
  return (z = e(() => {
    (a(),
      (I = m()),
      g(),
      s(),
      ce(),
      le(),
      S(),
      (L = (e, t) => {
        let n = [];
        if (t !== ``)
          for (let r of e)
            r.parentId === t &&
              n.push({ displayText: r.label ?? ``, value: r.id ?? `` });
        let [r, i] = C(n, `No instrument`, `displayText`);
        return { options: r, noInstrumentId: i };
      }),
      (R = () => {
        let { accounts: e, instance: a } = h(),
          { resetField: o, setValue: s } = t(),
          c = n({ name: `measurementCategory` }),
          l = (0, I.useRef)(!1),
          [u, d] = (0, I.useState)(),
          [f, p] = (0, I.useState)(),
          [m, g] = (0, I.useState)(``);
        (0, I.useEffect)(() => {
          u !== void 0 ||
            e.length === 0 ||
            l.current ||
            ((l.current = !0),
            (async () => {
              try {
                let t = new i(),
                  n = await a.acquireTokenSilent(se(e[0]));
                t.setAuthToken(n.accessToken);
                let [o, s] = await Promise.all([
                    t.getLookup(r.TCPortalMeasurementCategory),
                    t.getLookup(r.TCArtefactTypePortalCategory),
                  ]),
                  [c, l] = C(o, `No measurement`, `label`);
                (g(l), d(c), p(s));
              } catch (e) {
                (ue.error(`Failed to retrieve look ups`, e), (l.current = !1));
              }
            })());
        }, [e, a, u]);
        let _ = u !== void 0 && f !== void 0,
          v = (0, I.useMemo)(() => {
            if (f !== void 0 && _) return c === void 0 ? [] : L(f, c).options;
          }, [f, _, c]);
        return {
          artefactTypesSelected: v,
          getMeasurementCategories: () => {
            let e = [];
            for (let t of u ?? [])
              t.label !== void 0 &&
                t.id !== void 0 &&
                e.push({ displayText: t.label, value: t.id });
            return e;
          },
          isInstrumentOrArtefactTypeDisabled: _ && c !== void 0 && c === m,
          isLoading: u === void 0 || v === void 0,
          onMeasurementCategoryChange: (e) => {
            if (
              (o(`instrumentOrArtefactType`, { keepDirty: !0, keepError: !0 }),
              s(`instrumentOrArtefactType`, ``, { shouldDirty: !0 }),
              f !== void 0 && e === m)
            ) {
              let { noInstrumentId: t } = L(f, e);
              s(`instrumentOrArtefactType`, t, { shouldDirty: !0 });
            }
          },
        };
      }));
  }))();
}
var B, V, H;
function U() {
  return (U = e(() => {
    ((B = m()),
      (V = () => {
        let e = new Date();
        return new Date(e.getFullYear(), e.getMonth(), e.getDate());
      }),
      (H = () => {
        let [e, t] = (0, B.useState)(V);
        return (
          (0, B.useEffect)(() => {
            let e = new Date(),
              n = new Date(e);
            n.setHours(24, 0, 0, 0);
            let r = globalThis.setTimeout(() => {
              t(V());
            }, n.getTime() - e.getTime());
            return () => {
              globalThis.clearTimeout(r);
            };
          }, [e]),
          e
        );
      }));
  }))();
}
var W, G, K, q, J, Y, X, Z, Q, ye, be, xe;
function $() {
  return ($ = e(() => {
    (y(),
      oe(),
      k(),
      re(),
      D(),
      x(),
      ie(),
      ne(),
      de(),
      z(),
      U(),
      j(),
      (W = d()),
      (G = (0, W.jsx)(`div`, {
        children: (0, W.jsxs)(`ul`, {
          children: [
            (0, W.jsx)(`li`, {
              children: `regulation 13 and 34C certificates to provide evidence of legal traceability to national standards, including using it as evidence in court`,
            }),
            (0, W.jsx)(`li`, {
              children: `a regulation 13 certificate if you use measurement standard for calibrating instruments used for trade or legal purposes`,
            }),
            (0, W.jsx)(`li`, {
              children: `a regulation 34C certificate if you use the artefact or instrument to determine a measurement for a legal purpose.`,
            }),
          ],
        }),
      })),
      (K = () =>
        (0, W.jsx)(M, {
          children: (0, W.jsxs)(`div`, {
            children: [
              (0, W.jsx)(`p`, {
                className: `mb-0`,
                children: (0, W.jsx)(`strong`, {
                  children: `Important information`,
                }),
              }),
              (0, W.jsx)(`p`, {
                className: `mb-0`,
                children: `Please provide as much information as possible including the instrument/artefact's`,
              }),
              (0, W.jsx)(`p`, {
                className: `mb-0`,
                children: `Serial, Manufacturer and Model to increase accuracy and reduce delays in`,
              }),
              (0, W.jsx)(`p`, {
                className: `mb-0`,
                children: `processing your request.`,
              }),
            ],
          }),
        })),
      (q = [
        { label: `Yes`, value: `Yes`, id: `hasSerialNumber-Yes` },
        { label: `No`, value: `No`, id: `hasSerialNumber-No` },
      ]),
      (J = (0, W.jsxs)(W.Fragment, {
        children: [
          (0, W.jsx)(`span`, {
            children: `Describe the instrument or artefact, including its capacity, parameters, or measurement range.`,
          }),
          (0, W.jsxs)(`span`, {
            className: `d-block pt-2`,
            children: [
              `Examples:`,
              (0, W.jsx)(`br`, {}),
              `• 100 mL volumetric flask, Class A`,
              (0, W.jsx)(`br`, {}),
              `• Digital thermometer, -50 degree C to 150 degree C (instead of °C symbol)`,
              (0, W.jsx)(`br`, {}),
              `• 5 kg balance, readability 0.01 g`,
              (0, W.jsx)(`br`, {}),
            ],
          }),
          (0, W.jsxs)(`span`, {
            className: `d-block pt-2`,
            children: [
              `Important:`,
              (0, W.jsx)(`br`, {}),
              `• Where possible avoid using symbols (e.g., °, ;, \\, |) and write the word instead`,
              (0, W.jsx)(`br`, {}),
              `• Enter a maximum of 400 characters`,
            ],
          }),
        ],
      })),
      (Y = (0, W.jsxs)(W.Fragment, {
        children: [
          (0, W.jsx)(`span`, {
            children: `e.g. Temperature, pressure, mass and density etc`,
          }),
          (0, W.jsx)(`span`, {
            className: `d-block pt-1`,
            children: `If you cannot find a suitable Measurement category please select "No measurement category available"`,
          }),
        ],
      })),
      (X = (0, W.jsxs)(W.Fragment, {
        children: [
          (0, W.jsx)(`span`, {
            children: `eg. Digital Thermometer, load cell, microphone, etc`,
          }),
          (0, W.jsx)(`span`, {
            className: `d-block pt-1`,
            children: `If you cannot find a suitable Instrument/Artefact type please select "No instrument/artefact type available"`,
          }),
        ],
      })),
      (Z = () =>
        (0, W.jsxs)(W.Fragment, {
          children: [
            (0, W.jsx)(O, {
              legend: `Does this instrument/artefact have a serial number available?`,
              name: `hasSerialNumber`,
              id: `q-hasSerialNumber`,
              options: q,
            }),
            (0, W.jsx)(A, {
              name: `serialNumber`,
              children: (0, W.jsx)(w, {
                label: `Serial number`,
                name: `serialNumber`,
              }),
            }),
            (0, W.jsx)(w, {
              label: `Manufacturer`,
              name: `manufacturer`,
              inlineHelp: `If the Manufacturer is known please enter it below, if unknown please enter "n/a" for not applicable.`,
            }),
            (0, W.jsx)(w, {
              label: `Model`,
              name: `model`,
              inlineHelp: `If the Model is known please enter it below, if unknown please enter "n/a" for not applicable.`,
            }),
          ],
        })),
      (Q = () =>
        (0, W.jsxs)(W.Fragment, {
          children: [
            (0, W.jsx)(E, {
              label: `Description (optional)`,
              name: `description`,
              inlineHelp: J,
              rows: 2,
              maxCharacters: 400,
            }),
            (0, W.jsx)(ae, {
              label: `Number of items`,
              name: `numberOfItems`,
              containerClassName: `col-md-6`,
              allowNegative: !1,
              decimalScale: 0,
              inlineHelp: `If a set of items. e.g. set of weights`,
            }),
          ],
        })),
      (ye = ({
        measurementCategoryOptions: e,
        onMeasurementCategoryChange: t,
        artefactTypesSelected: n,
        isInstrumentOrArtefactTypeDisabled: r,
      }) =>
        (0, W.jsxs)(b, {
          className: `mb-4`,
          children: [
            (0, W.jsx)(`h2`, {
              className: ``,
              children: `Instrument/artefact details`,
            }),
            (0, W.jsx)(Z, {}),
            (0, W.jsx)(Q, {}),
            (0, W.jsx)(T, {
              name: `measurementCategory`,
              label: `Measurement category`,
              inlineHelp: Y,
              options: e,
              onChange: t,
              addBlank: !0,
            }),
            (0, W.jsx)(T, {
              name: `instrumentOrArtefactType`,
              label: `Instrument/artefact type`,
              inlineHelp: X,
              options: n,
              readOnly: r,
              addBlank: !0,
            }),
          ],
        })),
      (be = () => {
        let e = H();
        return (0, W.jsxs)(b, {
          className: `mb-4`,
          children: [
            (0, W.jsx)(`h2`, { className: ``, children: `Request details` }),
            (0, W.jsx)(w, {
              label: `Previous NMI Quote or Report number (optional)`,
              name: `previousQuoteOrReportNumber`,
              inlineHelp: `If available please provide any previous NMI Quote or Report Number e.g. Q230123, RN230123`,
            }),
            (0, W.jsx)(E, {
              label: `Testing/calibration requirements`,
              name: `testingAndCalibrationRequirements`,
              inlineHelp: (0, W.jsxs)(W.Fragment, {
                children: [
                  (0, W.jsx)(`span`, {
                    children: `Describe the testing, measurements, or calibration you need, including any specific methods, points, frequencies, temperatures, or ranges.`,
                  }),
                  (0, W.jsxs)(`span`, {
                    className: `d-block pt-2`,
                    children: [
                      `Examples:`,
                      (0, W.jsx)(`br`, {}),
                      `• Calibration from -80 degree C to 300 degree C (instead of °C symbol)`,
                      (0, W.jsx)(`br`, {}),
                      `• Calibration to OIML F1 class for 10mg, 2g, 50g, and 200g`,
                      (0, W.jsx)(`br`, {}),
                      `• Calibration up to 400 Litre per min using butane (instead of L/min)`,
                      (0, W.jsx)(`br`, {}),
                      `• Frequency output calibration against the National Frequency Standard`,
                      (0, W.jsx)(`br`, {}),
                    ],
                  }),
                  (0, W.jsxs)(`span`, {
                    className: `d-block pt-2`,
                    children: [
                      `Important:`,
                      (0, W.jsx)(`br`, {}),
                      `• Where possible avoid using symbols (e.g., °, ;, \\, |) and write the word instead`,
                      (0, W.jsx)(`br`, {}),
                      `• Enter a maximum of 2000 characters`,
                    ],
                  }),
                ],
              }),
              rows: 4,
              maxCharacters: 2e3,
            }),
            (0, W.jsx)(fe, {
              name: `preferredInstrumentOrArtefactAvailabilityDate`,
              calendarButtonTitle: `Prefered date for testing/calibration`,
              label: `Preferred Instrument/artefact availability date (optional)`,
              containerClassName: `col-md-12`,
              id: `q-preferredInstrumentOrArtefactAvailabilityDate`,
              minDate: e,
              inlineHelp: (0, W.jsxs)(W.Fragment, {
                children: [
                  (0, W.jsx)(`span`, {
                    children: `Please indicate a date that your instrument/artefact will be available for this request. An NMI Test Officer will schedule the calibration on or after this date, with the actual calibration date dependent on a variety of factors. If no date is provided your calibration may be scheduled at the next available opportunity.`,
                  }),
                  (0, W.jsx)(`span`, {
                    className: `d-block pt-2`,
                    children: `The quotation offer will indicate the date the Instrument/artefact is required at NMI and a target date for the Measurement Report.`,
                  }),
                ],
              }),
            }),
            (0, W.jsx)(O, {
              legend: `Measurement report/certificate required (additional fees may apply)`,
              name: `measurementReportAndCertificateRequired`,
              id: `q-measurementReportAndCertificateRequired`,
              inlineHelp: G,
              inlineHelpTitle: `What's this?`,
              options: [
                {
                  label: `Measurement report only`,
                  value: `MeasurementReportOnly`,
                  id: `measurementReportAndCertificateRequired-MeasurementReportOnly`,
                },
                {
                  label: `Regulation 13 only`,
                  value: `Regulation13Only`,
                  id: `measurementReportAndCertificateRequired-Regulation13Only`,
                },
                {
                  label: `Regulation 13 with measurement report`,
                  value: `Regulation13WithMeasurementReport`,
                  id: `measurementReportAndCertificateRequired-Regulation13WithMeasurementReport`,
                },
                {
                  label: `Regulation 34c only`,
                  value: `Regulation34cOnly`,
                  id: `measurementReportAndCertificateRequired-Regulation34cOnly`,
                },
                {
                  label: `Regulation 34c with measurement report`,
                  value: `Regulation34cWithMeasurementReport`,
                  id: `measurementReportAndCertificateRequired-Regulation34cWithMeasurementReport`,
                },
                {
                  label: `Not sure, please advise`,
                  value: `UnsurePleaseAdvise`,
                  id: `measurementReportAndCertificateRequired-UnsurePleaseAdvise`,
                },
              ],
            }),
          ],
        });
      }),
      (xe = () => {
        let {
          artefactTypesSelected: e,
          getMeasurementCategories: t,
          isInstrumentOrArtefactTypeDisabled: n,
          isLoading: r,
          onMeasurementCategoryChange: i,
        } = R();
        return r || e === void 0
          ? (0, W.jsx)(ee, {
              children: (0, W.jsx)(`p`, { children: `Loading...` }),
            })
          : (0, W.jsxs)(W.Fragment, {
              children: [
                (0, W.jsx)(K, {}),
                (0, W.jsx)(ye, {
                  measurementCategoryOptions: t(),
                  onMeasurementCategoryChange: i,
                  artefactTypesSelected: e,
                  isInstrumentOrArtefactTypeDisabled: n,
                }),
                (0, W.jsx)(be, {}),
              ],
            });
      }));
  }))();
}
export { F as i, $ as n, P as r, xe as t };
