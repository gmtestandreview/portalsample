'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
var t, n, r, i, a, o, s, c;
function l() {
  return (l = e(() => {
    if (
      ((t = [
        `VITE_B2C_CLIENTID`,
        `VITE_B2C_AUTHORITY`,
        `VITE_B2C_KNOWN_AUTHORITIES`,
        `VITE_B2C_POST_LOGOUT_REDIRECT_URL`,
        `VITE_B2C_READ_SCOPE`,
        `VITE_B2C_USER_IMPERSONATION_SCOPE`,
        `VITE_B2C_REDIRECT_URL`,
        `VITE_EXTERNAL_REDIRECT_URL`,
        `VITE_APPINSIGHTS_INSTRUMENTATIONKEY`,
        `VITE_APPINSIGHTS_CONN_STRING`,
        `VITE_GA_TRACKINGID`,
        `VITE_ENVIRONMENT`,
      ]),
      (n = {
        VITE_B2C_CLIENTID: ``,
        VITE_B2C_AUTHORITY: ``,
        VITE_B2C_KNOWN_AUTHORITIES: ``,
        VITE_B2C_POST_LOGOUT_REDIRECT_URL: ``,
        VITE_B2C_READ_SCOPE: ``,
        VITE_B2C_USER_IMPERSONATION_SCOPE: ``,
        VITE_B2C_REDIRECT_URL: ``,
        VITE_EXTERNAL_REDIRECT_URL: ``,
        VITE_APPINSIGHTS_INSTRUMENTATIONKEY: ``,
        VITE_APPINSIGHTS_CONN_STRING: ``,
        VITE_GA_TRACKINGID: ``,
        VITE_ENVIRONMENT: `development`,
      }),
      (r = globalThis),
      (i = (e) => {
        let t = Reflect.get(r, e),
          i = Reflect.get(n, e);
        return typeof t == `string` && t.length > 0 ? t : i;
      }),
      t.forEach((e) => {
        i(e) ||
          console.error(`[env] Missing required environment variable: ${e}`);
      }),
      (a = [`measurement.gov.au`, `localhost`]),
      (o = (e) => {
        try {
          let { hostname: t } = new URL(e);
          return a.some((e) => t === e || t.endsWith(`.${e}`));
        } catch {
          return !1;
        }
      }),
      (s = i(`VITE_EXTERNAL_REDIRECT_URL`)),
      s && !o(s))
    )
      throw Error(
        `[env] VITE_EXTERNAL_REDIRECT_URL "${s}" is not in the allowed domain list (measurement.gov.au or localhost).`,
      );
    c = {
      VITE_B2C_CLIENTID: i(`VITE_B2C_CLIENTID`),
      VITE_B2C_AUTHORITY: i(`VITE_B2C_AUTHORITY`),
      VITE_B2C_KNOWN_AUTHORITIES: i(`VITE_B2C_KNOWN_AUTHORITIES`),
      VITE_B2C_POST_LOGOUT_REDIRECT_URL: i(`VITE_B2C_POST_LOGOUT_REDIRECT_URL`),
      VITE_B2C_READ_SCOPE: i(`VITE_B2C_READ_SCOPE`),
      VITE_B2C_USER_IMPERSONATION_SCOPE: i(`VITE_B2C_USER_IMPERSONATION_SCOPE`),
      VITE_B2C_REDIRECT_URL: i(`VITE_B2C_REDIRECT_URL`),
      VITE_EXTERNAL_REDIRECT_URL: s,
      VITE_APPINSIGHTS_INSTRUMENTATIONKEY: i(
        `VITE_APPINSIGHTS_INSTRUMENTATIONKEY`,
      ),
      VITE_APPINSIGHTS_CONN_STRING: i(`VITE_APPINSIGHTS_CONN_STRING`),
      VITE_GA_TRACKINGID: i(`VITE_GA_TRACKINGID`),
      VITE_ENVIRONMENT: i(`VITE_ENVIRONMENT`),
    };
  }))();
}
export { l as n, c as t };
