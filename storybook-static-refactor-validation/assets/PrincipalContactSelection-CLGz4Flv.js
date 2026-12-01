'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { g as t } from './react-runtime-CRRwjgl8.js';
import { n, t as r } from './RhfRadioButtonGroup-JPRFkrB6.js';
var i, a, o, s, c;
function l() {
  return (l = e(() => {
    (n(),
      (i = t()),
      (a = () =>
        (0, i.jsxs)(i.Fragment, {
          children: [
            `To update your contact details go to`,
            (0, i.jsx)(`br`, {}),
            `Dashboard >`,
            `  Settings menu `,
            (0, i.jsx)(`i`, { className: `icon-settings me-1` }),
            `>`,
            ` My contact details `,
          ],
        })),
      (o = () =>
        (0, i.jsx)(i.Fragment, {
          children: `Enter the contact details of another person. Please ensure this person has access to the NMI Services portal for the organisation to progress the request.`,
        })),
      (s = () =>
        (0, i.jsxs)(`div`, {
          className: `text-small`,
          children: [
            `For the following options:`,
            (0, i.jsxs)(`ul`, {
              children: [
                (0, i.jsxs)(`li`, {
                  children: [
                    `Use my contact details`,
                    (0, i.jsx)(`br`, {}),
                    (0, i.jsx)(a, {}),
                  ],
                }),
                (0, i.jsxs)(`li`, {
                  children: [
                    `A different contact person`,
                    (0, i.jsx)(`br`, {}),
                    (0, i.jsx)(o, {}),
                  ],
                }),
              ],
            }),
          ],
        })),
      (c = ({
        name: e,
        id: t,
        optionIdPrefix: n,
        legend: c,
        currentContactDetails: l,
        isSummary: u,
      }) =>
        (0, i.jsx)(r, {
          legend: c,
          name: e,
          id: t,
          inlineHelpTitle: `What's this?`,
          inlineHelp: (0, i.jsx)(s, {}),
          isSummary: u,
          options: [
            {
              label: `Use my contact details`,
              descriptor: (0, i.jsxs)(i.Fragment, {
                children: [
                  (0, i.jsx)(`span`, {
                    className: `body-mini-text`,
                    children: l,
                  }),
                  (0, i.jsx)(`span`, {
                    className: `body-mini-text`,
                    'aria-hidden': `true`,
                    children: (0, i.jsx)(a, {}),
                  }),
                ],
              }),
              value: `Yes`,
              id: `${n}-Yes`,
            },
            {
              label: `A different contact person`,
              descriptor: (0, i.jsx)(`span`, {
                className: `body-mini-text`,
                'aria-hidden': `true`,
                children: (0, i.jsx)(o, {}),
              }),
              value: `No`,
              id: `${n}-No`,
            },
          ],
        })));
    try {
      ((c.displayName = `PrincipalContactSelection`),
        (c.__docgenInfo = {
          description: `Renders the shared principal-contact choice and its explanatory help.`,
          displayName: `PrincipalContactSelection`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/routes/common/PrincipalContactSelection.tsx`,
          methods: [],
          props: {
            name: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/common/PrincipalContactSelection.tsx`,
                  name: `TypeLiteral`,
                },
              ],
              description: ``,
              name: `name`,
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            id: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/common/PrincipalContactSelection.tsx`,
                  name: `TypeLiteral`,
                },
              ],
              description: ``,
              name: `id`,
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            optionIdPrefix: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/common/PrincipalContactSelection.tsx`,
                  name: `TypeLiteral`,
                },
              ],
              description: ``,
              name: `optionIdPrefix`,
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            legend: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/common/PrincipalContactSelection.tsx`,
                  name: `TypeLiteral`,
                },
              ],
              description: ``,
              name: `legend`,
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            currentContactDetails: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/common/PrincipalContactSelection.tsx`,
                  name: `TypeLiteral`,
                },
              ],
              description: ``,
              name: `currentContactDetails`,
              required: !0,
              tags: {},
              type: { name: `ReactNode` },
            },
            isSummary: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/common/PrincipalContactSelection.tsx`,
                  name: `TypeLiteral`,
                },
              ],
              description: ``,
              name: `isSummary`,
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
export { c as n, l as r, s as t };
