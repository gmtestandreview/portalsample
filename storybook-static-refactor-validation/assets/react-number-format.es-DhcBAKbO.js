'use client';
import { n as e, o as t } from './rolldown-runtime-DDwgbJsN.js';
import { y as n } from './react-runtime-CRRwjgl8.js';
function r(e, t) {
  var n = {};
  for (var r in e)
    Object.prototype.hasOwnProperty.call(e, r) &&
      t.indexOf(r) < 0 &&
      (n[r] = e[r]);
  if (e != null && typeof Object.getOwnPropertySymbols == `function`)
    for (var i = 0, r = Object.getOwnPropertySymbols(e); i < r.length; i++)
      t.indexOf(r[i]) < 0 &&
        Object.prototype.propertyIsEnumerable.call(e, r[i]) &&
        (n[r[i]] = e[r[i]]);
  return n;
}
function i() {}
function a(e) {
  var t,
    n = void 0;
  return function () {
    for (var r = [], i = arguments.length; i--;) r[i] = arguments[i];
    return (
      (t &&
        r.length === t.length &&
        r.every(function (e, n) {
          return e === t[n];
        })) ||
        ((t = r), (n = e.apply(void 0, r))),
      n
    );
  };
}
function o(e) {
  return !!(e || ``).match(/\d/);
}
function s(e) {
  return e == null;
}
function c(e) {
  return typeof e == `number` && isNaN(e);
}
function l(e) {
  return s(e) || c(e) || (typeof e == `number` && !isFinite(e));
}
function u(e) {
  return e.replace(/[-[\]/{}()*+?.\\^$|]/g, `\\$&`);
}
function d(e) {
  switch (e) {
    case `lakh`:
      return /(\d+?)(?=(\d\d)+(\d)(?!\d))(\.\d+)?/g;
    case `wan`:
      return /(\d)(?=(\d{4})+(?!\d))/g;
    default:
      return /(\d)(?=(\d{3})+(?!\d))/g;
  }
}
function f(e, t, n) {
  var r = d(n),
    i = e.search(/[1-9]/);
  return (
    (i = i === -1 ? e.length : i),
    e.substring(0, i) + e.substring(i, e.length).replace(r, `$1` + t)
  );
}
function p(e) {
  var t = (0, Y.useRef)(e);
  return (
    (t.current = e),
    (0, Y.useRef)(function () {
      for (var e = [], n = arguments.length; n--;) e[n] = arguments[n];
      return t.current.apply(t, e);
    }).current
  );
}
function m(e, t) {
  t === void 0 && (t = !0);
  var n = e[0] === `-`,
    r = n && t;
  e = e.replace(`-`, ``);
  var i = e.split(`.`);
  return {
    beforeDecimal: i[0],
    afterDecimal: i[1] || ``,
    hasNegation: n,
    addNegation: r,
  };
}
function h(e) {
  if (!e) return e;
  var t = e[0] === `-`;
  t && (e = e.substring(1, e.length));
  var n = e.split(`.`),
    r = n[0].replace(/^0+/, ``) || `0`,
    i = n[1] || ``;
  return (t ? `-` : ``) + r + (i ? `.` + i : ``);
}
function g(e, t, n) {
  for (var r = ``, i = n ? `0` : ``, a = 0; a <= t - 1; a++) r += e[a] || i;
  return r;
}
function _(e, t) {
  return Array(t + 1).join(e);
}
function v(e) {
  var t = e + ``,
    n = t[0] === `-` ? `-` : ``;
  n && (t = t.substring(1));
  var r = t.split(/[eE]/g),
    i = r[0],
    a = r[1];
  if (((a = Number(a)), !a)) return n + i;
  i = i.replace(`.`, ``);
  var o = 1 + a,
    s = i.length;
  return (
    o < 0
      ? (i = `0.` + _(`0`, Math.abs(o)) + i)
      : o >= s
        ? (i += _(`0`, o - s))
        : (i = (i.substring(0, o) || `0`) + `.` + i.substring(o)),
    n + i
  );
}
function y(e, t, n) {
  if ([``, `-`].indexOf(e) !== -1) return e;
  var r = (e.indexOf(`.`) !== -1 || n) && t,
    i = m(e),
    a = i.beforeDecimal,
    o = i.afterDecimal,
    s = i.hasNegation,
    c = parseFloat(`0.` + (o || `0`)),
    l = (o.length <= t ? `0.` + o : c.toFixed(t)).split(`.`),
    u = a;
  a &&
    Number(l[0]) &&
    (u = a
      .split(``)
      .reverse()
      .reduce(function (e, t, n) {
        return e.length > n
          ? (Number(e[0]) + Number(t)).toString() + e.substring(1, e.length)
          : t + e;
      }, l[0]));
  var d = g(l[1] || ``, t, n),
    f = s ? `-` : ``,
    p = r ? `.` : ``;
  return `` + f + u + p + d;
}
function b(e, t) {
  if (((e.value = e.value), e !== null)) {
    if (e.createTextRange) {
      var n = e.createTextRange();
      return (n.move(`character`, t), n.select(), !0);
    }
    return e.selectionStart || e.selectionStart === 0
      ? (e.focus(), e.setSelectionRange(t, t), !0)
      : (e.focus(), !1);
  }
}
function x(e, t, n) {
  return Math.min(Math.max(e, t), n);
}
function S(e) {
  return Math.max(e.selectionStart, e.selectionEnd);
}
function C() {
  return (
    typeof navigator < `u` &&
    !(navigator.platform && /iPhone|iPod/.test(navigator.platform))
  );
}
function w(e) {
  return {
    from: { start: 0, end: 0 },
    to: { start: 0, end: e.length },
    lastValue: ``,
  };
}
function T(e, t) {
  return (e === void 0 && (e = ` `), typeof e == `string` ? e : e[t] || ` `);
}
function E(e) {
  var t = e.currentValue,
    n = e.formattedValue,
    r = e.currentValueIndex,
    i = e.formattedValueIndex;
  return t[r] === n[i];
}
function D(e, t, n, r, i, a, o) {
  o === void 0 && (o = E);
  var s = i.findIndex(function (e) {
      return e;
    }),
    c = e.slice(0, s);
  !t && !n.startsWith(c) && ((t = c), (n = c + n), (r += c.length));
  for (
    var l = n.length, u = e.length, d = {}, f = Array(l), p = 0;
    p < l;
    p++
  ) {
    f[p] = -1;
    for (var m = 0, h = u; m < h; m++)
      if (
        o({
          currentValue: n,
          lastValue: t,
          formattedValue: e,
          currentValueIndex: p,
          formattedValueIndex: m,
        }) &&
        d[m] !== !0
      ) {
        ((f[p] = m), (d[m] = !0));
        break;
      }
  }
  for (var g = r; g < l && (f[g] === -1 || !a(n[g]));) g++;
  var _ = g === l || f[g] === -1 ? u : f[g];
  for (g = r - 1; g > 0 && f[g] === -1;) g--;
  var v = g === -1 || f[g] === -1 ? 0 : f[g] + 1;
  return v > _ ? _ : r - v < _ - r ? v : _;
}
function O(e, t, n, r) {
  var i = e.length;
  if (((t = x(t, 0, i)), r === `left`)) {
    for (; t >= 0 && !n[t];) t--;
    t === -1 && (t = n.indexOf(!0));
  } else {
    for (; t <= i && !n[t];) t++;
    t > i && (t = n.lastIndexOf(!0));
  }
  return (t === -1 && (t = i), t);
}
function k(e) {
  for (
    var t = Array.from({ length: e.length + 1 }).map(function () {
        return !0;
      }),
      n = 0,
      r = t.length;
    n < r;
    n++
  )
    t[n] = !!(o(e[n]) || o(e[n - 1]));
  return t;
}
function A(e, t, n, r, a, o) {
  o === void 0 && (o = i);
  var c = p(function (e, t) {
      var n, i;
      return (
        l(e)
          ? ((i = ``), (n = ``))
          : typeof e == `number` || t
            ? ((i = typeof e == `number` ? v(e) : e), (n = r(i)))
            : ((i = a(e, void 0)), (n = r(i))),
        { formattedValue: n, numAsString: i }
      );
    }),
    u = (0, Y.useState)(function () {
      return c(s(e) ? t : e, n);
    }),
    d = u[0],
    f = u[1],
    m = p(function (e, t) {
      (e.formattedValue !== d.formattedValue &&
        f({ formattedValue: e.formattedValue, numAsString: e.value }),
        o(e, t));
    }),
    h = e,
    g = n;
  s(e) && ((h = d.numAsString), (g = !0));
  var _ = c(h, g);
  return (
    (0, Y.useMemo)(
      function () {
        f(_);
      },
      [_.formattedValue],
    ),
    (0, Y.useEffect)(function () {
      if (!s(t) && s(e) && d.formattedValue !== ``) {
        var n = parseFloat(d.numAsString);
        m(
          {
            formattedValue: d.formattedValue,
            value: d.numAsString,
            floatValue: isNaN(n) ? void 0 : n,
          },
          { event: void 0, source: X.props },
        );
      }
    }, []),
    [d, m]
  );
}
function j(e) {
  return e.replace(/[^0-9]/g, ``);
}
function M(e) {
  return e;
}
function N(e) {
  var t = e.type;
  t === void 0 && (t = `text`);
  var n = e.displayType;
  n === void 0 && (n = `input`);
  var a = e.customInput,
    s = e.renderText,
    c = e.getInputRef,
    l = e.format;
  l === void 0 && (l = M);
  var u = e.removeFormatting;
  u === void 0 && (u = j);
  var d = e.defaultValue,
    f = e.valueIsNumericString,
    p = e.onValueChange,
    m = e.isAllowed,
    h = e.onChange;
  h === void 0 && (h = i);
  var g = e.onKeyDown;
  g === void 0 && (g = i);
  var _ = e.onMouseUp;
  _ === void 0 && (_ = i);
  var v = e.onFocus;
  v === void 0 && (v = i);
  var y = e.onBlur;
  y === void 0 && (y = i);
  var x = e.value,
    w = e.getCaretBoundary;
  w === void 0 && (w = k);
  var T = e.isValidInputCharacter;
  T === void 0 && (T = o);
  var E = e.isCharacterSame,
    N = r(e, [
      `type`,
      `displayType`,
      `customInput`,
      `renderText`,
      `getInputRef`,
      `format`,
      `removeFormatting`,
      `defaultValue`,
      `valueIsNumericString`,
      `onValueChange`,
      `isAllowed`,
      `onChange`,
      `onKeyDown`,
      `onMouseUp`,
      `onFocus`,
      `onBlur`,
      `value`,
      `getCaretBoundary`,
      `isValidInputCharacter`,
      `isCharacterSame`,
    ]),
    P = A(x, d, !!f, l, u, p),
    F = P[0],
    I = F.formattedValue,
    L = F.numAsString,
    R = P[1],
    z = (0, Y.useRef)(),
    B = (0, Y.useRef)({ formattedValue: I, numAsString: L }),
    V = function (e, t) {
      ((B.current = { formattedValue: e.formattedValue, numAsString: e.value }),
        R(e, t));
    },
    H = (0, Y.useState)(!1),
    U = H[0],
    ee = H[1],
    W = (0, Y.useRef)(null),
    G = (0, Y.useRef)({ setCaretTimeout: null, focusTimeout: null });
  (0, Y.useEffect)(function () {
    return (
      ee(!0),
      function () {
        (clearTimeout(G.current.setCaretTimeout),
          clearTimeout(G.current.focusTimeout));
      }
    );
  }, []);
  var te = l,
    K = function (e, t) {
      var n = parseFloat(t);
      return { formattedValue: e, value: t, floatValue: isNaN(n) ? void 0 : n };
    },
    q = function (e, t, n) {
      (e.selectionStart !== 0 || e.selectionEnd !== e.value.length) &&
        (b(e, t),
        (G.current.setCaretTimeout = setTimeout(function () {
          e.value === n && e.selectionStart !== t && b(e, t);
        }, 0)));
    },
    J = function (e, t, n) {
      return O(e, t, w(e), n);
    },
    Q = function (e, t, n) {
      var r = w(t),
        i = D(t, I, e, n, r, T, E);
      return ((i = O(t, i, r)), i);
    },
    re = function (e) {
      var t = e.formattedValue;
      t === void 0 && (t = ``);
      var n = e.input,
        r = e.source,
        i = e.event,
        a = e.numAsString,
        o;
      if (n) {
        var s = e.inputValue || n.value,
          c = S(n);
        ((n.value = t), (o = Q(s, t, c)), o !== void 0 && q(n, o, t));
      }
      t !== I && V(K(t, a), { event: i, source: r });
    };
  (0, Y.useEffect)(
    function () {
      var e = B.current,
        t = e.formattedValue,
        n = e.numAsString;
      (I !== t || L !== n) && V(K(I, L), { event: void 0, source: X.props });
    },
    [I, L],
  );
  var ie = W.current ? S(W.current) : void 0;
  (typeof window < `u` ? Y.useLayoutEffect : Y.useEffect)(
    function () {
      var e = W.current;
      if (I !== B.current.formattedValue && e) {
        var t = Q(B.current.formattedValue, I, ie);
        ((e.value = I), q(e, t, I));
      }
    },
    [I],
  );
  var ae = function (e, t, n) {
      var r = t.target,
        i = z.current ? ne(z.current, r.selectionEnd) : Z(I, e),
        a = Object.assign(Object.assign({}, i), { lastValue: I }),
        o = u(e, a),
        s = te(o);
      if (((o = u(s, void 0)), m && !m(K(s, o)))) {
        var c = t.target,
          l = Q(e, I, S(c));
        return ((c.value = I), q(c, l, I), !1);
      }
      return (
        re({
          formattedValue: s,
          numAsString: o,
          inputValue: e,
          event: t,
          source: n,
          input: t.target,
        }),
        !0
      );
    },
    $ = function (e, t) {
      (t === void 0 && (t = 0),
        (z.current = {
          selectionStart: e.selectionStart,
          selectionEnd: e.selectionEnd + t,
        }));
    },
    oe = function (e) {
      (ae(e.target.value, e, X.event) && h(e), (z.current = void 0));
    },
    se = function (e) {
      var t = e.target,
        n = e.key,
        r = t.selectionStart,
        i = t.selectionEnd,
        a = t.value;
      a === void 0 && (a = ``);
      var o;
      n === `ArrowLeft` || n === `Backspace`
        ? (o = Math.max(r - 1, 0))
        : n === `ArrowRight`
          ? (o = Math.min(r + 1, a.length))
          : n === `Delete` && (o = r);
      var s = 0;
      n === `Delete` && r === i && (s = 1);
      var c = n === `ArrowLeft` || n === `ArrowRight`;
      if (o === void 0 || (r !== i && !c)) (g(e), $(t, s));
      else {
        var l = o;
        (c
          ? ((l = J(a, o, n === `ArrowLeft` ? `left` : `right`)),
            l !== o && e.preventDefault())
          : n === `Delete` && !T(a[o])
            ? (l = J(a, o, `right`))
            : n === `Backspace` && !T(a[o]) && (l = J(a, o, `left`)),
          l !== o && q(t, l, a),
          g(e),
          $(t, s));
      }
    },
    ce = function (e) {
      var t = e.target,
        n = function () {
          var e = t.selectionStart,
            n = t.selectionEnd,
            r = t.value;
          if ((r === void 0 && (r = ``), e === n)) {
            var i = J(r, e);
            i !== e && q(t, i, r);
          }
        };
      (n(),
        requestAnimationFrame(function () {
          n();
        }),
        _(e),
        $(t));
    },
    le = function (e) {
      e.persist && e.persist();
      var t = e.target,
        n = e.currentTarget;
      ((W.current = t),
        (G.current.focusTimeout = setTimeout(function () {
          var r = t.selectionStart,
            i = t.selectionEnd,
            a = t.value;
          a === void 0 && (a = ``);
          var o = J(a, r);
          (o !== r && (r !== 0 || i !== a.length) && q(t, o, a),
            v(Object.assign(Object.assign({}, e), { currentTarget: n })));
        }, 0)));
    },
    ue = function (e) {
      ((W.current = null),
        clearTimeout(G.current.focusTimeout),
        clearTimeout(G.current.setCaretTimeout),
        y(e));
    },
    de = U && C() ? `numeric` : void 0,
    fe = Object.assign({ inputMode: de }, N, {
      type: t,
      value: I,
      onChange: oe,
      onKeyDown: se,
      onMouseUp: ce,
      onFocus: le,
      onBlur: ue,
    });
  if (n === `text`)
    return s
      ? Y.createElement(Y.Fragment, null, s(I, N) || null)
      : Y.createElement(`span`, Object.assign({}, N, { ref: c }), I);
  if (a) {
    var pe = a;
    return Y.createElement(pe, Object.assign({}, fe, { ref: c }));
  }
  return Y.createElement(`input`, Object.assign({}, fe, { ref: c }));
}
function P(e, t) {
  var n = t.decimalScale,
    r = t.fixedDecimalScale,
    i = t.prefix;
  i === void 0 && (i = ``);
  var a = t.suffix;
  a === void 0 && (a = ``);
  var o = t.allowNegative,
    s = t.thousandsGroupStyle;
  if ((s === void 0 && (s = `thousand`), e === `` || e === `-`)) return e;
  var c = F(t),
    l = c.thousandSeparator,
    u = c.decimalSeparator,
    d = (n !== 0 && e.indexOf(`.`) !== -1) || (n && r),
    p = m(e, o),
    h = p.beforeDecimal,
    _ = p.afterDecimal,
    v = p.addNegation;
  return (
    n !== void 0 && (_ = g(_, n, !!r)),
    l && (h = f(h, l, s)),
    i && (h = i + h),
    a && (_ += a),
    v && (h = `-` + h),
    (e = h + ((d && u) || ``) + _),
    e
  );
}
function F(e) {
  var t = e.decimalSeparator;
  t === void 0 && (t = `.`);
  var n = e.thousandSeparator,
    r = e.allowedDecimalSeparators;
  return (
    n === !0 && (n = `,`),
    (r ||= [t, `.`]),
    { decimalSeparator: t, thousandSeparator: n, allowedDecimalSeparators: r }
  );
}
function I(e, t) {
  e === void 0 && (e = ``);
  var n = RegExp(`(-)`),
    r = RegExp(`(-)(.)*(-)`),
    i = n.test(e),
    a = r.test(e);
  return ((e = e.replace(/-/g, ``)), i && !a && t && (e = `-` + e), e);
}
function L(e, t) {
  return RegExp(`(^-)|[0-9]|` + u(e), t ? `g` : void 0);
}
function R(e, t, n) {
  return (
    e === `` ||
    (!t?.match(/\d/) &&
      !n?.match(/\d/) &&
      typeof e == `string` &&
      !isNaN(Number(e)))
  );
}
function z(e, t, n) {
  var r;
  t === void 0 && (t = w(e));
  var i = n.allowNegative,
    a = n.prefix;
  a === void 0 && (a = ``);
  var s = n.suffix;
  s === void 0 && (s = ``);
  var c = n.decimalScale,
    l = t.from,
    d = t.to,
    f = d.start,
    p = d.end,
    h = F(n),
    g = h.allowedDecimalSeparators,
    _ = h.decimalSeparator,
    v = e[p] === _;
  if (o(e) && (e === a || e === s) && t.lastValue === ``) return e;
  if (p - f === 1 && g.indexOf(e[f]) !== -1) {
    var y = c === 0 ? `` : _;
    e = e.substring(0, f) + y + e.substring(f + 1, e.length);
  }
  var b = function (e, t, n) {
      var r = !1,
        i = !1;
      a.startsWith(`-`)
        ? (r = !1)
        : e.startsWith(`--`)
          ? ((r = !1), (i = !0))
          : s.startsWith(`-`) && e.length === s.length
            ? (r = !1)
            : e[0] === `-` && (r = !0);
      var o = +!!r;
      return (
        i && (o = 2),
        o && ((e = e.substring(o)), (t -= o), (n -= o)),
        { value: e, start: t, end: n, hasNegation: r }
      );
    },
    x = b(e, f, p),
    S = x.hasNegation;
  ((r = x), (e = r.value), (f = r.start), (p = r.end));
  var C = b(t.lastValue, l.start, l.end),
    T = C.start,
    E = C.end,
    D = C.value,
    O = e.substring(f, p);
  e.length &&
    D.length &&
    (T > D.length - s.length || E < a.length) &&
    !(O && s.startsWith(O)) &&
    (e = D);
  var k = 0;
  (e.startsWith(a) ? (k += a.length) : f < a.length && (k = f),
    (e = e.substring(k)),
    (p -= k));
  var A = e.length,
    j = e.length - s.length;
  (e.endsWith(s) ? (A = j) : (p > j || p > e.length - s.length) && (A = p),
    (e = e.substring(0, A)),
    (e = I(S ? `-` + e : e, i)),
    (e = (e.match(L(_, !0)) || []).join(``)));
  var M = e.indexOf(_);
  e = e.replace(new RegExp(u(_), `g`), function (e, t) {
    return t === M ? `.` : ``;
  });
  var N = m(e, i),
    P = N.beforeDecimal,
    R = N.afterDecimal,
    z = N.addNegation;
  return (
    d.end - d.start < l.end - l.start &&
      P === `` &&
      v &&
      !parseFloat(R) &&
      (e = z ? `-` : ``),
    e
  );
}
function B(e, t) {
  var n = t.prefix;
  n === void 0 && (n = ``);
  var r = t.suffix;
  r === void 0 && (r = ``);
  var i = Array.from({ length: e.length + 1 }).map(function () {
      return !0;
    }),
    a = e[0] === `-`;
  i.fill(!1, 0, Math.min(n.length + +!!a, e.length));
  var o = e.length;
  return (i.fill(!1, o - r.length + 1, o + 1), i);
}
function V(e) {
  var t = F(e),
    n = t.thousandSeparator,
    r = t.decimalSeparator,
    i = e.prefix;
  i === void 0 && (i = ``);
  var a = e.allowNegative;
  if ((a === void 0 && (a = !0), n === r))
    throw Error(
      `
        Decimal separator can't be same as thousand separator.
        thousandSeparator: ` +
        n +
        ` (thousandSeparator = {true} is same as thousandSeparator = ",")
        decimalSeparator: ` +
        r +
        ` (default value for decimalSeparator is .)
     `,
    );
  return (
    i.startsWith(`-`) &&
      a &&
      (console.error(
        `
      Prefix can't start with '-' when allowNegative is true.
      prefix: ` +
          i +
          `
      allowNegative: ` +
          a +
          `
    `,
      ),
      (a = !1)),
    Object.assign(Object.assign({}, e), { allowNegative: a })
  );
}
function H(e) {
  ((e = V(e)),
    e.decimalSeparator,
    e.allowedDecimalSeparators,
    e.thousandsGroupStyle);
  var t = e.suffix,
    n = e.allowNegative,
    a = e.allowLeadingZeros,
    c = e.onKeyDown;
  c === void 0 && (c = i);
  var u = e.onBlur;
  u === void 0 && (u = i);
  var d = e.thousandSeparator,
    f = e.decimalScale,
    p = e.fixedDecimalScale,
    m = e.prefix;
  m === void 0 && (m = ``);
  var g = e.defaultValue,
    _ = e.value,
    x = e.valueIsNumericString,
    S = e.onValueChange,
    C = r(e, [
      `decimalSeparator`,
      `allowedDecimalSeparators`,
      `thousandsGroupStyle`,
      `suffix`,
      `allowNegative`,
      `allowLeadingZeros`,
      `onKeyDown`,
      `onBlur`,
      `thousandSeparator`,
      `decimalScale`,
      `fixedDecimalScale`,
      `prefix`,
      `defaultValue`,
      `value`,
      `valueIsNumericString`,
      `onValueChange`,
    ]),
    w = F(e),
    T = w.decimalSeparator,
    E = w.allowedDecimalSeparators,
    D = function (t) {
      return P(t, e);
    },
    O = function (t, n) {
      return z(t, n, e);
    },
    k = s(_) ? g : _,
    j = x ?? R(k, m, t);
  s(_) ? s(g) || (j ||= typeof g == `number`) : (j ||= typeof _ == `number`);
  var M = function (e) {
      return l(e)
        ? e
        : (typeof e == `number` && (e = v(e)),
          j && typeof f == `number` ? y(e, f, !!p) : e);
    },
    N = A(M(_), M(g), !!j, D, O, S),
    I = N[0],
    L = I.numAsString,
    H = I.formattedValue,
    U = N[1];
  return Object.assign(Object.assign({}, C), {
    value: H,
    valueIsNumericString: !1,
    isValidInputCharacter: function (e) {
      return e === T || o(e);
    },
    isCharacterSame: function (e) {
      var t = e.currentValue,
        n = e.lastValue,
        r = e.formattedValue,
        i = e.currentValueIndex,
        a = e.formattedValueIndex,
        o = t[i],
        s = r[a],
        c = Z(n, t).to,
        l = function (e) {
          return O(e).indexOf(`.`) + m.length;
        };
      return _ === 0 && p && f && t[c.start] === T && l(t) < i && l(r) > a
        ? !1
        : i >= c.start && i < c.end && E && E.includes(o) && s === T
          ? !0
          : o === s;
    },
    onValueChange: U,
    format: D,
    removeFormatting: O,
    getCaretBoundary: function (t) {
      return B(t, e);
    },
    onKeyDown: function (e) {
      var t = e.target,
        r = e.key,
        i = t.selectionStart,
        a = t.selectionEnd,
        o = t.value;
      if (
        (o === void 0 && (o = ``),
        (r === `Backspace` || r === `Delete`) && a < m.length && o !== `-`)
      )
        e.preventDefault();
      else if (i !== a) c(e);
      else {
        (r === `Backspace` &&
          o[0] === `-` &&
          i === m.length + 1 &&
          n &&
          b(t, 1),
          f &&
            p &&
            (r === `Backspace` && o[i - 1] === T
              ? (b(t, i - 1), e.preventDefault())
              : r === `Delete` && o[i] === T && e.preventDefault()),
          E?.includes(r) && o[i] === T && b(t, i + 1));
        var s = d === !0 ? `,` : d;
        (r === `Backspace` && o[i - 1] === s && b(t, i - 1),
          r === `Delete` && o[i] === s && b(t, i + 1),
          c(e));
      }
    },
    onBlur: function (t) {
      var n = L;
      (n.match(/\d/g) || (n = ``),
        a || (n = h(n)),
        p && f && (n = y(n, f, p)),
        n !== L &&
          U(
            { formattedValue: P(n, e), value: n, floatValue: parseFloat(n) },
            { event: t, source: X.event },
          ),
        u(t));
    },
  });
}
function U(e) {
  var t = H(e);
  return Y.createElement(N, Object.assign({}, t));
}
function ee(e, t) {
  var n = t.format,
    r = t.allowEmptyFormatting,
    i = t.mask,
    a = t.patternChar;
  if ((a === void 0 && (a = `#`), e === `` && !r)) return ``;
  for (var o = 0, s = n.split(``), c = 0, l = n.length; c < l; c++)
    n[c] === a && ((s[c] = e[o] || T(i, o)), (o += 1));
  return s.join(``);
}
function W(e, t, n) {
  t === void 0 && (t = w(e));
  var r = n.format,
    i = n.patternChar;
  i === void 0 && (i = `#`);
  var a = t.from,
    s = t.to,
    c = t.lastValue;
  c === void 0 && (c = ``);
  var l = function (e) {
      return r[e] === i;
    },
    u = function (e, t) {
      for (var n = ``, r = 0; r < e.length; r++)
        l(t + r) && o(e[r]) && (n += e[r]);
      return n;
    },
    d = function (e) {
      return e.replace(/[^0-9]/g, ``);
    };
  if (!r.match(/\d/)) return d(e);
  if ((c === `` || a.end - a.start === c.length) && e.length === r.length) {
    for (var f = ``, p = 0; p < e.length; p++)
      if (l(p)) o(e[p]) && (f += e[p]);
      else if (e[p] !== r[p]) return d(e);
    return f;
  }
  var m = c.substring(0, a.start),
    h = e.substring(s.start, s.end),
    g = c.substring(a.end);
  return `` + u(m, 0) + d(h) + u(g, a.end);
}
function G(e, t) {
  var n = t.format,
    r = t.mask,
    i = t.patternChar;
  i === void 0 && (i = `#`);
  var a = Array.from({ length: e.length + 1 }).map(function () {
      return !0;
    }),
    o = 0,
    s = -1,
    c = {};
  n.split(``).forEach(function (t, n) {
    var a = void 0;
    (t === i && (o++, (a = T(r, o - 1)), s === -1 && e[n] === a && (s = n)),
      (c[n] = a));
  });
  for (
    var l = function (t) {
        return n[t] === i && e[t] !== c[t];
      },
      u = 0,
      d = a.length;
    u < d;
    u++
  )
    a[u] = u === s || l(u) || l(u - 1);
  return ((a[n.indexOf(i)] = !0), a);
}
function te(e) {
  var t = e.mask;
  if (t && (t === `string` ? t : t.toString()).match(/\d/g))
    throw Error(`Mask ` + t + ` should not contain numeric character;`);
}
function K(e, t) {
  return (
    e === `` ||
    (!t?.match(/\d/) &&
      typeof e == `string` &&
      (!!e.match(/^\d+$/) || e === ``))
  );
}
function q(e) {
  (e.mask, e.allowEmptyFormatting);
  var t = e.format,
    n = e.inputMode;
  n === void 0 && (n = `numeric`);
  var a = e.onKeyDown;
  a === void 0 && (a = i);
  var o = e.patternChar;
  o === void 0 && (o = `#`);
  var c = e.value,
    l = e.defaultValue,
    u = e.valueIsNumericString,
    d = r(e, [
      `mask`,
      `allowEmptyFormatting`,
      `format`,
      `inputMode`,
      `onKeyDown`,
      `patternChar`,
      `value`,
      `defaultValue`,
      `valueIsNumericString`,
    ]);
  te(e);
  var f = function (t) {
      return G(t, e);
    },
    p = function (e) {
      var n = e.key,
        r = e.target,
        i = r.selectionStart,
        s = r.selectionEnd,
        c = r.value;
      if (i !== s) a(e);
      else {
        var l = i;
        if (n === `Backspace` || n === `Delete`) {
          var u = `right`;
          if (n === `Backspace`) {
            for (; l > 0 && t[l - 1] !== o;) l--;
            u = `left`;
          } else {
            for (var d = t.length; l < d && t[l] !== o;) l++;
            u = `right`;
          }
          l = O(c, l, f(c), u);
        } else
          t[l] !== o &&
            n !== `ArrowLeft` &&
            n !== `ArrowRight` &&
            (l = O(c, l + 1, f(c), `right`));
        (l !== i && b(r, l), a(e));
      }
    },
    m = s(c) ? l : c,
    h = u ?? K(m, t),
    g = Object.assign(Object.assign({}, e), { valueIsNumericString: h });
  return Object.assign(Object.assign({}, d), {
    value: c,
    defaultValue: l,
    valueIsNumericString: h,
    inputMode: n,
    format: function (e) {
      return ee(e, g);
    },
    removeFormatting: function (e, t) {
      return W(e, t, g);
    },
    getCaretBoundary: f,
    onKeyDown: p,
  });
}
function J(e) {
  var t = q(e);
  return Y.createElement(N, Object.assign({}, t));
}
var Y, X, Z, ne;
function Q() {
  return (Q = e(() => {
    ((Y = t(n())),
      (function (e) {
        ((e.event = `event`), (e.props = `prop`));
      })((X ||= {})),
      (Z = a(function (e, t) {
        for (
          var n = 0, r = 0, i = e.length, a = t.length;
          e[n] === t[n] && n < i;
        )
          n++;
        for (; e[i - 1 - r] === t[a - 1 - r] && a - r > n && i - r > n;) r++;
        return { from: { start: n, end: i - r }, to: { start: n, end: a - r } };
      })),
      (ne = function (e, t) {
        var n = Math.min(e.selectionStart, t);
        return {
          from: { start: n, end: e.selectionEnd },
          to: { start: n, end: t },
        };
      }));
  }))();
}
export { J as n, Q as r, U as t };
