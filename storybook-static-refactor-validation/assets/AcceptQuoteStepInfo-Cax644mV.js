'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { g as t } from './react-runtime-CRRwjgl8.js';
import { I as n, L as r } from './ui-CQTUr4_P.js';
import { n as i, t as a } from './BlockUISpinner-CYOs6fVk.js';
var o, s;
function c() {
  return (c = e(() => {
    (r(),
      i(),
      (o = t()),
      (s = ({ children: e, isLoading: t, showInfo: r }) =>
        (0, o.jsxs)(o.Fragment, {
          children: [
            t &&
              (0, o.jsx)(a, {
                children: (0, o.jsx)(`p`, { children: `Loading...` }),
              }),
            r &&
              (0, o.jsxs)(n, {
                variant: `info`,
                'data-testid': `info-summary`,
                role: `status`,
                'aria-live': `polite`,
                className: `d-flex mb-4`,
                children: [
                  (0, o.jsx)(`div`, {
                    className: `d-flex justify-content-center justify-content-md-start mb-3 mb-md-0`,
                    children: (0, o.jsx)(`div`, {
                      className: `bgCircle mb-3 me-3`,
                      children: (0, o.jsx)(`i`, {
                        className: `icon-info`,
                        'aria-hidden': `true`,
                      }),
                    }),
                  }),
                  (0, o.jsx)(`div`, { children: e }),
                ],
              }),
          ],
        })));
    try {
      ((s.displayName = `AcceptQuoteStepInfo`),
        (s.__docgenInfo = {
          description: ``,
          displayName: `AcceptQuoteStepInfo`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/routes/acceptQuote/AcceptQuoteStepInfo.tsx`,
          methods: [],
          props: {
            isLoading: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/AcceptQuoteStepInfo.tsx`,
                  name: `TypeLiteral`,
                },
              ],
              description: ``,
              name: `isLoading`,
              required: !0,
              tags: {},
              type: { name: `boolean` },
            },
            showInfo: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/acceptQuote/AcceptQuoteStepInfo.tsx`,
                  name: `TypeLiteral`,
                },
              ],
              description: ``,
              name: `showInfo`,
              required: !0,
              tags: {},
              type: { name: `boolean` },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
export { c as n, s as t };
