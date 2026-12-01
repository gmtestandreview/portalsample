'use client';
import { a as e, n as t, o as n, r } from './rolldown-runtime-DDwgbJsN.js';
import { c as i, l as a } from './iframe-CffCyD2k.js';
import { g as o, v as s, y as c } from './react-runtime-CRRwjgl8.js';
import { Ot as l, kt as u } from './useHover-CgsBrvit.js';
import { n as d, t as f } from './SecondaryButton-Dhyy6IDo.js';
import {
  $ as p,
  $t as m,
  A as h,
  At as g,
  B as _,
  Bt as v,
  C as y,
  Ct as b,
  D as x,
  Dt as S,
  E as C,
  Et as w,
  F as T,
  Ft as E,
  G as D,
  Gt as O,
  H as k,
  Ht as A,
  I as ee,
  It as j,
  J as te,
  Jt as ne,
  K as re,
  Kt as ie,
  L as ae,
  Lt as oe,
  M as se,
  Mt as ce,
  N as le,
  Nt as ue,
  O as de,
  Ot as fe,
  P as pe,
  Pt as me,
  Q as he,
  Qt as ge,
  R as _e,
  Rt as ve,
  S as ye,
  St as be,
  T as xe,
  Tt as Se,
  U as Ce,
  Ut as we,
  V as Te,
  Vt as Ee,
  W as De,
  Wt as Oe,
  X as ke,
  Xt as Ae,
  Y as je,
  Yt as Me,
  Z as M,
  Zt as Ne,
  _ as Pe,
  _t as Fe,
  a as Ie,
  an as Le,
  at as Re,
  b as ze,
  bt as Be,
  c as Ve,
  cn as He,
  ct as Ue,
  d as We,
  dn as Ge,
  dt as Ke,
  en as qe,
  et as Je,
  f as Ye,
  fn as Xe,
  ft as Ze,
  g as Qe,
  gt as $e,
  h as et,
  ht as tt,
  i as nt,
  in as rt,
  it,
  j as at,
  jt as ot,
  k as st,
  kt as ct,
  l as lt,
  ln as ut,
  lt as dt,
  m as ft,
  mn as pt,
  mt,
  nn as ht,
  nt as gt,
  o as _t,
  on as vt,
  ot as yt,
  p as bt,
  pn as xt,
  pt as St,
  q as Ct,
  qt as wt,
  r as Tt,
  rn as Et,
  rt as Dt,
  s as Ot,
  sn as kt,
  st as At,
  tn as jt,
  tt as N,
  u as Mt,
  un as Nt,
  ut as Pt,
  v as Ft,
  vt as It,
  w as P,
  wt as Lt,
  x as Rt,
  xt as zt,
  y as Bt,
  yt as Vt,
  z as Ht,
  zt as Ut,
} from './utilities-BrV7kQdP.js';
import { n as Wt, t as Gt } from './CustomDateInput-BOyqQbzl.js';
function Kt() {
  return typeof window < `u`;
}
function qt(e) {
  return Yt(e) ? (e.nodeName || ``).toLowerCase() : `#document`;
}
function F(e) {
  var t;
  return (
    (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) ||
    window
  );
}
function Jt(e) {
  return ((Yt(e) ? e.ownerDocument : e.document) || window.document)
    ?.documentElement;
}
function Yt(e) {
  return Kt() ? e instanceof Node || e instanceof F(e).Node : !1;
}
function I(e) {
  return Kt() ? e instanceof Element || e instanceof F(e).Element : !1;
}
function Xt(e) {
  return Kt() ? e instanceof HTMLElement || e instanceof F(e).HTMLElement : !1;
}
function Zt(e) {
  return !Kt() || typeof ShadowRoot > `u`
    ? !1
    : e instanceof ShadowRoot || e instanceof F(e).ShadowRoot;
}
function Qt(e) {
  let { overflow: t, overflowX: n, overflowY: r, display: i } = L(e);
  return (
    /auto|scroll|overlay|hidden|clip/.test(t + r + n) &&
    i !== `inline` &&
    i !== `contents`
  );
}
function $t(e) {
  return /^(table|td|th)$/.test(qt(e));
}
function en(e) {
  try {
    if (e.matches(`:popover-open`)) return !0;
  } catch {}
  try {
    return e.matches(`:modal`);
  } catch {
    return !1;
  }
}
function tn(e) {
  let t = I(e) ? L(e) : e;
  return (
    pn(t.transform) ||
    pn(t.translate) ||
    pn(t.scale) ||
    pn(t.rotate) ||
    pn(t.perspective) ||
    (!rn() && (pn(t.backdropFilter) || pn(t.filter))) ||
    dn.test(t.willChange || ``) ||
    fn.test(t.contain || ``)
  );
}
function nn(e) {
  let t = sn(e);
  for (; Xt(t) && !an(t);) {
    if (tn(t)) return t;
    if (en(t)) return null;
    t = sn(t);
  }
  return null;
}
function rn() {
  return (
    (mn ??=
      typeof CSS < `u` &&
      CSS.supports &&
      CSS.supports(`-webkit-backdrop-filter`, `none`)),
    mn
  );
}
function an(e) {
  return /^(html|body|#document)$/.test(qt(e));
}
function L(e) {
  return F(e).getComputedStyle(e);
}
function on(e) {
  return I(e)
    ? { scrollLeft: e.scrollLeft, scrollTop: e.scrollTop }
    : { scrollLeft: e.scrollX, scrollTop: e.scrollY };
}
function sn(e) {
  if (qt(e) === `html`) return e;
  let t = e.assignedSlot || e.parentNode || (Zt(e) && e.host) || Jt(e);
  return Zt(t) ? t.host : t;
}
function cn(e) {
  let t = sn(e);
  return an(t) ? (e.ownerDocument || e).body : Xt(t) && Qt(t) ? t : cn(t);
}
function ln(e, t, n) {
  (t === void 0 && (t = []), n === void 0 && (n = !0));
  let r = cn(e),
    i = r === e.ownerDocument?.body,
    a = F(r);
  if (i) {
    let e = un(a);
    return t.concat(
      a,
      a.visualViewport || [],
      Qt(r) ? r : [],
      e && n ? ln(e) : [],
    );
  }
  return t.concat(r, ln(r, [], n));
}
function un(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
var dn, fn, pn, mn;
function hn() {
  return (hn = t(() => {
    ((dn = /transform|translate|scale|rotate|perspective|filter/),
      (fn = /paint|layout|strict|content/),
      (pn = (e) => !!e && e !== `none`));
  }))();
}
function gn(e, t, n) {
  return Pn(e, Nn(t, n));
}
function _n(e, t) {
  return typeof e == `function` ? e(t) : e;
}
function vn(e) {
  return e.split(`-`)[0];
}
function yn(e) {
  return e.split(`-`)[1];
}
function bn(e) {
  return e === `x` ? `y` : `x`;
}
function xn(e) {
  return e === `y` ? `height` : `width`;
}
function Sn(e) {
  let t = e[0];
  return t === `t` || t === `b` ? `y` : `x`;
}
function Cn(e) {
  return bn(Sn(e));
}
function wn(e, t, n) {
  n === void 0 && (n = !1);
  let r = yn(e),
    i = Cn(e),
    a = xn(i),
    o =
      i === `x`
        ? r === (n ? `end` : `start`)
          ? `right`
          : `left`
        : r === `start`
          ? `bottom`
          : `top`;
  return (t.reference[a] > t.floating[a] && (o = kn(o)), [o, kn(o)]);
}
function Tn(e) {
  let t = kn(e);
  return [En(e), t, En(t)];
}
function En(e) {
  return e.includes(`start`)
    ? e.replace(`start`, `end`)
    : e.replace(`end`, `start`);
}
function Dn(e, t, n) {
  switch (e) {
    case `top`:
    case `bottom`:
      return n ? (t ? zn : Rn) : t ? Rn : zn;
    case `left`:
    case `right`:
      return t ? Bn : Vn;
    default:
      return [];
  }
}
function On(e, t, n, r) {
  let i = yn(e),
    a = Dn(vn(e), n === `start`, r);
  return (
    i && ((a = a.map((e) => e + `-` + i)), t && (a = a.concat(a.map(En)))), a
  );
}
function kn(e) {
  let t = vn(e);
  return Ln[t] + e.slice(t.length);
}
function An(e) {
  return {
    top: e.top ?? 0,
    right: e.right ?? 0,
    bottom: e.bottom ?? 0,
    left: e.left ?? 0,
  };
}
function jn(e) {
  return typeof e == `number`
    ? { top: e, right: e, bottom: e, left: e }
    : An(e);
}
function Mn(e) {
  let { x: t, y: n, width: r, height: i } = e;
  return {
    width: r,
    height: i,
    top: n,
    left: t,
    right: t + r,
    bottom: n + i,
    x: t,
    y: n,
  };
}
var Nn, Pn, Fn, In, R, Ln, Rn, zn, Bn, Vn;
function Hn() {
  return (Hn = t(() => {
    ((Nn = Math.min),
      (Pn = Math.max),
      (Fn = Math.round),
      (In = Math.floor),
      (R = (e) => ({ x: e, y: e })),
      (Ln = { left: `right`, right: `left`, bottom: `top`, top: `bottom` }),
      (Rn = [`left`, `right`]),
      (zn = [`right`, `left`]),
      (Bn = [`top`, `bottom`]),
      (Vn = [`bottom`, `top`]));
  }))();
}
function Un(e) {
  let t = Wn.useRef(() => {});
  return (
    Jn(() => {
      t.current = e;
    }),
    Wn.useCallback(function () {
      var e = [...arguments];
      return t.current == null ? void 0 : t.current(...e);
    }, [])
  );
}
var Wn, Gn, Kn, qn, Jn;
function Yn() {
  return (Yn = t(() => {
    ((Wn = n(c(), 1)),
      (Gn = c()),
      (Kn = typeof document < `u` ? Gn.useLayoutEffect : function () {}),
      (qn = { ...Wn }),
      (Jn = qn.useInsertionEffect || ((e) => e())));
  }))();
}
function Xn(e, t, n) {
  let { reference: r, floating: i } = e,
    a = Sn(t),
    o = Cn(t),
    s = xn(o),
    c = vn(t),
    l = a === `y`,
    u = r.x + r.width / 2 - i.width / 2,
    d = r.y + r.height / 2 - i.height / 2,
    f = r[s] / 2 - i[s] / 2,
    p;
  switch (c) {
    case `top`:
      p = { x: u, y: r.y - i.height };
      break;
    case `bottom`:
      p = { x: u, y: r.y + r.height };
      break;
    case `right`:
      p = { x: r.x + r.width, y: d };
      break;
    case `left`:
      p = { x: r.x - i.width, y: d };
      break;
    default:
      p = { x: r.x, y: r.y };
  }
  let m = yn(t);
  return (m && (p[o] += f * (m === `end` ? 1 : -1) * (n && l ? -1 : 1)), p);
}
async function Zn(e, t) {
  t === void 0 && (t = {});
  let { x: n, y: r, platform: i, rects: a, elements: o, strategy: s } = e,
    {
      boundary: c = `clippingAncestors`,
      rootBoundary: l = `viewport`,
      elementContext: u = `floating`,
      altBoundary: d = !1,
      padding: f = 0,
    } = _n(t, e),
    p = jn(f),
    m = o[d ? (u === `floating` ? `reference` : `floating`) : u],
    h = Mn(
      await i.getClippingRect({
        element:
          ((await (i.isElement == null ? void 0 : i.isElement(m))) ?? !0)
            ? m
            : m.contextElement ||
              (await (i.getDocumentElement == null
                ? void 0
                : i.getDocumentElement(o.floating))),
        boundary: c,
        rootBoundary: l,
        strategy: s,
      }),
    ),
    g =
      u === `floating`
        ? { x: n, y: r, width: a.floating.width, height: a.floating.height }
        : a.reference,
    _ = await (i.getOffsetParent == null
      ? void 0
      : i.getOffsetParent(o.floating)),
    v = ((await (i.isElement == null ? void 0 : i.isElement(_))) &&
      (await (i.getScale == null ? void 0 : i.getScale(_)))) || { x: 1, y: 1 },
    y = Mn(
      i.convertOffsetParentRelativeRectToViewportRelativeRect
        ? await i.convertOffsetParentRelativeRectToViewportRelativeRect({
            elements: o,
            rect: g,
            offsetParent: _,
            strategy: s,
          })
        : g,
    );
  return {
    top: (h.top - y.top + p.top) / v.y,
    bottom: (y.bottom - h.bottom + p.bottom) / v.y,
    left: (h.left - y.left + p.left) / v.x,
    right: (y.right - h.right + p.right) / v.x,
  };
}
async function Qn(e, t) {
  let { placement: n, platform: r, elements: i } = e,
    a = await (r.isRTL == null ? void 0 : r.isRTL(i.floating)),
    o = vn(n),
    s = yn(n),
    c = Sn(n) === `y`,
    l = rr.has(o) ? -1 : 1,
    u = a && c ? -1 : 1,
    d = _n(t, e),
    {
      mainAxis: f,
      crossAxis: p,
      alignmentAxis: m,
    } = typeof d == `number`
      ? { mainAxis: d, crossAxis: 0, alignmentAxis: null }
      : {
          mainAxis: d.mainAxis || 0,
          crossAxis: d.crossAxis || 0,
          alignmentAxis: d.alignmentAxis,
        };
  return (
    s && typeof m == `number` && (p = s === `end` ? m * -1 : m),
    c ? { x: p * u, y: f * l } : { x: f * l, y: p * u }
  );
}
var $n, er, tr, nr, rr, ir;
function ar() {
  return (ar = t(() => {
    (Hn(),
      ($n = 50),
      (er = async (e, t, n) => {
        let {
            placement: r = `bottom`,
            strategy: i = `absolute`,
            middleware: a = [],
            platform: o,
          } = n,
          s = o.detectOverflow ? o : { ...o, detectOverflow: Zn },
          c = await (o.isRTL == null ? void 0 : o.isRTL(t)),
          l = await o.getElementRects({
            reference: e,
            floating: t,
            strategy: i,
          }),
          { x: u, y: d } = Xn(l, r, c),
          f = r,
          p = 0,
          m = {};
        for (let n = 0; n < a.length; n++) {
          let h = a[n];
          if (!h) continue;
          let { name: g, fn: _ } = h,
            {
              x: v,
              y,
              data: b,
              reset: x,
            } = await _({
              x: u,
              y: d,
              initialPlacement: r,
              placement: f,
              strategy: i,
              middlewareData: m,
              rects: l,
              platform: s,
              elements: { reference: e, floating: t },
            });
          ((u = v ?? u),
            (d = y ?? d),
            (m[g] = { ...m[g], ...b }),
            x &&
              p < $n &&
              (p++,
              typeof x == `object` &&
                (x.placement && (f = x.placement),
                x.rects &&
                  (l =
                    x.rects === !0
                      ? await o.getElementRects({
                          reference: e,
                          floating: t,
                          strategy: i,
                        })
                      : x.rects),
                ({ x: u, y: d } = Xn(l, f, c))),
              (n = -1)));
        }
        return { x: u, y: d, placement: f, strategy: i, middlewareData: m };
      }),
      (tr = (e) => ({
        name: `arrow`,
        options: e,
        async fn(t) {
          let {
              x: n,
              y: r,
              placement: i,
              rects: a,
              platform: o,
              elements: s,
              middlewareData: c,
            } = t,
            { element: l, padding: u = 0 } = _n(e, t) || {};
          if (l == null) return {};
          let d = jn(u),
            f = { x: n, y: r },
            p = Cn(i),
            m = xn(p),
            h = await o.getDimensions(l),
            g = p === `y`,
            _ = g ? `top` : `left`,
            v = g ? `bottom` : `right`,
            y = g ? `clientHeight` : `clientWidth`,
            b = a.reference[m] + a.reference[p] - f[p] - a.floating[m],
            x = f[p] - a.reference[p],
            S = await (o.getOffsetParent == null
              ? void 0
              : o.getOffsetParent(l)),
            C = S ? S[y] : 0;
          (C && (await (o.isElement == null ? void 0 : o.isElement(S)))) ||
            (C = s.floating[y] || a.floating[m]);
          let w = b / 2 - x / 2,
            T = C / 2 - h[m] / 2 - 1,
            E = Nn(d[_], T),
            D = Nn(d[v], T),
            O = C - h[m] - D,
            k = C / 2 - h[m] / 2 + w,
            A = gn(E, k, O),
            ee =
              !c.arrow &&
              yn(i) != null &&
              k !== A &&
              a.reference[m] / 2 - (k < E ? E : D) - h[m] / 2 < 0,
            j = ee ? (k < E ? k - E : k - O) : 0;
          return {
            [p]: f[p] + j,
            data: {
              [p]: A,
              centerOffset: k - A - j,
              ...(ee && { alignmentOffset: j }),
            },
            reset: ee,
          };
        },
      })),
      (nr = function (e) {
        return (
          e === void 0 && (e = {}),
          {
            name: `flip`,
            options: e,
            async fn(t) {
              var n;
              let {
                  placement: r,
                  middlewareData: i,
                  rects: a,
                  initialPlacement: o,
                  platform: s,
                  elements: c,
                } = t,
                {
                  mainAxis: l = !0,
                  crossAxis: u = !0,
                  fallbackPlacements: d,
                  fallbackStrategy: f = `bestFit`,
                  fallbackAxisSideDirection: p = `none`,
                  flipAlignment: m = !0,
                  ...h
                } = _n(e, t);
              if ((n = i.arrow) != null && n.alignmentOffset) return {};
              let g = vn(r),
                _ = Sn(o),
                v = vn(o) === o,
                y = await (s.isRTL == null ? void 0 : s.isRTL(c.floating)),
                b = d || (v || !m ? [kn(o)] : Tn(o)),
                x = p !== `none`;
              !d && x && b.push(...On(o, m, p, y));
              let S = [o, ...b],
                C = await s.detectOverflow(t, h),
                w = [],
                T = i.flip?.overflows || [];
              if ((l && w.push(C[g]), u)) {
                let e = wn(r, a, y);
                w.push(C[e[0]], C[e[1]]);
              }
              if (
                ((T = [...T, { placement: r, overflows: w }]),
                !w.every((e) => e <= 0))
              ) {
                let e = (i.flip?.index || 0) + 1,
                  t = S[e];
                if (
                  t &&
                  (u !== `alignment` ||
                    _ === Sn(t) ||
                    T.every((e) => Sn(e.placement) !== _ || e.overflows[0] > 0))
                )
                  return {
                    data: { index: e, overflows: T },
                    reset: { placement: t },
                  };
                let n = T.filter((e) => e.overflows[0] <= 0).sort(
                  (e, t) => e.overflows[1] - t.overflows[1],
                )[0]?.placement;
                if (!n)
                  switch (f) {
                    case `bestFit`: {
                      let e = T.filter((e) => {
                        if (x) {
                          let t = Sn(e.placement);
                          return t === _ || t === `y`;
                        }
                        return !0;
                      })
                        .map((e) => [
                          e.placement,
                          e.overflows
                            .filter((e) => e > 0)
                            .reduce((e, t) => e + t, 0),
                        ])
                        .sort((e, t) => e[1] - t[1])[0]?.[0];
                      e && (n = e);
                      break;
                    }
                    case `initialPlacement`:
                      n = o;
                  }
                if (r !== n) return { reset: { placement: n } };
              }
              return {};
            },
          }
        );
      }),
      (rr = new Set([`left`, `top`])),
      (ir = function (e) {
        return (
          e === void 0 && (e = 0),
          {
            name: `offset`,
            options: e,
            async fn(t) {
              var n;
              let { x: r, y: i, placement: a, middlewareData: o } = t,
                s = await Qn(t, e);
              return a === o.offset?.placement &&
                (n = o.arrow) != null &&
                n.alignmentOffset
                ? {}
                : { x: r + s.x, y: i + s.y, data: { ...s, placement: a } };
            },
          }
        );
      }));
  }))();
}
function or(e) {
  let t = L(e),
    n = parseFloat(t.width) || 0,
    r = parseFloat(t.height) || 0,
    i = Xt(e),
    a = i ? e.offsetWidth : n,
    o = i ? e.offsetHeight : r,
    s = Fn(n) !== a || Fn(r) !== o;
  return (s && ((n = a), (r = o)), { width: n, height: r, $: s });
}
function sr(e) {
  return I(e) ? e : e.contextElement;
}
function cr(e) {
  let t = sr(e);
  if (!Xt(t)) return R(1);
  let n = t.getBoundingClientRect(),
    { width: r, height: i, $: a } = or(t),
    o = (a ? Fn(n.width) : n.width) / r,
    s = (a ? Fn(n.height) : n.height) / i;
  return (
    (o && Number.isFinite(o)) || (o = 1),
    (s && Number.isFinite(s)) || (s = 1),
    { x: o, y: s }
  );
}
function lr(e) {
  let t = F(e);
  return !rn() || !t.visualViewport
    ? jr
    : { x: t.visualViewport.offsetLeft, y: t.visualViewport.offsetTop };
}
function ur(e, t, n) {
  return (t === void 0 && (t = !1), !!n && t && n === F(e));
}
function dr(e, t, n, r) {
  (t === void 0 && (t = !1), n === void 0 && (n = !1));
  let i = e.getBoundingClientRect(),
    a = sr(e),
    o = R(1);
  t && (r ? I(r) && (o = cr(r)) : (o = cr(e)));
  let s = ur(a, n, r) ? lr(a) : R(0),
    c = (i.left + s.x) / o.x,
    l = (i.top + s.y) / o.y,
    u = i.width / o.x,
    d = i.height / o.y;
  if (a && r) {
    let e = F(a),
      t = I(r) ? F(r) : r,
      n = e,
      i = un(n);
    for (; i && t !== n;) {
      let e = cr(i),
        t = i.getBoundingClientRect(),
        r = L(i),
        a = t.left + (i.clientLeft + parseFloat(r.paddingLeft)) * e.x,
        o = t.top + (i.clientTop + parseFloat(r.paddingTop)) * e.y;
      ((c *= e.x),
        (l *= e.y),
        (u *= e.x),
        (d *= e.y),
        (c += a),
        (l += o),
        (n = F(i)),
        (i = un(n)));
    }
  }
  return Mn({ width: u, height: d, x: c, y: l });
}
function fr(e, t) {
  let n = on(e).scrollLeft;
  return t ? t.left + n : dr(Jt(e)).left + n;
}
function pr(e, t) {
  let n = e.getBoundingClientRect();
  return { x: n.left + t.scrollLeft - fr(e, n), y: n.top + t.scrollTop };
}
function mr(e) {
  let { elements: t, rect: n, offsetParent: r, strategy: i } = e,
    a = i === `fixed`,
    o = Jt(r),
    s = t ? en(t.floating) : !1;
  if (r === o || (s && a)) return n;
  let c = { scrollLeft: 0, scrollTop: 0 },
    l = R(1),
    u = R(0),
    d = Xt(r);
  if ((d || !a) && ((qt(r) !== `body` || Qt(o)) && (c = on(r)), d)) {
    let e = dr(r);
    ((l = cr(r)), (u.x = e.x + r.clientLeft), (u.y = e.y + r.clientTop));
  }
  let f = o && !d && !a ? pr(o, c) : R(0);
  return {
    width: n.width * l.x,
    height: n.height * l.y,
    x: n.x * l.x - c.scrollLeft * l.x + u.x + f.x,
    y: n.y * l.y - c.scrollTop * l.y + u.y + f.y,
  };
}
function hr(e) {
  return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function gr(e) {
  let t = on(e),
    n = e.ownerDocument.body,
    r = Pn(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth),
    i = Pn(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight),
    a = -t.scrollLeft + fr(e),
    o = -t.scrollTop;
  return (
    L(n).direction === `rtl` && (a += Pn(e.clientWidth, n.clientWidth) - r),
    { width: r, height: i, x: a, y: o }
  );
}
function _r(e, t, n) {
  n === void 0 && (n = `viewport`);
  let r = n === `layoutViewport`,
    i = F(e),
    a = Jt(e),
    o = i.visualViewport,
    s = a.clientWidth,
    c = a.clientHeight,
    l = 0,
    u = 0;
  if (o) {
    let e = !rn() || t === `fixed`;
    r
      ? e || ((l = -o.offsetLeft), (u = -o.offsetTop))
      : ((s = o.width),
        (c = o.height),
        e && ((l = o.offsetLeft), (u = o.offsetTop)));
  }
  if (fr(a) <= 0) {
    let e = a.ownerDocument,
      t = e.body,
      n = getComputedStyle(t),
      r =
        (e.compatMode === `CSS1Compat` &&
          parseFloat(n.marginLeft) + parseFloat(n.marginRight)) ||
        0,
      i = Math.abs(a.clientWidth - t.clientWidth - r),
      o =
        getComputedStyle(a).scrollbarGutter === `stable both-edges` ? i / 2 : i;
    o <= Mr && (s -= o);
  }
  return { width: s, height: c, x: l, y: u };
}
function vr(e, t) {
  let n = dr(e, !0, t === `fixed`),
    r = n.top + e.clientTop,
    i = n.left + e.clientLeft,
    a = cr(e);
  return {
    width: e.clientWidth * a.x,
    height: e.clientHeight * a.y,
    x: i * a.x,
    y: r * a.y,
  };
}
function yr(e, t, n) {
  let r;
  if (t === `viewport` || t === `layoutViewport`) r = _r(e, n, t);
  else if (t === `document`) r = gr(Jt(e));
  else if (I(t)) r = vr(t, n);
  else {
    let n = lr(e);
    r = { x: t.x - n.x, y: t.y - n.y, width: t.width, height: t.height };
  }
  return Mn(r);
}
function br(e, t) {
  let n = t.get(e);
  if (n) return n;
  let r = ln(e, [], !1).filter((e) => I(e) && qt(e) !== `body`),
    i = null,
    a = L(e).position === `fixed`,
    o = a ? sn(e) : e;
  for (; I(o) && !an(o);) {
    let e = L(o),
      t = tn(o),
      n = i ? i.position : a ? `fixed` : ``;
    (!t && (n === `fixed` || (n === `absolute` && e.position === `static`))
      ? (r = r.filter((e) => e !== o))
      : (i = e),
      (o = sn(o)));
  }
  return (t.set(e, r), r);
}
function xr(e) {
  let { element: t, boundary: n, rootBoundary: r, strategy: i } = e,
    a = [
      ...(n === `clippingAncestors`
        ? en(t)
          ? []
          : br(t, this._c)
        : [].concat(n)),
      r,
    ],
    o = yr(t, a[0], i),
    s = o.top,
    c = o.right,
    l = o.bottom,
    u = o.left;
  for (let e = 1; e < a.length; e++) {
    let n = yr(t, a[e], i);
    ((s = Pn(n.top, s)),
      (c = Nn(n.right, c)),
      (l = Nn(n.bottom, l)),
      (u = Pn(n.left, u)));
  }
  return { width: c - u, height: l - s, x: u, y: s };
}
function Sr(e) {
  let { width: t, height: n } = or(e);
  return { width: t, height: n };
}
function Cr(e, t, n) {
  let r = Xt(t),
    i = Jt(t),
    a = n === `fixed`,
    o = dr(e, !0, a, t),
    s = { scrollLeft: 0, scrollTop: 0 },
    c = R(0);
  if ((r || !a) && ((qt(t) !== `body` || Qt(i)) && (s = on(t)), r)) {
    let e = dr(t, !0, a, t);
    ((c.x = e.x + t.clientLeft), (c.y = e.y + t.clientTop));
  }
  !r && i && (c.x = fr(i));
  let l = i && !r && !a ? pr(i, s) : R(0);
  return {
    x: o.left + s.scrollLeft - c.x - l.x,
    y: o.top + s.scrollTop - c.y - l.y,
    width: o.width,
    height: o.height,
  };
}
function wr(e) {
  return L(e).position === `static`;
}
function Tr(e, t) {
  if (!Xt(e) || L(e).position === `fixed`) return null;
  if (t) return t(e);
  let n = e.offsetParent;
  return (Jt(e) === n && (n = n.ownerDocument.body), n);
}
function Er(e, t) {
  let n = F(e);
  if (en(e)) return n;
  if (!Xt(e)) {
    let t = sn(e);
    for (; t && !an(t);) {
      if (I(t) && !wr(t)) return t;
      t = sn(t);
    }
    return n;
  }
  let r = Tr(e, t);
  for (; r && $t(r) && wr(r);) r = Tr(r, t);
  return r && an(r) && wr(r) && !tn(r) ? n : r || nn(e) || n;
}
function Dr(e) {
  return L(e).direction === `rtl`;
}
function Or(e, t) {
  return (
    e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height
  );
}
function kr(e, t, n) {
  let r = null,
    i,
    a = Jt(e);
  function o() {
    var e;
    (clearTimeout(i), (e = r) == null || e.disconnect(), (r = null));
  }
  function s(n, c) {
    (n === void 0 && (n = !1), c === void 0 && (c = 1), o());
    let l = e.getBoundingClientRect(),
      { left: u, top: d, width: f, height: p } = l;
    if ((n || t(), !f || !p)) return;
    let m = In(d),
      h = In(a.clientWidth - (u + f)),
      g = In(a.clientHeight - (d + p)),
      _ = In(u),
      v = {
        rootMargin: -m + `px ` + -h + `px ` + -g + `px ` + -_ + `px`,
        threshold: Pn(0, Nn(1, c)) || 1,
      },
      y = !0;
    function b(t) {
      let n = t[0].intersectionRatio;
      if (!Or(l, e.getBoundingClientRect())) return s();
      if (n !== c) {
        if (!y) return s();
        n
          ? s(!1, n)
          : (i = setTimeout(() => {
              s(!1, 1e-7);
            }, 1e3));
      }
      y = !1;
    }
    try {
      r = new IntersectionObserver(b, { ...v, root: a.ownerDocument });
    } catch {
      r = new IntersectionObserver(b, v);
    }
    r.observe(e);
  }
  let c = F(e),
    l = () => s(n);
  return (
    c.addEventListener(`resize`, l),
    s(!0),
    () => {
      (c.removeEventListener(`resize`, l), o());
    }
  );
}
function Ar(e, t, n, r) {
  r === void 0 && (r = {});
  let {
      ancestorScroll: i = !0,
      ancestorResize: a = !0,
      elementResize: o = typeof ResizeObserver == `function`,
      layoutShift: s = typeof IntersectionObserver == `function`,
      animationFrame: c = !1,
    } = r,
    l = sr(e),
    u = i || a ? [...(l ? ln(l) : []), ...(t ? ln(t) : [])] : [];
  u.forEach((e) => {
    (i && e.addEventListener(`scroll`, n),
      a && e.addEventListener(`resize`, n));
  });
  let d = l && s ? kr(l, n, a) : null,
    f = -1,
    p = null;
  o &&
    ((p = new ResizeObserver((e) => {
      let [r] = e;
      (r &&
        r.target === l &&
        p &&
        t &&
        (p.unobserve(t),
        cancelAnimationFrame(f),
        (f = requestAnimationFrame(() => {
          var e;
          (e = p) == null || e.observe(t);
        }))),
        n());
    })),
    l && !c && p.observe(l),
    t && p.observe(t));
  let m,
    h = c ? dr(e) : null;
  c && g();
  function g() {
    let t = dr(e);
    (h && !Or(h, t) && n(), (h = t), (m = requestAnimationFrame(g)));
  }
  return (
    n(),
    () => {
      var e;
      (u.forEach((e) => {
        (i && e.removeEventListener(`scroll`, n),
          a && e.removeEventListener(`resize`, n));
      }),
        d?.(),
        (e = p) == null || e.disconnect(),
        (p = null),
        c && cancelAnimationFrame(m));
    }
  );
}
var jr, Mr, Nr, Pr, Fr, Ir, Lr, Rr;
function zr() {
  return (zr = t(() => {
    (ar(),
      Hn(),
      hn(),
      (jr = R(0)),
      (Mr = 25),
      (Nr = async function (e) {
        let t = this.getOffsetParent || Er,
          n = await (0, this.getDimensions)(e.floating);
        return {
          reference: Cr(e.reference, await t(e.floating), e.strategy),
          floating: { x: 0, y: 0, width: n.width, height: n.height },
        };
      }),
      (Pr = {
        convertOffsetParentRelativeRectToViewportRelativeRect: mr,
        getDocumentElement: Jt,
        getClippingRect: xr,
        getOffsetParent: Er,
        getElementRects: Nr,
        getClientRects: hr,
        getDimensions: Sr,
        getScale: cr,
        isElement: I,
        isRTL: Dr,
      }),
      (Fr = ir),
      (Ir = nr),
      (Lr = tr),
      (Rr = (e, t, n) => {
        let r = new Map(),
          i = n ?? {},
          a = { ...Pr, ...i.platform, _c: r };
        return er(e, t, { ...i, platform: a });
      }));
  }))();
}
function Br(e, t) {
  if (e === t) return !0;
  if (typeof e != typeof t) return !1;
  if (typeof e == `function` && e.toString() === t.toString()) return !0;
  let n, r, i;
  if (e && t && typeof e == `object`) {
    if (Array.isArray(e)) {
      if (((n = e.length), n !== t.length)) return !1;
      for (r = n; r-- !== 0;) if (!Br(e[r], t[r])) return !1;
      return !0;
    }
    if (((i = Object.keys(e)), (n = i.length), n !== Object.keys(t).length))
      return !1;
    for (r = n; r-- !== 0;) if (!{}.hasOwnProperty.call(t, i[r])) return !1;
    for (r = n; r-- !== 0;) {
      let n = i[r];
      if (!(n === `_owner` && e.$$typeof) && !Br(e[n], t[n])) return !1;
    }
    return !0;
  }
  return e !== e && t !== t;
}
function Vr(e) {
  return typeof window > `u`
    ? 1
    : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function Hr(e, t) {
  let n = Vr(e);
  return Math.round(t * n) / n;
}
function Ur(e) {
  let t = z.useRef(e);
  return (
    qr(() => {
      t.current = e;
    }),
    t
  );
}
function Wr(e) {
  e === void 0 && (e = {});
  let {
      placement: t = `bottom`,
      strategy: n = `absolute`,
      middleware: r = [],
      platform: i,
      elements: { reference: a, floating: o } = {},
      transform: s = !0,
      whileElementsMounted: c,
      open: l,
    } = e,
    [u, d] = z.useState({
      x: 0,
      y: 0,
      strategy: n,
      placement: t,
      middlewareData: {},
      isPositioned: !1,
    }),
    [f, p] = z.useState(r);
  Br(f, r) || p(r);
  let [m, h] = z.useState(null),
    [g, _] = z.useState(null),
    v = z.useCallback((e) => {
      e !== S.current && ((S.current = e), h(e));
    }, []),
    y = z.useCallback((e) => {
      e !== C.current && ((C.current = e), _(e));
    }, []),
    b = a || m,
    x = o || g,
    S = z.useRef(null),
    C = z.useRef(null),
    w = z.useRef(u),
    T = c != null,
    E = Ur(c),
    D = Ur(i),
    O = Ur(l),
    k = z.useCallback(() => {
      if (!S.current || !C.current) return;
      let e = { placement: t, strategy: n, middleware: f };
      (D.current && (e.platform = D.current),
        Rr(S.current, C.current, e).then((e) => {
          let t = { ...e, isPositioned: O.current !== !1 };
          A.current &&
            !Br(w.current, t) &&
            ((w.current = t),
            Kr.flushSync(() => {
              d(t);
            }));
        }));
    }, [f, t, n, D, O]);
  qr(() => {
    l === !1 &&
      w.current.isPositioned &&
      ((w.current.isPositioned = !1), d((e) => ({ ...e, isPositioned: !1 })));
  }, [l]);
  let A = z.useRef(!1);
  (qr(
    () => (
      (A.current = !0),
      () => {
        A.current = !1;
      }
    ),
    [],
  ),
    qr(() => {
      if ((b && (S.current = b), x && (C.current = x), b && x)) {
        if (E.current) return E.current(b, x, k);
        k();
      }
    }, [b, x, k, E, T]));
  let ee = z.useMemo(
      () => ({ reference: S, floating: C, setReference: v, setFloating: y }),
      [v, y],
    ),
    j = z.useMemo(() => ({ reference: b, floating: x }), [b, x]),
    te = z.useMemo(() => {
      let e = { position: n, left: 0, top: 0 };
      if (!j.floating) return e;
      let t = Hr(j.floating, u.x),
        r = Hr(j.floating, u.y);
      return s
        ? {
            ...e,
            transform: `translate(` + t + `px, ` + r + `px)`,
            ...(Vr(j.floating) >= 1.5 && { willChange: `transform` }),
          }
        : { position: n, left: t, top: r };
    }, [n, s, j.floating, u.x, u.y]);
  return z.useMemo(
    () => ({ ...u, update: k, refs: ee, elements: j, floatingStyles: te }),
    [u, k, ee, j, te],
  );
}
var z, Gr, Kr, qr, Jr, Yr, Xr, Zr;
function Qr() {
  return (Qr = t(() => {
    (zr(),
      (z = n(c(), 1)),
      (Gr = c()),
      (Kr = n(s(), 1)),
      (qr = typeof document < `u` ? Gr.useLayoutEffect : function () {}),
      (Jr = (e) => {
        function t(e) {
          return {}.hasOwnProperty.call(e, `current`);
        }
        return {
          name: `arrow`,
          options: e,
          fn(n) {
            let { element: r, padding: i } = typeof e == `function` ? e(n) : e;
            return r && t(r)
              ? r.current == null
                ? {}
                : Lr({ element: r.current, padding: i }).fn(n)
              : r
                ? Lr({ element: r, padding: i }).fn(n)
                : {};
          },
        };
      }),
      (Yr = (e, t) => {
        let n = Fr(e);
        return { name: n.name, fn: n.fn, options: [e, t] };
      }),
      (Xr = (e, t) => {
        let n = Ir(e);
        return { name: n.name, fn: n.fn, options: [e, t] };
      }),
      (Zr = (e, t) => {
        let n = Jr(e);
        return { name: n.name, fn: n.fn, options: [e, t] };
      }));
  }))();
}
function $r() {
  let [e, t] = B.useState(() => (di ? pi() : void 0));
  return (
    Kn(() => {
      e ?? t(pi());
    }, []),
    B.useEffect(() => {
      di = !0;
    }, []),
    e
  );
}
function ei() {
  let e = new Map();
  return {
    emit(t, n) {
      var r;
      (r = e.get(t)) == null || r.forEach((e) => e(n));
    },
    on(t, n) {
      (e.has(t) || e.set(t, new Set()), e.get(t).add(n));
    },
    off(t, n) {
      var r;
      (r = e.get(t)) == null || r.delete(n);
    },
  };
}
function ti(e) {
  let { open: t = !1, onOpenChange: n, elements: r } = e,
    i = mi(),
    a = B.useRef({}),
    [o] = B.useState(() => ei()),
    s = vi() != null,
    [c, l] = B.useState(r.reference),
    u = Un((e, t, r) => {
      ((a.current.openEvent = e ? t : void 0),
        o.emit(`openchange`, { open: e, event: t, reason: r, nested: s }),
        n?.(e, t, r));
    }),
    d = B.useMemo(() => ({ setPositionReference: l }), []),
    f = B.useMemo(
      () => ({
        reference: c || r.reference || null,
        floating: r.floating || null,
        domReference: r.reference,
      }),
      [c, r.reference, r.floating],
    );
  return B.useMemo(
    () => ({
      dataRef: a,
      open: t,
      onOpenChange: u,
      elements: f,
      events: o,
      floatingId: i,
      refs: d,
    }),
    [t, u, f, o, i, d],
  );
}
function ni(e) {
  let { elements: t, ...n } = e === void 0 ? {} : e,
    { nodeId: r } = n,
    i = ti({
      ...n,
      elements: {
        reference: t?.reference ?? null,
        floating: t?.floating ?? null,
      },
    }),
    a = n.rootContext || i,
    o = a.elements,
    [s, c] = B.useState(null),
    [l, u] = B.useState(null),
    d = o?.domReference || s,
    f = B.useRef(null),
    p = yi();
  Kn(() => {
    d && (f.current = d);
  }, [d]);
  let m = Wr({ ...n, elements: { ...o, ...(l && { reference: l }) } }),
    h = B.useCallback(
      (e) => {
        let t = I(e)
          ? {
              getBoundingClientRect: () => e.getBoundingClientRect(),
              getClientRects: () => e.getClientRects(),
              contextElement: e,
            }
          : e;
        (u(t), m.refs.setReference(t));
      },
      [m.refs],
    ),
    g = B.useCallback(
      (e) => {
        ((I(e) || e === null) && ((f.current = e), c(e)),
          (I(m.refs.reference.current) ||
            m.refs.reference.current === null ||
            (e !== null && !I(e))) &&
            m.refs.setReference(e));
      },
      [m.refs],
    ),
    _ = B.useMemo(
      () => ({
        ...m.refs,
        setReference: g,
        setPositionReference: h,
        domReference: f,
      }),
      [m.refs, g, h],
    ),
    v = B.useMemo(() => ({ ...m.elements, domReference: d }), [m.elements, d]),
    y = B.useMemo(
      () => ({ ...m, ...a, refs: _, elements: v, nodeId: r }),
      [m, _, v, r, a],
    );
  return (
    Kn(() => {
      a.dataRef.current.floatingContext = y;
      let e = p?.nodesRef.current.find((e) => e.id === r);
      e && (e.context = y);
    }),
    B.useMemo(() => ({ ...m, context: y, refs: _, elements: v }), [m, _, v, y])
  );
}
var B, ri, ii, ai, oi, si, ci, li, ui, di, fi, pi, mi, hi, gi, _i, vi, yi;
function bi() {
  return (bi = t(() => {
    ((B = n(c(), 1)),
      Yn(),
      (ri = o()),
      hn(),
      s(),
      Qr(),
      (ii = `ArrowLeft`),
      (ai = `ArrowRight`),
      (oi = `ArrowUp`),
      (si = `ArrowDown`),
      (ci = [ii, ai]),
      (li = [oi, si]),
      [...ci, ...li],
      (ui = { ...B }),
      (di = !1),
      (fi = 0),
      (pi = () =>
        `floating-ui-` + Math.random().toString(36).slice(2, 6) + fi++),
      (mi = ui.useId || $r),
      (hi = B.forwardRef(function (e, t) {
        let {
            context: {
              placement: n,
              elements: { floating: r },
              middlewareData: { arrow: i, shift: a },
            },
            width: o = 14,
            height: s = 7,
            tipRadius: c = 0,
            strokeWidth: l = 0,
            staticOffset: u,
            stroke: d,
            d: f,
            style: { transform: p, ...m } = {},
            ...h
          } = e,
          g = mi(),
          [_, v] = B.useState(!1);
        if (
          (Kn(() => {
            r && L(r).direction === `rtl` && v(!0);
          }, [r]),
          !r)
        )
          return null;
        let [y, b] = n.split(`-`),
          x = y === `top` || y === `bottom`,
          S = u;
        ((x && a != null && a.x) || (!x && a != null && a.y)) && (S = null);
        let C = l * 2,
          w = C / 2,
          T = (o / 2) * (c / -8 + 1),
          E = ((s / 2) * c) / 4,
          D = !!f,
          O = S && b === `end` ? `bottom` : `top`,
          k = S && b === `end` ? `right` : `left`;
        S && _ && (k = b === `end` ? `left` : `right`);
        let A = i?.x == null ? `` : S || i.x,
          ee = i?.y == null ? `` : S || i.y,
          j =
            f ||
            `M0,0 H` +
              o +
              ` L` +
              (o - T) +
              `,` +
              (s - E) +
              ` Q` +
              o / 2 +
              `,` +
              s +
              ` ` +
              T +
              `,` +
              (s - E) +
              ` Z`,
          te = {
            top: D ? `rotate(180deg)` : ``,
            left: D ? `rotate(90deg)` : `rotate(-90deg)`,
            bottom: D ? `` : `rotate(180deg)`,
            right: D ? `rotate(-90deg)` : `rotate(90deg)`,
          }[y];
        return (0, ri.jsxs)(`svg`, {
          ...h,
          'aria-hidden': !0,
          ref: t,
          width: D ? o : o + C,
          height: o,
          viewBox: `0 0 ` + o + ` ` + (s > o ? s : o),
          style: {
            position: `absolute`,
            pointerEvents: `none`,
            [k]: A,
            [O]: ee,
            [y]: x || D ? `100%` : `calc(100% - ` + C / 2 + `px)`,
            transform: [te, p].filter((e) => !!e).join(` `),
            ...m,
          },
          children: [
            C > 0 &&
              (0, ri.jsx)(`path`, {
                clipPath: `url(#` + g + `)`,
                fill: `none`,
                stroke: d,
                strokeWidth: C + +!f,
                d: j,
              }),
            (0, ri.jsx)(`path`, { stroke: C && !f ? h.fill : `none`, d: j }),
            (0, ri.jsx)(`clipPath`, {
              id: g,
              children: (0, ri.jsx)(`rect`, {
                x: -w,
                y: w * (D ? -1 : 1),
                width: o + C,
                height: o,
              }),
            }),
          ],
        });
      })),
      (gi = B.createContext(null)),
      (_i = B.createContext(null)),
      (vi = () => B.useContext(gi)?.id || null),
      (yi = () => B.useContext(_i)));
  }))();
}
var xi = r({ default: () => Si }),
  Si,
  Ci = t(() => {
    throw (
      (Si = {}),
      Error(
        `Could not resolve "date-fns-tz" imported by "react-datepicker". Is it installed?`,
      )
    );
  });
function V(e, t) {
  if (typeof t != `function` && t !== null)
    throw TypeError(
      `Class extends value ` + String(t) + ` is not a constructor or null`,
    );
  Ua(e, t);
  function n() {
    this.constructor = e;
  }
  e.prototype =
    t === null ? Object.create(t) : ((n.prototype = t.prototype), new n());
}
function H(e, t, n) {
  if (n || arguments.length === 2)
    for (var r = 0, i = t.length, a; r < i; r++)
      (a || !(r in t)) &&
        ((a ||= Array.prototype.slice.call(t, 0, r)), (a[r] = t[r]));
  return e.concat(a || Array.prototype.slice.call(t));
}
function wi() {
  if (Ja) return qa;
  Ja = !0;
  try {
    qa = (Ci(), e(xi));
  } catch {
    qa = null;
  }
  return qa;
}
function Ti(e, t) {
  if (!t) return e;
  var n = wi();
  return n ? n.toZonedTime(e, t) : e;
}
function Ei(e, t) {
  if (!t) return e;
  var n = wi();
  return n ? n.fromZonedTime(e, t) : e;
}
function Di() {
  return typeof window < `u` ? window : globalThis;
}
function U(e) {
  if (e == null) return new Date();
  var t = typeof e == `string` ? C(e) : pt(e);
  return W(t) ? t : new Date();
}
function Oi(e, t, n, r, i) {
  i === void 0 && (i = U());
  for (
    var a = Xi(n) || Xi(Yi()), o = Array.isArray(t) ? t : [t], s = 0, c = o;
    s < c.length;
    s++
  ) {
    var l = c[s],
      u = _e(e, l, i, {
        locale: a,
        useAdditionalWeekYearTokens: !0,
        useAdditionalDayOfYearTokens: !0,
      });
    if (W(u) && (!r || e === G(u, l, n))) return u;
  }
  if (!r && e && e.length >= 8) {
    var d = new Date(e);
    if (j(d)) return d;
  }
  return null;
}
function ki(e, t) {
  if ((t === void 0 && (t = U()), !e)) return null;
  var n = e.match(/\b(1\d{3}|2\d{3})\b/);
  if (!n || !n[1]) return null;
  var r = parseInt(n[1], 10),
    i = e.match(/(?:^|[/\-\s])?(0?[1-9]|1[0-2])(?:[/\-\s]|$)/),
    a = i && i[1] ? parseInt(i[1], 10) - 1 : t.getMonth();
  return new Date(r, a, 1);
}
function W(e) {
  return j(e);
}
function Ai(e) {
  return e == null ? null : ve(e) && j(e) ? e : null;
}
function G(e, t, n) {
  if (n === `en`)
    return At(e, t, {
      useAdditionalWeekYearTokens: !0,
      useAdditionalDayOfYearTokens: !0,
    });
  var r = n ? Xi(n) : void 0;
  return (
    n &&
      !r &&
      console.warn(
        `A locale object was not found for the provided string ["${n}"].`,
      ),
    (r ||= Xi(Yi())),
    At(e, t, {
      locale: r,
      useAdditionalWeekYearTokens: !0,
      useAdditionalDayOfYearTokens: !0,
    })
  );
}
function K(e, t) {
  var n = t.dateFormat,
    r = t.locale,
    i = Array.isArray(n) && n.length > 0 ? n[0] : n;
  return (e && G(e, i, r)) || ``;
}
function ji(e, t, n) {
  if (!e && !t) return ``;
  var r = e ? K(e, n) : ``,
    i = t ? K(t, n) : ``;
  return `${r}${n.rangeSeparator || Xa}${i}`;
}
function Mi(e, t) {
  if (!e?.length) return ``;
  var n = e[0] ? K(e[0], t) : ``;
  return e.length === 1
    ? n
    : e.length === 2 && e[1]
      ? `${n}, ${K(e[1], t)}`
      : `${n} (+${e.length - 1})`;
}
function Ni(e, t) {
  var n = t.hour,
    r = n === void 0 ? 0 : n,
    i = t.minute,
    a = i === void 0 ? 0 : i,
    o = t.second;
  return ye(ze(Qe(e, o === void 0 ? 0 : o), a), r);
}
function Pi(e) {
  return dt(e);
}
function Fi(e, t) {
  return G(e, `ddd`, t);
}
function Ii(e) {
  return rt(e);
}
function Li(e, t, n) {
  var r = Xi(t || Yi());
  return vt(e, { locale: r, weekStartsOn: n });
}
function Ri(e) {
  return It(e);
}
function zi(e) {
  return mt(e);
}
function Bi(e) {
  return Be(e);
}
function Vi() {
  return rt(U());
}
function Hi(e) {
  return b(e);
}
function Ui(e) {
  return Ke(e);
}
function Wi(e) {
  return zt(e);
}
function Gi(e, t) {
  return e && t ? se(e, t) : !e && !t;
}
function q(e, t) {
  return e && t ? ee(e, t) : !e && !t;
}
function Ki(e, t) {
  return e && t ? pe(e, t) : !e && !t;
}
function J(e, t) {
  return e && t ? v(e, t) : !e && !t;
}
function qi(e, t) {
  return e && t ? _(e, t) : !e && !t;
}
function Ji(e, t, n) {
  var r,
    i = rt(t),
    a = b(n);
  try {
    r = h(e, { start: i, end: a });
  } catch {
    r = !1;
  }
  return r;
}
function Yi() {
  return Di().__localeId__;
}
function Xi(e) {
  if (typeof e == `string`) {
    var t = Di();
    return t.__localeData__ ? t.__localeData__[e] : void 0;
  }
  return e;
}
function Zi(e, t, n) {
  return t(G(e, `EEEE`, n));
}
function Qi(e, t) {
  return G(e, `EEEEEE`, t);
}
function $i(e, t) {
  return G(e, `EEE`, t);
}
function ea(e, t) {
  return G(P(U(), e), `LLLL`, t);
}
function ta(e, t) {
  return G(P(U(), e), `LLL`, t);
}
function na(e, t) {
  return G(Ft(U(), e), `QQQ`, t);
}
function Y(e, t) {
  var n = t === void 0 ? {} : t,
    r = n.minDate,
    i = n.maxDate,
    a = n.excludeDates,
    o = n.excludeDateIntervals,
    s = n.includeDates,
    c = n.includeDateIntervals,
    l = n.filterDate;
  return n.disabled
    ? !0
    : da(e, { minDate: r, maxDate: i }) ||
        (a &&
          a.some(function (t) {
            return t instanceof Date ? J(e, t) : J(e, t.date);
          })) ||
        (o &&
          o.some(function (t) {
            var n = t.start,
              r = t.end;
            return h(e, { start: n, end: r });
          })) ||
        (s &&
          !s.some(function (t) {
            return J(e, t);
          })) ||
        (c &&
          !c.some(function (t) {
            var n = t.start,
              r = t.end;
            return h(e, { start: n, end: r });
          })) ||
        (l && !l(U(e))) ||
        !1;
}
function ra(e, t) {
  var n = t === void 0 ? {} : t,
    r = n.excludeDates,
    i = n.excludeDateIntervals;
  return i && i.length > 0
    ? i.some(function (t) {
        var n = t.start,
          r = t.end;
        return h(e, { start: n, end: r });
      })
    : (r &&
        r.some(function (t) {
          return t instanceof Date ? J(e, t) : J(e, t.date ?? new Date());
        })) ||
        !1;
}
function ia(e, t) {
  var n = t === void 0 ? {} : t,
    r = n.minDate,
    i = n.maxDate,
    a = n.excludeDates,
    o = n.includeDates,
    s = n.filterDate;
  return (
    da(e, { minDate: r ? It(r) : void 0, maxDate: i ? zt(i) : void 0 }) ||
    a?.some(function (t) {
      return q(e, t instanceof Date ? t : t.date);
    }) ||
    (o &&
      !o.some(function (t) {
        return q(e, t);
      })) ||
    (s && !s(U(e))) ||
    !1
  );
}
function aa(e, t, n, r) {
  var i = D(e),
    a = M(e),
    o = D(t),
    s = M(t),
    c = D(r);
  return i === o && i === c
    ? a <= n && n <= s
    : i < o
      ? (c === i && a <= n) || (c === o && s >= n) || (c < o && c > i)
      : !1;
}
function oa(e, t) {
  var n = t === void 0 ? {} : t,
    r = n.minDate,
    i = n.maxDate,
    a = n.excludeDates,
    o = n.includeDates;
  return (
    da(e, { minDate: r, maxDate: i }) ||
    (a &&
      a.some(function (t) {
        return q(t instanceof Date ? t : t.date, e);
      })) ||
    (o &&
      !o.some(function (t) {
        return q(t, e);
      })) ||
    !1
  );
}
function sa(e, t) {
  var n = t === void 0 ? {} : t,
    r = n.minDate,
    i = n.maxDate,
    a = n.excludeDates,
    o = n.includeDates,
    s = n.filterDate;
  return n.disabled
    ? !0
    : da(e, { minDate: r, maxDate: i }) ||
        a?.some(function (t) {
          return Ki(e, t instanceof Date ? t : t.date);
        }) ||
        (o &&
          !o.some(function (t) {
            return Ki(e, t);
          })) ||
        (s && !s(U(e))) ||
        !1;
}
function ca(e, t, n) {
  if (!t || !n || !j(t) || !j(n)) return !1;
  var r = D(t),
    i = D(n);
  return r <= e && i >= e;
}
function la(e, t) {
  var n = t === void 0 ? {} : t,
    r = n.minDate,
    i = n.maxDate,
    a = n.excludeDates,
    o = n.includeDates,
    s = n.filterDate;
  if (n.disabled) return !0;
  var c = new Date(e, 0, 1);
  return (
    da(c, { minDate: r ? mt(r) : void 0, maxDate: i ? tt(i) : void 0 }) ||
    a?.some(function (e) {
      return Gi(c, e instanceof Date ? e : e.date);
    }) ||
    (o &&
      !o.some(function (e) {
        return Gi(c, e);
      })) ||
    (s && !s(U(c))) ||
    !1
  );
}
function ua(e, t, n, r) {
  var i = D(e),
    a = ot(e),
    o = D(t),
    s = ot(t),
    c = D(r);
  return i === o && i === c
    ? a <= n && n <= s
    : i < o
      ? (c === i && a <= n) || (c === o && s >= n) || (c < o && c > i)
      : !1;
}
function da(e, t) {
  var n = t === void 0 ? {} : t,
    r = n.minDate,
    i = n.maxDate;
  return ((r && jt(e, r) < 0) || (i && jt(e, i) > 0)) ?? !1;
}
function fa(e, t) {
  return t.some(function (t) {
    return N(t) === N(e) && p(t) === p(e) && je(t) === je(e);
  });
}
function pa(e, t) {
  var n = t === void 0 ? {} : t,
    r = n.excludeTimes,
    i = n.includeTimes,
    a = n.filterTime;
  return (r && fa(e, r)) || (i && !fa(e, i)) || (a && !a(e)) || !1;
}
function ma(e, t) {
  var n = t.minTime,
    r = t.maxTime;
  if (!n || !r) throw Error(`Both minTime and maxTime props required`);
  var i = U();
  ((i = ye(i, N(e))), (i = ze(i, p(e))), (i = Qe(i, je(e))));
  var a = U();
  ((a = ye(a, N(n))), (a = ze(a, p(n))), (a = Qe(a, je(n))));
  var o = U();
  ((o = ye(o, N(r))), (o = ze(o, p(r))), (o = Qe(o, je(r))));
  var s;
  try {
    s = !h(i, { start: a, end: o });
  } catch {
    s = !1;
  }
  return s;
}
function ha(e, t) {
  var n = t === void 0 ? {} : t,
    r = n.minDate,
    i = n.includeDates,
    a = Ye(e, 1);
  return (
    (r && ue(r, a) > 0) ||
    (i &&
      i.every(function (e) {
        return ue(e, a) > 0;
      })) ||
    !1
  );
}
function ga(e, t) {
  var n = t === void 0 ? {} : t,
    r = n.maxDate,
    i = n.includeDates,
    a = ut(e, 1);
  return (
    (r && ue(a, r) > 0) ||
    (i &&
      i.every(function (e) {
        return ue(a, e) > 0;
      })) ||
    !1
  );
}
function _a(e, t) {
  var n = t === void 0 ? {} : t,
    r = n.minDate,
    i = n.includeDates,
    a = mt(e),
    o = Mt(a, 1);
  return (
    (r && ct(r, o) > 0) ||
    (i &&
      i.every(function (e) {
        return ct(e, o) > 0;
      })) ||
    !1
  );
}
function va(e, t) {
  var n = t === void 0 ? {} : t,
    r = n.maxDate,
    i = n.includeDates,
    a = tt(e),
    o = Ne(a, 1);
  return (
    (r && ct(o, r) > 0) ||
    (i &&
      i.every(function (e) {
        return ct(o, e) > 0;
      })) ||
    !1
  );
}
function ya(e, t) {
  var n = t === void 0 ? {} : t,
    r = n.minDate,
    i = n.includeDates,
    a = _t(e, 1);
  return (
    (r && S(r, a) > 0) ||
    (i &&
      i.every(function (e) {
        return S(e, a) > 0;
      })) ||
    !1
  );
}
function ba(e, t) {
  var n = t === void 0 ? {} : t,
    r = n.minDate,
    i = n.yearItemNumber,
    a = i === void 0 ? Ya : i,
    o = Aa(zi(_t(e, a)), a).endPeriod,
    s = r && D(r);
  return (s && s > o) || !1;
}
function xa(e, t) {
  var n = t === void 0 ? {} : t,
    r = n.maxDate,
    i = n.includeDates,
    a = O(e, 1);
  return (
    (r && S(a, r) > 0) ||
    (i &&
      i.every(function (e) {
        return S(a, e) > 0;
      })) ||
    !1
  );
}
function Sa(e, t) {
  var n = t === void 0 ? {} : t,
    r = n.maxDate,
    i = n.yearItemNumber,
    a = i === void 0 ? Ya : i,
    o = Aa(O(e, a), a).startPeriod,
    s = r && D(r);
  return (s && s < o) || !1;
}
function Ca(e) {
  var t = e.minDate,
    n = e.includeDates;
  if (n && t) {
    var r = n.filter(function (e) {
      return jt(e, t) >= 0;
    });
    return A(r);
  }
  return n ? A(n) : t;
}
function wa(e) {
  var t = e.maxDate,
    n = e.includeDates;
  if (n && t) {
    var r = n.filter(function (e) {
      return jt(e, t) <= 0;
    });
    return Oe(r);
  }
  return n ? Oe(n) : t;
}
function Ta(e, t) {
  (e === void 0 && (e = []),
    t === void 0 && (t = `react-datepicker__day--highlighted`));
  for (var n = new Map(), r = 0, i = e.length; r < i; r++) {
    var a = e[r];
    if (ve(a)) {
      var o = G(a, `MM.dd.yyyy`),
        s = n.get(o) || [];
      s.includes(t) || (s.push(t), n.set(o, s));
    } else if (typeof a == `object`) {
      var c = Object.keys(a)[0] ?? ``,
        l = a[c];
      if (typeof c == `string` && Array.isArray(l))
        for (var u = 0, d = l.length; u < d; u++) {
          var f = l[u];
          if (f) {
            var o = G(f, `MM.dd.yyyy`),
              s = n.get(o) || [];
            s.includes(c) || (s.push(c), n.set(o, s));
          }
        }
    }
  }
  return n;
}
function Ea(e, t) {
  return (
    e.length === t.length &&
    e.every(function (e, n) {
      return e === t[n];
    })
  );
}
function Da(e, t) {
  (e === void 0 && (e = []),
    t === void 0 && (t = `react-datepicker__day--holidays`));
  var n = new Map();
  return (
    e.forEach(function (e) {
      var r = e.date,
        i = e.holidayName;
      if (ve(r)) {
        var a = G(r, `MM.dd.yyyy`),
          o = n.get(a) || { className: ``, holidayNames: [] };
        if (
          !(`className` in o && o.className === t && Ea(o.holidayNames, [i]))
        ) {
          o.className = t;
          var s = o.holidayNames;
          ((o.holidayNames = s ? H(H([], s, !0), [i], !1) : [i]), n.set(a, o));
        }
      }
    }),
    n
  );
}
function Oa(e, t, n, r, i) {
  for (var a = i.length, o = [], s = 0; s < a; s++) {
    var c = e,
      l = i[s];
    l && ((c = kt(c, N(l))), (c = m(c, p(l))), (c = Me(c, je(l))));
    var u = m(e, (n + 1) * r);
    De(c, t) && k(c, u) && l != null && o.push(l);
  }
  return o;
}
function ka(e) {
  return e < 10 ? `0${e}` : `${e}`;
}
function Aa(e, t) {
  t === void 0 && (t = Ya);
  var n = Math.ceil(D(e) / t) * t;
  return { startPeriod: n - (t - 1), endPeriod: n };
}
function ja(e) {
  var t = new Date(e.getFullYear(), e.getMonth(), e.getDate()),
    n = new Date(e.getFullYear(), e.getMonth(), e.getDate(), 24);
  return Math.round((+n - t) / 36e5);
}
function Ma(e) {
  var t = e.getSeconds(),
    n = e.getMilliseconds();
  return pt(e.getTime() - t * 1e3 - n);
}
function Na(e, t) {
  return Ma(e).getTime() === Ma(t).getTime();
}
function Pa(e) {
  if (!ve(e)) throw Error(`Invalid date`);
  var t = new Date(e);
  return (t.setHours(0, 0, 0, 0), t);
}
function Fa(e, t) {
  if (!ve(e) || !ve(t)) throw Error(`Invalid date received`);
  var n = Pa(e),
    r = Pa(t);
  return k(n, r);
}
function Ia(e) {
  return e.key === Q.Space;
}
function La(e, t) {
  return e ? ro.FOUR_COLUMNS : t ? ro.TWO_COLUMNS : ro.THREE_COLUMNS;
}
function Ra(e, t, n) {
  for (
    var r = [], i = e ?? _t(n, lo), a = t ?? O(n, lo), o = Ri(i), s = Ri(a);
    !De(o, s);
  )
    (r.push(U(o)), (o = ut(o, 1)));
  return r;
}
function za(e, t, n, r) {
  for (var i = [], a = 0; a < 2 * t + 1; a++) {
    var o = e + t - a,
      s = !0;
    (n && (s = D(n) <= o), r && s && (s = D(r) >= o), s && i.push(o));
  }
  return i;
}
function Ba(e) {
  function t(t) {
    var n = typeof t.hidePopper != `boolean` || t.hidePopper,
      r = (0, X.useRef)(null),
      i = ni(
        Z(
          {
            open: !n,
            whileElementsMounted: Ar,
            placement: t.popperPlacement,
            middleware: H(
              [Xr({ padding: 15 }), Yr(10), Zr({ element: r })],
              t.popperModifiers ?? [],
              !0,
            ),
          },
          t.popperProps,
        ),
      ),
      a = Z(Z({}, t), {
        hidePopper: n,
        popperProps: Z(Z({}, i), { arrowRef: r }),
      });
    return X.createElement(e, Z({}, a));
  }
  return (
    (t.displayName = `withFloating(${e.displayName || e.name || `Component`})`),
    t
  );
}
function Va(e, t) {
  return e && t ? M(e) !== M(t) || D(e) !== D(t) : e !== t;
}
var X,
  Ha,
  Ua,
  Z,
  Wa,
  Ga,
  Ka,
  qa,
  Ja,
  Q,
  Ya,
  Xa,
  Za,
  Qa,
  $a,
  eo,
  to,
  no,
  ro,
  io,
  ao,
  oo,
  so,
  co,
  lo,
  uo,
  fo,
  po,
  mo,
  ho,
  go,
  _o,
  vo,
  yo,
  bo,
  xo,
  So,
  Co,
  wo,
  To,
  Eo,
  Do,
  Oo,
  ko,
  Ao,
  jo,
  Mo,
  No;
function Po() {
  return (Po = t(() => {
    (u(),
      (X = n(c())),
      Ut(),
      st(),
      Le(),
      Ue(),
      Et(),
      Lt(),
      Ht(),
      xe(),
      xt(),
      ht(),
      E(),
      Pt(),
      T(),
      le(),
      re(),
      he(),
      ce(),
      Fe(),
      Vt(),
      be(),
      y(),
      Pe(),
      at(),
      Rt(),
      gt(),
      Bt(),
      Je(),
      et(),
      ke(),
      oe(),
      He(),
      qe(),
      Ae(),
      Ce(),
      Te(),
      St(),
      $e(),
      Ee(),
      we(),
      We(),
      me(),
      lt(),
      g(),
      Ie(),
      fe(),
      Nt(),
      ge(),
      ie(),
      ae(),
      Ze(),
      it(),
      yt(),
      Xe(),
      ne(),
      te(),
      bt(),
      w(),
      Ot(),
      x(),
      bi(),
      (Ha = n(s())),
      (Ua = function (e, t) {
        return (
          (Ua =
            Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array &&
              function (e, t) {
                e.__proto__ = t;
              }) ||
            function (e, t) {
              for (var n in t)
                Object.prototype.hasOwnProperty.call(t, n) && (e[n] = t[n]);
            }),
          Ua(e, t)
        );
      }),
      (Z = function () {
        return (
          (Z =
            Object.assign ||
            function (e) {
              for (var t, n = 1, r = arguments.length; n < r; n++)
                for (var i in ((t = arguments[n]), t))
                  Object.prototype.hasOwnProperty.call(t, i) && (e[i] = t[i]);
              return e;
            }),
          Z.apply(this, arguments)
        );
      }),
      (Wa = function (e) {
        var t = e.showTimeSelectOnly,
          n = t !== void 0 && t,
          r = e.showTime,
          i = r !== void 0 && r,
          a = e.className,
          o = e.children,
          s = e.inline,
          c = n ? `Choose Time` : `Choose Date${i ? ` and Time` : ``}`;
        return X.createElement(
          `div`,
          {
            className: a,
            'aria-label': c,
            role: s ? void 0 : `dialog`,
            'aria-modal': s ? void 0 : `true`,
            translate: `no`,
          },
          o,
        );
      }),
      (Ga = function (e, t) {
        var n = (0, X.useRef)(null),
          r = (0, X.useRef)(e);
        (0, X.useEffect)(
          function () {
            r.current = e;
          },
          [e],
        );
        var i = (0, X.useCallback)(
          function (e) {
            var i,
              a =
                (e.composed &&
                  e.composedPath &&
                  e.composedPath().find(function (e) {
                    return e instanceof Node;
                  })) ||
                e.target;
            n.current &&
              !n.current.contains(a) &&
              ((t && a instanceof HTMLElement && a.classList.contains(t)) ||
                (i = r.current) == null ||
                i.call(r, e));
          },
          [t],
        );
        return (
          (0, X.useEffect)(
            function () {
              return (
                document.addEventListener(`mousedown`, i),
                function () {
                  document.removeEventListener(`mousedown`, i);
                }
              );
            },
            [i],
          ),
          n
        );
      }),
      (Ka = function (e) {
        var t = e.children,
          n = e.onClickOutside,
          r = e.className,
          i = e.containerRef,
          a = e.style,
          o = Ga(n, e.ignoreClass);
        return X.createElement(
          `div`,
          {
            className: r,
            style: a,
            ref: function (e) {
              ((o.current = e), i && (i.current = e));
            },
          },
          t,
        );
      }),
      (qa = null),
      (Ja = !1),
      (function (e) {
        ((e.ArrowUp = `ArrowUp`),
          (e.ArrowDown = `ArrowDown`),
          (e.ArrowLeft = `ArrowLeft`),
          (e.ArrowRight = `ArrowRight`),
          (e.PageUp = `PageUp`),
          (e.PageDown = `PageDown`),
          (e.Home = `Home`),
          (e.End = `End`),
          (e.Enter = `Enter`),
          (e.Space = ` `),
          (e.Tab = `Tab`),
          (e.Escape = `Escape`),
          (e.Backspace = `Backspace`),
          (e.X = `x`));
      })((Q ||= {})),
      (Ya = 12),
      (Xa = ` - `),
      (Za = (function (e) {
        V(t, e);
        function t(t) {
          var n = e.call(this, t) || this;
          return (
            (n.inputRef = X.createRef()),
            (n.onTimeChange = function (e) {
              var t, r;
              n.setState({ time: e });
              var i = n.props.date,
                a = i instanceof Date && !isNaN(+i) ? i : new Date();
              if (e?.includes(`:`)) {
                var o = e.split(`:`),
                  s = o[0],
                  c = o[1];
                (a.setHours(Number(s)), a.setMinutes(Number(c)));
              }
              (r = (t = n.props).onChange) == null || r.call(t, a);
            }),
            (n.renderTimeInput = function () {
              var e = n.state.time,
                t = n.props,
                r = t.date,
                i = t.timeString,
                a = t.customTimeInput;
              return a
                ? (0, X.cloneElement)(a, {
                    date: r,
                    value: e,
                    onChange: n.onTimeChange,
                  })
                : X.createElement(`input`, {
                    type: `time`,
                    className: `react-datepicker-time__input`,
                    placeholder: `Time`,
                    name: `time-input`,
                    ref: n.inputRef,
                    onClick: function () {
                      var e;
                      (e = n.inputRef.current) == null || e.focus();
                    },
                    required: !0,
                    value: e,
                    onChange: function (e) {
                      n.onTimeChange(e.target.value || i);
                    },
                  });
            }),
            (n.state = { time: n.props.timeString }),
            n
          );
        }
        return (
          (t.getDerivedStateFromProps = function (e, t) {
            return e.timeString === t.time ? null : { time: e.timeString };
          }),
          (t.prototype.render = function () {
            return X.createElement(
              `div`,
              { className: `react-datepicker__input-time-container` },
              X.createElement(
                `div`,
                { className: `react-datepicker-time__caption` },
                this.props.timeInputLabel,
              ),
              X.createElement(
                `div`,
                { className: `react-datepicker-time__input-container` },
                X.createElement(
                  `div`,
                  { className: `react-datepicker-time__input` },
                  this.renderTimeInput(),
                ),
              ),
            );
          }),
          t
        );
      })(X.Component)),
      (Qa = (function (e) {
        V(t, e);
        function t() {
          var t = (e !== null && e.apply(this, arguments)) || this;
          return (
            (t.dayEl = (0, X.createRef)()),
            (t.handleClick = function (e) {
              !t.isDisabled() && t.props.onClick && t.props.onClick(e);
            }),
            (t.handleMouseEnter = function (e) {
              !t.isDisabled() &&
                t.props.onMouseEnter &&
                t.props.onMouseEnter(e);
            }),
            (t.handleOnKeyDown = function (e) {
              var n, r;
              (e.key === Q.Space && (e.preventDefault(), (e.key = Q.Enter)),
                (r = (n = t.props).handleOnKeyDown) == null || r.call(n, e));
            }),
            (t.isSameDay = function (e) {
              return J(t.props.day, e);
            }),
            (t.isKeyboardSelected = function () {
              if (t.props.disabledKeyboardNavigation) return !1;
              var e = t.props.selectsMultiple
                  ? t.props.selectedDates?.some(function (e) {
                      return t.isSameDayOrWeek(e);
                    })
                  : t.isSameDayOrWeek(t.props.selected),
                n = t.props.preSelection && t.isDisabled(t.props.preSelection);
              return !e && t.isSameDayOrWeek(t.props.preSelection) && !n;
            }),
            (t.isDisabled = function (e) {
              return (
                e === void 0 && (e = t.props.day),
                Y(e, {
                  minDate: t.props.minDate,
                  maxDate: t.props.maxDate,
                  excludeDates: t.props.excludeDates,
                  excludeDateIntervals: t.props.excludeDateIntervals,
                  includeDateIntervals: t.props.includeDateIntervals,
                  includeDates: t.props.includeDates,
                  filterDate: t.props.filterDate,
                  disabled: t.props.disabled,
                })
              );
            }),
            (t.isExcluded = function () {
              return ra(t.props.day, {
                excludeDates: t.props.excludeDates,
                excludeDateIntervals: t.props.excludeDateIntervals,
              });
            }),
            (t.isStartOfWeek = function () {
              return J(
                t.props.day,
                Li(t.props.day, t.props.locale, t.props.calendarStartDay),
              );
            }),
            (t.isSameWeek = function (e) {
              return (
                t.props.showWeekPicker &&
                J(e, Li(t.props.day, t.props.locale, t.props.calendarStartDay))
              );
            }),
            (t.isSameDayOrWeek = function (e) {
              return t.isSameDay(e) || t.isSameWeek(e);
            }),
            (t.getHighLightedClass = function () {
              var e = t.props,
                n = e.day,
                r = e.highlightDates;
              if (!r) return !1;
              var i = G(n, `MM.dd.yyyy`);
              return r.get(i);
            }),
            (t.getHolidaysClass = function () {
              var e = t.props,
                n = e.day,
                r = e.holidays;
              if (!r) return [void 0];
              var i = G(n, `MM.dd.yyyy`);
              return r.has(i) ? [r.get(i)?.className] : [void 0];
            }),
            (t.isInRange = function () {
              var e = t.props,
                n = e.day,
                r = e.startDate,
                i = e.endDate;
              return !r || !i ? !1 : Ji(n, r, i);
            }),
            (t.isInSelectingRange = function () {
              var e = t.props,
                n = e.day,
                r = e.selectsStart,
                i = e.selectsEnd,
                a = e.selectsRange,
                o = e.selectsDisabledDaysInRange,
                s = e.startDate,
                c = e.swapRange,
                l = e.endDate,
                u = t.props.selectingDate ?? t.props.preSelection;
              if (
                t.isAfterMonth() ||
                t.isBeforeMonth() ||
                !(r || i || a) ||
                !u ||
                (!o && t.isDisabled())
              )
                return !1;
              if (r && l && (k(u, l) || qi(u, l))) return Ji(n, u, l);
              if (i && s && (De(u, s) || qi(u, s))) return Ji(n, s, u);
              if (a && s && !l) {
                if (qi(u, s) || De(u, s)) return Ji(n, s, u);
                if (c && k(u, s)) return Ji(n, u, s);
              }
              return !1;
            }),
            (t.isSelectingRangeStart = function () {
              if (!t.isInSelectingRange()) return !1;
              var e = t.props,
                n = e.day,
                r = e.startDate,
                i = e.selectsStart,
                a = e.swapRange,
                o = e.selectsRange,
                s = t.props.selectingDate ?? t.props.preSelection;
              return i
                ? J(n, s)
                : o && a && r && s
                  ? J(n, k(s, r) ? s : r)
                  : J(n, r);
            }),
            (t.isSelectingRangeEnd = function () {
              if (!t.isInSelectingRange()) return !1;
              var e = t.props,
                n = e.day,
                r = e.endDate,
                i = e.selectsEnd,
                a = e.selectsRange,
                o = e.swapRange,
                s = e.startDate,
                c = t.props.selectingDate ?? t.props.preSelection;
              return i
                ? J(n, c)
                : a && o && s && c
                  ? J(n, k(c, s) ? s : c)
                  : a
                    ? J(n, c)
                    : J(n, r);
            }),
            (t.isRangeStart = function () {
              var e = t.props,
                n = e.day,
                r = e.startDate,
                i = e.endDate;
              return !r || !i ? !1 : J(r, n);
            }),
            (t.isRangeEnd = function () {
              var e = t.props,
                n = e.day,
                r = e.startDate,
                i = e.endDate;
              return !r || !i ? !1 : J(i, n);
            }),
            (t.isWeekend = function () {
              var e = Dt(t.props.day);
              return e === 0 || e === 6;
            }),
            (t.isAfterMonth = function () {
              return (
                t.props.month !== void 0 &&
                (t.props.month + 1) % 12 === M(t.props.day)
              );
            }),
            (t.isBeforeMonth = function () {
              return (
                t.props.month !== void 0 &&
                (M(t.props.day) + 1) % 12 === t.props.month
              );
            }),
            (t.isCurrentDay = function () {
              return t.isSameDay(U());
            }),
            (t.isSelected = function () {
              return t.props.selectsMultiple
                ? t.props.selectedDates?.some(function (e) {
                    return t.isSameDayOrWeek(e);
                  })
                : t.isSameDayOrWeek(t.props.selected);
            }),
            (t.getClassNames = function (e) {
              var n = t.props.dayClassName ? t.props.dayClassName(e) : void 0;
              return l(
                `react-datepicker__day`,
                n,
                `react-datepicker__day--` + Fi(t.props.day),
                {
                  'react-datepicker__day--disabled': t.isDisabled(),
                  'react-datepicker__day--excluded': t.isExcluded(),
                  'react-datepicker__day--selected': t.isSelected(),
                  'react-datepicker__day--keyboard-selected':
                    t.isKeyboardSelected(),
                  'react-datepicker__day--range-start': t.isRangeStart(),
                  'react-datepicker__day--range-end': t.isRangeEnd(),
                  'react-datepicker__day--in-range': t.isInRange(),
                  'react-datepicker__day--in-selecting-range':
                    t.isInSelectingRange(),
                  'react-datepicker__day--selecting-range-start':
                    t.isSelectingRangeStart(),
                  'react-datepicker__day--selecting-range-end':
                    t.isSelectingRangeEnd(),
                  'react-datepicker__day--today': t.isCurrentDay(),
                  'react-datepicker__day--weekend': t.isWeekend(),
                  'react-datepicker__day--outside-month':
                    t.isAfterMonth() || t.isBeforeMonth(),
                },
                t.getHighLightedClass(),
                t.getHolidaysClass(),
              );
            }),
            (t.getAriaLabel = function () {
              var e = t.props,
                n = e.day,
                r = e.ariaLabelPrefixWhenEnabled,
                i = r === void 0 ? `Choose` : r,
                a = e.ariaLabelPrefixWhenDisabled,
                o = a === void 0 ? `Not available` : a;
              return `${t.isDisabled() || t.isExcluded() ? o : i} ${G(n, `PPPP`, t.props.locale)}`;
            }),
            (t.getTitle = function () {
              var e = t.props,
                n = e.day,
                r = e.holidays,
                i = r === void 0 ? new Map() : r,
                a = e.excludeDates,
                o = G(n, `MM.dd.yyyy`),
                s = [];
              return (
                i.has(o) && s.push.apply(s, i.get(o).holidayNames),
                t.isExcluded() &&
                  s.push(
                    a
                      ?.filter(function (e) {
                        return e instanceof Date ? J(e, n) : J(e?.date, n);
                      })
                      .map(function (e) {
                        if (!(e instanceof Date)) return e?.message;
                      }),
                  ),
                s.join(`, `)
              );
            }),
            (t.getTabIndex = function () {
              var e = t.props.selected,
                n = t.props.preSelection;
              return (!t.props.showWeekPicker ||
                (!t.props.showWeekNumber && t.isStartOfWeek())) &&
                (t.isKeyboardSelected() || (t.isSameDay(e) && J(n, e)))
                ? 0
                : -1;
            }),
            (t.handleFocusDay = function () {
              var e;
              t.shouldFocusDay() &&
                ((e = t.dayEl.current) == null ||
                  e.focus({ preventScroll: !0 }));
            }),
            (t.renderDayContents = function () {
              return (t.props.monthShowsDuplicateDaysEnd && t.isAfterMonth()) ||
                (t.props.monthShowsDuplicateDaysStart && t.isBeforeMonth())
                ? null
                : t.props.renderDayContents
                  ? t.props.renderDayContents(Re(t.props.day), t.props.day)
                  : Re(t.props.day);
            }),
            (t.render = function () {
              return X.createElement(
                `div`,
                {
                  ref: t.dayEl,
                  className: t.getClassNames(t.props.day),
                  onKeyDown: t.handleOnKeyDown,
                  onClick: t.handleClick,
                  onMouseEnter: t.props.usePointerEvent
                    ? void 0
                    : t.handleMouseEnter,
                  onPointerEnter: t.props.usePointerEvent
                    ? t.handleMouseEnter
                    : void 0,
                  tabIndex: t.getTabIndex(),
                  'aria-label': t.getAriaLabel(),
                  role: `gridcell`,
                  title: t.getTitle(),
                  'aria-disabled': t.isDisabled(),
                  'aria-current': t.isCurrentDay() ? `date` : void 0,
                  'aria-selected': t.isSelected() || t.isInRange(),
                },
                t.renderDayContents(),
                t.getTitle() !== `` &&
                  X.createElement(
                    `span`,
                    { className: `overlay` },
                    t.getTitle(),
                  ),
              );
            }),
            t
          );
        }
        return (
          (t.prototype.componentDidMount = function () {
            this.handleFocusDay();
          }),
          (t.prototype.componentDidUpdate = function () {
            this.handleFocusDay();
          }),
          (t.prototype.shouldFocusDay = function () {
            var e = !1;
            return (
              this.getTabIndex() === 0 &&
                this.isSameDay(this.props.preSelection) &&
                ((document.activeElement &&
                  document.activeElement !== document.body) ||
                  (e = !0),
                this.props.inline &&
                  !this.props.shouldFocusDayInline &&
                  (e = !1),
                this.isDayActiveElement() && (e = !0),
                this.isDuplicateDay() && (e = !1)),
              e
            );
          }),
          (t.prototype.isDayActiveElement = function () {
            return (
              this.props.containerRef?.current?.contains(
                document.activeElement,
              ) &&
              document.activeElement?.classList.contains(
                `react-datepicker__day`,
              )
            );
          }),
          (t.prototype.isDuplicateDay = function () {
            return (
              (this.props.monthShowsDuplicateDaysEnd && this.isAfterMonth()) ||
              (this.props.monthShowsDuplicateDaysStart && this.isBeforeMonth())
            );
          }),
          t
        );
      })(X.Component)),
      ($a = (function (e) {
        V(t, e);
        function t() {
          var t = (e !== null && e.apply(this, arguments)) || this;
          return (
            (t.weekNumberEl = (0, X.createRef)()),
            (t.handleClick = function (e) {
              t.props.onClick && t.props.onClick(e);
            }),
            (t.handleOnKeyDown = function (e) {
              var n, r;
              (e.key === Q.Space && (e.preventDefault(), (e.key = Q.Enter)),
                (r = (n = t.props).handleOnKeyDown) == null || r.call(n, e));
            }),
            (t.isKeyboardSelected = function () {
              return (
                !t.props.disabledKeyboardNavigation &&
                !J(t.props.date, t.props.selected) &&
                J(t.props.date, t.props.preSelection)
              );
            }),
            (t.getTabIndex = function () {
              return t.props.showWeekPicker &&
                t.props.showWeekNumber &&
                (t.isKeyboardSelected() ||
                  (J(t.props.date, t.props.selected) &&
                    J(t.props.preSelection, t.props.selected)))
                ? 0
                : -1;
            }),
            (t.handleFocusWeekNumber = function (e) {
              var n = !1;
              (t.getTabIndex() === 0 &&
                !e?.isInputFocused &&
                J(t.props.date, t.props.preSelection) &&
                ((document.activeElement &&
                  document.activeElement !== document.body) ||
                  (n = !0),
                t.props.inline && !t.props.shouldFocusDayInline && (n = !1),
                t.props.containerRef &&
                  t.props.containerRef.current &&
                  t.props.containerRef.current.contains(
                    document.activeElement,
                  ) &&
                  document.activeElement &&
                  document.activeElement.classList.contains(
                    `react-datepicker__week-number`,
                  ) &&
                  (n = !0)),
                n &&
                  t.weekNumberEl.current &&
                  t.weekNumberEl.current.focus({ preventScroll: !0 }));
            }),
            t
          );
        }
        return (
          Object.defineProperty(t, 'defaultProps', {
            get: function () {
              return { ariaLabelPrefix: `week ` };
            },
            enumerable: !1,
            configurable: !0,
          }),
          (t.prototype.componentDidMount = function () {
            this.handleFocusWeekNumber();
          }),
          (t.prototype.componentDidUpdate = function (e) {
            this.handleFocusWeekNumber(e);
          }),
          (t.prototype.render = function () {
            var e = this.props,
              n = e.weekNumber,
              r = e.isWeekDisabled,
              i = e.ariaLabelPrefix,
              a = i === void 0 ? t.defaultProps.ariaLabelPrefix : i,
              o = e.onClick,
              s = {
                'react-datepicker__week-number': !0,
                'react-datepicker__week-number--clickable': !!o && !r,
                'react-datepicker__week-number--selected':
                  !!o && J(this.props.date, this.props.selected),
              };
            return X.createElement(
              `div`,
              {
                ref: this.weekNumberEl,
                className: l(s),
                'aria-label': `${a} ${this.props.weekNumber}`,
                onClick: this.handleClick,
                onKeyDown: this.handleOnKeyDown,
                tabIndex: this.getTabIndex(),
                role: `gridcell`,
              },
              n,
            );
          }),
          t
        );
      })(X.Component)),
      (eo = (function (e) {
        V(t, e);
        function t() {
          var n = (e !== null && e.apply(this, arguments)) || this;
          return (
            (n.isDisabled = function (e) {
              return Y(e, {
                minDate: n.props.minDate,
                maxDate: n.props.maxDate,
                excludeDates: n.props.excludeDates,
                excludeDateIntervals: n.props.excludeDateIntervals,
                includeDateIntervals: n.props.includeDateIntervals,
                includeDates: n.props.includeDates,
                filterDate: n.props.filterDate,
              });
            }),
            (n.handleDayClick = function (e, t) {
              n.props.onDayClick && n.props.onDayClick(e, t);
            }),
            (n.handleDayMouseEnter = function (e) {
              n.props.onDayMouseEnter && n.props.onDayMouseEnter(e);
            }),
            (n.handleWeekClick = function (e, r, i) {
              for (var a, o, s = new Date(e), c = 0; c < 7; c++) {
                var l = new Date(e);
                if ((l.setDate(l.getDate() + c), !n.isDisabled(l))) {
                  s = l;
                  break;
                }
              }
              (typeof n.props.onWeekSelect == `function` &&
                n.props.onWeekSelect(s, r, i),
                n.props.showWeekPicker && n.handleDayClick(s, i),
                (n.props.shouldCloseOnSelect ??
                  t.defaultProps.shouldCloseOnSelect) &&
                  ((o = (a = n.props).setOpen) == null || o.call(a, !1)));
            }),
            (n.formatWeekNumber = function (e) {
              return n.props.formatWeekNumber
                ? n.props.formatWeekNumber(e)
                : Pi(e);
            }),
            (n.isWeekDisabled = function () {
              for (
                var e = n.startOfWeek(), t = Ge(e, 6), r = new Date(e);
                r <= t;
              ) {
                if (!n.isDisabled(r)) return !1;
                r = Ge(r, 1);
              }
              return !0;
            }),
            (n.renderDays = function () {
              var e = n.startOfWeek(),
                r = [],
                i = n.formatWeekNumber(e);
              if (n.props.showWeekNumber) {
                var a =
                  n.props.onWeekSelect || n.props.showWeekPicker
                    ? n.handleWeekClick.bind(n, e, i)
                    : void 0;
                r.push(
                  X.createElement(
                    $a,
                    Z({ key: `W` }, t.defaultProps, n.props, {
                      weekNumber: i,
                      isWeekDisabled: n.isWeekDisabled(),
                      date: e,
                      onClick: a,
                    }),
                  ),
                );
              }
              return r.concat(
                [0, 1, 2, 3, 4, 5, 6].map(function (r) {
                  var i = Ge(e, r);
                  return X.createElement(
                    Qa,
                    Z({}, t.defaultProps, n.props, {
                      ariaLabelPrefixWhenEnabled:
                        n.props.chooseDayAriaLabelPrefix,
                      ariaLabelPrefixWhenDisabled:
                        n.props.disabledDayAriaLabelPrefix,
                      key: i.valueOf(),
                      day: i,
                      onClick: n.handleDayClick.bind(n, i),
                      onMouseEnter: n.handleDayMouseEnter.bind(n, i),
                    }),
                  );
                }),
              );
            }),
            (n.startOfWeek = function () {
              return Li(n.props.day, n.props.locale, n.props.calendarStartDay);
            }),
            (n.isKeyboardSelected = function () {
              return (
                !n.props.disabledKeyboardNavigation &&
                !J(n.startOfWeek(), n.props.selected) &&
                J(n.startOfWeek(), n.props.preSelection)
              );
            }),
            n
          );
        }
        return (
          Object.defineProperty(t, 'defaultProps', {
            get: function () {
              return { shouldCloseOnSelect: !0 };
            },
            enumerable: !1,
            configurable: !0,
          }),
          (t.prototype.render = function () {
            var e = {
                'react-datepicker__week': !0,
                'react-datepicker__week--selected': J(
                  this.startOfWeek(),
                  this.props.selected,
                ),
                'react-datepicker__week--keyboard-selected':
                  this.isKeyboardSelected(),
              },
              t = this.props.weekClassName
                ? this.props.weekClassName(this.startOfWeek())
                : void 0;
            return X.createElement(
              `div`,
              { className: l(e, t), role: `row` },
              this.renderDays(),
            );
          }),
          t
        );
      })(X.Component)),
      (no = 6),
      (ro = {
        TWO_COLUMNS: `two_columns`,
        THREE_COLUMNS: `three_columns`,
        FOUR_COLUMNS: `four_columns`,
      }),
      (io =
        ((to = {}),
        (to[ro.TWO_COLUMNS] = {
          grid: [
            [0, 1],
            [2, 3],
            [4, 5],
            [6, 7],
            [8, 9],
            [10, 11],
          ],
          verticalNavigationOffset: 2,
        }),
        (to[ro.THREE_COLUMNS] = {
          grid: [
            [0, 1, 2],
            [3, 4, 5],
            [6, 7, 8],
            [9, 10, 11],
          ],
          verticalNavigationOffset: 3,
        }),
        (to[ro.FOUR_COLUMNS] = {
          grid: [
            [0, 1, 2, 3],
            [4, 5, 6, 7],
            [8, 9, 10, 11],
          ],
          verticalNavigationOffset: 4,
        }),
        to)),
      (ao = 1),
      (oo = (function (e) {
        V(t, e);
        function t() {
          var t = (e !== null && e.apply(this, arguments)) || this;
          return (
            (t.MONTH_REFS = H([], Array(12), !0).map(function () {
              return (0, X.createRef)();
            })),
            (t.QUARTER_REFS = H([], [, , , ,], !0).map(function () {
              return (0, X.createRef)();
            })),
            (t.isDisabled = function (e) {
              return Y(e, {
                minDate: t.props.minDate,
                maxDate: t.props.maxDate,
                excludeDates: t.props.excludeDates,
                excludeDateIntervals: t.props.excludeDateIntervals,
                includeDateIntervals: t.props.includeDateIntervals,
                includeDates: t.props.includeDates,
                filterDate: t.props.filterDate,
                disabled: t.props.disabled,
              });
            }),
            (t.isExcluded = function (e) {
              return ra(e, {
                excludeDates: t.props.excludeDates,
                excludeDateIntervals: t.props.excludeDateIntervals,
              });
            }),
            (t.handleDayClick = function (e, n) {
              var r, i;
              (i = (r = t.props).onDayClick) == null ||
                i.call(r, e, n, t.props.orderInDisplay);
            }),
            (t.handleDayMouseEnter = function (e) {
              var n, r;
              (r = (n = t.props).onDayMouseEnter) == null || r.call(n, e);
            }),
            (t.handleMouseLeave = function () {
              var e, n;
              (n = (e = t.props).onMouseLeave) == null || n.call(e);
            }),
            (t.isRangeStartMonth = function (e) {
              var n = t.props,
                r = n.day,
                i = n.startDate,
                a = n.endDate;
              return !i || !a ? !1 : q(P(r, e), i);
            }),
            (t.isRangeStartQuarter = function (e) {
              var n = t.props,
                r = n.day,
                i = n.startDate,
                a = n.endDate;
              return !i || !a ? !1 : Ki(Ft(r, e), i);
            }),
            (t.isRangeEndMonth = function (e) {
              var n = t.props,
                r = n.day,
                i = n.startDate,
                a = n.endDate;
              return !i || !a ? !1 : q(P(r, e), a);
            }),
            (t.isRangeEndQuarter = function (e) {
              var n = t.props,
                r = n.day,
                i = n.startDate,
                a = n.endDate;
              return !i || !a ? !1 : Ki(Ft(r, e), a);
            }),
            (t.isInSelectingRangeMonth = function (e) {
              var n = t.props,
                r = n.day,
                i = n.selectsStart,
                a = n.selectsEnd,
                o = n.selectsRange,
                s = n.startDate,
                c = n.endDate,
                l = t.props.selectingDate ?? t.props.preSelection;
              return !(i || a || o) || !l
                ? !1
                : i && c
                  ? aa(l, c, e, r)
                  : (a && s) || (o && s && !c)
                    ? aa(s, l, e, r)
                    : !1;
            }),
            (t.isSelectingMonthRangeStart = function (e) {
              if (!t.isInSelectingRangeMonth(e)) return !1;
              var n = t.props,
                r = n.day,
                i = n.startDate,
                a = n.selectsStart,
                o = P(r, e),
                s = t.props.selectingDate ?? t.props.preSelection;
              return a ? q(o, s) : q(o, i);
            }),
            (t.isSelectingMonthRangeEnd = function (e) {
              if (!t.isInSelectingRangeMonth(e)) return !1;
              var n = t.props,
                r = n.day,
                i = n.endDate,
                a = n.selectsEnd,
                o = n.selectsRange,
                s = P(r, e),
                c = t.props.selectingDate ?? t.props.preSelection;
              return a || o ? q(s, c) : q(s, i);
            }),
            (t.isInSelectingRangeQuarter = function (e) {
              var n = t.props,
                r = n.day,
                i = n.selectsStart,
                a = n.selectsEnd,
                o = n.selectsRange,
                s = n.startDate,
                c = n.endDate,
                l = t.props.selectingDate ?? t.props.preSelection;
              return !(i || a || o) || !l
                ? !1
                : i && c
                  ? ua(l, c, e, r)
                  : (a && s) || (o && s && !c)
                    ? ua(s, l, e, r)
                    : !1;
            }),
            (t.isWeekInMonth = function (e) {
              var n = t.props.day,
                r = Ge(e, 6);
              return q(e, n) || q(r, n);
            }),
            (t.isCurrentMonth = function (e, t) {
              return D(e) === D(U()) && t === M(U());
            }),
            (t.isCurrentQuarter = function (e, t) {
              return D(e) === D(U()) && t === ot(U());
            }),
            (t.isSelectedMonth = function (e, t, n) {
              return M(n) === t && D(e) === D(n);
            }),
            (t.isSelectMonthInList = function (e, n, r) {
              return r.some(function (r) {
                return t.isSelectedMonth(e, n, r);
              });
            }),
            (t.isSelectedQuarter = function (e, t, n) {
              return ot(n) === t && D(e) === D(n);
            }),
            (t.isSelectQuarterInList = function (e, n, r) {
              return r.some(function (r) {
                return t.isSelectedQuarter(e, n, r);
              });
            }),
            (t.isMonthSelected = function () {
              var e = t.props,
                n = e.day,
                r = e.selected,
                i = e.selectedDates,
                a = e.selectsMultiple,
                o = M(n);
              return a
                ? i?.some(function (e) {
                    return t.isSelectedMonth(n, o, e);
                  })
                : !!r && t.isSelectedMonth(n, o, r);
            }),
            (t.isQuarterSelected = function () {
              var e = t.props,
                n = e.day,
                r = e.selected,
                i = e.selectedDates,
                a = e.selectsMultiple,
                o = ot(n);
              return a
                ? i?.some(function (e) {
                    return t.isSelectedQuarter(n, o, e);
                  })
                : !!r && t.isSelectedQuarter(n, o, r);
            }),
            (t.renderWeeks = function () {
              if (!W(t.props.day)) return [];
              for (
                var e = [],
                  n = t.props.fixedHeight,
                  r = 0,
                  i = !1,
                  a = Li(
                    Ri(t.props.day),
                    t.props.locale,
                    t.props.calendarStartDay,
                  ),
                  o = function (e) {
                    return t.props.showWeekPicker
                      ? Li(e, t.props.locale, t.props.calendarStartDay)
                      : t.props.preSelection;
                  },
                  s = t.props.selected
                    ? (function (e) {
                        return t.props.showWeekPicker
                          ? Li(e, t.props.locale, t.props.calendarStartDay)
                          : t.props.selected;
                      })(t.props.selected)
                    : void 0,
                  c = t.props.preSelection ? o(t.props.preSelection) : void 0;
                e.push(
                  X.createElement(
                    eo,
                    Z({}, t.props, {
                      ariaLabelPrefix: t.props.weekAriaLabelPrefix,
                      key: r,
                      day: a,
                      month: M(t.props.day),
                      onDayClick: t.handleDayClick,
                      onDayMouseEnter: t.handleDayMouseEnter,
                      selected: s,
                      preSelection: c,
                      showWeekNumber: t.props.showWeekNumbers,
                    }),
                  ),
                ),
                  !i;
              ) {
                (r++, (a = wt(a, 1)));
                var l = n && r >= no,
                  u = !n && !t.isWeekInMonth(a);
                if (l || u) {
                  if (t.props.peekNextMonth) i = !0;
                  else break;
                }
              }
              return e;
            }),
            (t.onMonthClick = function (e, n) {
              var r = t.isMonthDisabledForLabelDate(n),
                i = r.isDisabled,
                a = r.labelDate;
              i || t.handleDayClick(Ri(a), e);
            }),
            (t.onMonthMouseEnter = function (e) {
              var n = t.isMonthDisabledForLabelDate(e),
                r = n.isDisabled,
                i = n.labelDate;
              r || t.handleDayMouseEnter(Ri(i));
            }),
            (t.handleMonthNavigation = function (e, n) {
              var r, i, a;
              ((i = (r = t.props).setPreSelection) == null || i.call(r, n),
                (a = t.MONTH_REFS[e]?.current) == null || a.focus());
            }),
            (t.handleKeyboardNavigation = function (e, n, r) {
              var i = t.props,
                a = i.selected,
                o = i.preSelection,
                s = i.setPreSelection,
                c = i.minDate,
                l = i.maxDate,
                u = i.showFourColumnMonthYearPicker,
                d = i.showTwoColumnMonthYearPicker;
              if (o) {
                var f = La(u, d),
                  p = t.getVerticalOffset(f),
                  m = io[f]?.grid,
                  h = function (e, t, n) {
                    var r = t,
                      i = n;
                    switch (e) {
                      case Q.ArrowRight:
                        ((r = ut(t, ao)), (i = n === 11 ? 0 : n + ao));
                        break;
                      case Q.ArrowLeft:
                        ((r = Ye(t, ao)), (i = n === 0 ? 11 : n - ao));
                        break;
                      case Q.ArrowUp:
                        ((r = Ye(t, p)),
                          (i = m?.[0]?.includes(n) ? n + 12 - p : n - p));
                        break;
                      case Q.ArrowDown:
                        ((r = ut(t, p)),
                          (i = m?.[m.length - 1]?.includes(n)
                            ? n - 12 + p
                            : n + p));
                    }
                    return { newCalculatedDate: r, newCalculatedMonth: i };
                  },
                  g = function (e, n, r) {
                    for (
                      var i = 40,
                        a = e,
                        o = !1,
                        s = 0,
                        u = h(a, n, r),
                        d = u.newCalculatedDate,
                        f = u.newCalculatedMonth;
                      !o;
                    ) {
                      if (s >= i) {
                        ((d = n), (f = r));
                        break;
                      }
                      if (c && d < c) {
                        a = Q.ArrowRight;
                        var p = h(a, d, f);
                        ((d = p.newCalculatedDate), (f = p.newCalculatedMonth));
                      }
                      if (l && d > l) {
                        a = Q.ArrowLeft;
                        var p = h(a, d, f);
                        ((d = p.newCalculatedDate), (f = p.newCalculatedMonth));
                      }
                      if (oa(d, t.props)) {
                        var p = h(a, d, f);
                        ((d = p.newCalculatedDate), (f = p.newCalculatedMonth));
                      } else o = !0;
                      s++;
                    }
                    return { newCalculatedDate: d, newCalculatedMonth: f };
                  };
                if (n === Q.Enter)
                  t.isMonthDisabled(r) || (t.onMonthClick(e, r), s?.(a));
                else {
                  var _ = g(n, o, r),
                    v = _.newCalculatedDate,
                    y = _.newCalculatedMonth;
                  switch (n) {
                    case Q.ArrowRight:
                    case Q.ArrowLeft:
                    case Q.ArrowUp:
                    case Q.ArrowDown:
                      t.handleMonthNavigation(y, v);
                  }
                }
              }
            }),
            (t.getVerticalOffset = function (e) {
              return io[e]?.verticalNavigationOffset ?? 0;
            }),
            (t.onMonthKeyDown = function (e, n) {
              var r = t.props,
                i = r.disabledKeyboardNavigation,
                a = r.handleOnMonthKeyDown,
                o = e.key;
              (o !== Q.Tab && e.preventDefault(),
                i || t.handleKeyboardNavigation(e, o, n),
                a && a(e));
            }),
            (t.onQuarterClick = function (e, n) {
              var r = Ft(t.props.day, n);
              sa(r, t.props) || t.handleDayClick(Bi(r), e);
            }),
            (t.onQuarterMouseEnter = function (e) {
              var n = Ft(t.props.day, e);
              sa(n, t.props) || t.handleDayMouseEnter(Bi(n));
            }),
            (t.handleQuarterNavigation = function (e, n) {
              var r, i, a;
              t.isDisabled(n) ||
                t.isExcluded(n) ||
                ((i = (r = t.props).setPreSelection) == null || i.call(r, n),
                (a = t.QUARTER_REFS[e - 1]?.current) == null || a.focus());
            }),
            (t.onQuarterKeyDown = function (e, n) {
              var r,
                i,
                a = e.key;
              if (!t.props.disabledKeyboardNavigation)
                switch (a) {
                  case Q.Enter:
                    (t.onQuarterClick(e, n),
                      (i = (r = t.props).setPreSelection) == null ||
                        i.call(r, t.props.selected));
                    break;
                  case Q.ArrowRight:
                    if (!t.props.preSelection) break;
                    t.handleQuarterNavigation(
                      n === 4 ? 1 : n + 1,
                      Ne(t.props.preSelection, 1),
                    );
                    break;
                  case Q.ArrowLeft:
                    if (!t.props.preSelection) break;
                    t.handleQuarterNavigation(
                      n === 1 ? 4 : n - 1,
                      Mt(t.props.preSelection, 1),
                    );
                }
            }),
            (t.isMonthDisabledForLabelDate = function (e) {
              var n = t.props,
                r = n.day,
                i = n.disabled,
                a = n.minDate,
                o = n.maxDate,
                s = n.excludeDates,
                c = n.includeDates,
                l = P(r, e);
              return i
                ? { isDisabled: !0, labelDate: P(r, e) }
                : {
                    isDisabled: ((a || o || s || c) && ia(l, t.props)) ?? !1,
                    labelDate: l,
                  };
            }),
            (t.isMonthDisabled = function (e) {
              return t.isMonthDisabledForLabelDate(e).isDisabled;
            }),
            (t.getMonthClassNames = function (e) {
              var n = t.props,
                r = n.day,
                i = n.startDate,
                a = n.endDate,
                o = n.preSelection,
                s = n.monthClassName,
                c = s ? s(P(r, e)) : void 0,
                u = t.getSelection();
              return l(
                `react-datepicker__month-text`,
                `react-datepicker__month-${e}`,
                c,
                {
                  'react-datepicker__month-text--disabled':
                    t.isMonthDisabled(e),
                  'react-datepicker__month-text--selected': u
                    ? t.isSelectMonthInList(r, e, u)
                    : void 0,
                  'react-datepicker__month-text--keyboard-selected':
                    !t.props.disabledKeyboardNavigation &&
                    o &&
                    t.isSelectedMonth(r, e, o) &&
                    !t.isMonthSelected() &&
                    !t.isMonthDisabled(e),
                  'react-datepicker__month-text--in-selecting-range':
                    t.isInSelectingRangeMonth(e),
                  'react-datepicker__month-text--in-range':
                    i && a ? aa(i, a, e, r) : void 0,
                  'react-datepicker__month-text--range-start':
                    t.isRangeStartMonth(e),
                  'react-datepicker__month-text--range-end':
                    t.isRangeEndMonth(e),
                  'react-datepicker__month-text--selecting-range-start':
                    t.isSelectingMonthRangeStart(e),
                  'react-datepicker__month-text--selecting-range-end':
                    t.isSelectingMonthRangeEnd(e),
                  'react-datepicker__month-text--today': t.isCurrentMonth(r, e),
                },
              );
            }),
            (t.getTabIndex = function (e) {
              if (t.props.preSelection == null) return `-1`;
              var n = M(t.props.preSelection),
                r = t.isMonthDisabledForLabelDate(n).isDisabled;
              return e === n && !(r || t.props.disabledKeyboardNavigation)
                ? `0`
                : `-1`;
            }),
            (t.getQuarterTabIndex = function (e) {
              if (t.props.preSelection == null) return `-1`;
              var n = ot(t.props.preSelection),
                r = sa(t.props.day, t.props);
              return e === n && !(r || t.props.disabledKeyboardNavigation)
                ? `0`
                : `-1`;
            }),
            (t.getAriaLabel = function (e) {
              var n = t.props,
                r = n.chooseDayAriaLabelPrefix,
                i = r === void 0 ? `Choose` : r,
                a = n.disabledDayAriaLabelPrefix,
                o = a === void 0 ? `Not available` : a,
                s = n.day,
                c = n.locale,
                l = P(s, e);
              return `${t.isDisabled(l) || t.isExcluded(l) ? o : i} ${G(l, `MMMM yyyy`, c)}`;
            }),
            (t.getQuarterClassNames = function (e) {
              var n = t.props,
                r = n.day,
                i = n.startDate,
                a = n.endDate,
                o = n.minDate,
                s = n.maxDate,
                c = n.excludeDates,
                u = n.includeDates,
                d = n.filterDate,
                f = n.preSelection,
                p = n.disabledKeyboardNavigation,
                m = n.disabled,
                h = (o || s || c || u || d || m) && sa(Ft(r, e), t.props),
                g = t.getSelection();
              return l(
                `react-datepicker__quarter-text`,
                `react-datepicker__quarter-${e}`,
                {
                  'react-datepicker__quarter-text--disabled': h,
                  'react-datepicker__quarter-text--selected': g
                    ? t.isSelectQuarterInList(r, e, g)
                    : void 0,
                  'react-datepicker__quarter-text--keyboard-selected':
                    !p &&
                    f &&
                    t.isSelectedQuarter(r, e, f) &&
                    !t.isQuarterSelected() &&
                    !h,
                  'react-datepicker__quarter-text--in-selecting-range':
                    t.isInSelectingRangeQuarter(e),
                  'react-datepicker__quarter-text--in-range':
                    i && a ? ua(i, a, e, r) : void 0,
                  'react-datepicker__quarter-text--range-start':
                    t.isRangeStartQuarter(e),
                  'react-datepicker__quarter-text--range-end':
                    t.isRangeEndQuarter(e),
                  'react-datepicker__quarter-text--today': t.isCurrentQuarter(
                    r,
                    e,
                  ),
                },
              );
            }),
            (t.getMonthContent = function (e) {
              var n = t.props,
                r = n.showFullMonthYearPicker,
                i = n.renderMonthContent,
                a = n.locale,
                o = n.day,
                s = ta(e, a),
                c = ea(e, a);
              return i ? i(e, s, c, o) : r ? c : s;
            }),
            (t.getQuarterContent = function (e) {
              var n = t.props,
                r = n.renderQuarterContent,
                i = na(e, n.locale);
              return r?.(e, i) ?? i;
            }),
            (t.renderMonths = function () {
              var e = t.props,
                n = e.showTwoColumnMonthYearPicker,
                r = e.showFourColumnMonthYearPicker,
                i = e.day,
                a = e.selected;
              return io[La(r, n)]?.grid?.map(function (e, n) {
                return X.createElement(
                  `div`,
                  { className: `react-datepicker__month-wrapper`, key: n },
                  e.map(function (e, n) {
                    return X.createElement(
                      `div`,
                      {
                        ref: t.MONTH_REFS[e],
                        key: n,
                        onClick: function (n) {
                          t.onMonthClick(n, e);
                        },
                        onKeyDown: function (n) {
                          (Ia(n) && (n.preventDefault(), (n.key = Q.Enter)),
                            t.onMonthKeyDown(n, e));
                        },
                        onMouseEnter: t.props.usePointerEvent
                          ? void 0
                          : function () {
                              return t.onMonthMouseEnter(e);
                            },
                        onPointerEnter: t.props.usePointerEvent
                          ? function () {
                              return t.onMonthMouseEnter(e);
                            }
                          : void 0,
                        tabIndex: Number(t.getTabIndex(e)),
                        className: t.getMonthClassNames(e),
                        'aria-disabled': t.isMonthDisabled(e),
                        role: `option`,
                        'aria-label': t.getAriaLabel(e),
                        'aria-current': t.isCurrentMonth(i, e)
                          ? `date`
                          : void 0,
                        'aria-selected': a
                          ? t.isSelectedMonth(i, e, a)
                          : void 0,
                      },
                      t.getMonthContent(e),
                    );
                  }),
                );
              });
            }),
            (t.renderQuarters = function () {
              var e = t.props,
                n = e.day,
                r = e.selected;
              return X.createElement(
                `div`,
                { className: `react-datepicker__quarter-wrapper` },
                [1, 2, 3, 4].map(function (e, i) {
                  return X.createElement(
                    `div`,
                    {
                      key: i,
                      ref: t.QUARTER_REFS[i],
                      role: `option`,
                      onClick: function (n) {
                        t.onQuarterClick(n, e);
                      },
                      onKeyDown: function (n) {
                        t.onQuarterKeyDown(n, e);
                      },
                      onMouseEnter: t.props.usePointerEvent
                        ? void 0
                        : function () {
                            return t.onQuarterMouseEnter(e);
                          },
                      onPointerEnter: t.props.usePointerEvent
                        ? function () {
                            return t.onQuarterMouseEnter(e);
                          }
                        : void 0,
                      className: t.getQuarterClassNames(e),
                      'aria-selected': r
                        ? t.isSelectedQuarter(n, e, r)
                        : void 0,
                      tabIndex: Number(t.getQuarterTabIndex(e)),
                      'aria-current': t.isCurrentQuarter(n, e)
                        ? `date`
                        : void 0,
                    },
                    t.getQuarterContent(e),
                  );
                }),
              );
            }),
            (t.getClassNames = function () {
              var e = t.props,
                n = e.selectingDate,
                r = e.selectsStart,
                i = e.selectsEnd,
                a = e.showMonthYearPicker,
                o = e.showQuarterYearPicker,
                s = e.showWeekPicker;
              return l(
                `react-datepicker__month`,
                { 'react-datepicker__month--selecting-range': n && (r || i) },
                { 'react-datepicker__monthPicker': a },
                { 'react-datepicker__quarterPicker': o },
                { 'react-datepicker__weekPicker': s },
              );
            }),
            t
          );
        }
        return (
          (t.prototype.getSelection = function () {
            var e = this.props,
              t = e.selected,
              n = e.selectedDates;
            if (e.selectsMultiple) return n;
            if (t) return [t];
          }),
          (t.prototype.render = function () {
            var e = this.props,
              t = e.showMonthYearPicker,
              n = e.showQuarterYearPicker,
              r = e.day,
              i = e.ariaLabelPrefix,
              a = i === void 0 ? `Month ` : i,
              o = a ? a.trim() + ` ` : ``,
              s = W(r) ? `${o}${G(r, `MMMM, yyyy`, this.props.locale)}` : ``;
            return t || n
              ? X.createElement(
                  `div`,
                  {
                    className: this.getClassNames(),
                    onMouseLeave: this.props.usePointerEvent
                      ? void 0
                      : this.handleMouseLeave,
                    onPointerLeave: this.props.usePointerEvent
                      ? this.handleMouseLeave
                      : void 0,
                    'aria-label': s,
                    role: `listbox`,
                  },
                  t ? this.renderMonths() : this.renderQuarters(),
                )
              : X.createElement(
                  `div`,
                  { role: `table` },
                  this.props.dayNamesHeader &&
                    X.createElement(
                      `div`,
                      { role: `rowgroup` },
                      this.props.dayNamesHeader,
                    ),
                  this.props.monthHeader &&
                    X.createElement(
                      `div`,
                      { role: `rowgroup` },
                      this.props.monthHeader,
                    ),
                  X.createElement(
                    `div`,
                    {
                      className: this.getClassNames(),
                      onMouseLeave: this.props.usePointerEvent
                        ? void 0
                        : this.handleMouseLeave,
                      onPointerLeave: this.props.usePointerEvent
                        ? this.handleMouseLeave
                        : void 0,
                      'aria-label': s,
                      role: `rowgroup`,
                    },
                    this.renderWeeks(),
                  ),
                  this.props.monthFooter &&
                    X.createElement(
                      `div`,
                      { role: `rowgroup` },
                      this.props.monthFooter,
                    ),
                );
          }),
          t
        );
      })(X.Component)),
      (so = (function (e) {
        V(t, e);
        function t() {
          var t = (e !== null && e.apply(this, arguments)) || this;
          return (
            (t.monthOptionButtonsRef = {}),
            (t.isSelectedMonth = function (e) {
              return t.props.month === e;
            }),
            (t.handleOptionKeyDown = function (e, n) {
              var r;
              switch (n.key) {
                case `Enter`:
                  (n.preventDefault(), t.onChange(e));
                  break;
                case `Escape`:
                  (n.preventDefault(), t.props.onCancel());
                  break;
                case `ArrowUp`:
                case `ArrowDown`:
                  n.preventDefault();
                  var i =
                    (e +
                      (n.key === `ArrowUp` ? -1 : 1) +
                      t.props.monthNames.length) %
                    t.props.monthNames.length;
                  (r = t.monthOptionButtonsRef[i]) == null || r.focus();
              }
            }),
            (t.renderOptions = function () {
              return (
                (t.monthOptionButtonsRef = {}),
                t.props.monthNames.map(function (e, n) {
                  return X.createElement(
                    `div`,
                    {
                      ref: function (e) {
                        ((t.monthOptionButtonsRef[n] = e),
                          t.isSelectedMonth(n) && e?.focus());
                      },
                      role: `button`,
                      tabIndex: 0,
                      className: t.isSelectedMonth(n)
                        ? `react-datepicker__month-option react-datepicker__month-option--selected_month`
                        : `react-datepicker__month-option`,
                      key: e,
                      onClick: t.onChange.bind(t, n),
                      onKeyDown: t.handleOptionKeyDown.bind(t, n),
                      'aria-selected': t.isSelectedMonth(n) ? `true` : void 0,
                    },
                    t.isSelectedMonth(n)
                      ? X.createElement(
                          `span`,
                          {
                            className: `react-datepicker__month-option--selected`,
                          },
                          `✓`,
                        )
                      : ``,
                    e,
                  );
                })
              );
            }),
            (t.onChange = function (e) {
              return t.props.onChange(e);
            }),
            (t.handleClickOutside = function () {
              return t.props.onCancel();
            }),
            t
          );
        }
        return (
          (t.prototype.render = function () {
            return X.createElement(
              Ka,
              {
                className: `react-datepicker__month-dropdown`,
                onClickOutside: this.handleClickOutside,
              },
              this.renderOptions(),
            );
          }),
          t
        );
      })(X.Component)),
      (co = (function (e) {
        V(t, e);
        function t() {
          var t = (e !== null && e.apply(this, arguments)) || this;
          return (
            (t.state = { dropdownVisible: !1 }),
            (t.renderSelectOptions = function (e) {
              return e.map(function (e, t) {
                return X.createElement(`option`, { key: e, value: t }, e);
              });
            }),
            (t.renderSelectMode = function (e) {
              return X.createElement(
                `select`,
                {
                  value: t.props.month,
                  className: `react-datepicker__month-select`,
                  onChange: function (e) {
                    return t.onChange(parseInt(e.target.value));
                  },
                },
                t.renderSelectOptions(e),
              );
            }),
            (t.renderReadView = function (e, n) {
              return X.createElement(
                `button`,
                {
                  key: `read`,
                  type: `button`,
                  style: { visibility: e ? `visible` : `hidden` },
                  className: `react-datepicker__month-read-view`,
                  onClick: t.toggleDropdown,
                },
                X.createElement(`span`, {
                  className: `react-datepicker__month-read-view--down-arrow`,
                }),
                X.createElement(
                  `span`,
                  {
                    className: `react-datepicker__month-read-view--selected-month`,
                  },
                  n[t.props.month],
                ),
              );
            }),
            (t.renderDropdown = function (e) {
              return X.createElement(
                so,
                Z({ key: `dropdown` }, t.props, {
                  monthNames: e,
                  onChange: t.onChange,
                  onCancel: t.toggleDropdown,
                }),
              );
            }),
            (t.renderScrollMode = function (e) {
              var n = t.state.dropdownVisible,
                r = [t.renderReadView(!n, e)];
              return (n && r.unshift(t.renderDropdown(e)), r);
            }),
            (t.onChange = function (e) {
              (t.toggleDropdown(), e !== t.props.month && t.props.onChange(e));
            }),
            (t.toggleDropdown = function () {
              return t.setState({ dropdownVisible: !t.state.dropdownVisible });
            }),
            t
          );
        }
        return (
          (t.prototype.render = function () {
            var e = this,
              t = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(
                this.props.useShortMonthInDropdown
                  ? function (t) {
                      return ta(t, e.props.locale);
                    }
                  : function (t) {
                      return ea(t, e.props.locale);
                    },
              ),
              n;
            switch (this.props.dropdownMode) {
              case `scroll`:
                n = this.renderScrollMode(t);
                break;
              case `select`:
                n = this.renderSelectMode(t);
            }
            return X.createElement(
              `div`,
              {
                className: `react-datepicker__month-dropdown-container react-datepicker__month-dropdown-container--${this.props.dropdownMode}`,
              },
              n,
            );
          }),
          t
        );
      })(X.Component)),
      (lo = 5),
      (uo = (function (e) {
        V(t, e);
        function t(t) {
          var n = e.call(this, t) || this;
          return (
            (n.renderOptions = function () {
              return n.state.monthYearsList.map(function (e) {
                var t = Ct(e),
                  r = Gi(n.props.date, e) && q(n.props.date, e);
                return X.createElement(
                  `div`,
                  {
                    className: r
                      ? `react-datepicker__month-year-option--selected_month-year`
                      : `react-datepicker__month-year-option`,
                    key: t,
                    onClick: n.onChange.bind(n, t),
                    'aria-selected': r ? `true` : void 0,
                  },
                  r
                    ? X.createElement(
                        `span`,
                        {
                          className: `react-datepicker__month-year-option--selected`,
                        },
                        `✓`,
                      )
                    : ``,
                  G(e, n.props.dateFormat, n.props.locale),
                );
              });
            }),
            (n.onChange = function (e) {
              return n.props.onChange(e);
            }),
            (n.handleClickOutside = function () {
              n.props.onCancel();
            }),
            (n.state = {
              monthYearsList: Ra(
                n.props.minDate,
                n.props.maxDate,
                n.props.date,
              ),
            }),
            n
          );
        }
        return (
          (t.prototype.render = function () {
            var e = l({
              'react-datepicker__month-year-dropdown': !0,
              'react-datepicker__month-year-dropdown--scrollable':
                this.props.scrollableMonthYearDropdown,
            });
            return X.createElement(
              Ka,
              { className: e, onClickOutside: this.handleClickOutside },
              this.renderOptions(),
            );
          }),
          t
        );
      })(X.Component)),
      (fo = 5),
      (po = (function (e) {
        V(t, e);
        function t() {
          var t = (e !== null && e.apply(this, arguments)) || this;
          return (
            (t.state = { dropdownVisible: !1 }),
            (t.renderSelectOptions = function () {
              for (
                var e = t.props.minDate ?? _t(t.props.date, fo),
                  n = t.props.maxDate ?? O(t.props.date, fo),
                  r = Ri(e),
                  i = Ri(n),
                  a = [];
                !De(r, i);
              ) {
                var o = Ct(r);
                (a.push(
                  X.createElement(
                    `option`,
                    { key: o, value: o },
                    G(r, t.props.dateFormat, t.props.locale),
                  ),
                ),
                  (r = ut(r, 1)));
              }
              return a;
            }),
            (t.onSelectChange = function (e) {
              t.onChange(parseInt(e.target.value));
            }),
            (t.renderSelectMode = function () {
              return X.createElement(
                `select`,
                {
                  value: Ct(Ri(t.props.date)),
                  className: `react-datepicker__month-year-select`,
                  onChange: t.onSelectChange,
                },
                t.renderSelectOptions(),
              );
            }),
            (t.renderReadView = function (e) {
              var n = G(t.props.date, t.props.dateFormat, t.props.locale);
              return X.createElement(
                `div`,
                {
                  key: `read`,
                  style: { visibility: e ? `visible` : `hidden` },
                  className: `react-datepicker__month-year-read-view`,
                  onClick: t.toggleDropdown,
                },
                X.createElement(`span`, {
                  className: `react-datepicker__month-year-read-view--down-arrow`,
                }),
                X.createElement(
                  `span`,
                  {
                    className: `react-datepicker__month-year-read-view--selected-month-year`,
                  },
                  n,
                ),
              );
            }),
            (t.renderDropdown = function () {
              return X.createElement(
                uo,
                Z({ key: `dropdown` }, t.props, {
                  onChange: t.onChange,
                  onCancel: t.toggleDropdown,
                }),
              );
            }),
            (t.renderScrollMode = function () {
              var e = t.state.dropdownVisible,
                n = [t.renderReadView(!e)];
              return (e && n.unshift(t.renderDropdown()), n);
            }),
            (t.onChange = function (e) {
              t.toggleDropdown();
              var n = U(e);
              (Gi(t.props.date, n) && q(t.props.date, n)) ||
                t.props.onChange(n);
            }),
            (t.toggleDropdown = function () {
              return t.setState({ dropdownVisible: !t.state.dropdownVisible });
            }),
            t
          );
        }
        return (
          (t.prototype.render = function () {
            var e;
            switch (this.props.dropdownMode) {
              case `scroll`:
                e = this.renderScrollMode();
                break;
              case `select`:
                e = this.renderSelectMode();
            }
            return X.createElement(
              `div`,
              {
                className: `react-datepicker__month-year-dropdown-container react-datepicker__month-year-dropdown-container--${this.props.dropdownMode}`,
              },
              e,
            );
          }),
          t
        );
      })(X.Component)),
      (mo = (function (e) {
        V(t, e);
        function t() {
          var n = (e !== null && e.apply(this, arguments)) || this;
          return (
            (n.state = { height: null }),
            (n.scrollToTheSelectedTime = function () {
              requestAnimationFrame(function () {
                n.list &&
                  (n.list.scrollTop =
                    (n.centerLi &&
                      t.calcCenterPosition(
                        n.props.monthRef
                          ? n.props.monthRef.clientHeight -
                              (n.header?.clientHeight ?? 0)
                          : n.list.clientHeight,
                        n.centerLi,
                      )) ??
                    0);
              });
            }),
            (n.handleClick = function (e) {
              var t, r;
              ((n.props.minTime || n.props.maxTime) && ma(e, n.props)) ||
                ((n.props.excludeTimes ||
                  n.props.includeTimes ||
                  n.props.filterTime) &&
                  pa(e, n.props)) ||
                (r = (t = n.props).onChange) == null ||
                r.call(t, e);
            }),
            (n.isSelectedTime = function (e) {
              var t = Ai(n.props.selected);
              return t && Na(t, e);
            }),
            (n.isDisabledTime = function (e) {
              return (
                ((n.props.minTime || n.props.maxTime) && ma(e, n.props)) ||
                ((n.props.excludeTimes ||
                  n.props.includeTimes ||
                  n.props.filterTime) &&
                  pa(e, n.props))
              );
            }),
            (n.liClasses = function (e) {
              var r = [
                `react-datepicker__time-list-item`,
                n.props.timeClassName ? n.props.timeClassName(e) : void 0,
              ];
              return (
                n.isSelectedTime(e) &&
                  r.push(`react-datepicker__time-list-item--selected`),
                n.isDisabledTime(e) &&
                  r.push(`react-datepicker__time-list-item--disabled`),
                n.props.injectTimes &&
                  (N(e) * 3600 + p(e) * 60 + je(e)) %
                    ((n.props.intervals ?? t.defaultProps.intervals) * 60) !=
                    0 &&
                  r.push(`react-datepicker__time-list-item--injected`),
                r.join(` `)
              );
            }),
            (n.handleOnKeyDown = function (e, t) {
              var r, i;
              (e.key === Q.Space && (e.preventDefault(), (e.key = Q.Enter)),
                (e.key === Q.ArrowUp || e.key === Q.ArrowLeft) &&
                  e.target instanceof HTMLElement &&
                  e.target.previousSibling &&
                  (e.preventDefault(),
                  e.target.previousSibling instanceof HTMLElement &&
                    e.target.previousSibling.focus()),
                (e.key === Q.ArrowDown || e.key === Q.ArrowRight) &&
                  e.target instanceof HTMLElement &&
                  e.target.nextSibling &&
                  (e.preventDefault(),
                  e.target.nextSibling instanceof HTMLElement &&
                    e.target.nextSibling.focus()),
                e.key === Q.Enter && n.handleClick(t),
                (i = (r = n.props).handleOnKeyDown) == null || i.call(r, e));
            }),
            (n.renderTimes = function () {
              for (
                var e = [],
                  r = typeof n.props.format == `string` ? n.props.format : `p`,
                  i = n.props.intervals ?? t.defaultProps.intervals,
                  a = Ai(n.props.selected) || Ai(n.props.openToDate) || U(),
                  o = Ii(a),
                  s =
                    n.props.injectTimes &&
                    n.props.injectTimes.sort(function (e, t) {
                      return e.getTime() - t.getTime();
                    }),
                  c = (60 * ja(a)) / i,
                  l = 0;
                l < c;
                l++
              ) {
                var u = m(o, l * i);
                if ((e.push(u), s)) {
                  var d = Oa(o, u, l, i, s);
                  e = e.concat(d);
                }
              }
              var f = e.reduce(function (e, t) {
                return t.getTime() <= a.getTime() ? t : e;
              }, e[0]);
              return e.map(function (e) {
                return X.createElement(
                  `li`,
                  {
                    key: e.valueOf(),
                    onClick: n.handleClick.bind(n, e),
                    className: n.liClasses(e),
                    ref: function (t) {
                      e === f && (n.centerLi = t);
                    },
                    onKeyDown: function (t) {
                      n.handleOnKeyDown(t, e);
                    },
                    tabIndex: e === f ? 0 : -1,
                    role: `option`,
                    'aria-selected': n.isSelectedTime(e) ? `true` : void 0,
                    'aria-disabled': n.isDisabledTime(e) ? `true` : void 0,
                  },
                  G(e, r, n.props.locale),
                );
              });
            }),
            (n.renderTimeCaption = function () {
              return n.props.showTimeCaption === !1
                ? X.createElement(X.Fragment, null)
                : X.createElement(
                    `div`,
                    {
                      className: `react-datepicker__header react-datepicker__header--time ${n.props.showTimeSelectOnly ? `react-datepicker__header--time--only` : ``}`,
                      ref: function (e) {
                        n.header = e;
                      },
                    },
                    X.createElement(
                      `div`,
                      { className: `react-datepicker-time__header` },
                      n.props.timeCaption,
                    ),
                  );
            }),
            n
          );
        }
        return (
          Object.defineProperty(t, 'defaultProps', {
            get: function () {
              return {
                intervals: 30,
                todayButton: null,
                timeCaption: `Time`,
                showTimeCaption: !0,
              };
            },
            enumerable: !1,
            configurable: !0,
          }),
          (t.prototype.componentDidMount = function () {
            (this.scrollToTheSelectedTime(),
              this.observeDatePickerHeightChanges());
          }),
          (t.prototype.componentWillUnmount = function () {
            var e;
            (e = this.resizeObserver) == null || e.disconnect();
          }),
          (t.prototype.observeDatePickerHeightChanges = function () {
            var e = this,
              t = this.props.monthRef;
            (this.updateContainerHeight(),
              t &&
                ((this.resizeObserver = new ResizeObserver(function () {
                  e.updateContainerHeight();
                })),
                this.resizeObserver.observe(t)));
          }),
          (t.prototype.updateContainerHeight = function () {
            if (this.props.monthRef && this.header) {
              var e =
                this.props.monthRef.clientHeight - this.header.clientHeight;
              this.state.height !== e && this.setState({ height: e });
            }
          }),
          (t.prototype.render = function () {
            var e = this,
              n = this.state.height;
            return X.createElement(
              `div`,
              {
                className: `react-datepicker__time-container ${(this.props.todayButton ?? t.defaultProps.todayButton) ? `react-datepicker__time-container--with-today-button` : ``}`,
              },
              this.renderTimeCaption(),
              X.createElement(
                `div`,
                { className: `react-datepicker__time` },
                X.createElement(
                  `div`,
                  { className: `react-datepicker__time-box` },
                  X.createElement(
                    `ul`,
                    {
                      className: `react-datepicker__time-list`,
                      ref: function (t) {
                        e.list = t;
                      },
                      style: n ? { height: n } : {},
                      role: `listbox`,
                      'aria-label': this.props.timeCaption,
                    },
                    this.renderTimes(),
                  ),
                ),
              ),
            );
          }),
          (t.calcCenterPosition = function (e, t) {
            return t.offsetTop - (e / 2 - t.clientHeight / 2);
          }),
          t
        );
      })(X.Component)),
      (ho = 3),
      (go = (function (e) {
        V(t, e);
        function t(t) {
          var n = e.call(this, t) || this;
          return (
            (n.YEAR_REFS = H([], Array(n.props.yearItemNumber), !0).map(
              function () {
                return (0, X.createRef)();
              },
            )),
            (n.isDisabled = function (e) {
              return Y(e, {
                minDate: n.props.minDate,
                maxDate: n.props.maxDate,
                excludeDates: n.props.excludeDates,
                includeDates: n.props.includeDates,
                filterDate: n.props.filterDate,
              });
            }),
            (n.isExcluded = function (e) {
              return ra(e, { excludeDates: n.props.excludeDates });
            }),
            (n.selectingDate = function () {
              return n.props.selectingDate ?? n.props.preSelection;
            }),
            (n.updateFocusOnPaginate = function (e) {
              window.requestAnimationFrame(function () {
                var t;
                (t = n.YEAR_REFS[e]?.current) == null || t.focus();
              });
            }),
            (n.handleYearClick = function (e, t) {
              n.props.onDayClick && n.props.onDayClick(e, t);
            }),
            (n.handleYearNavigation = function (e, t) {
              var r,
                i,
                a,
                o = n.props,
                s = o.date,
                c = o.yearItemNumber;
              if (s !== void 0 && c !== void 0) {
                var l = Aa(s, c).startPeriod;
                n.isDisabled(t) ||
                  n.isExcluded(t) ||
                  ((i = (r = n.props).setPreSelection) == null || i.call(r, t),
                  e - l < 0
                    ? n.updateFocusOnPaginate(c - (l - e))
                    : e - l >= c
                      ? n.updateFocusOnPaginate(Math.abs(c - (e - l)))
                      : (a = n.YEAR_REFS[e - l]?.current) == null || a.focus());
              }
            }),
            (n.isSameDay = function (e, t) {
              return J(e, t);
            }),
            (n.isCurrentYear = function (e) {
              return e === D(U());
            }),
            (n.isRangeStart = function (e) {
              return (
                n.props.startDate &&
                n.props.endDate &&
                Gi(ft(U(), e), n.props.startDate)
              );
            }),
            (n.isRangeEnd = function (e) {
              return (
                n.props.startDate &&
                n.props.endDate &&
                Gi(ft(U(), e), n.props.endDate)
              );
            }),
            (n.isInRange = function (e) {
              return ca(e, n.props.startDate, n.props.endDate);
            }),
            (n.isInSelectingRange = function (e) {
              var t = n.props,
                r = t.selectsStart,
                i = t.selectsEnd,
                a = t.selectsRange,
                o = t.startDate,
                s = t.endDate;
              return !(r || i || a) || !n.selectingDate()
                ? !1
                : r && s
                  ? ca(e, n.selectingDate(), s)
                  : (i && o) || (a && o && !s)
                    ? ca(e, o, n.selectingDate())
                    : !1;
            }),
            (n.isSelectingRangeStart = function (e) {
              if (!n.isInSelectingRange(e)) return !1;
              var t = n.props,
                r = t.startDate,
                i = t.selectsStart,
                a = ft(U(), e);
              return i ? Gi(a, n.selectingDate() ?? null) : Gi(a, r ?? null);
            }),
            (n.isSelectingRangeEnd = function (e) {
              if (!n.isInSelectingRange(e)) return !1;
              var t = n.props,
                r = t.endDate,
                i = t.selectsEnd,
                a = t.selectsRange,
                o = ft(U(), e);
              return i || a
                ? Gi(o, n.selectingDate() ?? null)
                : Gi(o, r ?? null);
            }),
            (n.isKeyboardSelected = function (e) {
              if (
                !(
                  n.props.disabledKeyboardNavigation ||
                  n.props.date === void 0 ||
                  n.props.preSelection == null
                )
              ) {
                var t = n.props,
                  r = t.minDate,
                  i = t.maxDate,
                  a = t.excludeDates,
                  o = t.includeDates,
                  s = t.filterDate,
                  c = t.selected,
                  l = zi(ft(n.props.date, e)),
                  u = (r || i || a || o || s) && la(e, n.props),
                  d = !!c && J(l, zi(c)),
                  f = J(l, zi(n.props.preSelection));
                return !n.props.inline && !d && f && !u;
              }
            }),
            (n.isSelectedYear = function (e) {
              var t = n.props,
                r = t.selectsMultiple,
                i = t.selected,
                a = t.selectedDates;
              return r
                ? a?.some(function (t) {
                    return e === D(t);
                  })
                : !!i && e === D(i);
            }),
            (n.onYearClick = function (e, t) {
              var r = n.props.date;
              r !== void 0 && n.handleYearClick(zi(ft(r, t)), e);
            }),
            (n.onYearKeyDown = function (e, t) {
              var r,
                i,
                a = e.key,
                o = n.props,
                s = o.date,
                c = o.yearItemNumber,
                l = o.handleOnKeyDown;
              if (
                (a !== Q.Tab && e.preventDefault(),
                !n.props.disabledKeyboardNavigation)
              )
                switch (a) {
                  case Q.Enter:
                    if (n.props.selected == null) break;
                    (n.onYearClick(e, t),
                      (i = (r = n.props).setPreSelection) == null ||
                        i.call(r, n.props.selected));
                    break;
                  case Q.ArrowRight:
                    if (n.props.preSelection == null) break;
                    n.handleYearNavigation(t + 1, O(n.props.preSelection, 1));
                    break;
                  case Q.ArrowLeft:
                    if (n.props.preSelection == null) break;
                    n.handleYearNavigation(t - 1, _t(n.props.preSelection, 1));
                    break;
                  case Q.ArrowUp:
                    if (
                      s === void 0 ||
                      c === void 0 ||
                      n.props.preSelection == null
                    )
                      break;
                    var u = Aa(s, c).startPeriod,
                      d = ho,
                      f = t - d;
                    if (f < u) {
                      var p = c % d;
                      (t >= u && t < u + p ? (d = p) : (d += p), (f = t - d));
                    }
                    n.handleYearNavigation(f, _t(n.props.preSelection, d));
                    break;
                  case Q.ArrowDown:
                    if (
                      s === void 0 ||
                      c === void 0 ||
                      n.props.preSelection == null
                    )
                      break;
                    var m = Aa(s, c).endPeriod,
                      d = ho,
                      f = t + d;
                    if (f > m) {
                      var p = c % d;
                      (t <= m && t > m - p ? (d = p) : (d += p), (f = t + d));
                    }
                    n.handleYearNavigation(f, O(n.props.preSelection, d));
                }
              l && l(e);
            }),
            (n.getYearClassNames = function (e) {
              var t = n.props,
                r = t.date,
                i = t.disabled,
                a = t.minDate,
                o = t.maxDate,
                s = t.excludeDates,
                c = t.includeDates,
                u = t.filterDate,
                d = t.yearClassName;
              return l(
                `react-datepicker__year-text`,
                `react-datepicker__year-${e}`,
                r ? d?.(ft(r, e)) : void 0,
                {
                  'react-datepicker__year-text--selected': n.isSelectedYear(e),
                  'react-datepicker__year-text--disabled':
                    (a || o || s || c || u || i) && la(e, n.props),
                  'react-datepicker__year-text--keyboard-selected':
                    n.isKeyboardSelected(e),
                  'react-datepicker__year-text--range-start': n.isRangeStart(e),
                  'react-datepicker__year-text--range-end': n.isRangeEnd(e),
                  'react-datepicker__year-text--in-range': n.isInRange(e),
                  'react-datepicker__year-text--in-selecting-range':
                    n.isInSelectingRange(e),
                  'react-datepicker__year-text--selecting-range-start':
                    n.isSelectingRangeStart(e),
                  'react-datepicker__year-text--selecting-range-end':
                    n.isSelectingRangeEnd(e),
                  'react-datepicker__year-text--today': n.isCurrentYear(e),
                },
              );
            }),
            (n.getYearTabIndex = function (e) {
              if (
                n.props.disabledKeyboardNavigation ||
                n.props.preSelection == null
              )
                return `-1`;
              var t = D(n.props.preSelection),
                r = la(e, n.props);
              return e === t && !r ? `0` : `-1`;
            }),
            (n.getYearContent = function (e) {
              return n.props.renderYearContent
                ? n.props.renderYearContent(e)
                : e;
            }),
            n
          );
        }
        return (
          (t.prototype.render = function () {
            var e = this,
              t = [],
              n = this.props,
              r = n.date,
              i = n.yearItemNumber,
              a = n.onYearMouseEnter,
              o = n.onYearMouseLeave;
            if (r === void 0) return null;
            for (
              var s = Aa(r, i),
                c = s.startPeriod,
                l = s.endPeriod,
                u = function (n) {
                  t.push(
                    X.createElement(
                      `div`,
                      {
                        ref: d.YEAR_REFS[n - c],
                        onClick: function (t) {
                          e.onYearClick(t, n);
                        },
                        onKeyDown: function (t) {
                          (Ia(t) && (t.preventDefault(), (t.key = Q.Enter)),
                            e.onYearKeyDown(t, n));
                        },
                        tabIndex: Number(d.getYearTabIndex(n)),
                        className: d.getYearClassNames(n),
                        onMouseEnter: d.props.usePointerEvent
                          ? void 0
                          : function (e) {
                              return a(e, n);
                            },
                        onPointerEnter: d.props.usePointerEvent
                          ? function (e) {
                              return a(e, n);
                            }
                          : void 0,
                        onMouseLeave: d.props.usePointerEvent
                          ? void 0
                          : function (e) {
                              return o(e, n);
                            },
                        onPointerLeave: d.props.usePointerEvent
                          ? function (e) {
                              return o(e, n);
                            }
                          : void 0,
                        key: n,
                        'aria-current': d.isCurrentYear(n) ? `date` : void 0,
                      },
                      d.getYearContent(n),
                    ),
                  );
                },
                d = this,
                f = c;
              f <= l;
              f++
            )
              u(f);
            return X.createElement(
              `div`,
              { className: `react-datepicker__year` },
              X.createElement(
                `div`,
                {
                  className: `react-datepicker__year-wrapper`,
                  onMouseLeave: this.props.usePointerEvent
                    ? void 0
                    : this.props.clearSelectingDate,
                  onPointerLeave: this.props.usePointerEvent
                    ? this.props.clearSelectingDate
                    : void 0,
                },
                t,
              ),
            );
          }),
          t
        );
      })(X.Component)),
      (_o = (function (e) {
        V(t, e);
        function t(t) {
          var n = e.call(this, t) || this;
          ((n.yearOptionButtonsRef = {}),
            (n.handleOptionKeyDown = function (e, t) {
              var r;
              switch (t.key) {
                case `Enter`:
                  (t.preventDefault(), n.onChange(e));
                  break;
                case `Escape`:
                  (t.preventDefault(), n.props.onCancel());
                  break;
                case `ArrowUp`:
                case `ArrowDown`:
                  t.preventDefault();
                  var i = e + (t.key === `ArrowUp` ? 1 : -1);
                  n.yearOptionButtonsRef[i] &&
                    ((r = n.yearOptionButtonsRef[i]) == null || r.focus());
              }
            }),
            (n.renderOptions = function () {
              n.yearOptionButtonsRef = {};
              var e = n.props.year,
                t = n.state.yearsList.map(function (t) {
                  return X.createElement(
                    `div`,
                    {
                      ref: function (r) {
                        ((n.yearOptionButtonsRef[t] = r),
                          t === e && r?.focus());
                      },
                      role: `button`,
                      tabIndex: 0,
                      className:
                        e === t
                          ? `react-datepicker__year-option react-datepicker__year-option--selected_year`
                          : `react-datepicker__year-option`,
                      key: t,
                      onClick: n.onChange.bind(n, t),
                      onKeyDown: n.handleOptionKeyDown.bind(n, t),
                      'aria-selected': e === t ? `true` : void 0,
                    },
                    e === t
                      ? X.createElement(
                          `span`,
                          {
                            className: `react-datepicker__year-option--selected`,
                          },
                          `✓`,
                        )
                      : ``,
                    t,
                  );
                }),
                r = n.props.minDate ? D(n.props.minDate) : null,
                i = n.props.maxDate ? D(n.props.maxDate) : null;
              return (
                (i &&
                  n.state.yearsList.find(function (e) {
                    return e === i;
                  })) ||
                  t.unshift(
                    X.createElement(
                      `div`,
                      {
                        className: `react-datepicker__year-option`,
                        key: `upcoming`,
                        onClick: n.incrementYears,
                      },
                      X.createElement(`a`, {
                        className: `react-datepicker__navigation react-datepicker__navigation--years react-datepicker__navigation--years-upcoming`,
                      }),
                    ),
                  ),
                (r &&
                  n.state.yearsList.find(function (e) {
                    return e === r;
                  })) ||
                  t.push(
                    X.createElement(
                      `div`,
                      {
                        className: `react-datepicker__year-option`,
                        key: `previous`,
                        onClick: n.decrementYears,
                      },
                      X.createElement(`a`, {
                        className: `react-datepicker__navigation react-datepicker__navigation--years react-datepicker__navigation--years-previous`,
                      }),
                    ),
                  ),
                t
              );
            }),
            (n.onChange = function (e) {
              n.props.onChange(e);
            }),
            (n.handleClickOutside = function () {
              n.props.onCancel();
            }),
            (n.shiftYears = function (e) {
              var t = n.state.yearsList.map(function (t) {
                return t + e;
              });
              n.setState({ yearsList: t });
            }),
            (n.incrementYears = function () {
              return n.shiftYears(1);
            }),
            (n.decrementYears = function () {
              return n.shiftYears(-1);
            }));
          var r = t.yearDropdownItemNumber,
            i = t.scrollableYearDropdown,
            a = r || (i ? 10 : 5);
          return (
            (n.state = {
              yearsList: za(n.props.year, a, n.props.minDate, n.props.maxDate),
            }),
            (n.dropdownRef = (0, X.createRef)()),
            n
          );
        }
        return (
          (t.prototype.componentDidMount = function () {
            var e = this.dropdownRef.current;
            if (e) {
              var t = e.children ? Array.from(e.children) : null,
                n = t
                  ? t.find(function (e) {
                      return e.ariaSelected;
                    })
                  : null;
              e.scrollTop =
                n && n instanceof HTMLElement
                  ? n.offsetTop + (n.clientHeight - e.clientHeight) / 2
                  : (e.scrollHeight - e.clientHeight) / 2;
            }
          }),
          (t.prototype.render = function () {
            var e = l({
              'react-datepicker__year-dropdown': !0,
              'react-datepicker__year-dropdown--scrollable':
                this.props.scrollableYearDropdown,
            });
            return X.createElement(
              Ka,
              {
                className: e,
                containerRef: this.dropdownRef,
                onClickOutside: this.handleClickOutside,
              },
              this.renderOptions(),
            );
          }),
          t
        );
      })(X.Component)),
      (vo = (function (e) {
        V(t, e);
        function t() {
          var t = (e !== null && e.apply(this, arguments)) || this;
          return (
            (t.state = { dropdownVisible: !1 }),
            (t.renderSelectOptions = function () {
              for (
                var e = t.props.minDate ? D(t.props.minDate) : 1900,
                  n = t.props.maxDate ? D(t.props.maxDate) : 2100,
                  r = [],
                  i = e;
                i <= n;
                i++
              )
                r.push(X.createElement(`option`, { key: i, value: i }, i));
              return r;
            }),
            (t.onSelectChange = function (e) {
              t.onChange(parseInt(e.target.value));
            }),
            (t.renderSelectMode = function () {
              return X.createElement(
                `select`,
                {
                  value: t.props.year,
                  className: `react-datepicker__year-select`,
                  onChange: t.onSelectChange,
                },
                t.renderSelectOptions(),
              );
            }),
            (t.renderReadView = function (e) {
              return X.createElement(
                `button`,
                {
                  key: `read`,
                  type: `button`,
                  style: { visibility: e ? `visible` : `hidden` },
                  className: `react-datepicker__year-read-view`,
                  onClick: t.toggleDropdown,
                },
                X.createElement(`span`, {
                  className: `react-datepicker__year-read-view--down-arrow`,
                }),
                X.createElement(
                  `span`,
                  {
                    className: `react-datepicker__year-read-view--selected-year`,
                  },
                  t.props.year,
                ),
              );
            }),
            (t.renderDropdown = function () {
              return X.createElement(
                _o,
                Z({ key: `dropdown` }, t.props, {
                  onChange: t.onChange,
                  onCancel: t.toggleDropdown,
                }),
              );
            }),
            (t.renderScrollMode = function () {
              var e = t.state.dropdownVisible,
                n = [t.renderReadView(!e)];
              return (e && n.unshift(t.renderDropdown()), n);
            }),
            (t.onChange = function (e) {
              (t.toggleDropdown(), e !== t.props.year && t.props.onChange(e));
            }),
            (t.toggleDropdown = function (e) {
              t.setState(
                { dropdownVisible: !t.state.dropdownVisible },
                function () {
                  t.props.adjustDateOnChange &&
                    t.handleYearChange(t.props.date, e);
                },
              );
            }),
            (t.handleYearChange = function (e, n) {
              var r;
              ((r = t.onSelect) == null || r.call(t, e, n), t.setOpen());
            }),
            (t.onSelect = function (e, n) {
              var r, i;
              (i = (r = t.props).onSelect) == null || i.call(r, e, n);
            }),
            (t.setOpen = function () {
              var e, n;
              (n = (e = t.props).setOpen) == null || n.call(e, !0);
            }),
            t
          );
        }
        return (
          (t.prototype.render = function () {
            var e;
            switch (this.props.dropdownMode) {
              case `scroll`:
                e = this.renderScrollMode();
                break;
              case `select`:
                e = this.renderSelectMode();
            }
            return X.createElement(
              `div`,
              {
                className: `react-datepicker__year-dropdown-container react-datepicker__year-dropdown-container--${this.props.dropdownMode}`,
              },
              e,
            );
          }),
          t
        );
      })(X.Component)),
      (yo = [
        `react-datepicker__year-select`,
        `react-datepicker__month-select`,
        `react-datepicker__month-year-select`,
      ]),
      (bo = `react-datepicker-ignore-onclickoutside`),
      (xo = function (e) {
        var t = (e.className || ``).split(/\s+/);
        return yo.some(function (e) {
          return t.indexOf(e) >= 0;
        });
      }),
      (So = (function (e) {
        V(t, e);
        function t(n) {
          var r = e.call(this, n) || this;
          return (
            (r.monthContainer = void 0),
            (r.handleClickOutside = function (e) {
              r.props.onClickOutside(e);
            }),
            (r.setClickOutsideRef = function () {
              return r.containerRef.current;
            }),
            (r.handleDropdownFocus = function (e) {
              var t, n;
              xo(e.target) &&
                ((n = (t = r.props).onDropdownFocus) == null || n.call(t, e));
            }),
            (r.getDateInView = function () {
              var e = r.props,
                t = e.preSelection,
                n = e.selected,
                i = e.openToDate,
                a = Ca(r.props),
                o = wa(r.props),
                s = U();
              return i || n || t || (a && k(s, a) ? a : o && De(s, o) ? o : s);
            }),
            (r.increaseMonth = function () {
              r.setState(
                function (e) {
                  var t = e.date;
                  return { date: ut(t, 1) };
                },
                function () {
                  return r.handleMonthChange(r.state.date);
                },
              );
            }),
            (r.decreaseMonth = function () {
              r.setState(
                function (e) {
                  var t = e.date;
                  return { date: Ye(t, 1) };
                },
                function () {
                  return r.handleMonthChange(r.state.date);
                },
              );
            }),
            (r.handleDayClick = function (e, t, n) {
              (r.props.onSelect(e, t, n),
                r.props.setPreSelection && r.props.setPreSelection(e));
            }),
            (r.handleDayMouseEnter = function (e) {
              (r.setState({ selectingDate: e }),
                r.props.onDayMouseEnter && r.props.onDayMouseEnter(e));
            }),
            (r.handleMonthMouseLeave = function () {
              (r.setState({ selectingDate: void 0 }),
                r.props.onMonthMouseLeave && r.props.onMonthMouseLeave());
            }),
            (r.handleYearMouseEnter = function (e, t) {
              (r.setState({ selectingDate: ft(U(), t) }),
                r.props.onYearMouseEnter && r.props.onYearMouseEnter(e, t));
            }),
            (r.handleYearMouseLeave = function (e, t) {
              r.props.onYearMouseLeave && r.props.onYearMouseLeave(e, t);
            }),
            (r.handleYearChange = function (e) {
              var t, n, i, a;
              ((n = (t = r.props).onYearChange) == null || n.call(t, e),
                r.setState({ isRenderAriaLiveMessage: !0 }),
                r.props.adjustDateOnChange &&
                  (r.props.onSelect(e),
                  (a = (i = r.props).setOpen) == null || a.call(i, !0)),
                r.props.setPreSelection && r.props.setPreSelection(e));
            }),
            (r.getEnabledPreSelectionDateForMonth = function (e) {
              if (!Y(e, r.props)) return e;
              for (
                var t = Ri(e), n = Wi(e), i = Se(n, t), a = null, o = 0;
                o <= i;
                o++
              ) {
                var s = Ge(t, o);
                if (!Y(s, r.props)) {
                  a = s;
                  break;
                }
              }
              return a;
            }),
            (r.handleMonthChange = function (e) {
              var t,
                n,
                i = r.getEnabledPreSelectionDateForMonth(e) ?? e;
              (r.handleCustomMonthChange(i),
                r.props.adjustDateOnChange &&
                  (r.props.onSelect(i),
                  (n = (t = r.props).setOpen) == null || n.call(t, !0)),
                r.props.setPreSelection && r.props.setPreSelection(i));
            }),
            (r.handleCustomMonthChange = function (e) {
              var t, n;
              ((n = (t = r.props).onMonthChange) == null || n.call(t, e),
                r.setState({ isRenderAriaLiveMessage: !0 }));
            }),
            (r.handleMonthYearChange = function (e) {
              (r.handleYearChange(e), r.handleMonthChange(e));
            }),
            (r.changeYear = function (e) {
              r.setState(
                function (t) {
                  var n = t.date;
                  return { date: ft(n, Number(e)) };
                },
                function () {
                  return r.handleYearChange(r.state.date);
                },
              );
            }),
            (r.changeMonth = function (e) {
              r.setState(
                function (t) {
                  var n = t.date;
                  return { date: P(n, Number(e)) };
                },
                function () {
                  var e, t;
                  (r.handleMonthChange(r.state.date),
                    (t = (e = r.props).onMonthSelectedInChange) == null ||
                      t.call(e, 0));
                },
              );
            }),
            (r.changeMonthYear = function (e) {
              r.setState(
                function (t) {
                  var n = t.date;
                  return { date: ft(P(n, M(e)), D(e)) };
                },
                function () {
                  return r.handleMonthYearChange(r.state.date);
                },
              );
            }),
            (r.header = function (e, t) {
              if (
                (e === void 0 && (e = r.state.date),
                t === void 0 && (t = 0),
                !W(e))
              )
                return [];
              var n = r.props.disabled,
                i = Li(e, r.props.locale, r.props.calendarStartDay),
                a = [];
              return (
                r.props.showWeekNumbers &&
                  a.push(
                    X.createElement(
                      `div`,
                      {
                        key: `W`,
                        className: `react-datepicker__day-name ${n ? `react-datepicker__day-name--disabled` : ``}`,
                        role: `columnheader`,
                      },
                      X.createElement(
                        `span`,
                        { className: `react-datepicker__sr-only` },
                        `Week number`,
                      ),
                      X.createElement(
                        `span`,
                        { 'aria-hidden': `true` },
                        r.props.weekLabel || `#`,
                      ),
                    ),
                  ),
                a.concat(
                  [0, 1, 2, 3, 4, 5, 6].map(function (e) {
                    var a = Ge(i, e),
                      o = r.formatWeekday(a, r.props.locale),
                      s = G(a, `EEEE`, r.props.locale),
                      c = r.props.weekDayClassName
                        ? r.props.weekDayClassName(a)
                        : void 0;
                    if (r.props.renderCustomDayName) {
                      var u = r.props.renderCustomDayName({
                        day: a,
                        shortName: o,
                        fullName: s,
                        locale: r.props.locale,
                        customDayNameCount: t,
                      });
                      return X.createElement(
                        `div`,
                        {
                          key: e,
                          role: `columnheader`,
                          className: l(
                            `react-datepicker__day-name`,
                            c,
                            n ? `react-datepicker__day-name--disabled` : ``,
                          ),
                        },
                        u,
                      );
                    }
                    return X.createElement(
                      `div`,
                      {
                        key: e,
                        role: `columnheader`,
                        className: l(
                          `react-datepicker__day-name`,
                          c,
                          n ? `react-datepicker__day-name--disabled` : ``,
                        ),
                      },
                      X.createElement(
                        `span`,
                        { className: `react-datepicker__sr-only` },
                        s,
                      ),
                      X.createElement(`span`, { 'aria-hidden': `true` }, o),
                    );
                  }),
                )
              );
            }),
            (r.formatWeekday = function (e, t) {
              return r.props.formatWeekDay
                ? Zi(e, r.props.formatWeekDay, t)
                : r.props.useWeekdaysShort
                  ? $i(e, t)
                  : Qi(e, t);
            }),
            (r.decreaseYear = function () {
              r.setState(
                function (e) {
                  var n = e.date;
                  return {
                    date: _t(
                      n,
                      r.props.showYearPicker
                        ? (r.props.yearItemNumber ??
                            t.defaultProps.yearItemNumber)
                        : 1,
                    ),
                  };
                },
                function () {
                  return r.handleYearChange(r.state.date);
                },
              );
            }),
            (r.clearSelectingDate = function () {
              r.setState({ selectingDate: void 0 });
            }),
            (r.renderPreviousButton = function () {
              if (!r.props.renderCustomHeader) {
                var e = r.props.monthsShown ?? t.defaultProps.monthsShown,
                  n = r.props.showPreviousMonths ? e - 1 : 0,
                  i = r.props.monthSelectedIn ?? n,
                  a = Ye(r.state.date, i),
                  o;
                switch (!0) {
                  case r.props.disabled:
                    o = !0;
                    break;
                  case r.props.showMonthYearPicker:
                    o = ya(r.state.date, r.props);
                    break;
                  case r.props.showYearPicker:
                    o = ba(r.state.date, r.props);
                    break;
                  case r.props.showQuarterYearPicker:
                    o = _a(r.state.date, r.props);
                    break;
                  default:
                    o = ha(a, r.props);
                }
                if (
                  !(
                    (!(
                      r.props.forceShowMonthNavigation ??
                      t.defaultProps.forceShowMonthNavigation
                    ) &&
                      !r.props.showDisabledMonthNavigation &&
                      o) ||
                    r.props.showTimeSelectOnly
                  )
                ) {
                  var s = [
                      `react-datepicker__navigation-icon`,
                      `react-datepicker__navigation-icon--previous`,
                    ],
                    c = [
                      `react-datepicker__navigation`,
                      `react-datepicker__navigation--previous`,
                    ],
                    l = r.decreaseMonth;
                  ((r.props.showMonthYearPicker ||
                    r.props.showQuarterYearPicker ||
                    r.props.showYearPicker) &&
                    (l = r.decreaseYear),
                    o &&
                      r.props.showDisabledMonthNavigation &&
                      (c.push(
                        `react-datepicker__navigation--previous--disabled`,
                      ),
                      (l = void 0)));
                  var u =
                      r.props.showMonthYearPicker ||
                      r.props.showQuarterYearPicker ||
                      r.props.showYearPicker,
                    d = r.props,
                    f = d.previousMonthButtonLabel,
                    p =
                      f === void 0
                        ? t.defaultProps.previousMonthButtonLabel
                        : f,
                    m = d.previousYearButtonLabel,
                    h =
                      m === void 0 ? t.defaultProps.previousYearButtonLabel : m,
                    g = r.props,
                    _ = g.previousMonthAriaLabel,
                    v =
                      _ === void 0
                        ? typeof p == `string`
                          ? p
                          : `Previous Month`
                        : _,
                    y = g.previousYearAriaLabel,
                    b =
                      y === void 0
                        ? typeof h == `string`
                          ? h
                          : `Previous Year`
                        : y;
                  return X.createElement(
                    `button`,
                    {
                      type: `button`,
                      className: c.join(` `),
                      onClick: l,
                      onKeyDown: r.props.handleOnKeyDown,
                      'aria-label': u ? b : v,
                    },
                    X.createElement(
                      `span`,
                      { className: s.join(` `) },
                      u ? h : p,
                    ),
                  );
                }
              }
            }),
            (r.increaseYear = function () {
              r.setState(
                function (e) {
                  var n = e.date;
                  return {
                    date: O(
                      n,
                      r.props.showYearPicker
                        ? (r.props.yearItemNumber ??
                            t.defaultProps.yearItemNumber)
                        : 1,
                    ),
                  };
                },
                function () {
                  return r.handleYearChange(r.state.date);
                },
              );
            }),
            (r.renderNextButton = function () {
              if (!r.props.renderCustomHeader) {
                var e;
                switch (!0) {
                  case r.props.disabled:
                    e = !0;
                    break;
                  case r.props.showMonthYearPicker:
                    e = xa(r.state.date, r.props);
                    break;
                  case r.props.showYearPicker:
                    e = Sa(r.state.date, r.props);
                    break;
                  case r.props.showQuarterYearPicker:
                    e = va(r.state.date, r.props);
                    break;
                  default:
                    e = ga(r.state.date, r.props);
                }
                if (
                  !(
                    (!(
                      r.props.forceShowMonthNavigation ??
                      t.defaultProps.forceShowMonthNavigation
                    ) &&
                      !r.props.showDisabledMonthNavigation &&
                      e) ||
                    r.props.showTimeSelectOnly
                  )
                ) {
                  var n = [
                      `react-datepicker__navigation`,
                      `react-datepicker__navigation--next`,
                    ],
                    i = [
                      `react-datepicker__navigation-icon`,
                      `react-datepicker__navigation-icon--next`,
                    ];
                  (r.props.showTimeSelect &&
                    n.push(`react-datepicker__navigation--next--with-time`),
                    r.props.todayButton &&
                      n.push(
                        `react-datepicker__navigation--next--with-today-button`,
                      ));
                  var a = r.increaseMonth;
                  ((r.props.showMonthYearPicker ||
                    r.props.showQuarterYearPicker ||
                    r.props.showYearPicker) &&
                    (a = r.increaseYear),
                    e &&
                      r.props.showDisabledMonthNavigation &&
                      (n.push(`react-datepicker__navigation--next--disabled`),
                      (a = void 0)));
                  var o =
                      r.props.showMonthYearPicker ||
                      r.props.showQuarterYearPicker ||
                      r.props.showYearPicker,
                    s = r.props,
                    c = s.nextMonthButtonLabel,
                    l = c === void 0 ? t.defaultProps.nextMonthButtonLabel : c,
                    u = s.nextYearButtonLabel,
                    d = u === void 0 ? t.defaultProps.nextYearButtonLabel : u,
                    f = r.props,
                    p = f.nextMonthAriaLabel,
                    m =
                      p === void 0
                        ? typeof l == `string`
                          ? l
                          : `Next Month`
                        : p,
                    h = f.nextYearAriaLabel,
                    g =
                      h === void 0
                        ? typeof d == `string`
                          ? d
                          : `Next Year`
                        : h;
                  return X.createElement(
                    `button`,
                    {
                      type: `button`,
                      className: n.join(` `),
                      onClick: a,
                      onKeyDown: r.props.handleOnKeyDown,
                      'aria-label': o ? g : m,
                    },
                    X.createElement(
                      `span`,
                      { className: i.join(` `) },
                      o ? d : l,
                    ),
                  );
                }
              }
            }),
            (r.renderCurrentMonth = function (e) {
              e === void 0 && (e = r.state.date);
              var t = [`react-datepicker__current-month`];
              return (
                r.props.showYearDropdown &&
                  t.push(`react-datepicker__current-month--hasYearDropdown`),
                r.props.showMonthDropdown &&
                  t.push(`react-datepicker__current-month--hasMonthDropdown`),
                r.props.showMonthYearDropdown &&
                  t.push(
                    `react-datepicker__current-month--hasMonthYearDropdown`,
                  ),
                X.createElement(
                  `h2`,
                  { className: t.join(` `) },
                  W(e) ? G(e, r.props.dateFormat, r.props.locale) : ``,
                )
              );
            }),
            (r.renderYearDropdown = function (e) {
              if ((e === void 0 && (e = !1), r.props.showYearDropdown && !e))
                return X.createElement(
                  vo,
                  Z({}, t.defaultProps, r.props, {
                    date: r.state.date,
                    onChange: r.changeYear,
                    year: D(r.state.date),
                  }),
                );
            }),
            (r.renderMonthDropdown = function (e) {
              if ((e === void 0 && (e = !1), r.props.showMonthDropdown && !e))
                return X.createElement(
                  co,
                  Z({}, t.defaultProps, r.props, {
                    month: M(r.state.date),
                    onChange: r.changeMonth,
                  }),
                );
            }),
            (r.renderMonthYearDropdown = function (e) {
              if (
                (e === void 0 && (e = !1), r.props.showMonthYearDropdown && !e)
              )
                return X.createElement(
                  po,
                  Z({}, t.defaultProps, r.props, {
                    date: r.state.date,
                    onChange: r.changeMonthYear,
                  }),
                );
            }),
            (r.handleTodayButtonClick = function (e) {
              (r.props.onSelect(Vi(), e),
                r.props.setPreSelection && r.props.setPreSelection(Vi()));
            }),
            (r.renderTodayButton = function () {
              if (r.props.todayButton && !r.props.showTimeSelectOnly)
                return X.createElement(
                  `div`,
                  {
                    className: `react-datepicker__today-button`,
                    onClick: r.handleTodayButtonClick,
                  },
                  r.props.todayButton,
                );
            }),
            (r.renderDayNamesHeader = function (e, t) {
              return (
                t === void 0 && (t = 0),
                X.createElement(
                  `div`,
                  { className: `react-datepicker__day-names`, role: `row` },
                  r.header(e, t),
                )
              );
            }),
            (r.renderDefaultHeader = function (e) {
              var t = e.monthDate,
                n = e.i,
                i = X.createElement(
                  `div`,
                  {
                    className: l(`react-datepicker__header`, {
                      'react-datepicker__header--has-time-select':
                        r.props.showTimeSelect,
                      'react-datepicker__header--middle':
                        r.props.monthHeaderPosition === `middle`,
                      'react-datepicker__header--bottom':
                        r.props.monthHeaderPosition === `bottom`,
                    }),
                  },
                  r.renderCurrentMonth(t),
                  X.createElement(
                    `div`,
                    {
                      className: `react-datepicker__header__dropdown react-datepicker__header__dropdown--${r.props.dropdownMode}`,
                      onFocus: r.handleDropdownFocus,
                    },
                    r.renderMonthDropdown(n !== 0),
                    r.renderMonthYearDropdown(n !== 0),
                    r.renderYearDropdown(n !== 0),
                  ),
                );
              return r.props.monthHeaderPosition === `top`
                ? i
                : X.createElement(
                    `div`,
                    { className: `react-datepicker__header-wrapper` },
                    r.renderPreviousButton() || null,
                    r.renderNextButton() || null,
                    i,
                  );
            }),
            (r.renderCustomHeader = function (e) {
              var t,
                n = e.monthDate,
                i = e.i;
              if (
                (r.props.showTimeSelect && !r.state.monthContainer) ||
                r.props.showTimeSelectOnly
              )
                return null;
              var a = r.props,
                o = a.showYearPicker,
                s = a.yearItemNumber,
                c;
              if (o) {
                var l = Aa(n, s);
                c = { startYear: l.startPeriod, endYear: l.endPeriod };
              }
              var u = ha(r.state.date, r.props),
                d = ga(r.state.date, r.props),
                f = ya(r.state.date, r.props),
                p = xa(r.state.date, r.props);
              return X.createElement(
                `div`,
                {
                  className: `react-datepicker__header react-datepicker__header--custom`,
                  onFocus: r.props.onDropdownFocus,
                },
                (t = r.props).renderCustomHeader?.call(
                  t,
                  Z(Z(Z({}, r.state), o && { visibleYearsRange: c }), {
                    customHeaderCount: i,
                    monthDate: n,
                    changeMonth: r.changeMonth,
                    changeYear: r.changeYear,
                    decreaseMonth: r.decreaseMonth,
                    increaseMonth: r.increaseMonth,
                    decreaseYear: r.decreaseYear,
                    increaseYear: r.increaseYear,
                    prevMonthButtonDisabled: u,
                    nextMonthButtonDisabled: d,
                    prevYearButtonDisabled: f,
                    nextYearButtonDisabled: p,
                  }),
                ),
              );
            }),
            (r.renderYearHeader = function (e) {
              var n = e.monthDate,
                i = r.props,
                a = i.showYearPicker,
                o = i.yearItemNumber,
                s = Aa(n, o === void 0 ? t.defaultProps.yearItemNumber : o),
                c = s.startPeriod,
                l = s.endPeriod;
              return X.createElement(
                `div`,
                {
                  className: `react-datepicker__header react-datepicker-year-header`,
                },
                a ? `${c} - ${l}` : D(n),
              );
            }),
            (r.renderHeader = function (e) {
              var t = e.monthDate,
                n = e.i,
                i = { monthDate: t, i: n === void 0 ? 0 : n };
              switch (!0) {
                case r.props.renderCustomHeader !== void 0:
                  return r.renderCustomHeader(i);
                case r.props.showMonthYearPicker ||
                  r.props.showQuarterYearPicker ||
                  r.props.showYearPicker:
                  return r.renderYearHeader(i);
                default:
                  return r.renderDefaultHeader(i);
              }
            }),
            (r.renderMonths = function () {
              if (!(r.props.showTimeSelectOnly || r.props.showYearPicker)) {
                for (
                  var e = [],
                    n = r.props.monthsShown ?? t.defaultProps.monthsShown,
                    i = r.props.showPreviousMonths ? n - 1 : 0,
                    a =
                      r.props.showMonthYearPicker ||
                      r.props.showQuarterYearPicker
                        ? O(r.state.date, i)
                        : Ye(r.state.date, i),
                    o = r.props.monthSelectedIn ?? i,
                    s = 0;
                  s < n;
                  ++s
                ) {
                  var c = s - o + i,
                    l =
                      r.props.showMonthYearPicker ||
                      r.props.showQuarterYearPicker
                        ? O(a, c)
                        : ut(a, c),
                    u = `month-${s}`,
                    d = s < n - 1,
                    f = s > 0;
                  e.push(
                    X.createElement(
                      `div`,
                      {
                        key: u,
                        ref: function (e) {
                          r.monthContainer = e ?? void 0;
                        },
                        className: `react-datepicker__month-container`,
                      },
                      r.props.monthHeaderPosition === `top` &&
                        r.renderHeader({ monthDate: l, i: s }),
                      X.createElement(
                        oo,
                        Z({}, t.defaultProps, r.props, {
                          containerRef: r.containerRef,
                          ariaLabelPrefix: r.props.monthAriaLabelPrefix,
                          day: l,
                          onDayClick: r.handleDayClick,
                          handleOnKeyDown: r.props.handleOnDayKeyDown,
                          handleOnMonthKeyDown: r.props.handleOnKeyDown,
                          onDayMouseEnter: r.handleDayMouseEnter,
                          onMouseLeave: r.handleMonthMouseLeave,
                          orderInDisplay: s,
                          selectingDate: r.state.selectingDate,
                          monthShowsDuplicateDaysEnd: d,
                          monthShowsDuplicateDaysStart: f,
                          dayNamesHeader: r.renderDayNamesHeader(l, s),
                          monthHeader:
                            r.props.monthHeaderPosition === `middle`
                              ? r.renderHeader({ monthDate: l, i: s })
                              : void 0,
                          monthFooter:
                            r.props.monthHeaderPosition === `bottom`
                              ? r.renderHeader({ monthDate: l, i: s })
                              : void 0,
                        }),
                      ),
                    ),
                  );
                }
                return e;
              }
            }),
            (r.renderYears = function () {
              if (!r.props.showTimeSelectOnly && r.props.showYearPicker)
                return X.createElement(
                  `div`,
                  { className: `react-datepicker__year--container` },
                  r.renderHeader({ monthDate: r.state.date }),
                  X.createElement(
                    go,
                    Z({}, t.defaultProps, r.props, {
                      selectingDate: r.state.selectingDate,
                      date: r.state.date,
                      onDayClick: r.handleDayClick,
                      clearSelectingDate: r.clearSelectingDate,
                      onYearMouseEnter: r.handleYearMouseEnter,
                      onYearMouseLeave: r.handleYearMouseLeave,
                    }),
                  ),
                );
            }),
            (r.renderTimeSection = function () {
              if (
                r.props.showTimeSelect &&
                (r.state.monthContainer || r.props.showTimeSelectOnly)
              )
                return X.createElement(
                  mo,
                  Z({}, t.defaultProps, r.props, {
                    onChange: r.props.onTimeChange,
                    format: r.props.timeFormat,
                    intervals: r.props.timeIntervals,
                    monthRef: r.state.monthContainer,
                  }),
                );
            }),
            (r.renderInputTimeSection = function () {
              if (r.props.showTimeInput) {
                if (r.props.selectsRange) {
                  var e = r.props,
                    n = e.startDate,
                    i = e.endDate,
                    a = n ? new Date(n) : void 0,
                    o =
                      a && W(a) && n
                        ? `${ka(a.getHours())}:${ka(a.getMinutes())}`
                        : ``,
                    s = i ? new Date(i) : void 0,
                    c =
                      s && W(s) && i
                        ? `${ka(s.getHours())}:${ka(s.getMinutes())}`
                        : ``;
                  return X.createElement(
                    X.Fragment,
                    null,
                    X.createElement(
                      Za,
                      Z({}, t.defaultProps, r.props, {
                        date: a,
                        timeString: o,
                        onChange: function (e) {
                          var t, n;
                          (n = (t = r.props).onTimeChange) == null ||
                            n.call(t, e, `start`);
                        },
                        timeInputLabel:
                          (r.props.timeInputLabel ?? `Time`) + ` (Start)`,
                      }),
                    ),
                    X.createElement(
                      Za,
                      Z({}, t.defaultProps, r.props, {
                        date: s,
                        timeString: c,
                        onChange: function (e) {
                          var t, n;
                          (n = (t = r.props).onTimeChange) == null ||
                            n.call(t, e, `end`);
                        },
                        timeInputLabel:
                          (r.props.timeInputLabel ?? `Time`) + ` (End)`,
                      }),
                    ),
                  );
                }
                var l = r.props.selected ? new Date(r.props.selected) : void 0,
                  u =
                    l && W(l) && r.props.selected
                      ? `${ka(l.getHours())}:${ka(l.getMinutes())}`
                      : ``;
                return X.createElement(
                  Za,
                  Z({}, t.defaultProps, r.props, {
                    date: l,
                    timeString: u,
                    onChange: function (e) {
                      var t, n;
                      (n = (t = r.props).onTimeChange) == null || n.call(t, e);
                    },
                  }),
                );
              }
            }),
            (r.renderAriaLiveRegion = function () {
              if (!W(r.state.date))
                return X.createElement(`span`, {
                  role: `alert`,
                  'aria-live': `polite`,
                  className: `react-datepicker__aria-live`,
                });
              var e = Aa(
                  r.state.date,
                  r.props.yearItemNumber ?? t.defaultProps.yearItemNumber,
                ),
                n = e.startPeriod,
                i = e.endPeriod,
                a = r.props.showYearPicker
                  ? `${n} - ${i}`
                  : r.props.showMonthYearPicker || r.props.showQuarterYearPicker
                    ? D(r.state.date)
                    : `${ea(M(r.state.date), r.props.locale)} ${D(r.state.date)}`;
              return X.createElement(
                `span`,
                {
                  role: `alert`,
                  'aria-live': `polite`,
                  className: `react-datepicker__aria-live`,
                },
                r.state.isRenderAriaLiveMessage && a,
              );
            }),
            (r.renderChildren = function () {
              if (r.props.children)
                return X.createElement(
                  `div`,
                  { className: `react-datepicker__children-container` },
                  r.props.children,
                );
            }),
            (r.containerRef = (0, X.createRef)()),
            (r.state = {
              date: r.getDateInView(),
              selectingDate: void 0,
              monthContainer: void 0,
              isRenderAriaLiveMessage: !1,
            }),
            r
          );
        }
        return (
          Object.defineProperty(t, 'defaultProps', {
            get: function () {
              return {
                monthsShown: 1,
                forceShowMonthNavigation: !1,
                outsideClickIgnoreClass: bo,
                timeCaption: `Time`,
                previousYearButtonLabel: `Previous Year`,
                nextYearButtonLabel: `Next Year`,
                previousMonthButtonLabel: `Previous Month`,
                nextMonthButtonLabel: `Next Month`,
                yearItemNumber: Ya,
                monthHeaderPosition: `top`,
              };
            },
            enumerable: !1,
            configurable: !0,
          }),
          (t.prototype.componentDidMount = function () {
            var e = this;
            this.props.showTimeSelect &&
              (this.assignMonthContainer = (function () {
                e.setState({ monthContainer: e.monthContainer });
              })());
          }),
          (t.prototype.componentDidUpdate = function (e) {
            var t = this;
            if (
              this.props.preSelection &&
              W(this.props.preSelection) &&
              (!J(this.props.preSelection, e.preSelection) ||
                this.props.monthSelectedIn !== e.monthSelectedIn)
            ) {
              var n = !q(this.state.date, this.props.preSelection);
              this.setState({ date: this.props.preSelection }, function () {
                return n && t.handleCustomMonthChange(t.state.date);
              });
            } else
              this.props.openToDate &&
                !J(this.props.openToDate, e.openToDate) &&
                this.setState({ date: this.props.openToDate });
          }),
          (t.prototype.render = function () {
            var e = this.props.container || Wa;
            return X.createElement(
              Ka,
              {
                onClickOutside: this.handleClickOutside,
                style: { display: `contents` },
                ignoreClass: this.props.outsideClickIgnoreClass,
              },
              X.createElement(
                `div`,
                { style: { display: `contents` }, ref: this.containerRef },
                X.createElement(
                  e,
                  {
                    className: l(`react-datepicker`, this.props.className, {
                      'react-datepicker--time-only':
                        this.props.showTimeSelectOnly,
                    }),
                    showTime:
                      this.props.showTimeSelect || this.props.showTimeInput,
                    showTimeSelectOnly: this.props.showTimeSelectOnly,
                    inline: this.props.inline,
                  },
                  this.renderAriaLiveRegion(),
                  this.props.monthHeaderPosition === `top` &&
                    this.renderPreviousButton(),
                  this.props.monthHeaderPosition === `top` &&
                    this.renderNextButton(),
                  this.renderMonths(),
                  this.renderYears(),
                  this.renderTodayButton(),
                  this.renderTimeSection(),
                  this.renderInputTimeSection(),
                  this.renderChildren(),
                ),
              ),
            );
          }),
          t
        );
      })(X.Component)),
      (Co = function (e) {
        var t = e.icon,
          n = e.className,
          r = n === void 0 ? `` : n,
          i = e.onClick,
          a = `react-datepicker__calendar-icon`;
        if (typeof t == `string`)
          return X.createElement(`i`, {
            className: `${a} ${t} ${r}`,
            'aria-hidden': `true`,
            onClick: i,
          });
        if (X.isValidElement(t)) {
          var o = t;
          return X.cloneElement(o, {
            className: `${o.props.className || ``} ${a} ${r}`,
            onClick: function (e) {
              (typeof o.props.onClick == `function` && o.props.onClick(e),
                typeof i == `function` && i(e));
            },
          });
        }
        return X.createElement(
          `svg`,
          {
            className: `${a} ${r}`,
            xmlns: `http://www.w3.org/2000/svg`,
            viewBox: `0 0 448 512`,
            onClick: i,
          },
          X.createElement(`path`, {
            d: `M96 32V64H48C21.5 64 0 85.5 0 112v48H448V112c0-26.5-21.5-48-48-48H352V32c0-17.7-14.3-32-32-32s-32 14.3-32 32V64H160V32c0-17.7-14.3-32-32-32S96 14.3 96 32zM448 192H0V464c0 26.5 21.5 48 48 48H400c26.5 0 48-21.5 48-48V192z`,
          }),
        );
      }),
      (wo = (function (e) {
        V(t, e);
        function t(t) {
          var n = e.call(this, t) || this;
          return (
            (n.portalRoot = null), (n.el = document.createElement(`div`)), n
          );
        }
        return (
          (t.prototype.componentDidMount = function () {
            ((this.portalRoot = (
              this.props.portalHost || document
            ).getElementById(this.props.portalId)),
              this.portalRoot ||
                ((this.portalRoot = document.createElement(`div`)),
                this.portalRoot.setAttribute(`id`, this.props.portalId),
                (this.props.portalHost || document.body).appendChild(
                  this.portalRoot,
                )),
              this.portalRoot.appendChild(this.el));
          }),
          (t.prototype.componentWillUnmount = function () {
            this.portalRoot && this.portalRoot.removeChild(this.el);
          }),
          (t.prototype.render = function () {
            return Ha.createPortal(this.props.children, this.el);
          }),
          t
        );
      })(X.Component)),
      (To = `[tabindex], a, button, input, select, textarea`),
      (Eo = function (e) {
        return (
          (e instanceof HTMLAnchorElement || !e.disabled) && e.tabIndex !== -1
        );
      }),
      (Do = (function (e) {
        V(t, e);
        function t(t) {
          var n = e.call(this, t) || this;
          return (
            (n.getTabChildren = function () {
              return Array.prototype.slice
                .call(n.tabLoopRef.current?.querySelectorAll(To), 1, -1)
                .filter(Eo);
            }),
            (n.handleFocusStart = function () {
              var e = n.getTabChildren();
              e && e.length > 1 && e[e.length - 1].focus();
            }),
            (n.handleFocusEnd = function () {
              var e = n.getTabChildren();
              e && e.length > 1 && e[0].focus();
            }),
            (n.tabLoopRef = (0, X.createRef)()),
            n
          );
        }
        return (
          (t.prototype.render = function () {
            return (this.props.enableTabLoop ?? t.defaultProps.enableTabLoop)
              ? X.createElement(
                  `div`,
                  {
                    className: `react-datepicker__tab-loop`,
                    ref: this.tabLoopRef,
                  },
                  X.createElement(`div`, {
                    className: `react-datepicker__tab-loop__start`,
                    tabIndex: 0,
                    onFocus: this.handleFocusStart,
                  }),
                  this.props.children,
                  X.createElement(`div`, {
                    className: `react-datepicker__tab-loop__end`,
                    tabIndex: 0,
                    onFocus: this.handleFocusEnd,
                  }),
                )
              : this.props.children;
          }),
          (t.defaultProps = { enableTabLoop: !0 }),
          t
        );
      })(X.Component)),
      (Oo = function (e) {
        var t = e.className,
          n = e.wrapperClassName,
          r = e.hidePopper,
          i = r === void 0 || r,
          a = e.popperComponent,
          o = e.targetComponent,
          s = e.enableTabLoop,
          c = e.popperOnKeyDown,
          u = e.portalId,
          d = e.portalHost,
          f = e.popperProps,
          p = e.showArrow,
          m = e.popperTargetRef,
          h = e.monthHeaderPosition;
        (0, X.useEffect)(
          function () {
            m?.current && f.refs.setPositionReference(m.current);
          },
          [m, f.refs],
        );
        var g = void 0;
        if (!i) {
          var _ = l(
            `react-datepicker-popper`,
            !p && `react-datepicker-popper-offset`,
            h === `middle` && `react-datepicker-popper--header-middle`,
            h === `bottom` && `react-datepicker-popper--header-bottom`,
            t,
          );
          g = X.createElement(
            Do,
            { enableTabLoop: s },
            X.createElement(
              `div`,
              {
                ref: f.refs.setFloating,
                style: f.floatingStyles,
                className: _,
                'data-placement': f.placement,
                onKeyDown: c,
              },
              a,
              p &&
                X.createElement(hi, {
                  ref: f.arrowRef,
                  context: f.context,
                  fill: `currentColor`,
                  strokeWidth: 1,
                  height: 8,
                  width: 16,
                  style: { transform: `translateY(-1px)` },
                  className: `react-datepicker__triangle`,
                }),
            ),
          );
        }
        (e.popperContainer &&
          (g = (0, X.createElement)(e.popperContainer, {}, g)),
          u &&
            !i &&
            (g = X.createElement(wo, { portalId: u, portalHost: d }, g)));
        var v = l(`react-datepicker-wrapper`, n);
        return X.createElement(
          X.Fragment,
          null,
          X.createElement(`div`, { ref: f.refs.setReference, className: v }, o),
          g,
        );
      }),
      (ko = Ba(Oo)),
      (Ao = `Date input not valid.`),
      (jo = (function (e) {
        V(t, e);
        function t(n) {
          var r = e.call(this, n) || this;
          return (
            (r.calendar = null),
            (r.input = null),
            (r.getPreSelection = function () {
              var e = r.props.timeZone,
                t = r.props.openToDate
                  ? r.props.openToDate
                  : r.props.selectsEnd && r.props.startDate
                    ? r.props.startDate
                    : r.props.selectsStart && r.props.endDate
                      ? r.props.endDate
                      : U();
              return e ? Ti(t, e) : t;
            }),
            (r.modifyHolidays = function () {
              return r.props.holidays?.reduce(function (e, t) {
                var n = Oi(t.date, `yyyy-MM-dd`, void 0, !1);
                return n ? H(H([], e, !0), [Z(Z({}, t), { date: n })], !1) : e;
              }, []);
            }),
            (r.calcInitialState = function () {
              var e = r.props.timeZone,
                t = r.getPreSelection(),
                n = Ca(r.props),
                i = wa(r.props),
                a = n && k(t, Ii(n)) ? n : i && De(t, Hi(i)) ? i : t,
                o = r.props.selectsRange ? r.props.startDate : r.props.selected;
              return (
                o && e && (o = Ti(o, e)),
                {
                  open: r.props.startOpen || !1,
                  preventFocus: !1,
                  inputValue: null,
                  preSelection: o ?? a,
                  highlightDates: Ta(r.props.highlightDates),
                  focused: !1,
                  shouldFocusDayInline: !1,
                  isRenderAriaLiveMessage: !1,
                  wasHidden: !1,
                }
              );
            }),
            (r.getInputValue = function () {
              var e = r.props,
                n = e.locale,
                i = e.startDate,
                a = e.endDate,
                o = e.rangeSeparator,
                s = e.selected,
                c = e.selectedDates,
                l = e.selectsMultiple,
                u = e.selectsRange,
                d = e.formatMultipleDates,
                f = e.value,
                p = r.props.dateFormat ?? t.defaultProps.dateFormat,
                m = r.state.inputValue;
              return typeof f == `string`
                ? f
                : typeof m == `string`
                  ? m
                  : u
                    ? ji(i, a, { dateFormat: p, locale: n, rangeSeparator: o })
                    : l
                      ? d
                        ? d(c ?? [], function (e) {
                            return K(e, { dateFormat: p, locale: n });
                          })
                        : Mi(c ?? [], { dateFormat: p, locale: n })
                      : K(s, { dateFormat: p, locale: n });
            }),
            (r.resetHiddenStatus = function () {
              r.setState(Z(Z({}, r.state), { wasHidden: !1 }));
            }),
            (r.setHiddenStatus = function () {
              r.setState(Z(Z({}, r.state), { wasHidden: !0 }));
            }),
            (r.setHiddenStateOnVisibilityHidden = function () {
              document.visibilityState === `hidden` && r.setHiddenStatus();
            }),
            (r.clearPreventFocusTimeout = function () {
              r.preventFocusTimeout && clearTimeout(r.preventFocusTimeout);
            }),
            (r.setFocus = function () {
              var e, t;
              (t = (e = r.input)?.focus) == null ||
                t.call(e, { preventScroll: !0 });
            }),
            (r.setBlur = function () {
              var e, t;
              ((t = (e = r.input)?.blur) == null || t.call(e),
                r.cancelFocusInput());
            }),
            (r.deferBlur = function () {
              requestAnimationFrame(function () {
                r.setBlur();
              });
            }),
            (r.setOpen = function (e, t) {
              (t === void 0 && (t = !1),
                r.setState(
                  {
                    open: e,
                    preSelection:
                      e && r.state.open
                        ? r.state.preSelection
                        : r.calcInitialState().preSelection,
                    lastPreSelectChange: No,
                  },
                  function () {
                    e ||
                      r.setState(
                        function (e) {
                          return { focused: t ? e.focused : !1 };
                        },
                        function () {
                          (!t && r.deferBlur(),
                            r.setState({ inputValue: null }));
                        },
                      );
                  },
                ));
            }),
            (r.inputOk = function () {
              return ve(r.state.preSelection);
            }),
            (r.isCalendarOpen = function () {
              return r.props.open === void 0
                ? r.state.open && !r.props.disabled && !r.props.readOnly
                : r.props.open;
            }),
            (r.handleFocus = function (e) {
              var t,
                n,
                i = r.state.wasHidden,
                a = !i || r.state.open;
              (i && r.resetHiddenStatus(),
                r.state.preventFocus ||
                  ((n = (t = r.props).onFocus) == null || n.call(t, e),
                  a &&
                    !r.props.preventOpenOnFocus &&
                    !r.props.readOnly &&
                    r.setOpen(!0)),
                r.setState({ focused: !0 }));
            }),
            (r.sendFocusBackToInput = function () {
              (r.preventFocusTimeout && r.clearPreventFocusTimeout(),
                r.setState({ preventFocus: !0 }, function () {
                  r.preventFocusTimeout = setTimeout(function () {
                    (r.setFocus(), r.setState({ preventFocus: !1 }));
                  });
                }));
            }),
            (r.cancelFocusInput = function () {
              (clearTimeout(r.inputFocusTimeout),
                (r.inputFocusTimeout = void 0));
            }),
            (r.deferFocusInput = function () {
              (r.cancelFocusInput(),
                (r.inputFocusTimeout = setTimeout(function () {
                  return r.setFocus();
                }, 1)));
            }),
            (r.handleDropdownFocus = function () {
              r.cancelFocusInput();
            }),
            (r.resetInputValue = function () {
              r.setState(Z(Z({}, r.state), { inputValue: null }));
            }),
            (r.handleBlur = function (e) {
              var t, n;
              (r.state.open && !r.props.withPortal && !r.props.showTimeInput) ||
                (n = (t = r.props).onBlur) == null ||
                n.call(t, e);
              var i = r.state.inputValue;
              (typeof i == `string` &&
                i.length > 0 &&
                !/[a-zA-Z0-9]/.test(i) &&
                r.props.selected &&
                r.setSelected(null, void 0, !0),
                r.resetInputValue(),
                r.state.open && r.props.open === !1 && r.setOpen(!1),
                r.setState({ focused: !1 }));
            }),
            (r.handleCalendarClickOutside = function (e) {
              var t, n;
              ((n = (t = r.props).onClickOutside) == null || n.call(t, e),
                !r.props.inline && !e.defaultPrevented && r.setOpen(!1),
                r.props.withPortal && e.preventDefault());
            }),
            (r.handleChange = function () {
              var e,
                n,
                i = [...arguments],
                a = i[0];
              if (
                !(
                  r.props.onChangeRaw &&
                  (r.props.onChangeRaw.apply(r, i),
                  !a ||
                    typeof a.isDefaultPrevented != `function` ||
                    a.isDefaultPrevented())
                )
              ) {
                r.setState({
                  inputValue:
                    a?.target instanceof HTMLInputElement
                      ? a.target.value
                      : null,
                  lastPreSelectChange: Mo,
                });
                var o = r.props,
                  s = o.selectsRange,
                  c = o.startDate,
                  l = o.endDate,
                  u = r.props.dateFormat ?? t.defaultProps.dateFormat,
                  d = r.props.strictParsing ?? t.defaultProps.strictParsing,
                  f =
                    a?.target instanceof HTMLInputElement ? a.target.value : ``;
                if (s) {
                  var p = r.props.rangeSeparator,
                    m = p.trim(),
                    h = f.split(u.includes(m) ? p : m, 2).map(function (e) {
                      return e.trim();
                    }),
                    g = h[0],
                    _ = h[1],
                    v = Oi(g ?? ``, u, r.props.locale, d),
                    y = v ? Oi(_ ?? ``, u, r.props.locale, d) : null,
                    b = Ai(c)?.getTime() !== v?.getTime(),
                    x = Ai(l)?.getTime() !== y?.getTime();
                  if (
                    (!b && !x) ||
                    (v && Y(v, r.props)) ||
                    (y && Y(y, r.props))
                  )
                    return;
                  (v && r.setState({ preSelection: v }),
                    (n = (e = r.props).onChange) == null ||
                      n.call(e, [v, y], a));
                } else {
                  var S = Oi(
                    f,
                    u,
                    r.props.locale,
                    d,
                    r.props.selected ?? void 0,
                  );
                  if (S || !f) r.setSelected(S, a, !0);
                  else if (!r.props.inline) {
                    var C = ki(f, r.state.preSelection ?? void 0);
                    !C ||
                      (r.props.minDate && k(C, r.props.minDate)) ||
                      (r.props.maxDate && De(C, r.props.maxDate)) ||
                      r.setState({ preSelection: C });
                  }
                }
              }
            }),
            (r.handleSelect = function (e, n, i) {
              if (!r.props.readOnly) {
                var a = r.props,
                  o = a.selectsRange,
                  s = a.startDate,
                  c = a.endDate,
                  l = a.locale,
                  u = a.swapRange,
                  d = r.props.dateFormat ?? t.defaultProps.dateFormat,
                  f = !o || (s && !c && (u || !Fa(e, s)));
                if (
                  (r.props.shouldCloseOnSelect &&
                    !r.props.showTimeSelect &&
                    f &&
                    r.sendFocusBackToInput(),
                  r.props.onChangeRaw)
                ) {
                  var p = K(e, { dateFormat: d, locale: l });
                  r.props.onChangeRaw(n, { date: e, formattedDate: p });
                }
                (r.setSelected(e, n, !1, i),
                  r.props.showDateSelect &&
                    r.setState({ isRenderAriaLiveMessage: !0 }),
                  !r.props.shouldCloseOnSelect || r.props.showTimeSelect
                    ? r.setPreSelection(e)
                    : f && r.setOpen(!1));
              }
            }),
            (r.setSelected = function (e, t, n, i) {
              var a,
                o,
                s = r.props.timeZone,
                c = e;
              if ((c && s && (c = Ei(c, s)), r.props.showYearPicker)) {
                if (c !== null && la(D(c), r.props)) return;
              } else if (r.props.showMonthYearPicker) {
                if (c !== null && ia(c, r.props)) return;
              } else if (c !== null && Y(c, r.props)) return;
              var l = r.props,
                u = l.onChange,
                d = l.selectsRange,
                f = l.startDate,
                m = l.endDate,
                h = l.selectsMultiple,
                g = l.selectedDates,
                _ = l.minTime,
                v = l.swapRange;
              if (!qi(r.props.selected, c) || r.props.allowSameDay || d || h) {
                if (
                  (c !== null &&
                    (!r.props.selected ||
                      (n &&
                        (r.props.showTimeSelect ||
                          r.props.showTimeSelectOnly ||
                          r.props.showTimeInput)) ||
                      (c = Ni(c, {
                        hour: N(r.props.selected),
                        minute: p(r.props.selected),
                        second: je(r.props.selected),
                      })),
                    !n &&
                      (r.props.showTimeSelect || r.props.showTimeSelectOnly) &&
                      _ &&
                      (c = Ni(c, {
                        hour: _.getHours(),
                        minute: _.getMinutes(),
                        second: _.getSeconds(),
                      })),
                    r.props.inline || r.setState({ preSelection: c }),
                    r.props.focusSelectedMonth ||
                      r.setState({ monthSelectedIn: i })),
                  d)
                ) {
                  var y = u,
                    b = !f && !m,
                    x = f && !m,
                    S = !f && !!m,
                    C = f && m;
                  (b
                    ? y?.([c, null], t)
                    : x
                      ? c === null
                        ? y?.([null, null], t)
                        : Fa(c, f)
                          ? v
                            ? y?.([c, f], t)
                            : y?.([c, null], t)
                          : y?.([f, c], t)
                      : S &&
                        (c && Fa(c, m) ? y?.([c, m], t) : y?.([c, null], t)),
                    C && y?.([c, null], t));
                } else if (h) {
                  var w = u;
                  if (c !== null) {
                    if (!g?.length) w?.([c], t);
                    else if (
                      g.some(function (e) {
                        return J(e, c);
                      })
                    ) {
                      var T = g.filter(function (e) {
                        return !J(e, c);
                      });
                      w?.(T, t);
                    } else w?.(H(H([], g, !0), [c], !1), t);
                  }
                } else u?.(c, t);
              }
              n ||
                ((o = (a = r.props).onSelect) == null || o.call(a, c, t),
                r.setState({ inputValue: null }));
            }),
            (r.setPreSelection = function (e) {
              if (!r.props.readOnly) {
                var t = ve(r.props.minDate),
                  n = ve(r.props.maxDate),
                  i = !0;
                if (e) {
                  var a = Ii(e);
                  if (t && n) i = Ji(e, r.props.minDate, r.props.maxDate);
                  else if (t) {
                    var o = Ii(r.props.minDate);
                    i = De(e, o) || qi(a, o);
                  } else if (n) {
                    var s = Hi(r.props.maxDate);
                    i = k(e, s) || qi(a, s);
                  }
                }
                i && r.setState({ preSelection: e });
              }
            }),
            (r.toggleCalendar = function () {
              r.setOpen(!r.state.open);
            }),
            (r.handleTimeChange = function (e, t) {
              var n, i;
              if (!r.props.selectsMultiple) {
                var a = r.props,
                  o = a.selectsRange,
                  s = a.startDate,
                  c = a.endDate,
                  l = a.onChange,
                  u = a.timeZone;
                if (o) {
                  var d = l;
                  if (t === `start`) {
                    if (s) {
                      var f = Ni(s, { hour: N(e), minute: p(e) });
                      (r.setState({ preSelection: f }),
                        u && (f = Ei(f, u)),
                        d?.([f, c ? (u ? Ei(c, u) : c) : null], void 0));
                    }
                  } else if (t === `end`) {
                    if (c) {
                      var m = Ni(c, { hour: N(e), minute: p(e) });
                      (r.setState({ preSelection: m }),
                        u && (m = Ei(m, u)),
                        d?.([s ? (u ? Ei(s, u) : s) : null, m], void 0));
                    }
                  } else if (s && !c) {
                    var f = Ni(s, { hour: N(e), minute: p(e) });
                    (r.setState({ preSelection: f }),
                      u && (f = Ei(f, u)),
                      d?.([f, null], void 0));
                  } else if (s && c) {
                    var m = Ni(c, { hour: N(e), minute: p(e) });
                    (r.setState({ preSelection: m }),
                      u && (m = Ei(m, u)),
                      d?.([u ? Ei(s, u) : s, m], void 0));
                  } else {
                    var h = Ni(r.getPreSelection(), {
                      hour: N(e),
                      minute: p(e),
                    });
                    r.setState({ preSelection: h });
                  }
                } else {
                  var g = r.props.selected
                      ? r.props.selected
                      : r.getPreSelection(),
                    h = r.props.selected
                      ? e
                      : Ni(g, { hour: N(e), minute: p(e) });
                  (r.setState({ preSelection: h }),
                    h && u && (h = Ei(h, u)),
                    (i = (n = r.props).onChange) == null || i.call(n, h));
                }
                (r.props.shouldCloseOnSelect &&
                  !r.props.showTimeInput &&
                  (r.sendFocusBackToInput(), r.setOpen(!1)),
                  r.props.showTimeInput && r.setOpen(!0),
                  (r.props.showTimeSelectOnly || r.props.showTimeSelect) &&
                    r.setState({ isRenderAriaLiveMessage: !0 }),
                  r.setState({ inputValue: null }));
              }
            }),
            (r.onInputClick = function () {
              var e, t;
              (!r.props.disabled && !r.props.readOnly && r.setOpen(!0),
                (t = (e = r.props).onInputClick) == null || t.call(e));
            }),
            (r.handleTimeOnlyArrowKey = function (e) {
              var n,
                i,
                a = Ai(r.props.selected) || r.state.preSelection || U(),
                o = r.props.timeIntervals ?? 30,
                s = r.props.dateFormat ?? t.defaultProps.dateFormat,
                c = Array.isArray(s) ? s[0] : s,
                l = Ii(a),
                u = N(a) * 60 + p(a),
                d = 1440 - o,
                f;
              if (e === Q.ArrowUp) {
                var h = Math.max(0, u - o);
                f = m(l, h);
              } else {
                var h = Math.min(d, u + o);
                f = m(l, h);
              }
              var g = G(f, c || t.defaultProps.dateFormat, r.props.locale);
              if (
                (r.setState({ preSelection: f, inputValue: g }),
                !(r.props.selectsRange || r.props.selectsMultiple))
              ) {
                var _ = r.props.selected
                    ? r.props.selected
                    : r.getPreSelection(),
                  v = r.props.selected
                    ? f
                    : Ni(_, { hour: N(f), minute: p(f) });
                ((i = (n = r.props).onChange) == null || i.call(n, v),
                  (r.props.showTimeSelectOnly || r.props.showTimeSelect) &&
                    r.setState({ isRenderAriaLiveMessage: !0 }),
                  requestAnimationFrame(function () {
                    r.scrollToTimeOption(f);
                  }));
              }
            }),
            (r.handleTimeOnlyEnterKey = function (e) {
              var n = e.target.value,
                i = r.props.dateFormat ?? t.defaultProps.dateFormat,
                a = r.props.timeFormat || `p`,
                o = r.state.preSelection || Ai(r.props.selected) || U(),
                s = Oi(n, i, r.props.locale, r.props.strictParsing ?? !1, o),
                c = o;
              if (s && W(s)) c = s;
              else {
                var l =
                  r.calendar?.containerRef.current instanceof Element &&
                  r.calendar.containerRef.current.querySelector(
                    `.react-datepicker__time-list-item[tabindex='0']`,
                  );
                if (l instanceof HTMLElement) {
                  var u = l.textContent?.trim();
                  if (u) {
                    var d = Oi(u, a, r.props.locale, !1, o);
                    d && W(d) && (c = d);
                  }
                }
              }
              (r.handleTimeChange(c), r.setOpen(!1), r.sendFocusBackToInput());
            }),
            (r.scrollToTimeOption = function (e) {
              if (r.calendar?.containerRef.current) {
                for (
                  var t = r.calendar.containerRef.current,
                    n = Array.from(
                      t.querySelectorAll(`.react-datepicker__time-list-item`),
                    ),
                    i = null,
                    a = 1 / 0,
                    o = r.props.timeFormat || `p`,
                    s = 0,
                    c = n;
                  s < c.length;
                  s++
                ) {
                  var l = c[s],
                    u = l.textContent?.trim();
                  if (u) {
                    var d = Oi(u, o, r.props.locale, !1, e);
                    if (d && W(d)) {
                      if (Na(d, e)) {
                        i = l;
                        break;
                      }
                      var f = Math.abs(d.getTime() - e.getTime());
                      f < a && ((a = f), (i = l));
                    }
                  }
                }
                i &&
                  (n.forEach(function (e) {
                    e.setAttribute(`tabindex`, `-1`);
                  }),
                  i.setAttribute(`tabindex`, `0`),
                  i.scrollIntoView({ behavior: `smooth`, block: `center` }));
              }
            }),
            (r.onInputKeyDown = function (e) {
              var t, n, i, a, o;
              (n = (t = r.props).onKeyDown) == null || n.call(t, e);
              var s = e.key;
              if (
                !r.state.open &&
                !r.props.inline &&
                !r.props.preventOpenOnFocus
              )
                (s !== Q.ArrowDown && s !== Q.ArrowUp && s !== Q.Enter) ||
                  (i = r.onInputClick) == null ||
                  i.call(r);
              else {
                if (r.state.open && r.props.showTimeSelectOnly) {
                  if (s === Q.ArrowDown || s === Q.ArrowUp) {
                    (e.preventDefault(), r.handleTimeOnlyArrowKey(s));
                    return;
                  }
                  if (s === Q.Enter) {
                    (e.preventDefault(), r.handleTimeOnlyEnterKey(e));
                    return;
                  }
                }
                if (r.state.open) {
                  if (s === Q.ArrowDown || s === Q.ArrowUp) {
                    e.preventDefault();
                    var c = r.props.showTimeSelectOnly
                        ? `.react-datepicker__time-list-item[tabindex='0']`
                        : r.props.showWeekPicker && r.props.showWeekNumbers
                          ? `.react-datepicker__week-number[tabindex="0"]`
                          : r.props.showFullMonthYearPicker ||
                              r.props.showMonthYearPicker
                            ? `.react-datepicker__month-text[tabindex="0"]`
                            : `.react-datepicker__day[tabindex="0"]`,
                      l =
                        r.calendar?.containerRef.current instanceof Element &&
                        r.calendar.containerRef.current.querySelector(c);
                    l instanceof HTMLElement && l.focus({ preventScroll: !0 });
                    return;
                  }
                  var u = U(r.state.preSelection);
                  (s === Q.Enter
                    ? (e.preventDefault(),
                      e.target.blur(),
                      r.inputOk() && r.state.lastPreSelectChange === No
                        ? (r.handleSelect(u, e),
                          !r.props.shouldCloseOnSelect && r.setPreSelection(u))
                        : r.setOpen(!1))
                    : s === Q.Escape
                      ? (e.preventDefault(),
                        e.target.blur(),
                        r.sendFocusBackToInput(),
                        r.setOpen(!1))
                      : s === Q.Tab && r.setOpen(!1),
                    r.inputOk() ||
                      (o = (a = r.props).onInputError) == null ||
                      o.call(a, { code: 1, msg: Ao }));
                }
              }
            }),
            (r.onPortalKeyDown = function (e) {
              e.key === Q.Escape &&
                (e.preventDefault(),
                r.setState({ preventFocus: !0 }, function () {
                  (r.setOpen(!1),
                    setTimeout(function () {
                      (r.setFocus(), r.setState({ preventFocus: !1 }));
                    }));
                }));
            }),
            (r.onDayKeyDown = function (e) {
              var t,
                n,
                i,
                a,
                o,
                s,
                c = r.props,
                l = c.minDate,
                u = c.maxDate,
                d = c.disabledKeyboardNavigation,
                f = c.showWeekPicker,
                p = c.shouldCloseOnSelect,
                m = c.locale,
                h = c.calendarStartDay,
                g = c.adjustDateOnChange,
                _ = c.inline;
              if (((n = (t = r.props).onKeyDown) == null || n.call(t, e), !d)) {
                var v = e.key,
                  y = e.shiftKey,
                  b = U(r.state.preSelection),
                  x = function (e, t) {
                    var n = t;
                    switch (e) {
                      case Q.ArrowRight:
                        n = f ? wt(t, 1) : Ge(t, 1);
                        break;
                      case Q.ArrowLeft:
                        n = f ? Ve(t, 1) : de(t, 1);
                        break;
                      case Q.ArrowUp:
                        n = Ve(t, 1);
                        break;
                      case Q.ArrowDown:
                        n = wt(t, 1);
                        break;
                      case Q.PageUp:
                        n = y ? _t(t, 1) : Ye(t, 1);
                        break;
                      case Q.PageDown:
                        n = y ? O(t, 1) : ut(t, 1);
                        break;
                      case Q.Home:
                        n = Li(t, m, h);
                        break;
                      case Q.End:
                        n = Ui(t);
                    }
                    return n;
                  },
                  S = function (e, t) {
                    for (var n = 40, i = e, a = !1, o = 0, s = x(e, t); !a;) {
                      if (o >= n) {
                        s = t;
                        break;
                      }
                      (l &&
                        s < l &&
                        ((i = Q.ArrowRight), (s = Y(l, r.props) ? x(i, s) : l)),
                        u &&
                          s > u &&
                          ((i = Q.ArrowLeft),
                          (s = Y(u, r.props) ? x(i, s) : u)),
                        Y(s, r.props)
                          ? ((i === Q.PageUp || i === Q.Home) &&
                              (i = Q.ArrowRight),
                            (i === Q.PageDown || i === Q.End) &&
                              (i = Q.ArrowLeft),
                            (s = x(i, s)))
                          : (a = !0),
                        o++);
                    }
                    return s;
                  };
                if (v === Q.Enter)
                  (e.preventDefault(),
                    r.handleSelect(b, e),
                    !p && r.setPreSelection(b));
                else if (v === Q.Escape)
                  (e.preventDefault(),
                    r.setOpen(!1),
                    r.inputOk() ||
                      (a = (i = r.props).onInputError) == null ||
                      a.call(i, { code: 1, msg: Ao }));
                else {
                  var C = null;
                  switch (v) {
                    case Q.ArrowLeft:
                    case Q.ArrowRight:
                    case Q.ArrowUp:
                    case Q.ArrowDown:
                    case Q.PageUp:
                    case Q.PageDown:
                    case Q.Home:
                    case Q.End:
                      C = S(v, b);
                  }
                  C
                    ? (e.preventDefault(),
                      r.setState({ lastPreSelectChange: No }),
                      g && r.setSelected(C),
                      r.setPreSelection(C),
                      _ && r.setState({ shouldFocusDayInline: !0 }))
                    : (s = (o = r.props).onInputError) == null ||
                      s.call(o, { code: 1, msg: Ao });
                }
              }
            }),
            (r.onPopperKeyDown = function (e) {
              e.key === Q.Escape &&
                (e.preventDefault(), r.sendFocusBackToInput(), r.setOpen(!1));
            }),
            (r.onClearClick = function (e) {
              (e && e.preventDefault && e.preventDefault(),
                r.sendFocusBackToInput());
              var t = r.props,
                n = t.selectsRange,
                i = t.onChange;
              (n ? i?.([null, null], e) : i?.(null, e),
                r.setState({ inputValue: null }));
            }),
            (r.clear = function () {
              r.onClearClick();
            }),
            (r.onScroll = function (e) {
              typeof r.props.closeOnScroll == `boolean` && r.props.closeOnScroll
                ? (e.target === document ||
                    e.target === document.documentElement ||
                    e.target === document.body) &&
                  r.setOpen(!1)
                : typeof r.props.closeOnScroll == `function` &&
                  r.props.closeOnScroll(e) &&
                  r.setOpen(!1);
            }),
            (r.handleMonthSelectedInChange = function (e) {
              r.setState({ monthSelectedIn: e });
            }),
            (r.renderCalendar = function () {
              return !r.props.inline && !r.isCalendarOpen()
                ? null
                : X.createElement(
                    So,
                    Z(
                      {
                        showMonthYearDropdown: void 0,
                        ref: function (e) {
                          r.calendar = e;
                        },
                      },
                      r.props,
                      r.state,
                      {
                        setOpen: r.setOpen,
                        dateFormat:
                          r.props.dateFormatCalendar ??
                          t.defaultProps.dateFormatCalendar,
                        onSelect: r.handleSelect,
                        onClickOutside: r.handleCalendarClickOutside,
                        holidays: Da(r.modifyHolidays()),
                        outsideClickIgnoreClass:
                          r.props.outsideClickIgnoreClass,
                        onDropdownFocus: r.handleDropdownFocus,
                        onTimeChange: r.handleTimeChange,
                        className: r.props.calendarClassName,
                        container: r.props.calendarContainer,
                        handleOnKeyDown: r.props.onKeyDown,
                        handleOnDayKeyDown: r.onDayKeyDown,
                        setPreSelection: r.setPreSelection,
                        dropdownMode:
                          r.props.dropdownMode ?? t.defaultProps.dropdownMode,
                        onMonthSelectedInChange: r.handleMonthSelectedInChange,
                      },
                    ),
                    r.props.children,
                  );
            }),
            (r.renderAriaLiveRegion = function () {
              var e = r.props.locale,
                n = r.props.dateFormat ?? t.defaultProps.dateFormat,
                i =
                  r.props.showTimeInput || r.props.showTimeSelect
                    ? `PPPPp`
                    : `PPPP`,
                a = r.props.selectsRange
                  ? `Selected start date: ${K(r.props.startDate, { dateFormat: i, locale: e })}. ${r.props.endDate ? `End date: ` + K(r.props.endDate, { dateFormat: i, locale: e }) : ``}`
                  : r.props.showTimeSelectOnly
                    ? `Selected time: ${K(r.props.selected, { dateFormat: n, locale: e })}`
                    : r.props.showYearPicker
                      ? `Selected year: ${K(r.props.selected, { dateFormat: `yyyy`, locale: e })}`
                      : r.props.showMonthYearPicker
                        ? `Selected month: ${K(r.props.selected, { dateFormat: `MMMM yyyy`, locale: e })}`
                        : r.props.showQuarterYearPicker
                          ? `Selected quarter: ${K(r.props.selected, { dateFormat: `yyyy, QQQ`, locale: e })}`
                          : `Selected date: ${K(r.props.selected, { dateFormat: i, locale: e })}`;
              return X.createElement(
                `span`,
                {
                  role: `alert`,
                  'aria-live': `polite`,
                  className: `react-datepicker__aria-live`,
                },
                a,
              );
            }),
            (r.renderDateInput = function () {
              var e,
                n,
                i = l(
                  r.props.className,
                  ((e = {}),
                  (e[
                    r.props.outsideClickIgnoreClass ||
                      t.defaultProps.outsideClickIgnoreClass
                  ] = r.state.open),
                  e),
                ),
                a =
                  r.props.customInput ||
                  X.createElement(`input`, { type: `text` }),
                o = r.props.customInputRef || `ref`,
                s = {},
                c = r.props[`aria-describedby`] ?? r.props.ariaDescribedBy,
                u = r.props[`aria-invalid`] ?? r.props.ariaInvalid,
                d = r.props[`aria-label`] ?? r.props.ariaLabel,
                f = r.props[`aria-labelledby`] ?? r.props.ariaLabelledBy,
                p = r.props[`aria-required`] ?? r.props.ariaRequired;
              return (
                c != null && (s[`aria-describedby`] = c),
                u != null && (s[`aria-invalid`] = u),
                d != null && (s[`aria-label`] = d),
                f != null && (s[`aria-labelledby`] = f),
                p != null && (s[`aria-required`] = p),
                (0, X.cloneElement)(
                  a,
                  Z(
                    ((n = {}),
                    (n[o] = function (e) {
                      r.input = e;
                    }),
                    (n.value = r.getInputValue()),
                    (n.onBlur = r.handleBlur),
                    (n.onChange = r.handleChange),
                    (n.onClick = r.onInputClick),
                    (n.onFocus = r.handleFocus),
                    (n.onKeyDown = r.onInputKeyDown),
                    (n.id = r.props.id),
                    (n.name = r.props.name),
                    (n.form = r.props.form),
                    (n.autoFocus = r.props.autoFocus),
                    (n.placeholder = r.props.placeholderText),
                    (n.disabled = r.props.disabled),
                    (n.autoComplete = r.props.autoComplete),
                    (n.className = l(a.props.className, i)),
                    (n.title = r.props.title),
                    (n.readOnly = r.props.readOnly),
                    (n.required = r.props.required),
                    (n.tabIndex = r.props.tabIndex),
                    n),
                    s,
                  ),
                )
              );
            }),
            (r.renderClearButton = function () {
              var e = r.props,
                t = e.isClearable,
                n = e.disabled,
                i = e.selected,
                a = e.startDate,
                o = e.endDate,
                s = e.clearButtonTitle,
                c = e.clearButtonClassName,
                u = c === void 0 ? `` : c,
                d = e.ariaLabelClose,
                f = d === void 0 ? `Close` : d,
                p = e.selectedDates,
                m = e.readOnly;
              return t &&
                !m &&
                (i != null || a != null || o != null || p?.length)
                ? X.createElement(`button`, {
                    type: `button`,
                    className: l(`react-datepicker__close-icon`, u, {
                      'react-datepicker__close-icon--disabled': n,
                    }),
                    disabled: n,
                    'aria-label': f,
                    onClick: r.onClearClick,
                    title: s,
                    tabIndex: -1,
                  })
                : null;
            }),
            (r.state = r.calcInitialState()),
            (r.preventFocusTimeout = void 0),
            r
          );
        }
        return (
          Object.defineProperty(t, 'defaultProps', {
            get: function () {
              return {
                allowSameDay: !1,
                dateFormat: `MM/dd/yyyy`,
                dateFormatCalendar: `LLLL yyyy`,
                disabled: !1,
                disabledKeyboardNavigation: !1,
                dropdownMode: `scroll`,
                preventOpenOnFocus: !1,
                monthsShown: 1,
                outsideClickIgnoreClass: bo,
                readOnly: !1,
                rangeSeparator: Xa,
                withPortal: !1,
                selectsDisabledDaysInRange: !1,
                shouldCloseOnSelect: !0,
                showTimeSelect: !1,
                showTimeInput: !1,
                showPreviousMonths: !1,
                showMonthYearPicker: !1,
                showFullMonthYearPicker: !1,
                showTwoColumnMonthYearPicker: !1,
                showFourColumnMonthYearPicker: !1,
                showYearPicker: !1,
                showQuarterYearPicker: !1,
                showWeekPicker: !1,
                strictParsing: !1,
                swapRange: !1,
                timeIntervals: 30,
                timeCaption: `Time`,
                previousMonthAriaLabel: `Previous Month`,
                previousMonthButtonLabel: `Previous Month`,
                nextMonthAriaLabel: `Next Month`,
                nextMonthButtonLabel: `Next Month`,
                previousYearAriaLabel: `Previous Year`,
                previousYearButtonLabel: `Previous Year`,
                nextYearAriaLabel: `Next Year`,
                nextYearButtonLabel: `Next Year`,
                timeInputLabel: `Time`,
                enableTabLoop: !0,
                yearItemNumber: Ya,
                focusSelectedMonth: !1,
                showPopperArrow: !0,
                excludeScrollbar: !0,
                customTimeInput: null,
                calendarStartDay: void 0,
                toggleCalendarOnIconClick: !1,
                usePointerEvent: !1,
              };
            },
            enumerable: !1,
            configurable: !0,
          }),
          (t.prototype.componentDidMount = function () {
            (window.addEventListener(`scroll`, this.onScroll, !0),
              document.addEventListener(
                `visibilitychange`,
                this.setHiddenStateOnVisibilityHidden,
              ));
          }),
          (t.prototype.componentDidUpdate = function (e, t) {
            var n, r, i, a;
            (this.props.selectsRange && Va(e.startDate, this.props.startDate)
              ? this.setPreSelection(this.props.startDate)
              : Va(e.selected, this.props.selected) &&
                this.setPreSelection(this.props.selected),
              this.state.monthSelectedIn !== void 0 &&
                e.monthsShown !== this.props.monthsShown &&
                this.setState({ monthSelectedIn: 0 }),
              this.props.selectsRange &&
                t.open === !1 &&
                this.state.open === !0 &&
                this.state.monthSelectedIn !== 0 &&
                this.setState({ monthSelectedIn: 0 }),
              e.highlightDates !== this.props.highlightDates &&
                this.setState({
                  highlightDates: Ta(this.props.highlightDates),
                }),
              !t.focused &&
                !qi(e.selected, this.props.selected) &&
                this.setState({ inputValue: null }),
              t.open !== this.state.open &&
                (t.open === !1 &&
                  this.state.open === !0 &&
                  ((r = (n = this.props).onCalendarOpen) == null || r.call(n)),
                t.open === !0 &&
                  this.state.open === !1 &&
                  ((a = (i = this.props).onCalendarClose) == null ||
                    a.call(i))));
          }),
          (t.prototype.componentWillUnmount = function () {
            (this.clearPreventFocusTimeout(),
              window.removeEventListener(`scroll`, this.onScroll, !0),
              document.removeEventListener(
                `visibilitychange`,
                this.setHiddenStateOnVisibilityHidden,
              ));
          }),
          (t.prototype.renderInputContainer = function () {
            var e = this.props,
              t = e.showIcon,
              n = e.icon,
              r = e.calendarIconClassname,
              i = e.calendarIconClassName,
              a = e.toggleCalendarOnIconClick,
              o = this.state.open;
            return (
              r &&
                console.warn(
                  `calendarIconClassname props is deprecated. should use calendarIconClassName props.`,
                ),
              X.createElement(
                `div`,
                {
                  className: `react-datepicker__input-container${t ? ` react-datepicker__view-calendar-icon` : ``}`,
                },
                t &&
                  X.createElement(
                    Co,
                    Z(
                      {
                        icon: n,
                        className: l(
                          i,
                          !i && r,
                          o && `react-datepicker-ignore-onclickoutside`,
                        ),
                      },
                      a ? { onClick: this.toggleCalendar } : null,
                    ),
                  ),
                this.state.isRenderAriaLiveMessage &&
                  this.renderAriaLiveRegion(),
                this.renderDateInput(),
                this.renderClearButton(),
              )
            );
          }),
          (t.prototype.render = function () {
            var e = this.renderCalendar();
            if (this.props.inline) return e;
            if (this.props.withPortal) {
              var t = this.state.open
                ? X.createElement(
                    Do,
                    { enableTabLoop: this.props.enableTabLoop },
                    X.createElement(
                      `div`,
                      {
                        className: `react-datepicker__portal`,
                        tabIndex: -1,
                        onKeyDown: this.onPortalKeyDown,
                      },
                      e,
                    ),
                  )
                : null;
              return (
                this.state.open &&
                  this.props.portalId &&
                  (t = X.createElement(
                    wo,
                    Z({ portalId: this.props.portalId }, this.props),
                    t,
                  )),
                X.createElement(
                  X.Fragment,
                  null,
                  this.renderInputContainer(),
                  t,
                )
              );
            }
            return X.createElement(
              ko,
              Z({}, this.props, {
                className: this.props.popperClassName,
                hidePopper: !this.isCalendarOpen(),
                targetComponent: this.renderInputContainer(),
                popperComponent: e,
                popperOnKeyDown: this.onPopperKeyDown,
                showArrow: this.props.showPopperArrow,
                monthHeaderPosition: this.props.monthHeaderPosition,
              }),
            );
          }),
          t
        );
      })(X.Component)),
      (Mo = `input`),
      (No = `navigate`));
  }))();
}
var $, Fo, Io, Lo, Ro, zo;
function Bo() {
  return (Bo = t(() => {
    (nt(),
      ($ = n(c(), 1)),
      Po(),
      d(),
      Wt(),
      i(),
      (Fo = o()),
      (Io = `dd/MM/yyyy`),
      (Lo = (e) => {
        if (typeof e != `object` || !e || !(`state` in e)) return !1;
        let { state: t } = e;
        return (
          typeof t == `object` &&
          !!t &&
          `open` in t &&
          typeof t.open == `boolean`
        );
      }),
      (Ro = (e, t) => {
        Lo(e) && (e.state.open = t);
      }),
      (zo = (e) => {
        let {
            calendarButtonTitle: t,
            containerClassName: n,
            currentDate: r,
            dateOnBlur: i,
            dateOnChange: o,
            disabled: s,
            errorMessage: c,
            hasError: l,
            inlineHelp: u,
            label: d,
            maxDate: p,
            minDate: m,
            name: h,
            placeholder: g,
            readOnly: _,
            startDate: v,
          } = e,
          [y, b] = (0, $.useState)(!1),
          [x, S] = (0, $.useState)(!1),
          [C, w] = (0, $.useState)(r ?? v ?? null),
          [T] = (0, $.useState)(() => crypto.randomUUID()),
          [E] = (0, $.useState)(() => new Date()),
          D = (0, $.useRef)(null),
          O = (0, $.useRef)(null),
          k = (0, $.useRef)(null),
          A = (0, $.useRef)(null),
          ee = r?.getTime() ?? null,
          [j, te] = (0, $.useState)(ee);
        ee !== j && (te(ee), w(r ?? null));
        let ne = l === !0 || x,
          re = () => {
            (b(!0), Ro(A.current, !0));
          },
          ie = () => {
            Ro(A.current, !1);
          },
          ae = () => {
            (b(!1), ie(), D.current?.focus());
          },
          oe = (e) => {
            (o(e), w(e), ae(), S(!D.current?.checkValidity()));
          },
          se = () => {
            (oe(E), ae());
          },
          ce = (e) => {
            i(e);
          },
          le = (e) => {
            e.key === `Escape` && (e.preventDefault(), ae());
          },
          ue = (e) => {
            e.key === ` ` || e.key === `Enter`
              ? (e.preventDefault(), (!_ || s) && re())
              : le(e);
          },
          de = $.useMemo(
            () => ({
              name: `offset`,
              options: {
                offset: (e) => {
                  let t = -53,
                    n = -48,
                    r = 0;
                  if (
                    (x && ((t += 4), (n += 3)), e.placement.includes(`bottom`))
                  ) {
                    if (D.current?.classList.contains(`is-invalid`)) {
                      let e = k.current?.clientHeight ?? 0;
                      r = t - e;
                    } else r = t;
                  } else if (e.placement.includes(`top`)) {
                    let e = O.current?.clientHeight ?? 0;
                    r = n - e;
                  }
                  return [0, r];
                },
              },
            }),
            [x],
          ),
          fe = (0, Fo.jsx)(Gt, {
            calendarButtonTitle: t ?? ``,
            calendarOnKeyDown: le,
            ...a({
              containerClassName: n,
              errorMessage: c,
              inlineHelp: u,
              label: d,
              hasError: l,
            }),
            name: h,
            handleCloseCalendar: ae,
            handleEnsureCalendarClosed: ie,
            handleOpenCalendar: re,
            forwardedControlRef: D,
            forwardedInlineHelpRef: O,
            forwardedFeedbackRef: k,
            wrapperUUID: T,
          });
        return (0, Fo.jsx)(`div`, {
          id: T,
          children: (0, Fo.jsx)(jo, {
            autoComplete: `off`,
            calendarClassName: `custom-date-picker-calendar ${ne ? `custom-calendar-focus` : ``}`,
            customInput: fe,
            dateFormat: Io,
            ...a({
              disabled: s,
              maxDate: p,
              minDate: m,
              readOnly: _,
              startDate: v,
            }),
            highlightDates: [E],
            locale: Tt,
            name: h,
            onBlur: ce,
            onChange: oe,
            onClickOutside: ae,
            onKeyDown: ue,
            open: y,
            openToDate: C ?? E,
            placeholderText: g ?? ``,
            popperModifiers: [de],
            preventOpenOnFocus: !0,
            ref: A,
            selected: C,
            strictParsing: !0,
            showPopperArrow: !1,
            children: (0, Fo.jsxs)(`div`, {
              className: `custom-calendary-container`,
              children: [
                (0, Fo.jsx)(f, {
                  'aria-label': `Close calendar`,
                  onClick: ae,
                  onKeyDown: le,
                  title: `Close calendar`,
                  type: `button`,
                  children: `Close`,
                }),
                (0, Fo.jsx)(f, {
                  'aria-label': `Select today's date`,
                  onClick: se,
                  onKeyDown: le,
                  title: `Select today's date`,
                  type: `button`,
                  children: `Today`,
                }),
              ],
            }),
          }),
        });
      }));
    try {
      ((zo.displayName = `CustomDatePicker`),
        (zo.__docgenInfo = {
          description: `Provides a date picker with a text input and calendar trigger.`,
          displayName: `CustomDatePicker`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/CustomDatePicker.tsx`,
          methods: [],
          props: {
            dateOnBlur: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                  name: `CustomDatePickerProps`,
                },
              ],
              description: ``,
              name: `dateOnBlur`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                name: `CustomDatePickerProps`,
              },
              required: !0,
              tags: {},
              type: { name: `FocusEventHandler` },
            },
            dateOnChange: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                  name: `CustomDatePickerProps`,
                },
              ],
              description: ``,
              name: `dateOnChange`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                name: `CustomDatePickerProps`,
              },
              required: !0,
              tags: {},
              type: {
                name: `(date: string | Date | null) => void | Promise<void>`,
              },
            },
            calendarButtonTitle: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                  name: `DatePickerProps`,
                },
              ],
              description: ``,
              name: `calendarButtonTitle`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                name: `DatePickerProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            containerClassName: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                  name: `DatePickerProps`,
                },
              ],
              description: ``,
              name: `containerClassName`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                name: `DatePickerProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            currentDate: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                  name: `DatePickerProps`,
                },
              ],
              description: ``,
              name: `currentDate`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                name: `DatePickerProps`,
              },
              required: !1,
              tags: {},
              type: { name: `Date | null | undefined` },
            },
            disabled: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                  name: `DatePickerProps`,
                },
              ],
              description: ``,
              name: `disabled`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                name: `DatePickerProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            errorMessage: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                  name: `DatePickerProps`,
                },
              ],
              description: ``,
              name: `errorMessage`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                name: `DatePickerProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            hasError: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                  name: `DatePickerProps`,
                },
              ],
              description: ``,
              name: `hasError`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                name: `DatePickerProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            id: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                  name: `DatePickerProps`,
                },
              ],
              description: ``,
              name: `id`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                name: `DatePickerProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            inlineHelp: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                  name: `DatePickerProps`,
                },
              ],
              description: ``,
              name: `inlineHelp`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                name: `DatePickerProps`,
              },
              required: !1,
              tags: {},
              type: { name: `ReactNode` },
            },
            isSummary: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                  name: `DatePickerProps`,
                },
              ],
              description: ``,
              name: `isSummary`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                name: `DatePickerProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            label: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                  name: `DatePickerProps`,
                },
              ],
              description: ``,
              name: `label`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                name: `DatePickerProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            maxDate: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                  name: `DatePickerProps`,
                },
              ],
              description: ``,
              name: `maxDate`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                name: `DatePickerProps`,
              },
              required: !1,
              tags: {},
              type: { name: `Date | undefined` },
            },
            minDate: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                  name: `DatePickerProps`,
                },
              ],
              description: ``,
              name: `minDate`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                name: `DatePickerProps`,
              },
              required: !1,
              tags: {},
              type: { name: `Date | undefined` },
            },
            name: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                  name: `DatePickerProps`,
                },
              ],
              description: ``,
              name: `name`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                name: `DatePickerProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            placeholder: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                  name: `DatePickerProps`,
                },
              ],
              description: ``,
              name: `placeholder`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                name: `DatePickerProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            readOnly: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                  name: `DatePickerProps`,
                },
              ],
              description: ``,
              name: `readOnly`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                name: `DatePickerProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            startDate: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                  name: `DatePickerProps`,
                },
              ],
              description: ``,
              name: `startDate`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfDatePicker/types.ts`,
                name: `DatePickerProps`,
              },
              required: !1,
              tags: {},
              type: { name: `Date | null | undefined` },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
export { Bo as n, zo as t };
