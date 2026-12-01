'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { S as t, b as n, y as r } from './iframe-CffCyD2k.js';
import { g as i, y as a } from './react-runtime-CRRwjgl8.js';
import { n as o, t as s } from './AppLogger-C-6zMpdQ.js';
import { n as c, t as l } from './RhfHiddenRulesProvider-fV-iHyLX.js';
import { i as u, n as d, t as f } from './formPath-cb2D5ck4.js';
import { a as p, i as m, n as h, r as g, t as _ } from './utils-D9AvB0Qb.js';
import { n as v, t as y } from './rhfFormApiContext-BlnJBzo9.js';
var b, x;
function S() {
  return (S = e(() => {
    (d(),
      h(),
      (b = (e, t, n) => {
        let r = {},
          i = (e) => !g(e, n, t),
          a = _(e) ?? [];
        return (
          a.length > 0
            ? a.forEach((e) => {
                let { path: t } = e;
                t &&
                  i(t) &&
                  f(r, t) === void 0 &&
                  (r = u(r, t, { type: `validation`, message: e.message }));
              })
            : e.path &&
              i(e.path) &&
              (r = u(r, e.path, { type: `validation`, message: e.message })),
          r
        );
      }),
      (x =
        ({ softSchema: e, hardSchema: t, getHidden: n }) =>
        async (r, i) => {
          let a = i?.submitMode === `saveAndExit` ? e : t,
            o = await p(a, r);
          if (!o) return { values: r, errors: {} };
          let s = b(o, r, n());
          return Object.keys(s).length === 0
            ? { values: r, errors: {} }
            : { values: {}, errors: s };
        }));
  }))();
}
var C, w, T, E, D;
function O() {
  return (O = e(() => {
    ((C = a()),
      n(),
      c(),
      h(),
      S(),
      o(),
      v(),
      (w = i()),
      (T = {}),
      (E = class {
        submitMode = `next`;
        setSubmitMode(e) {
          this.submitMode = e;
        }
      }),
      (D = (e) => {
        let {
            initialValues: n,
            validateSoft: i,
            validateHard: a,
            hidingFields: o,
            onSubmit: c,
            onSaveAndExit: u,
            children: d,
          } = e,
          f = o ?? T,
          p = (0, C.useMemo)(() => new E(), []),
          h = (0, C.useMemo)(
            () => x({ softSchema: i, hardSchema: a, getHidden: () => f }),
            [f, i, a],
          ),
          g = t({
            defaultValues: n,
            resolver: h,
            context: p,
            mode: `all`,
            shouldFocusError: !1,
          }),
          { reset: _, handleSubmit: v } = g;
        (0, C.useEffect)(() => {
          _(n);
        }, [n, _]);
        let b = (0, C.useRef)(!1),
          S = (0, C.useCallback)(
            async (e) => {
              if (!b.current) {
                p.setSubmitMode(e);
                try {
                  await v(async (t) => {
                    let r = m(t, f, n);
                    e === `saveAndExit` && u ? await u(r) : await c(r);
                  })();
                } catch (e) {
                  s.error(`Form submission failed.`, e);
                } finally {
                  p.setSubmitMode(`next`);
                }
              }
            },
            [v, f, n, u, c, p],
          ),
          D = (0, C.useMemo)(
            () => ({
              submit: S,
              onFormSubmit: (e) => {
                (e?.preventDefault(), S(`next`));
              },
              setSubmitBlocked: (e) => {
                b.current = e;
              },
            }),
            [S],
          );
        return (0, w.jsx)(r, {
          ...g,
          children: (0, w.jsx)(l, {
            rules: f,
            children: (0, w.jsx)(y, {
              value: D,
              children: typeof d == `function` ? d(D) : d,
            }),
          }),
        });
      }));
    try {
      ((D.displayName = `RhfForm`),
        (D.__docgenInfo = {
          description: `Core of the React Hook Form wizard shell: owns \`useForm\`, the provider, hide
rules and the submit mode. The mode lives in a ref outside the form values and
returns to \`next\` after every submit, so a failed save and exit no longer
leaves the soft schema active (decision D-3). The banner, spinner and unsaved
prompt are added around it by the wizard step.

\`initialValues\` is compared by identity: a new object (a fresh load) resets
the form, clearing errors, touched state and the submit count, and a re-render
with the same object does not.`,
          displayName: `RhfForm`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/forms/RhfForm/index.tsx`,
          methods: [],
          props: {
            initialValues: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/RhfForm/index.tsx`,
                  name: `RhfFormProps`,
                },
              ],
              description: ``,
              name: `initialValues`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/RhfForm/index.tsx`,
                name: `RhfFormProps`,
              },
              required: !0,
              tags: {},
              type: { name: `FormValues` },
            },
            validateSoft: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/RhfForm/index.tsx`,
                  name: `RhfFormProps`,
                },
              ],
              description: ``,
              name: `validateSoft`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/RhfForm/index.tsx`,
                name: `RhfFormProps`,
              },
              required: !1,
              tags: {},
              type: { name: `ValidationSchema | undefined` },
            },
            validateHard: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/RhfForm/index.tsx`,
                  name: `RhfFormProps`,
                },
              ],
              description: ``,
              name: `validateHard`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/RhfForm/index.tsx`,
                name: `RhfFormProps`,
              },
              required: !1,
              tags: {},
              type: { name: `ValidationSchema | undefined` },
            },
            hidingFields: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/RhfForm/index.tsx`,
                  name: `RhfFormProps`,
                },
              ],
              description: ``,
              name: `hidingFields`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/RhfForm/index.tsx`,
                name: `RhfFormProps`,
              },
              required: !1,
              tags: {},
              type: { name: `Hideable | undefined` },
            },
            onSubmit: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/RhfForm/index.tsx`,
                  name: `RhfFormProps`,
                },
              ],
              description: ``,
              name: `onSubmit`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/RhfForm/index.tsx`,
                name: `RhfFormProps`,
              },
              required: !0,
              tags: {},
              type: { name: `(values: T) => Promise<unknown> | undefined` },
            },
            onSaveAndExit: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/RhfForm/index.tsx`,
                  name: `RhfFormProps`,
                },
              ],
              description: ``,
              name: `onSaveAndExit`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/RhfForm/index.tsx`,
                name: `RhfFormProps`,
              },
              required: !1,
              tags: {},
              type: {
                name: `((values: T) => Promise<unknown> | undefined) | undefined`,
              },
            },
          },
          tags: {},
        }));
    } catch {}
    try {
      ((SubmitMode.displayName = `SubmitMode`),
        (SubmitMode.__docgenInfo = {
          description:
            'Which schema validates: `saveAndExit` is the soft one, `next` the hard one.',
          displayName: `SubmitMode`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/forms/RhfForm/index.tsx`,
          methods: [],
          props: {},
          tags: {},
        }));
    } catch {}
  }))();
}
export { O as n, D as t };
