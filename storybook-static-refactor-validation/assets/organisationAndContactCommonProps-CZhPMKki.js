'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { n as t, r as n } from './constants-DJqPdWtw.js';
import { n as r, t as i } from './wizardStepBannerProps-CiM85D1j.js';
var a;
function o() {
  return (o = e(() => {
    (n(),
      i(),
      (a = ({
        id: e,
        accounts: n,
        instance: i,
        accountDetails: a,
        bannerTitle: o,
        validateSoft: s,
        saveStep: c,
      }) => ({
        validateSoft: s,
        onSaveAndExit: c(e, n, i, !1),
        onSaveAndNext: c(e, n, i, !0),
        ...r(e, a, o),
        getRedirectionLocationOnError: (e, t) => `/not-found`,
        discard: t,
      })));
  }))();
}
export { o as n, a as t };
