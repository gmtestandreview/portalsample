'use client';
import { n as e, o as t } from './rolldown-runtime-DDwgbJsN.js';
import { y as n } from './react-runtime-CRRwjgl8.js';
import {
  Ct as r,
  D as i,
  Dt as a,
  Et as o,
  H as s,
  R as c,
  T as l,
  V as u,
  _t as d,
  b as f,
  bt as p,
  c as m,
  gt as h,
  i as g,
  n as _,
  r as v,
  s as y,
  t as b,
  y as x,
  z as S,
} from './useHover-CgsBrvit.js';
function C(e, t) {
  let {
      elementType: n = `a`,
      onPress: r,
      onPressStart: i,
      onPressEnd: a,
      onPressChange: s,
      onClick: d,
      isDisabled: f,
      ...p
    } = e,
    m = {};
  n !== `a` && (m = { role: `link`, tabIndex: f ? void 0 : 0 });
  let { focusableProps: h } = l(e, t),
    { pressProps: g, isPressed: _ } = y({
      onPress: r,
      onPressStart: i,
      onPressEnd: a,
      onPressChange: s,
      onClick: d,
      isDisabled: f,
      ref: t,
    }),
    v = x(p, { labelable: !0 }),
    b = o(h, g),
    C = u(),
    w = S(e);
  return {
    isPressed: _,
    linkProps: o(v, w, {
      ...b,
      ...m,
      'aria-disabled': f || void 0,
      'aria-current': e[`aria-current`],
      onClick: (t) => {
        (g.onClick?.(t), c(t, C, e.href, e.routerOptions));
      },
    }),
  };
}
function w() {
  return (w = e(() => {
    (f(), s(), a(), i(), m());
  }))();
}
var T, E, D;
function O() {
  return (O = e(() => {
    (r(),
      w(),
      f(),
      a(),
      (T = t(n(), 1)),
      g(),
      _(),
      (E = (0, T.createContext)(null)),
      (D = (0, T.forwardRef)(function (e, t) {
        [e, t] = h(e, t, E);
        let n = e.href && !e.isDisabled ? `a` : `span`,
          { linkProps: r, isPressed: i } = C({ ...e, elementType: n }, t),
          a = p[n],
          { hoverProps: s, isHovered: c } = b(e),
          { focusProps: l, isFocused: u, isFocusVisible: f } = v(),
          m = d({
            ...e,
            defaultClassName: `react-aria-Link`,
            values: {
              isCurrent: !!e[`aria-current`],
              isDisabled: e.isDisabled || !1,
              isPressed: i,
              isHovered: c,
              isFocused: u,
              isFocusVisible: f,
            },
          }),
          g = x(e, { global: !0 });
        return (
          delete g.onClick,
          T.createElement(
            a,
            {
              ref: t,
              slot: e.slot || void 0,
              ...o(g, m, r, s, l),
              'data-focused': u || void 0,
              'data-hovered': c || void 0,
              'data-pressed': i || void 0,
              'data-focus-visible': f || void 0,
              'data-current': !!e[`aria-current`] || void 0,
              'data-disabled': e.isDisabled || void 0,
            },
            m.children,
          )
        );
      })));
  }))();
}
export { E as n, O as r, D as t };
