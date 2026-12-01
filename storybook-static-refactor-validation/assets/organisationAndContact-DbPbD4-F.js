'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { T as t, b as n } from './iframe-CffCyD2k.js';
import { g as r } from './react-runtime-CRRwjgl8.js';
import { c as i, s as a } from './ui-CQTUr4_P.js';
import { n as o, t as s } from './RhfTextInput-CV6JRHVx.js';
import { n as c, t as l } from './RhfNumberInput-BoTBXjI3.js';
import { n as u, t as d } from './RhfRadioButtonGroup-JPRFkrB6.js';
import { n as f, t as p } from './RhfAddressLookup-DUZmLLqC.js';
import { n as m, t as h } from './RhfHidableField-DtuH_I3n.js';
import { n as g, t as _ } from './RhfContactDetails-D6VyCKMH.js';
import {
  n as v,
  r as y,
  t as b,
} from './PrincipalContactSelection-CLGz4Flv.js';
var x, S;
function C() {
  return (C = e(() => {
    (i(),
      f(),
      o(),
      c(),
      (x = r()),
      (S = ({ name: e = ``, isSummary: t }) => {
        function n(t) {
          return e ? `${e}.${t}` : t;
        }
        return (0, x.jsxs)(a, {
          className: `mb-4`,
          children: [
            (0, x.jsx)(
              s,
              {
                name: n(`manufacturerName`),
                label: `Manufacturer name`,
                isSummary: t,
              },
              `manufacturerName`,
            ),
            (0, x.jsx)(
              l,
              {
                label: `Company Identifier`,
                name: n(`abn`),
                format: `## ### ### ###`,
                inlineHelp: `For Australian manufacturers, enter ABN (Australian Business Number)`,
                isSummary: t,
              },
              n(`abn`),
            ),
            (0, x.jsx)(`h3`, {
              className: `mb-2`,
              children: `Business street address`,
            }),
            (0, x.jsx)(
              p,
              {
                name: n(`streetAddress`),
                label: `Address`,
                maxResults: 10,
                placeholder: `Enter the main business address`,
                isSummary: t,
              },
              `streetAddress`,
            ),
          ],
        });
      }));
  }))();
}
var w, T, E;
function D() {
  return (D = e(() => {
    (i(),
      n(),
      g(),
      m(),
      u(),
      C(),
      o(),
      f(),
      y(),
      (w = r()),
      (T = ({ fieldName: e }) => {
        let n = t({ name: e });
        return (0, w.jsx)(w.Fragment, {
          children: typeof n == `string` ? n : ``,
        });
      }),
      (E = (e) => {
        let { isSummary: t, name: n } = e;
        function r(e) {
          return n ? `${n}.${e}` : e;
        }
        return (0, w.jsxs)(w.Fragment, {
          children: [
            (0, w.jsx)(a, {
              className: t ? `` : `mb-4`,
              children: (0, w.jsx)(d, {
                legend: `Organisation type`,
                name: r(`isManufacturer`),
                id: `q-isManufacturer`,
                containerClassName: `mb-1`,
                isSummary: t,
                options: [
                  {
                    label: `Manufacturer`,
                    descriptor: `I am submitting this application on behalf of my own organisation`,
                    value: `Yes`,
                    id: `isManufacturer-Yes`,
                  },
                  {
                    label: `Authorised Agent`,
                    descriptor: `I am acting on behalf of another manufacturer as their authorised agent`,
                    value: `No`,
                    id: `isManufacturer-No`,
                  },
                ],
              }),
            }),
            (0, w.jsxs)(a, {
              children: [
                (0, w.jsxs)(h, {
                  name: r(`isCurrentOrganisationHide`),
                  children: [
                    (0, w.jsx)(s, {
                      label: `Organisation name`,
                      isSummary: t,
                      name: r(`name`),
                    }),
                    (0, w.jsx)(
                      p,
                      {
                        isSummary: t,
                        name: r(`streetAddress`),
                        label: `Business address`,
                        maxResults: 10,
                        placeholder: `Start typing and then select your address from the drop-down list`,
                      },
                      `returnAddress`,
                    ),
                  ],
                }),
                (0, w.jsx)(h, {
                  name: r(`isManufacturerHide`),
                  children: (0, w.jsx)(
                    S,
                    { name: r(`authorisedAgent`), isSummary: t },
                    `authorisedAgent`,
                  ),
                }),
              ],
            }),
            (0, w.jsxs)(a, {
              className: `mb-4`,
              children: [
                (0, w.jsxs)(`h2`, {
                  className: t ? `h3 my-3` : ``,
                  children: [`Contact`, t ? `` : ` information`],
                }),
                (0, w.jsx)(v, {
                  legend: `Who is the main contact person for this application?`,
                  name: r(`isPrincipalContact`),
                  id: `q-isPrincipalContact`,
                  optionIdPrefix: `isPrincipalContact`,
                  isSummary: t ?? !1,
                  currentContactDetails: (0, w.jsxs)(w.Fragment, {
                    children: [
                      (0, w.jsx)(T, { fieldName: r(`currentContact.title`) }),
                      ` `,
                      (0, w.jsx)(T, {
                        fieldName: r(`currentContact.firstName`),
                      }),
                      ` `,
                      (0, w.jsx)(T, {
                        fieldName: r(`currentContact.lastName`),
                      }),
                      (0, w.jsx)(`br`, {}),
                      (0, w.jsx)(T, { fieldName: r(`currentContact.email`) }),
                      (0, w.jsx)(`br`, {}),
                    ],
                  }),
                }),
                (0, w.jsx)(h, {
                  name: r(`principalContactHide`),
                  children: (0, w.jsx)(
                    _,
                    { name: r(`contact`), isSummary: t },
                    `contact`,
                  ),
                }),
              ],
            }),
            (0, w.jsxs)(a, {
              children: [
                (0, w.jsx)(d, {
                  legend: `Invoice/Account contact person`,
                  name: r(`isPrincipalInvoiceContact`),
                  id: `q-isPrincipalInvoiceContact`,
                  inlineHelpTitle: `What's this?`,
                  inlineHelp: (0, w.jsx)(b, {}),
                  isSummary: t,
                  options: [
                    {
                      label: `Same as main/primary contact`,
                      descriptor: ``,
                      value: `Yes`,
                      id: `isPrincipalInvoiceContact-Yes`,
                    },
                    {
                      label: `A different contact person`,
                      descriptor: (0, w.jsx)(`span`, {
                        className: `body-mini-text`,
                        'aria-hidden': `true`,
                        children: (0, w.jsx)(w.Fragment, {
                          children: `Enter the contact details of another person.`,
                        }),
                      }),
                      value: `No`,
                      id: `isPrincipalInvoiceContact-No`,
                    },
                  ],
                }),
                (0, w.jsx)(h, {
                  name: r(`principalInvoiceContactHide`),
                  children: (0, w.jsx)(
                    _,
                    { name: r(`invoiceContact`), isSummary: t },
                    `invoiceContact`,
                  ),
                }),
              ],
            }),
          ],
        });
      }));
    try {
      ((E.displayName = `organisationAndContact`),
        (E.__docgenInfo = {
          description: `Renders the organisation and contact details section of a type approval form.`,
          displayName: `organisationAndContact`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/routes/ta/organisationAndContact.tsx`,
          methods: [],
          props: {
            isSummary: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/ta/types.ts`,
                  name: `TAOrganisationAndContactProps`,
                },
              ],
              description: ``,
              name: `isSummary`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/ta/types.ts`,
                name: `TAOrganisationAndContactProps`,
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
                  name: `TAOrganisationAndContactProps`,
                },
              ],
              description: ``,
              name: `name`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/ta/types.ts`,
                name: `TAOrganisationAndContactProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
export { D as n, E as t };
