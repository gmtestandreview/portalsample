'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { g as t } from './react-runtime-CRRwjgl8.js';
import { n, t as r } from './orIfEmpty-h7FM9MxE.js';
import { n as i, t as a } from './PrimaryButton-CmBKod6n.js';
var o, s;
function c() {
  return (c = e(() => {
    (r(),
      i(),
      (o = t()),
      (s = ({
        children: e,
        onClick: t,
        testId: r,
        label: i,
        className: s,
        mode: c,
      }) =>
        e === void 0 || typeof e == `string` || typeof e != `function`
          ? (0, o.jsx)(a, {
              'data-testid': r,
              onClick: t,
              className: s,
              ...(c === void 0 ? {} : { mode: c }),
              children: n(e, i),
            })
          : (0, o.jsx)(o.Fragment, { children: e(t) })));
    try {
      ((s.displayName = `IntentButton`),
        (s.__docgenInfo = {
          description: `Presentation shared by the save and submit controls of every form shell:
a default primary button, or the caller's render prop given the click handler.`,
          displayName: `IntentButton`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/forms/IntentButton/index.tsx`,
          methods: [],
          props: {
            onClick: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/IntentButton/index.tsx`,
                  name: `IntentButtonProps`,
                },
              ],
              description: ``,
              name: `onClick`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/IntentButton/index.tsx`,
                name: `IntentButtonProps`,
              },
              required: !0,
              tags: {},
              type: { name: `MouseEventHandler<HTMLButtonElement>` },
            },
            testId: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/IntentButton/index.tsx`,
                  name: `IntentButtonProps`,
                },
              ],
              description: ``,
              name: `testId`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/IntentButton/index.tsx`,
                name: `IntentButtonProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            label: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/IntentButton/index.tsx`,
                  name: `IntentButtonProps`,
                },
              ],
              description: ``,
              name: `label`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/IntentButton/index.tsx`,
                name: `IntentButtonProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            className: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/IntentButton/index.tsx`,
                  name: `IntentButtonProps`,
                },
              ],
              description: ``,
              name: `className`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/IntentButton/index.tsx`,
                name: `IntentButtonProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            mode: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/IntentButton/index.tsx`,
                  name: `IntentButtonProps`,
                },
              ],
              description: ``,
              name: `mode`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/IntentButton/index.tsx`,
                name: `IntentButtonProps`,
              },
              required: !1,
              tags: {},
              type: {
                name: `enum`,
                raw: `"dark" | "light" | undefined`,
                value: [
                  { value: `undefined` },
                  { value: `"dark"` },
                  { value: `"light"` },
                ],
              },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
export { c as n, s as t };
