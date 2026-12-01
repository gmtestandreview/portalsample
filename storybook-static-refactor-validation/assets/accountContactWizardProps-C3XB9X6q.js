'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import {
  c as t,
  g as n,
  i as r,
  m as i,
  n as a,
  o,
} from './react-runtime-CRRwjgl8.js';
import { n as s, t as c } from './types-ByCYDKcu.js';
import { i as l, n as u, r as d, t as f } from './WizardStep-CvPlvJta.js';
var p, m;
function h() {
  return (h = e(() => {
    (t(),
      l(),
      u(),
      (p = n()),
      (m = (e) => {
        let { wizard: t, step: n, children: s } = e,
          c = i(``).pathname,
          l = i(`..`).pathname,
          u = c.endsWith(n.location)
            ? c.slice(0, -n.location.length) || `/`
            : l,
          m = [(0, p.jsx)(f, { ...n, children: s }, n.location)],
          h = { ...t, ...n, allSteps: m, currentStepIndex: 0, url: u };
        return (0, p.jsxs)(o, {
          children: [
            (0, p.jsx)(r, {
              path: n.location,
              element: (0, p.jsx)(d, { ...h }),
            }),
            (0, p.jsx)(
              r,
              {
                path: `*`,
                element: (0, p.jsx)(a, {
                  to: `${u}${n.location}`,
                  replace: !0,
                }),
              },
              u,
            ),
          ],
        });
      }));
    try {
      ((m.displayName = `RhfSingleStepWizard`),
        (m.__docgenInfo = {
          description:
            'Mounts one wizard step on the React Hook Form shell, resolving the base url and\nredirecting unknown sub-paths exactly as the legacy `WizardForm` does for a\nsingle `WizardStep`.',
          displayName: `RhfSingleStepWizard`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/forms/WizardForm/RhfSingleStepWizard.tsx`,
          methods: [],
          props: {
            wizard: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/RhfSingleStepWizard.tsx`,
                  name: `RhfSingleStepWizardProps`,
                },
              ],
              description: ``,
              name: `wizard`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/RhfSingleStepWizard.tsx`,
                name: `RhfSingleStepWizardProps`,
              },
              required: !0,
              tags: {},
              type: { name: `SingleStepWizardOptions` },
            },
            step: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/RhfSingleStepWizard.tsx`,
                  name: `RhfSingleStepWizardProps`,
                },
              ],
              description: ``,
              name: `step`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/WizardForm/RhfSingleStepWizard.tsx`,
                name: `RhfSingleStepWizardProps`,
              },
              required: !0,
              tags: {},
              type: { name: `WizardStepProps<T>` },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
var g, _, v;
function y() {
  return (y = e(() => {
    (s(),
      (g = {
        cancelButtonTitle: `Cancel`,
        discardButtonTitle: `Cancel`,
        showCancelButton: !0,
        locationOnDiscard: `/`,
      }),
      (_ = {
        cancelButtonTitle: `Cancel`,
        discardButtonTitle: `Cancel`,
        showCancelButton: !0,
        locationOnDiscard: `/sign-out`,
      }),
      (v = (e, t) => (e === c.PreconditionFailed ? `/` : void 0)));
  }))();
}
export { m as a, v as i, _ as n, h as o, y as r, g as t };
