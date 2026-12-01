'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { s as t, u as n } from './utils-Dql9EB1N.js';
import { a as r, c as i, s as a, t as o } from './forms-D2peIh7Y.js';
var s;
function c() {
  return (c = e(() => {
    s = (e) => (e?.trim() ?? ``).length > 0;
  }))();
}
var l,
  u,
  d,
  f,
  p,
  m,
  h,
  g,
  _,
  v,
  y,
  b,
  x,
  S,
  C,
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
  V;
function H() {
  return (H = e(() => {
    (i(),
      c(),
      (l = (e, t, n, r) =>
        typeof t == `string` && t ? t : typeof e == `string` && e ? n(e) : r),
      (u = `fixedDigits`),
      (d = `numbersOnly`),
      (f = `minValue`),
      (p = `maxValue`),
      (m = `decimalNumbersOnly`),
      (h = `postcode`),
      (g = `phone`),
      (_ = `email`),
      (v = `minEntered`),
      (y = `addressFormat`),
      (b = `allowedFormat`),
      (x = `nameAllowedFormat`),
      (S = `businessName`),
      (C = `noConsecutiveChars`),
      (w = `atLeastOneChar`),
      (T = `noConsecutivePuncuation`),
      (E = `numberWithinRange`),
      (D = `maxLength`),
      (O = `isRequired`),
      (k = !1),
      (A = /^[a-z]$/i),
      (j = (e, t) => {
        let n = ``,
          r = 0;
        for (let i of e) {
          if (!A.test(i)) {
            ((n = ``), (r = 0));
            continue;
          }
          let e = i.toLowerCase();
          if (((r = e === n ? r + 1 : 1), (n = e), r > t)) return !0;
        }
        return !1;
      }),
      (M = /^(?:\+61 ?|0)[2-47-8] ?\d{4} ?\d{4}$/),
      (N = /^1[38]00 ?\d{3} ?\d{3}$/),
      (P = /^13 ?\d{2} ?\d{2}$/),
      (F = /^(?:\+61 ?|0)4\d{2} ?\d{3} ?\d{3}$/),
      (I = [M, N, P, F]),
      (L = (e, t) => t.some((t) => t.test(e))),
      (R = (e) => {
        if (typeof e != `object` || !e || !(`schema` in e)) return !1;
        let t = e.schema;
        if (typeof t != `object` || !t || !(`spec` in t)) return !1;
        let n = t.spec;
        return (
          typeof n == `object` && !!n && `nullable` in n && n.nullable === !0
        );
      }),
      (z = (e) => (t, n) => {
        try {
          return t === null
            ? R(n)
            : t === void 0 || t === `` || (typeof t == `string` && e(t));
        } catch {
          return !1;
        }
      }),
      (B = () => {
        (o(r, S, function (e, t) {
          let n = l(
            e,
            t,
            (e) => `${e} contains invalid characters`,
            '${path} contains invalid characters',
          );
          return this.test(
            S,
            n,
            z(
              (e) =>
                /^[A-Za-z0-9!@#$%^&*()?;:=_\-/.,'{}| "]+$/.exec(e) !== null,
            ),
          );
        }),
          o(r, v, function (e, t, n) {
            let r = l(
              t,
              n,
              (t) => `${t} cannot be less than ${e} characters`,
              `\${path} cannot be less than ${e} characters`,
            );
            return this.test(
              v,
              r,
              z((t) => t.length >= e),
            );
          }),
          o(r, E, function (e, t, n, r) {
            let i = l(
              n,
              r,
              (n) => `${n} must be between ${e} and ${t}`,
              `\${path} must be between ${e} and ${t}`,
            );
            return this.test(
              E,
              i,
              z((n) => {
                let r = Number.parseFloat(n);
                return r >= e && r <= t;
              }),
            );
          }),
          o(r, D, function (e, t, n) {
            let r = l(
              t,
              n,
              (t) => `${t} cannot be greater than ${e} characters`,
              `\${path} cannot be greater than ${e} characters`,
            );
            return this.test(
              D,
              r,
              z((t) => t.length <= e),
            );
          }));
      }),
      (V = () => {
        if (k) return;
        ((k = !0),
          o(r, u, function (e, t, n) {
            let r = l(
              t,
              n,
              (t) => `${t} must be ${e} digits`,
              `\${path} must be ${e} digits`,
            );
            return this.test(
              u,
              r,
              z((t) => t.length === e && /^\d+$/.exec(t) !== null),
            );
          }),
          o(r, d, function (e, t) {
            let n = l(
              e,
              t,
              (e) => `${e} must only include numbers`,
              '${path} must only include numbers',
            );
            return this.test(
              d,
              n,
              z((e) => /^[\d\b]+$/.exec(e) !== null),
            );
          }),
          o(r, f, function (e, t, n) {
            let r = l(
              t,
              n,
              (t) => `${t} cannot be less than ${e} characters`,
              `\${path} cannot be less than ${e} characters`,
            );
            return this.test(
              f,
              r,
              z(
                (t) =>
                  /^[\d\b]+$/.exec(t) !== null && Number.parseInt(t, 10) >= e,
              ),
            );
          }),
          o(r, p, function (e, t, n) {
            let r = l(
              t,
              n,
              (t) => `${t} cannot be greater than ${e} characters`,
              `\${path} cannot be greater than ${e} characters`,
            );
            return this.test(
              p,
              r,
              z(
                (t) =>
                  /^[\d\b]+$/.exec(t) !== null && Number.parseInt(t, 10) <= e,
              ),
            );
          }),
          o(r, m, function (e, t) {
            let n = l(
              e,
              t,
              (e) => `${e} must only include numbers`,
              '${path} must only include numbers',
            );
            return this.test(
              m,
              n,
              z((e) => /^-?(?:\d+\.\d*|\d+)$/.exec(e) !== null),
            );
          }),
          o(r, h, function (e, t) {
            let n = l(
              e,
              t,
              (e) => `${e} is not a valid Australian postcode`,
              '${path} is not a valid Australian postcode',
            );
            return this.test(
              h,
              n,
              z((e) => {
                if (s(e)) {
                  let t = Number.parseInt(e, 10);
                  return (
                    !Number.isNaN(t) &&
                    e.length === 4 &&
                    ((t >= 200 && t <= 299) || (t >= 800 && t <= 9999))
                  );
                }
                return !0;
              }),
            );
          }),
          o(r, y, function (e, t) {
            let n = l(
              e,
              t,
              (e) => `${e} contains invalid characters`,
              '${path} contains invalid characters',
            );
            return this.test(
              y,
              n,
              z((e) => /^[\dA-Z '()/&,."-]*$/i.exec(e) !== null),
            );
          }),
          o(r, g, function (e, t, n) {
            let r =
                e === void 0 || !e
                  ? `is not a valid phone number`
                  : `is not a valid mobile number`,
              i = l(t, n, (e) => `${e} ${r}`, `\${path} ${r}`);
            return this.test(
              g,
              i,
              z((t) => (e === void 0 || !e ? L(t, I) : F.test(t))),
            );
          }));
        let e = new Set(
            "-!#$%&'*+/0123456789=?ABCDEFGHIJKLMNOPQRSTUVWXYZ^_abcdefghijklmnopqrstuvwxyz`{|}~",
          ),
          t = /^[a-zA-Z0-9-]+$/,
          n = (n) => {
            let r = n.indexOf(`@`);
            if (
              r < 1 ||
              n.includes(`@`, r + 1) ||
              n
                .slice(0, r)
                .split(`.`)
                .some(
                  (t) => t.length === 0 || Array.from(t).some((t) => !e.has(t)),
                )
            )
              return !1;
            let i = n.slice(r + 1).split(`.`);
            if (i.length < 2) return !1;
            let a = i.at(-1);
            return !a || a.length < 2 || !/^[a-zA-Z]/.test(a)
              ? !1
              : i.every(
                  (e) =>
                    e.length > 0 &&
                    e.length <= 63 &&
                    t.test(e) &&
                    !e.startsWith(`-`) &&
                    !e.endsWith(`-`),
                );
          };
        (o(r, _, function (e, t) {
          let r = l(
            e,
            t,
            (e) => `${e} is not a valid email address`,
            '${path} is not a valid email address',
          );
          return this.test(
            _,
            r,
            z((e) => n(e)),
          );
        }),
          o(r, T, function (e, t) {
            let n = l(
              e,
              t,
              (e) =>
                `${e} must not contain consecutive apostrophe, hyphen or space characters`,
              '${path} must not contain consecutive apostrophe, hyphen or space characters',
            );
            return this.test(
              T,
              n,
              z((e) => /([ '\u2019\u2013\u2014-])\1+/i.exec(e) === null),
            );
          }),
          o(r, w, function (e, t) {
            let n = l(
              e,
              t,
              (e) => `${e} must contain at least one letter`,
              '${path} must contain at least one letter',
            );
            return this.test(
              w,
              n,
              z((e) => /[a-z]/i.test(e)),
            );
          }),
          o(r, O, function (e, t) {
            let n = l(e, t, (e) => `${e} is required`, '${path} is required');
            return this.test(O, n, (e, t) => {
              try {
                return e === null
                  ? !1
                  : R(t)
                    ? !0
                    : e !== void 0 && e.trim() !== ``;
              } catch {
                return !1;
              }
            });
          }),
          o(r, C, function (e, t, n) {
            let r = e ?? 3;
            (r < 2 && (r = 2), --r);
            let i = l(
              t,
              n,
              (e) => `${e} cannot have more than ${r} repeating characters`,
              `\${path} cannot have more than ${r} repeating characters`,
            );
            return this.test(
              C,
              i,
              z((t) => {
                let n = e ?? 3;
                return (n < 2 && (n = 2), --n, !j(t, n));
              }),
            );
          }),
          o(r, b, function (e, t, n) {
            let r = l(
              t,
              n,
              (e) =>
                `${e} has invalid characters. Please use only letters, periods, numbers, and keyboard characters`,
              '${path} has invalid characters. Please use only letters, periods, numbers, and keyboard characters',
            );
            return this.test(
              b,
              r,
              z(
                (t) =>
                  (e !== void 0 && !e
                    ? /^[-–—0-9A-Za-z ‘.&#,]*$/
                    : /^[!-~\s\u2013\u2014\u2019\u2018\u201C\u201D]*$/
                  ).exec(t) !== null,
              ),
            );
          }),
          o(r, x, function (e, t, n) {
            let r = l(
              t,
              n,
              (e) =>
                `${e} has invalid characters. Please enter only valid characters, such as alphabet, space, apostrophe, or hyphen`,
              '${path} has invalid characters. Please enter only valid characters, such as alphabet, space, apostrophe, or hyphen',
            );
            return this.test(
              x,
              r,
              z(
                (t) =>
                  (e !== void 0 && !e
                    ? /^[-–—A-Za-z ‘]*$/
                    : /[0-9a-zA-Z$ :%,;*\u2013\u2014\u2019\u201C\u201D"@&?'#=~/\\_\-|(){}]$/
                  ).exec(t) !== null,
              ),
            );
          }),
          B());
      }));
  }))();
}
function U() {
  return (U = e(() => {
    (H(), V());
  }))();
}
var W, G, K, q, J, Y, X, Z, Q, $, ee, te, ne, re, ie;
function ae() {
  return (ae = e(() => {
    (U(),
      i(),
      t(),
      (W = (e) => e == null || (typeof e == `string` && e.trim() === ``)),
      (G = (e) => e instanceof Date || typeof e == `string`),
      (K = (e) => {
        if (W(e)) return !0;
        if (!G(e)) return !1;
        let t = n(e);
        return t ? t <= new Date(9999, 12, 31) : !1;
      }),
      (q = (e) =>
        r()
          .transform((e) => (typeof e == `string` ? e.trim() : ``))
          .default(``)
          .label(e)),
      (J = (e) =>
        r()
          .transform((e) => (typeof e == `string` ? e.trim() : ``))
          .required(`${e} is required`)
          .default(``)
          .label(e)
          .nullable()),
      (Y = () => (e) => K(e)),
      (X = (e) =>
        a()
          .test(
            `must be a valid date`,
            `The date entered must be a valid date in DD/MM/YYYY format.`,
            Y(),
          )
          .transform((e) => (W(e) ? void 0 : e))
          .label(e)
          .nullable()),
      (Z = /^[-a-zA-Z0-9@:%._+~#=]{2,256}$/),
      (Q = /^[-a-zA-Z0-9@:%_+.~#?&/=]*$/),
      ($ = /^[a-z]{2,6}$/),
      (ee = (e) => {
        if (e.startsWith(`.`) || e.endsWith(`.`)) return !1;
        let t = e;
        (t.startsWith(`http://`)
          ? (t = t.slice(7))
          : t.startsWith(`https://`) && (t = t.slice(8)),
          t.startsWith(`www.`) && (t = t.slice(4)));
        let n = t.search(/[/?&]/),
          r = n === -1 ? t : t.slice(0, n),
          i = n === -1 ? `` : t.slice(n),
          a = r.lastIndexOf(`.`),
          o = r.slice(0, a),
          s = r.slice(a + 1);
        return a >= 0 && Z.test(o) && $.test(s) && Q.test(i);
      }),
      (te = /^[0-9A-Za-z#'\-. $%!&?+:,/()@=^~*_`"{}[\]]+$/),
      (ne = /^[0-9A-Za-z#'\-. $%!&?+:,/()@=^~*_`"{}[\]<>\r\n]+$/),
      (re = (e, t = !0) =>
        r().test(`websiteUrl`, e, (e) =>
          e === void 0 || (t && e === ``) ? !0 : typeof e == `string` && ee(e),
        )),
      (ie = (e, t = !0) => (t ? J(e) : q(e)).maxLength(100).email()));
  }))();
}
export {
  q as a,
  re as c,
  c as d,
  X as i,
  U as l,
  ne as n,
  J as o,
  ae as r,
  te as s,
  ie as t,
  s as u,
};
