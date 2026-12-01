'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { $ as t, Q as n, ht as r } from './iframe-CffCyD2k.js';
var i, a, o, s;
function c() {
  return (c = e(() => {
    (r(),
      (i = [
        {
          label: `NMI Pattern Approval Certificate`,
          value: n.CertificateofApproval,
          id: `q-appl-new-nmiapprcert`,
          descriptor: `Certificate of approval for a new instrument intended for trade use in Australia`,
        },
        {
          label: `International Organisation of Legal Metrology (OIML) Certificate`,
          value: n.OIMLCertificate,
          id: `q-appl-new-oimlcert`,
          descriptor: `For potential recognition by overseas authorities and applicable to certain approved categories`,
        },
        {
          label: `Conversion Certificate`,
          value: n.ConversionCertificate,
          id: `q-appl-new-convercert`,
          descriptor: `In conjunction with General Certificate 6B/0`,
        },
      ]),
      (a = [
        {
          label: `Variation`,
          value: n.VariationtoanExistingCoA,
          id: `q-appl-var-variation`,
          descriptor: `Add models or make changes to approved instruments`,
        },
        {
          label: `Certificate edits`,
          value: n.AmendmenttoanExistingCoA,
          id: `q-appl-var-cert-edits`,
          descriptor: `Minor editorial changes that do not alter metrological specifications`,
        },
      ]),
      (o = [
        {
          label: `Review of an approval`,
          value: n.ReviewofApproval,
          id: `q-appl-oth-reviewappr`,
          descriptor: `Triggered by significant changes to approval requirements`,
        },
        {
          label: `Provisional`,
          value: n.ProvisionalCertificate,
          id: `q-appl-oth-prov`,
          descriptor: `Provisional certificate of approval while your full application is in progress`,
        },
        {
          label: `Certificate cancellation`,
          value: n.CertificateCancellation,
          id: `q-appl-oth-withdrawcert`,
          descriptor: `Discontinue an existing certificate`,
        },
      ]),
      (s = [
        {
          key: `new`,
          id: `appl-new`,
          label: `New Certificate of Approval (CoA)`,
          value: t.NewCertificate,
          hideFieldName: `isApplNewHide`,
          subOptions: i,
        },
        {
          key: `var`,
          id: `appl-var`,
          label: `Variation or request a minor edit`,
          value: t.Variation,
          hideFieldName: `isApplVariationHide`,
          subOptions: a,
        },
        {
          key: `oth`,
          id: `appl-oth`,
          label: `Other options`,
          value: t.OtherApproval,
          hideFieldName: `isApplOtherHide`,
          subOptions: o,
        },
      ]));
  }))();
}
export { a, o as i, c as n, i as r, s as t };
