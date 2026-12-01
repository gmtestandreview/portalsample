'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import {
  F as t,
  G as n,
  I as r,
  K as i,
  L as a,
  M as o,
  N as s,
  P as c,
  dt as l,
  et as ee,
  ht as u,
} from './iframe-CffCyD2k.js';
import { n as d, t as te } from './types-Bt4vXtWh.js';
import { t as f } from './dist-Hl4_v7Kp.js';
import { n as p, t as m } from './types-DELf2zEt.js';
import { d as h, l as g } from './notification-Cmv39Nl4.js';
import { s as _, t as v } from './utils-Dql9EB1N.js';
import { i as y, r as b, t as x } from './openWindow-CV0XsIYA.js';
import { n as S, t as ne } from './purify.es-BShXrkZw.js';
function re(e, t, n) {
  let r,
    i = ``,
    a;
  if (!e || e.length === 0) return [e, i];
  let o = (e) => Reflect.get(e, n),
    s = e.findIndex((e) =>
      o(e).toLocaleLowerCase().startsWith(t.toLocaleLowerCase()),
    );
  ((a =
    n === `displayText`
      ? ((s >= 0 ? e.at(s) : void 0)?.value ?? ``)
      : ((s >= 0 ? e.at(s) : void 0)?.id ?? ``)),
    (i = a),
    s >= 0 && (r = e.splice(s, 1)));
  let c = [...e].sort((e, t) => o(e).localeCompare(o(t))),
    [l] = r ?? [];
  return (l !== void 0 && c.push(l), [c, i]);
}
var C,
  w,
  T,
  E,
  D,
  O,
  k,
  A,
  j,
  M,
  N,
  P,
  F,
  I,
  L,
  R,
  z,
  B,
  V,
  H,
  U,
  W,
  G,
  K,
  q,
  J,
  Y,
  X,
  Z,
  Q;
function $() {
  return ($ = e(() => {
    (f(),
      u(),
      p(),
      a(),
      g(),
      d(),
      _(),
      x(),
      ne(),
      (C = (e, t) => {
        if (typeof t == `string`) return Object.values(e).find((e) => e === t);
      }),
      (w = (e) => C(m, e)),
      (T = (e, t) => {
        let n = w(e);
        n !== void 0 && t(n);
      }),
      (E = (e) => C(l, e)),
      (D = (e) => C(ee, e)),
      (O = (e) => C(i, e)),
      (k = (e) => {
        let t = C(o, e);
        if (t !== void 0) return t;
        switch (E(e)) {
          case l.Submitted:
            return o.QuoteSubmitted;
          case l.QuoteInProgress:
            return o.QuoteInProgress;
          case l.QuoteAvailable:
            return o.QuoteAvailable;
          case l.QuoteAccepted:
            return o.QuoteAccepted;
          case l.ReportInProgress:
            return o.ReportInProgress;
          case l.ReportIssued:
            return o.ReportIssued;
          case l.QuoteExpired:
            return o.QuoteExpired;
          case l.QuoteDeclined:
            return o.QuoteDeclined;
          case l.QuoteClosed:
            return o.QuoteClosed;
          case l.ArtefactReceived:
            return o.ArtifactReceived;
          default:
            return;
        }
      }),
      (A = (e) => {
        let n = C(t, e);
        if (n !== void 0) return n;
        switch (E(e)) {
          case l.QuoteInProgress:
            return t.QuoteInProgress;
          case l.QuoteAvailable:
            return t.QuoteAvailable;
          case l.QuoteAccepted:
            return t.QuoteAccepted;
          case l.ReportInProgress:
            return t.ReportInProgress;
          case l.ReportIssued:
            return t.ReportIssued;
          case l.QuoteExpired:
            return t.QuoteExpired;
          case l.QuoteDeclined:
            return t.QuoteDeclined;
          case l.QuoteClosed:
            return t.QuoteClosed;
          case l.ArtefactReceived:
            return t.ArtifactReceived;
          default:
            return;
        }
      }),
      (j = (e) => C(r, e)),
      (M = (e) => C(c, e)),
      (N = (e, r, i) => {
        let a = new n();
        switch ((a.setAuthToken(e), r.quoteRequestStatus)) {
          case t.QuoteAccepted:
          case t.ArtifactReceived:
          case t.ReportIssued:
          case t.ReportInProgress:
          case t.ReportWithdrawn:
            return a.getQuoteRequestAcceptedPDFByID(r.crmQuoteRequestId, i);
          case t.QuoteDeclined:
            return a.getQuoteRequestRejectedPDFByID(r.crmQuoteRequestId, i);
          case t.QuoteAvailable:
          case t.QuoteClosed:
            return a.getQuoteOfferPDFByQuoteID(r.crmQuoteId, i);
          default:
            return Promise.resolve(void 0);
        }
      }),
      (P = (e) => {
        switch (e.quoteRequestStatus) {
          case t.ArtifactReceived:
          case t.ReportInProgress:
            return e.portalArtefactName ?? ``;
          default:
            return e.instrumentArtefactToBeCalibrated ?? ``;
        }
      }),
      (F = (e) => {
        let t = e / 1024;
        return t > 1024 ? `${(t / 1024).toFixed(2)}Mb` : `${t.toFixed(2)}Kb`;
      }),
      (I = (e) => {
        let t = v(e, `application/pdf`);
        return URL.createObjectURL(t);
      }),
      (L = (e) => {
        switch (e) {
          case t.QuoteDeclined:
            return `3`;
          case t.QuoteAccepted:
          case t.ArtifactReceived:
          case t.ReportIssued:
          case t.ReportInProgress:
            return `5`;
          default:
            return `2`;
        }
      }),
      (R = (e) => {
        y(e);
      }),
      (z = (e, t) => {
        b(e, t);
      }),
      (B = () => {
        (window.scrollTo(0, 0),
          setTimeout(() => {
            let e = document.querySelector(`[id^="notif-"]`);
            (e?.scrollIntoView({ behavior: `smooth`, block: `start` }),
              e?.focus());
          }, 100));
      }),
      (V = () => {
        (B(),
          h({
            message: `Oops - An unexpected error has occurred with downloading the PDF report. 
            Please wait a minute before reloading this page to try again.`,
            severity: te.Error,
          }));
      }),
      (H = (e) => ({
        filterYearType: e.testingCalibrationDashboard?.filterYearType,
        filterStatusType: e.testingCalibrationDashboard?.filterStatusType,
        filterSortOrder: e.testingCalibrationDashboard?.filterSortOrder,
        filtersChanged: e.testingCalibrationDashboard?.filtersChanged,
        filterCurrentPage: e.testingCalibrationDashboard?.filterCurrentPage,
        filterActiveTab: w(e.testingCalibrationDashboard?.filterActiveTab),
        filterSearchText: e.testingCalibrationDashboard?.filterSearchText,
      })),
      (U = (e) => {
        if (e?.organisation !== void 0) {
          let t = ``;
          return (
            e.trading !== void 0 && e.trading !== `` && (t = e.trading),
            e.branch !== void 0 &&
            e.branch !== `` &&
            e.trading !== void 0 &&
            e.trading !== ``
              ? (t = `${t} - ${e.branch}`)
              : e.branch !== void 0 && e.branch !== `` && (t = e.branch),
            (t =
              (e.branch !== void 0 && e.branch !== ``) ||
              (e.trading !== void 0 && e.trading !== ``)
                ? `${t} - ${e.organisation}`
                : e.organisation),
            t
          );
        }
        return ``;
      }),
      (W = (e, t) => {
        let n = e === void 0 ? `` : e,
          r = t === void 0 ? `` : t;
        if (n !== null && r !== null) {
          let e = ``;
          return (
            n !== `` && (e = n),
            r !== `` && n !== `` ? (e = `${e} - ${r}`) : r !== `` && (e = r),
            e
          );
        }
        return ``;
      }),
      (G = () => {
        let e = ``;
        return (
          globalThis.location.hostname.includes(`localhost`) && (e = s.Local),
          globalThis.location.hostname.includes(`.dev.`) && (e = s.Dev),
          globalThis.location.hostname.includes(`.test.`) && (e = s.Test),
          globalThis.location.hostname.includes(`.preprod.`) && (e = s.PreProd),
          globalThis.location.hostname.includes(`.uat.`) && (e = s.UAT),
          e
        );
      }),
      (K = `00000000-0000-0000-0000-000000000000`),
      (q = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i),
      (J = (e) => !e || e === K),
      (Y = (e) => !!e && q.test(e)),
      (X = (e) => {
        let t = ``,
          n = (e) => e != null;
        if (e !== void 0 && n(e.suburb) && n(e.state) && n(e.postcode)) {
          for (let n of [e.line1, e.line2, e.line3]) n && (t = `${t}${n}, `);
          t = `${t} ${e.suburb} ${e.state} ${e.postcode}`;
        }
        return (t.length === 0 && (t = `No Address Found`), t);
      }),
      (Z = (e) => S.sanitize(e)),
      (Q = (e, t, n, r) => {
        y(e);
      }));
  }))();
}
export {
  w as C,
  A as D,
  D as E,
  j as O,
  k as S,
  M as T,
  R as _,
  F as a,
  T as b,
  P as c,
  B as d,
  V as f,
  H as g,
  Y as h,
  G as i,
  E as k,
  N as l,
  J as m,
  U as n,
  I as o,
  $ as p,
  W as r,
  X as s,
  Q as t,
  L as u,
  z as v,
  O as w,
  re as x,
  Z as y,
};
