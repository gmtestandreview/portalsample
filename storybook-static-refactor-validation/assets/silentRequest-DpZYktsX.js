'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { b as t, m as n } from './auth-D86Cnsxy.js';
import { n as r, t as i } from './env-DlRr8fbY.js';
var a, o;
function s() {
  return (s = e(() => {
    (n(),
      t(),
      r(),
      i.VITE_B2C_REDIRECT_URL,
      i.VITE_B2C_CLIENTID,
      i.VITE_B2C_AUTHORITY,
      i.VITE_B2C_KNOWN_AUTHORITIES,
      i.VITE_B2C_POST_LOGOUT_REDIRECT_URL,
      (a = [
        i.VITE_B2C_READ_SCOPE || ``,
        i.VITE_B2C_USER_IMPERSONATION_SCOPE || ``,
      ]),
      (o = { scopes: a }));
  }))();
}
var c;
function l() {
  return (l = e(() => {
    (s(), (c = (e) => ({ ...o, ...(e ? { account: e } : {}) })));
  }))();
}
export { c as n, l as t };
