'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { c as t, l as n } from './iframe-CffCyD2k.js';
import { g as r } from './react-runtime-CRRwjgl8.js';
import {
  O as i,
  b as a,
  c as o,
  k as s,
  s as c,
  y as l,
} from './ui-CQTUr4_P.js';
import { n as u, t as d } from './Details-GYT5wuro.js';
var f, p;
function m() {
  return (m = e(() => {
    (o(),
      a(),
      s(),
      u(),
      t(),
      (f = r()),
      (p = (e) => {
        let {
          name: t,
          legend: r,
          legendId: a,
          legendClassName: o,
          role: s,
          fieldA11y: u,
          inlineHelp: p,
          inlineHelpTitle: m,
          containerClassName: h,
          displayHorizontally: g,
          options: _,
          optionKey: v,
          renderOption: y,
        } = e;
        return (0, f.jsxs)(`fieldset`, {
          'data-testid': `fs-${a}`,
          role: s,
          'aria-describedby': u.describedBy,
          'aria-invalid': u.errorMessage ? !0 : void 0,
          children: [
            (0, f.jsx)(`legend`, { id: a, className: o, children: r }),
            (0, f.jsxs)(l.Group, {
              id: t,
              className: `form-field-container ${h}`,
              tabIndex: -1,
              children: [
                p && !m
                  ? (0, f.jsx)(l.Text, {
                      as: `p`,
                      id: u.helpId,
                      className: `contextual-help`,
                      children: p,
                    })
                  : null,
                p && m
                  ? (0, f.jsx)(d, {
                      ...n({ id: u.helpId }),
                      title: m,
                      inlineHelp: p,
                    })
                  : null,
                g
                  ? (0, f.jsx)(c, {
                      children: _.map((e, t) =>
                        (0, f.jsx)(i, { children: y(e, t) }, v(e)),
                      ),
                    })
                  : _.map((e, t) =>
                      (0, f.jsx)(`div`, { children: y(e, t) }, v(e)),
                    ),
                u.errorMessage
                  ? (0, f.jsx)(l.Control.Feedback, {
                      type: `invalid`,
                      id: u.validationMessageId,
                      className: `form-validation-message`,
                      children: u.errorMessage,
                    })
                  : null,
              ],
            }),
          ],
        });
      }));
    try {
      ((p.displayName = `RhfChoiceGroupLayout`),
        (p.__docgenInfo = {
          description: ``,
          displayName: `RhfChoiceGroupLayout`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/Inputs/RhfChoiceGroupLayout/index.tsx`,
          methods: [],
          props: {
            name: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfChoiceGroupLayout/index.tsx`,
                  name: `RhfChoiceGroupLayoutProps`,
                },
              ],
              description: ``,
              name: `name`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfChoiceGroupLayout/index.tsx`,
                name: `RhfChoiceGroupLayoutProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            legend: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfChoiceGroupLayout/index.tsx`,
                  name: `RhfChoiceGroupLayoutProps`,
                },
              ],
              description: ``,
              name: `legend`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfChoiceGroupLayout/index.tsx`,
                name: `RhfChoiceGroupLayoutProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            legendId: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfChoiceGroupLayout/index.tsx`,
                  name: `RhfChoiceGroupLayoutProps`,
                },
              ],
              description: ``,
              name: `legendId`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfChoiceGroupLayout/index.tsx`,
                name: `RhfChoiceGroupLayoutProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            legendClassName: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfChoiceGroupLayout/index.tsx`,
                  name: `RhfChoiceGroupLayoutProps`,
                },
              ],
              description: ``,
              name: `legendClassName`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfChoiceGroupLayout/index.tsx`,
                name: `RhfChoiceGroupLayoutProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            role: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfChoiceGroupLayout/index.tsx`,
                  name: `RhfChoiceGroupLayoutProps`,
                },
              ],
              description: ``,
              name: `role`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfChoiceGroupLayout/index.tsx`,
                name: `RhfChoiceGroupLayoutProps`,
              },
              required: !1,
              tags: {},
              type: {
                name: `enum`,
                raw: `"radiogroup" | undefined`,
                value: [{ value: `undefined` }, { value: `"radiogroup"` }],
              },
            },
            fieldA11y: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfChoiceGroupLayout/index.tsx`,
                  name: `RhfChoiceGroupLayoutProps`,
                },
              ],
              description: ``,
              name: `fieldA11y`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfChoiceGroupLayout/index.tsx`,
                name: `RhfChoiceGroupLayoutProps`,
              },
              required: !0,
              tags: {},
              type: { name: `ChoiceGroupA11y` },
            },
            inlineHelp: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfChoiceGroupLayout/index.tsx`,
                  name: `RhfChoiceGroupLayoutProps`,
                },
              ],
              description: ``,
              name: `inlineHelp`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfChoiceGroupLayout/index.tsx`,
                name: `RhfChoiceGroupLayoutProps`,
              },
              required: !1,
              tags: {},
              type: { name: `ReactNode` },
            },
            inlineHelpTitle: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfChoiceGroupLayout/index.tsx`,
                  name: `RhfChoiceGroupLayoutProps`,
                },
              ],
              description: ``,
              name: `inlineHelpTitle`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfChoiceGroupLayout/index.tsx`,
                name: `RhfChoiceGroupLayoutProps`,
              },
              required: !1,
              tags: {},
              type: { name: `ReactNode` },
            },
            containerClassName: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfChoiceGroupLayout/index.tsx`,
                  name: `RhfChoiceGroupLayoutProps`,
                },
              ],
              description: ``,
              name: `containerClassName`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfChoiceGroupLayout/index.tsx`,
                name: `RhfChoiceGroupLayoutProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            displayHorizontally: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfChoiceGroupLayout/index.tsx`,
                  name: `RhfChoiceGroupLayoutProps`,
                },
              ],
              description: ``,
              name: `displayHorizontally`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfChoiceGroupLayout/index.tsx`,
                name: `RhfChoiceGroupLayoutProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            options: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfChoiceGroupLayout/index.tsx`,
                  name: `RhfChoiceGroupLayoutProps`,
                },
              ],
              description: ``,
              name: `options`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfChoiceGroupLayout/index.tsx`,
                name: `RhfChoiceGroupLayoutProps`,
              },
              required: !0,
              tags: {},
              type: { name: `readonly T[]` },
            },
            optionKey: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfChoiceGroupLayout/index.tsx`,
                  name: `RhfChoiceGroupLayoutProps`,
                },
              ],
              description: ``,
              name: `optionKey`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfChoiceGroupLayout/index.tsx`,
                name: `RhfChoiceGroupLayoutProps`,
              },
              required: !0,
              tags: {},
              type: { name: `(option: T) => string` },
            },
            renderOption: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfChoiceGroupLayout/index.tsx`,
                  name: `RhfChoiceGroupLayoutProps`,
                },
              ],
              description: ``,
              name: `renderOption`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfChoiceGroupLayout/index.tsx`,
                name: `RhfChoiceGroupLayoutProps`,
              },
              required: !0,
              tags: {},
              type: { name: `(option: T, index: number) => ReactNode` },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
export { m as n, p as t };
