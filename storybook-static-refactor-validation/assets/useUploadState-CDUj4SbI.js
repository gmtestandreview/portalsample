'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import {
  $ as t,
  ht as n,
  it as r,
  mt as i,
  tt as a,
} from './iframe-CffCyD2k.js';
import { y as o } from './react-runtime-CRRwjgl8.js';
import { n as s, t as c } from './silentRequest-DpZYktsX.js';
import { n as l, t as u } from './AppLogger-C-6zMpdQ.js';
import { a as d, i as f } from './ProgressFileList-C9Ds_dAb.js';
import {
  a as p,
  c as m,
  n as h,
  o as g,
  r as _,
  s as v,
} from './forms-D2peIh7Y.js';
import { l as y, n as b, r as x } from './common-DM2Xo07H.js';
import {
  a as S,
  c as C,
  n as w,
  o as T,
  r as E,
  t as D,
} from './contactValidation-DU3hZdlR.js';
import { n as O, r as k, t as A } from './organisationAndContact-CdNLgxpx.js';
var j, M, N, P, F, I, L, R;
function z() {
  return (z = e(() => {
    (m(),
      T(),
      y(),
      x(),
      A(),
      n(),
      d(),
      _({
        ...k(),
        isManufacturer: v()
          .label(`Organisation type`)
          .required()
          .oneOf(Object.values(i), `Organisation type is required`),
        manufacturerName: p().when(`isManufacturer`, {
          is: (e) => e === i.No,
          then: () =>
            p()
              .label(`Manufacturer name`)
              .required()
              .minEntered(2)
              .maxLength(100),
        }),
        companyIdentifier: p().when(`isManufacturer`, {
          is: (e) => e === i.No,
          then: () =>
            p()
              .label(`Company identifier`)
              .required()
              .minEntered(2)
              .maxLength(100),
        }),
      }),
      _({ ...O() }),
      (j = _().shape({
        form: _().shape({
          documents: h().of(_().shape({ attachmentCategory: p().nullable() })),
        }),
      })),
      (M = _().shape({
        form: _().shape({
          documents: h()
            .of(_().shape({ attachmentCategory: p().nullable() }))
            .min(1, f.RequiredDoc)
            .test(
              `all-have-category`,
              f.RequiredTag,
              (e) =>
                !Array.isArray(e) || e.every((e) => !!e.attachmentCategory),
            ),
        }),
      })),
      (N = _({
        contact: C(`isPrincipalContact`, E),
        invoiceContact: C(`isPrincipalInvoiceContact`, E),
        authorisedAgent: C(`isManufacturer`, D),
      })),
      (P = _({
        contact: C(`isPrincipalContact`, S),
        invoiceContact: C(`isPrincipalInvoiceContact`, S),
        authorisedAgent: C(`isManufacturer`, w),
      })),
      (F = _({
        newSubOptions: h()
          .of(p())
          .when(`patternApprovalType`, {
            is: (e) => e === t.NewCertificate,
            then: () =>
              h()
                .of(p())
                .label(`New Certificate of Approval options`)
                .min(
                  1,
                  `At least one New Certificate of Approval option is required`,
                )
                .required(`New Certificate of Approval options are required`),
          }),
        varSubOptions: h()
          .of(p())
          .when(`patternApprovalType`, {
            is: (e) => e === t.Variation,
            then: () =>
              h()
                .of(p())
                .label(`Variation or request a minor edit options`)
                .min(
                  1,
                  `At least one Variation or request a minor edit options option is required`,
                )
                .required(
                  `Variation or request a minor edit options options are required`,
                ),
          }),
        othSubOptions: h()
          .of(p())
          .when(`patternApprovalType`, {
            is: (e) => e === t.OtherApproval,
            then: () =>
              h()
                .of(p())
                .label(`Other options`)
                .min(1, `At least one Other options option is required`)
                .required(`Other options are required`)
                .test(
                  `mutually-exclusive-options`,
                  `You cannot select "Certificate cancellation" together with "Review of an approval" or "Provisional".`,
                  (e) => {
                    if (!Array.isArray(e)) return !0;
                    let t = e.includes(`ReviewofApproval`),
                      n = e.includes(`ProvisionalCertificate`);
                    return !(e.includes(`CertificateCancellation`) && (t || n));
                  },
                ),
          }),
        instrumentCategory: p().when(`patternApprovalType`, {
          is: (e) => e === t.NewCertificate,
          then: () => p().label(`Instrument category`).required(),
          otherwise: () => p().label(`Instrument category`).nullable(),
        }),
        instrumentType: p().when(`patternApprovalType`, {
          is: (e) => e === t.NewCertificate,
          then: () => p().label(`Instrument type`).required(),
          otherwise: () => p().label(`Instrument type`).nullable(),
        }),
        make: p().when(`patternApprovalType`, {
          is: (e) => e === t.NewCertificate,
          then: () => p().label(`Make`).nullable().minEntered(2).maxLength(100),
        }),
        model: p().when(`patternApprovalType`, {
          is: (e) => e === t.NewCertificate,
          then: () =>
            p().label(`Model`).nullable().minEntered(2).maxLength(100),
        }),
        certificateNumber: p().when(`patternApprovalType`, {
          is: (e) => e === t.Variation,
          then: () =>
            p()
              .label(`Certificate Number`)
              .required()
              .minEntered(2)
              .maxLength(100),
          otherwise: () =>
            p()
              .label(`Certificate Number`)
              .nullable()
              .minEntered(2)
              .maxLength(100),
        }),
        summary: p()
          .label(`Summary of application`)
          .when(
            [`patternApprovalType`, `instrumentCategory`, `instrumentType`],
            {
              is: (e, n, r) =>
                !!(
                  (e === t.NewCertificate && (n || r)) ||
                  e === t.Variation ||
                  e === t.OtherApproval
                ),
              then: (e) => e.required().minEntered(2),
              otherwise: (e) => e,
            },
          )
          .maxLength(500)
          .test(
            `description-valid-characters`,
            String.raw`Summary of application has invalid characters. Please remove any invalid characters such as degrees (°), semicolon (;), backslash (\), or pipe (|) to continue`,
            (e) => !e || e.trim() === `` || b.test(e),
          ),
      })),
      (I = _({
        instrumentCategory: p().when(`patternApprovalType`, {
          is: (e) => e === t.NewCertificate,
          then: () => p().label(`Instrument category`).nullable(),
        }),
        instrumentType: p().when(`patternApprovalType`, {
          is: (e) => e === t.NewCertificate,
          then: () => p().label(`Instrument Type`).nullable(),
        }),
        make: p().when(`patternApprovalType`, {
          is: (e) => e === t.NewCertificate,
          then: () => p().label(`Make`).nullable().maxLength(100),
        }),
        model: p().when(`patternApprovalType`, {
          is: (e) => e === t.NewCertificate,
          then: () => p().label(`Model`).nullable().maxLength(100),
        }),
        certificateNumber: p()
          .label(`Certificate Number`)
          .nullable()
          .maxLength(100),
        summary: p()
          .label(`Summary of application`)
          .maxLength(500)
          .test(
            `description-valid-characters`,
            `Summary of application has invalid characters. Please use only letters, periods, numbers, and keyboard characters.`,
            (e) => !e || e.trim() === `` || b.test(e),
          ),
      })),
      (L = _({
        acceptNMIP106: g().oneOf(
          [!0],
          `You must accept NMI P 106 before submitting this application`,
        ),
        acceptTermsAndConditions: g().oneOf(
          [!0],
          `You must accept our terms and conditions before submitting this application`,
        ),
        acceptDeclaration: g().oneOf(
          [!0],
          `You must accept the declaration before submitting this application`,
        ),
      })),
      (R = _({})));
  }))();
}
var B, V, H, U, W;
function G() {
  return (G = e(() => {
    (l(),
      (B = 2e3),
      (V = -1),
      (H = (e) =>
        e.status === `Completed` || e.status === `CompletedWithErrors`),
      (U = (e) =>
        new Promise((t) => {
          setTimeout(t, e);
        })),
      (W = async ({
        client: e,
        uploadId: t,
        signal: n,
        onProgress: r,
        onFinished: i,
      }) => {
        let a = () => n.aborted,
          o = async (s) => {
            if (a()) return;
            let c;
            try {
              c = await e.getProgress(t, s, n);
            } catch {
              return a() ? void 0 : (await U(B), o(s));
            }
            if ((r(c), H(c)))
              (i(),
                e.deleteProgressStatistics(t).catch((e) => {
                  u.error(
                    `Failed to delete progress statistics`,
                    e instanceof Error ? e : Error(String(e)),
                    { uploadId: t },
                  );
                }));
            else return o(c.percent);
          };
        await o(V);
      }));
  }))();
}
function K(e) {
  let t =
      typeof e == `object` && e && `status` in e && typeof e.status == `number`
        ? e.status
        : void 0,
    n = `Failed to commit documents.`;
  return (
    t === 403
      ? (n = `Upload blocked for security reasons. Please rename the file and try again. If the issue continues, contact support.`)
      : t && t >= 500 && (n = `A server error occurred. Please try again.`),
    { status: t, message: n }
  );
}
function q() {
  let [e, t] = (0, Y.useState)(!1),
    [n, r] = (0, Y.useState)(void 0),
    i = (0, Y.useRef)(null),
    a = (0, Y.useRef)(null);
  return (
    (0, Y.useEffect)(
      () => () => {
        i.current?.abort();
      },
      [],
    ),
    {
      uploading: e,
      setUploading: t,
      progress: n,
      setProgress: r,
      abortRef: i,
      uploadIdRef: a,
    }
  );
}
function J({
  accounts: e,
  instance: t,
  id: n,
  fallbackUploadId: i = null,
  onUploadError: o,
  mapUploadedDocument: c,
  onAttachmentsUploaded: l,
}) {
  let u = q(),
    { setUploading: d, setProgress: f, abortRef: p, uploadIdRef: m } = u,
    h = (0, Y.useCallback)(
      async (n) => {
        let r = new AbortController();
        p.current = r;
        let i = new a(),
          o = await t.acquireTokenSilent(s(e[0]));
        (i.setAuthToken(o.accessToken),
          await W({
            client: i,
            uploadId: n,
            signal: r.signal,
            onProgress: f,
            onFinished: () => {
              d(!1);
            },
          }));
      },
      [p, e, t, f, d],
    ),
    g = (0, Y.useCallback)(
      async (n) => {
        if (m.current)
          try {
            let r = new a(),
              i = await t.acquireTokenSilent(s(e[0]));
            (r.setAuthToken(i.accessToken), await r.cancelFile(m.current, n));
          } catch {}
      },
      [e, t, m],
    ),
    _ = (0, Y.useCallback)(
      async (e, t) => {
        let s = [];
        try {
          let o = new a();
          o.setAuthToken(e);
          let u = await o.getProgressUploadId();
          ((m.current = u), m.current && h(m.current));
          let d = new r();
          d.setAuthToken(e);
          let f = await d.addDocuments(n, null, u, t, null, null),
            { documents: p } = f.form ?? {};
          ((m.current = f.uploadId ?? i),
            (s =
              p?.map((e) => {
                let t = {
                  id: e.id,
                  documentReference: e.id,
                  attachmentType: e.attachmentType,
                  attachmentMimeType: e.attachmentMimeType,
                  attachmentSize: e.attachmentSize,
                  attachmentName: e.attachmentName,
                  attachmentUrl: e.attachmentUrl,
                  attachmentCategory: e.attachmentCategory,
                  parentTimeStamp: new Date().toDateString(),
                  ...(e.documentLocked === void 0
                    ? {}
                    : { documentLocked: e.documentLocked }),
                  ...(e.documentBytes === void 0
                    ? {}
                    : { documentBytes: e.documentBytes }),
                };
                return c?.(t, e) ?? t;
              }) ?? []),
            l?.(s));
        } catch (e) {
          o(e);
        }
        return s;
      },
      [i, n, c, l, o, h, m],
    );
  return {
    uploading: u.uploading,
    progress: u.progress,
    setProgress: u.setProgress,
    handleCancelFile: g,
    onUploadAttachments: _,
  };
}
var Y;
function X() {
  return (X = e(() => {
    ((Y = o()), n(), c(), G());
  }))();
}
export {
  F as a,
  N as c,
  j as d,
  M as f,
  I as i,
  R as l,
  X as n,
  z as o,
  J as r,
  P as s,
  K as t,
  L as u,
};
