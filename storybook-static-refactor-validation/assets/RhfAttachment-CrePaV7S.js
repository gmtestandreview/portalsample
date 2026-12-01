'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { C as t, b as n, c as r, l as i, x as a } from './iframe-CffCyD2k.js';
import { g as o, y as s } from './react-runtime-CRRwjgl8.js';
import {
  M as c,
  N as l,
  O as u,
  b as d,
  c as f,
  k as p,
  s as m,
  y as h,
} from './ui-CQTUr4_P.js';
import { n as g, t as _ } from './BlockUISpinner-CYOs6fVk.js';
import { n as v, s as y } from './utils-Dql9EB1N.js';
import { o as b, p as x } from './helperFunctions-o35Al9dn.js';
import { n as S, t as C } from './RhfSelectInput-b7fDsen_.js';
import { n as w, t as T } from './ConfirmationModal-C5NVuR9e.js';
import { n as E, t as D } from './ProgressBar-WHeSpp5T.js';
import { n as O, t as k } from './ProgressFileList-C9Ds_dAb.js';
var A, j, M, N;
function P() {
  return (P = e(() => {
    ((A = s()),
      l(),
      n(),
      y(),
      w(),
      S(),
      x(),
      (j = o()),
      (M = [
        { displayText: `Test Report`, value: `Test Report` },
        { displayText: `Certificate`, value: `Certificate` },
        { displayText: `Specifications`, value: `Specifications` },
        { displayText: `Manuals`, value: `Manuals` },
        { displayText: `Photos or diagrams`, value: `Photos or diagrams` },
        { displayText: `Other`, value: `Other` },
      ]),
      (N = ({
        attachment: e,
        canRemove: n,
        onRemoveItem: r,
        cancelButtonId: i,
        isSummary: o,
        name: s,
        index: l,
        onCategoryUpdate: u,
        onCategoryError: d,
      }) => {
        let [f, p] = (0, A.useState)(!1),
          m = `${s}.${l}.attachmentCategory`,
          { field: h, formState: g } = a({ name: m }),
          [_, y] = (0, A.useState)(!1),
          { getValues: x, setValue: S } = t(),
          w = h.value,
          E = (0, A.useRef)(typeof w == `string` ? w : void 0),
          D = (0, A.useRef)(0),
          O = (0, A.useRef)(0),
          k = (0, A.useRef)(!0);
        (0, A.useEffect)(
          () => (
            (k.current = !0),
            () => {
              k.current = !1;
            }
          ),
          [],
        );
        let N = () => {
            p(!1);
          },
          P = () => {
            p(!0);
          },
          { documentBytes: F } = e,
          I = (0, A.useMemo)(() => (F ? b(F) : void 0), [F]);
        (0, A.useEffect)(
          () => () => {
            I && URL.revokeObjectURL(I);
          },
          [I],
        );
        let L = !h.value && (_ || g.isSubmitted),
          R = (t) => {
            if (!k.current || t !== D.current) return;
            let n = x(s);
            if (!Array.isArray(n)) return;
            let r = n.findIndex((t) => t.id === e.id);
            r < 0 ||
              S(`${s}.${r}.attachmentCategory`, E.current, { shouldDirty: !0 });
          },
          z = async (t, n, r) => {
            D.current += 1;
            let i = D.current;
            try {
              (await t(n, r),
                i > O.current && ((O.current = i), (E.current = r)));
            } catch {
              (R(i),
                d?.(
                  `Could not save the category for ${e.attachmentName ?? ``}.`,
                ));
            }
          };
        return (0, j.jsxs)(`div`, {
          className: `attachment mb-2 ${o ? `p-1` : `p-4`}`,
          children: [
            (0, j.jsxs)(`div`, {
              className: `d-flex align-items-center`,
              children: [
                (0, j.jsxs)(`div`, {
                  className: `d-flex flex-fill align-items-center`,
                  children: [
                    (0, j.jsx)(`i`, {
                      className: `icon-file fs-2 me-2`,
                      'aria-hidden': `true`,
                    }),
                    (0, j.jsxs)(`div`, {
                      children: [
                        (0, j.jsx)(`a`, {
                          href: I,
                          download: e.attachmentName,
                          className: `attachment-name pt-0 text-left text-break`,
                          target: `_blank`,
                          rel: `noopener noreferrer`,
                          children: e.attachmentName,
                        }),
                        (0, j.jsx)(`br`, {}),
                        (0, j.jsx)(`span`, {
                          className: `attachment-size fs-8 fw-normal text-left`,
                          children: e.attachmentSize
                            ? v(+e.attachmentSize)
                            : null,
                        }),
                      ],
                    }),
                  ],
                }),
                (0, j.jsx)(`div`, {
                  className: `ms-3`,
                  style: { width: `260px` },
                  onBlur: () => {
                    y(!0);
                  },
                  children: (0, j.jsx)(
                    C,
                    {
                      id: m,
                      name: m,
                      label: `Category`,
                      defaultDisplayText: `Select`,
                      options: M,
                      onChange: (t) => {
                        u && e.id && z(u, e.id, t);
                      },
                      isSummary: o,
                      containerClassName: `me-4 pe-2`,
                      className: `form-select-sm${L ? ` is-invalid` : ``}`,
                      addBlank: !0,
                    },
                    m,
                  ),
                }),
                n &&
                  (0, j.jsx)(`div`, {
                    className: `d-flex align-items-center ms-3`,
                    children: (0, j.jsxs)(c, {
                      variant: `btn btn-flat`,
                      'data-testid': i,
                      id: i,
                      name: i,
                      title: `Delete`,
                      'aria-label': `Delete ${e.attachmentName ?? ``}`,
                      className: `p-0 fs-7 d-flex align-self-center`,
                      onClick: P,
                      children: [
                        (0, j.jsx)(`i`, {
                          className: `icon-close`,
                          'aria-hidden': `true`,
                        }),
                        (0, j.jsx)(`span`, {
                          className: `visually-hidden`,
                          children: `Delete ${e.attachmentName ?? ``}`,
                        }),
                      ],
                    }),
                  }),
                n &&
                  (0, j.jsx)(T, {
                    closeModal: N,
                    isOpen: f,
                    titleText: `Confirm deletion`,
                    bodyText: `Are you sure you want to remove this file?`,
                    onModalNo: N,
                    onModalYes: () => {
                      r?.(e);
                    },
                    noButtonTitle: `Cancel`,
                    yesButtonTitle: `Yes, delete`,
                  }),
              ],
            }),
            (0, j.jsx)(`div`, {
              style: { minHeight: 20 },
              children:
                L &&
                (0, j.jsx)(`div`, {
                  className: `text-danger text-body`,
                  children: `Select a category that best describes this document.`,
                }),
            }),
          ],
        });
      }));
    try {
      ((N.displayName = `RhfAttachmentItem`),
        (N.__docgenInfo = {
          description: ``,
          displayName: `RhfAttachmentItem`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/Inputs/RhfAttachment/RhfAttachmentItem.tsx`,
          methods: [],
          props: {
            attachment: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAttachment/RhfAttachmentItem.tsx`,
                  name: `RhfAttachmentItemProps`,
                },
              ],
              description: ``,
              name: `attachment`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAttachment/RhfAttachmentItem.tsx`,
                name: `RhfAttachmentItemProps`,
              },
              required: !0,
              tags: {},
              type: { name: `AttachmentDto` },
            },
            name: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAttachment/RhfAttachmentItem.tsx`,
                  name: `RhfAttachmentItemProps`,
                },
              ],
              description:
                'Field name of the whole attachment list, e.g. `form.documents`.',
              name: `name`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAttachment/RhfAttachmentItem.tsx`,
                name: `RhfAttachmentItemProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            index: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAttachment/RhfAttachmentItem.tsx`,
                  name: `RhfAttachmentItemProps`,
                },
              ],
              description: ``,
              name: `index`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAttachment/RhfAttachmentItem.tsx`,
                name: `RhfAttachmentItemProps`,
              },
              required: !0,
              tags: {},
              type: { name: `number` },
            },
            canRemove: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAttachment/RhfAttachmentItem.tsx`,
                  name: `RhfAttachmentItemProps`,
                },
              ],
              description: ``,
              name: `canRemove`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAttachment/RhfAttachmentItem.tsx`,
                name: `RhfAttachmentItemProps`,
              },
              required: !0,
              tags: {},
              type: { name: `boolean` },
            },
            cancelButtonId: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAttachment/RhfAttachmentItem.tsx`,
                  name: `RhfAttachmentItemProps`,
                },
              ],
              description: ``,
              name: `cancelButtonId`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAttachment/RhfAttachmentItem.tsx`,
                name: `RhfAttachmentItemProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            isSummary: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAttachment/RhfAttachmentItem.tsx`,
                  name: `RhfAttachmentItemProps`,
                },
              ],
              description: ``,
              name: `isSummary`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAttachment/RhfAttachmentItem.tsx`,
                name: `RhfAttachmentItemProps`,
              },
              required: !0,
              tags: {},
              type: { name: `boolean` },
            },
            onRemoveItem: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAttachment/RhfAttachmentItem.tsx`,
                  name: `RhfAttachmentItemProps`,
                },
              ],
              description: ``,
              name: `onRemoveItem`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAttachment/RhfAttachmentItem.tsx`,
                name: `RhfAttachmentItemProps`,
              },
              required: !1,
              tags: {},
              type: {
                name: `((attachment: AttachmentDto) => Promise<void>) | undefined`,
              },
            },
            onCategoryUpdate: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAttachment/RhfAttachmentItem.tsx`,
                  name: `RhfAttachmentItemProps`,
                },
              ],
              description: ``,
              name: `onCategoryUpdate`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAttachment/RhfAttachmentItem.tsx`,
                name: `RhfAttachmentItemProps`,
              },
              required: !1,
              tags: {},
              type: {
                name: `((docId: string, category: string) => Promise<void>) | undefined`,
              },
            },
            onCategoryError: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAttachment/RhfAttachmentItem.tsx`,
                  name: `RhfAttachmentItemProps`,
                },
              ],
              description: `Called with a user-facing message when saving a category fails.`,
              name: `onCategoryError`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAttachment/RhfAttachmentItem.tsx`,
                name: `RhfAttachmentItemProps`,
              },
              required: !1,
              tags: {},
              type: { name: `((message: string) => void) | undefined` },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
var F, I, L, R, z, B;
function V() {
  return (V = e(() => {
    ((F = s()),
      p(),
      d(),
      f(),
      n(),
      y(),
      g(),
      P(),
      E(),
      O(),
      r(),
      (I = o()),
      (L = (e, t) =>
        e.name.includes(`.`) &&
        t.includes(`.${String(e.name.split(`.`).pop())}`)),
      (R = (e, t, n) => {
        let r = `${e.length > 1 ? `Files` : `File`} must be ${t.length > 1 ? `one of the following types` : `of the following type`}: ${t.join(`, `)}`,
          i = e.filter((e) => !L(e, t)).map(() => r);
        return (
          e.length > n &&
            i.push(
              `The files selected have not been uploaded as you have selected more files than the maximum number allowed - (${n}).`,
            ),
          i
        );
      }),
      (z = (e) => typeof e == `object` && !!e && !Array.isArray(e)),
      (B = (e) => {
        let {
            id: t,
            name: n,
            allowMultiple: r,
            maxFiles: o,
            allowedTypes: s,
            maxSizeInMB: c,
            inlineHelp: l,
            isSummary: d,
            label: f,
            ariaLabel: p,
            buttonTitle: g,
            containerClassName: y,
            className: b = ``,
            onUploadFiles: x,
            onDeleteFile: S,
            progress: C,
            handleCancelFile: w,
            setErrors: T,
            onCategoryUpdate: E,
            disableUpload: O,
          } = e,
          { field: A, fieldState: j, formState: M } = a({ name: n }),
          P = A.value,
          L = Array.isArray(P) ? P.filter(z) : [],
          [B, V] = (0, F.useState)(!1),
          [H, U] = (0, F.useState)(!1),
          W = (0, F.useRef)(new WeakMap()),
          G = (0, F.useRef)(null),
          K = c * 1024 * 1024,
          q = (e) => {
            T((t) => [...t, ...e]);
          },
          J = (e) => {
            T((t) => (t.includes(e) ? t : [...t, e]));
          },
          Y = () => {
            G.current && (G.current.value = ``);
          },
          X = async (e) => {
            let t = await x(e),
              n = Array.isArray(t) ? t : [t];
            A.onChange(n);
          },
          Z = async (e) => {
            let t = e.filter((e) => e.size > K);
            (q(
              t.map(
                (e) => `Upload failed: ${e.name} exceeds the ${v(K)} limit.`,
              ),
            ),
              e.length === 1
                ? t.length === 0 && (await X(e), Y())
                : await X(e.filter((e) => e.size <= K)));
          },
          ee = async (e) => {
            if ((T([]), V(!0), e.currentTarget.files !== null)) {
              let t = Array.from(e.currentTarget.files),
                n = s.split(`,`).map((e) => e.trim()),
                r = R(t, n, o);
              if (r.length > 0) q(r);
              else
                try {
                  await Z(t);
                } catch (e) {
                  q(Object.values(e.errors ?? {}).flat());
                }
            }
            V(!1);
          },
          te = async (e) => {
            (T([]), U(!0));
            try {
              e.id &&
                (await S(e.id),
                A.onChange(L.filter((t) => t.id !== e.id)),
                Y());
            } catch (e) {
              T((t) => [...t, String(e)]);
            }
            U(!1);
          },
          Q = () =>
            L.map((e, t) => {
              let r = e.id ?? W.current.get(e);
              return (
                r === void 0 &&
                  ((r = globalThis.crypto.randomUUID()), W.current.set(e, r)),
                (0, I.jsx)(
                  N,
                  {
                    attachment: e,
                    ...i({ onCategoryUpdate: E }),
                    onCategoryError: J,
                    name: n,
                    index: t,
                    canRemove: !d && !e.documentLocked,
                    cancelButtonId: `cancel-button-${e.id ?? ``}`,
                    onRemoveItem: te,
                    isSummary: d === !0 || !!e.documentLocked,
                  },
                  r,
                )
              );
            });
        if (d)
          return L.length > 0
            ? (0, I.jsx)(`div`, {
                className: `attachments-summary`,
                children: Q(),
              })
            : (0, I.jsx)(`span`, { children: `No details added` });
        let $ = t ?? n;
        return (0, I.jsxs)(I.Fragment, {
          children: [
            (0, I.jsxs)(`div`, {
              className: `form-field-container position-relative ${y ?? ``}`,
              children: [
                H &&
                  (0, I.jsx)(_, {
                    children: (0, I.jsx)(`p`, { children: `Deleting...` }),
                  }),
                (0, I.jsx)(m, {
                  className: `mb-4`,
                  children: (0, I.jsxs)(u, {
                    children: [
                      (0, I.jsxs)(`div`, {
                        className: `position-relative text-center mb-3 p-4 ${b}`,
                        children: [
                          (0, I.jsx)(`span`, {
                            className: `d-block text-center`,
                            children: (0, I.jsx)(`i`, {
                              className: `icon-file fs-1`,
                              'aria-hidden': `true`,
                            }),
                          }),
                          (0, I.jsx)(h.Label, {
                            htmlFor: `drag-upload-${$}`,
                            className: `mb-0 text-center`,
                            onClick: (e) => {
                              e.preventDefault();
                            },
                            'aria-label': p,
                            children: f,
                          }),
                          (0, I.jsx)(`div`, {
                            id: `help-${$}`,
                            className: `contextual-help form-text text-center`,
                            children: l,
                          }),
                          (0, I.jsx)(`input`, {
                            disabled: O,
                            ref: G,
                            id: `drag-upload-${$}`,
                            'data-testid': `drag-upload-${$}`,
                            type: `file`,
                            accept: s,
                            multiple: r === !0 || void 0,
                            readOnly: !0,
                            tabIndex: 0,
                            title: O
                              ? `Drag files disabled`
                              : (g ?? `Drag files here`),
                            className: `position-absolute top-0 start-0 w-100 h-100 opacity-0`,
                            style: { cursor: `grab`, zIndex: 2 },
                            onChange: (e) => {
                              ee(e);
                            },
                          }),
                          (0, I.jsx)(`input`, {
                            disabled: O,
                            type: `button`,
                            id: $,
                            name: n,
                            'data-testid': $,
                            value: g ?? `Browse files`,
                            className: `d-flex d-md-inline-block gap-2 position-relative btn btn-nmi-secondary flex-grow-1 mx-auto mb-2`,
                            style: { zIndex: 3 },
                            'aria-describedby':
                              (j.isTouched || M.isSubmitted) && j.error
                                ? `${$}-validation-msg`
                                : `help-${$}`,
                            onClick: () => {
                              G.current?.click();
                            },
                          }),
                        ],
                      }),
                      (0, I.jsx)(`div`, {
                        children: (0, I.jsxs)(`p`, {
                          className: `small`,
                          children: [
                            (0, I.jsxs)(`span`, {
                              className: `text-right`,
                              children: [
                                (0, I.jsx)(`strong`, {
                                  children: `Maximum size for each file: `,
                                }),
                                c,
                                `MB each`,
                              ],
                            }),
                            (0, I.jsx)(`br`, {}),
                            (0, I.jsxs)(`span`, {
                              children: [
                                (0, I.jsx)(`strong`, {
                                  children: `Accepted file types: `,
                                }),
                                (0, I.jsx)(`span`, { children: s }),
                              ],
                            }),
                          ],
                        }),
                      }),
                    ],
                  }),
                }),
              ],
            }),
            B &&
              (0, I.jsxs)(`div`, {
                className: `d-flex justify-content-center align-items-center my-3`,
                role: `status`,
                'aria-live': `polite`,
                children: [
                  (0, I.jsx)(`span`, {
                    className: `spinner-border spinner-border-sm text-primary`,
                  }),
                  (0, I.jsx)(`span`, {
                    className: `ms-2`,
                    children: `Loading...`,
                  }),
                ],
              }),
            C && C.status !== `Completed` && C.status !== `CompletedWithErrors`
              ? (0, I.jsxs)(u, {
                  children: [
                    (0, I.jsx)(D, {
                      percent: C.percent ?? 0,
                      status: C.status ?? ``,
                    }),
                    (0, I.jsxs)(`p`, {
                      className: `mt-2 mb-4 ms-1 text-muted small`,
                      role: `status`,
                      children: [
                        C.completedFiles,
                        ` / `,
                        C.totalFiles,
                        ` files processed`,
                      ],
                    }),
                    (0, I.jsx)(k, {
                      files: C.files ?? [],
                      ...i({ onCancelFile: w }),
                    }),
                  ],
                })
              : L.length > 0 &&
                (0, I.jsxs)(m, {
                  className: `mb-4`,
                  children: [
                    (0, I.jsxs)(`h3`, {
                      className: `h4 mb-1`,
                      children: [L.length, ` files uploaded`],
                    }),
                    (0, I.jsx)(`p`, {
                      className: `h6 mb-3`,
                      children: `Select a category to classify each document`,
                    }),
                    (0, I.jsx)(u, {
                      id: `file-upload-attachments`,
                      children: Q(),
                    }),
                  ],
                }),
          ],
        });
      }));
    try {
      ((B.displayName = `RhfAttachment`),
        (B.__docgenInfo = {
          description:
            'React Hook Form counterpart of `AttachmentNew`. It reads the attachment list\nthrough `useController`, so it must render inside a `FormProvider`. The\nfield always holds a list, even when only one file is allowed.',
          displayName: `RhfAttachment`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/Inputs/RhfAttachment/index.tsx`,
          methods: [],
          props: {
            id: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAttachment/types.ts`,
                  name: `AttachmentProps`,
                },
              ],
              description: ``,
              name: `id`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAttachment/types.ts`,
                name: `AttachmentProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            name: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAttachment/types.ts`,
                  name: `AttachmentProps`,
                },
              ],
              description: ``,
              name: `name`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAttachment/types.ts`,
                name: `AttachmentProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            label: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAttachment/types.ts`,
                  name: `AttachmentProps`,
                },
              ],
              description: ``,
              name: `label`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAttachment/types.ts`,
                name: `AttachmentProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            ariaLabel: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAttachment/types.ts`,
                  name: `AttachmentProps`,
                },
              ],
              description: ``,
              name: `ariaLabel`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAttachment/types.ts`,
                name: `AttachmentProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            buttonTitle: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAttachment/types.ts`,
                  name: `AttachmentProps`,
                },
              ],
              description: ``,
              name: `buttonTitle`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAttachment/types.ts`,
                name: `AttachmentProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            allowMultiple: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAttachment/types.ts`,
                  name: `AttachmentProps`,
                },
              ],
              description: ``,
              name: `allowMultiple`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAttachment/types.ts`,
                name: `AttachmentProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            maxFiles: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAttachment/types.ts`,
                  name: `AttachmentProps`,
                },
              ],
              description: ``,
              name: `maxFiles`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAttachment/types.ts`,
                name: `AttachmentProps`,
              },
              required: !0,
              tags: {},
              type: { name: `number` },
            },
            allowedTypes: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAttachment/types.ts`,
                  name: `AttachmentProps`,
                },
              ],
              description: ``,
              name: `allowedTypes`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAttachment/types.ts`,
                name: `AttachmentProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            maxSizeInMB: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAttachment/types.ts`,
                  name: `AttachmentProps`,
                },
              ],
              description: ``,
              name: `maxSizeInMB`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAttachment/types.ts`,
                name: `AttachmentProps`,
              },
              required: !0,
              tags: {},
              type: { name: `number` },
            },
            inlineHelp: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAttachment/types.ts`,
                  name: `AttachmentProps`,
                },
              ],
              description: ``,
              name: `inlineHelp`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAttachment/types.ts`,
                name: `AttachmentProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            isSummary: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAttachment/types.ts`,
                  name: `AttachmentProps`,
                },
              ],
              description: ``,
              name: `isSummary`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAttachment/types.ts`,
                name: `AttachmentProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            containerClassName: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAttachment/types.ts`,
                  name: `AttachmentProps`,
                },
              ],
              description: ``,
              name: `containerClassName`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAttachment/types.ts`,
                name: `AttachmentProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            className: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAttachment/types.ts`,
                  name: `AttachmentProps`,
                },
              ],
              description: ``,
              name: `className`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAttachment/types.ts`,
                name: `AttachmentProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            disableUpload: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAttachment/types.ts`,
                  name: `AttachmentProps`,
                },
              ],
              description: ``,
              name: `disableUpload`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAttachment/types.ts`,
                name: `AttachmentProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            progress: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAttachment/types.ts`,
                  name: `AttachmentProps`,
                },
              ],
              description: ``,
              name: `progress`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAttachment/types.ts`,
                name: `AttachmentProps`,
              },
              required: !1,
              tags: {},
              type: { name: `UploadProgress | undefined` },
            },
            setErrors: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAttachment/types.ts`,
                  name: `AttachmentProps`,
                },
              ],
              description: ``,
              name: `setErrors`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAttachment/types.ts`,
                name: `AttachmentProps`,
              },
              required: !0,
              tags: {},
              type: { name: `Dispatch<SetStateAction<string[]>>` },
            },
            onUploadFiles: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAttachment/types.ts`,
                  name: `AttachmentProps`,
                },
              ],
              description: ``,
              name: `onUploadFiles`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAttachment/types.ts`,
                name: `AttachmentProps`,
              },
              required: !0,
              tags: {},
              type: {
                name: `(files: File[]) => Promise<AttachmentDto | AttachmentDto[]>`,
              },
            },
            onDeleteFile: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAttachment/types.ts`,
                  name: `AttachmentProps`,
                },
              ],
              description: ``,
              name: `onDeleteFile`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAttachment/types.ts`,
                name: `AttachmentProps`,
              },
              required: !0,
              tags: {},
              type: { name: `(docId: string) => Promise<void>` },
            },
            handleCancelFile: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAttachment/types.ts`,
                  name: `AttachmentProps`,
                },
              ],
              description: ``,
              name: `handleCancelFile`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAttachment/types.ts`,
                name: `AttachmentProps`,
              },
              required: !1,
              tags: {},
              type: {
                name: `((fileName: string) => Promise<void>) | undefined`,
              },
            },
            onCategoryUpdate: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAttachment/types.ts`,
                  name: `AttachmentProps`,
                },
              ],
              description: ``,
              name: `onCategoryUpdate`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAttachment/types.ts`,
                name: `AttachmentProps`,
              },
              required: !1,
              tags: {},
              type: {
                name: `((docId: string, category: string) => Promise<void>) | undefined`,
              },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
export { V as n, B as t };
