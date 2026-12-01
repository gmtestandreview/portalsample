'use client';
import { n as e, o as t } from './rolldown-runtime-DDwgbJsN.js';
import { c as n, l as r } from './iframe-CffCyD2k.js';
import { g as i, v as a, y as o } from './react-runtime-CRRwjgl8.js';
import { C as s, T as c } from './ui-CQTUr4_P.js';
import {
  $ as l,
  At as u,
  C as d,
  Ct as f,
  D as p,
  Dt as m,
  E as h,
  Et as g,
  F as _,
  Ft as v,
  G as y,
  H as b,
  J as x,
  L as S,
  M as C,
  Mt as w,
  N as T,
  Nt as E,
  O as D,
  P as O,
  Pt as k,
  St as A,
  T as j,
  V as ee,
  W as M,
  Y as N,
  _t as P,
  a as F,
  at as te,
  b as ne,
  bt as re,
  ct as I,
  d as L,
  dt as R,
  et as ie,
  f as z,
  ft as B,
  g as ae,
  gt as oe,
  h as se,
  ht as V,
  i as ce,
  it as H,
  jt as le,
  k as ue,
  lt as de,
  m as fe,
  n as pe,
  nt as me,
  o as he,
  ot as ge,
  p as _e,
  pt as ve,
  q as ye,
  r as be,
  rt as U,
  st as xe,
  t as Se,
  tt as Ce,
  ut as we,
  vt as Te,
  w as Ee,
  x as De,
  xt as Oe,
  y as ke,
} from './useHover-CgsBrvit.js';
import { l as Ae, n as je, s as Me, t as Ne } from './I18nProvider-n4Kr2PT4.js';
import { n as Pe, t as Fe } from './useLocalizedStringFormatter-CNrHvLtP.js';
import {
  A as Ie,
  B as Le,
  C as Re,
  D as ze,
  F as Be,
  G as Ve,
  H as He,
  I as Ue,
  J as We,
  K as Ge,
  L as Ke,
  M as qe,
  N as Je,
  O as Ye,
  P as Xe,
  Q as Ze,
  R as Qe,
  S as $e,
  T as et,
  U as tt,
  V as nt,
  W as rt,
  X as it,
  Y as at,
  Z as ot,
  _ as st,
  a as ct,
  b as lt,
  c as ut,
  d as dt,
  f as ft,
  h as pt,
  i as mt,
  j as ht,
  k as gt,
  l as _t,
  m as vt,
  n as yt,
  o as bt,
  p as xt,
  q as St,
  r as Ct,
  s as wt,
  t as Tt,
  u as Et,
  v as Dt,
  w as Ot,
  x as kt,
  y as At,
  z as jt,
} from './AutoSuggestOption-CZpkYvbH.js';
import { a as Mt, i as Nt, r as Pt, t as Ft } from './Button-iq_MS9wY.js';
import { n as It, t as Lt } from './useRhfFieldA11y-BiU-w0bt.js';
var Rt, zt, Bt;
function Vt() {
  return (Vt = e(() => {
    (f(),
      Ee(),
      (Rt = t(o(), 1)),
      (zt = (0, Rt.createContext)({})),
      (Bt = De(function (e, t) {
        [e, t] = oe(e, t, zt);
        let { elementType: n = `label`, ...r } = e,
          i = re[n];
        return Rt.createElement(i, {
          className: `react-aria-Label`,
          ...r,
          ref: t,
        });
      })));
  }))();
}
function Ht(e, t = -1 / 0, n = 1 / 0) {
  return Math.min(Math.max(e, t), n);
}
var Ut, Wt;
function Gt() {
  return (Gt = e(() => {
    ((Ut = t(o(), 1)), (Wt = (0, Ut.createContext)(null)));
  }))();
}
function Kt(e) {
  if (e.__reactAriaFormValidationState) {
    let {
      realtimeValidation: t,
      displayValidation: n,
      updateValidation: r,
      resetValidation: i,
      commitValidation: a,
    } = e[nn];
    return {
      realtimeValidation: t,
      displayValidation: n,
      updateValidation: r,
      resetValidation: i,
      commitValidation: a,
    };
  }
  return qt(e);
}
function qt(e) {
  let {
    isInvalid: t,
    validationState: n,
    name: r,
    value: i,
    builtinValidation: a,
    validate: o,
    validationBehavior: s = `aria`,
  } = e;
  n && (t ||= n === `invalid`);
  let c =
      t === void 0
        ? null
        : { isInvalid: t, validationErrors: [], validationDetails: $t },
    l = (0, W.useMemo)(() => (!o || i == null ? null : Xt(Yt(o, i))), [o, i]);
  a?.validationDetails.valid && (a = void 0);
  let u = (0, W.useContext)(tn),
    d = (0, W.useMemo)(
      () =>
        r ? (Array.isArray(r) ? r.flatMap((e) => Jt(u[e])) : Jt(u[r])) : [],
      [u, r],
    ),
    [f, p] = (0, W.useState)(u),
    [m, h] = (0, W.useState)(!1);
  u !== f && (p(u), h(!1));
  let g = (0, W.useMemo)(() => Xt(m ? [] : d), [m, d]),
    _ = (0, W.useRef)(en),
    [v, y] = (0, W.useState)(en),
    b = (0, W.useRef)(en),
    x = () => {
      if (!S) return;
      C(!1);
      let e = l || a || _.current;
      Zt(e, b.current) || ((b.current = e), y(e));
    },
    [S, C] = (0, W.useState)(!1);
  return (
    (0, W.useEffect)(x),
    {
      realtimeValidation: c || g || l || a || en,
      displayValidation: s === `native` ? c || g || v : c || g || l || a || v,
      updateValidation(e) {
        s === `aria` && !Zt(v, e) ? y(e) : (_.current = e);
      },
      resetValidation() {
        let e = en;
        (Zt(e, b.current) || ((b.current = e), y(e)),
          s === `native` && C(!1),
          h(!0));
      },
      commitValidation() {
        (s === `native` && C(!0), h(!0));
      },
    }
  );
}
function Jt(e) {
  return e ? (Array.isArray(e) ? e : [e]) : [];
}
function Yt(e, t) {
  if (typeof e == `function`) {
    let n = e(t);
    if (n && typeof n != `boolean`) return Jt(n);
  }
  return [];
}
function Xt(e) {
  return e.length
    ? { isInvalid: !0, validationErrors: e, validationDetails: $t }
    : null;
}
function Zt(e, t) {
  return (
    e === t ||
    (!!e &&
      !!t &&
      e.isInvalid === t.isInvalid &&
      e.validationErrors.length === t.validationErrors.length &&
      e.validationErrors.every((e, n) => e === t.validationErrors[n]) &&
      Object.entries(e.validationDetails).every(
        ([e, n]) => t.validationDetails[e] === n,
      ))
  );
}
var W, Qt, $t, en, tn, nn;
function rn() {
  return (rn = e(() => {
    ((W = o()),
      (Qt = {
        badInput: !1,
        customError: !1,
        patternMismatch: !1,
        rangeOverflow: !1,
        rangeUnderflow: !1,
        stepMismatch: !1,
        tooLong: !1,
        tooShort: !1,
        typeMismatch: !1,
        valueMissing: !1,
        valid: !0,
      }),
      ($t = { ...Qt, customError: !0, valid: !1 }),
      (en = { isInvalid: !1, validationDetails: Qt, validationErrors: [] }),
      (tn = (0, W.createContext)({})),
      (nn = `__reactAriaFormValidationState`));
  }))();
}
var an, on;
function sn() {
  return (sn = e(() => {
    ((an = t(o(), 1)), (on = (0, an.createContext)(null)));
  }))();
}
var cn, ln, un;
function dn() {
  return (dn = e(() => {
    (f(),
      pe(),
      m(),
      (cn = t(o(), 1)),
      ce(),
      (ln = (0, cn.createContext)({})),
      (un = (0, cn.forwardRef)(function (e, t) {
        [e, t] = oe(e, t, ln);
        let {
          isDisabled: n,
          isInvalid: r,
          isReadOnly: i,
          onHoverStart: a,
          onHoverChange: o,
          onHoverEnd: s,
          ...c
        } = e;
        ((n ??= !!e[`aria-disabled`] && e[`aria-disabled`] !== `false`),
          (r ??= !!e[`aria-invalid`] && e[`aria-invalid`] !== `false`));
        let { hoverProps: l, isHovered: u } = Se({
            onHoverStart: a,
            onHoverChange: o,
            onHoverEnd: s,
            isDisabled: n,
          }),
          {
            isFocused: d,
            isFocusVisible: f,
            focusProps: p,
          } = be({ within: !0 }),
          m = P({
            ...e,
            values: {
              isHovered: u,
              isFocusWithin: d,
              isFocusVisible: f,
              isDisabled: n,
              isInvalid: r,
            },
            defaultClassName: `react-aria-Group`,
          });
        return cn.createElement(
          re.div,
          {
            ...g(c, p, l),
            ...m,
            ref: t,
            role: e.role ?? `group`,
            slot: e.slot ?? void 0,
            'data-focus-within': d || void 0,
            'data-hovered': u || void 0,
            'data-focus-visible': f || void 0,
            'data-disabled': n || void 0,
            'data-invalid': r || void 0,
            'data-readonly': i || void 0,
          },
          m.children,
        );
      })));
  }))();
}
var fn, pn, mn, hn;
function gn() {
  return (gn = e(() => {
    (f(),
      Ee(),
      m(),
      (fn = t(o(), 1)),
      ce(),
      pe(),
      (pn = (0, fn.createContext)({})),
      (mn = (e) => {
        let { onHoverStart: t, onHoverChange: n, onHoverEnd: r, ...i } = e;
        return i;
      }),
      (hn = De(function (e, t) {
        [e, t] = oe(e, t, pn);
        let { hoverProps: n, isHovered: r } = Se({
            ...e,
            isDisabled: e.disabled,
          }),
          {
            isFocused: i,
            isFocusVisible: a,
            focusProps: o,
          } = be({ isTextInput: !0, autoFocus: e.autoFocus }),
          s = !!e[`aria-invalid`] && e[`aria-invalid`] !== `false`,
          c = P({
            ...e,
            values: {
              isHovered: r,
              isFocused: i,
              isFocusVisible: a,
              isDisabled: e.disabled || !1,
              isInvalid: s,
            },
            defaultClassName: `react-aria-Input`,
          });
        return fn.createElement(re.input, {
          ...g(mn(e), o, n),
          ...c,
          ref: t,
          'data-focused': i || void 0,
          'data-disabled': e.disabled || void 0,
          'data-hovered': r || void 0,
          'data-focus-visible': a || void 0,
          'data-invalid': s || void 0,
        });
      })));
  }))();
}
var _n, vn;
function yn() {
  return (yn = e(() => {
    ((_n = t(o(), 1)), (vn = (0, _n.createContext)({ placement: `bottom` })));
  }))();
}
function bn(e) {
  return (
    e.dataset.liveAnnouncer === `true` || e.dataset.reactAriaTopLayer !== void 0
  );
}
function xn(e, t) {
  let n = we(e?.[0]),
    r = t instanceof n.Element ? { root: t } : t,
    i = r?.root ?? document.body,
    a = r?.shouldUseInert && Cn,
    o = new Set(e),
    s = new Set(),
    c = (e) =>
      a && e instanceof n.HTMLElement
        ? e.inert
        : e.getAttribute(`aria-hidden`) === `true`,
    u = (e, t) => {
      a && e instanceof n.HTMLElement
        ? (e.inert = t)
        : t
          ? e.setAttribute(`aria-hidden`, `true`)
          : (e.removeAttribute(`aria-hidden`),
            e instanceof n.HTMLElement && (e.inert = !1));
    },
    d = new Set();
  if (te()) {
    let t = i.getRootNode();
    for (let n of e) {
      let e = n.getRootNode();
      for (; I(e) && e !== t;) (d.add(e), (e = e.host.getRootNode()));
    }
  }
  let f = (e) => {
      for (let t of e.querySelectorAll(
        `[data-live-announcer], [data-react-aria-top-layer]`,
      ))
        o.add(t);
      let t = (e) => {
          if (
            s.has(e) ||
            o.has(e) ||
            (e.parentElement &&
              s.has(e.parentElement) &&
              e.parentElement.getAttribute(`role`) !== `row`)
          )
            return NodeFilter.FILTER_REJECT;
          for (let t of o) if (l(e, t)) return NodeFilter.FILTER_SKIP;
          return NodeFilter.FILTER_ACCEPT;
        },
        n = Ie(de(e), e, NodeFilter.SHOW_ELEMENT, { acceptNode: t }),
        r = t(e);
      if (
        (r === NodeFilter.FILTER_ACCEPT && p(e), r !== NodeFilter.FILTER_REJECT)
      ) {
        let e = n.nextNode();
        for (; e != null;) (p(e), (e = n.nextNode()));
      }
    },
    p = (e) => {
      let t = wn.get(e) ?? 0;
      (c(e) && t === 0) || (t === 0 && u(e, !0), s.add(e), wn.set(e, t + 1));
    };
  (G.length && G[G.length - 1].disconnect(), f(i));
  let m = new MutationObserver((e) => {
    for (let t of e)
      if (t.type === `childList`) {
        if (t.target.isConnected && ![...o, ...s].some((e) => l(e, t.target)))
          for (let e of t.addedNodes)
            (e instanceof HTMLElement || e instanceof SVGElement) && bn(e)
              ? o.add(e)
              : e instanceof Element && f(e);
        if (te()) {
          for (let e of d)
            if (!e.isConnected) {
              m.disconnect();
              break;
            }
        }
      }
  });
  m.observe(i, { childList: !0, subtree: !0 });
  let h = new Set();
  if (te())
    for (let e of d) {
      let t = new MutationObserver((e) => {
        for (let t of e)
          if (t.type === `childList`) {
            if (
              t.target.isConnected &&
              ![...o, ...s].some((e) => l(e, t.target))
            )
              for (let e of t.addedNodes)
                (e instanceof HTMLElement || e instanceof SVGElement) && bn(e)
                  ? o.add(e)
                  : e instanceof Element && f(e);
            if (te()) {
              for (let e of d)
                if (!e.isConnected) {
                  m.disconnect();
                  break;
                }
            }
          }
      });
      (t.observe(e, { childList: !0, subtree: !0 }), h.add(t));
    }
  let g = {
    visibleNodes: o,
    hiddenNodes: s,
    observe() {
      m.observe(i, { childList: !0, subtree: !0 });
    },
    disconnect() {
      m.disconnect();
    },
  };
  return (
    G.push(g),
    () => {
      if ((m.disconnect(), te())) for (let e of h) e.disconnect();
      for (let e of s) {
        let t = wn.get(e);
        t != null && (t === 1 ? (u(e, !1), wn.delete(e)) : wn.set(e, t - 1));
      }
      g === G[G.length - 1]
        ? (G.pop(), G.length && G[G.length - 1].observe())
        : G.splice(G.indexOf(g), 1);
    }
  );
}
function Sn(e) {
  let t = G[G.length - 1];
  if (t && !t.visibleNodes.has(e))
    return (
      t.visibleNodes.add(e),
      () => {
        t.visibleNodes.delete(e);
      }
    );
}
var Cn, wn, G;
function Tn() {
  return (Tn = e(() => {
    (ht(),
      B(),
      H(),
      ge(),
      (Cn = typeof HTMLElement < `u` && `inert` in HTMLElement.prototype),
      (wn = new WeakMap()),
      (G = []));
  }))();
}
function En(e, t) {
  let n = 0,
    r = 0,
    i = 0,
    a = 0,
    o = 0,
    s = 0,
    c = {},
    l = (t?.scale ?? 1) > 1;
  if (e.tagName === `BODY` || e.tagName === `HTML`) {
    let l = document.documentElement;
    ((i = l.clientWidth),
      (a = l.clientHeight),
      (n = t?.width ?? i),
      (r = t?.height ?? a),
      (c.top = l.scrollTop || e.scrollTop),
      (c.left = l.scrollLeft || e.scrollLeft),
      t &&
        ((o = Math.max(0, t.pageTop - (c.top ?? 0))),
        (s = Math.max(0, t.pageLeft - (c.left ?? 0)))));
  } else
    (({ width: n, height: r, top: o, left: s } = Ln(e, !1)),
      (c.top = e.scrollTop),
      (c.left = e.scrollLeft),
      (i = n),
      (a = r));
  return (
    M() &&
      (e.tagName === `BODY` || e.tagName === `HTML`) &&
      l &&
      ((c.top = 0),
      (c.left = 0),
      (o = t?.pageTop ?? 0),
      (s = t?.pageLeft ?? 0)),
    {
      width: n,
      height: r,
      totalWidth: i,
      totalHeight: a,
      scroll: c,
      top: o,
      left: s,
    }
  );
}
function Dn(e) {
  return {
    top: e.scrollTop,
    left: e.scrollLeft,
    width: e.scrollWidth,
    height: e.scrollHeight,
  };
}
function On(e, t, n, r, i, a, o) {
  let s = i.scroll[e] ?? 0,
    c = r[Un[e]],
    l = o[e] + r.scroll[K[e]] + a,
    u = o[e] + r.scroll[K[e]] + c - a,
    d = t - s + r.scroll[K[e]] + o[e] - r[K[e]],
    f = t - s + n + r.scroll[K[e]] + o[e] - r[K[e]];
  return d < l ? l - d : f > u ? Math.max(u - f, l - d) : 0;
}
function kn(e) {
  let t = window.getComputedStyle(e);
  return {
    top: parseInt(t.marginTop, 10) || 0,
    bottom: parseInt(t.marginBottom, 10) || 0,
    left: parseInt(t.marginLeft, 10) || 0,
    right: parseInt(t.marginRight, 10) || 0,
  };
}
function An(e) {
  if (Gn[e]) return Gn[e];
  let [t, n] = e.split(` `),
    r = K[t] || `right`,
    i = Hn[r];
  K[n] || (n = `center`);
  let a = Un[r],
    o = Un[i];
  return (
    (Gn[e] = {
      placement: t,
      crossPlacement: n,
      axis: r,
      crossAxis: i,
      size: a,
      crossSize: o,
    }),
    Gn[e]
  );
}
function jn(e, t, n, r, i, a, o, s, c, l, u) {
  let {
      placement: d,
      crossPlacement: f,
      axis: p,
      crossAxis: m,
      size: h,
      crossSize: g,
    } = r,
    _ = {};
  ((_[m] = e[m] ?? 0),
    f === `center`
      ? (_[m] += ((e[g] ?? 0) - (n[g] ?? 0)) / 2)
      : f !== m && (_[m] += (e[g] ?? 0) - (n[g] ?? 0)),
    (_[m] += a));
  let v = e[m] - n[g] + c + l,
    y = e[m] + e[g] - c - l;
  if (((_[m] = Ht(_[m], v, y)), d === p)) {
    let t = s ? u[h] : u[Wn[h]];
    _[Vn[p]] = Math.floor(t - e[p] + i);
  } else _[p] = Math.floor(e[p] + e[h] + i);
  return _;
}
function Mn(e, t, n, r, i, a, o, s, c, l, u) {
  let d =
      (e.top == null ? c[Wn.height] - (e.bottom ?? 0) - o : e.top) -
      (c.scroll.top ?? 0),
    f = l ? n.top : 0,
    p = {
      top: Math.max(t.top + f, (u?.offsetTop ?? t.top) + f),
      bottom: Math.min(
        t.top + t.height + f,
        (u?.offsetTop ?? 0) + (u?.height ?? 0),
      ),
    };
  return s === `top`
    ? Math.max(0, d + o - p.top - ((i.top ?? 0) + (i.bottom ?? 0) + a))
    : Math.max(0, p.bottom - d - ((i.top ?? 0) + (i.bottom ?? 0) + a));
}
function Nn(e, t, n, r, i, a, o, s) {
  let { placement: c, axis: l, size: u } = a;
  return c === l
    ? Math.max(
        0,
        n[l] -
          (o.scroll[l] ?? 0) -
          (e[l] + (s ? t[l] : 0)) -
          (r[l] ?? 0) -
          r[Vn[l]] -
          i,
      )
    : Math.max(
        0,
        e[u] +
          e[l] +
          (s ? t[l] : 0) -
          n[l] -
          n[u] +
          (o.scroll[l] ?? 0) -
          (r[l] ?? 0) -
          r[Vn[l]] -
          i,
      );
}
function Pn(e, t, n, r, i, a, o, s, c, l, u, d, f, p, m, h, g, _) {
  let v = An(e),
    {
      size: y,
      crossAxis: b,
      crossSize: x,
      placement: S,
      crossPlacement: C,
    } = v,
    w = jn(t, s, n, v, u, d, l, f, m, h, c),
    T = u,
    E = Nn(s, l, t, i, a + u, v, c, g);
  if (o && n[y] > E) {
    let e = An(`${Vn[S]} ${C}`),
      r = jn(t, s, n, e, u, d, l, f, m, h, c);
    Nn(s, l, t, i, a + u, e, c, g) > E && ((v = e), (w = r), (T = u));
  }
  let D = `bottom`;
  v.axis === `top`
    ? v.placement === `top`
      ? (D = `top`)
      : v.placement === `bottom` && (D = `bottom`)
    : v.crossAxis === `top` &&
      (v.crossPlacement === `top`
        ? (D = `bottom`)
        : v.crossPlacement === `bottom` && (D = `top`));
  let O = On(b, w[b], n[x], s, c, a, l);
  w[b] += O;
  let k = Mn(w, s, l, f, i, a, n.height, D, c, g, _);
  (p && p < k && (k = p),
    (n.height = Math.min(n.height, k)),
    (w = jn(t, s, n, v, T, d, l, f, m, h, c)),
    (O = On(b, w[b], n[x], s, c, a, l)),
    (w[b] += O));
  let A = {},
    j = t[b] - w[b] - i[K[b]],
    ee = j + 0.5 * t[x],
    M = m / 2 + h,
    N =
      K[b] === `left`
        ? (i.left ?? 0) + (i.right ?? 0)
        : (i.top ?? 0) + (i.bottom ?? 0),
    P = n[x] - N - m / 2 - h;
  ((A[b] = Ht(
    Ht(
      ee,
      t[b] + m / 2 - (w[b] + i[K[b]]),
      t[b] + t[x] - m / 2 - (w[b] + i[K[b]]),
    ),
    M,
    P,
  )),
    ({ placement: S, crossPlacement: C } = v),
    m
      ? (j = A[b])
      : C === `right`
        ? (j += t[x])
        : C === `center` && (j += t[x] / 2));
  let F = S === `left` || S === `top` ? n[y] : 0,
    te = {
      x: S === `top` || S === `bottom` ? j : F,
      y: S === `left` || S === `right` ? j : F,
    };
  return {
    position: w,
    maxHeight: k,
    arrowOffsetLeft: A.left,
    arrowOffsetTop: A.top,
    placement: S,
    triggerAnchorPoint: te,
  };
}
function Fn(e) {
  let {
      placement: t,
      targetNode: n,
      overlayNode: r,
      scrollNode: i,
      padding: a,
      shouldFlip: o,
      boundaryElement: s,
      offset: c,
      crossOffset: u,
      maxHeight: d,
      arrowSize: f = 0,
      arrowBoundaryOffset: p = 0,
      targetRect: m,
    } = e,
    h = Kn(),
    g = r instanceof HTMLElement ? zn(r) : document.documentElement,
    _ = g === document.documentElement,
    v = window.getComputedStyle(g).position,
    y = !!v && v !== `static`,
    b = _ ? Ln(n, !1, m) : Rn(n, g, !1, m);
  if (!_) {
    let { marginTop: e, marginLeft: t } = window.getComputedStyle(n);
    ((b.top += parseInt(e, 10) || 0), (b.left += parseInt(t, 10) || 0));
  }
  let x = Ln(r, !0),
    S = kn(r);
  ((x.width += (S.left ?? 0) + (S.right ?? 0)),
    (x.height += (S.top ?? 0) + (S.bottom ?? 0)));
  let C = Dn(i),
    w = En(s, h),
    T = En(g, h),
    E;
  if ((s.tagName === `BODY` || s.tagName === `HTML`) && !_) {
    let e = In(g, !1);
    E = {
      top: -(e.top - w.top),
      left: -(e.left - w.left),
      width: 0,
      height: 0,
    };
  } else
    E =
      (s.tagName === `BODY` || s.tagName === `HTML`) && _
        ? { top: 0, left: 0, width: 0, height: 0 }
        : Rn(s, g, !1);
  let D = l(s, g);
  return Pn(t, b, x, C, S, a, o, w, T, E, c, u, y, d, f, p, D, h);
}
function In(e, t) {
  let { top: n, left: r, width: i, height: a } = e.getBoundingClientRect();
  return (
    t &&
      e instanceof e.ownerDocument.defaultView.HTMLElement &&
      ((i = e.offsetWidth), (a = e.offsetHeight)),
    { top: n, left: r, width: i, height: a }
  );
}
function Ln(e, t, n) {
  let { top: r, left: i, width: a, height: o } = n || In(e, t),
    {
      scrollTop: s,
      scrollLeft: c,
      clientTop: l,
      clientLeft: u,
    } = document.documentElement;
  return { top: r + s - l, left: i + c - u, width: a, height: o };
}
function Rn(e, t, n, r) {
  let i = window.getComputedStyle(e),
    a;
  if (i.position === `fixed`) a = r || In(e, n);
  else {
    a = Ln(e, n, r);
    let i = Ln(t, n),
      o = window.getComputedStyle(t);
    ((i.top += (parseInt(o.borderTopWidth, 10) || 0) - t.scrollTop),
      (i.left += (parseInt(o.borderLeftWidth, 10) || 0) - t.scrollLeft),
      (a.top -= i.top),
      (a.left -= i.left));
  }
  return (
    (a.top -= parseInt(i.marginTop, 10) || 0),
    (a.left -= parseInt(i.marginLeft, 10) || 0),
    a
  );
}
function zn(e) {
  let t = e.offsetParent;
  if (
    (t &&
      t === document.body &&
      window.getComputedStyle(t).position === `static` &&
      !Bn(t) &&
      (t = document.documentElement),
    t == null)
  )
    for (t = e.parentElement; t && !Bn(t);) t = t.parentElement;
  return t || document.documentElement;
}
function Bn(e) {
  let t = window.getComputedStyle(e);
  return (
    t.transform !== `none` ||
    /transform|perspective/.test(t.willChange) ||
    t.filter !== `none` ||
    t.contain === `paint` ||
    (`backdropFilter` in t && t.backdropFilter !== `none`) ||
    (`WebkitBackdropFilter` in t && t.WebkitBackdropFilter !== `none`)
  );
}
var K, Vn, Hn, Un, Wn, Gn, Kn;
function qn() {
  return (qn = e(() => {
    (N(),
      H(),
      (K = { top: `top`, bottom: `top`, left: `left`, right: `left` }),
      (Vn = { top: `bottom`, bottom: `top`, left: `right`, right: `left` }),
      (Hn = { top: `left`, left: `top` }),
      (Un = { top: `height`, left: `width` }),
      (Wn = { width: `totalWidth`, height: `totalHeight` }),
      (Gn = {}),
      (Kn = () => (typeof document < `u` ? window.visualViewport : null)));
  }))();
}
function Jn(e) {
  let { triggerRef: t, isOpen: n, onClose: r } = e;
  (0, Yn.useEffect)(
    () =>
      !n || r === null
        ? void 0
        : R(
            me(t.current),
            `scroll`,
            (e) => {
              let n = U(e);
              if (
                !t.current ||
                (n instanceof Node && !l(n, t.current)) ||
                n instanceof HTMLInputElement ||
                n instanceof HTMLTextAreaElement
              )
                return;
              let i = r || Xn.get(t.current);
              i && i();
            },
            !0,
          ),
    [n, r, t],
  );
}
var Yn, Xn;
function Zn() {
  return (Zn = e(() => {
    (B(), H(), (Yn = o()), (Xn = new WeakMap()));
  }))();
}
function Qn() {
  return window.ResizeObserver !== void 0;
}
function $n(e) {
  let { ref: t, box: n, onResize: r } = e,
    i = L(r);
  (0, er.useEffect)(() => {
    let e = t?.current;
    if (e) {
      if (Qn()) {
        let t = new window.ResizeObserver((e) => {
          e.length && i();
        });
        return (
          t.observe(e, { box: n }),
          () => {
            e && t.unobserve(e);
          }
        );
      }
      return (
        window.addEventListener(`resize`, i, !1),
        () => {
          window.removeEventListener(`resize`, i, !1);
        }
      );
    }
  }, [t, n]);
}
var er;
function tr() {
  return (tr = e(() => {
    (z(), (er = o()));
  }))();
}
function nr(e) {
  let { direction: t } = Ne(),
    {
      arrowSize: n,
      targetRef: r,
      overlayRef: i,
      arrowRef: a,
      scrollRef: o = i,
      placement: s = `bottom`,
      containerPadding: c = 12,
      shouldFlip: l = !0,
      boundaryElement: u = typeof document < `u` ? document.body : null,
      offset: d = 0,
      crossOffset: f = 0,
      shouldUpdatePosition: p = !0,
      isOpen: m = !0,
      onClose: h,
      maxHeight: g,
      arrowBoundaryOffset: _ = 0,
      getTargetRect: v,
    } = e,
    [y, b] = (0, ar.useState)(null),
    x = [
      p,
      s,
      i.current,
      r.current,
      a?.current,
      o.current,
      c,
      l,
      u,
      d,
      f,
      m,
      t,
      g,
      _,
      n,
    ],
    S = (0, ar.useRef)(or?.scale);
  (0, ar.useEffect)(() => {
    m && (S.current = or?.scale);
  }, [m]);
  let C = (0, ar.useCallback)(() => {
    if (
      p === !1 ||
      !m ||
      !i.current ||
      !r.current ||
      !u ||
      or?.scale !== S.current
    )
      return;
    let e = null;
    if (o.current && ie(o.current)) {
      let t = Ce()?.getBoundingClientRect(),
        n = o.current.getBoundingClientRect();
      ((e = { type: `top`, offset: (t?.top ?? 0) - n.top }),
        e.offset > n.height / 2 &&
          ((e.type = `bottom`), (e.offset = (t?.bottom ?? 0) - n.bottom)));
    }
    let h = i.current;
    !g &&
      i.current &&
      ((h.style.top = `0px`),
      (h.style.bottom = ``),
      (h.style.maxHeight =
        (window.visualViewport?.height ?? window.innerHeight) + `px`));
    let y = Fn({
      placement: ir(s, t),
      overlayNode: i.current,
      targetNode: r.current,
      scrollNode: o.current || i.current,
      padding: c,
      shouldFlip: l,
      boundaryElement: u,
      offset: d,
      crossOffset: f,
      maxHeight: g,
      arrowSize: n ?? (a?.current ? In(a.current, !0).width : 0),
      arrowBoundaryOffset: _,
      targetRect: v?.(r.current),
    });
    if (!y.position) return;
    ((h.style.top = ``),
      (h.style.bottom = ``),
      (h.style.left = ``),
      (h.style.right = ``),
      Object.keys(y.position).forEach(
        (e) => (h.style[e] = y.position[e] + `px`),
      ),
      (h.style.maxHeight = y.maxHeight == null ? `` : y.maxHeight + `px`));
    let x = Ce();
    if (e && x && o.current) {
      let t = x.getBoundingClientRect(),
        n = o.current.getBoundingClientRect(),
        r = t[e.type] - n[e.type];
      o.current.scrollTop += r - e.offset;
    }
    b(y);
  }, x);
  (E(C, x), rr(C), $n({ ref: i, onResize: C }), $n({ ref: r, onResize: C }));
  let w = (0, ar.useRef)(!1);
  E(() => {
    let e,
      t = () => {
        ((w.current = !0),
          clearTimeout(e),
          (e = setTimeout(() => {
            w.current = !1;
          }, 500)),
          C());
      },
      n = () => {
        w.current && t();
      };
    (or?.addEventListener(`resize`, t), or?.addEventListener(`scroll`, n));
    let r = R(me(window), `scroll`, n);
    return () => {
      (or?.removeEventListener(`resize`, t),
        or?.removeEventListener(`scroll`, n),
        r());
    };
  }, [C]);
  let T = (0, ar.useCallback)(() => {
    w.current || h?.();
  }, [h, w]);
  return (
    Jn({ triggerRef: r, isOpen: m, onClose: h && T }),
    {
      overlayProps: {
        style: {
          position: y ? `absolute` : `fixed`,
          top: y ? void 0 : 0,
          left: y ? void 0 : 0,
          zIndex: 1e5,
          ...y?.position,
          maxHeight: y?.maxHeight ?? `100vh`,
        },
      },
      placement: y?.placement ?? null,
      triggerAnchorPoint: y?.triggerAnchorPoint ?? null,
      arrowProps: {
        'aria-hidden': `true`,
        role: `presentation`,
        style: { left: y?.arrowOffsetLeft, top: y?.arrowOffsetTop },
      },
      updatePosition: C,
    }
  );
}
function rr(e) {
  E(
    () => (
      window.addEventListener(`resize`, e, !1),
      () => {
        window.removeEventListener(`resize`, e, !1);
      }
    ),
    [e],
  );
}
function ir(e, t) {
  return t === `rtl`
    ? e.replace(`start`, `right`).replace(`end`, `left`)
    : e.replace(`start`, `left`).replace(`end`, `right`);
}
var ar, or;
function sr() {
  return (sr = e(() => {
    (B(),
      qn(),
      H(),
      Zn(),
      k(),
      je(),
      tr(),
      (ar = o()),
      (or = typeof document < `u` ? window.visualViewport : null));
  }))();
}
function cr(e) {
  let {
      ref: t,
      onInteractOutside: n,
      isDisabled: r,
      onInteractOutsideStart: i,
    } = e,
    a = (0, ur.useRef)({ isPointerDown: !1, ignoreEmulatedMouseEvents: !1 }),
    o = L((e) => {
      n && lr(e, t) && (i && i(e), (a.current.isPointerDown = !0));
    }),
    s = L((e) => {
      n && n(e);
    });
  (0, ur.useEffect)(() => {
    let e = a.current;
    if (r) return;
    let n = t.current,
      i = de(n);
    if (typeof PointerEvent < `u`) {
      let n = (n) => {
        (e.isPointerDown && lr(n, t) && s(n), (e.isPointerDown = !1));
      };
      return (
        i.addEventListener(`pointerdown`, o, !0),
        i.addEventListener(`click`, n, !0),
        () => {
          (i.removeEventListener(`pointerdown`, o, !0),
            i.removeEventListener(`click`, n, !0));
        }
      );
    }
  }, [t, r]);
}
function lr(e, t) {
  if (e.button > 0) return !1;
  let n = U(e);
  if (n) {
    let e = n.ownerDocument;
    if (
      !e ||
      !l(e.documentElement, n) ||
      n.closest(`[data-react-aria-top-layer]`)
    )
      return !1;
  }
  return t.current ? !e.composedPath().includes(t.current) : !1;
}
var ur;
function dr() {
  return (dr = e(() => {
    (H(), B(), z(), (ur = o()));
  }))();
}
function fr(e, t) {
  let {
      onClose: n,
      shouldCloseOnBlur: r,
      isOpen: i,
      isDismissable: a = !1,
      isKeyboardDismissDisabled: o = !1,
      shouldCloseOnInteractOutside: s,
    } = e,
    c = (0, pr.useRef)(void 0);
  (0, pr.useEffect)(() => {
    if (i && !q.includes(t))
      return (
        q.push(t),
        () => {
          let e = q.indexOf(t);
          e >= 0 && q.splice(e, 1);
        }
      );
  }, [i, t]);
  let l = () => {
      q[q.length - 1] === t && n && n();
    },
    u = (e) => {
      let n = q[q.length - 1];
      ((c.current = n), (!s || s(U(e))) && n === t && e.stopPropagation());
    },
    d = (e) => {
      ((!s || s(U(e))) &&
        (q[q.length - 1] === t && e.stopPropagation(), c.current === t && l()),
        (c.current = void 0));
    },
    { keyboardProps: f } = D({
      shortcuts: {
        Escape: () => {
          if (!o) l();
          else return !1;
        },
      },
    });
  cr({
    ref: t,
    onInteractOutside: a && i ? d : void 0,
    onInteractOutsideStart: u,
  });
  let { focusWithinProps: p } = F({
    isDisabled: !r,
    onBlurWithin: (e) => {
      e.relatedTarget &&
        !ze(e.relatedTarget) &&
        (!s || s(e.relatedTarget)) &&
        n?.();
    },
  });
  return { overlayProps: { ...f, ...p }, underlayProps: {} };
}
var pr, q;
function mr() {
  return (mr = e(() => {
    (H(), gt(), he(), dr(), ue(), (pr = o()), (q = []));
  }))();
}
function hr(e, t) {
  let n = He();
  if (e !== n || t.aborted) for (let e of Cr) (e(n), Cr.delete(e));
  if (!e && n && M() && !t.aborted)
    (window.clearInterval(J.get(window)), J.set(window, gr(yr)));
  else {
    if (e !== n || t.aborted) for (let e of Sr) (e(n), Sr.delete(e));
    (Cr.size + Sr.size <= 0 || t.aborted) &&
      (window.clearInterval(J.get(window)), J.delete(window));
  }
}
function gr(e = xr) {
  return window.setInterval(hr, br, He(), AbortSignal.timeout(e));
}
function _r(e) {
  if (!nt()) return (e(!1), () => {});
  let t = window.requestAnimationFrame(() => {
    t = window.requestAnimationFrame(() => {
      let t = document.hasFocus() ? Ce() : null,
        n = tt(t);
      if (He() === n || (He() && !n)) return e(n);
      (Cr.add(e), J.has(window) || J.set(window, gr()));
    });
  });
  return () => {
    (window.cancelAnimationFrame(t), Cr.delete(e));
  };
}
function vr(e) {
  if (!nt()) return (e(!1), () => {});
  let t = window.requestAnimationFrame(() => {
    t = window.requestAnimationFrame(() => {
      let t = document.hasFocus() ? Ce() : null,
        n = tt(t);
      if (He() === n) return e(n);
      (Sr.add(e), J.has(window) || J.set(window, gr()));
    });
  });
  return () => {
    (window.cancelAnimationFrame(t), Sr.delete(e));
  };
}
var yr, br, xr, J, Sr, Cr;
function wr() {
  return (wr = e(() => {
    (H(),
      rt(),
      N(),
      (yr = 200),
      (br = 50),
      (xr = 600),
      (J = new WeakMap()),
      (Sr = new Set()),
      (Cr = new Set()));
  }))();
}
function Tr(e = {}) {
  let { isDisabled: t, UNSTABLE_overrideFocus: n } = e;
  E(() => {
    if (!t)
      return (
        Mr++,
        Mr === 1 && (Nr = x() && M() ? Dr() : Er(n)),
        () => {
          (Mr--, Mr === 0 && Nr());
        }
      );
  }, [t, n]);
}
function Er(e) {
  let t = window.innerWidth - document.documentElement.clientWidth;
  return v(
    t > 0 &&
      (`scrollbarGutter` in document.documentElement.style
        ? xe(document.documentElement, `scrollbar-gutter`, `stable`)
        : xe(document.documentElement, `padding-right`, `${t}px`)),
    xe(document.documentElement, `overflow`, `hidden`),
    e && kr(),
    e && nt() && Or(),
  );
}
function Dr() {
  let e = xe(document.documentElement, `overflow`, `hidden`),
    t,
    n = !1,
    r = (e) => {
      let r = U(e);
      ((t = et(r, !0) ? r : wt(r, !0)), (n = !1));
      let i = r.ownerDocument.defaultView.getSelection();
      (i && !i.isCollapsed && i.containsNode(r, !0) && (n = !0),
        e
          .composedPath()
          .some((e) => e instanceof HTMLInputElement && e.type === `range`) &&
          (n = !0),
        `selectionStart` in r &&
          `selectionEnd` in r &&
          r.selectionStart < r.selectionEnd &&
          r.ownerDocument.activeElement === r &&
          (n = !0));
    },
    i = document.createElement(`style`),
    a = se();
  (a && (i.nonce = a),
    (i.textContent = `@layer {
  * {
    overscroll-behavior: contain;
  }
}`),
    document.head.prepend(i));
  let o = (e) => {
      e.touches.length === 2 ||
        n ||
        ((!t ||
          t === document.documentElement ||
          t === document.body ||
          (t.scrollHeight === t.clientHeight &&
            t.scrollWidth === t.clientWidth)) &&
          e.preventDefault());
    },
    s = kr(),
    c = v(
      R(document, `touchstart`, r, { passive: !1, capture: !0 }),
      R(document, `touchmove`, o, { passive: !1, capture: !0 }),
      Or(),
    );
  return () => {
    (e(), c(), i.remove(), s());
  };
}
function Or() {
  return R(
    document,
    `blur`,
    (e) => {
      let t = U(e),
        n = e.relatedTarget;
      n && tt(n)
        ? n.focus()
        : n ||
          t.parentElement?.closest(`[tabindex]`)?.focus({ preventScroll: !0 });
    },
    !0,
  );
}
function kr() {
  let e = HTMLElement.prototype.focus;
  return (
    Reflect.defineProperty(HTMLElement.prototype, 'focus', {
      configurable: !0,
      writable: !0,
      value: function (t) {
        if (
          (e.call(this, { ...t, preventScroll: !0 }), !t || !t.preventScroll)
        ) {
          let e = () => {
            Ce() === this && Ar(this);
          };
          _r((t) => (t ? e() : vr(() => e())));
        }
      },
    }),
    () => {
      Reflect.defineProperty(HTMLElement.prototype, 'focus', {
        configurable: !0,
        writable: !0,
        value: e,
      });
    }
  );
}
function Ar(e) {
  let t = document.scrollingElement || document.documentElement,
    n = e;
  for (; n && n !== t && n.isConnected;) {
    let e = wt(n);
    if (e !== document.documentElement && e !== document.body && e !== n) {
      let t = e.getBoundingClientRect(),
        r = n.getBoundingClientRect();
      if (r.top < t.top || r.bottom > t.top + n.clientHeight) {
        let n = t.bottom;
        jr && (n = Math.min(n, jr.offsetTop + jr.height));
        let i = r.top - t.top - ((n - t.top) / 2 - r.height / 2);
        e.scrollTo({
          top: Math.max(
            0,
            Math.min(e.scrollHeight - e.clientHeight, e.scrollTop + i),
          ),
          behavior: `smooth`,
        });
      }
    }
    n = e.parentElement;
  }
}
var jr, Mr, Nr;
function Pr() {
  return (Pr = e(() => {
    (B(),
      H(),
      ae(),
      ut(),
      N(),
      wr(),
      rt(),
      k(),
      (jr = typeof document < `u` && window.visualViewport),
      (Mr = 0));
  }))();
}
function Fr(e, t) {
  let {
      triggerRef: n,
      popoverRef: r,
      groupRef: i,
      isNonModal: a,
      isKeyboardDismissDisabled: o,
      shouldCloseOnInteractOutside: s,
      ...c
    } = e,
    l = c.trigger === `SubmenuTrigger`,
    { overlayProps: u, underlayProps: d } = fr(
      {
        isOpen: t.isOpen,
        onClose: t.close,
        shouldCloseOnBlur: !0,
        isDismissable: !a || l,
        isKeyboardDismissDisabled: o,
        shouldCloseOnInteractOutside: s,
      },
      i ?? r,
    ),
    {
      overlayProps: f,
      arrowProps: p,
      placement: m,
      triggerAnchorPoint: h,
    } = nr({
      ...c,
      targetRef: n,
      overlayRef: r,
      isOpen: t.isOpen,
      onClose: a && !l ? t.close : null,
      getTargetRect:
        c.getTargetRect ??
        (t.point ? () => new DOMRect(t.point.x, t.point.y, 0, 0) : void 0),
    });
  (Tr({ isDisabled: a || !t.isOpen }),
    (0, Ir.useEffect)(() => {
      if (t.isOpen && r.current)
        return a
          ? Sn(i?.current ?? r.current)
          : xn([i?.current ?? r.current], { shouldUseInert: !0 });
    }, [a, t.isOpen, r, i]));
  let { focusWithinProps: _ } = F(e);
  return {
    popoverProps: g(u, f, _),
    arrowProps: p,
    underlayProps: d,
    placement: m,
    triggerAnchorPoint: h,
  };
}
var Ir;
function Lr() {
  return (Lr = e(() => {
    (Tn(), sr(), he(), m(), mr(), Pr(), (Ir = o()));
  }))();
}
var Rr;
function zr() {
  return (zr = e(() => {
    ((Rr = {}), (Rr = { dismiss: `تجاهل` }));
  }))();
}
var Br;
function Vr() {
  return (Vr = e(() => {
    ((Br = {}), (Br = { dismiss: `Отхвърляне` }));
  }))();
}
var Hr;
function Ur() {
  return (Ur = e(() => {
    ((Hr = {}), (Hr = { dismiss: `Odstranit` }));
  }))();
}
var Wr;
function Gr() {
  return (Gr = e(() => {
    ((Wr = {}), (Wr = { dismiss: `Luk` }));
  }))();
}
var Kr;
function qr() {
  return (qr = e(() => {
    ((Kr = {}), (Kr = { dismiss: `Schließen` }));
  }))();
}
var Jr;
function Yr() {
  return (Yr = e(() => {
    ((Jr = {}), (Jr = { dismiss: `Απόρριψη` }));
  }))();
}
var Xr;
function Zr() {
  return (Zr = e(() => {
    ((Xr = {}), (Xr = { dismiss: `Dismiss` }));
  }))();
}
var Qr;
function $r() {
  return ($r = e(() => {
    ((Qr = {}), (Qr = { dismiss: `Descartar` }));
  }))();
}
var ei;
function ti() {
  return (ti = e(() => {
    ((ei = {}), (ei = { dismiss: `Lõpeta` }));
  }))();
}
var ni;
function ri() {
  return (ri = e(() => {
    ((ni = {}), (ni = { dismiss: `Hylkää` }));
  }))();
}
var ii;
function ai() {
  return (ai = e(() => {
    ((ii = {}), (ii = { dismiss: `Rejeter` }));
  }))();
}
var oi;
function si() {
  return (si = e(() => {
    ((oi = {}), (oi = { dismiss: `התעלם` }));
  }))();
}
var ci;
function li() {
  return (li = e(() => {
    ((ci = {}), (ci = { dismiss: `Odbaci` }));
  }))();
}
var ui;
function di() {
  return (di = e(() => {
    ((ui = {}), (ui = { dismiss: `Elutasítás` }));
  }))();
}
var fi;
function pi() {
  return (pi = e(() => {
    ((fi = {}), (fi = { dismiss: `Ignora` }));
  }))();
}
var mi;
function hi() {
  return (hi = e(() => {
    ((mi = {}), (mi = { dismiss: `閉じる` }));
  }))();
}
var gi;
function _i() {
  return (_i = e(() => {
    ((gi = {}), (gi = { dismiss: `무시` }));
  }))();
}
var vi;
function yi() {
  return (yi = e(() => {
    ((vi = {}), (vi = { dismiss: `Atmesti` }));
  }))();
}
var bi;
function xi() {
  return (xi = e(() => {
    ((bi = {}), (bi = { dismiss: `Nerādīt` }));
  }))();
}
var Si;
function Ci() {
  return (Ci = e(() => {
    ((Si = {}), (Si = { dismiss: `Lukk` }));
  }))();
}
var wi;
function Ti() {
  return (Ti = e(() => {
    ((wi = {}), (wi = { dismiss: `Negeren` }));
  }))();
}
var Ei;
function Di() {
  return (Di = e(() => {
    ((Ei = {}), (Ei = { dismiss: `Zignoruj` }));
  }))();
}
var Oi;
function ki() {
  return (ki = e(() => {
    ((Oi = {}), (Oi = { dismiss: `Descartar` }));
  }))();
}
var Ai;
function ji() {
  return (ji = e(() => {
    ((Ai = {}), (Ai = { dismiss: `Dispensar` }));
  }))();
}
var Mi;
function Ni() {
  return (Ni = e(() => {
    ((Mi = {}), (Mi = { dismiss: `Revocare` }));
  }))();
}
var Pi;
function Fi() {
  return (Fi = e(() => {
    ((Pi = {}), (Pi = { dismiss: `Пропустить` }));
  }))();
}
var Ii;
function Li() {
  return (Li = e(() => {
    ((Ii = {}), (Ii = { dismiss: `Zrušiť` }));
  }))();
}
var Ri;
function zi() {
  return (zi = e(() => {
    ((Ri = {}), (Ri = { dismiss: `Opusti` }));
  }))();
}
var Bi;
function Vi() {
  return (Vi = e(() => {
    ((Bi = {}), (Bi = { dismiss: `Odbaci` }));
  }))();
}
var Hi;
function Ui() {
  return (Ui = e(() => {
    ((Hi = {}), (Hi = { dismiss: `Avvisa` }));
  }))();
}
var Wi;
function Gi() {
  return (Gi = e(() => {
    ((Wi = {}), (Wi = { dismiss: `Kapat` }));
  }))();
}
var Ki;
function qi() {
  return (qi = e(() => {
    ((Ki = {}), (Ki = { dismiss: `Скасувати` }));
  }))();
}
var Ji;
function Yi() {
  return (Yi = e(() => {
    ((Ji = {}), (Ji = { dismiss: `取消` }));
  }))();
}
var Xi;
function Zi() {
  return (Zi = e(() => {
    ((Xi = {}), (Xi = { dismiss: `關閉` }));
  }))();
}
var Qi;
function $i() {
  return ($i = e(() => {
    (zr(),
      Vr(),
      Ur(),
      Gr(),
      qr(),
      Yr(),
      Zr(),
      $r(),
      ti(),
      ri(),
      ai(),
      si(),
      li(),
      di(),
      pi(),
      hi(),
      _i(),
      yi(),
      xi(),
      Ci(),
      Ti(),
      Di(),
      ki(),
      ji(),
      Ni(),
      Fi(),
      Li(),
      zi(),
      Vi(),
      Ui(),
      Gi(),
      qi(),
      Yi(),
      Zi(),
      (Qi = {}),
      (Qi = {
        'ar-AE': Rr,
        'bg-BG': Br,
        'cs-CZ': Hr,
        'da-DK': Wr,
        'de-DE': Kr,
        'el-GR': Jr,
        'en-US': Xr,
        'es-ES': Qr,
        'et-EE': ei,
        'fi-FI': ni,
        'fr-FR': ii,
        'he-IL': oi,
        'hr-HR': ci,
        'hu-HU': ui,
        'it-IT': fi,
        'ja-JP': mi,
        'ko-KR': gi,
        'lt-LT': vi,
        'lv-LV': bi,
        'nb-NO': Si,
        'nl-NL': wi,
        'pl-PL': Ei,
        'pt-BR': Oi,
        'pt-PT': Ai,
        'ro-RO': Mi,
        'ru-RU': Pi,
        'sk-SK': Ii,
        'sl-SI': Ri,
        'sr-SP': Bi,
        'sv-SE': Hi,
        'tr-TR': Wi,
        'uk-UA': Ki,
        'zh-CN': Ji,
        'zh-TW': Xi,
      }));
  }))();
}
function ea(e = {}) {
  let { style: t, isFocusable: n } = e,
    [r, i] = (0, na.useState)(!1),
    { focusWithinProps: a } = F({
      isDisabled: !n,
      onFocusWithinChange: (e) => i(e),
    }),
    o = (0, na.useMemo)(() => (r ? t : t ? { ...ra, ...t } : ra), [r]);
  return { visuallyHiddenProps: { ...a, style: o } };
}
function ta(e) {
  let {
      children: t,
      elementType: n = `div`,
      isFocusable: r,
      style: i,
      ...a
    } = e,
    { visuallyHiddenProps: o } = ea(e);
  return na.createElement(n, g(a, o), t);
}
var na, ra;
function ia() {
  return (ia = e(() => {
    (m(),
      he(),
      (na = t(o(), 1)),
      (ra = {
        border: 0,
        clip: `rect(0 0 0 0)`,
        clipPath: `inset(50%)`,
        height: `1px`,
        margin: `-1px`,
        overflow: `hidden`,
        padding: 0,
        position: `absolute`,
        width: `1px`,
        whiteSpace: `nowrap`,
      }));
  }))();
}
function aa(e) {
  return e && e.__esModule ? e.default : e;
}
function oa(e) {
  let { onDismiss: t, ...n } = e,
    r = Fe(aa(Qi), `@react-aria/overlays`),
    i = ot(n, r.format(`dismiss`)),
    a = () => {
      t && t();
    };
  return sa.createElement(
    ta,
    null,
    sa.createElement(`button`, {
      ...i,
      tabIndex: -1,
      onClick: a,
      style: { width: 1, height: 1 },
    }),
  );
}
var sa;
function ca() {
  return (ca = e(() => {
    ($i(), Ze(), Pe(), ia(), (sa = t(o(), 1)));
  }))();
}
function la({ children: e }) {
  let t = (0, ua.useMemo)(() => ({ register: () => {} }), []);
  return ua.createElement(_e.Provider, { value: t }, e);
}
var ua;
function da() {
  return (da = e(() => {
    (fe(), (ua = t(o(), 1)));
  }))();
}
function fa() {
  return (0, pa.useContext)(ma) ?? {};
}
var pa, ma;
function ha() {
  return (ha = e(() => {
    ((pa = t(o(), 1)), (ma = (0, pa.createContext)({})));
  }))();
}
function ga(e) {
  let t = s(),
    { portalContainer: n = t ? null : document.body, isExiting: r } = e,
    [i, a] = (0, _a.useState)(!1),
    o = (0, _a.useMemo)(() => ({ contain: i, setContain: a }), [i, a]),
    { getContainer: c } = fa();
  if ((!e.portalContainer && c && (n = c()), !n)) return null;
  let l = e.children;
  return (
    e.disableFocusManagement ||
      (l = _a.createElement(
        Ye,
        { restoreFocus: !0, contain: (e.shouldContainFocus || i) && !r },
        l,
      )),
    (l = _a.createElement(
      ya.Provider,
      { value: o },
      _a.createElement(
        la,
        null,
        _a.createElement(h.Provider, { value: null }, l),
      ),
    )),
    va.createPortal(l, n)
  );
}
var _a, va, ya;
function ba() {
  return (ba = e(() => {
    (da(),
      p(),
      gt(),
      c(),
      ha(),
      (_a = t(o(), 1)),
      (va = t(a(), 1)),
      (ya = _a.createContext(null)));
  }))();
}
function xa(e) {
  let [t, n] = Ke(e.isOpen, e.defaultOpen || !1, e.onOpenChange),
    [r, i] = (0, Sa.useState)(null);
  return {
    isOpen: t,
    setOpen: n,
    open: (0, Sa.useCallback)(() => {
      n(!0);
    }, [n]),
    close: (0, Sa.useCallback)(() => {
      n(!1);
    }, [n]),
    toggle: (0, Sa.useCallback)(() => {
      n(!t);
    }, [n, t]),
    point: r,
    setPoint: i,
  };
}
var Sa;
function Ca() {
  return (Ca = e(() => {
    (Qe(), (Sa = o()));
  }))();
}
function wa(e, t = !0, n) {
  let [r, i] = (0, Oa.useState)(!0),
    a = r && t;
  return (
    E(() => {
      if (!t && e.current)
        return v(
          xe(e.current, `opacity`, `0`),
          xe(e.current, `clip`, `rect(0 0 0 0)`),
          xe(e.current, `clip-path`, `inset(50%)`),
          xe(e.current, `mask-image`, `linear-gradient(#0000, #0000)`),
        );
    }, [e, t]),
    E(() => {
      if (a && e.current && `getAnimations` in e.current)
        for (let t of e.current.getAnimations())
          t instanceof CSSTransition && t.cancel();
    }, [e, a]),
    Ea(
      e,
      a,
      n,
      (0, Oa.useCallback)(() => i(!1), []),
    ),
    a
  );
}
function Ta(e, t, n) {
  let [r, i] = (0, Oa.useState)(t ? `open` : `closed`);
  switch (r) {
    case `open`:
      t || i(`exiting`);
      break;
    case `closed`:
    case `exiting`:
      t && i(`open`);
  }
  let a = r === `exiting`;
  return (
    Ea(
      e,
      a,
      n,
      (0, Oa.useCallback)(() => {
        i((e) => (e === `exiting` ? `closed` : e));
      }, []),
    ),
    a
  );
}
function Ea(e, t, n, r) {
  let i = (0, Oa.useRef)(null),
    a = L(n);
  E(() => {
    if (t && e.current && i.current !== t) {
      if (((i.current = t), !(`getAnimations` in e.current))) {
        r();
        return;
      }
      let n = a?.(e.current),
        o = e.current
          .getAnimations()
          .filter(
            (e) =>
              (typeof DocumentTimeline > `u` ||
                e.timeline instanceof DocumentTimeline) &&
              e.playState === `running`,
          );
      if (o.length === 0 && !n) {
        r();
        return;
      }
      Promise.all([n, ...o.map((e) => e.finished)])
        .then(() => {
          (0, Da.flushSync)(() => {
            r();
          });
        })
        .catch(() => {});
    }
    i.current = t;
  }, [e, t, r]);
}
var Da, Oa;
function ka() {
  return (ka = e(() => {
    (B(), z(), k(), (Da = a()), (Oa = o()));
  }))();
}
function Aa({
  state: e,
  isExiting: t,
  UNSTABLE_portalContainer: n,
  clearContexts: r,
  ...i
}) {
  let a = (0, Y.useRef)(null),
    o = (0, Y.useRef)(null),
    s = (0, Y.useContext)(Ma),
    c = s && i.trigger === `SubmenuTrigger`,
    [l, u] = (0, Y.useState)(!1),
    {
      popoverProps: d,
      underlayProps: f,
      arrowProps: p,
      placement: m,
      triggerAnchorPoint: h,
    } = Fr(
      { ...i, offset: i.offset ?? 8, arrowRef: a, groupRef: c ? s : o },
      e,
    ),
    _ = i.popoverRef,
    v = wa(_, !!m && l),
    y = i.isEntering || (!i.shouldSkipAnimation && v) || !1,
    b = P({
      ...i,
      defaultClassName: `react-aria-Popover`,
      values: {
        trigger: i.trigger || null,
        placement: m,
        isEntering: y,
        isExiting: t,
      },
    }),
    x =
      !i.isNonModal ||
      i.trigger === `SubmenuTrigger` ||
      i.trigger === `PreviewTrigger`,
    [S, w] = (0, Y.useState)(i.trigger === `PreviewTrigger`);
  (E(() => {
    _.current && w(x && !_.current.querySelector(`[role=dialog]`));
  }, [_, x]),
    (0, Y.useEffect)(() => {
      S &&
        i.trigger !== `PreviewTrigger` &&
        (i.trigger !== `SubmenuTrigger` || O() !== `pointer`) &&
        _.current &&
        !ie(_.current) &&
        C(_.current);
    }, [S, _, i.trigger]));
  let T = (0, Y.useMemo)(() => {
      let e = b.children;
      for (let t of [ja, ...(r ?? [])])
        e = Y.createElement(t.Provider, { value: null }, e);
      return e;
    }, [b.children, r]),
    [D, k] = (0, Y.useState)(null),
    A = (0, Y.useCallback)(() => {
      i.triggerRef.current &&
        k(i.triggerRef.current.getBoundingClientRect().width + `px`);
    }, [i.triggerRef]);
  (E(A, [A]),
    $n({
      ref: b.style?.[`--trigger-width`] ? void 0 : i.triggerRef,
      onResize: A,
    }));
  let j = {
    ...d.style,
    '--trigger-anchor-point': h ? `${h.x}px ${h.y}px` : void 0,
    ...b.style,
    '--trigger-width': b.style?.[`--trigger-width`] || D,
  };
  E(() => _r(() => u(!0)), []);
  let ee = Y.createElement(
    re.div,
    {
      ...g(ke(i, { global: !0 }), d),
      ...b,
      id: S ? i.id : void 0,
      role: S ? `dialog` : void 0,
      tabIndex: S ? -1 : void 0,
      'aria-label': i[`aria-label`],
      'aria-labelledby': i[`aria-labelledby`],
      ref: _,
      slot: i.slot || void 0,
      style: j,
      dir: i.dir,
      'data-trigger': i.trigger,
      'data-placement': m,
      'data-entering': y || void 0,
      'data-exiting': t || void 0,
    },
    !i.isNonModal && Y.createElement(oa, { onDismiss: e.close }),
    Y.createElement(vn.Provider, { value: { ...p, placement: m, ref: a } }, T),
    Y.createElement(oa, { onDismiss: e.close }),
  );
  return c
    ? Y.createElement(
        ga,
        {
          ...i,
          shouldContainFocus: S && i.trigger !== `PreviewTrigger`,
          isExiting: t,
          portalContainer: n ?? s?.current ?? void 0,
        },
        ee,
      )
    : Y.createElement(
        ga,
        {
          ...i,
          shouldContainFocus: S && i.trigger !== `PreviewTrigger`,
          isExiting: t,
          portalContainer: n,
        },
        !i.isNonModal &&
          e.isOpen &&
          Y.createElement(`div`, {
            'data-testid': `underlay`,
            ...f,
            style: { position: `fixed`, inset: 0 },
          }),
        Y.createElement(
          `div`,
          { ref: o, style: { display: `contents` } },
          Y.createElement(Ma.Provider, { value: o }, ee),
        ),
      );
}
var Y, ja, Ma, Na;
function Pa() {
  return (Pa = e(() => {
    (f(),
      yn(),
      us(),
      Lr(),
      ca(),
      ba(),
      ne(),
      T(),
      S(),
      H(),
      m(),
      Ca(),
      (Y = t(o(), 1)),
      wr(),
      ka(),
      Ee(),
      k(),
      je(),
      tr(),
      (ja = (0, Y.createContext)(null)),
      (Ma = (0, Y.createContext)(null)),
      (Na = (0, Y.forwardRef)(function (e, t) {
        [e, t] = oe(e, t, ja);
        let n = (0, Y.useContext)(ls),
          r = xa(e),
          i = e.isOpen != null || e.defaultOpen != null || !n ? r : n,
          a = Ta(t, i.isOpen),
          o = e.isExiting || (!e.shouldSkipAnimation && a) || !1,
          s = d(),
          { direction: c } = Ne();
        if (s) {
          let t = e.children;
          return (
            typeof t == `function` &&
              (t = t({
                trigger: e.trigger || null,
                placement: `bottom`,
                isEntering: !1,
                isExiting: !1,
                defaultChildren: null,
              })),
            Y.createElement(Y.Fragment, null, t)
          );
        }
        return i && !i.isOpen && !o
          ? null
          : Y.createElement(Aa, {
              ...e,
              triggerRef: e.triggerRef,
              state: i,
              popoverRef: t,
              isExiting: o,
              dir: c,
            });
      })));
  }))();
}
var Fa;
function Ia() {
  return (Ia = e(() => {
    ((Fa = {}),
      (Fa = {
        longPressMessage: `اضغط مطولاً أو اضغط على Alt + السهم لأسفل لفتح القائمة`,
      }));
  }))();
}
var La;
function Ra() {
  return (Ra = e(() => {
    ((La = {}),
      (La = {
        longPressMessage: `Натиснете продължително или натиснете Alt+ стрелка надолу, за да отворите менюто`,
      }));
  }))();
}
var za;
function Ba() {
  return (Ba = e(() => {
    ((za = {}),
      (za = {
        longPressMessage: `Dlouhým stiskem nebo stisknutím kláves Alt + šipka dolů otevřete nabídku`,
      }));
  }))();
}
var Va;
function Ha() {
  return (Ha = e(() => {
    ((Va = {}),
      (Va = {
        longPressMessage: `Langt tryk eller tryk på Alt + pil ned for at åbne menuen`,
      }));
  }))();
}
var Ua;
function Wa() {
  return (Wa = e(() => {
    ((Ua = {}),
      (Ua = {
        longPressMessage: `Drücken Sie lange oder drücken Sie Alt + Nach-unten, um das Menü zu öffnen`,
      }));
  }))();
}
var Ga;
function Ka() {
  return (Ka = e(() => {
    ((Ga = {}),
      (Ga = {
        longPressMessage: `Πιέστε παρατεταμένα ή πατήστε Alt + κάτω βέλος για να ανοίξετε το μενού`,
      }));
  }))();
}
var qa;
function Ja() {
  return (Ja = e(() => {
    ((qa = {}),
      (qa = {
        longPressMessage: `Long press or press Alt + ArrowDown to open menu`,
      }));
  }))();
}
var Ya;
function Xa() {
  return (Xa = e(() => {
    ((Ya = {}),
      (Ya = {
        longPressMessage: `Mantenga pulsado o pulse Alt + flecha abajo para abrir el menú`,
      }));
  }))();
}
var Za;
function Qa() {
  return (Qa = e(() => {
    ((Za = {}),
      (Za = {
        longPressMessage: `Menüü avamiseks vajutage pikalt või vajutage klahve Alt + allanool`,
      }));
  }))();
}
var $a;
function eo() {
  return (eo = e(() => {
    (($a = {}),
      ($a = {
        longPressMessage: `Avaa valikko painamalla pohjassa tai näppäinyhdistelmällä Alt + Alanuoli`,
      }));
  }))();
}
var to;
function no() {
  return (no = e(() => {
    ((to = {}),
      (to = {
        longPressMessage: `Appuyez de manière prolongée ou appuyez sur Alt\xA0+\xA0Flèche vers le bas pour ouvrir le menu.`,
      }));
  }))();
}
var ro;
function io() {
  return (io = e(() => {
    ((ro = {}),
      (ro = {
        longPressMessage: `לחץ לחיצה ארוכה או הקש Alt + ArrowDown כדי לפתוח את התפריט`,
      }));
  }))();
}
var ao;
function oo() {
  return (oo = e(() => {
    ((ao = {}),
      (ao = {
        longPressMessage: `Dugo pritisnite ili pritisnite Alt + strelicu prema dolje za otvaranje izbornika`,
      }));
  }))();
}
var so;
function co() {
  return (co = e(() => {
    ((so = {}),
      (so = {
        longPressMessage: `Nyomja meg hosszan, vagy nyomja meg az Alt + lefele nyíl gombot a menü megnyitásához`,
      }));
  }))();
}
var lo;
function uo() {
  return (uo = e(() => {
    ((lo = {}),
      (lo = {
        longPressMessage: `Premi a lungo o premi Alt + Freccia giù per aprire il menu`,
      }));
  }))();
}
var fo;
function po() {
  return (po = e(() => {
    ((fo = {}),
      (fo = {
        longPressMessage: `長押しまたは Alt+下矢印キーでメニューを開く`,
      }));
  }))();
}
var mo;
function ho() {
  return (ho = e(() => {
    ((mo = {}),
      (mo = {
        longPressMessage: `길게 누르거나 Alt + 아래쪽 화살표를 눌러 메뉴 열기`,
      }));
  }))();
}
var go;
function _o() {
  return (_o = e(() => {
    ((go = {}),
      (go = {
        longPressMessage: `Norėdami atidaryti meniu, nuspaudę palaikykite arba paspauskite „Alt + ArrowDown“.`,
      }));
  }))();
}
var vo;
function yo() {
  return (yo = e(() => {
    ((vo = {}),
      (vo = {
        longPressMessage: `Lai atvērtu izvēlni, turiet nospiestu vai nospiediet taustiņu kombināciju Alt + lejupvērstā bultiņa`,
      }));
  }))();
}
var bo;
function xo() {
  return (xo = e(() => {
    ((bo = {}),
      (bo = {
        longPressMessage: `Langt trykk eller trykk Alt + PilNed for å åpne menyen`,
      }));
  }))();
}
var So;
function Co() {
  return (Co = e(() => {
    ((So = {}),
      (So = {
        longPressMessage: `Druk lang op Alt + pijl-omlaag of druk op Alt om het menu te openen`,
      }));
  }))();
}
var wo;
function To() {
  return (To = e(() => {
    ((wo = {}),
      (wo = {
        longPressMessage: `Naciśnij i przytrzymaj lub naciśnij klawisze Alt + Strzałka w dół, aby otworzyć menu`,
      }));
  }))();
}
var Eo;
function Do() {
  return (Do = e(() => {
    ((Eo = {}),
      (Eo = {
        longPressMessage: `Pressione e segure ou pressione Alt + Seta para baixo para abrir o menu`,
      }));
  }))();
}
var Oo;
function ko() {
  return (ko = e(() => {
    ((Oo = {}),
      (Oo = {
        longPressMessage: `Prima continuamente ou prima Alt + Seta Para Baixo para abrir o menu`,
      }));
  }))();
}
var Ao;
function jo() {
  return (jo = e(() => {
    ((Ao = {}),
      (Ao = {
        longPressMessage: `Apăsați lung sau apăsați pe Alt + săgeată în jos pentru a deschide meniul`,
      }));
  }))();
}
var Mo;
function No() {
  return (No = e(() => {
    ((Mo = {}),
      (Mo = {
        longPressMessage: `Нажмите и удерживайте или нажмите Alt + Стрелка вниз, чтобы открыть меню`,
      }));
  }))();
}
var Po;
function Fo() {
  return (Fo = e(() => {
    ((Po = {}),
      (Po = {
        longPressMessage: `Ponuku otvoríte dlhým stlačením alebo stlačením klávesu Alt + klávesu so šípkou nadol`,
      }));
  }))();
}
var Io;
function Lo() {
  return (Lo = e(() => {
    ((Io = {}),
      (Io = {
        longPressMessage: `Za odprtje menija pritisnite in držite gumb ali pritisnite Alt+puščica navzdol`,
      }));
  }))();
}
var Ro;
function zo() {
  return (zo = e(() => {
    ((Ro = {}),
      (Ro = {
        longPressMessage: `Dugo pritisnite ili pritisnite Alt + strelicu prema dole da otvorite meni`,
      }));
  }))();
}
var Bo;
function Vo() {
  return (Vo = e(() => {
    ((Bo = {}),
      (Bo = {
        longPressMessage: `Håll nedtryckt eller tryck på Alt + pil nedåt för att öppna menyn`,
      }));
  }))();
}
var Ho;
function Uo() {
  return (Uo = e(() => {
    ((Ho = {}),
      (Ho = {
        longPressMessage: `Menüyü açmak için uzun basın veya Alt + Aşağı Ok tuşuna basın`,
      }));
  }))();
}
var Wo;
function Go() {
  return (Go = e(() => {
    ((Wo = {}),
      (Wo = {
        longPressMessage: `Довго або звичайно натисніть комбінацію клавіш Alt і стрілка вниз, щоб відкрити меню`,
      }));
  }))();
}
var Ko;
function qo() {
  return (qo = e(() => {
    ((Ko = {}),
      (Ko = { longPressMessage: `长按或按 Alt + 向下方向键以打开菜单` }));
  }))();
}
var Jo;
function Yo() {
  return (Yo = e(() => {
    ((Jo = {}), (Jo = { longPressMessage: `長按或按 Alt+向下鍵以開啟功能表` }));
  }))();
}
var Xo;
function Zo() {
  return (Zo = e(() => {
    (Ia(),
      Ra(),
      Ba(),
      Ha(),
      Wa(),
      Ka(),
      Ja(),
      Xa(),
      Qa(),
      eo(),
      no(),
      io(),
      oo(),
      co(),
      uo(),
      po(),
      ho(),
      _o(),
      yo(),
      xo(),
      Co(),
      To(),
      Do(),
      ko(),
      jo(),
      No(),
      Fo(),
      Lo(),
      zo(),
      Vo(),
      Uo(),
      Go(),
      qo(),
      Yo(),
      (Xo = {}),
      (Xo = {
        'ar-AE': Fa,
        'bg-BG': La,
        'cs-CZ': za,
        'da-DK': Va,
        'de-DE': Ua,
        'el-GR': Ga,
        'en-US': qa,
        'es-ES': Ya,
        'et-EE': Za,
        'fi-FI': $a,
        'fr-FR': to,
        'he-IL': ro,
        'hr-HR': ao,
        'hu-HU': so,
        'it-IT': lo,
        'ja-JP': fo,
        'ko-KR': mo,
        'lt-LT': go,
        'lv-LV': vo,
        'nb-NO': bo,
        'nl-NL': So,
        'pl-PL': wo,
        'pt-BR': Eo,
        'pt-PT': Oo,
        'ro-RO': Ao,
        'ru-RU': Mo,
        'sk-SK': Po,
        'sl-SI': Io,
        'sr-SP': Ro,
        'sv-SE': Bo,
        'tr-TR': Ho,
        'uk-UA': Wo,
        'zh-CN': Ko,
        'zh-TW': Jo,
      }));
  }))();
}
function Qo(e) {
  let { onContextMenu: t } = e,
    n = (0, $o.useRef)(!1),
    { longPressProps: r } = st({
      onLongPressStart() {
        n.current = !1;
      },
      onLongPress(e) {
        n.current
          ? (n.current = !1)
          : t?.({ target: e.target, x: e.x, y: e.y });
      },
    });
  return t
    ? {
        contextMenuProps: g(x() ? r : {}, {
          onContextMenu(e) {
            (e.stopPropagation(), e.preventDefault(), (n.current = !0));
            let r = e.currentTarget.getBoundingClientRect();
            t({
              target: e.currentTarget,
              x: e.clientX - r.x,
              y: e.clientY - r.y,
            });
          },
          onKeyDown(e) {
            if (y() && e.ctrlKey && e.key === `Enter`) {
              n.current = !1;
              let r = e.currentTarget;
              (e.stopPropagation(),
                setTimeout(() => {
                  if (n.current) n.current = !1;
                  else {
                    let e = r.getBoundingClientRect();
                    t({ target: r, x: e.width / 2, y: e.height / 2 });
                  }
                }, 10));
            }
          },
        }),
      }
    : { contextMenuProps: {} };
}
var $o;
function es() {
  return (es = e(() => {
    (N(), m(), Dt(), ($o = o()));
  }))();
}
function ts(e, t, n) {
  let { type: r } = e,
    { isOpen: i } = t;
  (0, ns.useEffect)(() => {
    n && n.current && Xn.set(n.current, t.close);
  });
  let a;
  r === `menu` ? (a = !0) : r === `listbox` && (a = `listbox`);
  let o = le();
  return {
    triggerProps: {
      'aria-haspopup': a,
      'aria-expanded': i,
      'aria-controls': i ? o : void 0,
      onPress: t.toggle,
    },
    overlayProps: { id: o },
  };
}
var ns;
function rs() {
  return (rs = e(() => {
    (Zn(), w(), (ns = o()));
  }))();
}
function is(e) {
  return e && e.__esModule ? e.default : e;
}
function as(e, t, n) {
  let { type: r = `menu`, isDisabled: i, trigger: a = `press` } = e,
    o = le(),
    { triggerProps: s, overlayProps: c } = ts({ type: r }, t, n),
    l = (e, n, r = `first`) => {
      if (!e || n.isDefaultPrevented()) return !1;
      t.toggle(r);
    },
    { keyboardProps: u } = D({
      isDisabled: i,
      shortcuts: {
        Enter: (e) => l(a !== `longPress`, e, `first`),
        ' ': (e) => l(a !== `longPress`, e, `first`),
        ArrowDown: (e) => l(a !== `longPress`, e, `first`),
        ArrowUp: (e) => l(a !== `longPress`, e, `last`),
        'Alt+Enter': (e) => l(a === `longPress`, e, `first`),
        'Alt+ ': (e) => l(a === `longPress`, e, `first`),
        'Alt+ArrowDown': (e) => l(!0, e, `first`),
        'Alt+ArrowUp': (e) => l(!0, e, `last`),
      },
    }),
    d = Fe(is(Xo), `@react-aria/menu`),
    { longPressProps: f } = st({
      isDisabled: i || a !== `longPress`,
      accessibilityDescription: d.format(`longPressMessage`),
      onLongPressStart() {
        t.close();
      },
      onLongPress() {
        t.open(`first`);
      },
    }),
    p = {
      preventFocusOnPress: !0,
      onPressStart(e) {
        e.pointerType !== `touch` &&
          e.pointerType !== `keyboard` &&
          !i &&
          (ve(e.target), t.open(e.pointerType === `virtual` ? `first` : null));
      },
      onPress(e) {
        e.pointerType === `touch` && !i && (ve(e.target), t.toggle());
      },
    };
  delete s.onPress;
  let { contextMenuProps: m } = Qo({
    onContextMenu(e) {
      let n = e.target.getBoundingClientRect();
      (t.setPoint({ x: n.x + e.x, y: n.y + e.y }), t.open());
    },
  });
  (0, os.useEffect)(() => {
    if (t.isOpen && a === `contextMenu`) {
      let e = (e) => {
        (e.button === 2 || (e.button === 0 && e.ctrlKey === !0)) &&
          U(e) === document.body &&
          t.close();
      };
      return (
        document.addEventListener(`mousedown`, e),
        () => document.removeEventListener(`mousedown`, e)
      );
    }
  }, [t, a]);
  let h;
  if (a === `press`) h = { ...p, ...u };
  else if (a === `longPress`) h = { ...f, ...u };
  else if (a === `contextMenu`) {
    h = m;
    let {
      'aria-haspopup': e,
      'aria-expanded': t,
      'aria-controls': n,
      ...r
    } = s;
    s = r;
  }
  return {
    menuTriggerProps: { ...s, ...h, id: o },
    menuProps: {
      ...c,
      'aria-labelledby': o,
      autoFocus: t.focusStrategy || !0,
      onClose: t.close,
    },
  };
}
var os;
function ss() {
  return (ss = e(() => {
    (H(), Zo(), es(), w(), ue(), Pe(), Dt(), rs(), (os = o()));
  }))();
}
var cs, ls;
function us() {
  return (us = e(() => {
    ((cs = t(o(), 1)), (ls = (0, cs.createContext)(null)));
  }))();
}
var ds;
function fs() {
  return (fs = e(() => {
    ((ds = {}),
      (ds = {
        buttonLabel: `عرض المقترحات`,
        countAnnouncement: (e, t) =>
          `${t.plural(e.optionCount, { one: () => `${t.number(e.optionCount)} \u{62E}\u{64A}\u{627}\u{631}`, other: () => `${t.number(e.optionCount)} \u{62E}\u{64A}\u{627}\u{631}\u{627}\u{62A}` })} \u{645}\u{62A}\u{627}\u{62D}\u{629}.`,
        focusAnnouncement: (e, t) =>
          `${t.select({ true: () => `\u{627}\u{644}\u{645}\u{62C}\u{645}\u{648}\u{639}\u{629} \u{627}\u{644}\u{645}\u{62F}\u{62E}\u{644}\u{629} ${e.groupTitle}, \u{645}\u{639} ${t.plural(e.groupCount, { one: () => `${t.number(e.groupCount)} \u{62E}\u{64A}\u{627}\u{631}`, other: () => `${t.number(e.groupCount)} \u{62E}\u{64A}\u{627}\u{631}\u{627}\u{62A}` })}. `, other: `` }, e.isGroupChange)}${e.optionText}${t.select({ true: `, محدد`, other: `` }, e.isSelected)}`,
        listboxLabel: `مقترحات`,
        selectedAnnouncement: (e) =>
          `${e.optionText}\u{60C} \u{645}\u{62D}\u{62F}\u{62F}`,
      }));
  }))();
}
var ps;
function ms() {
  return (ms = e(() => {
    ((ps = {}),
      (ps = {
        buttonLabel: `Покажи предложения`,
        countAnnouncement: (e, t) =>
          `${t.plural(e.optionCount, { one: () => `${t.number(e.optionCount)} \u{43E}\u{43F}\u{446}\u{438}\u{44F}`, other: () => `${t.number(e.optionCount)} \u{43E}\u{43F}\u{446}\u{438}\u{438}` })} \u{43D}\u{430} \u{440}\u{430}\u{437}\u{43F}\u{43E}\u{43B}\u{43E}\u{436}\u{435}\u{43D}\u{438}\u{435}.`,
        focusAnnouncement: (e, t) =>
          `${t.select({ true: () => `\u{412}\u{44A}\u{432}\u{435}\u{434}\u{435}\u{43D}\u{430} \u{433}\u{440}\u{443}\u{43F}\u{430} ${e.groupTitle}, \u{441} ${t.plural(e.groupCount, { one: () => `${t.number(e.groupCount)} \u{43E}\u{43F}\u{446}\u{438}\u{44F}`, other: () => `${t.number(e.groupCount)} \u{43E}\u{43F}\u{446}\u{438}\u{438}` })}. `, other: `` }, e.isGroupChange)}${e.optionText}${t.select({ true: `, избрани`, other: `` }, e.isSelected)}`,
        listboxLabel: `Предложения`,
        selectedAnnouncement: (e) =>
          `${e.optionText}, \u{438}\u{437}\u{431}\u{440}\u{430}\u{43D}\u{438}`,
      }));
  }))();
}
var hs;
function gs() {
  return (gs = e(() => {
    ((hs = {}),
      (hs = {
        buttonLabel: `Zobrazit doporučení`,
        countAnnouncement: (e, t) =>
          `K dispozici ${t.plural(e.optionCount, { one: () => `je ${t.number(e.optionCount)} mo\u{17E}nost`, other: () => `jsou/je ${t.number(e.optionCount)} mo\u{17E}nosti/-\xed` })}.`,
        focusAnnouncement: (e, t) =>
          `${t.select({ true: () => `Zadan\xe1 skupina \u{201E}${e.groupTitle}\u{201C} ${t.plural(e.groupCount, { one: () => `s ${t.number(e.groupCount)} mo\u{17E}nost\xed`, other: () => `se ${t.number(e.groupCount)} mo\u{17E}nostmi` })}. `, other: `` }, e.isGroupChange)}${e.optionText}${t.select({ true: ` (vybráno)`, other: `` }, e.isSelected)}`,
        listboxLabel: `Návrhy`,
        selectedAnnouncement: (e) => `${e.optionText}, vybr\xe1no`,
      }));
  }))();
}
var _s;
function vs() {
  return (vs = e(() => {
    ((_s = {}),
      (_s = {
        buttonLabel: `Vis forslag`,
        countAnnouncement: (e, t) =>
          `${t.plural(e.optionCount, { one: () => `${t.number(e.optionCount)} mulighed tilg\xe6ngelig`, other: () => `${t.number(e.optionCount)} muligheder tilg\xe6ngelige` })}.`,
        focusAnnouncement: (e, t) =>
          `${t.select({ true: () => `Angivet gruppe ${e.groupTitle}, med ${t.plural(e.groupCount, { one: () => `${t.number(e.groupCount)} mulighed`, other: () => `${t.number(e.groupCount)} muligheder` })}. `, other: `` }, e.isGroupChange)}${e.optionText}${t.select({ true: `, valgt`, other: `` }, e.isSelected)}`,
        listboxLabel: `Forslag`,
        selectedAnnouncement: (e) => `${e.optionText}, valgt`,
      }));
  }))();
}
var ys;
function bs() {
  return (bs = e(() => {
    ((ys = {}),
      (ys = {
        buttonLabel: `Empfehlungen anzeigen`,
        countAnnouncement: (e, t) =>
          `${t.plural(e.optionCount, { one: () => `${t.number(e.optionCount)} Option`, other: () => `${t.number(e.optionCount)} Optionen` })} verf\xfcgbar.`,
        focusAnnouncement: (e, t) =>
          `${t.select({ true: () => `Eingetretene Gruppe ${e.groupTitle}, mit ${t.plural(e.groupCount, { one: () => `${t.number(e.groupCount)} Option`, other: () => `${t.number(e.groupCount)} Optionen` })}. `, other: `` }, e.isGroupChange)}${e.optionText}${t.select({ true: `, ausgewählt`, other: `` }, e.isSelected)}`,
        listboxLabel: `Empfehlungen`,
        selectedAnnouncement: (e) => `${e.optionText}, ausgew\xe4hlt`,
      }));
  }))();
}
var xs;
function Ss() {
  return (Ss = e(() => {
    ((xs = {}),
      (xs = {
        buttonLabel: `Προβολή προτάσεων`,
        countAnnouncement: (e, t) =>
          `${t.plural(e.optionCount, { one: () => `${t.number(e.optionCount)} \u{3B5}\u{3C0}\u{3B9}\u{3BB}\u{3BF}\u{3B3}\u{3AE}`, other: () => `${t.number(e.optionCount)} \u{3B5}\u{3C0}\u{3B9}\u{3BB}\u{3BF}\u{3B3}\u{3AD}\u{3C2} ` })} \u{3B4}\u{3B9}\u{3B1}\u{3B8}\u{3AD}\u{3C3}\u{3B9}\u{3BC}\u{3B5}\u{3C2}.`,
        focusAnnouncement: (e, t) =>
          `${t.select({ true: () => `\u{395}\u{3B9}\u{3C3}\u{3B1}\u{3B3}\u{3BC}\u{3AD}\u{3BD}\u{3B7} \u{3BF}\u{3BC}\u{3AC}\u{3B4}\u{3B1} ${e.groupTitle}, \u{3BC}\u{3B5} ${t.plural(e.groupCount, { one: () => `${t.number(e.groupCount)} \u{3B5}\u{3C0}\u{3B9}\u{3BB}\u{3BF}\u{3B3}\u{3AE}`, other: () => `${t.number(e.groupCount)} \u{3B5}\u{3C0}\u{3B9}\u{3BB}\u{3BF}\u{3B3}\u{3AD}\u{3C2}` })}. `, other: `` }, e.isGroupChange)}${e.optionText}${t.select({ true: `, επιλεγμένο`, other: `` }, e.isSelected)}`,
        listboxLabel: `Προτάσεις`,
        selectedAnnouncement: (e) =>
          `${e.optionText}, \u{3B5}\u{3C0}\u{3B9}\u{3BB}\u{3AD}\u{3C7}\u{3B8}\u{3B7}\u{3BA}\u{3B5}`,
      }));
  }))();
}
var Cs;
function ws() {
  return (ws = e(() => {
    ((Cs = {}),
      (Cs = {
        focusAnnouncement: (e, t) =>
          `${t.select({ true: () => `Entered group ${e.groupTitle}, with ${t.plural(e.groupCount, { one: () => `${t.number(e.groupCount)} option`, other: () => `${t.number(e.groupCount)} options` })}. `, other: `` }, e.isGroupChange)}${e.optionText}${t.select({ true: `, selected`, other: `` }, e.isSelected)}`,
        countAnnouncement: (e, t) =>
          `${t.plural(e.optionCount, { one: () => `${t.number(e.optionCount)} option`, other: () => `${t.number(e.optionCount)} options` })} available.`,
        selectedAnnouncement: (e) => `${e.optionText}, selected`,
        buttonLabel: `Show suggestions`,
        listboxLabel: `Suggestions`,
      }));
  }))();
}
var Ts;
function Es() {
  return (Es = e(() => {
    ((Ts = {}),
      (Ts = {
        buttonLabel: `Mostrar sugerencias`,
        countAnnouncement: (e, t) =>
          `${t.plural(e.optionCount, { one: () => `${t.number(e.optionCount)} opci\xf3n`, other: () => `${t.number(e.optionCount)} opciones` })} disponible(s).`,
        focusAnnouncement: (e, t) =>
          `${t.select({ true: () => `Se ha unido al grupo ${e.groupTitle}, con ${t.plural(e.groupCount, { one: () => `${t.number(e.groupCount)} opci\xf3n`, other: () => `${t.number(e.groupCount)} opciones` })}. `, other: `` }, e.isGroupChange)}${e.optionText}${t.select({ true: `, seleccionado`, other: `` }, e.isSelected)}`,
        listboxLabel: `Sugerencias`,
        selectedAnnouncement: (e) => `${e.optionText}, seleccionado`,
      }));
  }))();
}
var Ds;
function Os() {
  return (Os = e(() => {
    ((Ds = {}),
      (Ds = {
        buttonLabel: `Kuva soovitused`,
        countAnnouncement: (e, t) =>
          `${t.plural(e.optionCount, { one: () => `${t.number(e.optionCount)} valik`, other: () => `${t.number(e.optionCount)} valikud` })} saadaval.`,
        focusAnnouncement: (e, t) =>
          `${t.select({ true: () => `Sisestatud r\xfchm ${e.groupTitle}, valikuga ${t.plural(e.groupCount, { one: () => `${t.number(e.groupCount)} valik`, other: () => `${t.number(e.groupCount)} valikud` })}. `, other: `` }, e.isGroupChange)}${e.optionText}${t.select({ true: `, valitud`, other: `` }, e.isSelected)}`,
        listboxLabel: `Soovitused`,
        selectedAnnouncement: (e) => `${e.optionText}, valitud`,
      }));
  }))();
}
var ks;
function As() {
  return (As = e(() => {
    ((ks = {}),
      (ks = {
        buttonLabel: `Näytä ehdotukset`,
        countAnnouncement: (e, t) =>
          `${t.plural(e.optionCount, { one: () => `${t.number(e.optionCount)} vaihtoehto`, other: () => `${t.number(e.optionCount)} vaihtoehtoa` })} saatavilla.`,
        focusAnnouncement: (e, t) =>
          `${t.select({ true: () => `Siirtyi ryhm\xe4\xe4n ${e.groupTitle}, jossa ${t.plural(e.groupCount, { one: () => `${t.number(e.groupCount)} vaihtoehto`, other: () => `${t.number(e.groupCount)} vaihtoehtoa` })}.`, other: `` }, e.isGroupChange)}${e.optionText}${t.select({ true: `, valittu`, other: `` }, e.isSelected)}`,
        listboxLabel: `Ehdotukset`,
        selectedAnnouncement: (e) => `${e.optionText}, valittu`,
      }));
  }))();
}
var js;
function Ms() {
  return (Ms = e(() => {
    ((js = {}),
      (js = {
        buttonLabel: `Afficher les suggestions`,
        countAnnouncement: (e, t) =>
          `${t.plural(e.optionCount, { one: () => `${t.number(e.optionCount)} option`, other: () => `${t.number(e.optionCount)} options` })} disponible(s).`,
        focusAnnouncement: (e, t) =>
          `${t.select({ true: () => `Groupe ${e.groupTitle} rejoint, avec ${t.plural(e.groupCount, { one: () => `${t.number(e.groupCount)} option`, other: () => `${t.number(e.groupCount)} options` })}. `, other: `` }, e.isGroupChange)}${e.optionText}${t.select({ true: `, sélectionné(s)`, other: `` }, e.isSelected)}`,
        listboxLabel: `Suggestions`,
        selectedAnnouncement: (e) => `${e.optionText}, s\xe9lectionn\xe9`,
      }));
  }))();
}
var Ns;
function Ps() {
  return (Ps = e(() => {
    ((Ns = {}),
      (Ns = {
        buttonLabel: `הצג הצעות`,
        countAnnouncement: (e, t) =>
          `${t.plural(e.optionCount, { one: () => `\u{5D0}\u{5E4}\u{5E9}\u{5E8}\u{5D5}\u{5EA} ${t.number(e.optionCount)}`, other: () => `${t.number(e.optionCount)} \u{5D0}\u{5E4}\u{5E9}\u{5E8}\u{5D5}\u{5D9}\u{5D5}\u{5EA}` })} \u{5D1}\u{5DE}\u{5E6}\u{5D1} \u{5D6}\u{5DE}\u{5D9}\u{5DF}.`,
        focusAnnouncement: (e, t) =>
          `${t.select({ true: () => `\u{5E0}\u{5DB}\u{5E0}\u{5E1} \u{5DC}\u{5E7}\u{5D1}\u{5D5}\u{5E6}\u{5D4} ${e.groupTitle}, \u{5E2}\u{5DD} ${t.plural(e.groupCount, { one: () => `\u{5D0}\u{5E4}\u{5E9}\u{5E8}\u{5D5}\u{5EA} ${t.number(e.groupCount)}`, other: () => `${t.number(e.groupCount)} \u{5D0}\u{5E4}\u{5E9}\u{5E8}\u{5D5}\u{5D9}\u{5D5}\u{5EA}` })}. `, other: `` }, e.isGroupChange)}${e.optionText}${t.select({ true: `, נבחר`, other: `` }, e.isSelected)}`,
        listboxLabel: `הצעות`,
        selectedAnnouncement: (e) =>
          `${e.optionText}, \u{5E0}\u{5D1}\u{5D7}\u{5E8}`,
      }));
  }))();
}
var Fs;
function Is() {
  return (Is = e(() => {
    ((Fs = {}),
      (Fs = {
        buttonLabel: `Prikaži prijedloge`,
        countAnnouncement: (e, t) =>
          `Dostupno jo\u{161}: ${t.plural(e.optionCount, { one: () => `${t.number(e.optionCount)} opcija`, other: () => `${t.number(e.optionCount)} opcije/a` })}.`,
        focusAnnouncement: (e, t) =>
          `${t.select({ true: () => `Unesena skupina ${e.groupTitle}, s ${t.plural(e.groupCount, { one: () => `${t.number(e.groupCount)} opcijom`, other: () => `${t.number(e.groupCount)} opcije/a` })}. `, other: `` }, e.isGroupChange)}${e.optionText}${t.select({ true: `, odabranih`, other: `` }, e.isSelected)}`,
        listboxLabel: `Prijedlozi`,
        selectedAnnouncement: (e) => `${e.optionText}, odabrano`,
      }));
  }))();
}
var Ls;
function Rs() {
  return (Rs = e(() => {
    ((Ls = {}),
      (Ls = {
        buttonLabel: `Javaslatok megjelenítése`,
        countAnnouncement: (e, t) =>
          `${t.plural(e.optionCount, { one: () => `${t.number(e.optionCount)} lehet\u{151}s\xe9g`, other: () => `${t.number(e.optionCount)} lehet\u{151}s\xe9g` })} \xe1ll rendelkez\xe9sre.`,
        focusAnnouncement: (e, t) =>
          `${t.select({ true: () => `Bel\xe9pett a(z) ${e.groupTitle} csoportba, amely ${t.plural(e.groupCount, { one: () => `${t.number(e.groupCount)} lehet\u{151}s\xe9get`, other: () => `${t.number(e.groupCount)} lehet\u{151}s\xe9get` })} tartalmaz. `, other: `` }, e.isGroupChange)}${e.optionText}${t.select({ true: `, kijelölve`, other: `` }, e.isSelected)}`,
        listboxLabel: `Javaslatok`,
        selectedAnnouncement: (e) => `${e.optionText}, kijel\xf6lve`,
      }));
  }))();
}
var zs;
function Bs() {
  return (Bs = e(() => {
    ((zs = {}),
      (zs = {
        buttonLabel: `Mostra suggerimenti`,
        countAnnouncement: (e, t) =>
          `${t.plural(e.optionCount, { one: () => `${t.number(e.optionCount)} opzione disponibile`, other: () => `${t.number(e.optionCount)} opzioni disponibili` })}.`,
        focusAnnouncement: (e, t) =>
          `${t.select({ true: () => `Ingresso nel gruppo ${e.groupTitle}, con ${t.plural(e.groupCount, { one: () => `${t.number(e.groupCount)} opzione`, other: () => `${t.number(e.groupCount)} opzioni` })}. `, other: `` }, e.isGroupChange)}${e.optionText}${t.select({ true: `, selezionato`, other: `` }, e.isSelected)}`,
        listboxLabel: `Suggerimenti`,
        selectedAnnouncement: (e) => `${e.optionText}, selezionato`,
      }));
  }))();
}
var Vs;
function Hs() {
  return (Hs = e(() => {
    ((Vs = {}),
      (Vs = {
        buttonLabel: `候補を表示`,
        countAnnouncement: (e, t) =>
          `${t.plural(e.optionCount, { one: () => `${t.number(e.optionCount)} \u{500B}\u{306E}\u{30AA}\u{30D7}\u{30B7}\u{30E7}\u{30F3}`, other: () => `${t.number(e.optionCount)} \u{500B}\u{306E}\u{30AA}\u{30D7}\u{30B7}\u{30E7}\u{30F3}` })}\u{3092}\u{5229}\u{7528}\u{3067}\u{304D}\u{307E}\u{3059}\u{3002}`,
        focusAnnouncement: (e, t) =>
          `${t.select({ true: () => `\u{5165}\u{529B}\u{3055}\u{308C}\u{305F}\u{30B0}\u{30EB}\u{30FC}\u{30D7} ${e.groupTitle}\u{3001}${t.plural(e.groupCount, { one: () => `${t.number(e.groupCount)} \u{500B}\u{306E}\u{30AA}\u{30D7}\u{30B7}\u{30E7}\u{30F3}`, other: () => `${t.number(e.groupCount)} \u{500B}\u{306E}\u{30AA}\u{30D7}\u{30B7}\u{30E7}\u{30F3}` })}\u{3092}\u{542B}\u{3080}\u{3002}`, other: `` }, e.isGroupChange)}${e.optionText}${t.select({ true: `、選択済み`, other: `` }, e.isSelected)}`,
        listboxLabel: `候補`,
        selectedAnnouncement: (e) =>
          `${e.optionText}\u{3001}\u{9078}\u{629E}\u{6E08}\u{307F}`,
      }));
  }))();
}
var Us;
function Ws() {
  return (Ws = e(() => {
    ((Us = {}),
      (Us = {
        buttonLabel: `제안 사항 표시`,
        countAnnouncement: (e, t) =>
          `${t.plural(e.optionCount, { one: () => `${t.number(e.optionCount)}\u{AC1C} \u{C635}\u{C158}`, other: () => `${t.number(e.optionCount)}\u{AC1C} \u{C635}\u{C158}` })}\u{C744} \u{C0AC}\u{C6A9}\u{D560} \u{C218} \u{C788}\u{C2B5}\u{B2C8}\u{B2E4}.`,
        focusAnnouncement: (e, t) =>
          `${t.select({ true: () => `\u{C785}\u{B825}\u{D55C} \u{ADF8}\u{B8F9} ${e.groupTitle}, ${t.plural(e.groupCount, { one: () => `${t.number(e.groupCount)}\u{AC1C} \u{C635}\u{C158}`, other: () => `${t.number(e.groupCount)}\u{AC1C} \u{C635}\u{C158}` })}. `, other: `` }, e.isGroupChange)}${e.optionText}${t.select({ true: `, 선택됨`, other: `` }, e.isSelected)}`,
        listboxLabel: `제안`,
        selectedAnnouncement: (e) =>
          `${e.optionText}, \u{C120}\u{D0DD}\u{B428}`,
      }));
  }))();
}
var Gs;
function Ks() {
  return (Ks = e(() => {
    ((Gs = {}),
      (Gs = {
        buttonLabel: `Rodyti pasiūlymus`,
        countAnnouncement: (e, t) =>
          `Yra ${t.plural(e.optionCount, { one: () => `${t.number(e.optionCount)} parinktis`, other: () => `${t.number(e.optionCount)} parinktys (-i\u{173})` })}.`,
        focusAnnouncement: (e, t) =>
          `${t.select({ true: () => `\u{12E}vesta grup\u{117} ${e.groupTitle}, su ${t.plural(e.groupCount, { one: () => `${t.number(e.groupCount)} parinktimi`, other: () => `${t.number(e.groupCount)} parinktimis (-i\u{173})` })}. `, other: `` }, e.isGroupChange)}${e.optionText}${t.select({ true: `, pasirinkta`, other: `` }, e.isSelected)}`,
        listboxLabel: `Pasiūlymai`,
        selectedAnnouncement: (e) => `${e.optionText}, pasirinkta`,
      }));
  }))();
}
var qs;
function Js() {
  return (Js = e(() => {
    ((qs = {}),
      (qs = {
        buttonLabel: `Rādīt ieteikumus`,
        countAnnouncement: (e, t) =>
          `Pieejamo opciju skaits: ${t.plural(e.optionCount, { one: () => `${t.number(e.optionCount)} opcija`, other: () => `${t.number(e.optionCount)} opcijas` })}.`,
        focusAnnouncement: (e, t) =>
          `${t.select({ true: () => `Ievad\u{12B}ta grupa ${e.groupTitle}, ar ${t.plural(e.groupCount, { one: () => `${t.number(e.groupCount)} opciju`, other: () => `${t.number(e.groupCount)} opcij\u{101}m` })}. `, other: `` }, e.isGroupChange)}${e.optionText}${t.select({ true: `, atlasīta`, other: `` }, e.isSelected)}`,
        listboxLabel: `Ieteikumi`,
        selectedAnnouncement: (e) => `${e.optionText}, atlas\u{12B}ta`,
      }));
  }))();
}
var Ys;
function Xs() {
  return (Xs = e(() => {
    ((Ys = {}),
      (Ys = {
        buttonLabel: `Vis forslag`,
        countAnnouncement: (e, t) =>
          `${t.plural(e.optionCount, { one: () => `${t.number(e.optionCount)} alternativ`, other: () => `${t.number(e.optionCount)} alternativer` })} finnes.`,
        focusAnnouncement: (e, t) =>
          `${t.select({ true: () => `Angitt gruppe ${e.groupTitle}, med ${t.plural(e.groupCount, { one: () => `${t.number(e.groupCount)} alternativ`, other: () => `${t.number(e.groupCount)} alternativer` })}. `, other: `` }, e.isGroupChange)}${e.optionText}${t.select({ true: `, valgt`, other: `` }, e.isSelected)}`,
        listboxLabel: `Forslag`,
        selectedAnnouncement: (e) => `${e.optionText}, valgt`,
      }));
  }))();
}
var Zs;
function Qs() {
  return (Qs = e(() => {
    ((Zs = {}),
      (Zs = {
        buttonLabel: `Suggesties weergeven`,
        countAnnouncement: (e, t) =>
          `${t.plural(e.optionCount, { one: () => `${t.number(e.optionCount)} optie`, other: () => `${t.number(e.optionCount)} opties` })} beschikbaar.`,
        focusAnnouncement: (e, t) =>
          `${t.select({ true: () => `Groep ${e.groupTitle} ingevoerd met ${t.plural(e.groupCount, { one: () => `${t.number(e.groupCount)} optie`, other: () => `${t.number(e.groupCount)} opties` })}. `, other: `` }, e.isGroupChange)}${e.optionText}${t.select({ true: `, geselecteerd`, other: `` }, e.isSelected)}`,
        listboxLabel: `Suggesties`,
        selectedAnnouncement: (e) => `${e.optionText}, geselecteerd`,
      }));
  }))();
}
var $s;
function ec() {
  return (ec = e(() => {
    (($s = {}),
      ($s = {
        buttonLabel: `Wyświetlaj sugestie`,
        countAnnouncement: (e, t) =>
          `dost\u{119}pna/dost\u{119}pne(-nych) ${t.plural(e.optionCount, { one: () => `${t.number(e.optionCount)} opcja`, other: () => `${t.number(e.optionCount)} opcje(-i)` })}.`,
        focusAnnouncement: (e, t) =>
          `${t.select({ true: () => `Do\u{142}\u{105}czono do grupy ${e.groupTitle}, z ${t.plural(e.groupCount, { one: () => `${t.number(e.groupCount)} opcj\u{105}`, other: () => `${t.number(e.groupCount)} opcjami` })}. `, other: `` }, e.isGroupChange)}${e.optionText}${t.select({ true: `, wybrano`, other: `` }, e.isSelected)}`,
        listboxLabel: `Sugestie`,
        selectedAnnouncement: (e) => `${e.optionText}, wybrano`,
      }));
  }))();
}
var tc;
function nc() {
  return (nc = e(() => {
    ((tc = {}),
      (tc = {
        buttonLabel: `Mostrar sugestões`,
        countAnnouncement: (e, t) =>
          `${t.plural(e.optionCount, { one: () => `${t.number(e.optionCount)} op\xe7\xe3o`, other: () => `${t.number(e.optionCount)} op\xe7\xf5es` })} dispon\xedvel.`,
        focusAnnouncement: (e, t) =>
          `${t.select({ true: () => `Grupo inserido ${e.groupTitle}, com ${t.plural(e.groupCount, { one: () => `${t.number(e.groupCount)} op\xe7\xe3o`, other: () => `${t.number(e.groupCount)} op\xe7\xf5es` })}. `, other: `` }, e.isGroupChange)}${e.optionText}${t.select({ true: `, selecionado`, other: `` }, e.isSelected)}`,
        listboxLabel: `Sugestões`,
        selectedAnnouncement: (e) => `${e.optionText}, selecionado`,
      }));
  }))();
}
var rc;
function ic() {
  return (ic = e(() => {
    ((rc = {}),
      (rc = {
        buttonLabel: `Apresentar sugestões`,
        countAnnouncement: (e, t) =>
          `${t.plural(e.optionCount, { one: () => `${t.number(e.optionCount)} op\xe7\xe3o`, other: () => `${t.number(e.optionCount)} op\xe7\xf5es` })} dispon\xedvel.`,
        focusAnnouncement: (e, t) =>
          `${t.select({ true: () => `Grupo introduzido ${e.groupTitle}, com ${t.plural(e.groupCount, { one: () => `${t.number(e.groupCount)} op\xe7\xe3o`, other: () => `${t.number(e.groupCount)} op\xe7\xf5es` })}. `, other: `` }, e.isGroupChange)}${e.optionText}${t.select({ true: `, selecionado`, other: `` }, e.isSelected)}`,
        listboxLabel: `Sugestões`,
        selectedAnnouncement: (e) => `${e.optionText}, selecionado`,
      }));
  }))();
}
var ac;
function oc() {
  return (oc = e(() => {
    ((ac = {}),
      (ac = {
        buttonLabel: `Afișare sugestii`,
        countAnnouncement: (e, t) =>
          `${t.plural(e.optionCount, { one: () => `${t.number(e.optionCount)} op\u{21B}iune`, other: () => `${t.number(e.optionCount)} op\u{21B}iuni` })} disponibile.`,
        focusAnnouncement: (e, t) =>
          `${t.select({ true: () => `Grup ${e.groupTitle} introdus, cu ${t.plural(e.groupCount, { one: () => `${t.number(e.groupCount)} op\u{21B}iune`, other: () => `${t.number(e.groupCount)} op\u{21B}iuni` })}. `, other: `` }, e.isGroupChange)}${e.optionText}${t.select({ true: `, selectat`, other: `` }, e.isSelected)}`,
        listboxLabel: `Sugestii`,
        selectedAnnouncement: (e) => `${e.optionText}, selectat`,
      }));
  }))();
}
var sc;
function cc() {
  return (cc = e(() => {
    ((sc = {}),
      (sc = {
        buttonLabel: `Показать предложения`,
        countAnnouncement: (e, t) =>
          `${t.plural(e.optionCount, { one: () => `${t.number(e.optionCount)} \u{43F}\u{430}\u{440}\u{430}\u{43C}\u{435}\u{442}\u{440}`, other: () => `${t.number(e.optionCount)} \u{43F}\u{430}\u{440}\u{430}\u{43C}\u{435}\u{442}\u{440}\u{43E}\u{432}` })} \u{434}\u{43E}\u{441}\u{442}\u{443}\u{43F}\u{43D}\u{43E}.`,
        focusAnnouncement: (e, t) =>
          `${t.select({ true: () => `\u{412}\u{432}\u{435}\u{434}\u{435}\u{43D}\u{43D}\u{430}\u{44F} \u{433}\u{440}\u{443}\u{43F}\u{43F}\u{430} ${e.groupTitle}, \u{441} ${t.plural(e.groupCount, { one: () => `${t.number(e.groupCount)} \u{43F}\u{430}\u{440}\u{430}\u{43C}\u{435}\u{442}\u{440}\u{43E}\u{43C}`, other: () => `${t.number(e.groupCount)} \u{43F}\u{430}\u{440}\u{430}\u{43C}\u{435}\u{442}\u{440}\u{430}\u{43C}\u{438}` })}. `, other: `` }, e.isGroupChange)}${e.optionText}${t.select({ true: `, выбранными`, other: `` }, e.isSelected)}`,
        listboxLabel: `Предложения`,
        selectedAnnouncement: (e) =>
          `${e.optionText}, \u{432}\u{44B}\u{431}\u{440}\u{430}\u{43D}\u{43E}`,
      }));
  }))();
}
var lc;
function uc() {
  return (uc = e(() => {
    ((lc = {}),
      (lc = {
        buttonLabel: `Zobraziť návrhy`,
        countAnnouncement: (e, t) =>
          `${t.plural(e.optionCount, { one: () => `${t.number(e.optionCount)} mo\u{17E}nos\u{165}`, other: () => `${t.number(e.optionCount)} mo\u{17E}nosti/-\xed` })} k dispoz\xedcii.`,
        focusAnnouncement: (e, t) =>
          `${t.select({ true: () => `Zadan\xe1 skupina ${e.groupTitle}, s ${t.plural(e.groupCount, { one: () => `${t.number(e.groupCount)} mo\u{17E}nos\u{165}ou`, other: () => `${t.number(e.groupCount)} mo\u{17E}nos\u{165}ami` })}. `, other: `` }, e.isGroupChange)}${e.optionText}${t.select({ true: `, vybraté`, other: `` }, e.isSelected)}`,
        listboxLabel: `Návrhy`,
        selectedAnnouncement: (e) => `${e.optionText}, vybrat\xe9`,
      }));
  }))();
}
var dc;
function fc() {
  return (fc = e(() => {
    ((dc = {}),
      (dc = {
        buttonLabel: `Prikaži predloge`,
        countAnnouncement: (e, t) =>
          `Na voljo je ${t.plural(e.optionCount, { one: () => `${t.number(e.optionCount)} opcija`, other: () => `${t.number(e.optionCount)} opcije` })}.`,
        focusAnnouncement: (e, t) =>
          `${t.select({ true: () => `Vnesena skupina ${e.groupTitle}, z ${t.plural(e.groupCount, { one: () => `${t.number(e.groupCount)} opcija`, other: () => `${t.number(e.groupCount)} opcije` })}. `, other: `` }, e.isGroupChange)}${e.optionText}${t.select({ true: `, izbrano`, other: `` }, e.isSelected)}`,
        listboxLabel: `Predlogi`,
        selectedAnnouncement: (e) => `${e.optionText}, izbrano`,
      }));
  }))();
}
var pc;
function mc() {
  return (mc = e(() => {
    ((pc = {}),
      (pc = {
        buttonLabel: `Prikaži predloge`,
        countAnnouncement: (e, t) =>
          `Dostupno jo\u{161}: ${t.plural(e.optionCount, { one: () => `${t.number(e.optionCount)} opcija`, other: () => `${t.number(e.optionCount)} opcije/a` })}.`,
        focusAnnouncement: (e, t) =>
          `${t.select({ true: () => `Unesena grupa ${e.groupTitle}, s ${t.plural(e.groupCount, { one: () => `${t.number(e.groupCount)} opcijom`, other: () => `${t.number(e.groupCount)} optione/a` })}. `, other: `` }, e.isGroupChange)}${e.optionText}${t.select({ true: `, izabranih`, other: `` }, e.isSelected)}`,
        listboxLabel: `Predlozi`,
        selectedAnnouncement: (e) => `${e.optionText}, izabrano`,
      }));
  }))();
}
var hc;
function gc() {
  return (gc = e(() => {
    ((hc = {}),
      (hc = {
        buttonLabel: `Visa förslag`,
        countAnnouncement: (e, t) =>
          `${t.plural(e.optionCount, { one: () => `${t.number(e.optionCount)} alternativ`, other: () => `${t.number(e.optionCount)} alternativ` })} tillg\xe4ngliga.`,
        focusAnnouncement: (e, t) =>
          `${t.select({ true: () => `Ingick i gruppen ${e.groupTitle} med ${t.plural(e.groupCount, { one: () => `${t.number(e.groupCount)} alternativ`, other: () => `${t.number(e.groupCount)} alternativ` })}. `, other: `` }, e.isGroupChange)}${e.optionText}${t.select({ true: `, valda`, other: `` }, e.isSelected)}`,
        listboxLabel: `Förslag`,
        selectedAnnouncement: (e) => `${e.optionText}, valda`,
      }));
  }))();
}
var _c;
function vc() {
  return (vc = e(() => {
    ((_c = {}),
      (_c = {
        buttonLabel: `Önerileri göster`,
        countAnnouncement: (e, t) =>
          `${t.plural(e.optionCount, { one: () => `${t.number(e.optionCount)} se\xe7enek`, other: () => `${t.number(e.optionCount)} se\xe7enekler` })} kullan\u{131}labilir.`,
        focusAnnouncement: (e, t) =>
          `${t.select({ true: () => `Girilen grup ${e.groupTitle}, ile ${t.plural(e.groupCount, { one: () => `${t.number(e.groupCount)} se\xe7enek`, other: () => `${t.number(e.groupCount)} se\xe7enekler` })}. `, other: `` }, e.isGroupChange)}${e.optionText}${t.select({ true: `, seçildi`, other: `` }, e.isSelected)}`,
        listboxLabel: `Öneriler`,
        selectedAnnouncement: (e) => `${e.optionText}, se\xe7ildi`,
      }));
  }))();
}
var yc;
function bc() {
  return (bc = e(() => {
    ((yc = {}),
      (yc = {
        buttonLabel: `Показати пропозиції`,
        countAnnouncement: (e, t) =>
          `${t.plural(e.optionCount, { one: () => `${t.number(e.optionCount)} \u{43F}\u{430}\u{440}\u{430}\u{43C}\u{435}\u{442}\u{440}`, other: () => `${t.number(e.optionCount)} \u{43F}\u{430}\u{440}\u{430}\u{43C}\u{435}\u{442}\u{440}\u{438}(-\u{456}\u{432})` })} \u{434}\u{43E}\u{441}\u{442}\u{443}\u{43F}\u{43D}\u{43E}.`,
        focusAnnouncement: (e, t) =>
          `${t.select({ true: () => `\u{412}\u{432}\u{435}\u{434}\u{435}\u{43D}\u{430} \u{433}\u{440}\u{443}\u{43F}\u{430} ${e.groupTitle}, \u{437} ${t.plural(e.groupCount, { one: () => `${t.number(e.groupCount)} \u{43F}\u{430}\u{440}\u{430}\u{43C}\u{435}\u{442}\u{440}`, other: () => `${t.number(e.groupCount)} \u{43F}\u{430}\u{440}\u{430}\u{43C}\u{435}\u{442}\u{440}\u{438}(-\u{456}\u{432})` })}. `, other: `` }, e.isGroupChange)}${e.optionText}${t.select({ true: `, вибрано`, other: `` }, e.isSelected)}`,
        listboxLabel: `Пропозиції`,
        selectedAnnouncement: (e) =>
          `${e.optionText}, \u{432}\u{438}\u{431}\u{440}\u{430}\u{43D}\u{43E}`,
      }));
  }))();
}
var xc;
function Sc() {
  return (Sc = e(() => {
    ((xc = {}),
      (xc = {
        buttonLabel: `显示建议`,
        countAnnouncement: (e, t) =>
          `\u{6709} ${t.plural(e.optionCount, { one: () => `${t.number(e.optionCount)} \u{4E2A}\u{9009}\u{9879}`, other: () => `${t.number(e.optionCount)} \u{4E2A}\u{9009}\u{9879}` })}\u{53EF}\u{7528}\u{3002}`,
        focusAnnouncement: (e, t) =>
          `${t.select({ true: () => `\u{8FDB}\u{5165}\u{4E86} ${e.groupTitle} \u{7EC4}\u{FF0C}\u{5176}\u{4E2D}\u{6709} ${t.plural(e.groupCount, { one: () => `${t.number(e.groupCount)} \u{4E2A}\u{9009}\u{9879}`, other: () => `${t.number(e.groupCount)} \u{4E2A}\u{9009}\u{9879}` })}. `, other: `` }, e.isGroupChange)}${e.optionText}${t.select({ true: `, 已选择`, other: `` }, e.isSelected)}`,
        listboxLabel: `建议`,
        selectedAnnouncement: (e) =>
          `${e.optionText}, \u{5DF2}\u{9009}\u{62E9}`,
      }));
  }))();
}
var Cc;
function wc() {
  return (wc = e(() => {
    ((Cc = {}),
      (Cc = {
        buttonLabel: `顯示建議`,
        countAnnouncement: (e, t) =>
          `${t.plural(e.optionCount, { one: () => `${t.number(e.optionCount)} \u{9078}\u{9805}`, other: () => `${t.number(e.optionCount)} \u{9078}\u{9805}` })} \u{53EF}\u{7528}\u{3002}`,
        focusAnnouncement: (e, t) =>
          `${t.select({ true: () => `\u{8F38}\u{5165}\u{7684}\u{7FA4}\u{7D44} ${e.groupTitle}, \u{6709} ${t.plural(e.groupCount, { one: () => `${t.number(e.groupCount)} \u{9078}\u{9805}`, other: () => `${t.number(e.groupCount)} \u{9078}\u{9805}` })}. `, other: `` }, e.isGroupChange)}${e.optionText}${t.select({ true: `, 已選取`, other: `` }, e.isSelected)}`,
        listboxLabel: `建議`,
        selectedAnnouncement: (e) =>
          `${e.optionText}, \u{5DF2}\u{9078}\u{53D6}`,
      }));
  }))();
}
var Tc;
function Ec() {
  return (Ec = e(() => {
    (fs(),
      ms(),
      gs(),
      vs(),
      bs(),
      Ss(),
      ws(),
      Es(),
      Os(),
      As(),
      Ms(),
      Ps(),
      Is(),
      Rs(),
      Bs(),
      Hs(),
      Ws(),
      Ks(),
      Js(),
      Xs(),
      Qs(),
      ec(),
      nc(),
      ic(),
      oc(),
      cc(),
      uc(),
      fc(),
      mc(),
      gc(),
      vc(),
      bc(),
      Sc(),
      wc(),
      (Tc = {}),
      (Tc = {
        'ar-AE': ds,
        'bg-BG': ps,
        'cs-CZ': hs,
        'da-DK': _s,
        'de-DE': ys,
        'el-GR': xs,
        'en-US': Cs,
        'es-ES': Ts,
        'et-EE': Ds,
        'fi-FI': ks,
        'fr-FR': js,
        'he-IL': Ns,
        'hr-HR': Fs,
        'hu-HU': Ls,
        'it-IT': zs,
        'ja-JP': Vs,
        'ko-KR': Us,
        'lt-LT': Gs,
        'lv-LV': qs,
        'nb-NO': Ys,
        'nl-NL': Zs,
        'pl-PL': $s,
        'pt-BR': tc,
        'pt-PT': rc,
        'ro-RO': ac,
        'ru-RU': sc,
        'sk-SK': lc,
        'sl-SI': dc,
        'sr-SP': pc,
        'sv-SE': hc,
        'tr-TR': _c,
        'uk-UA': yc,
        'zh-CN': xc,
        'zh-TW': Cc,
      }));
  }))();
}
function Dc(e, t, n) {
  let r = L((e) => {
    n && !e.defaultPrevented && n(t);
  });
  (0, Oc.useEffect)(() => {
    let t = e?.current?.form;
    return (
      t?.addEventListener(`reset`, r),
      () => {
        t?.removeEventListener(`reset`, r);
      }
    );
  }, [e]);
}
var Oc;
function kc() {
  return (kc = e(() => {
    (z(), (Oc = o()));
  }))();
}
function Ac(e) {
  let { description: t, errorMessage: n, isInvalid: r, validationState: i } = e,
    { labelProps: a, fieldProps: o } = at(e),
    s = u([!!t, !!n, r, i]),
    c = u([!!t, !!n, r, i]);
  return (
    (o = g(o, {
      'aria-describedby':
        [s, c, e[`aria-describedby`]].filter(Boolean).join(` `) || void 0,
    })),
    {
      labelProps: a,
      fieldProps: o,
      descriptionProps: { id: s },
      errorMessageProps: { id: c },
    }
  );
}
function jc() {
  return (jc = e(() => {
    (it(), m(), w());
  }))();
}
function Mc(e, t, n) {
  let { validationBehavior: r, focus: i } = e;
  E(() => {
    if (
      r === `native` &&
      n?.current &&
      `setCustomValidity` in n.current &&
      !n.current.disabled
    ) {
      let e = t.realtimeValidation.isInvalid
        ? t.realtimeValidation.validationErrors.join(` `) || `Invalid value.`
        : ``;
      (n.current.setCustomValidity(e),
        n.current.hasAttribute(`title`) || (n.current.title = ``),
        t.realtimeValidation.isInvalid || t.updateValidation(Pc(n.current)));
    }
  });
  let a = (0, Ic.useRef)(!1),
    o = L(() => {
      a.current || t.resetValidation();
    }),
    s = L((e) => {
      t.displayValidation.isInvalid || t.commitValidation();
      let r = n?.current?.form;
      (!e.defaultPrevented &&
        n &&
        r &&
        Fc(r) === n.current &&
        (i ? i() : n.current?.focus(), _(`keyboard`)),
        e.preventDefault());
    }),
    c = L(() => {
      t.commitValidation();
    });
  (0, Ic.useEffect)(() => {
    let e = n?.current;
    if (!e) return;
    let t = e.form,
      r = t?.reset;
    return (
      t &&
        (t.reset = () => {
          ((a.current =
            !window.event ||
            (window.event.type === `message` &&
              U(window.event) instanceof MessagePort)),
            r?.call(t),
            (a.current = !1));
        }),
      e.addEventListener(`invalid`, s),
      e.addEventListener(`change`, c),
      t?.addEventListener(`reset`, o),
      () => {
        (e.removeEventListener(`invalid`, s),
          e.removeEventListener(`change`, c),
          t?.removeEventListener(`reset`, o),
          t && (t.reset = r));
      }
    );
  }, [n, r]);
}
function Nc(e) {
  let t = e.validity;
  return {
    badInput: t.badInput,
    customError: t.customError,
    patternMismatch: t.patternMismatch,
    rangeOverflow: t.rangeOverflow,
    rangeUnderflow: t.rangeUnderflow,
    stepMismatch: t.stepMismatch,
    tooLong: t.tooLong,
    tooShort: t.tooShort,
    typeMismatch: t.typeMismatch,
    valueMissing: t.valueMissing,
    valid: t.valid,
  };
}
function Pc(e) {
  return {
    isInvalid: !e.validity.valid,
    validationDetails: Nc(e),
    validationErrors: e.validationMessage ? [e.validationMessage] : [],
  };
}
function Fc(e) {
  for (let t = 0; t < e.elements.length; t++) {
    let n = e.elements[t];
    if (n.validity?.valid === !1) return n;
  }
  return null;
}
var Ic;
function Lc() {
  return (Lc = e(() => {
    (H(), S(), z(), k(), (Ic = o()));
  }))();
}
function Rc(e, t) {
  let {
      inputElementType: n = `input`,
      isDisabled: r = !1,
      isRequired: i = !1,
      isReadOnly: a = !1,
      type: o = `text`,
      validationBehavior: s = `aria`,
    } = e,
    [c, l] = Ke(e.value, e.defaultValue || ``, e.onChange),
    { focusableProps: u } = j(e, t),
    d = Kt({ ...e, value: c }),
    {
      isInvalid: f,
      validationErrors: p,
      validationDetails: m,
    } = d.displayValidation,
    {
      labelProps: h,
      fieldProps: _,
      descriptionProps: v,
      errorMessageProps: y,
    } = Ac({ ...e, isInvalid: f, errorMessage: e.errorMessage || p }),
    b = ke(e, { labelable: !0 }),
    x = { type: o, pattern: e.pattern },
    [S] = (0, zc.useState)(c);
  return (
    Dc(t, e.defaultValue ?? S, l),
    Mc(e, d, t),
    {
      labelProps: h,
      inputProps: g(b, n === `input` ? x : void 0, {
        disabled: r,
        readOnly: a,
        required: i && s === `native`,
        'aria-required': (i && s === `aria`) || void 0,
        'aria-invalid': f || void 0,
        'aria-errormessage': e[`aria-errormessage`],
        'aria-activedescendant': e[`aria-activedescendant`],
        'aria-autocomplete': e[`aria-autocomplete`],
        'aria-haspopup': e[`aria-haspopup`],
        'aria-controls': e[`aria-controls`],
        value: c,
        onChange: (e) => l(U(e).value),
        autoComplete: e.autoComplete,
        autoCapitalize: e.autoCapitalize,
        maxLength: e.maxLength,
        minLength: e.minLength,
        name: e.name,
        form: e.form,
        placeholder: e.placeholder,
        inputMode: e.inputMode,
        autoCorrect: e.autoCorrect,
        spellCheck: e.spellCheck,
        enterKeyHint: e.enterKeyHint,
        onCopy: e.onCopy,
        onCut: e.onCut,
        onPaste: e.onPaste,
        onCompositionEnd: e.onCompositionEnd,
        onCompositionStart: e.onCompositionStart,
        onCompositionUpdate: e.onCompositionUpdate,
        onSelect: e.onSelect,
        onBeforeInput: e.onBeforeInput,
        onInput: e.onInput,
        ...u,
        ..._,
      }),
      descriptionProps: v,
      errorMessageProps: y,
      isInvalid: f,
      validationErrors: p,
      validationDetails: m,
    }
  );
}
var zc;
function Bc() {
  return (Bc = e(() => {
    (ne(), H(), m(), jc(), p(), kc(), Lc(), (zc = t(o(), 1)), Qe(), rn());
  }))();
}
function Vc(e, t) {
  let n = (0, Hc.useRef)(!0),
    r = (0, Hc.useRef)(null),
    i = L(e);
  ((0, Hc.useEffect)(
    () => (
      (n.current = !0),
      () => {
        n.current = !1;
      }
    ),
    [],
  ),
    (0, Hc.useEffect)(() => {
      let e = r.current;
      (n.current
        ? (n.current = !1)
        : (!e || t.some((t, n) => !Object.is(t, e[n]))) && i(),
        (r.current = t));
    }, t));
}
var Hc;
function Uc() {
  return (Uc = e(() => {
    (z(), (Hc = o()));
  }))();
}
function Wc(e) {
  return e && e.__esModule ? e.default : e;
}
function Gc(e, t) {
  let {
      buttonRef: n,
      popoverRef: r,
      inputRef: i,
      listBoxRef: a,
      keyboardDelegate: o,
      layoutDelegate: s,
      shouldFocusWrap: c,
      isReadOnly: u,
      isDisabled: d,
    } = e,
    f = (0, X.useRef)(null);
  n ??= f;
  let p = Fe(Wc(Tc), `@react-aria/combobox`),
    { menuTriggerProps: m, menuProps: h } = as(
      { type: `listbox`, isDisabled: d || u },
      t,
      n,
    );
  qe.set(t, { id: h.id });
  let { collection: y } = t,
    { disabledKeys: b } = t.selectionManager,
    x = (0, X.useMemo)(
      () =>
        o ||
        new kt({ collection: y, disabledKeys: b, ref: a, layoutDelegate: s }),
      [o, s, y, b, a],
    ),
    { collectionProps: S } = Re({
      selectionManager: t.selectionManager,
      keyboardDelegate: x,
      disallowTypeAhead: !0,
      disallowEmptySelection: !0,
      shouldFocusWrap: c,
      ref: i,
      isVirtualized: !0,
    }),
    C = ee(),
    { keyboardProps: w } = D({
      shortcuts: {
        Enter: (e) => {
          let n = t.isOpen;
          if (t.isOpen && a.current && t.selectionManager.focusedKey != null) {
            let r = t.collection.getItem(t.selectionManager.focusedKey);
            if (r?.props.href) {
              let i = a.current.querySelector(
                `[data-key="${CSS.escape(t.selectionManager.focusedKey.toString())}"]`,
              );
              return (
                i instanceof HTMLAnchorElement &&
                  C.open(i, e, r.props.href, r.props.routerOptions),
                t.close(),
                { shouldPreventDefault: n }
              );
            }
            if (r?.props.onAction)
              return (
                r.props.onAction(), t.close(), { shouldPreventDefault: n }
              );
          }
          return (t.commit(), { shouldPreventDefault: n });
        },
        Tab: () => {
          if (t.isOpen && a.current && t.selectionManager.focusedKey != null) {
            let e = t.collection.getItem(t.selectionManager.focusedKey);
            if (e?.props.href) return (t.close(), { shouldPreventDefault: !1 });
            if (e?.props.onAction)
              return (
                e.props.onAction(),
                t.close(),
                { shouldPreventDefault: !1, shouldContinuePropagation: !0 }
              );
          }
          return (
            t.isOpen && t.commit(),
            { shouldPreventDefault: !1, shouldContinuePropagation: !0 }
          );
        },
        Escape: () => {
          let n = !1;
          return (
            (!t.selectionManager.isEmpty ||
              t.inputValue === `` ||
              e.allowsCustomValue) &&
              (n = !0),
            t.revert(),
            { shouldContinuePropagation: n }
          );
        },
      },
    }),
    { keyboardProps: T } = D({
      shortcuts: {
        ArrowDown: () => (
          t.open(`first`, `manual`),
          { shouldPreventDefault: !1 }
        ),
        ArrowUp: () => (t.open(`last`, `manual`), { shouldPreventDefault: !1 }),
        ArrowLeft: () => (
          t.selectionManager.setFocusedKey(null),
          { shouldPreventDefault: !1 }
        ),
        ArrowRight: () => (
          t.selectionManager.setFocusedKey(null),
          { shouldPreventDefault: !1 }
        ),
      },
      allowRepeats: !0,
    }),
    E = (i) => {
      let a = l(n.current, i.relatedTarget),
        o = l(r.current, i.relatedTarget);
      a || o || (e.onBlur && e.onBlur(i), t.setFocused(!1));
    },
    O = (n) => {
      t.isFocused || (e.onFocus && e.onFocus(n), t.setFocused(!0));
    },
    k = Kc([t.selectionManager.selectedKeys, t.selectionManager.selectionMode]),
    {
      isInvalid: A,
      validationErrors: j,
      validationDetails: M,
    } = t.displayValidation,
    {
      labelProps: N,
      inputProps: P,
      descriptionProps: F,
      errorMessageProps: te,
    } = Rc(
      {
        ...e,
        isRequired:
          e.selectionMode === `multiple`
            ? e.isRequired && t.selectionManager.isEmpty
            : e.isRequired,
        onChange: t.setInputValue,
        onKeyDown: u
          ? e.onKeyDown
          : v(t.isOpen && S.onKeyDown, w.onKeyDown, T.onKeyDown, e.onKeyDown),
        onBlur: E,
        value: t.inputValue,
        defaultValue: t.defaultInputValue,
        onFocus: O,
        autoComplete: `off`,
        validate: void 0,
        [nn]: t,
        'aria-describedby':
          [k, e[`aria-describedby`]].filter(Boolean).join(` `) || void 0,
      },
      i,
    );
  Dc(i, t.defaultValue, t.setValue);
  let ne = (e) => {
      e.pointerType === `touch` &&
        (i.current?.focus(), t.toggle(null, `manual`));
    },
    re = (e) => {
      e.pointerType !== `touch` &&
        (i.current?.focus(),
        t.toggle(
          e.pointerType === `keyboard` || e.pointerType === `virtual`
            ? `first`
            : null,
          `manual`,
        ));
    },
    I = ot({
      id: m.id,
      'aria-label': p.format(`buttonLabel`),
      'aria-labelledby': e[`aria-labelledby`] || N.id,
    }),
    L = ot({
      id: h.id,
      'aria-label': p.format(`listboxLabel`),
      'aria-labelledby': e[`aria-labelledby`] || N.id,
    }),
    R = (0, X.useRef)(0),
    ie = (e) => {
      if (d || u) return;
      if (e.timeStamp - R.current < 500) {
        (e.preventDefault(), i.current?.focus());
        return;
      }
      let n = U(e).getBoundingClientRect(),
        r = e.changedTouches[0],
        a = Math.ceil(n.left + 0.5 * n.width),
        o = Math.ceil(n.top + 0.5 * n.height);
      r.clientX === a &&
        r.clientY === o &&
        (e.preventDefault(),
        i.current?.focus(),
        t.toggle(null, `manual`),
        (R.current = e.timeStamp));
    },
    z =
      t.selectionManager.focusedKey != null && t.isOpen
        ? t.collection.getItem(t.selectionManager.focusedKey)
        : void 0,
    B = z?.parentKey ?? null,
    ae = t.selectionManager.focusedKey ?? null,
    oe = (0, X.useRef)(B),
    se = (0, X.useRef)(ae);
  (0, X.useEffect)(() => {
    if (ye() && z != null && ae != null && ae !== se.current) {
      let e = t.selectionManager.isSelected(ae),
        n = B == null ? null : t.collection.getItem(B),
        r =
          n?.[`aria-label`] ||
          (typeof n?.rendered == `string` ? n.rendered : ``) ||
          ``,
        i = p.format(`focusAnnouncement`, {
          isGroupChange: (n && B !== oe.current) ?? !1,
          groupTitle: r,
          groupCount: n ? [...pt(n, t.collection)].length : 0,
          optionText: z[`aria-label`] || z.textValue || ``,
          isSelected: e,
        });
      Nt(i);
    }
    ((oe.current = B), (se.current = ae));
  });
  let V = xt(t.collection),
    ce = (0, X.useRef)(V),
    H = (0, X.useRef)(t.isOpen);
  (0, X.useEffect)(() => {
    let e =
      t.isOpen !== H.current && (t.selectionManager.focusedKey == null || ye());
    if (t.isOpen && (e || V !== ce.current)) {
      let e = p.format(`countAnnouncement`, { optionCount: V });
      Nt(e);
    }
    ((ce.current = V), (H.current = t.isOpen));
  });
  let le = (0, X.useRef)(t.selectedKey);
  return (
    (0, X.useEffect)(() => {
      if (
        ye() &&
        t.isFocused &&
        t.selectedItem &&
        t.selectedKey !== le.current
      ) {
        let e = t.selectedItem[`aria-label`] || t.selectedItem.textValue || ``,
          n = p.format(`selectedAnnouncement`, { optionText: e });
        Nt(n);
      }
      le.current = t.selectedKey;
    }),
    (0, X.useEffect)(() => {
      if (t.isOpen) return xn([i.current, r.current].filter((e) => e != null));
    }, [t.isOpen, i, r]),
    Vc(() => {
      !z && i.current && Ce(de(i.current)) === i.current && Ve(i.current, null);
    }, [z]),
    jt(
      a,
      `react-aria-item-action`,
      t.isOpen
        ? () => {
            t.close();
          }
        : void 0,
    ),
    {
      labelProps: {
        ...N,
        onClick:
          (`htmlFor` in N && N.htmlFor) || e.isDisabled
            ? void 0
            : () => {
                (i.current?.focus(), _(`keyboard`));
              },
      },
      buttonProps: {
        ...m,
        ...I,
        excludeFromTabOrder: !0,
        preventFocusOnPress: !0,
        onPress: ne,
        onPressStart: re,
        isDisabled: d || u,
      },
      inputProps: g(P, {
        role: `combobox`,
        'aria-expanded': m[`aria-expanded`],
        'aria-controls': t.isOpen ? h.id : void 0,
        'aria-autocomplete': `list`,
        'aria-activedescendant': z ? Je(t, z.key) : void 0,
        onTouchEnd: ie,
        autoCorrect: `off`,
        spellCheck: `false`,
      }),
      listBoxProps: g(h, L, {
        onAction: void 0,
        autoFocus: t.focusStrategy || !0,
        shouldUseVirtualFocus: !0,
        shouldSelectOnPressUp: !0,
        shouldFocusOnHover: !0,
        linkBehavior: `selection`,
        UNSTABLE_itemBehavior: `action`,
      }),
      valueProps: { id: k },
      descriptionProps: F,
      errorMessageProps: te,
      isInvalid: A,
      validationErrors: j,
      validationDetails: M,
    }
  );
}
function Kc(e = []) {
  let t = le(),
    [n, r] = (0, X.useState)(!0),
    [i, a] = (0, X.useState)(e);
  return (
    i.some((t, n) => !Object.is(t, e[n])) && (r(!0), a(e)),
    (0, X.useEffect)(() => {
      n && !document.getElementById(t) && r(!1);
    }, [t, n, i]),
    n ? t : void 0
  );
}
var X;
function qc() {
  return (qc = e(() => {
    (Mt(),
      Tn(),
      Ge(),
      H(),
      Xe(),
      B(),
      Ec(),
      N(),
      $e(),
      m(),
      S(),
      Le(),
      kc(),
      w(),
      ue(),
      Ze(),
      Pe(),
      ss(),
      b(),
      Ot(),
      Bc(),
      Uc(),
      (X = o()),
      vt(),
      rn());
  }))();
}
function Jc(e) {
  let {
      defaultFilter: t,
      menuTrigger: n = `input`,
      allowsEmptyCollection: r = !1,
      allowsCustomValue: i,
      shouldCloseOnBlur: a = !0,
      selectionMode: o = `single`,
    } = e,
    [s, c] = (0, Z.useState)(!1),
    [l, u] = (0, Z.useState)(!1),
    [d, f] = (0, Z.useState)(null),
    p = (0, Z.useRef)(!1),
    m = (0, Z.useMemo)(
      () =>
        e.defaultValue === void 0
          ? o === `single`
            ? (e.defaultSelectedKey ?? null)
            : []
          : e.defaultValue,
      [e.defaultValue, e.defaultSelectedKey, o],
    ),
    h = (0, Z.useMemo)(
      () =>
        e.value === void 0
          ? o === `single`
            ? e.selectedKey
            : void 0
          : e.value,
      [e.value, e.selectedKey, o],
    ),
    [g, _] = Ke(h, m, e.onChange),
    v = o === `single` && Array.isArray(g) ? g[0] : g,
    y = (t) => {
      if (o === `single`) {
        let n = Array.isArray(t) ? (t[0] ?? null) : t;
        (_(n), n !== v && e.onSelectionChange?.(n));
      } else {
        let e = [];
        (Array.isArray(t) ? (e = t) : t != null && (e = [t]), _(e));
      }
    },
    {
      collection: b,
      selectionManager: x,
      disabledKeys: S,
    } = _t({
      ...e,
      items: e.items ?? e.defaultItems,
      selectionMode: o,
      disallowEmptySelection: o === `single`,
      allowDuplicateSelectionEvents: !0,
      selectedKeys: (0, Z.useMemo)(() => Qc(v), [v]),
      onSelectionChange: (t) => {
        if (t !== `all`) {
          if (o === `single`) {
            let n = t.values().next().value ?? null;
            n === v ? (e.onSelectionChange?.(n), ie(), I()) : y(n);
          } else y([...t]);
        }
      },
    }),
    C = o === `single` ? x.firstSelectedKey : null,
    w = (0, Z.useMemo)(
      () =>
        [...x.selectedKeys].map((e) => b.getItem(e)).filter((e) => e != null),
      [x.selectedKeys, b],
    ),
    [T, E] = Ke(
      e.inputValue,
      Zc(e.defaultInputValue, C, b) || ``,
      e.onInputChange,
    ),
    [D] = (0, Z.useState)(v),
    [O] = (0, Z.useState)(T),
    k = b,
    A = (0, Z.useMemo)(
      () => (e.items != null || !t ? b : Yc(b, T, t)),
      [b, T, t, e.items],
    ),
    [j, ee] = (0, Z.useState)(A),
    M = (0, Z.useRef)(`focus`),
    N = (t) => {
      (e.onOpenChange && e.onOpenChange(t, t ? M.current : void 0),
        x.setFocused(t),
        t || x.setFocusedKey(null));
    },
    P = xa({ ...e, onOpenChange: N, isOpen: void 0, defaultOpen: void 0 }),
    F = (t = null, i) => {
      let a = i === `manual` || (i === `focus` && n === `focus`);
      (r || A.size > 0 || (a && k.size > 0) || e.items) &&
        (a && !P.isOpen && e.items === void 0 && c(!0),
        (M.current = i),
        f(t),
        P.open());
    },
    te = (t = null, i) => {
      let a = i === `manual` || (i === `focus` && n === `focus`);
      (r || A.size > 0 || (a && k.size > 0) || e.items || P.isOpen) &&
        (a && !P.isOpen && e.items === void 0 && c(!0),
        P.isOpen || (M.current = i),
        re(t));
    },
    ne = (0, Z.useCallback)(() => {
      ee(s ? k : A);
    }, [s, k, A]),
    re = (0, Z.useCallback)(
      (e = null) => {
        (P.isOpen && ne(), f(e), P.toggle());
      },
      [P, ne],
    ),
    I = (0, Z.useCallback)(() => {
      P.isOpen && (ne(), P.close());
    }, [P, ne]),
    [L, R] = (0, Z.useState)(T),
    ie = () => {
      let e = C == null ? `` : (b.getItem(C)?.textValue ?? ``);
      (R(e), E(e));
    },
    z = (0, Z.useRef)(v),
    B = (0, Z.useRef)(C == null ? `` : (b.getItem(C)?.textValue ?? ``));
  (0, Z.useEffect)(() => {
    (l &&
      (A.size > 0 || r) &&
      !P.isOpen &&
      T !== L &&
      n !== `manual` &&
      F(null, `input`),
      !s && !r && P.isOpen && A.size === 0 && ((p.current = !0), I()),
      l &&
        p.current &&
        A.size > 0 &&
        !P.isOpen &&
        n !== `manual` &&
        ((p.current = !1), F(null, `input`)),
      v != null && v !== z.current && o === `single` && I(),
      T !== L &&
        (x.setFocusedKey(null),
        c(!1),
        o === `single` &&
          T === `` &&
          (e.inputValue === void 0 || h === void 0) &&
          y(null)),
      v !== z.current && (e.inputValue === void 0 || h === void 0)
        ? ie()
        : L !== T && R(T));
    let t = C == null ? `` : (b.getItem(C)?.textValue ?? ``);
    (!l &&
      C != null &&
      e.inputValue === void 0 &&
      C === z.current &&
      B.current !== t &&
      (R(t), E(t)),
      (z.current = v),
      (B.current = t));
  });
  let ae = Kt({
      ...e,
      value: (0, Z.useMemo)(
        () =>
          Array.isArray(v) && v.length === 0
            ? null
            : { inputValue: T, value: v, selectedKey: C },
        [T, C, v],
      ),
    }),
    oe = () => {
      ((p.current = !1), i && C == null ? se() : V());
    },
    se = () => {
      o === `multiple` ? (R(T), I()) : ((z.current = null), y(null), I());
    },
    V = (t = !1) => {
      if (h !== void 0 && e.inputValue !== void 0) {
        let n = C == null ? `` : (b.getItem(C)?.textValue ?? ``);
        ((t || o === `multiple` || T !== n) &&
          (e.onSelectionChange?.(C), e.onChange?.(v)),
          R(n),
          I());
      } else (ie(), I());
    },
    ce = () => {
      if (((p.current = !1), i)) {
        let e = C == null ? `` : (b.getItem(C)?.textValue ?? ``);
        T === e ? V() : se();
      } else V();
    },
    H = () => {
      P.isOpen && x.focusedKey != null
        ? x.isSelected(x.focusedKey) && o === `single`
          ? V(!0)
          : x.select(x.focusedKey)
        : ce();
    },
    le = (0, Z.useRef)([T, v]),
    ue = (t) => {
      (t
        ? ((le.current = [T, v]),
          n === `focus` && !e.isReadOnly && F(null, `focus`))
        : (a && ce(),
          (T !== le.current[0] || v !== le.current[1]) &&
            ae.commitValidation()),
        u(t));
    },
    de = (0, Z.useMemo)(
      () => (P.isOpen ? (s ? k : A) : j),
      [P.isOpen, k, A, s, j],
    ),
    fe = e.defaultSelectedKey ?? (o === `single` ? D : null);
  return {
    ...ae,
    ...P,
    focusStrategy: d,
    toggle: te,
    open: F,
    close: ce,
    selectionManager: x,
    value: v,
    defaultValue: m ?? D,
    setValue: y,
    selectedKey: C,
    selectedItems: w,
    defaultSelectedKey: fe,
    setSelectedKey: y,
    disabledKeys: S,
    isFocused: l,
    setFocused: ue,
    selectedItem: w[0] ?? null,
    collection: de,
    inputValue: T,
    defaultInputValue: Zc(e.defaultInputValue, fe, b) ?? O,
    setInputValue: E,
    commit: H,
    revert: oe,
  };
}
function Yc(e, t, n) {
  return new dt(Xc(e, e, t, n));
}
function Xc(e, t, n, r) {
  let i = [];
  for (let a of t)
    if (a.type === `section` && a.hasChildNodes) {
      let t = Xc(e, pt(a, e), n, r);
      [...t].some((e) => e.type === `item`) && i.push({ ...a, childNodes: t });
    } else
      ((a.type === `item` && r(a.textValue, n)) || a.type !== `item`) &&
        i.push({ ...a });
  return i;
}
function Zc(e, t, n) {
  return e == null && t != null ? (n.getItem(t)?.textValue ?? ``) : e;
}
function Qc(e) {
  if (e !== void 0) return e === null ? [] : Array.isArray(e) ? e : [e];
}
var Z;
function $c() {
  return ($c = e(() => {
    (rn(), ft(), Et(), Ca(), Qe(), (Z = o()));
  }))();
}
function el(e) {
  let t = At({ usage: `search`, ...e }),
    n = (0, tl.useCallback)(
      (e, n) =>
        n.length === 0 ||
        ((e = e.normalize(`NFC`)),
        (n = n.normalize(`NFC`)),
        t.compare(e.slice(0, n.length), n) === 0),
      [t],
    ),
    r = (0, tl.useCallback)(
      (e, n) =>
        n.length === 0 ||
        ((e = e.normalize(`NFC`)),
        (n = n.normalize(`NFC`)),
        t.compare(e.slice(-n.length), n) === 0),
      [t],
    ),
    i = (0, tl.useCallback)(
      (e, n) => {
        if (n.length === 0) return !0;
        ((e = e.normalize(`NFC`)), (n = n.normalize(`NFC`)));
        let r = 0,
          i = n.length;
        for (; r + i <= e.length; r++) {
          let a = e.slice(r, r + i);
          if (t.compare(n, a) === 0) return !0;
        }
        return !1;
      },
      [t],
    );
  return (0, tl.useMemo)(
    () => ({ startsWith: n, endsWith: r, contains: i }),
    [n, r, i],
  );
}
var tl;
function nl() {
  return (nl = e(() => {
    (lt(), (tl = o()));
  }))();
}
function rl({ props: e, collection: t, comboBoxRef: n }) {
  let { name: r, formValue: i = `key`, allowsCustomValue: a } = e;
  a && (i = `text`);
  let { validationBehavior: o } = A(on) || {},
    s = e.validationBehavior ?? o ?? `native`,
    { contains: c } = el({ sensitivity: `base` }),
    l = Jc({
      ...e,
      defaultFilter: e.defaultFilter || c,
      items: e.items,
      children: void 0,
      collection: t,
      validationBehavior: s,
    }),
    u = (0, Q.useRef)(null),
    d = (0, Q.useRef)(null),
    f = (0, Q.useRef)(null),
    p = (0, Q.useRef)(null),
    m = (0, Q.useRef)(null),
    [h, g] = Te(!e[`aria-label`] && !e[`aria-labelledby`]),
    [_, v] = (0, Q.useState)(`label`),
    {
      buttonProps: y,
      inputProps: b,
      listBoxProps: x,
      labelProps: S,
      descriptionProps: C,
      errorMessageProps: w,
      valueProps: T,
      ...E
    } = Gc(
      {
        ...Oe(e),
        label: g,
        inputRef: d,
        buttonRef: u,
        listBoxRef: p,
        popoverRef: m,
        name: i === `text` ? r : void 0,
        validationBehavior: s,
        labelElementType: _,
      },
      l,
    ),
    [D, O] = (0, Q.useState)(null);
  $n({
    ref: d,
    onResize: (0, Q.useCallback)(() => {
      if (d.current && !f.current) {
        let e = u.current?.getBoundingClientRect(),
          t = d.current.getBoundingClientRect(),
          n = e ? Math.min(e.left, t.left) : t.left,
          r = e ? Math.max(e.right, t.right) : t.right;
        O(r - n + `px`);
      }
    }, [u, d, O]),
  });
  let k = (0, Q.useMemo)(
      () => ({
        get current() {
          return f.current || d.current;
        },
      }),
      [f, d],
    ),
    j = (0, Q.useMemo)(
      () => ({
        isOpen: l.isOpen,
        isDisabled: e.isDisabled || !1,
        isInvalid: E.isInvalid || !1,
        isRequired: e.isRequired || !1,
        isReadOnly: e.isReadOnly || !1,
      }),
      [l.isOpen, e.isDisabled, E.isInvalid, e.isRequired, e.isReadOnly],
    ),
    ee = P({ ...e, values: j, defaultClassName: `react-aria-ComboBox` }),
    M = ke(e, { global: !0 });
  delete M.id;
  let N = [];
  if (r && i === `key`) {
    let t = Array.isArray(l.value) ? l.value : [l.value];
    (t.length === 0 && (t = [null]),
      (N = t.map((t, n) =>
        Q.createElement(`input`, {
          key: n,
          type: `hidden`,
          name: r,
          form: e.form,
          value: t ?? ``,
        }),
      )));
  }
  return Q.createElement(
    V,
    {
      values: [
        [al, l],
        [zt, { ...S, elementType: _, ref: h }],
        [Ft, { ...y, ref: u, isPressed: l.isOpen }],
        [pn, { ...b, ref: d }],
        [
          Be,
          {
            ...b,
            ref: (0, Q.useCallback)((e) => {
              ((d.current = e),
                e && v(e.tagName.toLowerCase() === `input` ? `label` : `span`));
            }, []),
            value: l.inputValue,
            onChange: (e) => l.setInputValue(e),
          },
        ],
        [ls, l],
        [
          ja,
          {
            ref: m,
            triggerRef: k,
            scrollRef: p,
            placement: `bottom start`,
            isNonModal: !0,
            trigger: `ComboBox`,
            style: { '--trigger-width': D },
            clearContexts: sl,
          },
        ],
        [ct, { ...x, ref: p }],
        [mt, l],
        [St, { slots: { description: C, errorMessage: w } }],
        [
          ln,
          { ref: f, isInvalid: E.isInvalid, isDisabled: e.isDisabled || !1 },
        ],
        [Wt, E],
        [cl, T],
      ],
    },
    Q.createElement(
      re.div,
      {
        ...M,
        ...ee,
        ref: n,
        slot: e.slot || void 0,
        'data-focused': l.isFocused || void 0,
        'data-open': l.isOpen || void 0,
        'data-disabled': e.isDisabled || void 0,
        'data-readonly': e.isReadOnly || void 0,
        'data-invalid': E.isInvalid || void 0,
        'data-required': e.isRequired || void 0,
      },
      ee.children,
      N,
    ),
  );
}
var Q, il, al, ol, sl, cl;
function ll() {
  return (ll = e(() => {
    (Pt(),
      f(),
      Gt(),
      Ue(),
      sn(),
      dn(),
      gn(),
      Vt(),
      bt(),
      us(),
      Pa(),
      We(),
      qc(),
      Ae(),
      $c(),
      Ee(),
      ne(),
      (Q = t(o(), 1)),
      nl(),
      tr(),
      (il = (0, Q.createContext)(null)),
      (al = (0, Q.createContext)(null)),
      (ol = De(function (e, t) {
        [e, t] = oe(e, t, il);
        let {
            children: n,
            isDisabled: r = !1,
            isInvalid: i = !1,
            isRequired: a = !1,
            isReadOnly: o = !1,
          } = e,
          s = (0, Q.useMemo)(
            () =>
              Q.createElement(
                ct.Provider,
                { value: { items: e.items ?? e.defaultItems } },
                typeof n == `function`
                  ? n({
                      isOpen: !1,
                      isDisabled: r,
                      isInvalid: i,
                      isRequired: a,
                      defaultChildren: null,
                      isReadOnly: o,
                    })
                  : n,
              ),
            [n, r, i, a, o, e.items, e.defaultItems],
          );
        return Q.createElement(Me, { content: s }, (n) =>
          Q.createElement(rl, { props: e, collection: n, comboBoxRef: t }),
        );
      })),
      (sl = [zt, Ft, pn, Be, ln, St]),
      (cl = (0, Q.createContext)(null)));
  }))();
}
var ul, dl;
function fl() {
  return (fl = e(() => {
    (bt(),
      yt(),
      n(),
      (ul = i()),
      (dl = (e) => {
        let { id: t, options: n, selectedOptionId: i } = e;
        return (0, ul.jsx)(Ct, {
          ...r({ id: t, 'aria-label': e[`aria-label`] }),
          className: `suggestion-options`,
          children: n.map((e, t) =>
            (0, ul.jsx)(
              Tt,
              {
                id: e.id,
                ...r({ selected: i }),
                value: e.value,
                displayText: e.displayText,
                ariaLabel: `${e.displayText} (${t + 1} of ${n.length})`,
              },
              e.id,
            ),
          ),
        });
      }));
    try {
      ((dl.displayName = `AutoSuggestOptions`),
        (dl.__docgenInfo = {
          description: ``,
          displayName: `AutoSuggestOptions`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/AutoSuggestOptions.tsx`,
          methods: [],
          props: {
            id: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                  name: `AutoSuggestOptionsProps`,
                },
              ],
              description: ``,
              name: `id`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                name: `AutoSuggestOptionsProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            options: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                  name: `AutoSuggestOptionsProps`,
                },
              ],
              description: ``,
              name: `options`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                name: `AutoSuggestOptionsProps`,
              },
              required: !0,
              tags: {},
              type: { name: `AutoSuggestOption<T>[]` },
            },
            selectedOptionId: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                  name: `AutoSuggestOptionsProps`,
                },
              ],
              description: ``,
              name: `selectedOptionId`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                name: `AutoSuggestOptionsProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            'aria-label': {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                  name: `AutoSuggestOptionsProps`,
                },
              ],
              description:
                "Only for use outside a `ComboBox`. Nested, React Aria labels the popup\nfrom the ComboBox's own `Label`, and supplying a name here would be\nannounced in front of it.",
              name: `aria-label`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                name: `AutoSuggestOptionsProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
var pl, $, ml, hl, gl;
function _l() {
  return (_l = e(() => {
    ((pl = o()),
      ll(),
      gn(),
      Vt(),
      Pa(),
      dn(),
      fl(),
      n(),
      Lt(),
      ($ = i()),
      (ml = { ESC: `Escape` }),
      (hl = ({ hasOptions: e }) => {
        let t = (0, pl.use)(al),
          n = (0, pl.useRef)(!1);
        return (
          (0, pl.useEffect)(() => {
            (e && t?.isFocused && !n.current
              ? t.open(null, `input`)
              : !e && n.current && t?.close(),
              (n.current = e));
          }, [e, t]),
          null
        );
      }),
      (gl = (e) => {
        let {
            id: t,
            name: n,
            label: i,
            inlineHelp: a,
            options: o,
            noResult: s,
            noResultMessage: c,
            error: l,
            errorMessage: u,
            loading: d,
            loadingMessage: f,
            searchTerm: p,
            onSearchTermChange: m,
            onSelectedOption: h,
            onCancel: g,
            placeholder: _,
            touchOnChange: v = !0,
          } = e,
          {
            fieldName: y,
            fieldRef: b,
            onFieldBlur: x,
            controlId: S,
            helpId: C,
            validationMessageId: w,
            errorMessage: T,
            describedBy: E,
          } = It({ name: n, id: t, inlineHelp: a }),
          [D, O] = (0, pl.useState)(!1),
          k = async (e) => {
            (O(!1), await h(e));
          };
        return (0, $.jsxs)($.Fragment, {
          children: [
            (0, $.jsx)(`div`, {
              id: `${n}-announcement`,
              className: `visually-hidden`,
              'aria-live': `polite`,
              children: D
                ? `${o.length} suggestions displayed. To navigate, use up and down arrow keys.`
                : ``,
            }),
            (0, $.jsx)(`div`, {
              className: `form-field-container combobox mb-2`,
              children: (0, $.jsxs)(ol, {
                items: o,
                inputValue: p ?? ``,
                onInputChange: (e) => {
                  (v && x(), m(e));
                },
                onChange: (e) => {
                  e != null &&
                    o
                      .filter((t) => t.id === String(e))
                      .forEach((e) => {
                        k(e);
                      });
                },
                allowsCustomValue: !0,
                menuTrigger: `input`,
                onOpenChange: O,
                children: [
                  (0, $.jsx)(hl, { hasOptions: o.length > 0 }),
                  (0, $.jsx)(Bt, {
                    htmlFor: S,
                    className: `${n.toLowerCase()}-auto-suggest-label form-label`,
                    children: i,
                  }),
                  a
                    ? (0, $.jsx)(`p`, {
                        id: C,
                        className: `contextual-help`,
                        children: a,
                      })
                    : null,
                  (0, $.jsx)(un, {
                    children: (0, $.jsx)(hn, {
                      id: S,
                      name: y,
                      ref: b,
                      autoComplete: `off`,
                      spellCheck: !1,
                      onKeyDown: (e) => {
                        e.key === ml.ESC && g();
                      },
                      onBlur: v ? void 0 : x,
                      className: `search-box form-field`,
                      ...r({ placeholder: _ }),
                      'aria-describedby': E,
                      'aria-invalid': T ? `true` : void 0,
                    }),
                  }),
                  o.length > 0 &&
                    (0, $.jsx)(Na, {
                      className: `suggestions-container`,
                      'aria-busy': d,
                      isNonModal: !0,
                      offset: 0,
                      children: (0, $.jsx)(dl, {
                        id: `${n}-options`,
                        options: o,
                      }),
                    }),
                  d && (0, $.jsx)(`p`, { children: f ?? `Loading options` }),
                  T
                    ? (0, $.jsx)(`div`, {
                        className: `invalid-feedback`,
                        id: w,
                        children: T,
                      })
                    : null,
                ],
              }),
            }),
            !d && s && (0, $.jsx)(`p`, { children: c ?? `No matches found` }),
            l &&
              (0, $.jsx)(`p`, {
                children: u ?? `Results could not be fetched`,
              }),
          ],
        });
      }));
    try {
      ((gl.displayName = `RhfAutoSuggestContainer`),
        (gl.__docgenInfo = {
          description:
            "React Hook Form counterpart of `AutoSuggestContainer`. It reads the field\nthrough `useController`, so it must render inside a `FormProvider`. By\ndefault the field becomes touched as soon as the user types; consumers can\ninstead mark it touched on blur when matching a native field's behavior.",
          displayName: `RhfAutoSuggestContainer`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/RhfAutoSuggestContainer.tsx`,
          methods: [],
          props: {
            touchOnChange: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/RhfAutoSuggestContainer.tsx`,
                  name: `RhfAutoSuggestContainerProps`,
                },
              ],
              description: ``,
              name: `touchOnChange`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/RhfAutoSuggestContainer.tsx`,
                name: `RhfAutoSuggestContainerProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            id: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                  name: `AutoSuggestContainerProps`,
                },
              ],
              description: ``,
              name: `id`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                name: `AutoSuggestContainerProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            name: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                  name: `AutoSuggestContainerProps`,
                },
              ],
              description: ``,
              name: `name`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                name: `AutoSuggestContainerProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            label: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                  name: `AutoSuggestContainerProps`,
                },
              ],
              description: ``,
              name: `label`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                name: `AutoSuggestContainerProps`,
              },
              required: !0,
              tags: {},
              type: { name: `ReactNode` },
            },
            options: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                  name: `AutoSuggestContainerProps`,
                },
              ],
              description: ``,
              name: `options`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                name: `AutoSuggestContainerProps`,
              },
              required: !0,
              tags: {},
              type: { name: `AutoSuggestOption<T>[]` },
            },
            noResult: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                  name: `AutoSuggestContainerProps`,
                },
              ],
              description: ``,
              name: `noResult`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                name: `AutoSuggestContainerProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            noResultMessage: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                  name: `AutoSuggestContainerProps`,
                },
              ],
              description: ``,
              name: `noResultMessage`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                name: `AutoSuggestContainerProps`,
              },
              required: !1,
              tags: {},
              type: { name: `ReactNode` },
            },
            error: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                  name: `AutoSuggestContainerProps`,
                },
              ],
              description: ``,
              name: `error`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                name: `AutoSuggestContainerProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            errorMessage: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                  name: `AutoSuggestContainerProps`,
                },
              ],
              description: ``,
              name: `errorMessage`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                name: `AutoSuggestContainerProps`,
              },
              required: !1,
              tags: {},
              type: { name: `ReactNode` },
            },
            loading: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                  name: `AutoSuggestContainerProps`,
                },
              ],
              description: ``,
              name: `loading`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                name: `AutoSuggestContainerProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            loadingMessage: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                  name: `AutoSuggestContainerProps`,
                },
              ],
              description: ``,
              name: `loadingMessage`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                name: `AutoSuggestContainerProps`,
              },
              required: !1,
              tags: {},
              type: { name: `ReactNode` },
            },
            searchTerm: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                  name: `AutoSuggestContainerProps`,
                },
              ],
              description: ``,
              name: `searchTerm`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                name: `AutoSuggestContainerProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | null | undefined` },
            },
            onSearchTermChange: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                  name: `AutoSuggestContainerProps`,
                },
              ],
              description: ``,
              name: `onSearchTermChange`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                name: `AutoSuggestContainerProps`,
              },
              required: !0,
              tags: {},
              type: { name: `(term: string) => void | Promise<void>` },
            },
            onCancel: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                  name: `AutoSuggestContainerProps`,
                },
              ],
              description: ``,
              name: `onCancel`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                name: `AutoSuggestContainerProps`,
              },
              required: !0,
              tags: {},
              type: { name: `() => void` },
            },
            onSelectedOption: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                  name: `AutoSuggestContainerProps`,
                },
              ],
              description: ``,
              name: `onSelectedOption`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                name: `AutoSuggestContainerProps`,
              },
              required: !0,
              tags: {},
              type: {
                name: `(option: AutoSuggestOption<T>) => void | Promise<void>`,
              },
            },
            inlineHelp: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                  name: `AutoSuggestContainerProps`,
                },
              ],
              description: ``,
              name: `inlineHelp`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                name: `AutoSuggestContainerProps`,
              },
              required: !1,
              tags: {},
              type: { name: `ReactNode` },
            },
            placeholder: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                  name: `AutoSuggestContainerProps`,
                },
              ],
              description: ``,
              name: `placeholder`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                name: `AutoSuggestContainerProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
export { _l as n, gl as t };
