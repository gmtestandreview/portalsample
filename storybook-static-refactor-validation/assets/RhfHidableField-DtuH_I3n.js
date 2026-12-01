'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { T as t, b as n } from './iframe-CffCyD2k.js';
import { g as r } from './react-runtime-CRRwjgl8.js';
import { n as i, r as a } from './hiddenRulesContext-DNZcKjdX.js';
import { n as o } from './RhfHiddenRulesProvider-fV-iHyLX.js';
import { n as s, r as c } from './utils-D9AvB0Qb.js';
var l, u;
function d() {
  return (d = e(() => {
    (n(),
      s(),
      i(),
      (l = r()),
      o(),
      (u = (e) => {
        let { name: n, children: r } = e,
          i = a(),
          o = t();
        return c(n, i, o) ? null : (0, l.jsx)(l.Fragment, { children: r });
      }));
    try {
      ((u.displayName = `RhfHidableField`),
        (u.__docgenInfo = {
          description:
            'React Hook Form counterpart of `HidableField`. It reads the form values\nthrough `useWatch`, so it must render inside a `FormProvider`, and takes the\nhide rules from `RhfHiddenRulesProvider`.',
          displayName: `RhfHidableField`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/forms/RhfHidableField/index.tsx`,
          methods: [],
          props: {
            name: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/RhfHidableField/types.ts`,
                  name: `HidableFieldProps`,
                },
              ],
              description: ``,
              name: `name`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/RhfHidableField/types.ts`,
                name: `HidableFieldProps`,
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
export { d as n, u as t };
