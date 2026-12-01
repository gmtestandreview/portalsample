'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { c as t, l as n } from './iframe-CffCyD2k.js';
import { g as r } from './react-runtime-CRRwjgl8.js';
import { b as i, y as a } from './ui-CQTUr4_P.js';
import { n as o, t as s } from './Details-GYT5wuro.js';
var c, l;
function u() {
  return (u = e(() => {
    (i(),
      o(),
      t(),
      (c = r()),
      (l = ({
        controlId: e,
        containerClassName: t,
        label: r,
        showEmptyLabel: i = !1,
        inlineHelp: o,
        inlineHelpTitle: l,
        helpId: u,
        validationMessageId: d,
        errorMessage: f,
        errorMessageSuffix: p,
        children: m,
      }) =>
        (0, c.jsxs)(a.Group, {
          className: `form-field-container ${t}`,
          controlId: e,
          children: [
            i || r ? (0, c.jsx)(a.Label, { children: r }) : null,
            o
              ? l
                ? (0, c.jsx)(s, { ...n({ id: u }), title: l, inlineHelp: o })
                : (0, c.jsx)(a.Text, {
                    as: `p`,
                    id: u,
                    className: `contextual-help`,
                    children: o,
                  })
              : null,
            m,
            f
              ? (0, c.jsxs)(a.Control.Feedback, {
                  type: `invalid`,
                  id: d,
                  className: `form-validation-message`,
                  children: [f, p],
                })
              : null,
          ],
        })));
    try {
      ((l.displayName = `renderRhfFieldLayout`),
        (l.__docgenInfo = {
          description: ``,
          displayName: `renderRhfFieldLayout`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/Inputs/renderRhfFieldLayout.tsx`,
          methods: [],
          props: {
            controlId: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/renderRhfFieldLayout.tsx`,
                  name: `RhfFieldLayoutProps`,
                },
              ],
              description: ``,
              name: `controlId`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/renderRhfFieldLayout.tsx`,
                name: `RhfFieldLayoutProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            containerClassName: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/renderRhfFieldLayout.tsx`,
                  name: `RhfFieldLayoutProps`,
                },
              ],
              description: ``,
              name: `containerClassName`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/renderRhfFieldLayout.tsx`,
                name: `RhfFieldLayoutProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            label: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/renderRhfFieldLayout.tsx`,
                  name: `RhfFieldLayoutProps`,
                },
              ],
              description: ``,
              name: `label`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/renderRhfFieldLayout.tsx`,
                name: `RhfFieldLayoutProps`,
              },
              required: !1,
              tags: {},
              type: { name: `ReactNode` },
            },
            showEmptyLabel: {
              defaultValue: { value: `false` },
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/renderRhfFieldLayout.tsx`,
                  name: `RhfFieldLayoutProps`,
                },
              ],
              description: ``,
              name: `showEmptyLabel`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/renderRhfFieldLayout.tsx`,
                name: `RhfFieldLayoutProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            inlineHelp: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/renderRhfFieldLayout.tsx`,
                  name: `RhfFieldLayoutProps`,
                },
              ],
              description: ``,
              name: `inlineHelp`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/renderRhfFieldLayout.tsx`,
                name: `RhfFieldLayoutProps`,
              },
              required: !1,
              tags: {},
              type: { name: `ReactNode` },
            },
            inlineHelpTitle: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/renderRhfFieldLayout.tsx`,
                  name: `RhfFieldLayoutProps`,
                },
              ],
              description: ``,
              name: `inlineHelpTitle`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/renderRhfFieldLayout.tsx`,
                name: `RhfFieldLayoutProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            helpId: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/renderRhfFieldLayout.tsx`,
                  name: `RhfFieldLayoutProps`,
                },
              ],
              description: ``,
              name: `helpId`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/renderRhfFieldLayout.tsx`,
                name: `RhfFieldLayoutProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            validationMessageId: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/renderRhfFieldLayout.tsx`,
                  name: `RhfFieldLayoutProps`,
                },
              ],
              description: ``,
              name: `validationMessageId`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/renderRhfFieldLayout.tsx`,
                name: `RhfFieldLayoutProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            errorMessage: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/renderRhfFieldLayout.tsx`,
                  name: `RhfFieldLayoutProps`,
                },
              ],
              description: ``,
              name: `errorMessage`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/renderRhfFieldLayout.tsx`,
                name: `RhfFieldLayoutProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            errorMessageSuffix: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/renderRhfFieldLayout.tsx`,
                  name: `RhfFieldLayoutProps`,
                },
              ],
              description: ``,
              name: `errorMessageSuffix`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/renderRhfFieldLayout.tsx`,
                name: `RhfFieldLayoutProps`,
              },
              required: !1,
              tags: {},
              type: { name: `ReactNode` },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
export { l as n, u as t };
