'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { g as t } from './react-runtime-CRRwjgl8.js';
import { I as n, L as r } from './ui-CQTUr4_P.js';
var i, a;
function o() {
  return (o = e(() => {
    (r(),
      (i = t()),
      (a = ({ variant: e }) =>
        (0, i.jsxs)(n, {
          variant: e,
          role: `status`,
          'aria-live': `off`,
          className: `d-flex mb-4`,
          children: [
            (0, i.jsx)(`div`, {
              className: `d-flex justify-content-center justify-content-md-start mb-3 mb-md-0`,
              children: (0, i.jsx)(`div`, {
                className: `-bgCircle mb-3 me-3`,
                children: (0, i.jsx)(`i`, {
                  className: `icon-warning text-primary`,
                  'aria-hidden': `true`,
                }),
              }),
            }),
            (0, i.jsxs)(`div`, {
              children: [
                (0, i.jsx)(`p`, {
                  className: `mb-0 visually-hidden`,
                  children: (0, i.jsx)(`strong`, {
                    children: `Important information`,
                  }),
                }),
                (0, i.jsxs)(`p`, {
                  className: `mb-0`,
                  children: [
                    `This quotation does not require the delivery or return of the instrument/artefact to the NMI.`,
                    (0, i.jsx)(`br`, {}),
                    `Contact your NMI test officer for further details.`,
                  ],
                }),
              ],
            }),
          ],
        })));
    try {
      ((a.displayName = `NoDeliveryInfoPanel`),
        (a.__docgenInfo = {
          description: ``,
          displayName: `NoDeliveryInfoPanel`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/routes/common/NoDeliveryInfoPanel.tsx`,
          methods: [],
          props: {
            variant: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/common/NoDeliveryInfoPanel.tsx`,
                  name: `TypeLiteral`,
                },
              ],
              description: ``,
              name: `variant`,
              required: !0,
              tags: {},
              type: {
                name: `enum`,
                raw: `"basic" | "info"`,
                value: [{ value: `"basic"` }, { value: `"info"` }],
              },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
export { o as n, a as t };
