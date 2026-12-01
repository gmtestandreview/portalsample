'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { g as t } from './react-runtime-CRRwjgl8.js';
import { a as n, o as r } from './ui-CQTUr4_P.js';
var i, a;
function o() {
  return (o = e(() => {
    (r(),
      (i = t()),
      (a = ({ children: e, partial: t }) => {
        let r = () =>
          (0, i.jsxs)(i.Fragment, {
            children: [
              (0, i.jsx)(n, { animation: `border`, className: `spinner` }),
              e,
            ],
          });
        return t
          ? (0, i.jsx)(`div`, {
              className: `partial children mx-auto w-100 h-100 text-center`,
              role: `alert`,
              'aria-live': `polite`,
              children: r(),
            })
          : (0, i.jsx)(`div`, {
              className: `block-ui vh-100`,
              role: `alert`,
              'aria-live': `assertive`,
              children: (0, i.jsx)(`div`, {
                className: `children`,
                children: r(),
              }),
            });
      }));
    try {
      ((a.displayName = `BlockUISpinner`),
        (a.__docgenInfo = {
          description:
            'A spinner component that blocks the UI and displays a loading indicator.\nBlocks the entire viewport or a specific section of the UI based on the `partial` prop.',
          displayName: `BlockUISpinner`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/BlockUISpinner/index.tsx`,
          methods: [],
          props: {
            partial: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/BlockUISpinner/index.tsx`,
                  name: `BlockUISpinnerProps`,
                },
              ],
              description: ``,
              name: `partial`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/BlockUISpinner/index.tsx`,
                name: `BlockUISpinnerProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
          },
          tags: {
            param: `param0 - Component props
param0.children - The content to display alongside the spinner.
param0.partial - If true, blocks only a specific section of the UI; otherwise, blocks the entire viewport.
param0`,
            returns: `Rendered spinner element`,
          },
        }));
    } catch {}
  }))();
}
export { o as n, a as t };
