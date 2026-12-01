'use client';
import { n as e, o as t } from './rolldown-runtime-DDwgbJsN.js';
import { y as n } from './react-runtime-CRRwjgl8.js';
var r, i, a, o, s;
function c() {
  return (c = e(() => {
    ((r = `openid`),
      (i = `profile`),
      (a = `offline_access`),
      (o = [r, i, a]),
      [...o],
      (s = {
        ACCESS_TOKEN: `access_token`,
        XMS_CC: `xms_cc`,
        ID_TOKEN: `id_token`,
        SIGNIN_STATE: `signin_state`,
        LOGIN_HINT: `login_hint`,
        TENANT_REGION_SUB_SCOPE: `tenant_region_sub_scope`,
      }));
  }))();
}
function ee(e) {
  return `See https://aka.ms/msal.js.errors#${e} for details`;
}
var l;
function u() {
  return (u = e(() => {
    l = class e extends Error {
      constructor(t, n, r, i) {
        let a = r || (t ? ee(t) : ``),
          o = a ? `${t}: ${a}` : t;
        (super(o),
          Object.setPrototypeOf(this, e.prototype),
          (this.errorCode = t || ``),
          (this.errorMessage = a || ``),
          (this.subError = i || ``),
          (this.correlationId = n),
          (this.name = `AuthError`));
      }
    };
  }))();
}
function d() {
  return (d = e(() => {
    u();
  }))();
}
function f() {
  return (f = e(() => {}))();
}
function te() {
  return (te = e(() => {
    (c(), d(), f(), s.SIGNIN_STATE, s.LOGIN_HINT, s.TENANT_REGION_SUB_SCOPE);
  }))();
}
function ne(e, t) {
  (g.delete(e), g.set(e, t));
}
function re(e, t) {
  let n = Date.now(),
    r = g.get(e);
  if (r) ne(e, r);
  else if (((r = { logs: [], firstEventTime: n }), g.set(e, r), g.size > m)) {
    let e = g.keys().next().value;
    e !== void 0 && g.delete(e);
  }
  (r.logs.push({ ...t, milliseconds: n - r.firstEventTime }),
    r.logs.length > h && r.logs.shift());
}
function ie(e) {
  if (e.length < 6 || (e.length > 6 && e[6] !== ` `)) return null;
  for (let t = 0; t < 6; t++) {
    let n = e[t];
    if (
      !(
        (n >= `a` && n <= `z`) ||
        (n >= `A` && n <= `Z`) ||
        (n >= `0` && n <= `9`)
      )
    )
      return null;
  }
  return e.substring(0, 6);
}
var p, m, h, g, _;
function v() {
  return (v = e(() => {
    ((function (e) {
      ((e[(e.Error = 0)] = `Error`),
        (e[(e.Warning = 1)] = `Warning`),
        (e[(e.Info = 2)] = `Info`),
        (e[(e.Verbose = 3)] = `Verbose`),
        (e[(e.Trace = 4)] = `Trace`));
    })((p ||= {})),
      (m = 50),
      (h = 500),
      (g = new Map()),
      (_ = class e {
        constructor(t, n, r) {
          this.level = p.Info;
          let i = () => {},
            a = t || e.createDefaultLoggerOptions();
          ((this.localCallback = a.loggerCallback || i),
            (this.piiLoggingEnabled = a.piiLoggingEnabled || !1),
            (this.level = typeof a.logLevel == `number` ? a.logLevel : p.Info),
            (this.packageName = n || ``),
            (this.packageVersion = r || ``));
        }
        static createDefaultLoggerOptions() {
          return {
            loggerCallback: () => {},
            piiLoggingEnabled: !1,
            logLevel: p.Info,
          };
        }
        clone(t, n) {
          return new e(
            {
              loggerCallback: this.localCallback,
              piiLoggingEnabled: this.piiLoggingEnabled,
              logLevel: this.level,
            },
            t,
            n,
          );
        }
        logMessage(e, t) {
          let n = t.correlationId,
            r = ie(e);
          if (
            (r &&
              re(n, {
                hash: r,
                level: t.logLevel,
                containsPii: t.containsPii || !1,
                milliseconds: 0,
              }),
            t.logLevel > this.level ||
              (!this.piiLoggingEnabled && t.containsPii))
          )
            return;
          let i = `[${new Date().toUTCString()}] : [${n}] : ${this.packageName}@${this.packageVersion} : ${p[t.logLevel]} - ${e}`;
          this.executeCallback(t.logLevel, i, t.containsPii || !1);
        }
        executeCallback(e, t, n) {
          this.localCallback && this.localCallback(e, t, n);
        }
        error(e, t) {
          this.logMessage(e, {
            logLevel: p.Error,
            containsPii: !1,
            correlationId: t,
          });
        }
        errorPii(e, t) {
          this.logMessage(e, {
            logLevel: p.Error,
            containsPii: !0,
            correlationId: t,
          });
        }
        warning(e, t) {
          this.logMessage(e, {
            logLevel: p.Warning,
            containsPii: !1,
            correlationId: t,
          });
        }
        warningPii(e, t) {
          this.logMessage(e, {
            logLevel: p.Warning,
            containsPii: !0,
            correlationId: t,
          });
        }
        info(e, t) {
          this.logMessage(e, {
            logLevel: p.Info,
            containsPii: !1,
            correlationId: t,
          });
        }
        infoPii(e, t) {
          this.logMessage(e, {
            logLevel: p.Info,
            containsPii: !0,
            correlationId: t,
          });
        }
        verbose(e, t) {
          this.logMessage(e, {
            logLevel: p.Verbose,
            containsPii: !1,
            correlationId: t,
          });
        }
        verbosePii(e, t) {
          this.logMessage(e, {
            logLevel: p.Verbose,
            containsPii: !0,
            correlationId: t,
          });
        }
        trace(e, t) {
          this.logMessage(e, {
            logLevel: p.Trace,
            containsPii: !1,
            correlationId: t,
          });
        }
        tracePii(e, t) {
          this.logMessage(e, {
            logLevel: p.Trace,
            containsPii: !0,
            correlationId: t,
          });
        }
        isPiiLoggingEnabled() {
          return this.piiLoggingEnabled || !1;
        }
      }));
  }))();
}
function ae(e) {
  return `See https://aka.ms/msal.js.errors#${e} for details`;
}
function y() {
  return (y = e(() => {}))();
}
var oe, b, x;
function S() {
  return (S = e(() => {
    (c(),
      (function (e) {
        ((e.Redirect = `redirect`),
          (e.Popup = `popup`),
          (e.Silent = `silent`),
          (e.None = `none`));
      })((oe ||= {})),
      (b = {
        Startup: `startup`,
        Logout: `logout`,
        AcquireToken: `acquireToken`,
        HandleRedirect: `handleRedirect`,
        None: `none`,
      }),
      (x = {
        Default: 0,
        AccessToken: 1,
        AccessTokenAndRefreshToken: 2,
        RefreshToken: 3,
        RefreshTokenAndNetwork: 4,
        Skip: 5,
      }),
      x.Default,
      x.Skip,
      x.RefreshTokenAndNetwork);
  }))();
}
function C(e, t) {
  return new w(e, t, ae(e));
}
var w;
function T() {
  return (T = e(() => {
    (u(),
      y(),
      (w = class e extends l {
        constructor(t, n, r) {
          (super(t, n, r),
            (this.name = `BrowserConfigurationAuthError`),
            Object.setPrototypeOf(this, e.prototype));
        }
      }));
  }))();
}
var E;
function se() {
  return (se = e(() => {
    E = `stubbed_public_client_application_called`;
  }))();
}
function ce() {
  return window.parent !== window;
}
function D() {
  return (D = e(() => {
    te();
  }))();
}
var O;
function k() {
  return (k = e(() => {
    O = {
      INITIALIZE_START: `msal:initializeStart`,
      INITIALIZE_END: `msal:initializeEnd`,
      ACTIVE_ACCOUNT_CHANGED: `msal:activeAccountChanged`,
      LOGIN_SUCCESS: `msal:loginSuccess`,
      ACQUIRE_TOKEN_START: `msal:acquireTokenStart`,
      BROKERED_REQUEST_START: `msal:brokeredRequestStart`,
      ACQUIRE_TOKEN_SUCCESS: `msal:acquireTokenSuccess`,
      BROKERED_REQUEST_SUCCESS: `msal:brokeredRequestSuccess`,
      ACQUIRE_TOKEN_FAILURE: `msal:acquireTokenFailure`,
      BROKERED_REQUEST_FAILURE: `msal:brokeredRequestFailure`,
      ACQUIRE_TOKEN_NETWORK_START: `msal:acquireTokenFromNetworkStart`,
      HANDLE_REDIRECT_START: `msal:handleRedirectStart`,
      HANDLE_REDIRECT_END: `msal:handleRedirectEnd`,
      POPUP_OPENED: `msal:popupOpened`,
      LOGOUT_START: `msal:logoutStart`,
      LOGOUT_SUCCESS: `msal:logoutSuccess`,
      LOGOUT_FAILURE: `msal:logoutFailure`,
      LOGOUT_END: `msal:logoutEnd`,
      RESTORE_FROM_BFCACHE: `msal:restoreFromBFCache`,
      BROKER_CONNECTION_ESTABLISHED: `msal:brokerConnectionEstablished`,
    };
  }))();
}
var A;
function j() {
  return (j = e(() => {
    (T(),
      se(),
      (A = {
        initialize: () => Promise.reject(C(E, ``)),
        acquireTokenPopup: () => Promise.reject(C(E, ``)),
        acquireTokenRedirect: () => Promise.reject(C(E, ``)),
        acquireTokenSilent: () => Promise.reject(C(E, ``)),
        acquireTokenByCode: () => Promise.reject(C(E, ``)),
        getAllAccounts: () => [],
        getAccount: () => null,
        handleRedirectPromise: () => Promise.reject(C(E, ``)),
        loginPopup: () => Promise.reject(C(E, ``)),
        loginRedirect: () => Promise.reject(C(E, ``)),
        logoutRedirect: () => Promise.reject(C(E, ``)),
        logoutPopup: () => Promise.reject(C(E, ``)),
        ssoSilent: () => Promise.reject(C(E, ``)),
        addEventCallback: () => null,
        removeEventCallback: () => {},
        addPerformanceCallback: () => ``,
        removePerformanceCallback: () => !1,
        getLogger: () => {
          throw C(E, ``);
        },
        setLogger: () => {},
        setActiveAccount: () => {},
        getActiveAccount: () => null,
        initializeWrapperLibrary: () => {},
        setNavigationClient: () => {},
        getConfiguration: () => {
          throw C(E, ``);
        },
        hydrateCache: () => Promise.reject(C(E, ``)),
        clearCache: () => Promise.reject(C(E, ``)),
      }));
  }))();
}
var M, N, P;
function F() {
  return (F = e(() => {
    ((M = t(n(), 1)),
      v(),
      S(),
      j(),
      (N = {
        instance: A,
        inProgress: b.None,
        accounts: [],
        logger: new _({}),
      }),
      (P = M.createContext(N)),
      P.Consumer);
  }))();
}
function I(e, t) {
  return typeof e == `function` ? e(t) : e;
}
function L(e, t) {
  return (
    (e.length > 0 &&
      (t.homeAccountId || t.localAccountId || t.username) &&
      e.filter(
        (e) =>
          !(
            (t.username &&
              t.username.toLowerCase() !== e.username.toLowerCase()) ||
            (t.homeAccountId &&
              t.homeAccountId.toLowerCase() !==
                e.homeAccountId.toLowerCase()) ||
            (t.localAccountId &&
              t.localAccountId.toLowerCase() !== e.localAccountId.toLowerCase())
          ),
      )[0]) ||
    null
  );
}
function R() {
  return (R = e(() => {
    (n(), F());
  }))();
}
var z, B;
function V() {
  return (V = e(() => {
    ((z = n()), F(), (B = () => (0, z.useContext)(P)));
  }))();
}
function le(e, t) {
  return t && (t.username || t.homeAccountId || t.localAccountId)
    ? !!L(e, t)
    : e.length > 0;
}
function H(e) {
  let { accounts: t, inProgress: n } = B();
  return (0, U.useMemo)(() => n !== b.Startup && le(t, e), [t, n, e]);
}
var U;
function W() {
  return (W = e(() => {
    ((U = n()), V(), S());
  }))();
}
function ue({ username: e, homeAccountId: t, localAccountId: n, children: r }) {
  let i = B();
  return H(
    (0, G.useMemo)(
      () => ({ username: e, homeAccountId: t, localAccountId: n }),
      [e, t, n],
    ),
  ) && i.inProgress !== b.Startup
    ? G.createElement(G.Fragment, null, I(r, i))
    : null;
}
var G;
function K() {
  return (K = e(() => {
    ((G = t(n(), 1)), V(), W(), S());
  }))();
}
function de({ username: e, homeAccountId: t, localAccountId: n, children: r }) {
  let i = B();
  return !H(
    (0, q.useMemo)(
      () => ({ username: e, homeAccountId: t, localAccountId: n }),
      [e, t, n],
    ),
  ) &&
    i.inProgress !== b.Startup &&
    i.inProgress !== b.HandleRedirect
    ? q.createElement(q.Fragment, null, I(r, i))
    : null;
}
var q;
function J() {
  return (J = e(() => {
    ((q = t(n(), 1)), V(), W(), S());
  }))();
}
function Y(e, t) {
  return !t || (!t.homeAccountId && !t.localAccountId && !t.username)
    ? e.getActiveAccount()
    : L(e.getAllAccounts(), t);
}
function fe(e, t) {
  if (!e || !t) return !1;
  let n = e.idTokenClaims || {},
    r = t.idTokenClaims || {},
    i = n.iat === r.iat && n.nonce === r.nonce;
  return (
    e.homeAccountId === t.homeAccountId &&
    e.localAccountId === t.localAccountId &&
    e.username === t.username &&
    e.tenantId === t.tenantId &&
    e.environment === t.environment &&
    e.nativeAccountId === t.nativeAccountId &&
    i
  );
}
function pe(e) {
  let { instance: t, inProgress: n, logger: r } = B(),
    [i, a] = (0, X.useState)(() => (n === b.Startup ? null : Y(t, e))),
    o = (0, X.useCallback)(() => {
      let n = Y(t, e);
      a((e) =>
        fe(e, n) ? e : (r.info(`useAccount - Updating account`, ``), n),
      );
    }, [e, t, r]);
  return (
    (0, X.useEffect)(() => {
      n !== b.Startup && o();
      let e = t.addEventCallback((e) => {
        (e.eventType === O.ACTIVE_ACCOUNT_CHANGED ||
          (e.eventType === O.LOGIN_SUCCESS &&
            e.interactionType === oe.Silent)) &&
          o();
      });
      return () => {
        e && t.removeEventCallback(e);
      };
    }, [o, n, t]),
    i
  );
}
var X;
function Z() {
  return (Z = e(() => {
    ((X = n()), S(), k(), V());
  }))();
}
function Q() {
  return (Q = e(() => {
    (n(), W(), V(), Z());
  }))();
}
function me() {
  return (me = e(() => {
    (n(), V(), Q(), W());
  }))();
}
function he() {
  return (he = e(() => {
    (n(), V());
  }))();
}
function $() {
  return ($ = e(() => {
    (F(), R(), K(), J(), me(), he(), V(), Z(), W(), Q());
  }))();
}
export {
  S as _,
  J as a,
  v as b,
  W as c,
  B as d,
  P as f,
  b as g,
  ce as h,
  de as i,
  H as l,
  D as m,
  Z as n,
  ue as o,
  F as p,
  pe as r,
  K as s,
  $ as t,
  V as u,
  p as v,
  _ as y,
};
