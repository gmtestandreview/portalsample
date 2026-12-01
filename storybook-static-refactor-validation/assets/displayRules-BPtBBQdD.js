'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { $ as t, Q as n, ht as r } from './iframe-CffCyD2k.js';
var i;
function a() {
  return (a = e(() => {
    (r(),
      (i = {
        isOIMLHiddenP(e) {
          let {
            instrumentCategory: t,
            instrumentType: r,
            instrumentTypeContent: i,
          } = e;
          if (
            e.newSubOptions?.includes(n.OIMLCertificate) !== !0 &&
            e.newSubOptions !== void 0
          )
            return !0;
          let a = i?.find(
            (e) => e.instrumentTypeId === r && e.instrumentCategoryId === t,
          );
          return a === void 0 || !!a.eligibleForOiml;
        },
        isApplOtherHiddenP(e) {
          return e.patternApprovalType !== t.OtherApproval;
        },
        isVariationHiddenP(e) {
          return e.patternApprovalType !== t.Variation;
        },
        isNewCertificateHiddenP(e) {
          return e.patternApprovalType !== t.NewCertificate;
        },
        isApplNewInstrumentHiddenP(e) {
          return (
            e.patternApprovalType !== t.NewCertificate ||
            (!e.instrumentCategory && !e.instrumentType)
          );
        },
        isOIMLHidden(e) {
          return (
            e.newSubOptions?.includes(n.OIMLCertificate) === !1 ||
            e.newSubOptions === void 0
          );
        },
        isApplOtherHidden(e) {
          return e.patternApprovalType !== t.OtherApproval;
        },
        isVariationHidden(e) {
          return e.patternApprovalType !== t.Variation;
        },
        isNewCertificateHidden(e) {
          return e.patternApprovalType !== t.NewCertificate;
        },
        defaultIsHidden: !0,
      }));
  }))();
}
export { a as n, i as t };
