'use client';
import { n as e, o as t } from './rolldown-runtime-DDwgbJsN.js';
import { y as n } from './react-runtime-CRRwjgl8.js';
import {
  Ct as r,
  D as i,
  Dt as a,
  Et as o,
  Mt as s,
  T as c,
  _t as l,
  b as u,
  bt as d,
  c as f,
  gt as p,
  i as m,
  jt as h,
  n as g,
  r as _,
  s as v,
  t as y,
  w as b,
  x,
  y as S,
} from './useHover-CgsBrvit.js';
var C, w;
function T() {
  return (T = e(() => {
    ((C = t(n(), 1)), (w = (0, C.createContext)(null)));
  }))();
}
function E(e, t = `assertive`, n = D) {
  O
    ? O.announce(e, t, n)
    : ((O = new k()),
      (
        typeof IS_REACT_ACT_ENVIRONMENT == `boolean`
          ? IS_REACT_ACT_ENVIRONMENT
          : typeof jest < `u`
      )
        ? O.announce(e, t, n)
        : setTimeout(() => {
            O?.isAttached() && O?.announce(e, t, n);
          }, 100));
}
var D, O, k;
function A() {
  return (A = e(() => {
    ((D = 7e3),
      (O = null),
      (k = class {
        constructor() {
          ((this.node = null),
            (this.assertiveLog = null),
            (this.politeLog = null),
            typeof document < `u` &&
              ((this.node = document.createElement(`div`)),
              (this.node.dataset.liveAnnouncer = `true`),
              Object.assign(this.node.style, {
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
              }),
              (this.assertiveLog = this.createLog(`assertive`)),
              this.node.appendChild(this.assertiveLog),
              (this.politeLog = this.createLog(`polite`)),
              this.node.appendChild(this.politeLog),
              document.body.prepend(this.node)));
        }
        isAttached() {
          return this.node?.isConnected;
        }
        createLog(e) {
          let t = document.createElement(`div`);
          return (
            t.setAttribute(`role`, `log`),
            t.setAttribute(`aria-live`, e),
            t.setAttribute(`aria-relevant`, `additions`),
            t
          );
        }
        destroy() {
          this.node &&= (document.body.removeChild(this.node), null);
        }
        announce(e, t = `assertive`, n = D) {
          if (!this.node) return;
          let r = document.createElement(`div`);
          (typeof e == `object`
            ? (r.setAttribute(`role`, `img`),
              r.setAttribute(`aria-labelledby`, e[`aria-labelledby`]))
            : (r.textContent = e),
            t === `assertive`
              ? this.assertiveLog?.appendChild(r)
              : this.politeLog?.appendChild(r),
            e !== `` &&
              setTimeout(() => {
                r.remove();
              }, n));
        }
        clear(e) {
          this.node &&
            ((!e || e === `assertive`) &&
              this.assertiveLog &&
              (this.assertiveLog.innerHTML = ``),
            (!e || e === `polite`) &&
              this.politeLog &&
              (this.politeLog.innerHTML = ``));
        }
      }));
  }))();
}
function j(e, t) {
  let {
      elementType: n = `button`,
      isDisabled: r,
      onPress: i,
      onPressStart: a,
      onPressEnd: s,
      onPressUp: l,
      onPressChange: u,
      preventFocusOnPress: d,
      allowFocusWhenDisabled: f,
      onClick: p,
      href: m,
      target: h,
      rel: g,
      type: _ = `button`,
    } = e,
    y;
  y =
    n === `button`
      ? {
          type: _,
          disabled: r,
          form: e.form,
          formAction: e.formAction,
          formEncType: e.formEncType,
          formMethod: e.formMethod,
          formNoValidate: e.formNoValidate,
          formTarget: e.formTarget,
          name: e.name,
          value: e.value,
        }
      : {
          role: `button`,
          href: n === `a` && !r ? m : void 0,
          target: n === `a` ? h : void 0,
          type: n === `input` ? _ : void 0,
          disabled: n === `input` ? r : void 0,
          'aria-disabled': !r || n === `input` ? void 0 : r,
          rel: n === `a` ? g : void 0,
        };
  let { pressProps: b, isPressed: x } = v({
      onPressStart: a,
      onPressEnd: s,
      onPressChange: u,
      onPress: i,
      onPressUp: l,
      onClick: p,
      isDisabled: r,
      preventFocusOnPress: d,
      ref: t,
    }),
    { focusableProps: C } = c(e, t);
  f && (C.tabIndex = r ? -1 : C.tabIndex);
  let w = o(C, b, S(e, { labelable: !0 }));
  return {
    isPressed: x,
    buttonProps: o(y, w, {
      'aria-haspopup': e[`aria-haspopup`],
      'aria-expanded': e[`aria-expanded`],
      'aria-controls': e[`aria-controls`],
      'aria-pressed': e[`aria-pressed`],
      'aria-current': e[`aria-current`],
      'aria-disabled': e[`aria-disabled`],
    }),
  };
}
function M() {
  return (M = e(() => {
    (u(), a(), i(), f());
  }))();
}
function N(e, t) {
  if (t) {
    for (let t in e) t.startsWith(`on`) && !L.test(t) && (e[t] = void 0);
    ((e.href = void 0), (e.target = void 0));
  }
  return e;
}
var P, F, I, L;
function R() {
  return (R = e(() => {
    (r(),
      T(),
      A(),
      M(),
      b(),
      u(),
      a(),
      (P = t(n(), 1)),
      m(),
      g(),
      s(),
      (F = (0, P.createContext)({})),
      (I = x(function (e, t) {
        [e, t] = p(e, t, F);
        let n = e,
          { isPending: r } = n,
          { buttonProps: i, isPressed: a } = j(e, t);
        i = N(i, r);
        let { focusProps: s, isFocused: c, isFocusVisible: u } = _(e),
          { hoverProps: f, isHovered: m } = y({
            ...e,
            isDisabled: e.isDisabled || r,
          }),
          g = {
            isHovered: m,
            isPressed: (n.isPressed || a) && !r,
            isFocused: c,
            isFocusVisible: u,
            isDisabled: e.isDisabled || !1,
            isPending: r ?? !1,
          },
          v = l({ ...e, values: g, defaultClassName: `react-aria-Button` }),
          b = h(i.id),
          x = h(),
          C = i[`aria-labelledby`];
        r && (C ? (C = `${C} ${x}`) : i[`aria-label`] && (C = `${b} ${x}`));
        let T = (0, P.useRef)(r);
        (0, P.useEffect)(() => {
          let e = { 'aria-labelledby': C || b };
          (((!T.current && c && r) || (T.current && c && !r)) &&
            E(e, `assertive`),
            (T.current = r));
        }, [r, c, C, b]);
        let D = S(e, { global: !0 });
        return (
          delete D.onClick,
          P.createElement(
            d.button,
            {
              ...o(D, v, i, s, f),
              type: i.type === `submit` && r ? `button` : i.type,
              id: b,
              ref: t,
              'aria-labelledby': C,
              slot: e.slot || void 0,
              'aria-disabled': r ? `true` : i[`aria-disabled`],
              'data-disabled': e.isDisabled || void 0,
              'data-pressed': g.isPressed || void 0,
              'data-hovered': m || void 0,
              'data-focused': c || void 0,
              'data-pending': r || void 0,
              'data-focus-visible': u || void 0,
            },
            P.createElement(w.Provider, { value: { id: x } }, v.children),
          )
        );
      })),
      (L =
        /Focus|Blur|Hover|Pointer(Enter|Leave|Over|Out)|Mouse(Enter|Leave|Over|Out)/));
  }))();
}
export { A as a, E as i, I as n, R as r, F as t };
