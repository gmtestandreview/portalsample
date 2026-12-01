'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { n as t, t as n } from './silentRequest-DpZYktsX.js';
var r;
function i() {
  return (i = e(() => {
    (n(),
      (r = async (e, n, r) => {
        let i = new e(),
          a = await r.acquireTokenSilent(t(n[0]));
        return (i.setAuthToken(a.accessToken), i);
      }));
  }))();
}
export { i as n, r as t };
