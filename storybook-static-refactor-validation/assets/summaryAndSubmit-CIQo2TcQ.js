'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { T as t, b as n } from './iframe-CffCyD2k.js';
import { c as r, g as i, p as a, t as o } from './react-runtime-CRRwjgl8.js';
import { c as s, s as c } from './ui-CQTUr4_P.js';
import { n as l, r as u, t as d } from './Accordion-Dio9L3m1.js';
import { n as f, t as p } from './EditButton-CoLdxpBz.js';
import { n as m, t as h } from './InTextLink-BcuacGE8.js';
import { n as g, t as _ } from './useBodyClass-2A_FMJQt.js';
import { n as v, t as y } from './HeaderIntroText-DhTdJ8B-.js';
import { n as b, t as x } from './RhfCheckbox-CH98z0Bl.js';
import { n as S, r as C } from './hiddenRulesContext-DNZcKjdX.js';
import {
  i as w,
  n as T,
  r as E,
  t as D,
} from './OrganisationSummary-BOO48Hoa.js';
import { n as O, t as k } from './rhfSupportingDocuments-CIwErLQu.js';
var A, j;
function M() {
  return (M = e(() => {
    (s(),
      r(),
      n(),
      u(),
      f(),
      v(),
      T(),
      w(),
      O(),
      _(),
      b(),
      S(),
      m(),
      (A = i()),
      (j = (e) => {
        let { id: n } = a(),
          { isSubmitted: r } = e,
          i = t(),
          s = C();
        return (
          g(`summary`),
          (0, A.jsxs)(A.Fragment, {
            children: [
              (0, A.jsxs)(c, {
                className: `mb-4`,
                children: [
                  !r &&
                    (0, A.jsxs)(y, {
                      children: [
                        `Before you submit your request, please review the information you have provided. `,
                        (0, A.jsx)(`span`, {
                          className: `text-nowrap`,
                          children: `To make any changes,`,
                        }),
                        ` click on the Edit button.`,
                      ],
                    }),
                  (0, A.jsx)(d, {
                    id: `organisationAndContact`,
                    children: (0, A.jsxs)(l, {
                      name: `Organisation details`,
                      eventKey: `0`,
                      className: `mb-4 py-2`,
                      children: [
                        (0, A.jsx)(D, { values: i, hidden: s }),
                        r
                          ? null
                          : (0, A.jsx)(p, {
                              link: `/ta/${n ?? ``}/organisation-details`,
                            }),
                      ],
                    }),
                  }),
                  (0, A.jsx)(d, {
                    id: `applicationAndInstrument`,
                    children: (0, A.jsxs)(l, {
                      name: `Application details`,
                      eventKey: `2`,
                      className: `mb-4 py-2`,
                      children: [
                        (0, A.jsx)(E, { values: i, hidden: s }),
                        r
                          ? null
                          : (0, A.jsx)(p, {
                              link: `/ta/${n ?? ``}/application-details`,
                            }),
                      ],
                    }),
                  }),
                  (0, A.jsx)(d, {
                    id: `supportingDocuments`,
                    children: (0, A.jsxs)(l, {
                      name: `Supporting documents`,
                      eventKey: `1`,
                      className: `mb-4 py-2`,
                      children: [
                        (0, A.jsx)(k, {
                          isSummary: !0,
                          name: `supportingDocuments.form.documents`,
                          onUploadAttachment: () => Promise.resolve([]),
                          attachment: {
                            onUploadFiles: () => Promise.resolve([]),
                          },
                        }),
                        r
                          ? null
                          : (0, A.jsx)(p, {
                              link: `/ta/${n ?? ``}/supporting-documents`,
                            }),
                      ],
                    }),
                  }),
                  (0, A.jsx)(d, {
                    id: `applicationTermsAndConditions`,
                    children: (0, A.jsx)(l, {
                      name: `Terms and conditions`,
                      eventKey: `0`,
                      className: `mb-4 py-2`,
                      children: (0, A.jsxs)(c, {
                        className: `mb-4`,
                        children: [
                          (0, A.jsx)(`p`, {
                            children: (0, A.jsx)(`strong`, {
                              children: `You must read and accept the NMI P 106 and the terms and conditions before submitting your application.`,
                            }),
                          }),
                          (0, A.jsx)(x, {
                            label: `I have read NMI P 106 (approval and certification procedures)`,
                            name: `acceptNMIP106`,
                            isSummary: !1,
                            containerClassName: `mb-0 pe-1 -w-auto`,
                          }),
                          (0, A.jsx)(h, {
                            href: `https://www.industry.gov.au/sites/default/files/2026-03/nmi-p-106.pdf`,
                            target: `_blank`,
                            className: `d-inline-block ms-5 mb-3 px-1 w-auto`,
                            children: `NMI P 106 Procedures for approval and certification of patterns of measuring instruments (PDF)`,
                          }),
                          (0, A.jsx)(x, {
                            label: `I have read and accept the terms and conditions associated with this application `,
                            name: `acceptTermsAndConditions`,
                            isSummary: !1,
                            containerClassName: `mb-0 pe-1 -w-auto`,
                          }),
                          (0, A.jsx)(h, {
                            href: `https://www.industry.gov.au/national-measurement-institute/pattern-approval/application-pattern-approval/pattern-approval-terms-and-conditions`,
                            target: `_blank`,
                            className: `d-inline-block ms-5 mb-3 px-1 w-auto`,
                            children: `Pattern approval terms and conditions`,
                          }),
                          (0, A.jsx)(x, {
                            label: `I declare that the measuring Instrument has been designed and contracted to the relevant Australian safety standards and, where appropriate, that the measuring Instrument complies with the relevant safety test scheme`,
                            name: `acceptDeclaration`,
                            isSummary: !1,
                            containerClassName: `mb-0 pe-1 -w-auto`,
                          }),
                        ],
                      }),
                    }),
                  }),
                ],
              }),
              r &&
                (0, A.jsx)(c, {
                  className: `mb-4`,
                  children: (0, A.jsx)(`div`, {
                    className: `d-grid d-md-block`,
                    children: (0, A.jsxs)(o, {
                      'data-testid': `back-button`,
                      to: `/dashboard`,
                      replace: !0,
                      className: `btn btn-tertiary`,
                      children: [
                        (0, A.jsx)(`i`, {
                          className: `icon-back me-1`,
                          'aria-hidden': `true`,
                        }),
                        ` Back to dashboard`,
                      ],
                    }),
                  }),
                }),
            ],
          })
        );
      }));
    try {
      ((j.displayName = `summaryAndSubmit`),
        (j.__docgenInfo = {
          description: `Summarizes a type approval application and provides submission controls.`,
          displayName: `summaryAndSubmit`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/routes/ta/summaryAndSubmit.tsx`,
          methods: [],
          props: {
            isSubmitted: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/ta/types.ts`,
                  name: `TASummaryProps`,
                },
              ],
              description: ``,
              name: `isSubmitted`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/ta/types.ts`,
                name: `TASummaryProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            name: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/ta/types.ts`,
                  name: `TASummaryProps`,
                },
              ],
              description: ``,
              name: `name`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/ta/types.ts`,
                name: `TASummaryProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            id: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/ta/types.ts`,
                  name: `TASummaryProps`,
                },
              ],
              description: ``,
              name: `id`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/ta/types.ts`,
                name: `TASummaryProps`,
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
export { M as n, j as t };
