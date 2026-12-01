'use client';
import { n as e, o as t } from './rolldown-runtime-DDwgbJsN.js';
import { c as n, l as r } from './iframe-CffCyD2k.js';
import { g as i, v as a, y as o } from './react-runtime-CRRwjgl8.js';
import {
  $ as s,
  A as c,
  At as l,
  B as u,
  Ct as d,
  Dt as f,
  Et as p,
  Ft as m,
  G as h,
  H as g,
  I as _,
  J as v,
  K as y,
  L as b,
  M as x,
  Mt as S,
  N as C,
  Nt as w,
  O as T,
  P as E,
  Pt as D,
  Q as O,
  Tt as ee,
  U as k,
  V as te,
  W as A,
  X as j,
  Y as M,
  Z as ne,
  _ as re,
  _t as ie,
  a as ae,
  at as N,
  b as oe,
  bt as P,
  c as F,
  d as I,
  dt as L,
  et as se,
  f as ce,
  ft as le,
  gt as ue,
  ht as de,
  i as fe,
  it as R,
  j as pe,
  jt as me,
  k as he,
  l as ge,
  lt as z,
  n as _e,
  o as ve,
  ot as ye,
  pt as be,
  q as xe,
  r as Se,
  rt as B,
  s as Ce,
  t as we,
  tt as V,
  u as Te,
  ut as Ee,
  v as De,
  vt as Oe,
  wt as ke,
  y as Ae,
  yt as je,
  z as Me,
} from './useHover-CgsBrvit.js';
import {
  a as Ne,
  c as Pe,
  d as Fe,
  f as Ie,
  i as Le,
  l as Re,
  n as ze,
  o as Be,
  p as Ve,
  r as He,
  s as Ue,
  t as We,
  u as Ge,
} from './I18nProvider-n4Kr2PT4.js';
function Ke(e, t) {
  let { id: n, 'aria-label': r, 'aria-labelledby': i } = e;
  return (
    (n = me(n)),
    i && r
      ? (i = [...new Set([n, ...i.trim().split(/\s+/)])].join(` `))
      : (i &&= i.trim().split(/\s+/).join(` `)),
    !r && !i && t && (r = t),
    { id: n, 'aria-label': r, 'aria-labelledby': i }
  );
}
function qe() {
  return (qe = e(() => {
    S();
  }))();
}
function Je(e) {
  let {
    id: t,
    label: n,
    'aria-labelledby': r,
    'aria-label': i,
    labelElementType: a = `label`,
  } = e;
  t = me(t);
  let o = me(),
    s = {};
  n &&
    ((r = r ? `${o} ${r}` : o),
    (s = { id: o, htmlFor: a === `label` ? t : void 0 }));
  let c = Ke({ id: t, 'aria-label': i, 'aria-labelledby': r });
  return { labelProps: s, fieldProps: c };
}
function Ye() {
  return (Ye = e(() => {
    (S(), qe());
  }))();
}
var Xe, Ze;
function Qe() {
  return (Qe = e(() => {
    ((Xe = t(o(), 1)), (Ze = (0, Xe.createContext)({})));
  }))();
}
var $e, et;
function tt() {
  return (tt = e(() => {
    (($e = `react-aria-clear-focus`), (et = `react-aria-focus`));
  }))();
}
function nt(e) {
  let t = at(z(e));
  t !== e && (t && rt(t, e), e && it(e, t));
}
function rt(e, t) {
  (e.dispatchEvent(new FocusEvent(`blur`, { relatedTarget: t })),
    e.dispatchEvent(
      new FocusEvent(`focusout`, { bubbles: !0, relatedTarget: t }),
    ));
}
function it(e, t) {
  (e.dispatchEvent(new FocusEvent(`focus`, { relatedTarget: t })),
    e.dispatchEvent(
      new FocusEvent(`focusin`, { bubbles: !0, relatedTarget: t }),
    ));
}
function at(e) {
  let t = V(e),
    n = t?.getAttribute(`aria-activedescendant`);
  return (n && e.getElementById(n)) || t;
}
function ot() {
  return (ot = e(() => {
    (R(), le());
  }))();
}
function st() {
  let e = Number(window.visualViewport?.width ?? window.innerWidth),
    t = Number(window.visualViewport?.height ?? window.innerHeight),
    n = Number(window.visualViewport?.scale ?? 1);
  return {
    width: e * n,
    height: t * n,
    angle: window.screen.orientation?.angle ?? 0,
  };
}
function ct(e) {
  H.resizeTimeStamp <= e.timeStamp + 50 &&
    ((H.resizeTimeStamp = e.timeStamp + 150),
    window.clearTimeout(H.resizeTimeout),
    (H.resizeTimeout = window.setTimeout(lt, 150)));
}
function lt() {
  let e = re(`viewport`);
  if (y() && e?.includes(`overlays-content`)) return;
  let t = performance.now(),
    n = st(),
    r = t - H.startTimeStamp,
    i = H.screenHeight - n.height,
    a = H.screenAngle - n.angle;
  (Math.abs(a) % 180 &&
    H.screenWidth - n.height < _t &&
    ((H.screenWidth = n.width),
    (H.screenHeight = n.height),
    (H.screenAngle = n.angle),
    (i = 0)),
    r > vt &&
      (window.clearTimeout(H.screenTimeout),
      (H.screenTimeout = window.setTimeout(() => {
        let e = mt(document.hasFocus() ? V() : null),
          t = st();
        Math.abs(H.screenAngle - t.angle) % 180 ||
          (H.isOpen && e) ||
          ((H.screenWidth = t.width),
          (H.screenHeight = t.height),
          (H.screenAngle = t.angle),
          (H.isOpen = !1));
      }, vt))),
    r <= vt && i >= _t && (H.endTimeStamp = t),
    (H.isOpen = i >= _t));
}
function ut() {
  let e = st(),
    t = H.screenAngle - e.angle;
  if (Math.abs(t) % 180 && !H.isOpen) {
    let e = H.screenWidth,
      t = H.screenHeight;
    ((H.screenWidth = t), (H.screenHeight = e));
  }
  H.isOpen || (H.screenAngle = e.angle);
}
function dt(e) {
  let t = mt(B(e)),
    n = performance.now(),
    r = st(),
    i = H.screenHeight - r.height;
  (i < _t &&
    t &&
    ((H.screenWidth = r.width),
    (H.screenHeight = r.height),
    (H.screenAngle = r.angle),
    (H.startTimeStamp = n)),
    t && window.clearTimeout(H.screenTimeout),
    i >= _t && t && (H.endTimeStamp = n));
}
function ft() {
  let e = st();
  (L(window.visualViewport, `resize`, A() ? lt : ct),
    L(window.screen.orientation, `change`, ut),
    L(window, `focus`, dt, { capture: !0, passive: !0 }),
    (H.screenWidth = e.width),
    (H.screenHeight = e.height),
    (H.screenAngle = e.angle));
}
function pt() {
  let e = re(`viewport`);
  return y() && e?.includes(`overlays-content`)
    ? !1
    : H.isOpen
      ? !0
      : H.startTimeStamp
        ? H.endTimeStamp >= H.startTimeStamp
          ? !0
          : performance.now() - H.startTimeStamp <= vt
            ? H.endTimeStamp > 0 || window.navigator.maxTouchPoints > 0
            : !1
        : window.navigator.maxTouchPoints > 0;
}
function mt(e) {
  if (!(e instanceof Element) || !j(e)) return !1;
  let t = e instanceof HTMLTextAreaElement,
    n = e instanceof HTMLElement && e.isContentEditable,
    r = e instanceof HTMLInputElement && !yt.has(e.type);
  return t || n || r;
}
function ht(e) {
  return h() ? e.metaKey : e.ctrlKey;
}
function gt() {
  return H.isOpen;
}
var _t, vt, H, yt;
function bt() {
  return (bt = e(() => {
    (le(),
      R(),
      De(),
      M(),
      O(),
      (_t = 100),
      (vt = 600),
      (H = {
        isOpen: !1,
        screenWidth: 0,
        screenHeight: 0,
        screenAngle: 0,
        screenTimeout: 0,
        startTimeStamp: 0,
        endTimeStamp: 0,
        resizeTimeStamp: 0,
        resizeTimeout: 0,
      }),
      (yt = new Set([
        `checkbox`,
        `radio`,
        `range`,
        `color`,
        `file`,
        `image`,
        `button`,
        `submit`,
        `reset`,
      ])),
      typeof document < `u` &&
        (document.readyState === `loading`
          ? L(document, `DOMContentLoaded`, ft)
          : ft()));
  }))();
}
function xt(e, t, n, r) {
  let i = I(n),
    a = n == null;
  (0, St.useEffect)(() => {
    if (!(a || e.current == null)) return L(e.current, t, i, r);
  }, [e, t, r, a]);
}
var St;
function Ct() {
  return (Ct = e(() => {
    (le(), ce(), (St = o()));
  }))();
}
function wt(e, t, n) {
  let [r, i] = (0, Tt.useState)(e || t),
    a = (0, Tt.useRef)(r),
    o = (0, Tt.useRef)(e !== void 0),
    s = e !== void 0;
  (0, Tt.useEffect)(() => {
    (o.current, (o.current = s));
  }, [s]);
  let c = s ? e : r;
  Et(() => {
    a.current = c;
  });
  let [, l] = (0, Tt.useReducer)(() => ({}), {});
  return [
    c,
    (0, Tt.useCallback)(
      (e, ...t) => {
        let r = typeof e == `function` ? e(a.current) : e;
        Object.is(a.current, r) || ((a.current = r), i(r), l(), n?.(r, ...t));
      },
      [n],
    ),
  ];
}
var Tt, Et;
function Dt() {
  return (Dt = e(() => {
    ((Tt = t(o(), 1)), (Et = Tt.useInsertionEffect ?? Tt.useLayoutEffect));
  }))();
}
var Ot, kt, At;
function jt() {
  return (jt = e(() => {
    ((Ot = t(o(), 1)),
      (kt = (0, Ot.createContext)(null)),
      (At = (0, Ot.createContext)(null)));
  }))();
}
function Mt(e, t) {
  let n = e?.renderDropIndicator,
    r = e?.isVirtualDragging?.(),
    i = (0, U.useCallback)(
      (e) => {
        if (r || t?.isDropTarget(e))
          return n ? n(e) : U.createElement(It, { target: e });
      },
      [t?.target, r, n],
    );
  return e?.useDropIndicator ? i : void 0;
}
function Nt(e, t, n) {
  let r = e.focusedKey,
    i = null;
  if (
    t?.isVirtualDragging?.() &&
    n?.target?.type === `item` &&
    ((i = n.target.key), n.target.dropPosition === `after`)
  ) {
    let e = n.collection.getKeyAfter(i),
      t = null;
    if (e != null) {
      let r = n.collection.getItem(i)?.level ?? 0;
      for (; e != null;) {
        let i = n.collection.getItem(e);
        if (!i) break;
        if (i.type !== `item`) e = n.collection.getKeyAfter(e);
        else {
          if ((i.level ?? 0) <= r) break;
          ((t = e), (e = n.collection.getKeyAfter(e)));
        }
      }
    }
    i = e ?? t ?? i;
  }
  return (0, U.useMemo)(() => new Set([r, i].filter((e) => e != null)), [r, i]);
}
var U, Pt, Ft, It;
function Lt() {
  return (Lt = e(() => {
    ((U = t(o(), 1)),
      (Pt = (0, U.createContext)({})),
      (Ft = (0, U.createContext)(null)),
      (It = (0, U.forwardRef)(function (e, t) {
        let { render: n } = (0, U.useContext)(Ft);
        return U.createElement(U.Fragment, null, n(e, t));
      })));
  }))();
}
var Rt, zt;
function Bt() {
  return (Bt = e(() => {
    ((Rt = t(o(), 1)), (zt = (0, Rt.createContext)({})));
  }))();
}
function Vt(e) {
  let t = (0, Ht.useRef)({});
  return Ht.createElement(Ut.Provider, { value: t }, e.children);
}
var Ht, Ut;
function Wt() {
  return (Wt = e(() => {
    (a(), (Ht = t(o(), 1)), (Ut = (0, Ht.createContext)(null)));
  }))();
}
var Gt, Kt;
function qt() {
  return (qt = e(() => {
    ((Gt = t(o(), 1)), (Kt = (0, Gt.createContext)({ isSelected: !1 })));
  }))();
}
var Jt, Yt;
function Xt() {
  return (Xt = e(() => {
    (Ve(),
      (Jt = t(o(), 1)),
      (Yt = (0, Jt.createContext)({})),
      class extends Fe {
        static {
          this.type = `separator`;
        }
        filter(e, t) {
          let n = t.getItem(this.prevKey);
          if (n && n.type !== `separator`) {
            let n = this.clone();
            return (t.addDescendants(n, e), n);
          }
          return null;
        }
      });
  }))();
}
function Zt(e) {
  return typeof e == `string` ? e.replace(/\s*/g, ``) : `` + e;
}
function Qt(e, t) {
  let n = $t.get(e);
  if (!n) throw Error(`Unknown list`);
  return `${n.id}-option-${Zt(t)}`;
}
var $t;
function en() {
  return (en = e(() => {
    $t = new WeakMap();
  }))();
}
function tn(e, t, n, r) {
  return N() ? new nn(e, t, n, r) : e.createTreeWalker(t, n, r);
}
var nn;
function rn() {
  return (rn = e(() => {
    (R(),
      ye(),
      (nn = class {
        constructor(e, t, n, r) {
          ((this._walkerStack = []),
            (this._currentSetFor = new Set()),
            (this._acceptNode = (e) => {
              if (e.nodeType === Node.ELEMENT_NODE) {
                let t = e.shadowRoot;
                if (t) {
                  let e = this._doc.createTreeWalker(t, this.whatToShow, {
                    acceptNode: this._acceptNode,
                  });
                  return (
                    this._walkerStack.unshift(e), NodeFilter.FILTER_ACCEPT
                  );
                }
                if (typeof this.filter == `function`) return this.filter(e);
                if (this.filter?.acceptNode) return this.filter.acceptNode(e);
                if (this.filter === null) return NodeFilter.FILTER_ACCEPT;
              }
              return NodeFilter.FILTER_SKIP;
            }),
            (this._doc = e),
            (this.root = t),
            (this.filter = r ?? null),
            (this.whatToShow = n ?? NodeFilter.SHOW_ALL),
            (this._currentNode = t),
            this._walkerStack.unshift(
              e.createTreeWalker(t, n, this._acceptNode),
            ));
          let i = t.shadowRoot;
          if (i) {
            let e = this._doc.createTreeWalker(i, this.whatToShow, {
              acceptNode: this._acceptNode,
            });
            this._walkerStack.unshift(e);
          }
        }
        get currentNode() {
          return this._currentNode;
        }
        set currentNode(e) {
          if (!s(this.root, e))
            throw Error(
              `Cannot set currentNode to a node that is not contained by the root node.`,
            );
          let t = [],
            n = e,
            r = e;
          for (this._currentNode = e; n && n !== this.root;)
            if (n.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
              let e = n,
                i = this._doc.createTreeWalker(e, this.whatToShow, {
                  acceptNode: this._acceptNode,
                });
              (t.push(i),
                (i.currentNode = r),
                this._currentSetFor.add(i),
                (n = r = e.host));
            } else n = n.parentNode;
          let i = this._doc.createTreeWalker(this.root, this.whatToShow, {
            acceptNode: this._acceptNode,
          });
          (t.push(i),
            (i.currentNode = r),
            this._currentSetFor.add(i),
            (this._walkerStack = t));
        }
        get doc() {
          return this._doc;
        }
        firstChild() {
          let e = this.currentNode,
            t = this.nextNode();
          return s(e, t)
            ? (t && (this.currentNode = t), t)
            : ((this.currentNode = e), null);
        }
        lastChild() {
          let e = this._walkerStack[0].lastChild();
          return (e && (this.currentNode = e), e);
        }
        nextNode() {
          let e = this._walkerStack[0].nextNode();
          if (e) {
            if (e.shadowRoot) {
              let t;
              if (
                (typeof this.filter == `function`
                  ? (t = this.filter(e))
                  : this.filter?.acceptNode && (t = this.filter.acceptNode(e)),
                t === NodeFilter.FILTER_ACCEPT)
              )
                return ((this.currentNode = e), e);
              let n = this.nextNode();
              return (n && (this.currentNode = n), n);
            }
            return (e && (this.currentNode = e), e);
          }
          if (this._walkerStack.length > 1) {
            this._walkerStack.shift();
            let e = this.nextNode();
            return (e && (this.currentNode = e), e);
          }
          return null;
        }
        previousNode() {
          let e = this._walkerStack[0];
          if (e.currentNode === e.root) {
            if (this._currentSetFor.has(e)) {
              if (
                (this._currentSetFor.delete(e), this._walkerStack.length > 1)
              ) {
                this._walkerStack.shift();
                let e = this.previousNode();
                return (e && (this.currentNode = e), e);
              }
              return null;
            }
            return null;
          }
          let t = e.previousNode();
          if (t) {
            if (t.shadowRoot) {
              let e;
              if (
                (typeof this.filter == `function`
                  ? (e = this.filter(t))
                  : this.filter?.acceptNode && (e = this.filter.acceptNode(t)),
                e === NodeFilter.FILTER_ACCEPT)
              )
                return (t && (this.currentNode = t), t);
              let n = this.lastChild();
              return (n && (this.currentNode = n), n);
            }
            return (t && (this.currentNode = t), t);
          }
          if (this._walkerStack.length > 1) {
            this._walkerStack.shift();
            let e = this.previousNode();
            return (e && (this.currentNode = e), e);
          }
          return null;
        }
        nextSibling() {
          return null;
        }
        previousSibling() {
          return null;
        }
        parentNode() {
          return null;
        }
      }));
  }))();
}
function an(e) {
  let { children: t, contain: n, restoreFocus: r, autoFocus: i } = e,
    a = (0, q.useRef)(null),
    o = (0, q.useRef)(null),
    s = (0, q.useRef)([]),
    { parentNode: c } = (0, q.useContext)(Cn) || {},
    l = (0, q.useMemo)(() => new En({ scopeRef: s }), [s]);
  (w(() => {
    let e = c || Y.root;
    if (Y.getTreeNode(e.scopeRef) && J && !hn(J, e.scopeRef)) {
      let t = Y.getTreeNode(J);
      t && (e = t);
    }
    (e.addChild(l), Y.addNode(l));
  }, [l, c]),
    w(() => {
      let e = Y.getTreeNode(s);
      e && (e.contain = !!n);
    }, [n]),
    w(() => {
      let e = a.current?.nextSibling,
        t = [],
        n = (e) => e.stopPropagation();
      for (; e && e !== o.current;)
        (t.push(e), e.addEventListener(wn, n), (e = e.nextSibling));
      return (
        (s.current = t),
        () => {
          for (let e of t) e.removeEventListener(wn, n);
        }
      );
    }, [t]),
    yn(s, r, n),
    dn(s, n),
    xn(s, r, n),
    vn(s, i),
    (0, q.useEffect)(() => {
      let e = V(z(s.current ? s.current[0] : void 0)),
        t = null;
      if (W(e, s.current)) {
        for (let n of Y.traverse())
          n.scopeRef && W(e, n.scopeRef.current) && (t = n);
        t === Y.getTreeNode(s) && (J = t.scopeRef);
      }
    }, [s]),
    w(
      () => () => {
        let e = Y.getTreeNode(s)?.parent?.scopeRef ?? null;
        ((s !== J && !hn(s, J)) || (e && !Y.getTreeNode(e)) || (J = e),
          Y.removeTreeNode(s));
      },
      [s],
    ));
  let u = (0, q.useMemo)(() => on(s), []),
    d = (0, q.useMemo)(() => ({ focusManager: u, parentNode: l }), [l, u]);
  return q.createElement(
    Cn.Provider,
    { value: d },
    q.createElement(`span`, {
      'data-focus-scope-start': !0,
      hidden: !0,
      ref: a,
    }),
    t,
    q.createElement(`span`, { 'data-focus-scope-end': !0, hidden: !0, ref: o }),
  );
}
function on(e) {
  return {
    focusNext(t = {}) {
      let n = e.current,
        { from: r, tabbable: i, wrap: a, accept: o } = t,
        s = r || V(z(n[0] ?? void 0)),
        c = n[0].previousElementSibling,
        l = K(sn(n), { tabbable: i, accept: o }, n);
      l.currentNode = W(s, n) ? s : c;
      let u = l.nextNode();
      return (
        !u && a && ((l.currentNode = c), (u = l.nextNode())), u && G(u, !0), u
      );
    },
    focusPrevious(t = {}) {
      let n = e.current,
        { from: r, tabbable: i, wrap: a, accept: o } = t,
        s = r || V(z(n[0] ?? void 0)),
        c = n[n.length - 1].nextElementSibling,
        l = K(sn(n), { tabbable: i, accept: o }, n);
      l.currentNode = W(s, n) ? s : c;
      let u = l.previousNode();
      return (
        !u && a && ((l.currentNode = c), (u = l.previousNode())),
        u && G(u, !0),
        u
      );
    },
    focusFirst(t = {}) {
      let n = e.current,
        { tabbable: r, accept: i } = t,
        a = K(sn(n), { tabbable: r, accept: i }, n);
      a.currentNode = n[0].previousElementSibling;
      let o = a.nextNode();
      return (o && G(o, !0), o);
    },
    focusLast(t = {}) {
      let n = e.current,
        { tabbable: r, accept: i } = t,
        a = K(sn(n), { tabbable: r, accept: i }, n);
      a.currentNode = n[n.length - 1].nextElementSibling;
      let o = a.previousNode();
      return (o && G(o, !0), o);
    },
  };
}
function sn(e) {
  return e[0].parentElement;
}
function cn(e) {
  let t = Y.getTreeNode(J);
  for (; t && t.scopeRef !== e;) {
    if (t.contain) return !1;
    t = t.parent;
  }
  return !0;
}
function ln(e) {
  if (!e.form)
    return Array.from(
      z(e).querySelectorAll(
        `input[type="radio"][name="${CSS.escape(e.name)}"]`,
      ),
    ).filter((e) => !e.form);
  let t = e.form.elements.namedItem(e.name),
    n = Ee(e);
  return t instanceof n.RadioNodeList
    ? Array.from(t).filter((e) => e instanceof n.HTMLInputElement)
    : t instanceof n.HTMLInputElement
      ? [t]
      : [];
}
function un(e) {
  if (e.checked) return !0;
  let t = ln(e);
  return t.length > 0 && !t.some((e) => e.checked);
}
function dn(e, t) {
  let n = (0, q.useRef)(void 0),
    r = (0, q.useRef)(void 0);
  (w(() => {
    let i = e.current;
    if (!t) {
      r.current &&= (cancelAnimationFrame(r.current), void 0);
      return;
    }
    let a = z(i ? i[0] : void 0),
      o = (t) => {
        if (
          t.key !== `Tab` ||
          t.altKey ||
          t.ctrlKey ||
          t.metaKey ||
          !cn(e) ||
          t.isComposing
        )
          return;
        let n = V(a),
          r = e.current;
        if (!r || !W(n, r)) return;
        let i = K(sn(r), { tabbable: !0 }, r);
        if (!n) return;
        i.currentNode = n;
        let o = t.shiftKey ? i.previousNode() : i.nextNode();
        ((o ||=
          ((i.currentNode = t.shiftKey
            ? r[r.length - 1].nextElementSibling
            : r[0].previousElementSibling),
          t.shiftKey ? i.previousNode() : i.nextNode())),
          t.preventDefault(),
          o && (G(o, !0), o instanceof Ee(o).HTMLInputElement && o.select()));
      },
      s = (t) => {
        (!J || hn(J, e)) && W(B(t), e.current)
          ? ((J = e), (n.current = B(t)))
          : cn(e) && !pn(B(t), e)
            ? n.current
              ? G(n.current)
              : J && J.current && _n(J.current)
            : cn(e) && (n.current = B(t));
      },
      c = (t) => {
        (r.current && cancelAnimationFrame(r.current),
          (r.current = requestAnimationFrame(() => {
            let r = E(),
              i = (r === `virtual` || r === null) && y() && k(),
              o = V(a);
            if (!i && o && cn(e) && !pn(o, e)) {
              J = e;
              let r = B(t);
              r && r.isConnected
                ? ((n.current = r), G(n.current))
                : J.current && _n(J.current);
            }
          })));
      };
    return (
      a.addEventListener(`keydown`, o, !1),
      a.addEventListener(`focusin`, s, !1),
      i?.forEach((e) => e.addEventListener(`focusin`, s, !1)),
      i?.forEach((e) => e.addEventListener(`focusout`, c, !1)),
      () => {
        (a.removeEventListener(`keydown`, o, !1),
          a.removeEventListener(`focusin`, s, !1),
          i?.forEach((e) => e.removeEventListener(`focusin`, s, !1)),
          i?.forEach((e) => e.removeEventListener(`focusout`, c, !1)));
      }
    );
  }, [e, t]),
    w(
      () => () => {
        r.current && cancelAnimationFrame(r.current);
      },
      [r],
    ));
}
function fn(e) {
  return pn(e);
}
function W(e, t) {
  return !e || !t ? !1 : t.some((t) => s(t, e));
}
function pn(e, t = null) {
  if (e instanceof Element && e.closest(`[data-react-aria-top-layer]`))
    return !0;
  for (let { scopeRef: n } of Y.traverse(Y.getTreeNode(t)))
    if (n && W(e, n.current)) return !0;
  return !1;
}
function mn(e) {
  return pn(e, J);
}
function hn(e, t) {
  let n = Y.getTreeNode(t)?.parent;
  for (; n;) {
    if (n.scopeRef === e) return !0;
    n = n.parent;
  }
  return !1;
}
function G(e, t = !1) {
  if (e != null && !t)
    try {
      x(e);
    } catch {}
  else if (e != null)
    try {
      e.focus();
    } catch {}
}
function gn(e, t = !0) {
  let n = e[0].previousElementSibling,
    r = sn(e),
    i = K(r, { tabbable: t }, e);
  i.currentNode = n;
  let a = i.nextNode();
  return (
    t &&
      !a &&
      ((r = sn(e)),
      (i = K(r, { tabbable: !1 }, e)),
      (i.currentNode = n),
      (a = i.nextNode())),
    a
  );
}
function _n(e, t = !0) {
  G(gn(e, t));
}
function vn(e, t) {
  let n = q.useRef(t);
  (0, q.useEffect)(() => {
    if (n.current) {
      J = e;
      let t = z(e.current ? e.current[0] : void 0);
      !W(V(t), J.current) && e.current && _n(e.current);
    }
    n.current = !1;
  }, [e]);
}
function yn(e, t, n) {
  w(() => {
    if (t || n) return;
    let r = e.current,
      i = z(r ? r[0] : void 0),
      a = (t) => {
        let n = B(t);
        W(n, e.current) ? (J = e) : fn(n) || (J = null);
      };
    return (
      i.addEventListener(`focusin`, a, !1),
      r?.forEach((e) => e.addEventListener(`focusin`, a, !1)),
      () => {
        (i.removeEventListener(`focusin`, a, !1),
          r?.forEach((e) => e.removeEventListener(`focusin`, a, !1)));
      }
    );
  }, [e, t, n]);
}
function bn(e) {
  let t = Y.getTreeNode(J);
  for (; t && t.scopeRef !== e;) {
    if (t.nodeToRestore) return !1;
    t = t.parent;
  }
  return t?.scopeRef === e;
}
function xn(e, t, n) {
  let r = (0, q.useRef)(
    typeof document < `u` ? V(z(e.current ? e.current[0] : void 0)) : null,
  );
  (w(() => {
    let r = e.current,
      i = z(r ? r[0] : void 0);
    if (!t || n) return;
    let a = () => {
      (!J || hn(J, e)) && W(V(i), e.current) && (J = e);
    };
    return (
      i.addEventListener(`focusin`, a, !1),
      r?.forEach((e) => e.addEventListener(`focusin`, a, !1)),
      () => {
        (i.removeEventListener(`focusin`, a, !1),
          r?.forEach((e) => e.removeEventListener(`focusin`, a, !1)));
      }
    );
  }, [e, n]),
    w(() => {
      let r = z(e.current ? e.current[0] : void 0);
      if (!t) return;
      let i = (t) => {
        if (
          t.key !== `Tab` ||
          t.altKey ||
          t.ctrlKey ||
          t.metaKey ||
          !cn(e) ||
          t.isComposing
        )
          return;
        let n = r.activeElement;
        if (!pn(n, e) || !bn(e)) return;
        let i = Y.getTreeNode(e);
        if (!i) return;
        let a = i.nodeToRestore,
          o = K(r.body, { tabbable: !0 });
        o.currentNode = n;
        let s = t.shiftKey ? o.previousNode() : o.nextNode();
        if (
          ((a && a.isConnected && a !== r.body) ||
            ((a = void 0), (i.nodeToRestore = void 0)),
          (!s || !pn(s, e)) && a)
        ) {
          o.currentNode = a;
          do s = t.shiftKey ? o.previousNode() : o.nextNode();
          while (pn(s, e));
          (t.preventDefault(),
            t.stopPropagation(),
            s ? G(s, !0) : fn(a) ? G(a, !0) : n.blur());
        }
      };
      return (
        n || r.addEventListener(`keydown`, i, !0),
        () => {
          n || r.removeEventListener(`keydown`, i, !0);
        }
      );
    }, [e, t, n]),
    w(() => {
      let n = z(e.current ? e.current[0] : void 0);
      if (!t) return;
      let i = Y.getTreeNode(e);
      if (i)
        return (
          (i.nodeToRestore = r.current ?? void 0),
          () => {
            let r = Y.getTreeNode(e);
            if (!r) return;
            let i = r.nodeToRestore,
              a = V(n);
            if (t && i && ((a && pn(a, e)) || (a === n.body && bn(e)))) {
              let t = Y.clone();
              requestAnimationFrame(() => {
                if (n.activeElement === n.body) {
                  let n = t.getTreeNode(e);
                  for (; n;) {
                    if (n.nodeToRestore && n.nodeToRestore.isConnected) {
                      Sn(n.nodeToRestore);
                      return;
                    }
                    n = n.parent;
                  }
                  for (n = t.getTreeNode(e); n;) {
                    if (
                      n.scopeRef &&
                      n.scopeRef.current &&
                      Y.getTreeNode(n.scopeRef)
                    ) {
                      let e = gn(n.scopeRef.current, !0);
                      if (e) {
                        Sn(e);
                        return;
                      }
                    }
                    n = n.parent;
                  }
                }
              });
            }
          }
        );
    }, [e, t]));
}
function Sn(e) {
  e.dispatchEvent(new CustomEvent(wn, { bubbles: !0, cancelable: !0 })) && G(e);
}
function K(e, t, n) {
  let r = t?.tabbable ? ne : j,
    i = e?.nodeType === Node.ELEMENT_NODE ? e : null,
    a = z(i),
    o = tn(a, e || a, NodeFilter.SHOW_ELEMENT, {
      acceptNode(e) {
        return s(t?.from, e) ||
          (t?.tabbable &&
            e.tagName === `INPUT` &&
            e.getAttribute(`type`) === `radio` &&
            (!un(e) ||
              (o.currentNode.tagName === `INPUT` &&
                o.currentNode.type === `radio` &&
                o.currentNode.name === e.name)))
          ? NodeFilter.FILTER_REJECT
          : r(e) && (!n || W(e, n)) && (!t?.accept || t.accept(e))
            ? NodeFilter.FILTER_ACCEPT
            : NodeFilter.FILTER_SKIP;
      },
    });
  return (t?.from && (o.currentNode = t.from), o);
}
var q, Cn, wn, J, Tn, En, Y;
function Dn() {
  return (Dn = e(() => {
    (rn(),
      C(),
      R(),
      b(),
      le(),
      M(),
      O(),
      D(),
      (q = t(o(), 1)),
      (Cn = q.createContext(null)),
      (wn = `react-aria-focus-scope-restore`),
      (J = null),
      (Tn = class e {
        constructor() {
          ((this.fastMap = new Map()),
            (this.root = new En({ scopeRef: null })),
            this.fastMap.set(null, this.root));
        }
        get size() {
          return this.fastMap.size;
        }
        getTreeNode(e) {
          return this.fastMap.get(e);
        }
        addTreeNode(e, t, n) {
          let r = this.fastMap.get(t ?? null);
          if (!r) return;
          let i = new En({ scopeRef: e });
          (r.addChild(i),
            (i.parent = r),
            this.fastMap.set(e, i),
            n && (i.nodeToRestore = n));
        }
        addNode(e) {
          this.fastMap.set(e.scopeRef, e);
        }
        removeTreeNode(e) {
          if (e === null) return;
          let t = this.fastMap.get(e);
          if (!t) return;
          let n = t.parent;
          for (let e of this.traverse())
            e !== t &&
              t.nodeToRestore &&
              e.nodeToRestore &&
              t.scopeRef &&
              t.scopeRef.current &&
              W(e.nodeToRestore, t.scopeRef.current) &&
              (e.nodeToRestore = t.nodeToRestore);
          let r = t.children;
          (n &&
            (n.removeChild(t),
            r.size > 0 && r.forEach((e) => n && n.addChild(e))),
            this.fastMap.delete(t.scopeRef));
        }
        *traverse(e = this.root) {
          if ((e.scopeRef != null && (yield e), e.children.size > 0))
            for (let t of e.children) yield* this.traverse(t);
        }
        clone() {
          let t = new e();
          for (let e of this.traverse())
            t.addTreeNode(
              e.scopeRef,
              e.parent?.scopeRef ?? null,
              e.nodeToRestore,
            );
          return t;
        }
      }),
      (En = class {
        constructor(e) {
          ((this.children = new Set()),
            (this.contain = !1),
            (this.scopeRef = e.scopeRef));
        }
        addChild(e) {
          (this.children.add(e), (e.parent = this));
        }
        removeChild(e) {
          (this.children.delete(e), (e.parent = void 0));
        }
      }),
      (Y = new Tn()));
  }))();
}
function On(e) {
  return xe() ? e.altKey : e.ctrlKey;
}
function kn(e, t) {
  let n = `[data-key="${CSS.escape(String(t))}"]`,
    r = e.current?.dataset.collection;
  return (
    r && (n = `[data-collection="${CSS.escape(r)}"]${n}`),
    e.current?.querySelector(n)
  );
}
function An(e) {
  let t = me();
  return (Mn.set(e, t), t);
}
function jn(e) {
  return Mn.get(e);
}
var Mn;
function Nn() {
  return (Nn = e(() => {
    (M(), S(), (Mn = new WeakMap()));
  }))();
}
function Pn(e, t) {
  if (!e) return !1;
  let n = window.getComputedStyle(e),
    r = document.scrollingElement || document.documentElement,
    i = /(auto|scroll)/.test(n.overflow + n.overflowX + n.overflowY);
  return (
    e === r && n.overflow !== `hidden` && (i = !0),
    i &&
      t &&
      (i =
        e.scrollHeight !== e.clientHeight || e.scrollWidth !== e.clientWidth),
    i
  );
}
function Fn() {
  return (Fn = e(() => {}))();
}
function In(e, t) {
  let n = [],
    r = document.scrollingElement || document.documentElement;
  for (; e && (Pn(e, t) && n.push(e), e !== r);) e = e.parentElement;
  return n;
}
function Ln() {
  return (Ln = e(() => {}))();
}
function Rn(e, t, n = {}) {
  e !== t && zn(e, t, t.getBoundingClientRect(), n);
}
function zn(e, t, n, r = {}) {
  let { block: i = `nearest`, inline: a = `nearest` } = r,
    o = e.scrollTop,
    s = e.scrollLeft,
    c = e.getBoundingClientRect(),
    l = window.getComputedStyle(t),
    u = window.getComputedStyle(e),
    d = document.scrollingElement || document.documentElement,
    f = e === d,
    p = e === d ? 0 : c.top,
    m = e === d ? e.clientHeight : c.bottom,
    h = e === d ? 0 : c.left,
    g = e === d ? e.clientWidth : c.right,
    _ = parseFloat(l.scrollMarginTop) || 0,
    y = parseFloat(l.scrollMarginBottom) || 0,
    b = parseFloat(l.scrollMarginLeft) || 0,
    x = parseFloat(l.scrollMarginRight) || 0,
    S = parseFloat(u.scrollPaddingTop) || 0,
    C = parseFloat(u.scrollPaddingBottom) || 0,
    w = parseFloat(u.scrollPaddingLeft) || 0,
    T = parseFloat(u.scrollPaddingRight) || 0,
    E = parseFloat(u.borderTopWidth) || 0,
    D = parseFloat(u.borderBottomWidth) || 0,
    O = parseFloat(u.borderLeftWidth) || 0,
    ee = parseFloat(u.borderRightWidth) || 0,
    k = n.top - _,
    te = n.bottom + y,
    j = n.left - b,
    M = n.right + x,
    ne = e === d ? 0 : O + ee,
    re = e === d ? 0 : E + D,
    ie = e === d ? 0 : e.offsetWidth - e.clientWidth - ne,
    ae = e === d ? 0 : e.offsetHeight - e.clientHeight - re,
    N = p + (f ? 0 : E) + S,
    oe = m - (f ? 0 : D) - C - ae,
    P = h + (f ? 0 : O) + w,
    F = g - (f ? 0 : ee) - T;
  (v() && A()) || u.direction === `ltr`
    ? (F -= ie)
    : u.direction === `rtl` && (P += ie);
  let I = k < N || te > oe,
    L = j < P || M > F;
  if (I && i === `start`) o += k - N;
  else if (I && i === `center`) o += (k + te) / 2 - (N + oe) / 2;
  else if (I && i === `end`) o += te - oe;
  else if (I && i === `nearest`) {
    let e = k - N,
      t = te - oe;
    o += Math.abs(e) <= Math.abs(t) ? e : t;
  }
  if (L && a === `start`) s += j - P;
  else if (L && a === `center`) s += (j + M) / 2 - (P + F) / 2;
  else if (L && a === `end`) s += M - F;
  else if (L && a === `nearest`) {
    let e = j - P,
      t = M - F;
    s += Math.abs(e) <= Math.abs(t) ? e : t;
  }
  e.scrollTo({ left: s, top: o });
}
function Bn(e, t = {}) {
  let { containingElement: n } = t;
  if (e && e.isConnected) {
    let t = document.scrollingElement || document.documentElement;
    if (window.getComputedStyle(t).overflow !== `hidden`) {
      let { left: t, top: r } = e.getBoundingClientRect();
      e?.scrollIntoView?.({ block: `nearest` });
      let { left: i, top: a } = e.getBoundingClientRect();
      (Math.abs(t - i) > 1 || Math.abs(r - a) > 1) &&
        (n?.scrollIntoView?.({ block: `center`, inline: `center` }),
        e.scrollIntoView?.({ block: `nearest` }));
    } else {
      let { left: t, top: r } = e.getBoundingClientRect(),
        i = In(e, !0);
      for (let t of i) Rn(t, e);
      let { left: a, top: o } = e.getBoundingClientRect();
      if (Math.abs(t - a) > 1 || Math.abs(r - o) > 1) {
        i = n ? In(n, !0) : [];
        for (let e of i) Rn(e, n, { block: `center`, inline: `center` });
        for (let t of In(e, !0)) Rn(t, e);
      }
    }
  }
}
function Vn() {
  return (Vn = e(() => {
    (Ln(), M());
  }))();
}
function Hn(e) {
  let { keyboardDelegate: t, selectionManager: n, onTypeSelect: r } = e,
    i = (0, Wn.useRef)({ search: ``, timeout: void 0 });
  return (
    (0, Wn.useEffect)(() => {
      let e = i.current.timeout;
      return () => {
        clearTimeout(e);
      };
    }, [i]),
    {
      typeSelectProps: {
        onKeyDownCapture: t.getKeyForSearch
          ? (e) => {
              if (i.current.search.length > 0 && e.key === ` `) {
                if (
                  (e.preventDefault(),
                  (!(`continuePropagation` in e) ||
                    (`continuePropagation` in e &&
                      !e.isPropagationStopped())) &&
                    e.stopPropagation(),
                  (i.current.search += ` `),
                  t.getKeyForSearch != null)
                ) {
                  let e = t.getKeyForSearch(i.current.search, n.focusedKey);
                  ((e ??= t.getKeyForSearch(i.current.search)),
                    e != null && (n.setFocusedKey(e), r && r(e)));
                }
                (clearTimeout(i.current.timeout),
                  (i.current.timeout = setTimeout(() => {
                    i.current.search = ``;
                  }, Gn)));
              }
            }
          : void 0,
        onKeyDown: t.getKeyForSearch
          ? (e) => {
              let a = Un(e.key);
              if (
                !(
                  !a ||
                  e.ctrlKey ||
                  e.metaKey ||
                  e.altKey ||
                  !s(e.currentTarget, B(e)) ||
                  (i.current.search.length === 0 && a === ` `)
                )
              ) {
                if (((i.current.search += a), t.getKeyForSearch != null)) {
                  let a = t.getKeyForSearch(i.current.search, n.focusedKey);
                  if (((a ??= t.getKeyForSearch(i.current.search)), a != null))
                    (n.setFocusedKey(a),
                      r && r(a),
                      e.preventDefault(),
                      `continuePropagation` in e || e.stopPropagation());
                  else {
                    ((i.current.search = ``),
                      clearTimeout(i.current.timeout),
                      (i.current.timeout = void 0));
                    return;
                  }
                }
                (clearTimeout(i.current.timeout),
                  (i.current.timeout = setTimeout(() => {
                    i.current.search = ``;
                  }, Gn)));
              }
            }
          : void 0,
      },
    }
  );
}
function Un(e) {
  return e.length === 1 || !/^[A-Z]/i.test(e) ? e : ``;
}
var Wn, Gn;
function Kn() {
  return (Kn = e(() => {
    (R(), (Wn = o()), (Gn = 1e3));
  }))();
}
function qn(e, t) {
  let n = (0, Jn.useRef)(!0),
    r = (0, Jn.useRef)(null);
  (w(
    () => (
      (n.current = !0),
      () => {
        n.current = !1;
      }
    ),
    [],
  ),
    w(() => {
      (n.current
        ? (n.current = !1)
        : (!r.current || t.some((e, t) => !Object.is(e, r[t]))) && e(),
        (r.current = t));
    }, t));
}
var Jn;
function Yn() {
  return (Yn = e(() => {
    (D(), (Jn = o()));
  }))();
}
function Xn(e) {
  let {
      selectionManager: t,
      keyboardDelegate: n,
      ref: r,
      autoFocus: i = !1,
      shouldFocusWrap: a = !1,
      disallowEmptySelection: o = !1,
      disallowSelectAll: c = !1,
      escapeKeyBehavior: l = `clearSelection`,
      selectOnFocus: u = t.selectionBehavior === `replace`,
      disallowTypeAhead: d = !1,
      shouldUseVirtualFocus: f,
      allowsTabNavigation: m = !1,
      scrollRef: g = r,
      linkBehavior: _ = `action`,
      UNSTABLE_focusOnEntry: v,
    } = e,
    { direction: y } = We(),
    b = te(),
    S = (e, n, i) => {
      if (n != null) {
        if (t.isLink(n) && _ === `selection` && u && !On(e)) {
          (0, Zn.flushSync)(() => {
            t.setFocusedKey(n, i);
          });
          let a = kn(r, n),
            o = t.getItemProps(n);
          if (a) {
            b.open(a, e, o.href, o.routerOptions);
            return;
          }
          return !1;
        }
        if ((t.setFocusedKey(n, i), t.isLink(n) && _ === `override`)) return !1;
        if (e.shiftKey && t.selectionMode === `multiple`) {
          t.extendSelection(n);
          return;
        }
        if (u && !On(e)) {
          t.replaceSelection(n);
          return;
        }
      }
      return !1;
    },
    C = (e) => {
      if (n.getKeyBelow) {
        let r =
          t.focusedKey == null
            ? n.getFirstKey?.()
            : n.getKeyBelow?.(t.focusedKey);
        if (
          (r == null && a && (r = n.getFirstKey?.(t.focusedKey)), r != null)
        ) {
          S(e, r);
          return;
        }
      }
      return !1;
    },
    w = (e) => {
      if (n.getKeyAbove) {
        let r =
          t.focusedKey == null
            ? n.getLastKey?.()
            : n.getKeyAbove?.(t.focusedKey);
        if ((r == null && a && (r = n.getLastKey?.(t.focusedKey)), r != null)) {
          S(e, r);
          return;
        }
      }
      return !1;
    },
    D = (e) => {
      if (n.getFirstKey) {
        if (t.focusedKey === null && e.shiftKey) return !1;
        let r = n.getFirstKey(t.focusedKey, ht(e));
        if ((t.setFocusedKey(r), r != null)) {
          if (ht(e) && e.shiftKey && t.selectionMode === `multiple`) {
            t.extendSelection(r);
            return;
          }
          if (u) {
            t.replaceSelection(r);
            return;
          }
        }
      }
      return !1;
    },
    O = (e) => {
      if (n.getKeyLeftOf) {
        let r =
          t.focusedKey == null
            ? n.getFirstKey?.()
            : n.getKeyLeftOf?.(t.focusedKey);
        if (
          (r == null &&
            a &&
            (r =
              y === `rtl`
                ? n.getFirstKey?.(t.focusedKey)
                : n.getLastKey?.(t.focusedKey)),
          r != null)
        ) {
          S(e, r, y === `rtl` ? `first` : `last`);
          return;
        }
      }
      return !1;
    },
    ee = (e) => {
      if (n.getKeyRightOf) {
        let r =
          t.focusedKey == null
            ? n.getFirstKey?.()
            : n.getKeyRightOf?.(t.focusedKey);
        if (
          (r == null &&
            a &&
            (r =
              y === `rtl`
                ? n.getLastKey?.(t.focusedKey)
                : n.getFirstKey?.(t.focusedKey)),
          r != null)
        ) {
          S(e, r, y === `rtl` ? `last` : `first`);
          return;
        }
      }
      return !1;
    },
    k = (e) => {
      if (n.getLastKey) {
        if (t.focusedKey === null && e.shiftKey) return !1;
        let r = n.getLastKey(t.focusedKey, ht(e));
        if ((t.setFocusedKey(r), r != null)) {
          if (ht(e) && e.shiftKey && t.selectionMode === `multiple`) {
            t.extendSelection(r);
            return;
          }
          if (u) {
            t.replaceSelection(r);
            return;
          }
        }
      }
      return !1;
    },
    A = (e) => {
      if (n.getKeyPageBelow && t.focusedKey != null) {
        let r = n.getKeyPageBelow(t.focusedKey);
        if (r != null) return S(e, r);
      }
      return !1;
    },
    j = (e) => {
      if (n.getKeyPageAbove && t.focusedKey != null) {
        let r = n.getKeyPageAbove(t.focusedKey);
        if (r != null) return S(e, r);
      }
      return !1;
    },
    M = () => {
      if (t.selectionMode === `multiple` && c !== !0) t.selectAll();
      else return !1;
    },
    re = () => {
      if (l === `clearSelection` && !o && t.selectedKeys.size !== 0)
        t.clearSelection();
      else return !1;
    },
    ie = () => {
      if (!m && r.current) {
        let e = K(r.current, { tabbable: !0 }),
          t,
          n;
        do ((n = e.lastChild()), n && (t = n));
        while (n);
        let i = V();
        t && (!se(t) || (i && !ne(i))) && be(t);
      }
      return { shouldContinuePropagation: !0, shouldPreventDefault: !1 };
    },
    ae = () => (
      !m && r.current && r.current.focus(),
      { shouldContinuePropagation: !0, shouldPreventDefault: !1 }
    ),
    N = (e, t) => ({
      [h() ? e + `+Shift+Alt` : e + `+Shift+Control`]: t,
      [e + `+Shift`]: t,
      [h() ? e + `+Alt` : e + `+Control`]: t,
      [e]: t,
    }),
    { keyboardProps: oe } = T({
      shortcuts: {
        ...N(`ArrowDown`, C),
        ...N(`ArrowUp`, w),
        ...N(`ArrowLeft`, O),
        ...N(`ArrowRight`, ee),
        ...N(`PageDown`, A),
        ...N(`PageUp`, j),
      },
      allowRepeats: !0,
    }),
    { keyboardProps: P } = T({
      shortcuts: {
        ...N(`Home`, D),
        ...N(`End`, k),
        'Mod+A': M,
        Escape: re,
        Tab: ie,
        'Tab+Shift': ae,
      },
    }),
    F = (0, X.useRef)({ top: 0, left: 0 });
  xt(g, `scroll`, () => {
    F.current = {
      top: g.current?.scrollTop ?? 0,
      left: g.current?.scrollLeft ?? 0,
    };
  });
  let I = (e) => {
      if (t.isFocused) {
        s(e.currentTarget, B(e)) || t.setFocused(!1);
        return;
      }
      if (!s(e.currentTarget, B(e))) return;
      let i = E();
      t.setFocused(!0);
      let a = (e) => {
        e != null &&
          (t.setFocusedKey(e), u && !t.isSelected(e) && t.replaceSelection(e));
      };
      if (v && (i === `keyboard` || i === `virtual`))
        a(v === `first` ? n.getFirstKey?.() : n.getLastKey?.());
      else if (t.focusedKey == null) {
        let r = e.relatedTarget;
        r &&
        e.currentTarget.compareDocumentPosition(r) &
          Node.DOCUMENT_POSITION_FOLLOWING
          ? a(t.lastSelectedKey ?? n.getLastKey?.())
          : a(t.firstSelectedKey ?? n.getFirstKey?.());
      } else
        g.current &&
          ((g.current.scrollTop = F.current.top),
          (g.current.scrollLeft = F.current.left));
      if (t.focusedKey != null && g.current) {
        let e = kn(r, t.focusedKey);
        e instanceof HTMLElement &&
          (!se(e) && !f && be(e),
          (i === `keyboard` || (v && i === `virtual`)) &&
            Bn(e, { containingElement: r.current }));
      }
    },
    L = (e) => {
      s(e.currentTarget, e.relatedTarget) || t.setFocused(!1);
    },
    ce = (0, X.useRef)(!1);
  xt(
    r,
    et,
    f
      ? (e) => {
          let { detail: n } = e;
          (e.stopPropagation(),
            t.setFocused(!0),
            n?.focusStrategy === `first` && (ce.current = !0));
        }
      : void 0,
  );
  let le = n.getFirstKey?.() ?? null;
  (qn(() => {
    if (ce.current) {
      if (le == null) {
        let e = V();
        (nt(r.current),
          it(e, null),
          t.collection.size > 0 && (ce.current = !1));
      } else (t.setFocusedKey(le), (ce.current = !1));
    }
  }, [le, t.collection.size]),
    qn(() => {
      t.collection.size > 0 && (ce.current = !1);
    }, [t.focusedKey]),
    xt(
      r,
      $e,
      f
        ? (e) => {
            (e.stopPropagation(),
              t.setFocused(!1),
              e.detail?.clearFocusKey && t.setFocusedKey(null));
          }
        : void 0,
    ));
  let ue = (0, X.useRef)(i),
    de = (0, X.useRef)(!1);
  (0, X.useEffect)(() => {
    if (ue.current) {
      let e = null;
      (i === `first` && (e = n.getFirstKey?.() ?? null),
        i === `last` && (e = n.getLastKey?.() ?? null));
      let a = t.selectedKeys;
      if (a.size) {
        for (let n of a)
          if (t.canSelectItem(n)) {
            e = n;
            break;
          }
      }
      (t.setFocused(!0),
        t.setFocusedKey(e),
        e != null &&
          u &&
          !a.size &&
          t.canSelectItem(e) &&
          t.replaceSelection(e),
        e == null && !f && r.current && x(r.current),
        t.collection.size > 0 && ((ue.current = !1), (de.current = !0)));
    }
  });
  let fe = (0, X.useRef)(t.focusedKey),
    R = (0, X.useRef)(null);
  ((0, X.useEffect)(() => {
    if (
      t.isFocused &&
      t.focusedKey != null &&
      (t.focusedKey !== fe.current || de.current) &&
      g.current &&
      r.current
    ) {
      let e = E(),
        n = kn(r, t.focusedKey);
      if (!(n instanceof HTMLElement)) return;
      (e === `keyboard` || de.current) &&
        (R.current && cancelAnimationFrame(R.current),
        (R.current = requestAnimationFrame(() => {
          g.current &&
            (Rn(g.current, n),
            e !== `virtual` && Bn(n, { containingElement: r.current }));
        })));
    }
    (!f &&
      t.isFocused &&
      t.focusedKey == null &&
      fe.current != null &&
      r.current &&
      x(r.current),
      (fe.current = t.focusedKey),
      (de.current = !1));
  }),
    (0, X.useEffect)(
      () => () => {
        R.current && cancelAnimationFrame(R.current);
      },
      [],
    ),
    xt(r, `react-aria-focus-scope-restore`, (e) => {
      (e.preventDefault(), t.setFocused(!0));
    }));
  let pe = {
      ...p(P, oe),
      onFocus: I,
      onBlur: L,
      onMouseDown(e) {
        g.current === B(e) && e.preventDefault();
      },
    },
    { typeSelectProps: me } = Hn({ keyboardDelegate: n, selectionManager: t });
  d || (pe = p(me, pe));
  let he;
  f || (he = t.focusedKey == null ? 0 : -1);
  let ge = An(t.collection);
  return { collectionProps: p(pe, { tabIndex: he, 'data-collection': ge }) };
}
var Zn, X;
function Qn() {
  return (Qn = e(() => {
    (tt(),
      ot(),
      C(),
      R(),
      Dn(),
      b(),
      Nn(),
      bt(),
      M(),
      O(),
      f(),
      Vn(),
      Ct(),
      he(),
      ze(),
      g(),
      Kn(),
      Yn(),
      (Zn = a()),
      (X = o()));
  }))();
}
var $n;
function er() {
  return (er = e(() => {
    (Nn(),
      ($n = class {
        constructor(e) {
          this.ref = e;
        }
        getItemRect(e) {
          let t = this.ref.current;
          if (!t) return null;
          let n = e == null ? null : kn(this.ref, e);
          if (!n) return null;
          let r = t.getBoundingClientRect(),
            i = n.getBoundingClientRect();
          return {
            x: i.left - r.left - t.clientLeft + t.scrollLeft,
            y: i.top - r.top - t.clientTop + t.scrollTop,
            width: i.width,
            height: i.height,
          };
        }
        getContentSize() {
          let e = this.ref.current;
          return { width: e?.scrollWidth ?? 0, height: e?.scrollHeight ?? 0 };
        }
        getVisibleRect() {
          let e = this.ref.current;
          return {
            x: e?.scrollLeft ?? 0,
            y: e?.scrollTop ?? 0,
            width: e?.clientWidth ?? 0,
            height: e?.clientHeight ?? 0,
          };
        }
      }));
  }))();
}
var tr;
function nr() {
  return (nr = e(() => {
    (er(),
      Nn(),
      (tr = class {
        constructor(...e) {
          if (e.length === 1) {
            let t = e[0];
            ((this.collection = t.collection),
              (this.ref = t.ref),
              (this.collator = t.collator),
              (this.disabledKeys = t.disabledKeys || new Set()),
              (this.disabledBehavior = t.disabledBehavior || `all`),
              (this.orientation = t.orientation || `vertical`),
              (this.direction = t.direction),
              (this.layout = t.layout || `stack`),
              (this.layoutDelegate = t.layoutDelegate || new $n(t.ref)));
          } else
            ((this.collection = e[0]),
              (this.disabledKeys = e[1]),
              (this.ref = e[2]),
              (this.collator = e[3]),
              (this.layout = `stack`),
              (this.orientation = `vertical`),
              (this.disabledBehavior = `all`),
              (this.layoutDelegate = new $n(this.ref)));
          this.layout === `stack` &&
            this.orientation === `vertical` &&
            ((this.getKeyLeftOf = void 0), (this.getKeyRightOf = void 0));
        }
        isDisabled(e) {
          return (
            this.disabledBehavior === `all` &&
            (e.props?.isDisabled || this.disabledKeys.has(e.key)) &&
            e.props?.disabledBehavior !== `selection`
          );
        }
        findNextNonDisabled(e, t, n = !1) {
          let r = e;
          for (; r != null;) {
            let e = this.collection.getItem(r);
            if (e?.type === `item` && (n || !this.isDisabled(e))) return r;
            r = t(r);
          }
          return null;
        }
        getNextKey(e, t) {
          let n = e;
          return (
            (n = this.collection.getKeyAfter(n)),
            this.findNextNonDisabled(
              n,
              (e) => this.collection.getKeyAfter(e),
              t?.includeDisabled,
            )
          );
        }
        getPreviousKey(e, t) {
          let n = e;
          return (
            (n = this.collection.getKeyBefore(n)),
            this.findNextNonDisabled(
              n,
              (e) => this.collection.getKeyBefore(e),
              t?.includeDisabled,
            )
          );
        }
        findKey(e, t, n) {
          let r = e,
            i = this.layoutDelegate.getItemRect(r);
          if (!i || r == null) return null;
          let a = i;
          do {
            if (((r = t(r)), r == null)) break;
            i = this.layoutDelegate.getItemRect(r);
          } while (i && n(a, i) && r != null);
          return r;
        }
        isSameRow(e, t) {
          return e.y === t.y || e.x !== t.x;
        }
        isSameColumn(e, t) {
          return e.x === t.x || e.y !== t.y;
        }
        isReversed(e) {
          let t = this.getNextKey(e),
            n = kn(this.ref, e);
          if (t != null) {
            let e = kn(this.ref, t);
            return !n || !e
              ? !1
              : n.getBoundingClientRect().top > e.getBoundingClientRect().top;
          }
          let r = this.getPreviousKey(e);
          if (r != null) {
            let e = kn(this.ref, r);
            return !n || !e
              ? !1
              : e.getBoundingClientRect().top > n.getBoundingClientRect().top;
          }
          return !1;
        }
        getKeyBelow(e, t) {
          return this.layout === `grid` && this.orientation === `vertical`
            ? this.findKey(e, (e) => this.getNextKey(e, t), this.isSameRow)
            : this.orientation === `vertical` && this.isReversed(e)
              ? this.getPreviousKey(e, t)
              : this.getNextKey(e, t);
        }
        getKeyAbove(e, t) {
          return this.layout === `grid` && this.orientation === `vertical`
            ? this.findKey(e, (e) => this.getPreviousKey(e, t), this.isSameRow)
            : this.orientation === `vertical` && this.isReversed(e)
              ? this.getNextKey(e, t)
              : this.getPreviousKey(e, t);
        }
        getNextColumn(e, t, n) {
          return t ? this.getPreviousKey(e, n) : this.getNextKey(e, n);
        }
        getKeyRightOf(e, t) {
          let n = this.direction === `ltr` ? `getKeyRightOf` : `getKeyLeftOf`;
          return this.layoutDelegate[n]
            ? ((e = this.layoutDelegate[n](e)),
              this.findNextNonDisabled(
                e,
                (e) => this.layoutDelegate[n](e),
                t?.includeDisabled,
              ))
            : this.layout === `grid`
              ? this.orientation === `vertical`
                ? this.getNextColumn(e, this.direction === `rtl`, t)
                : this.findKey(
                    e,
                    (e) => this.getNextColumn(e, this.direction === `rtl`, t),
                    this.isSameColumn,
                  )
              : this.orientation === `horizontal`
                ? this.getNextColumn(e, this.direction === `rtl`, t)
                : null;
        }
        getKeyLeftOf(e, t) {
          let n = this.direction === `ltr` ? `getKeyLeftOf` : `getKeyRightOf`;
          return this.layoutDelegate[n]
            ? ((e = this.layoutDelegate[n](e)),
              this.findNextNonDisabled(
                e,
                (e) => this.layoutDelegate[n](e),
                t?.includeDisabled,
              ))
            : this.layout === `grid`
              ? this.orientation === `vertical`
                ? this.getNextColumn(e, this.direction === `ltr`, t)
                : this.findKey(
                    e,
                    (e) => this.getNextColumn(e, this.direction === `ltr`, t),
                    this.isSameColumn,
                  )
              : this.orientation === `horizontal`
                ? this.getNextColumn(e, this.direction === `ltr`, t)
                : null;
        }
        getFirstKey() {
          let e = this.collection.getFirstKey();
          return this.findNextNonDisabled(e, (e) =>
            this.collection.getKeyAfter(e),
          );
        }
        getLastKey() {
          let e = this.collection.getLastKey();
          return this.findNextNonDisabled(e, (e) =>
            this.collection.getKeyBefore(e),
          );
        }
        getKeyPageAbove(e) {
          let t = this.ref.current,
            n = this.layoutDelegate.getItemRect(e);
          if (!n) return null;
          let r = this.isReversed(e);
          if (t && !Pn(t)) return this.getFirstKey();
          let i = e;
          if (this.orientation === `horizontal`) {
            let e = Math.max(
              0,
              n.x + n.width - this.layoutDelegate.getVisibleRect().width,
            );
            for (; n && n.x > e && i != null;)
              ((i = this.getKeyAbove(i)),
                (n = i == null ? null : this.layoutDelegate.getItemRect(i)));
          } else {
            let e = this.layoutDelegate.getVisibleRect(),
              t = r ? n.y - e.height : Math.max(0, n.y + n.height - e.height);
            for (; n && n.y > t && i != null;)
              ((i = this.getKeyAbove(i)),
                (n = i == null ? null : this.layoutDelegate.getItemRect(i)));
          }
          return i ?? (r ? this.getLastKey() : this.getFirstKey());
        }
        getKeyPageBelow(e) {
          let t = this.ref.current,
            n = this.layoutDelegate.getItemRect(e);
          if (!n) return null;
          let r = this.isReversed(e);
          if (t && !Pn(t)) return this.getLastKey();
          let i = e;
          if (this.orientation === `horizontal`) {
            let e = Math.min(
              this.layoutDelegate.getContentSize().width,
              n.x - n.width + this.layoutDelegate.getVisibleRect().width,
            );
            for (; n && n.x < e && i != null;)
              ((i = this.getKeyBelow(i)),
                (n = i == null ? null : this.layoutDelegate.getItemRect(i)));
          } else {
            let e = Math.min(
              this.layoutDelegate.getContentSize().height,
              n.y - n.height + this.layoutDelegate.getVisibleRect().height,
            );
            for (; n && n.y < e && i != null;)
              ((i = this.getKeyBelow(i)),
                (n = i == null ? null : this.layoutDelegate.getItemRect(i)));
          }
          return i ?? (r ? this.getFirstKey() : this.getLastKey());
        }
        getKeyForSearch(e, t) {
          if (!this.collator) return null;
          let n = this.collection,
            r = t || this.getFirstKey();
          for (; r != null;) {
            let t = n.getItem(r);
            if (!t) return null;
            let i = t.textValue.slice(0, e.length);
            if (t.textValue && this.collator.compare(i, e) === 0) return r;
            r = this.getNextKey(r);
          }
          return null;
        }
      }));
  }))();
}
function rr(e) {
  let { locale: t } = We(),
    n =
      t +
      (e
        ? Object.entries(e)
            .sort((e, t) => (e[0] < t[0] ? -1 : 1))
            .join()
        : ``);
  if (ir.has(n)) return ir.get(n);
  let r = new Intl.Collator(t, e);
  return (ir.set(n, r), r);
}
var ir;
function ar() {
  return (ar = e(() => {
    (ze(), (ir = new Map()));
  }))();
}
function or(e) {
  let {
      selectionManager: t,
      collection: n,
      disabledKeys: r,
      ref: i,
      keyboardDelegate: a,
      layoutDelegate: o,
      orientation: s,
    } = e,
    c = rr({ usage: `search`, sensitivity: `base` }),
    l = t.disabledBehavior,
    u = (0, sr.useMemo)(
      () =>
        a ||
        new tr({
          collection: n,
          disabledKeys: r,
          disabledBehavior: l,
          ref: i,
          collator: c,
          layoutDelegate: o,
          orientation: s,
        }),
      [a, o, n, r, i, c, l, s],
    ),
    { collectionProps: d } = Xn({
      ...e,
      ref: i,
      selectionManager: t,
      keyboardDelegate: u,
    });
  return { listProps: d };
}
var sr;
function cr() {
  return (cr = e(() => {
    (Qn(), nr(), ar(), (sr = o()));
  }))();
}
function lr(e, t, n) {
  let r = Ae(e, { labelable: !0 }),
    i = e.selectionBehavior || `toggle`,
    a = e.orientation || `vertical`,
    o = e.linkBehavior || (i === `replace` ? `action` : `override`);
  i === `toggle` && o === `action` && (o = `override`);
  let { listProps: s } = or({
      ...e,
      ref: n,
      selectionManager: t.selectionManager,
      collection: t.collection,
      disabledKeys: t.disabledKeys,
      linkBehavior: o,
    }),
    { focusWithinProps: c } = ae({
      onFocusWithin: e.onFocus,
      onBlurWithin: e.onBlur,
      onFocusWithinChange: e.onFocusChange,
    }),
    l = me(e.id);
  $t.set(t, {
    id: l,
    shouldUseVirtualFocus: e.shouldUseVirtualFocus,
    shouldSelectOnPressUp: e.shouldSelectOnPressUp,
    shouldFocusOnHover: e.shouldFocusOnHover,
    isVirtualized: e.isVirtualized,
    onAction: e.onAction,
    linkBehavior: o,
    UNSTABLE_itemBehavior: e.UNSTABLE_itemBehavior,
  });
  let { labelProps: u, fieldProps: d } = Je({
    ...e,
    id: l,
    labelElementType: `span`,
  });
  return {
    labelProps: u,
    listBoxProps: p(
      r,
      c,
      t.selectionManager.selectionMode === `multiple`
        ? { 'aria-multiselectable': `true` }
        : {},
      { role: `listbox`, 'aria-orientation': a, ...p(d, s) },
    ),
  };
}
function ur() {
  return (ur = e(() => {
    (oe(), en(), f(), ve(), S(), Ye(), cr());
  }))();
}
function dr(e) {
  let [t, n] = (0, fr.useState)();
  return (
    w(() => {
      if (!e) return;
      let t = mr.get(e);
      if (t) n(t.element.id);
      else {
        let r = `react-aria-description-${pr++}`;
        n(r);
        let i = document.createElement(`div`);
        ((i.id = r),
          (i.style.display = `none`),
          (i.textContent = e),
          document.body.appendChild(i),
          (t = { refCount: 0, element: i }),
          mr.set(e, t));
      }
      return (
        t.refCount++,
        () => {
          t && --t.refCount === 0 && (t.element.remove(), mr.delete(e));
        }
      );
    }, [e]),
    { 'aria-describedby': e ? t : void 0 }
  );
}
var fr, pr, mr;
function hr() {
  return (hr = e(() => {
    (D(), (fr = o()), (pr = 0), (mr = new Map()));
  }))();
}
function gr(e) {
  let {
      isDisabled: t,
      pointerType: n,
      onLongPressStart: r,
      onLongPressEnd: i,
      onLongPress: a,
      threshold: o = vr,
      accessibilityDescription: s,
    } = e,
    c = (0, _r.useRef)(void 0),
    { addGlobalListener: l, removeAllGlobalListeners: u } = ge(),
    d = (e) =>
      n
        ? e.pointerType === n
        : e.pointerType === `mouse` || e.pointerType === `touch`,
    { pressProps: f } = Ce({
      isDisabled: t,
      onPressStart(e) {
        if ((e.continuePropagation(), d(e))) {
          (r && r({ ...e, type: `longpressstart` }),
            (c.current = setTimeout(() => {
              (e.target.dispatchEvent(
                new PointerEvent(`pointercancel`, { bubbles: !0 }),
              ),
                l(e.target, `click`, (e) => e.preventDefault(), { once: !0 }),
                z(e.target).activeElement !== e.target && be(e.target),
                a && a({ ...e, type: `longpress` }),
                (c.current = void 0));
            }, o)),
            e.pointerType === `touch` &&
              l(e.target, `contextmenu`, (e) => e.preventDefault(), {
                once: !0,
              }));
          let t = Ee(e.target);
          l(
            t,
            `pointerup`,
            () => {
              setTimeout(() => {
                u();
              }, 100);
            },
            { once: !0 },
          );
        }
      },
      onPressEnd(e) {
        (c.current && clearTimeout(c.current),
          i && d(e) && i({ ...e, type: `longpressend` }));
      },
    }),
    m = dr(a && !t ? s : void 0);
  return { longPressProps: p(f, m) };
}
var _r, vr;
function yr() {
  return (yr = e(() => {
    (le(), f(), hr(), Te(), F(), (_r = o()), (vr = 500));
  }))();
}
function br(e) {
  let {
      id: t,
      selectionManager: n,
      key: r,
      ref: i,
      shouldSelectOnPressUp: a,
      shouldUseVirtualFocus: o,
      focus: s,
      isDisabled: c,
      onAction: l,
      allowsDifferentPressOrigin: d,
      linkBehavior: f = `action`,
    } = e,
    h = te();
  t = me(t);
  let g = (e) => {
    if (e.pointerType === `keyboard` && On(e)) n.toggleSelection(r);
    else {
      if (n.selectionMode === `none`) return;
      if (n.isLink(r)) {
        if (f === `selection` && i.current) {
          let t = n.getItemProps(r);
          (h.open(i.current, e, t.href, t.routerOptions),
            n.setSelectedKeys(n.selectedKeys));
          return;
        }
        if (f === `override` || f === `none`) return;
      }
      n.selectionMode === `single`
        ? n.isSelected(r) && !n.disallowEmptySelection
          ? n.toggleSelection(r)
          : n.replaceSelection(r)
        : e && e.shiftKey
          ? n.extendSelection(r)
          : n.selectionBehavior === `toggle` ||
              (e &&
                (ht(e) ||
                  e.pointerType === `touch` ||
                  e.pointerType === `virtual`))
            ? n.toggleSelection(r)
            : n.replaceSelection(r);
    }
  };
  ((0, Cr.useEffect)(() => {
    r === n.focusedKey &&
      n.isFocused &&
      (o
        ? nt(i.current)
        : s
          ? s()
          : V() !== i.current && i.current && x(i.current));
  }, [i, r, n.focusedKey, n.childFocusStrategy, n.isFocused, o]),
    (c ||= n.isDisabled(r)));
  let _ = {};
  (!o && !c
    ? (_ = {
        tabIndex: r === n.focusedKey ? 0 : -1,
        onFocus(e) {
          B(e) === i.current && n.setFocusedKey(r);
        },
      })
    : c &&
      (_.onMouseDown = (e) => {
        e.preventDefault();
      }),
    (0, Cr.useEffect)(() => {
      c && n.focusedKey === r && n.setFocusedKey(null);
    }, [n, c, r]));
  let v = n.isLink(r) && f === `override`,
    y = l && e.UNSTABLE_itemBehavior === `action`,
    b = n.isLink(r) && f !== `selection` && f !== `none`,
    S = !c && n.canSelectItem(r) && !v && !y,
    C = (l || b) && !c,
    w = C && (n.selectionBehavior === `replace` ? !S : !S || n.isEmpty),
    T = C && S && n.selectionBehavior === `replace`,
    E = w || T,
    D = (0, Cr.useRef)(null),
    O = E && S,
    ee = (0, Cr.useRef)(!1),
    k = (0, Cr.useRef)(!1),
    A = n.getItemProps(r),
    j = (e) => {
      (l &&
        (l(),
        i.current?.dispatchEvent(
          new CustomEvent(`react-aria-item-action`, { bubbles: !0 }),
        )),
        b && i.current && h.open(i.current, e, A.href, A.routerOptions));
    },
    M = { ref: i };
  a
    ? ((M.onPressStart = (e) => {
        ((D.current = e.pointerType),
          (ee.current = O),
          e.pointerType === `keyboard` && (!E || Sr(e.key)) && g(e));
      }),
      d
        ? ((M.onPressUp = w
            ? void 0
            : (e) => {
                e.pointerType === `mouse` && S && g(e);
              }),
          (M.onPress = w
            ? j
            : (e) => {
                e.pointerType !== `keyboard` &&
                  e.pointerType !== `mouse` &&
                  S &&
                  g(e);
              }))
        : (M.onPress = (e) => {
            if (w || (T && e.pointerType !== `mouse`)) {
              if (e.pointerType === `keyboard` && !xr(e.key)) return;
              j(e);
            } else e.pointerType !== `keyboard` && S && g(e);
          }))
    : ((M.onPressStart = (e) => {
        ((D.current = e.pointerType),
          (ee.current = O),
          (k.current = w),
          S &&
            ((e.pointerType === `mouse` && !w) ||
              (e.pointerType === `keyboard` && (!C || Sr(e.key)))) &&
            g(e));
      }),
      (M.onPress = (e) => {
        (e.pointerType === `touch` ||
          e.pointerType === `pen` ||
          e.pointerType === `virtual` ||
          (e.pointerType === `keyboard` && E && xr(e.key)) ||
          (e.pointerType === `mouse` && k.current)) &&
          (E ? j(e) : S && g(e));
      }));
  let re = jn(n.collection);
  if (
    ((_[`data-collection`] = re),
    (_[`data-key`] = r),
    (M.preventFocusOnPress = o),
    o &&
      (M = p(M, {
        onPressStart(e) {
          e.pointerType !== `touch` && (n.setFocused(!0), n.setFocusedKey(r));
        },
        onPress(e) {
          e.pointerType === `touch` && (n.setFocused(!0), n.setFocusedKey(r));
        },
      })),
    A)
  )
    for (let e of [
      `onPressStart`,
      `onPressEnd`,
      `onPressChange`,
      `onPress`,
      `onPressUp`,
      `onClick`,
    ])
      A[e] && (M[e] = m(M[e], A[e]));
  let { pressProps: ie, isPressed: ae } = Ce(M),
    N = T
      ? (e) => {
          D.current === `mouse` &&
            (e.stopPropagation(), e.preventDefault(), j(e));
        }
      : void 0,
    { longPressProps: oe } = gr({
      isDisabled: !O,
      onLongPress(e) {
        e.pointerType === `touch` && (g(e), n.setSelectionBehavior(`toggle`));
      },
    }),
    P = (e) => {
      D.current === `touch` && ee.current && e.preventDefault();
    },
    F =
      f !== `none` && n.isLink(r)
        ? (e) => {
            u.isOpening || e.preventDefault();
          }
        : void 0,
    I = p(
      _,
      S || w || (o && !c) ? ie : {},
      O ? oe : {},
      { onDoubleClick: N, onDragStartCapture: P, onClick: F, id: t },
      o ? { onMouseDown: (e) => e.preventDefault() } : void 0,
    ),
    L = (e) => {
      let t = e;
      for (; t && t !== i.current;) {
        let e = t.getAttribute(`data-collection`);
        if (e != null) return e !== re;
        t = t.parentElement;
      }
      return ne(e);
    },
    se = I.onPointerDown;
  I.onPointerDown = (e) => {
    let t = B(e);
    t && t !== i.current && L(t) ? e.stopPropagation() : se?.(e);
  };
  let ce = I.onMouseDown;
  return (
    (I.onMouseDown = (e) => {
      let t = B(e);
      t && t !== i.current && L(t) ? e.stopPropagation() : ce?.(e);
    }),
    {
      itemProps: I,
      isPressed: ae,
      isSelected: n.isSelected(r),
      isFocused: n.isFocused && n.focusedKey === r,
      isDisabled: c,
      allowsSelection: S,
      hasAction: E,
    }
  );
}
function xr(e) {
  return e === `Enter`;
}
function Sr(e) {
  return e === ` `;
}
var Cr;
function wr() {
  return (wr = e(() => {
    (C(), R(), Nn(), bt(), O(), f(), ot(), g(), F(), S(), yr(), (Cr = o()));
  }))();
}
function Tr(e, t) {
  return typeof t.getChildren == `function`
    ? t.getChildren(e.key)
    : e.childNodes;
}
function Er(e) {
  return Dr(e, 0);
}
function Dr(e, t) {
  if (t < 0) return;
  let n = 0;
  for (let r of e) {
    if (n === t) return r;
    n++;
  }
}
function Or(e, t, n) {
  if (t.parentKey === n.parentKey) return t.index - n.index;
  let r = [...kr(e, t), t],
    i = [...kr(e, n), n],
    a = r.slice(0, i.length).findIndex((e, t) => e !== i[t]);
  return a === -1
    ? r.findIndex((e) => e === n) >= 0
      ? 1
      : (i.findIndex((e) => e === t), -1)
    : ((t = r[a]), (n = i[a]), t.index - n.index);
}
function kr(e, t) {
  let n = [],
    r = t;
  for (; r?.parentKey != null;)
    ((r = e.getItem(r.parentKey)), r && n.unshift(r));
  return n;
}
function Ar() {
  return (Ar = e(() => {}))();
}
function jr(e) {
  let t = Mr.get(e);
  if (t != null) return t;
  let n = 0,
    r = (t) => {
      for (let i of t)
        i.type === `section` ? r(Tr(i, e)) : i.type === `item` && n++;
    };
  return (r(e), Mr.set(e, n), n);
}
var Mr;
function Nr() {
  return (Nr = e(() => {
    Mr = new WeakMap();
  }))();
}
function Pr(e, t, n) {
  let { key: r } = e,
    i = $t.get(t),
    a = e.isDisabled ?? t.selectionManager.isDisabled(r),
    o = e.isSelected ?? t.selectionManager.isSelected(r),
    s = e.shouldSelectOnPressUp ?? i?.shouldSelectOnPressUp,
    c = e.shouldFocusOnHover ?? i?.shouldFocusOnHover,
    u = e.shouldUseVirtualFocus ?? i?.shouldUseVirtualFocus,
    d = e.isVirtualized ?? i?.isVirtualized,
    f = l(),
    h = l(),
    g = {
      role: `option`,
      'aria-disabled': a || void 0,
      'aria-selected': t.selectionManager.selectionMode === `none` ? void 0 : o,
      'aria-label': e[`aria-label`],
      'aria-labelledby': f,
      'aria-describedby': h,
    },
    v = t.collection.getItem(r);
  if (d) {
    let e = Number(v?.index);
    ((g[`aria-posinset`] = Number.isNaN(e) ? void 0 : e + 1),
      (g[`aria-setsize`] = jr(t.collection)));
  }
  let y = i?.onAction ? () => i?.onAction?.(r) : void 0,
    b = Qt(t, r),
    {
      itemProps: x,
      isPressed: S,
      isFocused: C,
      hasAction: w,
      allowsSelection: T,
    } = br({
      selectionManager: t.selectionManager,
      key: r,
      ref: n,
      shouldSelectOnPressUp: s,
      allowsDifferentPressOrigin: s && c,
      isVirtualized: d,
      shouldUseVirtualFocus: u,
      isDisabled: a,
      onAction: y || v?.props?.onAction ? m(v?.props?.onAction, y) : void 0,
      linkBehavior: i?.linkBehavior,
      UNSTABLE_itemBehavior: i?.UNSTABLE_itemBehavior,
      id: b,
    }),
    { hoverProps: E } = we({
      isDisabled: a || !c,
      onHoverStart() {
        _() ||
          (t.selectionManager.setFocused(!0),
          t.selectionManager.setFocusedKey(r));
      },
    }),
    D = Ae(v?.props);
  delete D.id;
  let O = Me(v?.props);
  return {
    optionProps: { ...g, ...p(D, x, E, O), id: b },
    labelProps: { id: f },
    descriptionProps: { id: h },
    isFocused: C,
    isFocusVisible: C && t.selectionManager.isFocused && _(),
    isSelected: o,
    isDisabled: a,
    isPressed: S,
    allowsSelection: T,
    hasAction: w,
  };
}
function Fr() {
  return (Fr = e(() => {
    (oe(), en(), b(), f(), wr(), _e(), g(), S(), Nr());
  }))();
}
function Ir(e) {
  let { heading: t, 'aria-label': n } = e,
    r = me();
  return {
    itemProps: { role: `presentation` },
    headingProps: t
      ? {
          id: r,
          role: `presentation`,
          onMouseDown: (e) => {
            e.preventDefault();
          },
        }
      : {},
    groupProps: {
      role: `group`,
      'aria-label': n,
      'aria-labelledby': t ? r : void 0,
    },
  };
}
function Lr() {
  return (Lr = e(() => {
    S();
  }))();
}
function Rr(e) {
  let t = zr.version.split(`.`);
  return parseInt(t[0], 10) >= 19 ? e : e ? `true` : void 0;
}
var zr;
function Br() {
  return (Br = e(() => {
    zr = o();
  }))();
}
var Vr;
function Hr() {
  return (Hr = e(() => {
    Vr = class {
      constructor(e) {
        ((this.keyMap = new Map()),
          (this.firstKey = null),
          (this.lastKey = null),
          (this.iterable = e));
        let t = (e) => {
          if ((this.keyMap.set(e.key, e), e.childNodes && e.type === `section`))
            for (let n of e.childNodes) t(n);
        };
        for (let n of e) t(n);
        let n = null,
          r = 0,
          i = 0;
        for (let [e, t] of this.keyMap)
          (n
            ? ((n.nextKey = e), (t.prevKey = n.key))
            : ((this.firstKey = e), (t.prevKey = void 0)),
            t.type === `item` && (t.index = r++),
            (t.type === `section` || t.type === `item`) && i++,
            (n = t),
            (n.nextKey = void 0));
        ((this._size = i), (this.lastKey = n?.key ?? null));
      }
      *[Symbol.iterator]() {
        yield* this.iterable;
      }
      get size() {
        return this._size;
      }
      getKeys() {
        return this.keyMap.keys();
      }
      getKeyBefore(e) {
        let t = this.keyMap.get(e);
        return t ? (t.prevKey ?? null) : null;
      }
      getKeyAfter(e) {
        let t = this.keyMap.get(e);
        return t ? (t.nextKey ?? null) : null;
      }
      getFirstKey() {
        return this.firstKey;
      }
      getLastKey() {
        return this.lastKey;
      }
      getItem(e) {
        return this.keyMap.get(e) ?? null;
      }
      at(e) {
        let t = [...this.getKeys()];
        return this.getItem(t[e]);
      }
      getChildren(e) {
        return this.keyMap.get(e)?.childNodes || [];
      }
    };
  }))();
}
var Z;
function Ur() {
  return (Ur = e(() => {
    Z = class e extends Set {
      constructor(t, n, r) {
        (super(t),
          t instanceof e
            ? ((this.anchorKey = n ?? t.anchorKey),
              (this.currentKey = r ?? t.currentKey))
            : ((this.anchorKey = n ?? null), (this.currentKey = r ?? null)));
      }
    };
  }))();
}
function Wr(e, t) {
  if (e.size !== t.size) return !1;
  for (let n of e) if (!t.has(n)) return !1;
  return !0;
}
function Gr(e) {
  let {
      selectionMode: t = `none`,
      disallowEmptySelection: n = !1,
      allowDuplicateSelectionEvents: r,
      selectionBehavior: i = `toggle`,
      disabledBehavior: a = `all`,
    } = e,
    o = (0, Q.useRef)(!1),
    [, s] = (0, Q.useState)(!1),
    c = (0, Q.useRef)(null),
    l = (0, Q.useRef)(null),
    [, u] = (0, Q.useState)(null),
    [d, f] = wt(
      (0, Q.useMemo)(() => Kr(e.selectedKeys), [e.selectedKeys]),
      (0, Q.useMemo)(
        () => Kr(e.defaultSelectedKeys, new Z()),
        [e.defaultSelectedKeys],
      ),
      e.onSelectionChange,
    ),
    p = (0, Q.useMemo)(
      () => (e.disabledKeys ? new Set(e.disabledKeys) : new Set()),
      [e.disabledKeys],
    ),
    [m, h] = (0, Q.useState)(i);
  i === `replace` &&
    m === `toggle` &&
    typeof d == `object` &&
    d.size === 0 &&
    h(`replace`);
  let g = (0, Q.useRef)(i);
  return (
    (0, Q.useEffect)(() => {
      i !== g.current && (h(i), (g.current = i));
    }, [i]),
    {
      selectionMode: t,
      disallowEmptySelection: n,
      selectionBehavior: m,
      setSelectionBehavior: h,
      get isFocused() {
        return o.current;
      },
      setFocused(e) {
        ((o.current = e), s(e));
      },
      get focusedKey() {
        return c.current;
      },
      get childFocusStrategy() {
        return l.current;
      },
      setFocusedKey(e, t = `first`) {
        ((c.current = e), (l.current = t), u(e));
      },
      selectedKeys: d,
      setSelectedKeys(e) {
        (r || !Wr(e, d)) && f(e);
      },
      disabledKeys: p,
      disabledBehavior: a,
    }
  );
}
function Kr(e, t) {
  return e ? (e === `all` ? `all` : new Z(e)) : t;
}
var Q;
function qr() {
  return (qr = e(() => {
    (Ur(), Dt(), (Q = o()));
  }))();
}
var Jr;
function Yr() {
  return (Yr = e(() => {
    (Ur(),
      (Jr = class e {
        constructor(e, t, n) {
          ((this.collection = e),
            (this.state = t),
            (this.allowsCellSelection = n?.allowsCellSelection ?? !1),
            (this._isSelectAll = null),
            (this.layoutDelegate = n?.layoutDelegate || null),
            (this.fullCollection = n?.fullCollection || null));
        }
        get selectionMode() {
          return this.state.selectionMode;
        }
        get disallowEmptySelection() {
          return this.state.disallowEmptySelection;
        }
        get selectionBehavior() {
          return this.state.selectionBehavior;
        }
        setSelectionBehavior(e) {
          this.state.setSelectionBehavior(e);
        }
        get isFocused() {
          return this.state.isFocused;
        }
        setFocused(e) {
          this.state.setFocused(e);
        }
        get focusedKey() {
          return this.state.focusedKey;
        }
        get childFocusStrategy() {
          return this.state.childFocusStrategy;
        }
        setFocusedKey(e, t) {
          (e == null || this.collection.getItem(e)) &&
            this.state.setFocusedKey(e, t);
        }
        get selectedKeys() {
          return this.state.selectedKeys === `all`
            ? new Set(this.getSelectAllKeys())
            : this.state.selectedKeys;
        }
        get rawSelection() {
          return this.state.selectedKeys;
        }
        isSelected(e) {
          if (this.state.selectionMode === `none`) return !1;
          let t = this.getKey(e);
          return t == null
            ? !1
            : this.state.selectedKeys === `all`
              ? this.canSelectItem(t)
              : this.state.selectedKeys.has(t);
        }
        get isEmpty() {
          return (
            this.state.selectedKeys !== `all` &&
            this.state.selectedKeys.size === 0
          );
        }
        get isSelectAll() {
          if (this.isEmpty) return !1;
          if (this.state.selectedKeys === `all`) return !0;
          if (this._isSelectAll != null) return this._isSelectAll;
          let e = this.getSelectAllKeys(),
            t = this.state.selectedKeys;
          return (
            (this._isSelectAll = e.every((e) => t.has(e))), this._isSelectAll
          );
        }
        get firstSelectedKey() {
          let e = null;
          for (let t of this.state.selectedKeys) {
            let n = this.collection.getItem(t);
            (!e || (n && Or(this.collection, n, e) < 0)) && (e = n);
          }
          return e?.key ?? null;
        }
        get lastSelectedKey() {
          let e = null;
          for (let t of this.state.selectedKeys) {
            let n = this.collection.getItem(t);
            (!e || (n && Or(this.collection, n, e) > 0)) && (e = n);
          }
          return e?.key ?? null;
        }
        get disabledKeys() {
          return this.state.disabledKeys;
        }
        get disabledBehavior() {
          return this.state.disabledBehavior;
        }
        extendSelection(e) {
          if (this.selectionMode === `none`) return;
          if (this.selectionMode === `single`) {
            this.replaceSelection(e);
            return;
          }
          let t = this.getKey(e);
          if (t == null) return;
          let n;
          if (this.state.selectedKeys === `all`) n = new Z([t], t, t);
          else {
            let e = this.state.selectedKeys,
              r = e.anchorKey ?? t;
            n = new Z(e, r, t);
            for (let i of this.getKeyRange(r, e.currentKey ?? t)) n.delete(i);
            for (let e of this.getKeyRange(t, r))
              this.canSelectItem(e) && n.add(e);
          }
          this.state.setSelectedKeys(n);
        }
        getKeyRange(e, t) {
          let n = this.collection.getItem(e),
            r = this.collection.getItem(t);
          return n && r
            ? Or(this.collection, n, r) <= 0
              ? this.getKeyRangeInternal(e, t)
              : this.getKeyRangeInternal(t, e)
            : [];
        }
        getKeyRangeInternal(e, t) {
          if (this.layoutDelegate?.getKeyRange)
            return this.layoutDelegate.getKeyRange(e, t);
          let n = [],
            r = e;
          for (; r != null;) {
            let e = this.collection.getItem(r);
            if (
              (e &&
                (e.type === `item` ||
                  (e.type === `cell` && this.allowsCellSelection)) &&
                n.push(r),
              r === t)
            )
              return n;
            r = this.collection.getKeyAfter(r);
          }
          return [];
        }
        getKey(e) {
          let t = this.collection.getItem(e);
          if (!t || (t.type === `cell` && this.allowsCellSelection)) return e;
          for (; t && t.type !== `item` && t.parentKey != null;)
            t = this.collection.getItem(t.parentKey);
          return !t || t.type !== `item` ? null : t.key;
        }
        toggleSelection(e) {
          if (this.selectionMode === `none`) return;
          if (this.selectionMode === `single` && !this.isSelected(e)) {
            this.replaceSelection(e);
            return;
          }
          let t = this.getKey(e);
          if (t == null) return;
          let n = new Z(
            this.state.selectedKeys === `all`
              ? this.getSelectAllKeys()
              : this.state.selectedKeys,
          );
          (n.has(t)
            ? n.delete(t)
            : this.canSelectItem(t) &&
              (n.add(t), (n.anchorKey = t), (n.currentKey = t)),
            (this.disallowEmptySelection && n.size === 0) ||
              this.state.setSelectedKeys(n));
        }
        replaceSelection(e) {
          if (this.selectionMode === `none`) return;
          let t = this.getKey(e);
          if (t == null) return;
          let n = this.canSelectItem(t) ? new Z([t], t, t) : new Z();
          this.state.setSelectedKeys(n);
        }
        setSelectedKeys(e) {
          if (this.selectionMode === `none`) return;
          let t = new Z();
          for (let n of e) {
            let e = this.getKey(n);
            if (e != null && (t.add(e), this.selectionMode === `single`)) break;
          }
          this.state.setSelectedKeys(t);
        }
        getSelectAllKeys() {
          let e = this.fullCollection ?? this.collection,
            t = [],
            n = (r) => {
              for (; r != null;) {
                if (this.canSelectItemIn(r, e)) {
                  let i = e.getItem(r);
                  (i?.type === `item` && t.push(r),
                    i?.hasChildNodes &&
                      (this.allowsCellSelection || i.type !== `item`) &&
                      n(Er(Tr(i, e))?.key ?? null));
                }
                r = e.getKeyAfter(r);
              }
            };
          return (n(e.getFirstKey()), t);
        }
        selectAll() {
          !this.isSelectAll &&
            this.selectionMode === `multiple` &&
            this.state.setSelectedKeys(`all`);
        }
        clearSelection() {
          !this.disallowEmptySelection &&
            (this.state.selectedKeys === `all` ||
              this.state.selectedKeys.size > 0) &&
            this.state.setSelectedKeys(new Z());
        }
        toggleSelectAll() {
          this.isSelectAll ? this.clearSelection() : this.selectAll();
        }
        select(e, t) {
          this.selectionMode !== `none` &&
            (this.selectionMode === `single`
              ? this.isSelected(e) && !this.disallowEmptySelection
                ? this.toggleSelection(e)
                : this.replaceSelection(e)
              : this.selectionBehavior === `toggle` ||
                  (t &&
                    (t.pointerType === `touch` || t.pointerType === `virtual`))
                ? this.toggleSelection(e)
                : this.replaceSelection(e));
        }
        isSelectionEqual(e) {
          if (e === this.state.selectedKeys) return !0;
          let t = this.selectedKeys;
          if (e.size !== t.size) return !1;
          for (let n of e) if (!t.has(n)) return !1;
          for (let n of t) if (!e.has(n)) return !1;
          return !0;
        }
        canSelectItem(e) {
          return this.canSelectItemIn(e, this.collection);
        }
        canSelectItemIn(e, t) {
          if (
            this.state.selectionMode === `none` ||
            this.state.disabledKeys.has(e)
          )
            return !1;
          let n = t.getItem(e);
          return !(
            !n ||
            n?.props?.isDisabled ||
            (n.type === `cell` && !this.allowsCellSelection)
          );
        }
        isDisabled(e) {
          let t = this.collection.getItem(e);
          return (
            this.state.disabledBehavior === `all` &&
            (this.state.disabledKeys.has(e) || !!t?.props?.isDisabled) &&
            t?.props?.disabledBehavior !== `selection`
          );
        }
        isLink(e) {
          return !!this.collection.getItem(e)?.props?.href;
        }
        getItemProps(e) {
          return this.collection.getItem(e)?.props;
        }
        withCollection(t) {
          return new e(t, this.state, {
            allowsCellSelection: this.allowsCellSelection,
            layoutDelegate: this.layoutDelegate || void 0,
            fullCollection: this.fullCollection ?? this.collection,
          });
        }
      }));
  }))();
}
function Xr(e) {
  let t = [],
    n = null;
  return {
    *[Symbol.iterator]() {
      for (let e of t) yield e;
      n ||= e();
      for (let e of n) (t.push(e), yield e);
    },
  };
}
function Zr(e, t) {
  if (e && t) return (n) => e(t(n));
  if (e) return e;
  if (t) return t;
}
function Qr(e) {
  return e[0].toUpperCase() + e.slice(1);
}
var $r, ei;
function ti() {
  return (ti = e(() => {
    (($r = t(o(), 1)),
      (ei = class {
        build(e, t) {
          return ((this.context = t), Xr(() => this.iterateCollection(e)));
        }
        *iterateCollection(e) {
          let { children: t, items: n } = e;
          if ($r.isValidElement(t) && t.type === $r.Fragment)
            yield* this.iterateCollection({
              children: t.props.children,
              items: n,
            });
          else if (typeof t == `function`) {
            if (!n)
              throw Error(
                `props.children was a function but props.items is missing`,
              );
            let e = 0;
            for (let r of n)
              (yield* this.getFullNode({ value: r, index: e }, { renderer: t }),
                e++);
          } else {
            let e = [];
            $r.Children.forEach(t, (t) => {
              t && e.push(t);
            });
            let n = 0;
            for (let t of e) {
              let e = this.getFullNode({ element: t, index: n }, {});
              for (let t of e) (n++, yield t);
            }
          }
        }
        getKey(e, t, n, r) {
          if (e.key != null) return e.key;
          if (t.type === `cell` && t.key != null) return `${r}${t.key}`;
          let i = t.value;
          if (i != null) {
            let e = i.key ?? i.id;
            if (e == null) throw Error(`No key found for item`);
            return e;
          }
          return r ? `${r}.${t.index}` : `$.${t.index}`;
        }
        getChildState(e, t) {
          return { renderer: t.renderer || e.renderer };
        }
        *getFullNode(e, t, n, r) {
          if ($r.isValidElement(e.element) && e.element.type === $r.Fragment) {
            let i = [];
            $r.Children.forEach(e.element.props.children, (e) => {
              i.push(e);
            });
            let a = e.index ?? 0;
            for (let e of i)
              yield* this.getFullNode({ element: e, index: a++ }, t, n, r);
            return;
          }
          let i = e.element;
          if (!i && e.value && t && t.renderer) {
            let n = this.cache.get(e.value);
            if (
              n &&
              (!n.shouldInvalidate || !n.shouldInvalidate(this.context))
            ) {
              ((n.index = e.index), (n.parentKey = r ? r.key : null), yield n);
              return;
            }
            i = t.renderer(e.value);
          }
          if ($r.isValidElement(i)) {
            let a = i.type;
            if (
              typeof a != `function` &&
              typeof a.getCollectionNode != `function`
            ) {
              let e = i.type;
              throw Error(`Unknown element <${e}> in collection.`);
            }
            let o = a.getCollectionNode(i.props, this.context),
              s = e.index ?? 0,
              c = o.next();
            for (; !c.done && c.value;) {
              let a = c.value;
              e.index = s;
              let l = a.key ?? null;
              l ??= a.element ? null : this.getKey(i, e, t, n);
              let u = [
                ...this.getFullNode(
                  { ...a, key: l, index: s, wrapper: Zr(e.wrapper, a.wrapper) },
                  this.getChildState(t, a),
                  n ? `${n}${i.key}` : i.key,
                  r,
                ),
              ];
              for (let t of u) {
                if (
                  ((t.value = a.value ?? e.value ?? null),
                  t.value && this.cache.set(t.value, t),
                  e.type && t.type !== e.type)
                )
                  throw Error(
                    `Unsupported type <${Qr(t.type)}> in <${Qr(r?.type ?? `unknown parent type`)}>. Only <${Qr(e.type)}> is supported.`,
                  );
                (s++, yield t);
              }
              c = o.next(u);
            }
            return;
          }
          if (e.key == null || e.type == null) return;
          let a = this,
            o = {
              type: e.type,
              props: e.props,
              key: e.key,
              parentKey: r ? r.key : null,
              value: e.value ?? null,
              level: (r?.level ?? 0) + +(r?.type === `item`),
              index: e.index,
              rendered: e.rendered,
              textValue: e.textValue ?? ``,
              'aria-label': e[`aria-label`],
              wrapper: e.wrapper,
              shouldInvalidate: e.shouldInvalidate,
              hasChildNodes: e.hasChildNodes || !1,
              childNodes: Xr(function* () {
                if (!e.hasChildNodes || !e.childNodes) return;
                let n = 0;
                for (let r of e.childNodes()) {
                  r.key != null && (r.key = `${o.key}${r.key}`);
                  let e = a.getFullNode(
                    { ...r, index: n },
                    a.getChildState(t, r),
                    o.key,
                    o,
                  );
                  for (let t of e) (n++, yield t);
                }
              }),
            };
          yield o;
        }
        constructor() {
          this.cache = new WeakMap();
        }
      }));
  }))();
}
function ni(e, t, n) {
  let r = (0, ri.useMemo)(() => new ei(), []),
    { children: i, items: a, collection: o } = e;
  return (0, ri.useMemo)(
    () => o || t(r.build({ children: i, items: a }, n)),
    [r, i, a, o, n, t],
  );
}
var ri;
function ii() {
  return (ii = e(() => {
    (ti(), (ri = o()));
  }))();
}
function ai(e) {
  let { filter: t, layoutDelegate: n } = e,
    r = Gr(e),
    i = (0, ci.useMemo)(
      () => (e.disabledKeys ? new Set(e.disabledKeys) : new Set()),
      [e.disabledKeys],
    ),
    a = ni(
      e,
      (0, ci.useCallback)((e) => (t ? new Vr(t(e)) : new Vr(e)), [t]),
      (0, ci.useMemo)(
        () => ({ suppressTextValueWarning: e.suppressTextValueWarning }),
        [e.suppressTextValueWarning],
      ),
    ),
    o = (0, ci.useMemo)(() => new Jr(a, r, { layoutDelegate: n }), [a, r, n]);
  return (si(a, o), { collection: a, disabledKeys: i, selectionManager: o });
}
function oi(e, t) {
  let n = (0, ci.useMemo)(
      () => (t ? e.collection.filter(t) : e.collection),
      [e.collection, t],
    ),
    r = e.selectionManager.withCollection(n);
  return (
    si(n, r),
    { collection: n, selectionManager: r, disabledKeys: e.disabledKeys }
  );
}
function si(e, t) {
  let n = (0, ci.useRef)(null);
  (0, ci.useEffect)(() => {
    if (t.focusedKey != null && !e.getItem(t.focusedKey) && n.current) {
      let r = n.current.getKeyAfter(t.focusedKey),
        i = null;
      for (; r != null;) {
        let a = e.getItem(r);
        if (a && a.type === `item` && !t.isDisabled(r)) {
          i = r;
          break;
        }
        r = n.current.getKeyAfter(r);
      }
      if (i == null)
        for (r = n.current.getKeyBefore(t.focusedKey); r != null;) {
          let a = e.getItem(r);
          if (a && a.type === `item` && !t.isDisabled(r)) {
            i = r;
            break;
          }
          r = n.current.getKeyBefore(r);
        }
      t.setFocusedKey(i);
    }
    n.current = e;
  }, [e, t]);
}
var ci;
function li() {
  return (li = e(() => {
    (Hr(), qr(), Yr(), ii(), (ci = o()));
  }))();
}
function ui(e, t) {
  let n = e;
  for (Pn(n, t) && (n = n.parentElement); n && !Pn(n, t);) n = n.parentElement;
  return n || document.scrollingElement || document.documentElement;
}
function di() {
  return (di = e(() => {}))();
}
function fi(e, t) {
  let {
      collection: n,
      onLoadMore: r,
      scrollOffset: i = 1,
      direction: a = `end`,
    } = e,
    o = (0, pi.useRef)(null),
    s = I((e) => {
      for (let t of e) t.isIntersecting && r && r();
    });
  w(() => {
    if (t.current) {
      let e = 100 * i,
        n = a === `start` ? `${e}% 0px 0px 0px` : `0px ${e}% ${e}% ${e}%`;
      ((o.current = new IntersectionObserver(s, {
        root: ui(t?.current),
        rootMargin: n,
      })),
        o.current.observe(t.current));
    }
    return () => {
      o.current && o.current.disconnect();
    };
  }, [n, t, i, a]);
}
var pi;
function mi() {
  return (mi = e(() => {
    (di(), ce(), D(), (pi = o()));
  }))();
}
function hi({ props: e, listBoxRef: t, collection: n }) {
  e = { ...e, collection: n, children: null, items: null };
  let { layoutDelegate: r } = (0, $.useContext)(He),
    i = ai({ ...e, layoutDelegate: r });
  return $.createElement(gi, { state: i, props: e, listBoxRef: t });
}
function gi({ state: e, props: t, listBoxRef: n }) {
  [t, n] = ue(t, n, kt);
  let {
      dragAndDropHooks: r,
      layout: i = `stack`,
      orientation: a = `vertical`,
      filter: o,
    } = t,
    s = oi(e, o),
    { collection: c, selectionManager: l } = s,
    u = !!r?.useDraggableCollectionState,
    d = !!r?.useDroppableCollectionState,
    { direction: f } = We(),
    { disabledBehavior: m, disabledKeys: h } = l,
    g = rr({ usage: `search`, sensitivity: `base` }),
    {
      isVirtualized: _,
      layoutDelegate: v,
      dropTargetDelegate: y,
      CollectionRoot: b,
    } = (0, $.useContext)(He),
    x = (0, $.useMemo)(
      () =>
        t.keyboardDelegate ||
        new tr({
          collection: c,
          collator: g,
          ref: n,
          disabledKeys: h,
          disabledBehavior: m,
          layout: i,
          orientation: a,
          direction: f,
          layoutDelegate: v,
        }),
      [c, g, n, m, h, a, f, t.keyboardDelegate, i, v],
    ),
    { listBoxProps: S } = lr(
      {
        ...t,
        shouldSelectOnPressUp: u || t.shouldSelectOnPressUp,
        keyboardDelegate: x,
        isVirtualized: _,
      },
      s,
      n,
    );
  ((0, $.useRef)(u), (0, $.useRef)(d), (0, $.useEffect)(() => {}, [u, d]));
  let C,
    w,
    T,
    E = !1,
    D = null,
    O = (0, $.useRef)(null);
  if (u && r) {
    ((C = r.useDraggableCollectionState({
      collection: c,
      selectionManager: l,
      preview: r.renderDragPreview ? O : void 0,
    })),
      r.useDraggableCollection({}, C, n));
    let e = r.DragPreview;
    D = r.renderDragPreview
      ? $.createElement(e, { ref: O }, r.renderDragPreview)
      : null;
  }
  if (d && r) {
    w = r.useDroppableCollectionState({ collection: c, selectionManager: l });
    let e =
      r.dropTargetDelegate ||
      y ||
      new r.ListDropTargetDelegate(c, n, {
        orientation: a,
        layout: i,
        direction: f,
      });
    ((T = r.useDroppableCollection(
      { keyboardDelegate: x, dropTargetDelegate: e },
      w,
      n,
    )),
      (E = w.isDropTarget({ type: `root` })));
  }
  let { focusProps: ee, isFocused: k, isFocusVisible: te } = Se(),
    A = s.collection.size === 0,
    j = {
      isDropTarget: E,
      isEmpty: A,
      isFocused: k,
      isFocusVisible: te,
      layout: t.layout || `stack`,
      orientation: a,
      state: s,
    },
    M = ie({
      ...t,
      children: void 0,
      defaultClassName: `react-aria-ListBox`,
      values: j,
    }),
    ne = null;
  A &&
    t.renderEmptyState &&
    (ne = $.createElement(
      `div`,
      { role: `option`, style: { display: `contents` } },
      t.renderEmptyState(j),
    ));
  let re = Ae(t, { global: !0 });
  return $.createElement(
    an,
    null,
    $.createElement(
      P.div,
      {
        ...p(re, M, S, ee, T?.collectionProps),
        ref: n,
        slot: t.slot || void 0,
        onScroll: t.onScroll,
        'data-drop-target': E || void 0,
        'data-empty': A || void 0,
        'data-focused': k || void 0,
        'data-focus-visible': te || void 0,
        'data-layout': t.layout || `stack`,
        'data-orientation': a,
      },
      $.createElement(
        de,
        {
          values: [
            [bi, t],
            [xi, s],
            [Pt, { dragAndDropHooks: r, dragState: C, dropState: w }],
            [Yt, { elementType: `div` }],
            [Ft, { render: vi }],
            [Le, { name: `ListBoxSection`, render: _i }],
          ],
        },
        $.createElement(
          Vt,
          null,
          $.createElement(b, {
            collection: c,
            scrollRef: n,
            persistedKeys: Nt(l, r, w),
            renderDropIndicator: Mt(r, w),
          }),
        ),
      ),
      ne,
      D,
    ),
  );
}
function _i(e, t, n, r = `react-aria-ListBoxSection`) {
  let i = (0, $.useContext)(xi),
    { dragAndDropHooks: a, dropState: o } = (0, $.useContext)(Pt),
    { CollectionBranch: s } = (0, $.useContext)(He),
    [c, l] = Oe(),
    { headingProps: u, groupProps: d } = Ir({
      heading: l,
      'aria-label': e[`aria-label`] ?? void 0,
    }),
    f = ie({
      ...e,
      id: void 0,
      children: void 0,
      defaultClassName: r,
      values: void 0,
    }),
    m = Ae(e, { global: !0 });
  return (
    delete m.id,
    $.createElement(
      P.section,
      { ...p(m, f, d), ref: t },
      $.createElement(
        zt.Provider,
        { value: { ...u, ref: c } },
        $.createElement(s, {
          collection: i.collection,
          parent: n,
          renderDropIndicator: Mt(a, o),
        }),
      ),
    )
  );
}
function vi(e, t) {
  t = ke(t);
  let { dragAndDropHooks: n, dropState: r } = (0, $.useContext)(Pt),
    {
      dropIndicatorProps: i,
      isHidden: a,
      isDropTarget: o,
    } = n.useDropIndicator(e, r, t);
  return a
    ? null
    : $.createElement(wi, {
        ...e,
        dropIndicatorProps: i,
        isDropTarget: o,
        ref: t,
      });
}
function yi(e, t) {
  let { dropIndicatorProps: n, isDropTarget: r, ...i } = e,
    a = ie({
      ...i,
      defaultClassName: `react-aria-DropIndicator`,
      values: { isDropTarget: r },
    });
  return $.createElement(
    $.Fragment,
    null,
    $.createElement(P.div, {
      ...n,
      ...a,
      role: `option`,
      ref: t,
      'data-drop-target': r || void 0,
    }),
  );
}
var $, bi, xi, Si, Ci, wi;
function Ti() {
  return (Ti = e(() => {
    (d(),
      Ne(),
      Lt(),
      Bt(),
      jt(),
      qt(),
      Xt(),
      Wt(),
      Qe(),
      ur(),
      Lr(),
      Fr(),
      Re(),
      oe(),
      Dn(),
      Br(),
      Ve(),
      nr(),
      li(),
      mi(),
      f(),
      ($ = t(o(), 1)),
      ar(),
      pe(),
      fe(),
      _e(),
      he(),
      ze(),
      ee(),
      (bi = (0, $.createContext)(null)),
      (xi = (0, $.createContext)(null)),
      (Si = (0, $.forwardRef)(function (e, t) {
        [e, t] = ue(e, t, bi);
        let n = (0, $.useContext)(xi);
        return n
          ? $.createElement(gi, { state: n, props: e, listBoxRef: t })
          : $.createElement(Ue, { content: $.createElement(Pe, e) }, (n) =>
              $.createElement(hi, { props: e, listBoxRef: t, collection: n }),
            );
      })),
      (Ci = Be(Ie, function (e, t, n) {
        let r = ke(t),
          i = (0, $.useContext)(xi),
          {
            dragAndDropHooks: a,
            dragState: o,
            dropState: s,
          } = (0, $.useContext)(Pt),
          l = o && !(o.isDisabled || o.selectionManager.isDisabled(n.key)),
          {
            optionProps: u,
            labelProps: d,
            descriptionProps: f,
            ...m
          } = Pr({ key: n.key, 'aria-label': e?.[`aria-label`] }, i, r),
          { hoverProps: h, isHovered: g } = we({
            isDisabled: !m.allowsSelection && !m.hasAction && !l,
            onHoverStart: n.props.onHoverStart,
            onHoverChange: n.props.onHoverChange,
            onHoverEnd: n.props.onHoverEnd,
          }),
          { keyboardProps: _ } = T(e),
          { focusProps: v } = c(e),
          y = null;
        o &&
          a &&
          (y = a.useDraggableItem({ key: n.key, hasAction: m.hasAction }, o));
        let b = null;
        s &&
          a &&
          (b = a.useDroppableItem(
            { target: { type: `item`, key: n.key, dropPosition: `on` } },
            s,
            r,
          ));
        let x = o && o.isDragging(n.key),
          S = ie({
            ...e,
            id: void 0,
            children: e.children,
            defaultClassName: `react-aria-ListBoxItem`,
            values: {
              ...m,
              isHovered: g,
              selectionMode: i.selectionManager.selectionMode,
              selectionBehavior: i.selectionManager.selectionBehavior,
              allowsDragging: !!o,
              isDragging: x,
              isDropTarget: b?.isDropTarget,
            },
          });
        (0, $.useEffect)(() => {
          n.textValue;
        }, [n.textValue]);
        let C = e.href ? P.a : P.div,
          w = Ae(e, { global: !0 });
        return (
          delete w.id,
          delete w.onClick,
          e.href && u.tabIndex == null && (u.tabIndex = -1),
          $.createElement(
            C,
            {
              ...p(w, S, u, h, _, v, y?.dragProps, b?.dropProps),
              ref: r,
              'data-allows-dragging': !!o || void 0,
              'data-selected': m.isSelected || void 0,
              'data-disabled': m.isDisabled || void 0,
              'data-hovered': g || void 0,
              'data-focused': m.isFocused || void 0,
              'data-focus-visible': m.isFocusVisible || void 0,
              'data-pressed': m.isPressed || void 0,
              'data-dragging': x || void 0,
              'data-drop-target': b?.isDropTarget || void 0,
              'data-selection-mode':
                i.selectionManager.selectionMode === `none`
                  ? void 0
                  : i.selectionManager.selectionMode,
            },
            $.createElement(
              de,
              {
                values: [
                  [Ze, { slots: { [je]: d, label: d, description: f } }],
                  [Kt, { isSelected: m.isSelected }],
                ],
              },
              S.children,
            ),
          )
        );
      })),
      (wi = (0, $.forwardRef)(yi)),
      Be(Ge, function (e, t, n) {
        let r = (0, $.useContext)(xi),
          { isLoading: i, onLoadMore: a, scrollOffset: o, ...s } = e,
          c = (0, $.useRef)(null);
        fi(
          (0, $.useMemo)(
            () => ({
              onLoadMore: a,
              collection: r?.collection,
              sentinelRef: c,
              scrollOffset: o,
            }),
            [a, o, r?.collection],
          ),
          c,
        );
        let l = ie({
          ...s,
          id: void 0,
          children: n.rendered,
          defaultClassName: `react-aria-ListBoxLoadingIndicator`,
          values: void 0,
        });
        return $.createElement(
          $.Fragment,
          null,
          $.createElement(
            `div`,
            {
              style: { position: `relative`, width: 0, height: 0 },
              inert: Rr(!0),
            },
            $.createElement(`div`, {
              'data-testid': `loadMoreSentinel`,
              ref: c,
              style: { position: `absolute`, height: 1, width: 1 },
            }),
          ),
          i &&
            l.children &&
            $.createElement(
              $.Fragment,
              null,
              $.createElement(
                P.div,
                {
                  ...p(Ae(e, { global: !0 }), { tabIndex: -1 }),
                  ...l,
                  role: `option`,
                  ref: t,
                },
                l.children,
              ),
            ),
        );
      }));
  }))();
}
var Ei, Di;
function Oi() {
  return (Oi = e(() => {
    (Ti(),
      n(),
      (Ei = i()),
      (Di = (e) => {
        let { id: t, displayText: n, selected: i, ariaLabel: a } = e;
        return (0, Ei.jsx)(Ci, {
          id: t,
          textValue: n,
          ...r({ 'aria-label': a }),
          className: ({ isFocused: e }) =>
            [
              `suggestion-option`,
              `auto-suggestions`,
              e || t === i ? `highlighted` : ``,
            ]
              .filter(Boolean)
              .join(` `),
          children: n,
        });
      }));
    try {
      ((Di.displayName = `AutoSuggestOption`),
        (Di.__docgenInfo = {
          description: `Renders one selectable option in the AutoSuggest results list.`,
          displayName: `AutoSuggestOption`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/AutoSuggestOption.tsx`,
          methods: [],
          props: {
            selected: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                  name: `AutoSuggestOptionProps`,
                },
              ],
              description: ``,
              name: `selected`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                name: `AutoSuggestOptionProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            ariaLabel: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                  name: `AutoSuggestOptionProps`,
                },
              ],
              description: ``,
              name: `ariaLabel`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                name: `AutoSuggestOptionProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            id: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                  name: `AutoSuggestOption`,
                },
              ],
              description: ``,
              name: `id`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                name: `AutoSuggestOption`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            displayText: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                  name: `AutoSuggestOption`,
                },
              ],
              description: ``,
              name: `displayText`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                name: `AutoSuggestOption`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            value: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                  name: `AutoSuggestOption`,
                },
              ],
              description: ``,
              name: `value`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts`,
                name: `AutoSuggestOption`,
              },
              required: !0,
              tags: {},
              type: { name: `T` },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
export {
  tn as A,
  Ct as B,
  Xn as C,
  mn as D,
  Fn as E,
  At as F,
  it as G,
  gt as H,
  jt as I,
  Qe as J,
  ot as K,
  wt as L,
  $t as M,
  Qt as N,
  an as O,
  en as P,
  qe as Q,
  Dt as R,
  nr as S,
  Pn as T,
  mt as U,
  pt as V,
  bt as W,
  Ye as X,
  Je as Y,
  Ke as Z,
  gr as _,
  bi as a,
  ar as b,
  di as c,
  Vr as d,
  Hr as f,
  Ar as g,
  Tr as h,
  xi as i,
  rn as j,
  Dn as k,
  ai as l,
  Nr as m,
  Oi as n,
  Ti as o,
  jr as p,
  Ze as q,
  Si as r,
  ui as s,
  Di as t,
  li as u,
  yr as v,
  Qn as w,
  tr as x,
  rr as y,
  xt as z,
};
