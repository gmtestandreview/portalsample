'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { g as t } from './react-runtime-CRRwjgl8.js';
import { n, t as r } from './hiddenRulesContext-DNZcKjdX.js';
var i, a;
function o() {
  return (o = e(() => {
    (n(),
      (i = t()),
      (a = ({ rules: e, children: t }) =>
        (0, i.jsx)(r, { value: e, children: t })));
    try {
      ((a.displayName = `RhfHiddenRulesProvider`),
        (a.__docgenInfo = {
          description:
            'React Hook Form has no form `status`, so this carries the hide rules that\nthe previous shell kept in `status.hidden`. Wrap a form in it and `RhfHidableField`\nreads the rules from here. Hoist an inline `rules` literal or wrap it in\n`useMemo`; the provider deliberately does not memoise it.',
          displayName: `RhfHiddenRulesProvider`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/forms/RhfHidableField/RhfHiddenRulesProvider.tsx`,
          methods: [],
          props: {
            rules: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/RhfHidableField/RhfHiddenRulesProvider.tsx`,
                  name: `RhfHiddenRulesProviderProps`,
                },
              ],
              description: ``,
              name: `rules`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/RhfHidableField/RhfHiddenRulesProvider.tsx`,
                name: `RhfHiddenRulesProviderProps`,
              },
              required: !0,
              tags: {},
              type: { name: `Hideable` },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
export { o as n, a as t };
