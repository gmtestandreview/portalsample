'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import {
  a as t,
  i as n,
  n as r,
  r as i,
} from './AppInsightsService-CIyiQv3p.js';
var a;
function o() {
  return (o = e(() => {
    (t(),
      i(),
      (a = {
        info(e, t) {
          a.trace(e, n.Information, t);
        },
        warning(e, t) {
          a.trace(e, n.Warning, t);
        },
        verbose(e, t) {
          a.trace(e, n.Verbose, t);
        },
        critical(e, t) {
          a.trace(e, n.Critical, t);
        },
        trace(e, t, n) {
          let i = { message: e, severityLevel: t };
          Object.assign(i, { properties: n });
          let a = r();
          a && a.trackTrace(i);
        },
        error(e, t, i) {
          let a = { message: e, severityLevel: n.Error, exception: t };
          Object.assign(a, { properties: i });
          let o = r();
          o && o.trackException(a);
        },
        trackEvent(e, t) {
          let n = { name: e };
          Object.assign(n, { properties: t });
          let i = r();
          i && i.trackEvent(n);
        },
        startTrackPage(e) {
          let t = r();
          t && t.startTrackPage(e);
        },
        stopTrackPage(e) {
          let t = r();
          t && t.stopTrackPage(e);
        },
        startTrackEvent(e) {
          let t = r();
          t && t.startTrackEvent(e);
        },
        stopTrackEvent(e) {
          let t = r();
          t && t.stopTrackEvent(e);
        },
      }));
  }))();
}
export { o as n, a as t };
