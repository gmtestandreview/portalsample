'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { g as t } from './react-runtime-CRRwjgl8.js';
import { c as n, s as r } from './ui-CQTUr4_P.js';
import { n as i, t as a } from './RhfTextInput-CV6JRHVx.js';
import { n as o, t as s } from './RhfCheckbox-CH98z0Bl.js';
import { n as c, t as l } from './RhfNumberInput-BoTBXjI3.js';
import { n as u, t as d } from './RhfAddressLookup-DUZmLLqC.js';
import { n as f, t as p } from './RhfOrganisationNameLookup-CCNLK7oG.js';
import { n as m, t as h } from './RhfHidableField-DtuH_I3n.js';
var g, _;
function v() {
  return (v = e(() => {
    (n(),
      i(),
      o(),
      u(),
      m(),
      c(),
      f(),
      (g = t()),
      (_ = ({ streetAddressPlaceholder: e, postalAddressPlaceholder: t }) =>
        (0, g.jsxs)(g.Fragment, {
          children: [
            (0, g.jsxs)(r, {
              className: `mb-4`,
              children: [
                (0, g.jsx)(`h2`, { children: `Organisation details` }),
                (0, g.jsx)(a, {
                  label: `Entity name`,
                  name: `name`,
                  readonly: !0,
                  inlineHelp: (0, g.jsx)(g.Fragment, {
                    children: `Entity name is the name registered for your organisation and may be used for official documents or legal papers. This name may be different to your business name.`,
                  }),
                }),
                (0, g.jsx)(l, {
                  label: `ABN`,
                  name: `abn`,
                  format: `## ### ### ###`,
                  readonly: !0,
                }),
                (0, g.jsx)(p, {
                  name: `businessOrTradingName`,
                  label: `Business or Trading name (optional)`,
                  placeholder: `Enter the business or trading name`,
                  inlineHelpTitle: `What's this?`,
                  inlineHelp: (0, g.jsxs)(g.Fragment, {
                    children: [
                      `This name can be used to help us identify your organisation when your entity name is not typically used when referring to your organisation.`,
                      (0, g.jsx)(`br`, {}),
                      (0, g.jsx)(`br`, {}),
                      `Start typing to enter your Business or Trading name, or select from the drop-down list`,
                    ],
                  }),
                  optionsFieldName: `tradingName`,
                }),
                (0, g.jsxs)(`div`, {
                  className: `mb-4`,
                  children: [
                    (0, g.jsx)(p, {
                      name: `branchOrLocationName`,
                      label: `Branch or Location name (optional)`,
                      placeholder: `Enter the branch or location name`,
                      inlineHelpTitle: `What's this?`,
                      inlineHelp: (0, g.jsxs)(g.Fragment, {
                        children: [
                          `Branches/locations can be created and may be used to identify and manage physical office branches or business locations within your organisation.`,
                          (0, g.jsx)(`br`, {}),
                          `E.g. "Engineering Department, ACME Ltd" or "Cyberdyne Robotics, Port Melbourne Office"`,
                          (0, g.jsx)(`br`, {}),
                          (0, g.jsx)(`br`, {}),
                          `Start typing to enter your Branch or Location name, or select from the drop-down list`,
                        ],
                      }),
                      optionsFieldName: `branchName`,
                    }),
                    (0, g.jsx)(h, {
                      name: `isDefaultOrganisation`,
                      children: (0, g.jsx)(s, {
                        label: `Set this Entity, Business, Branch and/or location name as my default`,
                        name: `isDefaultOrganisation`,
                        containerClassName: `mb-0`,
                      }),
                    }),
                  ],
                }),
              ],
            }),
            (0, g.jsxs)(r, {
              className: `mb-4`,
              children: [
                (0, g.jsx)(`h3`, {
                  className: `mb-2`,
                  children: `Business web address`,
                }),
                (0, g.jsx)(a, {
                  label: `Business website address (optional)`,
                  name: `businessWebsiteAddress`,
                }),
              ],
            }),
            (0, g.jsxs)(r, {
              className: `mb-4`,
              children: [
                (0, g.jsx)(`h3`, {
                  className: `mb-2`,
                  children: `Business street address`,
                }),
                (0, g.jsx)(
                  d,
                  {
                    name: `streetAddress`,
                    label: `Address`,
                    maxResults: 10,
                    placeholder: e,
                  },
                  `streetAddress`,
                ),
                (0, g.jsx)(`h3`, {
                  className: `mb-2`,
                  children: `Business postal address`,
                }),
                (0, g.jsx)(s, {
                  label: `Same as street address`,
                  name: `postalAddressSameAsStreetAddress`,
                }),
                (0, g.jsx)(h, {
                  name: `postalAddress`,
                  children: (0, g.jsx)(
                    d,
                    {
                      name: `postalAddress`,
                      label: `Postal address`,
                      maxResults: 10,
                      placeholder: t,
                    },
                    `postalAddress`,
                  ),
                }),
              ],
            }),
          ],
        })));
    try {
      ((_.displayName = `OrganisationDetailsFields`),
        (_.__docgenInfo = {
          description: ``,
          displayName: `OrganisationDetailsFields`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/routes/account/OrganisationDetailsFields.tsx`,
          methods: [],
          props: {
            streetAddressPlaceholder: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/account/OrganisationDetailsFields.tsx`,
                  name: `OrganisationDetailsFieldsProps`,
                },
              ],
              description: ``,
              name: `streetAddressPlaceholder`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/account/OrganisationDetailsFields.tsx`,
                name: `OrganisationDetailsFieldsProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            postalAddressPlaceholder: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/account/OrganisationDetailsFields.tsx`,
                  name: `OrganisationDetailsFieldsProps`,
                },
              ],
              description: ``,
              name: `postalAddressPlaceholder`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/account/OrganisationDetailsFields.tsx`,
                name: `OrganisationDetailsFieldsProps`,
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
export { v as n, _ as t };
