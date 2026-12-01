'use client';
import { n as e, o as t } from './rolldown-runtime-DDwgbJsN.js';
import { v as n, y as r } from './react-runtime-CRRwjgl8.js';
import { T as i, w as a } from './ui-CQTUr4_P.js';
function o(...e) {
  return (...t) => {
    for (let n of e) typeof n == `function` && n(...t);
  };
}
function s() {
  return (s = e(() => {}))();
}
var c, l;
function u() {
  return (u = e(() => {
    ((c = t(r(), 1)),
      (l = typeof document < `u` ? c.useLayoutEffect : () => {}));
  }))();
}
function d(e) {
  let [t, n] = (0, f.useState)(e),
    r = (0, f.useRef)(t),
    i = (0, f.useRef)(null),
    a = (0, f.useRef)(() => {
      if (!i.current) return;
      let e = i.current.next();
      e.done
        ? (i.current = null)
        : r.current === e.value
          ? a.current()
          : n(e.value);
    });
  return (
    l(() => {
      ((r.current = t), i.current && a.current());
    }),
    [
      t,
      (0, f.useCallback)(
        (e) => {
          ((i.current = e(r.current)), a.current());
        },
        [a],
      ),
    ]
  );
}
var f;
function p() {
  return (p = e(() => {
    (u(), (f = r()));
  }))();
}
function ee(e) {
  let [t, n] = (0, m.useState)(e),
    r = (0, m.useRef)(null),
    i = a(t),
    o = (0, m.useRef)(null),
    s = v.get(o);
  if (
    (_ &&
      s !== i &&
      (s != null && _.unregister(o), _.register(o, i, o), v.set(o, i)),
    h)
  ) {
    let e = g.get(i);
    e && !e.includes(r) ? e.push(r) : g.set(i, [r]);
  }
  return (
    l(() => {
      let e = i;
      return () => {
        (_ && (_.unregister(o), v.delete(o)), g.delete(e));
      };
    }, [i]),
    (0, m.useEffect)(() => {
      let e = r.current;
      return (
        e && n(e),
        () => {
          e && (r.current = null);
        }
      );
    }),
    i
  );
}
function te(e, t) {
  if (e === t) return e;
  let n = g.get(e);
  if (n) return (n.forEach((e) => (e.current = t)), t);
  let r = g.get(t);
  return r ? (r.forEach((t) => (t.current = e)), e) : t;
}
function ne(e = []) {
  let t = ee(),
    [n, r] = d(t),
    i = (0, m.useCallback)(() => {
      r(function* () {
        (yield t, yield document.getElementById(t) ? t : void 0);
      });
    }, [t, r]);
  return (l(i, [t, i, ...e]), n);
}
var m, h, g, _, v;
function y() {
  return (y = e(() => {
    (u(),
      i(),
      p(),
      (m = r()),
      (h = !!(
        typeof window < `u` &&
        window.document &&
        window.document.createElement
      )),
      (g = new Map()),
      typeof FinalizationRegistry < `u` &&
        (_ = new FinalizationRegistry((e) => {
          g.delete(e);
        })),
      (v = new WeakMap()));
  }))();
}
function b(...e) {
  return e.length === 1 && e[0]
    ? e[0]
    : (t) => {
        let n = !1,
          r = e.map((e) => {
            let r = re(e, t);
            return ((n ||= typeof r == `function`), r);
          });
        if (n)
          return () => {
            r.forEach((t, n) => {
              typeof t == `function` ? t() : re(e[n], null);
            });
          };
      };
}
function re(e, t) {
  if (typeof e == `function`) return e(t);
  e != null && (e.current = t);
}
function x(e) {
  var t,
    n,
    r = ``;
  if (typeof e == `string` || typeof e == `number`) r += e;
  else if (typeof e == `object`) {
    if (Array.isArray(e)) {
      var i = e.length;
      for (t = 0; t < i; t++)
        e[t] && (n = x(e[t])) && (r && (r += ` `), (r += n));
    } else for (n in e) e[n] && (r && (r += ` `), (r += n));
  }
  return r;
}
function ie() {
  for (var e, t, n = 0, r = ``, i = arguments.length; n < i; n++)
    (e = arguments[n]) && (t = x(e)) && (r && (r += ` `), (r += t));
  return r;
}
function S() {
  return (S = e(() => {}))();
}
function C(...e) {
  let t = { ...e[0] };
  for (let n = 1; n < e.length; n++) {
    let r = e[n];
    for (let e in r) {
      let n = t[e],
        i = r[e];
      typeof n == `function` &&
      typeof i == `function` &&
      e[0] === `o` &&
      e[1] === `n` &&
      e.charCodeAt(2) >= 65 &&
      e.charCodeAt(2) <= 90
        ? (t[e] = o(n, i))
        : (e === `className` || e === `UNSAFE_className`) &&
            typeof n == `string` &&
            typeof i == `string`
          ? (t[e] = ie(n, i))
          : e === `id` && n && i
            ? (t.id = te(n, i))
            : e === `ref` && n && i
              ? (t.ref = b(n, i))
              : (t[e] = i === void 0 ? n : i);
    }
  }
  return t;
}
function w() {
  return (w = e(() => {
    (y(), S());
  }))();
}
function ae(e) {
  let t = (0, T.useRef)(null),
    n = (0, T.useRef)(void 0),
    r = (0, T.useCallback)(
      (t) => {
        if (typeof e == `function`) {
          let n = e,
            r = n(t);
          return () => {
            typeof r == `function` ? r() : n(null);
          };
        }
        if (e)
          return (
            (e.current = t),
            () => {
              e.current = null;
            }
          );
      },
      [e],
    );
  return (0, T.useMemo)(
    () => ({
      get current() {
        return t.current;
      },
      set current(e) {
        ((t.current = e),
          (n.current &&= (n.current(), void 0)),
          e != null && (n.current = r(e)));
      },
    }),
    [r],
  );
}
var T;
function oe() {
  return (oe = e(() => {
    T = r();
  }))();
}
function se({ values: e, children: t }) {
  for (let [n, r] of e) t = E.createElement(n.Provider, { value: r }, t);
  return t;
}
function ce(e) {
  let {
    className: t,
    style: n,
    children: r,
    defaultClassName: i,
    defaultChildren: a,
    defaultStyle: o,
    values: s,
    render: c,
  } = e;
  return (0, E.useMemo)(() => {
    let e, l, u;
    return (
      (e = typeof t == `function` ? t({ ...s, defaultClassName: i }) : t),
      (l = typeof n == `function` ? n({ ...s, defaultStyle: o || {} }) : n),
      (u = typeof r == `function` ? r({ ...s, defaultChildren: a }) : (r ?? a)),
      {
        className: e ?? i,
        style: l || o ? { ...o, ...l } : void 0,
        children: u ?? a,
        'data-rac': ``,
        render: c ? (e) => c(e, s) : void 0,
      }
    );
  }, [t, n, r, i, a, o, s, c]);
}
function le(e, t) {
  let n = (0, E.useContext)(e);
  if (t === null) return null;
  if (n && typeof n == `object` && `slots` in n && n.slots) {
    let e = t || me;
    if (!n.slots[e]) {
      let e = new Intl.ListFormat().format(
          Object.keys(n.slots).map((e) => `"${e}"`),
        ),
        r = t ? `Invalid slot "${t}".` : `A slot prop is required.`;
      throw Error(`${r} Valid slot names are ${e}.`);
    }
    return n.slots[e];
  }
  return n;
}
function ue(e, t, n) {
  let { ref: r, ...i } = le(n, e.slot) || {},
    a = ae((0, E.useMemo)(() => b(t, r), [t, r])),
    o = C(i, e);
  return (
    `style` in i &&
      i.style &&
      `style` in e &&
      e.style &&
      (o.style =
        typeof i.style == `function` || typeof e.style == `function`
          ? (t) => {
              let n = typeof i.style == `function` ? i.style(t) : i.style,
                r = { ...t.defaultStyle, ...n },
                a =
                  typeof e.style == `function`
                    ? e.style({ ...t, defaultStyle: r })
                    : e.style;
              return { ...r, ...a };
            }
          : { ...i.style, ...e.style }),
    [o, a]
  );
}
function de(e = !0) {
  let [t, n] = (0, E.useState)(e),
    r = (0, E.useRef)(!1),
    i = (0, E.useCallback)((e) => {
      ((r.current = !0), n(!!e));
    }, []);
  return (
    l(() => {
      r.current || n(!1);
    }, []),
    [i, t]
  );
}
function fe(e) {
  let t = /^(data-.*)$/,
    n = {};
  for (let r in e) t.test(r) || (n[r] = e[r]);
  return n;
}
function pe(e, t, n) {
  let { render: r, ...i } = t,
    a = (0, E.useRef)(null),
    o = (0, E.useMemo)(() => b(n, a), [n, a]);
  l(() => {}, [e, r]);
  let s = { ...i, ref: o };
  return r ? r(s, void 0) : E.createElement(e, s);
}
var E, me, he, ge;
function _e() {
  return (_e = e(() => {
    (w(),
      (E = t(r(), 1)),
      u(),
      oe(),
      (me = Symbol(`default`)),
      (he = {}),
      (ge = new Proxy(
        {},
        {
          get(e, t) {
            if (typeof t != `string`) return;
            let n = he[t];
            return (
              n || ((n = (0, E.forwardRef)(pe.bind(null, t))), (he[t] = n)), n
            );
          },
        },
      )));
  }))();
}
function D(e) {
  e.focus({ preventScroll: !0 });
}
function ve() {
  return (ve = e(() => {}))();
}
function ye(e) {
  return (
    typeof e == `object` &&
    !!e &&
    `nodeType` in e &&
    typeof e.nodeType == `number`
  );
}
function be(e) {
  return typeof e == `object` && !!e && `window` in e && e.window === e;
}
function xe(e) {
  return ye(e) && e.nodeType === 9;
}
function Se(e) {
  return ye(e) && e.nodeType === 11 && `host` in e;
}
function Ce(e, t, n, r) {
  if (n == null || e == null) return () => {};
  let i = Array.isArray(e) ? e : [e];
  for (let e of i) e.addEventListener(t, n, r);
  return () => {
    for (let e of i) e.removeEventListener(t, n, r);
  };
}
function we(e, t, n, r) {
  if (e == null) return () => {};
  let i = [],
    a = Array.isArray(e) ? e : [e];
  for (let e of a) {
    let a = e.style.getPropertyValue(t),
      o = e.style.getPropertyPriority(t);
    (e.style.setProperty(t, n, r),
      i.unshift(() => {
        a ? e.style.setProperty(t, a, o) : e.style.removeProperty(t);
      }));
  }
  return () => {
    for (let e of i) e();
  };
}
var O, k;
function A() {
  return (A = e(() => {
    ((O = (e) =>
      be(e)
        ? e.document
        : xe(e)
          ? e
          : (e?.ownerDocument ?? (typeof document < `u` ? document : void 0))),
      (k = (e) =>
        O(e)?.defaultView ?? (typeof window < `u` ? window : void 0)));
  }))();
}
function Te() {
  return Ee;
}
var Ee;
function De() {
  return (De = e(() => {
    Ee = !1;
  }))();
}
function j(e, t) {
  if (!Te()) return t && e ? e.contains(t) : !1;
  if (!e || !t) return !1;
  let n = t;
  for (; n != null;) {
    if (n === e) return !0;
    n =
      typeof n.assignedElements != `function` && n.assignedSlot?.parentNode
        ? n.assignedSlot.parentNode
        : Se(n)
          ? n.host
          : n.parentNode;
  }
  return !1;
}
function M(e) {
  if (Te() && e.target instanceof Element && e.target.shadowRoot) {
    if (`composedPath` in e) return e.composedPath()[0] ?? null;
    if (`composedPath` in e.nativeEvent)
      return e.nativeEvent.composedPath()[0] ?? null;
  }
  return e.target;
}
function Oe(e, t) {
  if (t === null) return [];
  t ??= k(e);
  let n = [t];
  if (!Te() || !e || e === t) return n;
  let r = `getRootNode` in t ? t.getRootNode() : null,
    i = e.getRootNode() ?? null;
  for (; Se(i) && i !== r;) (n.push(i), (i = i.host.getRootNode()));
  return n;
}
function ke(e) {
  if (!e) return !1;
  let t = e.getRootNode(),
    n = k(e);
  if (!(t instanceof n.Document || t instanceof n.ShadowRoot)) return !1;
  let r = t.activeElement;
  return r != null && e.contains(r);
}
var N;
function P() {
  return (P = e(() => {
    (A(),
      De(),
      (N = (e = document) => {
        if (!Te()) return e.activeElement;
        let t = e.activeElement;
        for (; t && `shadowRoot` in t && t.shadowRoot?.activeElement;)
          t = t.shadowRoot.activeElement;
        return t;
      }));
  }))();
}
function Ae(e) {
  let t = k(e);
  if (!(e instanceof t.HTMLElement) && !(e instanceof t.SVGElement)) return !1;
  let { display: n, visibility: r } = e.style,
    i = n !== `none` && r !== `hidden` && r !== `collapse`;
  if (i) {
    let { getComputedStyle: t } = k(e),
      { display: n, visibility: r } = t(e);
    i = n !== `none` && r !== `hidden` && r !== `collapse`;
  }
  return i;
}
function je(e, t) {
  return (
    !e.hasAttribute(`hidden`) &&
    !e.hasAttribute(`data-react-aria-prevent-focus`) &&
    (e.nodeName === `DETAILS` && t && t.nodeName !== `SUMMARY`
      ? e.hasAttribute(`open`)
      : !0)
  );
}
function Me(e, t) {
  return Ne
    ? e.checkVisibility({ visibilityProperty: !0 }) &&
        !e.closest(`[data-react-aria-prevent-focus]`)
    : e.nodeName !== `#comment` &&
        Ae(e) &&
        je(e, t) &&
        (!e.parentElement || Me(e.parentElement, e));
}
var Ne;
function Pe() {
  return (Pe = e(() => {
    (A(),
      (Ne = typeof Element < `u` && `checkVisibility` in Element.prototype));
  }))();
}
function Fe(e, t) {
  return e.matches(ze) && !Le(e) && (t?.skipVisibilityCheck || Me(e));
}
function Ie(e) {
  return e.matches(Be) && Me(e) && !Le(e);
}
function Le(e) {
  let t = e;
  for (; t != null;) {
    if (t instanceof k(t).HTMLElement && t.inert) return !0;
    t = t.parentElement;
  }
  return !1;
}
var Re, ze, Be;
function Ve() {
  return (Ve = e(() => {
    (A(),
      Pe(),
      (Re = [
        `input:not([disabled]):not([type=hidden])`,
        `select:not([disabled])`,
        `textarea:not([disabled])`,
        `button:not([disabled])`,
        `a[href]`,
        `area[href]`,
        `summary`,
        `iframe`,
        `object`,
        `embed`,
        `audio[controls]`,
        `video[controls]`,
        `[contenteditable]:not([contenteditable^="false"])`,
        `permission`,
      ]),
      (ze =
        Re.join(`:not([hidden]),`) +
        `,[tabindex]:not([disabled]):not([hidden])`),
      Re.push(`[tabindex]:not([tabindex="-1"]):not([disabled])`),
      (Be = Re.join(`:not([hidden]):not([tabindex="-1"]),`)));
  }))();
}
function He(e) {
  let t = e;
  return (
    (t.nativeEvent = e),
    (t.isDefaultPrevented = () => t.defaultPrevented),
    (t.isPropagationStopped = () => t.cancelBubble),
    (t.persist = () => {}),
    t
  );
}
function Ue(e, t) {
  (Object.defineProperty(e, 'target', { value: t }),
    Object.defineProperty(e, 'currentTarget', { value: t }));
}
function We(e) {
  let t = (0, Ke.useRef)({ isFocused: !1, observer: null });
  return (
    l(() => {
      let e = t.current;
      return () => {
        e.observer &&= (e.observer.disconnect(), null);
      };
    }, []),
    (0, Ke.useCallback)(
      (n) => {
        let r = M(n);
        if (
          r instanceof HTMLButtonElement ||
          r instanceof HTMLInputElement ||
          r instanceof HTMLTextAreaElement ||
          r instanceof HTMLSelectElement
        ) {
          t.current.isFocused = !0;
          let n = r;
          (n.addEventListener(
            `focusout`,
            (r) => {
              if (((t.current.isFocused = !1), n.disabled)) {
                let t = He(r);
                e?.(t);
              }
              t.current.observer &&
                (t.current.observer.disconnect(), (t.current.observer = null));
            },
            { once: !0 },
          ),
            (t.current.observer = new MutationObserver(() => {
              if (t.current.isFocused && n.disabled) {
                t.current.observer?.disconnect();
                let e = n === N() ? null : N();
                (n.dispatchEvent(new FocusEvent(`blur`, { relatedTarget: e })),
                  n.dispatchEvent(
                    new FocusEvent(`focusout`, {
                      bubbles: !0,
                      relatedTarget: e,
                    }),
                  ));
              }
            })),
            t.current.observer.observe(n, {
              attributes: !0,
              attributeFilter: [`disabled`],
            }));
        }
      },
      [e],
    )
  );
}
function Ge(e) {
  for (; e && !Fe(e, { skipVisibilityCheck: !0 });) e = e.parentElement;
  let t = k(e),
    n = N(t.document);
  if (!n || n === e) return;
  let r = e?.getRootNode(),
    i = r != null && Se(r) ? r : k(e),
    a = (t) => t === e || (ye(t) && j(e, t)),
    o = (e) => e === n || (n != null && ye(e) && j(n, e));
  qe = !0;
  let s = !1,
    c = (e) => {
      (o(M(e)) || s) && e.stopImmediatePropagation();
    },
    l = (t) => {
      (o(M(t)) || s) &&
        (t.stopImmediatePropagation(), !e && !s && ((s = !0), D(n), f()));
    },
    u = (e) => {
      (a(M(e)) || s) && e.stopImmediatePropagation();
    },
    d = (e) => {
      (a(M(e)) || s) &&
        (e.stopImmediatePropagation(), s || ((s = !0), D(n), f()));
    };
  (i.addEventListener(`blur`, c, !0),
    i.addEventListener(`focusout`, l, !0),
    i.addEventListener(`focusin`, d, !0),
    i.addEventListener(`focus`, u, !0));
  let f = () => {
      (cancelAnimationFrame(p),
        i.removeEventListener(`blur`, c, !0),
        i.removeEventListener(`focusout`, l, !0),
        i.removeEventListener(`focusin`, d, !0),
        i.removeEventListener(`focus`, u, !0),
        (qe = !1),
        (s = !1));
    },
    p = requestAnimationFrame(f);
  return f;
}
var Ke, qe;
function Je() {
  return (Je = e(() => {
    (P(), A(), Ve(), u(), (Ke = r()), (qe = !1));
  }))();
}
function Ye(e) {
  if (typeof window > `u` || window.navigator == null) return !1;
  let t = window.navigator.userAgentData?.brands;
  return (
    (Array.isArray(t) && t.some((t) => e.test(t.brand))) ||
    e.test(window.navigator.userAgent)
  );
}
function Xe(e) {
  return (
    typeof window < `u` &&
    window.navigator != null &&
    e.test(
      window.navigator.userAgentData?.platform || window.navigator.platform,
    )
  );
}
function F(e) {
  let t = null;
  return () => ((t ??= e()), t);
}
var I, Ze, Qe, L, $e, et, tt, R;
function z() {
  return (z = e(() => {
    ((I = F(function () {
      return Xe(/^Mac/i);
    })),
      (Ze = F(function () {
        return Xe(/^iPhone/i);
      })),
      (Qe = F(function () {
        return Xe(/^iPad/i) || (I() && navigator.maxTouchPoints > 1);
      })),
      (L = F(function () {
        return Ze() || Qe();
      })),
      ($e = F(function () {
        return I() || L();
      })),
      (et = F(function () {
        return Ye(/AppleWebKit/i) && (L() || !tt());
      })),
      (tt = F(function () {
        return Ye(/Chrome|CriOS|CrMo/i);
      })),
      (R = F(function () {
        return Ye(/Android/i);
      })));
  }))();
}
function nt(e) {
  return e.pointerType === `` && e.isTrusted
    ? !0
    : R() && e.pointerType
      ? e.type === `click` && e.buttons === 1
      : e.detail === 0 && !e.pointerType;
}
function rt(e) {
  return (
    (!R() && e.width === 0 && e.height === 0) ||
    (R() &&
      e.width === 1 &&
      e.height === 1 &&
      e.pressure === 0 &&
      e.detail === 0 &&
      e.pointerType === `mouse`)
  );
}
function it() {
  return (it = e(() => {
    z();
  }))();
}
function at() {
  return (0, dt.useContext)(ft);
}
function ot(e, t) {
  let n = e.getAttribute(`target`);
  return (
    (!n || n === `_self`) &&
    e.origin === location.origin &&
    !e.hasAttribute(`download`) &&
    !t.metaKey &&
    !t.ctrlKey &&
    !t.altKey &&
    !t.shiftKey
  );
}
function B(e, t, n = !0) {
  let { metaKey: r, ctrlKey: i, altKey: a, shiftKey: o } = t,
    s =
      et() && I() && !Qe()
        ? new KeyboardEvent(`keydown`, {
            keyIdentifier: `Enter`,
            metaKey: r,
            ctrlKey: i,
            altKey: a,
            shiftKey: o,
          })
        : new MouseEvent(`click`, {
            metaKey: r,
            ctrlKey: i,
            altKey: a,
            shiftKey: o,
            detail: 1,
            bubbles: !0,
            cancelable: !0,
          });
  ((B.isOpening = n), D(e), e.dispatchEvent(s), (B.isOpening = !1));
}
function st(e, t) {
  if (e instanceof HTMLAnchorElement) t(e);
  else if (e.hasAttribute(`data-href`)) {
    let n = document.createElement(`a`);
    ((n.href = e.getAttribute(`data-href`)),
      e.hasAttribute(`data-target`) &&
        (n.target = e.getAttribute(`data-target`)),
      e.hasAttribute(`data-rel`) && (n.rel = e.getAttribute(`data-rel`)),
      e.hasAttribute(`data-download`) &&
        (n.download = e.getAttribute(`data-download`)),
      e.hasAttribute(`data-ping`) && (n.ping = e.getAttribute(`data-ping`)),
      e.hasAttribute(`data-referrer-policy`) &&
        (n.referrerPolicy = e.getAttribute(`data-referrer-policy`)),
      e.appendChild(n),
      t(n),
      e.removeChild(n));
  }
}
function ct(e, t) {
  st(e, (e) => B(e, t));
}
function lt(e) {
  let t = at().useHref(e?.href ?? ``),
    n = {};
  if (e)
    for (let r of [
      `href`,
      `target`,
      `rel`,
      `download`,
      `ping`,
      `referrerPolicy`,
    ])
      r in e && e[r] !== void 0 && (n[r] = r === `href` ? t : e[r]);
  return n;
}
function ut(e, t, n, r) {
  !t.isNative &&
    e.currentTarget instanceof HTMLAnchorElement &&
    e.currentTarget.href &&
    !e.isDefaultPrevented() &&
    ot(e.currentTarget, e) &&
    n &&
    (e.preventDefault(), t.open(e.currentTarget, e, n, r));
}
var dt, ft;
function pt() {
  return (pt = e(() => {
    (z(),
      (dt = t(r(), 1)),
      (ft = (0, dt.createContext)({
        isNative: !0,
        open: ct,
        useHref: (e) => e,
      })),
      (B.isOpening = !1));
  }))();
}
function mt(e, t) {
  for (let n of kt) n(e, t);
}
function ht(e) {
  return !(
    e.metaKey ||
    (!I() && e.altKey) ||
    e.ctrlKey ||
    e.key === `Control` ||
    e.key === `Shift` ||
    e.key === `Meta`
  );
}
function gt(e) {
  ((G = !0),
    !B.isOpening &&
      ht(e) &&
      ((H = `keyboard`), (U = `keyboard`), mt(`keyboard`, e)));
}
function V(e) {
  ((H = `pointer`),
    (U = `pointerType` in e ? e.pointerType : `mouse`),
    (e.type === `mousedown` || e.type === `pointerdown`) &&
      ((G = !0), mt(`pointer`, e)));
}
function _t(e) {
  !B.isOpening && nt(e) && ((G = !0), (H = `virtual`), (U = `virtual`));
}
function vt(e) {
  if (qe) return;
  let t = M(e),
    n = k(t),
    r = O(t);
  t === n
    ? (At = !0)
    : t !== r &&
      e.isTrusted &&
      (!G && !At && ((H = `virtual`), (U = `virtual`), mt(`virtual`, e)),
      (G = !1),
      (At = !1));
}
function yt() {
  qe || ((G = !1), (At = !0));
}
function bt(e) {
  let t = N(O(M(e)));
  queueMicrotask(() => {
    N(O(M(e))) !== t && Tt(`keyboard`);
  });
}
function xt(e) {
  if (typeof window > `u` || typeof document > `u`) return;
  let t = k(e),
    n = O(e);
  if (W.get(t)) return;
  let r = t.HTMLElement.prototype.focus;
  (Reflect.defineProperty(t.HTMLElement.prototype, 'focus', {
    configurable: !0,
    writable: !0,
    value: function () {
      ((G = !0), r.apply(this, arguments));
    },
  }),
    n.addEventListener(`keydown`, gt, !0),
    n.addEventListener(`keyup`, gt, !0),
    n.addEventListener(`click`, _t, !0),
    n.addEventListener(`invalid`, bt, !0),
    t.addEventListener(`focus`, vt, !0),
    t.addEventListener(`blur`, yt, !1),
    typeof PointerEvent < `u` &&
      (n.addEventListener(`pointerdown`, V, !0),
      n.addEventListener(`pointermove`, V, !0),
      n.addEventListener(`pointerup`, V, !0)),
    t.addEventListener(
      `beforeunload`,
      () => {
        Mt(e);
      },
      { once: !0 },
    ),
    W.set(t, { focus: r }));
}
function St(e) {
  let t = O(e),
    n;
  return (
    t.readyState === `loading`
      ? ((n = () => {
          xt(e);
        }),
        t.addEventListener(`DOMContentLoaded`, n))
      : xt(e),
    () => Mt(e, n)
  );
}
function Ct() {
  return H !== `pointer`;
}
function wt() {
  return H;
}
function Tt(e) {
  ((H = e), (U = e === `pointer` ? `mouse` : e), mt(e, null));
}
function Et(e, t, n) {
  let r = n ? M(n) : void 0,
    i = O(r),
    a = k(r),
    o = a === void 0 ? HTMLInputElement : a.HTMLInputElement,
    s = a === void 0 ? HTMLTextAreaElement : a.HTMLTextAreaElement,
    c = a === void 0 ? HTMLElement : a.HTMLElement,
    l = a === void 0 ? KeyboardEvent : a.KeyboardEvent,
    u = N(i);
  return (
    (e =
      e ||
      (u instanceof o && !Nt.has(u.type)) ||
      u instanceof s ||
      (u instanceof c && u.isContentEditable)),
    !(e && t === `keyboard` && n instanceof l && !jt[n.key])
  );
}
function Dt(e, t, n) {
  (xt(),
    (0, Ot.useEffect)(() => {
      if (n?.enabled === !1) return;
      let t = (t, r) => {
        Et(!!n?.isTextInput, t, r) && e(Ct());
      };
      return (
        kt.add(t),
        () => {
          kt.delete(t);
        }
      );
    }, t));
}
var Ot, H, U, kt, W, G, At, jt, Mt, Nt;
function Pt() {
  return (Pt = e(() => {
    (P(),
      A(),
      Je(),
      z(),
      it(),
      pt(),
      (Ot = r()),
      (H = null),
      (kt = new Set()),
      (W = new Map()),
      (G = !1),
      (At = !1),
      (jt = { Tab: !0, Escape: !0 }),
      (Mt = (e, t) => {
        let n = k(e),
          r = O(e);
        (t && r.removeEventListener(`DOMContentLoaded`, t),
          W.has(n) &&
            (Reflect.defineProperty(n.HTMLElement.prototype, 'focus', {
              configurable: !0,
              writable: !0,
              value: W.get(n).focus,
            }),
            r.removeEventListener(`keydown`, gt, !0),
            r.removeEventListener(`keyup`, gt, !0),
            r.removeEventListener(`click`, _t, !0),
            r.removeEventListener(`invalid`, bt, !0),
            n.removeEventListener(`focus`, vt, !0),
            n.removeEventListener(`blur`, yt, !1),
            typeof PointerEvent < `u` &&
              (r.removeEventListener(`pointerdown`, V, !0),
              r.removeEventListener(`pointermove`, V, !0),
              r.removeEventListener(`pointerup`, V, !0)),
            W.delete(n)));
      }),
      typeof document < `u` && St(),
      (Nt = new Set([
        `checkbox`,
        `radio`,
        `range`,
        `color`,
        `file`,
        `image`,
        `button`,
        `submit`,
        `reset`,
      ])));
  }))();
}
function Ft(e) {
  return `propertyName` in e;
}
function It(e) {
  let t = M(e);
  if (!Ft(e) || !t) return;
  let n = K.get(t);
  (n ||
    ((n = new Set()),
    K.set(t, n),
    t.addEventListener(`transitioncancel`, Lt, { once: !0 })),
    n.add(e.propertyName));
}
function Lt(e) {
  let t = M(e);
  if (!Ft(e) || !t) return;
  let n = K.get(t);
  if (
    n &&
    (n.delete(e.propertyName),
    n.size === 0 &&
      (t.removeEventListener(`transitioncancel`, Lt), K.delete(t)),
    K.size === 0)
  )
    for (let e of Vt) (e(!0), Vt.delete(e));
}
function Rt() {
  (Ce(document, `transitionrun`, It), Ce(document, `transitionend`, Lt));
}
function zt() {
  for (let [e] of K) `isConnected` in e && !e.isConnected && K.delete(e);
}
function Bt(e) {
  let t = window.requestAnimationFrame(() => {
    if ((zt(), K.size === 0)) return e(!1);
    Vt.add(e);
  });
  return () => {
    (window.cancelAnimationFrame(t), Vt.delete(e));
  };
}
var K, Vt;
function Ht() {
  return (Ht = e(() => {
    (A(),
      P(),
      (K = new Map()),
      (Vt = new Set()),
      typeof document < `u` &&
        (document.readyState === `loading`
          ? Ce(document, `DOMContentLoaded`, Rt)
          : Rt()));
  }))();
}
function Ut(e) {
  if (!e.isConnected) return;
  let t = O(e);
  if (wt() === `virtual`) {
    let n = N(t);
    Bt(() => {
      let r = N(t);
      (r === n || r === t.body) && e.isConnected && D(e);
    });
  } else D(e);
}
function Wt() {
  return (Wt = e(() => {
    (P(), Pt(), A(), Ht());
  }))();
}
function Gt(e) {
  let { isDisabled: t, onFocus: n, onBlur: r, onFocusChange: i } = e,
    a = (0, Kt.useCallback)(
      (e) => {
        if (M(e) === e.currentTarget) return (r && r(e), i && i(!1), !0);
      },
      [r, i],
    ),
    o = We(a),
    s = (0, Kt.useCallback)(
      (e) => {
        let t = M(e),
          r = O(t),
          a = r ? N(r) : N();
        t === e.currentTarget && t === a && (n && n(e), i && i(!0), o(e));
      },
      [i, n, o],
    );
  return {
    focusProps: {
      onFocus: !t && (n || i || r) ? s : void 0,
      onBlur: !t && (r || i) ? a : void 0,
    },
  };
}
var Kt;
function qt() {
  return (qt = e(() => {
    (P(), A(), Je(), (Kt = r()));
  }))();
}
function Jt(e) {
  if (e)
    return (t) => {
      let n = !0;
      (e({
        ...t,
        preventDefault() {
          t.preventDefault();
        },
        isDefaultPrevented() {
          return t.isDefaultPrevented();
        },
        stopPropagation() {
          n = !0;
        },
        continuePropagation() {
          ((n = !1),
            typeof t.continuePropagation == `function` &&
              t.continuePropagation());
        },
        isPropagationStopped() {
          return n;
        },
      }),
        n &&
          !(
            typeof t.isPropagationStopped == `function` &&
            t.isPropagationStopped()
          ) &&
          t.stopPropagation());
    };
}
function Yt(e) {
  let t = new Set();
  return (
    e.alt && t.add(`Alt`),
    e.shift && t.add(`Shift`),
    e.ctrl && t.add(`Control`),
    e.meta && t.add(`Meta`),
    e.mod && t.add(I() ? `Meta` : `Control`),
    t
  );
}
function Xt(e) {
  let t = new Set();
  return (
    e.altKey && t.add(`Alt`),
    e.ctrlKey && t.add(`Control`),
    e.metaKey && t.add(`Meta`),
    e.shiftKey && t.add(`Shift`),
    t
  );
}
function Zt(e) {
  return on.filter((t) => e.has(t));
}
function Qt(e) {
  let t = e.split(`+`).reduce(
    (e, t) => {
      let n = t.toLowerCase();
      return (
        an.has(n)
          ? n === `shift`
            ? (e.shift = !0)
            : n === `alt`
              ? (e.alt = !0)
              : n === `control`
                ? (e.ctrl = !0)
                : n === `meta`
                  ? (e.meta = !0)
                  : n === `mod` && (e.mod = !0)
          : (e.key = t),
        e
      );
    },
    { shift: !1, alt: !1, ctrl: !1, meta: !1, mod: !1, key: `` },
  );
  if (t.key === ``)
    throw Error(
      `Invalid keyboard shortcut: "${e}". Must include exactly one non-modifier key (e.g. "a", "Enter", "ArrowDown"). Combine any of Shift, Alt, Ctrl, Meta, and Mod.`,
    );
  return t;
}
function $t(e) {
  return e.toLowerCase();
}
function en(e) {
  let t = $t(e);
  return sn[t] ?? t;
}
function tn(e) {
  let t = Zt(Yt(e)),
    n = en(e.key);
  return t.length > 0 ? `${t.join(`+`)}+${n}` : n;
}
function nn(e) {
  let t = Zt(Xt(e)),
    n = $t(e.key);
  return (t.length > 0 ? `${t.join(`+`)}+` : ``) + n;
}
function rn(e) {
  let t = new Map();
  for (let [n, r] of Object.entries(e)) {
    let e = Qt(n);
    t.set(tn(e), r);
  }
  return (e) => {
    let n = nn(e),
      r = t.get(n),
      i = r?.(e);
    (i === void 0 && r !== void 0
      ? (i = { shouldContinuePropagation: !1, shouldPreventDefault: !0 })
      : typeof i == `boolean` &&
        (i = { shouldContinuePropagation: !i, shouldPreventDefault: i }),
      i?.shouldPreventDefault && e.preventDefault(),
      (!r || i?.shouldContinuePropagation) && e.continuePropagation());
  };
}
var an, on, sn;
function cn() {
  return (cn = e(() => {
    (z(),
      (an = new Set([`shift`, `alt`, `control`, `meta`, `mod`])),
      (on = [`Alt`, `Control`, `Meta`, `Shift`]),
      (sn = {
        space: ` `,
        esc: `escape`,
        del: `delete`,
        ins: `insert`,
        left: `arrowleft`,
        right: `arrowright`,
        up: `arrowup`,
        down: `arrowdown`,
        pageup: `pageup`,
        pagedown: `pagedown`,
      }));
  }))();
}
function ln(e) {
  let { shortcuts: t, allowRepeats: n = !1, allowComposing: r = !1 } = e,
    i,
    a;
  if (t) {
    let s = rn(t),
      c = Jt((e) => {
        j(e.currentTarget, M(e))
          ? (e.nativeEvent?.repeat && !n) || (e.nativeEvent?.isComposing && !r)
            ? e.continuePropagation()
            : s(e)
          : e.continuePropagation();
      }),
      l = Jt((e) => {
        (j(e.currentTarget, M(e)) &&
          ((e.nativeEvent?.repeat && !n) || e.nativeEvent?.isComposing),
          e.continuePropagation());
      });
    ((i = e.onKeyDown ? o(e.onKeyDown, c) : c),
      (a = e.onKeyUp ? o(e.onKeyUp, l) : l));
  } else ((i = Jt(e.onKeyDown)), (a = Jt(e.onKeyUp)));
  return { keyboardProps: e.isDisabled ? {} : { onKeyDown: i, onKeyUp: a } };
}
function un() {
  return (un = e(() => {
    (cn(), P());
  }))();
}
function dn(e, t) {
  l(() => {
    if (e && e.ref && t)
      return (
        (e.ref.current = t.current),
        () => {
          e.ref && (e.ref.current = null);
        }
      );
  });
}
function fn() {
  return (fn = e(() => {
    u();
  }))();
}
function pn(e) {
  let t = (0, hn.useContext)(gn) || {};
  dn(t, e);
  let { ref: n, ...r } = t;
  return r;
}
function mn(e, t) {
  let { focusProps: n } = Gt(e),
    { keyboardProps: r } = ln(e),
    i = C(n, r),
    a = pn(t),
    o = e.isDisabled ? {} : a,
    s = (0, hn.useRef)(e.autoFocus);
  (0, hn.useEffect)(() => {
    (s.current && t.current && Ut(t.current), (s.current = !1));
  }, [t]);
  let c = e.excludeFromTabOrder ? -1 : 0;
  return (
    e.isDisabled && (c = void 0),
    { focusableProps: C({ ...i, tabIndex: c }, o) }
  );
}
var hn, gn;
function _n() {
  return (_n = e(() => {
    (Wt(),
      w(),
      qt(),
      un(),
      fn(),
      (hn = t(r(), 1)),
      (gn = hn.createContext(null)));
  }))();
}
function vn(e) {
  if ((0, q.useContext)(xn))
    return q.createElement(q.Fragment, null, e.children);
  let t = q.createElement(xn.Provider, { value: !0 }, e.children);
  return q.createElement(`template`, null, t);
}
function yn(e) {
  let t = (t, n) => ((0, q.useContext)(xn) ? null : e(t, n));
  return ((t.displayName = e.displayName || e.name), (0, q.forwardRef)(t));
}
function bn() {
  return (0, q.useContext)(xn);
}
var q, xn;
function Sn() {
  return (Sn = e(() => {
    ((q = t(r(), 1)),
      typeof HTMLTemplateElement < `u` &&
        (Object.defineProperty(HTMLTemplateElement.prototype, 'firstChild', {
          configurable: !0,
          enumerable: !0,
          get: function () {
            return this.content.firstChild;
          },
        }),
        Object.defineProperty(HTMLTemplateElement.prototype, 'appendChild', {
          configurable: !0,
          enumerable: !0,
          value: function (e) {
            return this.content.appendChild(e);
          },
        }),
        Object.defineProperty(HTMLTemplateElement.prototype, 'removeChild', {
          configurable: !0,
          enumerable: !0,
          value: function (e) {
            return this.content.removeChild(e);
          },
        }),
        Object.defineProperty(HTMLTemplateElement.prototype, 'insertBefore', {
          configurable: !0,
          enumerable: !0,
          value: function (e, t) {
            return this.content.insertBefore(e, t);
          },
        })),
      (xn = (0, q.createContext)(!1)));
  }))();
}
function Cn(e, t = {}) {
  let { labelable: n, isLink: r, global: i, events: a = i, propNames: o } = t,
    s = {};
  for (let t in e)
    Object.prototype.hasOwnProperty.call(e, t) &&
      (wn.has(t) ||
        (n && Tn.has(t)) ||
        (r && En.has(t)) ||
        (i && Dn.has(t)) ||
        (a &&
          (On.has(t) || (t.endsWith(`Capture`) && On.has(t.slice(0, -7))))) ||
        o?.has(t) ||
        kn.test(t)) &&
      (s[t] = e[t]);
  return s;
}
var wn, Tn, En, Dn, On, kn;
function An() {
  return (An = e(() => {
    ((wn = new Set([`id`])),
      (Tn = new Set([
        `aria-label`,
        `aria-labelledby`,
        `aria-describedby`,
        `aria-details`,
      ])),
      (En = new Set([
        `href`,
        `hrefLang`,
        `target`,
        `rel`,
        `download`,
        `ping`,
        `referrerPolicy`,
      ])),
      (Dn = new Set([
        `dir`,
        `lang`,
        `hidden`,
        `inert`,
        `translate`,
        `suppressHydrationWarning`,
      ])),
      (On = new Set(
        `onClick.onAuxClick.onContextMenu.onDoubleClick.onMouseDown.onMouseEnter.onMouseLeave.onMouseMove.onMouseOut.onMouseOver.onMouseUp.onTouchCancel.onTouchEnd.onTouchMove.onTouchStart.onPointerDown.onPointerMove.onPointerUp.onPointerCancel.onPointerEnter.onPointerLeave.onPointerOver.onPointerOut.onGotPointerCapture.onLostPointerCapture.onScroll.onWheel.onAnimationStart.onAnimationEnd.onAnimationIteration.onTransitionCancel.onTransitionEnd.onTransitionRun.onTransitionStart`.split(
          `.`,
        ),
      )),
      (kn = /^(data-.*)$/));
  }))();
}
function jn(e) {
  if (L() && et()) {
    if (J === 'default') {
      let t = O(e);
      ((Nn = t.documentElement.style.webkitUserSelect),
        (t.documentElement.style.webkitUserSelect = `none`));
    }
    J = `disabled`;
  } else if (e instanceof HTMLElement || e instanceof SVGElement) {
    let t = `userSelect` in e.style ? `userSelect` : `webkitUserSelect`;
    (Pn.set(e, e.style[t]), (e.style[t] = `none`));
  }
}
function Mn(e) {
  if (L() && et()) {
    if (J !== `disabled`) return;
    ((J = `restoring`),
      setTimeout(() => {
        Bt(() => {
          if (J === `restoring`) {
            let t = O(e);
            (t.documentElement.style.webkitUserSelect === `none` &&
              (t.documentElement.style.webkitUserSelect = Nn || ``),
              (Nn = ``),
              (J = `default`));
          }
        });
      }, 300));
  } else if (
    (e instanceof HTMLElement || e instanceof SVGElement) &&
    e &&
    Pn.has(e)
  ) {
    let t = Pn.get(e),
      n = `userSelect` in e.style ? `userSelect` : `webkitUserSelect`;
    (e.style[n] === `none` && (e.style[n] = t),
      e.getAttribute(`style`) === `` && e.removeAttribute(`style`),
      Pn.delete(e));
  }
}
var J, Nn, Pn;
function Fn() {
  return (Fn = e(() => {
    (A(), z(), Ht(), (J = `default`), (Nn = ``), (Pn = new WeakMap()));
  }))();
}
function In(e, t) {
  let n = k(t),
    r = O(t);
  if (r == null || n == null) return;
  let i,
    a = `meta[name="${CSS.escape(e)}"], meta[property="${CSS.escape(e)}"]`,
    o = r.querySelector(a);
  return (
    o &&
      o instanceof n.HTMLMetaElement &&
      (e === `csp-nonce` && o.nonce && (i ??= o.nonce || void 0),
      o.content && (i ??= o.content || void 0)),
    e === `csp-nonce` &&
      (i ??= n.__webpack_nonce__ || globalThis.__webpack_nonce__ || void 0),
    i
  );
}
function Ln() {
  return (Ln = e(() => {
    A();
  }))();
}
function Rn(e) {
  let t = O(e),
    n = zn.get(t);
  return ((n ??= In(`csp-nonce`, t)), n !== void 0 && zn.set(t, n), n);
}
var zn;
function Bn() {
  return (Bn = e(() => {
    (Ln(), A(), (zn = new WeakMap()));
  }))();
}
var Vn, Hn;
function Un() {
  return (Un = e(() => {
    ((Vn = t(r(), 1)),
      (Hn = Vn.createContext({ register: () => {} })),
      (Hn.displayName = `PressResponderContext`));
  }))();
}
function Wn(e) {
  let t = (0, Gn.useRef)(null);
  return (
    Kn(() => {
      t.current = e;
    }, [e]),
    (0, Gn.useCallback)((...e) => (0, t.current)?.(...e), [])
  );
}
var Gn, Kn;
function qn() {
  return (qn = e(() => {
    (u(), (Gn = t(r(), 1)), (Kn = Gn.useInsertionEffect ?? l));
  }))();
}
function Jn() {
  let e = (0, Y.useRef)(new Map()),
    t = (0, Y.useCallback)((t, n, r, i) => {
      let a = i?.once
        ? (...t) => {
            (e.current.delete(r), r(...t));
          }
        : r;
      (e.current.set(r, { type: n, eventTarget: t, fn: a, options: i }),
        t.addEventListener(n, a, i));
    }, []),
    n = (0, Y.useCallback)((t, n, r, i) => {
      let a = e.current.get(r)?.fn || r;
      (t.removeEventListener(n, a, i), e.current.delete(r));
    }, []),
    r = (0, Y.useCallback)(() => {
      e.current.forEach((e, t) => {
        n(e.eventTarget, e.type, t, e.options);
      });
    }, [n]);
  return (
    (0, Y.useEffect)(() => r, [r]),
    {
      addGlobalListener: t,
      removeGlobalListener: n,
      removeAllGlobalListeners: r,
    }
  );
}
var Y;
function Yn() {
  return (Yn = e(() => {
    Y = r();
  }))();
}
function Xn(e) {
  let t = (0, Z.useContext)(Hn);
  if (t) {
    let { register: n, ref: r, ...i } = t;
    ((e = C(i, e)), n());
  }
  return (dn(t, e.ref), e);
}
function Zn(e) {
  let {
      onPress: t,
      onPressChange: n,
      onPressStart: r,
      onPressEnd: i,
      onPressUp: a,
      onClick: s,
      isDisabled: c,
      isPressed: l,
      preventFocusOnPress: u,
      shouldCancelOnPointerExit: d,
      allowTextSelectionOnPress: f,
      ref: p,
      ...ee
    } = Xn(e),
    [te, ne] = (0, Z.useState)(!1),
    m = (0, Z.useRef)({
      isPressed: !1,
      ignoreEmulatedMouseEvents: !1,
      didFirePressStart: !1,
      isTriggeringEvent: !1,
      activePointerId: null,
      target: null,
      isOverTarget: !1,
      pointerType: null,
      disposables: [],
    }),
    { addGlobalListener: h, removeAllGlobalListeners: g } = Jn(),
    _ = (0, Z.useCallback)(
      (e, t) => {
        let i = m.current;
        if (c || i.didFirePressStart) return !1;
        let a = !0;
        if (((i.isTriggeringEvent = !0), r)) {
          let n = new rr(`pressstart`, t, e);
          (r(n), (a = n.shouldStopPropagation));
        }
        return (
          n && n(!0),
          (i.isTriggeringEvent = !1),
          (i.didFirePressStart = !0),
          ne(!0),
          a
        );
      },
      [c, r, n],
    ),
    v = (0, Z.useCallback)(
      (e, r, a = !0) => {
        let o = m.current;
        if (!o.didFirePressStart) return !1;
        ((o.didFirePressStart = !1), (o.isTriggeringEvent = !0));
        let s = !0;
        if (i) {
          let t = new rr(`pressend`, r, e);
          (i(t), (s = t.shouldStopPropagation));
        }
        if ((n && n(!1), ne(!1), t && a && !c)) {
          let n = new rr(`press`, r, e);
          (t(n), (s &&= n.shouldStopPropagation));
        }
        return ((o.isTriggeringEvent = !1), s);
      },
      [c, i, n, t],
    ),
    y = Wn(v),
    b = Wn(
      (0, Z.useCallback)(
        (e, t) => {
          let n = m.current;
          if (c) return !1;
          if (a) {
            n.isTriggeringEvent = !0;
            let r = new rr(`pressup`, t, e);
            return (a(r), (n.isTriggeringEvent = !1), r.shouldStopPropagation);
          }
          return !0;
        },
        [c, a],
      ),
    ),
    re = (0, Z.useCallback)(
      (e) => {
        let t = m.current;
        if (t.isPressed && t.target) {
          (t.didFirePressStart &&
            t.pointerType != null &&
            v(X(t.target, e), t.pointerType, !1),
            (t.isPressed = !1),
            (t.isOverTarget = !1),
            (t.activePointerId = null),
            (t.pointerType = null),
            g(),
            f || Mn(t.target));
          for (let e of t.disposables) e();
          t.disposables = [];
        }
      },
      [f, g, v],
    ),
    x = Wn(re);
  (0, Z.useEffect)(() => {
    c &&
      m.current.isPressed &&
      x({
        currentTarget: m.current.target,
        shiftKey: !1,
        ctrlKey: !1,
        metaKey: !1,
        altKey: !1,
      });
  }, [c]);
  let ie = (0, Z.useCallback)(
      (e) => {
        d && re(e);
      },
      [d, re],
    ),
    S = (0, Z.useCallback)(
      (e) => {
        c || s?.(e);
      },
      [c, s],
    ),
    w = (0, Z.useCallback)(
      (e, t) => {
        if (!c && s) {
          let n = new MouseEvent(`click`, e);
          (Ue(n, t), s(He(n)));
        }
      },
      [c, s],
    ),
    ae = (0, Z.useMemo)(() => {
      let e = m.current,
        t = {
          onKeyDown(t) {
            if (
              $n(t.nativeEvent, t.currentTarget) &&
              j(t.currentTarget, M(t))
            ) {
              tr(M(t), t.key) && t.preventDefault();
              let r = !0;
              !e.isPressed &&
                !t.repeat &&
                ((e.target = t.currentTarget),
                (e.isPressed = !0),
                (e.pointerType = `keyboard`),
                (r = _(t, `keyboard`)));
              let i = t.currentTarget;
              (h(
                O(t.currentTarget),
                `keyup`,
                o((t) => {
                  $n(t, i) &&
                    !t.repeat &&
                    j(i, M(t)) &&
                    e.target &&
                    b(X(e.target, t), `keyboard`);
                }, n),
                !0,
              ),
                r && t.stopPropagation(),
                t.metaKey && I() && e.metaKeyEvents?.set(t.key, t.nativeEvent));
            } else t.key === `Meta` && (e.metaKeyEvents = new Map());
          },
          onClick(t) {
            if (
              (!t || j(t.currentTarget, M(t))) &&
              t &&
              t.button === 0 &&
              !e.isTriggeringEvent &&
              !B.isOpening
            ) {
              let n = !0;
              if (
                (c && t.preventDefault(),
                !e.ignoreEmulatedMouseEvents &&
                  !e.isPressed &&
                  (e.pointerType === `virtual` || nt(t.nativeEvent)))
              ) {
                let e = _(t, `virtual`),
                  r = b(t, `virtual`),
                  i = y(t, `virtual`);
                (S(t), (n = e && r && i));
              } else if (e.isPressed && e.pointerType !== `keyboard`) {
                let r = e.pointerType || t.nativeEvent.pointerType || `virtual`,
                  i = b(X(t.currentTarget, t), r),
                  a = y(X(t.currentTarget, t), r, !0);
                ((n = i && a), (e.isOverTarget = !1), S(t), x(t));
              }
              ((e.ignoreEmulatedMouseEvents = !1), n && t.stopPropagation());
            }
          },
        },
        n = (t) => {
          if (e.isPressed && e.target && $n(t, e.target)) {
            tr(M(t), t.key) && t.preventDefault();
            let n = M(t),
              r = j(e.target, n);
            (y(X(e.target, t), `keyboard`, r),
              r && w(t, e.target),
              g(),
              t.key !== `Enter` &&
                Qn(e.target) &&
                j(e.target, n) &&
                !t[ir] &&
                ((t[ir] = !0), B(e.target, t, !1)),
              (e.isPressed = !1),
              e.metaKeyEvents?.delete(t.key));
          } else if (t.key === `Meta` && e.metaKeyEvents?.size) {
            let t = e.metaKeyEvents;
            e.metaKeyEvents = void 0;
            for (let n of t.values())
              e.target?.dispatchEvent(new KeyboardEvent(`keyup`, n));
          }
        };
      if (typeof PointerEvent < `u`) {
        ((t.onPointerDown = (t) => {
          if (t.button !== 0 || !j(t.currentTarget, M(t))) return;
          if (rt(t.nativeEvent)) {
            e.pointerType = `virtual`;
            return;
          }
          e.pointerType = t.pointerType;
          let i = !0;
          if (!e.isPressed) {
            ((e.isPressed = !0),
              (e.isOverTarget = !0),
              (e.activePointerId = t.pointerId),
              (e.target = t.currentTarget),
              f || jn(e.target),
              (i = _(t, e.pointerType)));
            let a = M(t);
            (`releasePointerCapture` in a &&
              (`hasPointerCapture` in a
                ? a.hasPointerCapture(t.pointerId) &&
                  a.releasePointerCapture(t.pointerId)
                : a.releasePointerCapture(t.pointerId)),
              h(O(t.currentTarget), `pointerup`, n, !1),
              h(O(t.currentTarget), `pointercancel`, r, !1));
          }
          i && t.stopPropagation();
        }),
          (t.onMouseDown = (t) => {
            if (j(t.currentTarget, M(t)) && t.button === 0) {
              if (u) {
                let n = Ge(t.target);
                n && e.disposables.push(n);
              }
              t.stopPropagation();
            }
          }),
          (t.onPointerUp = (t) => {
            j(t.currentTarget, M(t)) &&
              e.pointerType !== `virtual` &&
              t.button === 0 &&
              !e.isPressed &&
              b(t, e.pointerType || t.pointerType);
          }),
          (t.onPointerEnter = (t) => {
            t.pointerId === e.activePointerId &&
              e.target &&
              !e.isOverTarget &&
              e.pointerType != null &&
              ((e.isOverTarget = !0), _(X(e.target, t), e.pointerType));
          }),
          (t.onPointerLeave = (t) => {
            t.pointerId === e.activePointerId &&
              e.target &&
              e.isOverTarget &&
              e.pointerType != null &&
              ((e.isOverTarget = !1),
              y(X(e.target, t), e.pointerType, !1),
              ie(t));
          }));
        let n = (t) => {
            if (
              t.pointerId === e.activePointerId &&
              e.isPressed &&
              t.button === 0 &&
              e.target
            ) {
              if (j(e.target, M(t)) && e.pointerType != null) {
                let n = !1,
                  r = setTimeout(() => {
                    e.isPressed &&
                      e.target instanceof HTMLElement &&
                      (n ? x(t) : (D(e.target), e.target.click()));
                  }, 80);
                (h(t.currentTarget, `click`, () => (n = !0), !0),
                  e.disposables.push(() => clearTimeout(r)));
              } else x(t);
              e.isOverTarget = !1;
            }
          },
          r = (e) => {
            x(e);
          };
        t.onDragStart = (e) => {
          j(e.currentTarget, M(e)) && x(e);
        };
      }
      return t;
    }, [h, c, u, g, f, ie, _, S, w]);
  return (
    (0, Z.useEffect)(() => {
      if (!p) return;
      let e = O(p.current);
      if (!e || !e.head || e.getElementById(ar)) return;
      let t = e.createElement(`style`);
      t.id = ar;
      let n = Rn(e);
      (n && (t.nonce = n),
        (t.textContent = `
@layer {
  [${or}] {
    touch-action: pan-x pan-y pinch-zoom;
  }
}
    `.trim()),
        e.head.prepend(t));
    }, [p]),
    (0, Z.useEffect)(() => {
      let e = m.current;
      return () => {
        f || Mn(e.target ?? void 0);
        for (let t of e.disposables) t();
        e.disposables = [];
      };
    }, [f]),
    { isPressed: l || te, pressProps: C(ee, ae, { [or]: !0 }) }
  );
}
function Qn(e) {
  return e.tagName === `A` && e.hasAttribute(`href`);
}
function $n(e, t) {
  let { key: n, code: r } = e,
    i = t,
    a = i.getAttribute(`role`);
  return (
    (n === `Enter` || n === ` ` || n === `Spacebar` || r === `Space`) &&
    !(
      (i instanceof k(i).HTMLInputElement && !nr(i, n)) ||
      i instanceof k(i).HTMLTextAreaElement ||
      i.isContentEditable
    ) &&
    !((a === `link` || (!a && Qn(i))) && n !== `Enter`)
  );
}
function X(e, t) {
  let n = t.clientX,
    r = t.clientY;
  return {
    currentTarget: e,
    shiftKey: t.shiftKey,
    ctrlKey: t.ctrlKey,
    metaKey: t.metaKey,
    altKey: t.altKey,
    clientX: n,
    clientY: r,
    key: t.key,
  };
}
function er(e) {
  return e instanceof HTMLInputElement
    ? !1
    : e instanceof HTMLButtonElement
      ? e.type !== `submit` && e.type !== `reset`
      : !Qn(e);
}
function tr(e, t) {
  return I() && t === `Enter`
    ? !1
    : e instanceof HTMLInputElement
      ? t === `Enter` && (e.type === `checkbox` || e.type === `radio`)
        ? !1
        : !nr(e, t)
      : er(e);
}
function nr(e, t) {
  return e.type === `checkbox` || e.type === `radio`
    ? t === ` `
    : sr.has(e.type);
}
var Z, rr, ir, ar, or, sr;
function cr() {
  return (cr = e(() => {
    (Je(),
      Fn(),
      P(),
      Bn(),
      A(),
      z(),
      it(),
      w(),
      pt(),
      Un(),
      qn(),
      Yn(),
      fn(),
      n(),
      (Z = r()),
      (rr = class {
        #e;
        constructor(e, t, n, r) {
          this.#e = !0;
          let i = (r?.target ?? n.currentTarget)?.getBoundingClientRect(),
            a,
            o = 0,
            s,
            c = null;
          (n.clientX != null &&
            n.clientY != null &&
            ((s = n.clientX), (c = n.clientY)),
            i &&
              (s != null && c != null
                ? ((a = s - i.left), (o = c - i.top))
                : ((a = i.width / 2), (o = i.height / 2))),
            (this.type = e),
            (this.pointerType = t),
            (this.target = n.currentTarget),
            (this.shiftKey = n.shiftKey),
            (this.metaKey = n.metaKey),
            (this.ctrlKey = n.ctrlKey),
            (this.altKey = n.altKey),
            (this.x = a),
            (this.y = o),
            (this.key = n.key));
        }
        continuePropagation() {
          this.#e = !1;
        }
        get shouldStopPropagation() {
          return this.#e;
        }
      }),
      (ir = Symbol(`linkClicked`)),
      (ar = `react-aria-pressable-style`),
      (or = `data-react-aria-pressable`),
      (sr = new Set([
        `checkbox`,
        `radio`,
        `range`,
        `color`,
        `file`,
        `image`,
        `button`,
        `submit`,
        `reset`,
      ])));
  }))();
}
function lr(e) {
  let {
      isDisabled: t,
      onBlurWithin: n,
      onFocusWithin: r,
      onFocusWithinChange: i,
    } = e,
    a = (0, ur.useRef)({ isFocusWithin: !1 }),
    { addGlobalListener: o, removeAllGlobalListeners: s } = Jn(),
    c = (0, ur.useCallback)(
      (e) => {
        j(e.currentTarget, M(e)) &&
          a.current.isFocusWithin &&
          !j(e.currentTarget, e.relatedTarget) &&
          ((a.current.isFocusWithin = !1), s(), n && n(e), i && i(!1));
      },
      [n, i, a, s],
    ),
    l = We(c),
    u = (0, ur.useCallback)(
      (e) => {
        if (!j(e.currentTarget, M(e))) return;
        let t = M(e),
          n = O(t),
          s = N(n);
        if (!a.current.isFocusWithin && s === t) {
          (r && r(e), i && i(!0), (a.current.isFocusWithin = !0), l(e));
          let t = e.currentTarget;
          o(
            n,
            `focus`,
            (e) => {
              let r = M(e);
              if (a.current.isFocusWithin && !j(t, r)) {
                let e = new n.defaultView.FocusEvent(`blur`, {
                  relatedTarget: r,
                });
                Ue(e, t);
                let i = He(e);
                c(i);
              }
            },
            { capture: !0 },
          );
        }
      },
      [r, i, l, o, c],
    );
  return t
    ? { focusWithinProps: { onFocus: void 0, onBlur: void 0 } }
    : { focusWithinProps: { onFocus: u, onBlur: c } };
}
var ur;
function dr() {
  return (dr = e(() => {
    (Je(), P(), A(), Yn(), (ur = r()));
  }))();
}
function fr(e = {}) {
  let { autoFocus: t = !1, isTextInput: n, within: r } = e,
    i = (0, Q.useRef)({ isFocused: !1, isFocusVisible: t || Ct() }),
    [a, o] = (0, Q.useState)(!1),
    [s, c] = (0, Q.useState)(
      () => i.current.isFocused && i.current.isFocusVisible,
    ),
    l = (0, Q.useCallback)(
      () => c(i.current.isFocused && i.current.isFocusVisible),
      [],
    ),
    u = (0, Q.useCallback)(
      (e) => {
        ((i.current.isFocused = e),
          (i.current.isFocusVisible = Ct()),
          o(e),
          l());
      },
      [l],
    );
  Dt(
    (e) => {
      ((i.current.isFocusVisible = e), l());
    },
    [n, a],
    { enabled: a, isTextInput: n },
  );
  let { focusProps: d } = Gt({ isDisabled: r, onFocusChange: u }),
    { focusWithinProps: f } = lr({ isDisabled: !r, onFocusWithinChange: u });
  return { isFocused: a, isFocusVisible: s, focusProps: r ? f : d };
}
var Q;
function pr() {
  return (pr = e(() => {
    (Pt(), qt(), dr(), (Q = r()));
  }))();
}
function mr() {
  ((vr = !0),
    setTimeout(() => {
      vr = !1;
    }, 500));
}
function hr(e) {
  e.pointerType === `touch` && mr();
}
function gr() {
  let e = O(null);
  if (e !== void 0)
    return (
      yr === 0 &&
        typeof PointerEvent < `u` &&
        e.addEventListener(`pointerup`, hr),
      yr++,
      () => {
        (yr--,
          yr > 0 ||
            (typeof PointerEvent < `u` &&
              e.removeEventListener(`pointerup`, hr)));
      }
    );
}
function _r(e) {
  let { onHoverStart: t, onHoverChange: n, onHoverEnd: r, isDisabled: i } = e,
    [a, o] = (0, $.useState)(!1),
    s = (0, $.useRef)({
      isHovered: !1,
      ignoreEmulatedMouseEvents: !1,
      pointerType: ``,
      target: null,
    }).current;
  (0, $.useEffect)(gr, []);
  let { addGlobalListener: c, removeAllGlobalListeners: l } = Jn(),
    { hoverProps: u, triggerHoverEnd: d } = (0, $.useMemo)(() => {
      let e = (e, r) => {
          if (
            ((s.pointerType = r),
            i || r === `touch` || s.isHovered || !j(e.currentTarget, M(e)))
          )
            return;
          s.isHovered = !0;
          let l = e.currentTarget;
          ((s.target = l),
            c(
              O(M(e)),
              `pointerover`,
              (e) => {
                s.isHovered &&
                  s.target &&
                  !j(s.target, M(e)) &&
                  a(e, e.pointerType);
              },
              { capture: !0 },
            ),
            t && t({ type: `hoverstart`, target: l, pointerType: r }),
            n && n(!0),
            o(!0));
        },
        a = (e, t) => {
          let i = s.target;
          ((s.pointerType = ``),
            (s.target = null),
            t !== `touch` &&
              s.isHovered &&
              i &&
              ((s.isHovered = !1),
              l(),
              r && r({ type: `hoverend`, target: i, pointerType: t }),
              n && n(!1),
              o(!1)));
        },
        u = {};
      return (
        typeof PointerEvent < `u` &&
          ((u.onPointerEnter = (t) => {
            (vr && t.pointerType === `mouse`) || e(t, t.pointerType);
          }),
          (u.onPointerLeave = (e) => {
            !i && j(e.currentTarget, M(e)) && a(e, e.pointerType);
          })),
        { hoverProps: u, triggerHoverEnd: a }
      );
    }, [t, n, r, i, s, c, l]);
  return (
    (0, $.useEffect)(() => {
      i && d({ currentTarget: s.target }, s.pointerType);
    }, [i]),
    { hoverProps: u, isHovered: a }
  );
}
var $, vr, yr;
function br() {
  return (br = e(() => {
    (P(), A(), Yn(), ($ = r()), (vr = !1), (yr = 0));
  }))();
}
export {
  j as $,
  Gt as A,
  ne as At,
  B,
  bn as C,
  _e as Ct,
  _n as D,
  w as Dt,
  gn as E,
  C as Et,
  Tt as F,
  o as Ft,
  I as G,
  pt as H,
  Ct as I,
  s as It,
  L as J,
  R as K,
  Pt as L,
  Ut as M,
  y as Mt,
  Wt as N,
  l as Nt,
  ln as O,
  ie as Ot,
  wt as P,
  u as Pt,
  Ve as Q,
  ut as R,
  vn as S,
  le as St,
  mn as T,
  oe as Tt,
  tt as U,
  at as V,
  et as W,
  Fe as X,
  z as Y,
  Ie as Z,
  In as _,
  ce as _t,
  lr as a,
  Te as at,
  An as b,
  ge as bt,
  cr as c,
  Se as ct,
  Wn as d,
  Ce as dt,
  ke as et,
  qn as f,
  A as ft,
  Bn as g,
  ue as gt,
  Rn as h,
  se as ht,
  pr as i,
  P as it,
  qt as j,
  ee as jt,
  un as k,
  S as kt,
  Jn as l,
  O as lt,
  Un as m,
  ve as mt,
  br as n,
  Oe as nt,
  dr as o,
  De as ot,
  Hn as p,
  D as pt,
  $e as q,
  fr as r,
  M as rt,
  Zn as s,
  we as st,
  _r as t,
  N as tt,
  Yn as u,
  k as ut,
  Ln as v,
  de as vt,
  Sn as w,
  ae as wt,
  yn as x,
  fe as xt,
  Cn as y,
  me as yt,
  lt as z,
};
