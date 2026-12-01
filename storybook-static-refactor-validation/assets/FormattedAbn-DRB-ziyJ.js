'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { g as t } from './react-runtime-CRRwjgl8.js';
import { n, r } from './react-number-format.es-DhcBAKbO.js';
var i, a;
function o() {
  return (o = e(() => {
    (r(),
      (i = t()),
      (a = ({ value: e }) =>
        (0, i.jsxs)(`span`, {
          id: `orgABN`,
          className: `d-inline-block me-3 fs-5 fw-normal`,
          children: [
            `ABN: `,
            (0, i.jsx)(n, {
              value: e ?? null,
              displayType: `text`,
              format: `## ### ### ###`,
              'aria-hidden': `true`,
              role: `presentation`,
              valueIsNumericString: !1,
            }),
          ],
        })));
    try {
      ((a.displayName = `FormattedAbn`),
        (a.__docgenInfo = {
          description: `Displays an ABN consistently in organisation headings and summaries.`,
          displayName: `FormattedAbn`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/routes/common/FormattedAbn.tsx`,
          methods: [],
          props: {
            value: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/common/FormattedAbn.tsx`,
                  name: `TypeLiteral`,
                },
              ],
              description: ``,
              name: `value`,
              required: !0,
              tags: {},
              type: { name: `string | undefined` },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
export { o as n, a as t };
