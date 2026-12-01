'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import {
  E as t,
  O as n,
  T as r,
  b as i,
  ft as a,
  ht as o,
} from './iframe-CffCyD2k.js';
import { g as s } from './react-runtime-CRRwjgl8.js';
import {
  O as c,
  b as l,
  c as u,
  k as d,
  s as f,
  y as p,
} from './ui-CQTUr4_P.js';
import { d as m, s as h } from './utils-Dql9EB1N.js';
import { n as g, t as _ } from './RhfTextInput-CV6JRHVx.js';
import { n as v, t as y } from './RhfSelectInput-b7fDsen_.js';
import { n as b, t as x } from './RhfNumberInput-BoTBXjI3.js';
import { n as S, t as C } from './RhfHidableField-DtuH_I3n.js';
var w;
function T() {
  return (T = e(() => {
    (o(),
      t(),
      (w = () => {
        let e = [];
        for (let t of Object.values(a)) {
          let r = n(t);
          r !== void 0 &&
            e.push({
              displayText: r.replace(/([A-Z])/g, ` $1`).trim(),
              value: r,
            });
        }
        return e;
      }));
  }))();
}
var E, D, O, k, A, j, M;
function N() {
  return (N = e(() => {
    (d(),
      l(),
      u(),
      i(),
      h(),
      v(),
      g(),
      b(),
      S(),
      T(),
      (E = s()),
      (D = `checkPhoneFormat`),
      (O = `#### ### ###`),
      (k = ({
        name: e,
        titleLabel: t,
        firstNameLabel: n,
        lastNameLabel: i,
        roleLabel: a,
        businessPhoneLabel: o,
        mobilePhoneLabel: s,
        emailAddressLabel: c,
      }) => {
        let l = m(e),
          u = r({ name: l(`title`) });
        return (0, E.jsxs)(E.Fragment, {
          children: [
            (0, E.jsx)(y, {
              name: l(`title`),
              label: t,
              options: w(),
              isSummary: !0,
              addBlank: !0,
            }),
            u === ``
              ? (0, E.jsx)(_, { name: `titleEmpty`, label: t, isSummary: !0 })
              : null,
            (0, E.jsx)(C, {
              name: l(`titleOther`),
              children: (0, E.jsx)(_, {
                name: l(`titleOther`),
                label: `Title, if "Other"`,
                isSummary: !0,
              }),
            }),
            (0, E.jsx)(_, { name: l(`firstName`), label: n, isSummary: !0 }),
            (0, E.jsx)(_, { name: l(`lastName`), label: i, isSummary: !0 }),
            (0, E.jsx)(_, { name: l(`role`), label: a, isSummary: !0 }),
            (0, E.jsx)(x, {
              name: l(`phone`),
              label: o,
              isSummary: !0,
              format: D,
            }),
            (0, E.jsx)(x, {
              name: l(`mobile`),
              label: s,
              isSummary: !0,
              format: O,
            }),
            (0, E.jsx)(_, { name: l(`email`), label: c, isSummary: !0 }),
          ],
        });
      }),
      (A = (e) =>
        r({ name: e.name }) === ``
          ? (0, E.jsx)(`span`, { children: `No details added` })
          : (0, E.jsx)(k, { ...e })),
      (j = ({
        name: e,
        titleLabel: t,
        firstNameLabel: n,
        lastNameLabel: r,
        roleLabel: i,
        businessPhoneLabel: a,
        mobilePhoneLabel: o,
        emailAddressLabel: s,
      }) => {
        let l = m(e);
        return (0, E.jsxs)(p.Group, {
          children: [
            (0, E.jsxs)(f, {
              children: [
                (0, E.jsx)(c, {
                  md: 6,
                  children: (0, E.jsx)(y, {
                    name: l(`title`),
                    label: t,
                    options: w(),
                    addBlank: !0,
                  }),
                }),
                (0, E.jsx)(c, {
                  md: 6,
                  children: (0, E.jsx)(C, {
                    name: l(`titleOther`),
                    children: (0, E.jsx)(_, {
                      name: l(`titleOther`),
                      label: `If "Other"`,
                      placeholder: `Please enter title`,
                    }),
                  }),
                }),
              ],
            }),
            (0, E.jsx)(f, {
              children: (0, E.jsx)(c, {
                children: (0, E.jsx)(_, { name: l(`firstName`), label: n }),
              }),
            }),
            (0, E.jsx)(f, {
              children: (0, E.jsx)(c, {
                children: (0, E.jsx)(_, { name: l(`lastName`), label: r }),
              }),
            }),
            (0, E.jsx)(f, {
              children: (0, E.jsx)(c, {
                children: (0, E.jsx)(_, { name: l(`role`), label: i }),
              }),
            }),
            (0, E.jsx)(f, {
              children: (0, E.jsx)(c, {
                children: (0, E.jsx)(x, {
                  name: l(`phone`),
                  label: a,
                  format: D,
                }),
              }),
            }),
            (0, E.jsx)(f, {
              children: (0, E.jsx)(c, {
                children: (0, E.jsx)(x, {
                  name: l(`mobile`),
                  label: o,
                  format: O,
                }),
              }),
            }),
            (0, E.jsx)(f, {
              children: (0, E.jsx)(c, {
                children: (0, E.jsx)(_, { name: l(`email`), label: s }),
              }),
            }),
          ],
        });
      }),
      (M = ({
        name: e,
        isSummary: t,
        titleLabel: n = `Title (optional)`,
        firstNameLabel: r = `First name`,
        lastNameLabel: i = `Last name`,
        roleLabel: a = `Role (optional)`,
        businessPhoneLabel: o = `Business phone`,
        mobilePhoneLabel: s = `Mobile phone`,
        emailAddressLabel: c = `Email address`,
      }) => {
        let l = {
          name: e,
          titleLabel: n,
          firstNameLabel: r,
          lastNameLabel: i,
          roleLabel: a,
          businessPhoneLabel: o,
          mobilePhoneLabel: s,
          emailAddressLabel: c,
        };
        return t ? (0, E.jsx)(A, { ...l }) : (0, E.jsx)(j, { ...l });
      }));
    try {
      ((M.displayName = `RhfContactDetails`),
        (M.__docgenInfo = {
          description:
            'React Hook Form counterpart of `ContactDetails`. It reads the form through\n`useWatch` and the RHF inputs, so it must render inside a `FormProvider`\n(and an `RhfHiddenRulesProvider` for the "Other" title rule).',
          displayName: `RhfContactDetails`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/forms/CommonForms/RhfContactDetails/index.tsx`,
          methods: [],
          props: {
            name: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/CommonForms/RhfContactDetails/index.tsx`,
                  name: `ContactDetailsProps`,
                },
              ],
              description: ``,
              name: `name`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/CommonForms/RhfContactDetails/index.tsx`,
                name: `ContactDetailsProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            isSummary: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/CommonForms/RhfContactDetails/index.tsx`,
                  name: `ContactDetailsProps`,
                },
              ],
              description: ``,
              name: `isSummary`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/CommonForms/RhfContactDetails/index.tsx`,
                name: `ContactDetailsProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            titleLabel: {
              defaultValue: { value: `Title (optional)` },
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/CommonForms/RhfContactDetails/index.tsx`,
                  name: `ContactDetailsProps`,
                },
              ],
              description: ``,
              name: `titleLabel`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/CommonForms/RhfContactDetails/index.tsx`,
                name: `ContactDetailsProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            firstNameLabel: {
              defaultValue: { value: `First name` },
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/CommonForms/RhfContactDetails/index.tsx`,
                  name: `ContactDetailsProps`,
                },
              ],
              description: ``,
              name: `firstNameLabel`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/CommonForms/RhfContactDetails/index.tsx`,
                name: `ContactDetailsProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            lastNameLabel: {
              defaultValue: { value: `Last name` },
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/CommonForms/RhfContactDetails/index.tsx`,
                  name: `ContactDetailsProps`,
                },
              ],
              description: ``,
              name: `lastNameLabel`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/CommonForms/RhfContactDetails/index.tsx`,
                name: `ContactDetailsProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            roleLabel: {
              defaultValue: { value: `Role (optional)` },
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/CommonForms/RhfContactDetails/index.tsx`,
                  name: `ContactDetailsProps`,
                },
              ],
              description: ``,
              name: `roleLabel`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/CommonForms/RhfContactDetails/index.tsx`,
                name: `ContactDetailsProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            businessPhoneLabel: {
              defaultValue: { value: `Business phone` },
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/CommonForms/RhfContactDetails/index.tsx`,
                  name: `ContactDetailsProps`,
                },
              ],
              description: ``,
              name: `businessPhoneLabel`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/CommonForms/RhfContactDetails/index.tsx`,
                name: `ContactDetailsProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            mobilePhoneLabel: {
              defaultValue: { value: `Mobile phone` },
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/CommonForms/RhfContactDetails/index.tsx`,
                  name: `ContactDetailsProps`,
                },
              ],
              description: ``,
              name: `mobilePhoneLabel`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/CommonForms/RhfContactDetails/index.tsx`,
                name: `ContactDetailsProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            emailAddressLabel: {
              defaultValue: { value: `Email address` },
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/CommonForms/RhfContactDetails/index.tsx`,
                  name: `ContactDetailsProps`,
                },
              ],
              description: ``,
              name: `emailAddressLabel`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/CommonForms/RhfContactDetails/index.tsx`,
                name: `ContactDetailsProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
export { N as n, M as t };
