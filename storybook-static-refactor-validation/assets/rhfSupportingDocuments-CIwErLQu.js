'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import {
  $ as t,
  C as n,
  T as r,
  b as i,
  c as a,
  ht as o,
  it as s,
  l as c,
} from './iframe-CffCyD2k.js';
import { c as l, g as u, p as d, y as f } from './react-runtime-CRRwjgl8.js';
import { n as p, t as ee } from './types-ByCYDKcu.js';
import { d as te, t as m } from './auth-D86Cnsxy.js';
import {
  I as ne,
  L as h,
  O as g,
  c as _,
  k as v,
  s as y,
} from './ui-CQTUr4_P.js';
import { n as b, t as x } from './types-Bt4vXtWh.js';
import { n as S, r as re, t as C } from './hooks-U-__0z3o.js';
import { d as w, l as T } from './notification-Cmv39Nl4.js';
import { n as E, t as D } from './silentRequest-DpZYktsX.js';
import { n as O, t as k } from './RhfAttachment-CrePaV7S.js';
import { a as A, i as j, r as M } from './ProgressFileList-C9Ds_dAb.js';
import { n as N, t as P } from './formPath-cb2D5ck4.js';
import { n as F, t as I } from './instrumentInfoPanel-C3hNmG5a.js';
var L, R;
function z() {
  return (z = e(() => {
    (A(),
      (L = () => {
        setTimeout(() => {
          let e = document.querySelector(`#form-error-summary-custom`);
          (e?.scrollIntoView({ behavior: `smooth`, block: `start` }),
            e?.focus());
        }, 100);
      }),
      (R = (e) =>
        e?.percent !== 100 || !Array.isArray(e.files)
          ? []
          : e.files
              .filter((e) => e.status === M.Failed || e.status === M.Cancelled)
              .map((e) =>
                e.status === M.Cancelled
                  ? `Upload cancelled for ${e.fileName ?? ``}`
                  : `Error uploading ${e.fileName ?? ``}`,
              )));
  }))();
}
var B, V, H, U, W, G, K;
function q() {
  return (q = e(() => {
    (h(),
      v(),
      _(),
      (B = f()),
      m(),
      l(),
      i(),
      A(),
      z(),
      o(),
      p(),
      D(),
      C(),
      T(),
      b(),
      O(),
      F(),
      N(),
      a(),
      (V = u()),
      (H = j.RequiredDoc),
      (U = j.RequiredTag),
      (W = `.pdf, .doc, .docx, .xls, .xlsx, .jpg, .jpeg, .png, .txt, .rtf, .odt, .gif, .csv`),
      (G = []),
      (K = (e) => {
        let { accounts: i, instance: a } = te(),
          [o, l] = (0, B.useState)(!1),
          u = S(),
          f = re(),
          { id: p } = d(),
          [m, h] = (0, B.useState)([]),
          {
            formState: { errors: _, submitCount: v },
            clearErrors: b,
          } = n(),
          C = r(),
          {
            attachment: T,
            onUploadAttachment: D,
            isSummary: O,
            name: A,
            progress: M,
            setProgress: N,
            uploading: F,
            handleCancelFile: z,
            onDeleteSuccess: K,
            disableUpload: q,
            suppressDocChanges: J,
            externalErrors: Y = G,
            setExternalErrors: ie,
          } = e,
          ae = m.filter((e) => e !== H && e !== U),
          X = P(_, A),
          Z = typeof X == `object` && X && `message` in X ? X.message : void 0,
          oe = typeof Z == `string` ? [Z] : [],
          se = R(M),
          Q = Array.from(new Set([...ae, ...oe, ...se, ...Y])),
          $ = (0, B.useRef)(!1);
        ((0, B.useEffect)(() => {
          !$.current && Q.includes(j.RequiredDoc) && (L(), ($.current = !0));
        }, [Q]),
          (0, B.useEffect)(
            () => () => {
              F || N?.(void 0);
            },
            [N, F],
          ));
        let ce = async (e, t) => {
            if (e.length === 0) throw Error(`No file to upload`);
            (b(), ie?.([]));
            let n = await a.acquireTokenSilent(E(i[0])),
              r = e.map((e) => ({ data: e, fileName: e.name })),
              o = [];
            try {
              return ((o = await t(n.accessToken, r)), o);
            } catch (e) {
              let t = e;
              if (
                t.status === ee.Forbidden &&
                t.title?.includes(`No third-party access`)
              )
                l(!0);
              else if (t.errors) {
                let e = Object.values(t.errors).flat();
                h(e.filter((e) => typeof e == `string`));
              } else t.title && h([t.title]);
            }
            return o;
          },
          le = D ? (e) => ce(e, D) : T.onUploadFiles;
        o &&
          (w({
            message: `You no longer have access to the records
          for ${u?.details?.targetOrganisation?.targetOrganisationName ?? ``}
          . Your changes have not been saved.`,
            severity: x.Error,
          }),
          f?.setTargetOrganisation(
            u?.details?.abn ?? ``,
            u?.details?.organisation ?? ``,
          ));
        let ue = async (e) => {
            let t = new s(),
              n = await a.acquireTokenSilent(E(i[0]));
            (t.setAuthToken(n.accessToken),
              await t.deleteDocument(p, e),
              K && K(!0));
          },
          de = async (e, t) => {
            if (!p || !t) return;
            let n = new s(),
              r = await a.acquireTokenSilent(E(i[0]));
            (n.setAuthToken(r.accessToken), await n.updateCategory(p, e, t));
          },
          fe = () => {
            let e = C.form?.instrumentCategory,
              n = C.form?.instrumentType;
            return (
              C.form?.patternApprovalType === t.NewCertificate &&
              e &&
              n &&
              (0, V.jsx)(I, {
                name: `InstrumentInfo`,
                selectedInstrumentCategoryId: e,
                selectedInstrumentTypeId: n,
                isNewCustomer: !0,
              })
            );
          },
          pe = Q.length === 1 && Q[0] === j.RequiredTag && v === 0;
        return (0, V.jsxs)(V.Fragment, {
          children: [
            !pe &&
              Q.length > 0 &&
              (0, V.jsxs)(ne, {
                variant: `danger`,
                role: `alert`,
                'aria-live': `assertive`,
                className: `d-flex`,
                id: `form-error-summary-custom`,
                children: [
                  (0, V.jsx)(`div`, {
                    className: `d-flex justify-content-center justify-content-md-start mb-3 mb-md-0`,
                    children: (0, V.jsx)(`div`, {
                      className: `bgCircle me-3`,
                      children: (0, V.jsx)(`i`, {
                        className: `icon-warning`,
                        'aria-hidden': `true`,
                      }),
                    }),
                  }),
                  (0, V.jsx)(`div`, {
                    children: (0, V.jsx)(`span`, {
                      className: `text-danger fw-bold`,
                      children: (0, V.jsx)(`ul`, {
                        className: `mb-0`,
                        children: Q.map((e, t) =>
                          e === U && v === 0
                            ? null
                            : (0, V.jsx)(
                                `li`,
                                { children: e },
                                `err${t.toString()}`,
                              ),
                        ),
                      }),
                    }),
                  }),
                ],
              }),
            O ? null : fe(),
            (0, V.jsx)(y, {
              className: `mb-4`,
              children: (0, V.jsx)(g, {
                children: J
                  ? (0, V.jsx)(`p`, {
                      children: `You can use this section to upload additional documents or view documents provided by NMI. Documents cannot be changed once committed.`,
                    })
                  : (0, V.jsx)(`p`, {
                      children: `After your application has been submitted and assigned to a Pattern Approval Engineer, you may be asked to provide additional documents.`,
                    }),
              }),
            }),
            (0, V.jsx)(y, {
              className: `mb-4`,
              children: (0, V.jsxs)(`h2`, {
                className: O ? `h4 my-3` : `h4 mb-0`,
                children: [
                  O ? `Uploaded` : `Upload one or more`,
                  ` supporting documents`,
                ],
              }),
            }),
            (0, V.jsx)(y, {
              children: (0, V.jsx)(g, {
                children: (0, V.jsx)(k, {
                  name: A,
                  label: `Drag and drop files here or`,
                  ariaLabel: `click browse files to choose uploads`,
                  allowedTypes: W,
                  inlineHelp: ``,
                  allowMultiple: !0,
                  className: `drag-and-drop-target`,
                  isSummary: O,
                  maxFiles: 50,
                  maxSizeInMB: 25,
                  onUploadFiles: le,
                  onDeleteFile: ue,
                  setErrors: h,
                  ...c({
                    progress: M,
                    handleCancelFile: z,
                    onCategoryUpdate: de,
                    disableUpload: q,
                  }),
                }),
              }),
            }),
          ],
        });
      }));
    try {
      ((K.displayName = `rhfSupportingDocuments`),
        (K.__docgenInfo = {
          description:
            'React Hook Form counterpart of `SupportingDocuments`. Same props and upload\nbehavior, but it reads the form through `useFormContext`, so it must render\ninside a `FormProvider`.',
          displayName: `rhfSupportingDocuments`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/routes/ta/rhfSupportingDocuments.tsx`,
          methods: [],
          props: {
            isSummary: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/ta/types.ts`,
                  name: `TASupportingDocumentsProps`,
                },
              ],
              description: ``,
              name: `isSummary`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/ta/types.ts`,
                name: `TASupportingDocumentsProps`,
              },
              required: !0,
              tags: {},
              type: { name: `boolean` },
            },
            name: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/ta/types.ts`,
                  name: `TASupportingDocumentsProps`,
                },
              ],
              description: ``,
              name: `name`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/ta/types.ts`,
                name: `TASupportingDocumentsProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            attachment: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/ta/types.ts`,
                  name: `TASupportingDocumentsProps`,
                },
              ],
              description: ``,
              name: `attachment`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/ta/types.ts`,
                name: `TASupportingDocumentsProps`,
              },
              required: !0,
              tags: {},
              type: { name: `AttachmentFunction` },
            },
            onUploadAttachment: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/ta/types.ts`,
                  name: `TASupportingDocumentsProps`,
                },
              ],
              description:
                'When omitted, uploads go through `attachment.onUploadFiles`.',
              name: `onUploadAttachment`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/ta/types.ts`,
                name: `TASupportingDocumentsProps`,
              },
              required: !1,
              tags: {},
              type: {
                name: `((token: string, fileData: FileParameter[]) => Promise<AttachmentDto[]>) | undefined`,
              },
            },
            progress: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/ta/types.ts`,
                  name: `TASupportingDocumentsProps`,
                },
              ],
              description: ``,
              name: `progress`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/ta/types.ts`,
                name: `TASupportingDocumentsProps`,
              },
              required: !1,
              tags: {},
              type: { name: `UploadProgress | undefined` },
            },
            setProgress: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/ta/types.ts`,
                  name: `TASupportingDocumentsProps`,
                },
              ],
              description: ``,
              name: `setProgress`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/ta/types.ts`,
                name: `TASupportingDocumentsProps`,
              },
              required: !1,
              tags: {},
              type: {
                name: `Dispatch<SetStateAction<UploadProgress | undefined>> | undefined`,
              },
            },
            uploading: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/ta/types.ts`,
                  name: `TASupportingDocumentsProps`,
                },
              ],
              description: ``,
              name: `uploading`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/ta/types.ts`,
                name: `TASupportingDocumentsProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            handleCancelFile: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/ta/types.ts`,
                  name: `TASupportingDocumentsProps`,
                },
              ],
              description: ``,
              name: `handleCancelFile`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/ta/types.ts`,
                name: `TASupportingDocumentsProps`,
              },
              required: !1,
              tags: {},
              type: {
                name: `((fileName: string) => Promise<void>) | undefined`,
              },
            },
            disableUpload: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/ta/types.ts`,
                  name: `TASupportingDocumentsProps`,
                },
              ],
              description: ``,
              name: `disableUpload`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/ta/types.ts`,
                name: `TASupportingDocumentsProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            suppressDocChanges: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/ta/types.ts`,
                  name: `TASupportingDocumentsProps`,
                },
              ],
              description: ``,
              name: `suppressDocChanges`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/ta/types.ts`,
                name: `TASupportingDocumentsProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            externalErrors: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/ta/types.ts`,
                  name: `TASupportingDocumentsProps`,
                },
              ],
              description: ``,
              name: `externalErrors`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/ta/types.ts`,
                name: `TASupportingDocumentsProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string[] | undefined` },
            },
            setExternalErrors: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/ta/types.ts`,
                  name: `TASupportingDocumentsProps`,
                },
              ],
              description: ``,
              name: `setExternalErrors`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/ta/types.ts`,
                name: `TASupportingDocumentsProps`,
              },
              required: !1,
              tags: {},
              type: { name: `Dispatch<SetStateAction<string[]>> | undefined` },
            },
            onDeleteSuccess: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/ta/rhfSupportingDocuments.tsx`,
                  name: `TypeLiteral`,
                },
              ],
              description: ``,
              name: `onDeleteSuccess`,
              required: !1,
              tags: {},
              type: { name: `((success: boolean) => void) | undefined` },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
export { q as n, K as t };
