'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
function t(e) {
  return e
    .toString()
    .trim()
    .replace(/[A-Za-z0-9\u00C0-\u00FF]+[^\s-]*/g, (e, t, n) =>
      t > 0 &&
      t + e.length !== n.length &&
      e.search(o) > -1 &&
      n.charAt(t - 2) !== `:` &&
      (n.charAt(t + e.length) !== `-` || n.charAt(t - 1) === `-`) &&
      n.charAt(t - 1).search(/[^\s-]/) < 0
        ? e.toLowerCase()
        : e.substr(1).search(/[A-Z]|\../) > -1
          ? e
          : e.charAt(0).toUpperCase() + e.substr(1),
    );
}
function n(e) {
  return typeof e == `string` && e.indexOf(`@`) !== -1;
}
function r(e) {
  return n(e)
    ? (console.warn(`This arg looks like an email address, redacting.`), s)
    : e;
}
function i(e = ``, n = !0, i = !0) {
  let a = e || ``;
  return (n && (a = t(e)), i && (a = r(a)), a);
}
var a, o, s, c, l, u;
function d() {
  return (d = e(() => {
    ((a = (...e) => {
      typeof window < `u` &&
        (window.gtag === void 0 &&
          ((window.dataLayer = window.dataLayer || []),
          (window.gtag = function () {
            window.dataLayer.push(arguments);
          })),
        window.gtag(...e));
    }),
      (o =
        /^(a|an|and|as|at|but|by|en|for|if|in|nor|of|on|or|per|the|to|vs?\.?|via)$/i),
      (s = `REDACTED (Potential Email Address)`),
      (c = class {
        isInitialized;
        _testMode;
        _currentMeasurementId;
        _hasLoadedGA;
        _isQueuing;
        _queueGtag;
        constructor() {
          this.reset();
        }
        reset = () => {
          ((this.isInitialized = !1),
            (this._testMode = !1),
            (this._currentMeasurementId = ``),
            (this._hasLoadedGA = !1),
            (this._isQueuing = !1),
            (this._queueGtag = []));
        };
        _gtag = (...e) => {
          this._testMode || this._isQueuing ? this._queueGtag.push(e) : a(...e);
        };
        gtag(...e) {
          this._gtag(...e);
        }
        _loadGA = (e, t, n = `https://www.googletagmanager.com/gtag/js`) => {
          if (
            typeof window < `u` &&
            typeof document < `u` &&
            !this._hasLoadedGA
          ) {
            let r = document.createElement(`script`);
            ((r.async = !0),
              (r.src = `${n}?id=${e}`),
              t && r.setAttribute(`nonce`, t),
              document.body.appendChild(r),
              (window.dataLayer = window.dataLayer || []),
              (window.gtag = function () {
                window.dataLayer.push(arguments);
              }),
              (this._hasLoadedGA = !0));
          }
        };
        _toGtagOptions = (e) => {
          if (!e) return;
          let t = {
            cookieUpdate: `cookie_update`,
            cookieExpires: `cookie_expires`,
            cookieDomain: `cookie_domain`,
            cookieFlags: `cookie_flags`,
            userId: `user_id`,
            clientId: `client_id`,
            anonymizeIp: `anonymize_ip`,
            contentGroup1: `content_group1`,
            contentGroup2: `content_group2`,
            contentGroup3: `content_group3`,
            contentGroup4: `content_group4`,
            contentGroup5: `content_group5`,
            allowAdFeatures: `allow_google_signals`,
            allowAdPersonalizationSignals: `allow_ad_personalization_signals`,
            nonInteraction: `non_interaction`,
            page: `page_path`,
            hitCallback: `event_callback`,
          };
          return Object.entries(e).reduce(
            (e, [n, r]) => (t[n] ? (e[t[n]] = r) : (e[n] = r), e),
            {},
          );
        };
        initialize = (e, t = {}) => {
          if (!e) throw Error(`Require GA_MEASUREMENT_ID`);
          let n = typeof e == `string` ? [{ trackingId: e }] : e;
          this._currentMeasurementId = n[0].trackingId;
          let {
            gaOptions: r,
            gtagOptions: i,
            nonce: a,
            testMode: o = !1,
            gtagUrl: s,
          } = t;
          if (
            ((this._testMode = o),
            o || this._loadGA(this._currentMeasurementId, a, s),
            this.isInitialized ||
              (this._gtag(`js`, new Date()),
              n.forEach((e) => {
                let t = {
                  ...this._toGtagOptions({ ...r, ...e.gaOptions }),
                  ...i,
                  ...e.gtagOptions,
                };
                Object.keys(t).length
                  ? this._gtag(`config`, e.trackingId, t)
                  : this._gtag(`config`, e.trackingId);
              })),
            (this.isInitialized = !0),
            !o)
          ) {
            let e = [...this._queueGtag];
            for (this._queueGtag = [], this._isQueuing = !1; e.length;) {
              let t = e.shift();
              (this._gtag(...t), t[0] === `get` && (this._isQueuing = !0));
            }
          }
        };
        set = (e) => {
          e
            ? typeof e == `object`
              ? (Object.keys(e).length === 0 &&
                  console.warn('empty `fieldsObject` given to .set()'),
                this._gaCommand(`set`, e))
              : console.warn('Expected `fieldsObject` arg to be an Object')
            : console.warn('`fieldsObject` is required in .set()');
        };
        _gaCommandSendEvent = (e, t, n, r, i) => {
          this._gtag(`event`, t, {
            event_category: e,
            event_label: n,
            value: r,
            ...(i && { non_interaction: i.nonInteraction }),
            ...this._toGtagOptions(i),
          });
        };
        _gaCommandSendEventParameters = (...e) => {
          if (typeof e[0] == `string`) this._gaCommandSendEvent(...e.slice(1));
          else {
            let {
              eventCategory: t,
              eventAction: n,
              eventLabel: r,
              eventValue: i,
              hitType: a,
              ...o
            } = e[0];
            this._gaCommandSendEvent(t, n, r, i, o);
          }
        };
        _gaCommandSendTiming = (e, t, n, r) => {
          this._gtag(`event`, `timing_complete`, {
            name: t,
            value: n,
            event_category: e,
            event_label: r,
          });
        };
        _gaCommandSendPageview = (e, t) => {
          if (t && Object.keys(t).length) {
            let { title: n, location: r, ...i } = this._toGtagOptions(t) || {};
            this._gtag(`event`, `page_view`, {
              ...(e && { page_path: e }),
              ...(n && { page_title: n }),
              ...(r && { page_location: r }),
              ...i,
            });
          } else
            e
              ? this._gtag(`event`, `page_view`, { page_path: e })
              : this._gtag(`event`, `page_view`);
        };
        _gaCommandSendPageviewParameters = (...e) => {
          if (typeof e[0] == `string`)
            this._gaCommandSendPageview(...e.slice(1));
          else {
            let { page: t, hitType: n, ...r } = e[0];
            this._gaCommandSendPageview(t, r);
          }
        };
        _gaCommandSend = (...e) => {
          let t = typeof e[0] == `string` ? e[0] : e[0].hitType;
          switch (t) {
            case `event`:
              this._gaCommandSendEventParameters(...e);
              break;
            case `pageview`:
              this._gaCommandSendPageviewParameters(...e);
              break;
            case `timing`:
              this._gaCommandSendTiming(...e.slice(1));
              break;
            case `screenview`:
            case `transaction`:
            case `item`:
            case `social`:
            case `exception`:
              console.warn(`Unsupported send command: ${t}`);
              break;
            default:
              console.warn(`Send command doesn't exist: ${t}`);
          }
        };
        _gaCommandSet = (...e) => {
          (typeof e[0] == `string` && (e[0] = { [e[0]]: e[1] }),
            this._gtag(`set`, this._toGtagOptions(e[0])));
        };
        _gaCommand = (e, ...t) => {
          switch (e) {
            case `send`:
              this._gaCommandSend(...t);
              break;
            case `set`:
              this._gaCommandSet(...t);
              break;
            default:
              console.warn(`Command doesn't exist: ${e}`);
          }
        };
        ga = (...e) => {
          if (typeof e[0] == `string`) this._gaCommand(...e);
          else {
            let [t] = e;
            (this._gtag(`get`, this._currentMeasurementId, `client_id`, (e) => {
              this._isQueuing = !1;
              let n = this._queueGtag;
              for (
                t({
                  get: (t) =>
                    t === `clientId`
                      ? e
                      : t === `trackingId`
                        ? this._currentMeasurementId
                        : t === `apiVersion`
                          ? `1`
                          : void 0,
                });
                n.length;
              ) {
                let e = n.shift();
                this._gtag(...e);
              }
            }),
              (this._isQueuing = !0));
          }
          return this.ga;
        };
        event = (e, t) => {
          if (typeof e == `string`)
            this._gtag(`event`, e, this._toGtagOptions(t));
          else {
            let {
              action: t,
              category: n,
              label: r,
              value: a,
              nonInteraction: o,
              transport: s,
            } = e;
            if (!n || !t) {
              console.warn(
                `args.category AND args.action are required in event()`,
              );
              return;
            }
            let c = {
              hitType: `event`,
              eventCategory: i(n),
              eventAction: i(t),
            };
            (r && (c.eventLabel = i(r)),
              a !== void 0 &&
                (typeof a == `number`
                  ? (c.eventValue = a)
                  : console.warn('Expected `args.value` arg to be a Number.')),
              o !== void 0 &&
                (typeof o == `boolean`
                  ? (c.nonInteraction = o)
                  : console.warn('`args.nonInteraction` must be a boolean.')),
              s !== void 0 &&
                (typeof s == `string`
                  ? ([`beacon`, `xhr`, `image`].indexOf(s) === -1 &&
                      console.warn(
                        '`args.transport` must be either one of these values: `beacon`, `xhr` or `image`',
                      ),
                    (c.transport = s))
                  : console.warn('`args.transport` must be a string.')),
              this._gaCommand(`send`, c));
          }
        };
        send = (e) => {
          this._gaCommand(`send`, e);
        };
      }),
      (l = new c()),
      (u = l));
  }))();
}
export { u as n, d as t };
